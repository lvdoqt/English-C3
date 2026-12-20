import type { VocabEntry } from './vocabulary';
import { createSpeechToolbar, speakText } from './speech';
import {
  formatIntervalLabel,
  getSrsMap,
  isDueForReview,
  reviewWordSM2,
  toggleSavedWord,
  type ReviewQuality,
} from './vocab-storage';

type Mode = 'list' | 'flashcard' | 'quiz' | 'dictation';
type SourceFilter = 'all' | 'saved' | 'due';

function escapeHTML(value: unknown): string {
  return String(value ?? '').replace(/[&<>"']/g, ch => {
    switch (ch) {
      case '&': return '&amp;';
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '"': return '&quot;';
      case "'": return '&#39;';
      default: return ch;
    }
  });
}

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function normalizeSpell(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:"'()]/g, '')
    .replace(/\s+/g, ' ');
}

function diffSpellingHTML(input: string, target: string): string {
  const a = input.trim();
  const b = target.trim();
  const maxLen = Math.max(a.length, b.length);
  let html = '';
  for (let i = 0; i < maxLen; i++) {
    const chA = a[i];
    const chB = b[i];
    if (chB === undefined) break;
    const match = chA !== undefined && chA.toLowerCase() === chB.toLowerCase();
    html += `<span class="${match ? 'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-900/30' : 'text-rose-700 dark:text-rose-300 bg-rose-100 dark:bg-rose-900/40 underline'} px-0.5 rounded font-mono font-bold">${escapeHTML(chB === ' ' ? '␣' : chB)}</span>`;
  }
  return html;
}

export function initVocabHub(): void {
  const dataEl = document.getElementById('vocab-catalog');
  const stage = document.getElementById('vocab-stage');
  const speechMount = document.getElementById('vocab-speech-toolbar');
  const gradeSelect = document.getElementById('vocab-grade-filter') as HTMLSelectElement | null;
  const unitSelect = document.getElementById('vocab-unit-filter') as HTMLSelectElement | null;
  const sourceSelect = document.getElementById('vocab-source-filter') as HTMLSelectElement | null;
  const searchInput = document.getElementById('vocab-search-input') as HTMLInputElement | null;
  const statTotal = document.getElementById('stat-total');
  const statSaved = document.getElementById('stat-saved');
  const statDue = document.getElementById('stat-due');
  const statMastered = document.getElementById('stat-mastered');

  if (!dataEl || !stage) return;

  let catalog: VocabEntry[] = [];
  try {
    catalog = JSON.parse(dataEl.textContent || '[]');
  } catch {
    return;
  }

  if (speechMount) {
    speechMount.innerHTML = '';
    speechMount.appendChild(createSpeechToolbar());
  }

  let mode: Mode = 'list';
  let listLimit = 40;
  let autoSpeakQuiz = false;

  // Session state for flashcard / quiz / dictation
  let fcDeck: VocabEntry[] = [];
  let fcIndex = 0;
  let fcFlipped = false;
  let fcReviewed = 0;

  let qItems: { entry: VocabEntry; options: string[]; correct: number }[] = [];
  let qIndex = 0;
  let qCorrect = 0;
  let qAnswered = false;

  let dDeck: VocabEntry[] = [];
  let dIndex = 0;
  let dCorrect = 0;
  let dAnswered = false;
  let dShowHint = false;

  const populateUnits = () => {
    if (!unitSelect) return;
    const gradeVal = gradeSelect?.value || '';
    const currentUnit = unitSelect.value;
    const unitMap = new Map<string, string>();
    catalog.forEach(item => {
      if (!gradeVal || String(item.grade) === gradeVal) {
        if (!unitMap.has(item.unitId)) {
          unitMap.set(item.unitId, `Lớp ${item.grade} · ${item.unitName}`);
        }
      }
    });
    unitSelect.innerHTML = `<option value="">Tất cả Unit</option>`;
    for (const [id, label] of unitMap.entries()) {
      const opt = document.createElement('option');
      opt.value = id;
      opt.textContent = label;
      unitSelect.appendChild(opt);
    }
    if (unitMap.has(currentUnit)) unitSelect.value = currentUnit;
  };

  const getFiltered = (): VocabEntry[] => {
    const gradeVal = gradeSelect?.value || '';
    const unitVal = unitSelect?.value || '';
    const sourceVal = (sourceSelect?.value || 'all') as SourceFilter;
    const query = (searchInput?.value || '').trim().toLowerCase();
    const srs = getSrsMap();

    return catalog.filter(item => {
      if (gradeVal && String(item.grade) !== gradeVal) return false;
      if (unitVal && item.unitId !== unitVal) return false;
      if (sourceVal === 'saved' && !srs[item.id]?.saved) return false;
      if (sourceVal === 'due' && !isDueForReview(srs[item.id])) return false;
      if (query) {
        const hay = `${item.term} ${item.meaning} ${item.example} ${item.unitName}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  };

  const updateStats = () => {
    const srs = getSrsMap();
    const savedCards = Object.values(srs).filter(c => c.saved);
    const dueCount = savedCards.filter(c => isDueForReview(c)).length;
    const masteredCount = savedCards.filter(c => (c.intervalDays || 0) >= 6).length;

    if (statTotal) statTotal.textContent = String(catalog.length);
    if (statSaved) statSaved.textContent = String(savedCards.length);
    if (statDue) statDue.textContent = String(dueCount);
    if (statMastered) statMastered.textContent = String(masteredCount);
  };

  const buildFlashcardSession = () => {
    const filtered = getFiltered();
    const srs = getSrsMap();
    const dueFirst = filtered.filter(item => isDueForReview(srs[item.id]));
    fcDeck = dueFirst.length > 0 ? shuffle(dueFirst) : shuffle(filtered).slice(0, 20);
    fcIndex = 0;
    fcFlipped = false;
    fcReviewed = 0;
  };

  const buildQuizSession = () => {
    const filtered = getFiltered();
    const source = shuffle(filtered).slice(0, 10);
    qItems = source.map(entry => {
      const sameGradePool = catalog
        .filter(c => c.id !== entry.id && c.grade === entry.grade && c.meaning !== entry.meaning)
        .map(c => c.meaning);
      const fallbackPool = catalog
        .filter(c => c.id !== entry.id && c.meaning !== entry.meaning)
        .map(c => c.meaning);
      const uniqueDistractors = Array.from(new Set(shuffle(sameGradePool.length >= 6 ? sameGradePool : fallbackPool))).slice(0, 3);
      const options = shuffle([entry.meaning, ...uniqueDistractors]);
      return { entry, options, correct: options.indexOf(entry.meaning) };
    });
    qIndex = 0;
    qCorrect = 0;
    qAnswered = false;
  };

  const buildDictationSession = () => {
    const filtered = getFiltered();
    dDeck = shuffle(filtered).slice(0, 10);
    dIndex = 0;
    dCorrect = 0;
    dAnswered = false;
    dShowHint = false;
  };

  const renderEmpty = (message: string) => {
    stage.innerHTML = `
      <div class="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-12 text-center">
        <div class="text-5xl mb-4">📚</div>
        <h3 class="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">Không có từ vựng phù hợp</h3>
        <p class="text-gray-600 dark:text-gray-400 text-sm">${escapeHTML(message)}</p>
      </div>
    `;
  };

  const renderList = () => {
    const items = getFiltered();
    if (!items.length) {
      return renderEmpty('Hãy thử đổi bộ lọc khối lớp, Unit, từ khóa tìm kiếm hoặc lưu thêm từ vào Sổ từ SRS.');
    }
    const srs = getSrsMap();
    const visible = items.slice(0, listLimit);

    stage.innerHTML = `
      <div class="mb-4 flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
        <span>Hiển thị <strong class="text-gray-900 dark:text-white">${visible.length}</strong> / ${items.length} từ vựng</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        ${visible.map(item => {
          const card = srs[item.id];
          const saved = Boolean(card?.saved);
          const due = isDueForReview(card);
          return `
            <article class="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm hover:shadow-md transition-all flex flex-col">
              <div class="flex items-start justify-between gap-2 mb-2">
                <div class="min-w-0">
                  <h3 class="text-lg font-bold text-gray-900 dark:text-gray-100 break-words">${escapeHTML(item.term)}</h3>
                  ${item.ipa ? `<p class="text-xs font-mono text-indigo-600 dark:text-indigo-400 mt-0.5">${escapeHTML(item.ipa)}</p>` : ''}
                </div>
                <div class="flex items-center gap-1.5 flex-shrink-0">
                  <button type="button" data-speak="${escapeHTML(item.term)}" class="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/60 flex items-center justify-center cursor-pointer" title="Nghe phát âm">🔊</button>
                  <button type="button" data-toggle-save="${escapeHTML(item.id)}" class="w-8 h-8 rounded-lg border transition-colors flex items-center justify-center cursor-pointer ${saved ? 'bg-amber-100 dark:bg-amber-900/40 border-amber-400 text-amber-600 dark:text-amber-300' : 'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-400 hover:text-amber-500'}" title="${saved ? 'Bỏ lưu khỏi sổ từ SRS' : 'Lưu vào sổ từ SRS'}">${saved ? '★' : '☆'}</button>
                </div>
              </div>
              <p class="text-sm font-medium text-gray-800 dark:text-gray-200 mb-2">${escapeHTML(item.meaning)}</p>
              ${item.example ? `<p class="text-xs text-gray-500 dark:text-gray-400 italic mb-3 line-clamp-2">${escapeHTML(item.example)}</p>` : ''}
              <div class="mt-auto pt-3 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between gap-2 text-xs">
                <a href="${escapeHTML(item.lessonUrl)}" class="text-blue-600 dark:text-blue-400 hover:underline truncate">Lớp ${item.grade} · ${escapeHTML(item.unitName)}</a>
                ${saved ? `<span class="px-2 py-0.5 rounded-full font-semibold flex-shrink-0 ${due ? 'bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300' : 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300'}">${due ? 'Cần ôn' : formatIntervalLabel(card.intervalDays)}</span>` : ''}
              </div>
            </article>
          `;
        }).join('')}
      </div>
      ${items.length > visible.length ? `
        <div class="mt-6 text-center">
          <button type="button" id="vocab-load-more" class="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow cursor-pointer">
            Xem thêm (${items.length - visible.length} từ còn lại)
          </button>
        </div>
      ` : ''}
    `;

    stage.querySelectorAll<HTMLButtonElement>('[data-speak]').forEach(btn => {
      btn.addEventListener('click', () => speakText(btn.dataset.speak || ''));
    });

    stage.querySelectorAll<HTMLButtonElement>('[data-toggle-save]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleSave || '';
        const item = catalog.find(c => c.id === id);
        if (!item) return;
        toggleSavedWord(item);
        updateStats();
        renderList();
      });
    });

    stage.querySelector('#vocab-load-more')?.addEventListener('click', () => {
      listLimit += 40;
      renderList();
    });
  };

  const renderFlashcard = () => {
    if (!fcDeck.length) {
      return renderEmpty('Không có từ nào để ôn Flashcard. Hãy đổi bộ lọc hoặc chọn "Tất cả từ".');
    }
    if (fcIndex >= fcDeck.length) {
      stage.innerHTML = `
        <div class="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-10 text-center max-w-xl mx-auto">
          <div class="text-6xl mb-4">🎉</div>
          <h3 class="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Hoàn thành phiên ôn Flashcard!</h3>
          <p class="text-gray-600 dark:text-gray-400 mb-6">Bạn đã ôn tập <strong>${fcReviewed}</strong> thẻ từ theo thuật toán lặp lại ngắt quãng (SM-2).</p>
          <button type="button" id="fc-restart" class="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow cursor-pointer">🔄 Ôn phiên mới</button>
        </div>
      `;
      stage.querySelector('#fc-restart')?.addEventListener('click', () => {
        buildFlashcardSession();
        renderFlashcard();
      });
      return;
    }

    const item = fcDeck[fcIndex];
    const pct = Math.round(((fcIndex + 1) / fcDeck.length) * 100);

    stage.innerHTML = `
      <div class="max-w-xl mx-auto">
        <div class="flex items-center gap-3 mb-4 text-sm text-gray-600 dark:text-gray-400">
          <span class="font-bold text-blue-600 dark:text-blue-400">${fcIndex + 1} / ${fcDeck.length}</span>
          <div class="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all" style="width:${pct}%"></div>
          </div>
          <span>Lớp ${item.grade}</span>
        </div>

        <div id="fc-surface" tabindex="0" class="cursor-pointer select-none rounded-3xl border-2 border-indigo-200 dark:border-indigo-700 bg-white dark:bg-gray-800 shadow-lg p-10 min-h-[280px] flex flex-col items-center justify-center text-center transition-all hover:border-indigo-400">
          ${!fcFlipped ? `
            <span class="text-xs uppercase tracking-wider text-indigo-500 font-bold mb-3">${escapeHTML(item.unitName)}</span>
            <p class="text-3xl sm:text-4xl font-display font-black text-gray-900 dark:text-gray-100 mb-2">${escapeHTML(item.term)}</p>
            ${item.ipa ? `<p class="text-base font-mono text-indigo-600 dark:text-indigo-400 mb-4">${escapeHTML(item.ipa)}</p>` : ''}
            <button type="button" id="fc-play" class="mt-2 px-4 py-2 rounded-xl bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 font-semibold text-sm hover:bg-blue-100 cursor-pointer">🔊 Nghe phát âm</button>
            <p class="text-xs text-gray-400 mt-6">Nhấp thẻ hoặc nhấn Space để xem nghĩa</p>
          ` : `
            <p class="text-2xl font-bold text-emerald-700 dark:text-emerald-300 mb-3">${escapeHTML(item.meaning)}</p>
            <p class="text-lg font-semibold text-gray-700 dark:text-gray-200">${escapeHTML(item.term)} ${item.ipa ? `<span class="text-sm font-mono text-gray-400">${escapeHTML(item.ipa)}</span>` : ''}</p>
            ${item.example ? `<p class="text-sm text-gray-500 dark:text-gray-400 italic mt-4 max-w-md">${escapeHTML(item.example)}</p>` : ''}
            <a href="${escapeHTML(item.lessonUrl)}" class="text-xs text-blue-600 dark:text-blue-400 hover:underline mt-4">Mở bài học gốc →</a>
          `}
        </div>

        <div class="mt-5 ${fcFlipped ? '' : 'opacity-40 pointer-events-none'}">
          <p class="text-center text-xs text-gray-500 dark:text-gray-400 mb-2">Đánh giá mức độ ghi nhớ (SM-2 tự động hẹn ngày ôn lại):</p>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button type="button" data-q="0" class="py-3 px-2 rounded-xl bg-rose-100 dark:bg-rose-900/40 text-rose-800 dark:text-rose-200 font-bold text-sm hover:bg-rose-200 cursor-pointer">Chưa nhớ<span class="block text-[11px] font-normal opacity-80">Ôn ngay</span></button>
            <button type="button" data-q="1" class="py-3 px-2 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 font-bold text-sm hover:bg-amber-200 cursor-pointer">Khó<span class="block text-[11px] font-normal opacity-80">~1 ngày</span></button>
            <button type="button" data-q="2" class="py-3 px-2 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-200 font-bold text-sm hover:bg-blue-200 cursor-pointer">Tốt<span class="block text-[11px] font-normal opacity-80">1–6+ ngày</span></button>
            <button type="button" data-q="3" class="py-3 px-2 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-200 font-bold text-sm hover:bg-emerald-200 cursor-pointer">Dễ<span class="block text-[11px] font-normal opacity-80">4+ ngày</span></button>
          </div>
        </div>
      </div>
    `;

    stage.querySelector('#fc-play')?.addEventListener('click', e => {
      e.stopPropagation();
      speakText(item.term);
    });
    stage.querySelector('#fc-surface')?.addEventListener('click', e => {
      if ((e.target as HTMLElement).closest('a,button')) return;
      fcFlipped = !fcFlipped;
      renderFlashcard();
    });
    stage.querySelectorAll<HTMLButtonElement>('[data-q]').forEach(btn => {
      btn.addEventListener('click', () => {
        const quality = parseInt(btn.dataset.q || '2', 10) as ReviewQuality;
        reviewWordSM2(item, quality);
        if (quality === 0) {
          fcDeck.push(item);
        }
        fcReviewed += 1;
        fcIndex += 1;
        fcFlipped = false;
        updateStats();
        renderFlashcard();
      });
    });
  };

  const renderQuiz = () => {
    if (!qItems.length) {
      return renderEmpty('Cần ít nhất 1 từ vựng để tạo bài trắc nghiệm nghĩa.');
    }
    if (qIndex >= qItems.length) {
      const pct = Math.round((qCorrect / qItems.length) * 100);
      stage.innerHTML = `
        <div class="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-10 text-center max-w-xl mx-auto">
          <div class="text-6xl mb-4">${pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '💪'}</div>
          <h3 class="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Kết quả: ${qCorrect}/${qItems.length} (${pct}%)</h3>
          <p class="text-gray-600 dark:text-gray-400 mb-6">Làm lại bộ mới để củng cố phản xạ nghĩa từ vựng.</p>
          <button type="button" id="vq-restart" class="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow cursor-pointer">🔄 Làm bộ câu hỏi mới</button>
        </div>
      `;
      stage.querySelector('#vq-restart')?.addEventListener('click', () => {
        buildQuizSession();
        renderQuiz();
      });
      return;
    }

    const cur = qItems[qIndex];
    const labels = ['A', 'B', 'C', 'D'];
    if (autoSpeakQuiz && !qAnswered) {
      speakText(cur.entry.term);
    }

    stage.innerHTML = `
      <div class="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-8 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-5 text-sm">
          <span class="font-bold text-blue-600 dark:text-blue-400">Câu ${qIndex + 1} / ${qItems.length}</span>
          <label class="inline-flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300 cursor-pointer">
            <input type="checkbox" id="vq-autospeak" ${autoSpeakQuiz ? 'checked' : ''} class="accent-blue-600" />
            Tự đọc phát âm
          </label>
        </div>
        <div class="text-center mb-6">
          <p class="text-3xl font-display font-black text-gray-900 dark:text-gray-100 mb-2">${escapeHTML(cur.entry.term)}</p>
          ${cur.entry.ipa ? `<p class="text-sm font-mono text-indigo-600 dark:text-indigo-400 mb-3">${escapeHTML(cur.entry.ipa)}</p>` : ''}
          <button type="button" id="vq-speak" class="px-3.5 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-semibold cursor-pointer">🔊 Nghe từ</button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3" id="vq-opts">
          ${cur.options.map((opt, oi) => `
            <button type="button" data-oi="${oi}" class="vq-opt text-left flex items-center gap-3 p-4 rounded-xl border-2 border-gray-200 dark:border-gray-600 hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all cursor-pointer">
              <span class="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 font-bold text-sm flex items-center justify-center flex-shrink-0">${labels[oi]}</span>
              <span class="text-sm font-medium text-gray-800 dark:text-gray-200">${escapeHTML(opt)}</span>
            </button>
          `).join('')}
        </div>
        <div id="vq-feedback" class="mt-5"></div>
      </div>
    `;

    stage.querySelector('#vq-speak')?.addEventListener('click', () => speakText(cur.entry.term));
    stage.querySelector<HTMLInputElement>('#vq-autospeak')?.addEventListener('change', e => {
      autoSpeakQuiz = (e.target as HTMLInputElement).checked;
    });

    stage.querySelectorAll<HTMLButtonElement>('.vq-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        if (qAnswered) return;
        qAnswered = true;
        const chosen = parseInt(btn.dataset.oi || '0', 10);
        const ok = chosen === cur.correct;
        if (ok) qCorrect += 1;
        if (getSrsMap()[cur.entry.id]?.saved) {
          reviewWordSM2(cur.entry, ok ? 2 : 0);
          updateStats();
        }

        stage.querySelectorAll<HTMLButtonElement>('.vq-opt').forEach(b => {
          const bi = parseInt(b.dataset.oi || '0', 10);
          b.disabled = true;
          b.classList.remove('hover:border-blue-400', 'hover:bg-blue-50', 'dark:hover:bg-blue-900/20');
          if (bi === cur.correct) {
            b.classList.add('border-emerald-500', 'bg-emerald-50', 'dark:bg-emerald-900/20');
          } else if (bi === chosen) {
            b.classList.add('border-rose-500', 'bg-rose-50', 'dark:bg-rose-900/20');
          } else {
            b.classList.add('opacity-50');
          }
        });

        const fb = stage.querySelector('#vq-feedback');
        if (fb) {
          fb.innerHTML = `
            <div class="p-4 rounded-xl ${ok ? 'bg-emerald-50 dark:bg-emerald-900/20 border-l-4 border-emerald-500' : 'bg-rose-50 dark:bg-rose-900/20 border-l-4 border-rose-500'} flex items-center justify-between gap-3 flex-wrap">
              <div class="text-sm">
                <p class="font-bold ${ok ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}">${ok ? '✅ Chính xác!' : '❌ Chưa chính xác'}</p>
                <p class="text-gray-700 dark:text-gray-300">${escapeHTML(cur.entry.term)}: ${escapeHTML(cur.entry.meaning)}</p>
              </div>
              <button type="button" id="vq-next" class="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer">${qIndex === qItems.length - 1 ? 'Xem kết quả' : 'Câu tiếp →'}</button>
            </div>
          `;
          fb.querySelector('#vq-next')?.addEventListener('click', () => {
            qIndex += 1;
            qAnswered = false;
            renderQuiz();
          });
        }
      });
    });
  };

  const renderDictation = () => {
    if (!dDeck.length) {
      return renderEmpty('Không có từ vựng nào cho chế độ Nghe & Chép chính tả.');
    }
    if (dIndex >= dDeck.length) {
      const pct = Math.round((dCorrect / dDeck.length) * 100);
      stage.innerHTML = `
        <div class="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-10 text-center max-w-xl mx-auto">
          <div class="text-6xl mb-4">🎧</div>
          <h3 class="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Chính tả: ${dCorrect}/${dDeck.length} (${pct}%)</h3>
          <p class="text-gray-600 dark:text-gray-400 mb-6">Luyện nghe và gõ chính tả thường xuyên giúp nhớ từ và âm tiết rất lâu.</p>
          <button type="button" id="vd-restart" class="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow cursor-pointer">🔄 Luyện bộ mới</button>
        </div>
      `;
      stage.querySelector('#vd-restart')?.addEventListener('click', () => {
        buildDictationSession();
        renderDictation();
      });
      return;
    }

    const item = dDeck[dIndex];
    stage.innerHTML = `
      <div class="max-w-xl mx-auto bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-8 shadow-sm">
        <div class="flex items-center justify-between mb-6 text-sm text-gray-600 dark:text-gray-400">
          <span class="font-bold text-emerald-600 dark:text-emerald-400">Từ ${dIndex + 1} / ${dDeck.length}</span>
          <span>Lớp ${item.grade} · ${escapeHTML(item.unitName)}</span>
        </div>

        <div class="flex flex-wrap justify-center gap-3 mb-6">
          <button type="button" id="vd-play" class="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow cursor-pointer">🔊 Nghe lại</button>
          <button type="button" id="vd-slow" class="px-5 py-3 rounded-xl bg-indigo-100 dark:bg-indigo-900/40 text-indigo-800 dark:text-indigo-200 hover:bg-indigo-200 font-bold cursor-pointer">🐢 Nghe chậm (0.75x)</button>
          <button type="button" id="vd-hint-btn" class="px-4 py-3 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 hover:bg-amber-200 font-semibold text-sm cursor-pointer">💡 ${dShowHint ? 'Ẩn gợi ý' : 'Gợi ý nghĩa'}</button>
        </div>

        ${dShowHint ? `<p class="text-center text-sm font-medium text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/20 rounded-xl p-3 mb-5">Nghĩa: ${escapeHTML(item.meaning)}</p>` : ''}

        <form id="vd-form" class="flex flex-col sm:flex-row gap-3">
          <input id="vd-input" type="text" autocomplete="off" spellcheck="false" placeholder="Gõ chính xác từ/cụm từ bạn nghe được..."
            class="flex-1 px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl dark:bg-gray-700 dark:text-gray-100 font-medium focus:border-emerald-500 focus:outline-none" />
          <button type="submit" class="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer">Kiểm tra</button>
        </form>
        <div id="vd-feedback" class="mt-5"></div>
      </div>
    `;

    const inputEl = stage.querySelector<HTMLInputElement>('#vd-input');
    inputEl?.focus();
    stage.querySelector('#vd-play')?.addEventListener('click', () => speakText(item.term));
    stage.querySelector('#vd-slow')?.addEventListener('click', () => speakText(item.term, { rate: 0.75 }));
    stage.querySelector('#vd-hint-btn')?.addEventListener('click', () => {
      dShowHint = !dShowHint;
      renderDictation();
    });

    stage.querySelector('#vd-form')?.addEventListener('submit', e => {
      e.preventDefault();
      if (dAnswered) return;
      dAnswered = true;
      const typed = inputEl?.value || '';
      const ok = normalizeSpell(typed) === normalizeSpell(item.term);
      if (ok) dCorrect += 1;
      if (getSrsMap()[item.id]?.saved) {
        reviewWordSM2(item, ok ? 2 : 0);
        updateStats();
      }
      if (inputEl) inputEl.disabled = true;

      const fb = stage.querySelector('#vd-feedback');
      if (fb) {
        fb.innerHTML = `
          <div class="p-4 rounded-xl ${ok ? 'bg-emerald-50 dark:bg-emerald-900/20 border-l-4 border-emerald-500' : 'bg-rose-50 dark:bg-rose-900/20 border-l-4 border-rose-500'} space-y-2">
            <p class="font-bold ${ok ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}">${ok ? '✅ Chính xác hoàn toàn!' : '❌ Chưa chính xác — đối chiếu từng ký tự:'}</p>
            <p class="text-sm">Đáp án chuẩn: ${diffSpellingHTML(typed, item.term)} ${item.ipa ? `<span class="text-xs font-mono text-gray-500 ml-2">${escapeHTML(item.ipa)}</span>` : ''}</p>
            <p class="text-xs text-gray-600 dark:text-gray-300">Nghĩa: ${escapeHTML(item.meaning)}</p>
            <div class="pt-2 flex justify-end">
              <button type="button" id="vd-next" class="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm cursor-pointer">${dIndex === dDeck.length - 1 ? 'Xem kết quả' : 'Từ tiếp →'}</button>
            </div>
          </div>
        `;
        fb.querySelector('#vd-next')?.addEventListener('click', () => {
          dIndex += 1;
          dAnswered = false;
          dShowHint = false;
          renderDictation();
          if (dIndex < dDeck.length) speakText(dDeck[dIndex].term);
        });
      }
    });
  };

  const renderActiveMode = () => {
    document.querySelectorAll<HTMLButtonElement>('[data-vocab-mode]').forEach(btn => {
      const active = btn.dataset.vocabMode === mode;
      btn.className = active
        ? 'px-4 py-2.5 rounded-xl text-sm font-bold bg-blue-600 text-white shadow cursor-pointer transition-all'
        : 'px-4 py-2.5 rounded-xl text-sm font-semibold bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 hover:border-blue-400 cursor-pointer transition-all';
    });

    if (mode === 'list') renderList();
    else if (mode === 'flashcard') renderFlashcard();
    else if (mode === 'quiz') renderQuiz();
    else renderDictation();
  };

  const onFilterChange = () => {
    listLimit = 40;
    if (mode === 'flashcard') buildFlashcardSession();
    if (mode === 'quiz') buildQuizSession();
    if (mode === 'dictation') buildDictationSession();
    renderActiveMode();
  };

  document.querySelectorAll<HTMLButtonElement>('[data-vocab-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      mode = (btn.dataset.vocabMode || 'list') as Mode;
      if (mode === 'flashcard') buildFlashcardSession();
      if (mode === 'quiz') buildQuizSession();
      if (mode === 'dictation') buildDictationSession();
      renderActiveMode();
    });
  });

  gradeSelect?.addEventListener('change', () => {
    populateUnits();
    onFilterChange();
  });
  unitSelect?.addEventListener('change', onFilterChange);
  sourceSelect?.addEventListener('change', onFilterChange);
  searchInput?.addEventListener('input', onFilterChange);
  window.addEventListener('vocabSrsUpdated', updateStats);

  window.addEventListener('keydown', e => {
    if (mode !== 'flashcard' || e.code !== 'Space') return;
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    e.preventDefault();
    if (fcIndex < fcDeck.length) {
      fcFlipped = !fcFlipped;
      renderFlashcard();
    }
  });

  populateUnits();
  updateStats();
  renderActiveMode();
}
