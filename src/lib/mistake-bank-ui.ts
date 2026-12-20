import { clearMistakes, getMistakeList, removeMistake, type MistakeEntry } from './mistakes';
import { recordStudyDay } from './study-activity';

type Mode = 'list' | 'drill';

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

export function initMistakeBankUI(): void {
  const stage = document.getElementById('mb-stage');
  const countEl = document.getElementById('mb-count');
  const skillSelect = document.getElementById('mb-skill-filter') as HTMLSelectElement | null;
  const clearBtn = document.getElementById('mb-clear-btn');
  if (!stage) return;

  let mode: Mode = 'list';
  let drillDeck: MistakeEntry[] = [];
  let drillIndex = 0;
  let drillCleared = 0;
  let drillAnswered = false;

  const populateSkills = () => {
    if (!skillSelect) return;
    const prev = skillSelect.value;
    const skills = Array.from(new Set(getMistakeList().map(m => m.skill || 'Tổng hợp'))).sort();
    skillSelect.innerHTML = `<option value="">Tất cả kỹ năng</option>`;
    for (const sk of skills) {
      const opt = document.createElement('option');
      opt.value = sk;
      opt.textContent = sk;
      skillSelect.appendChild(opt);
    }
    if (skills.includes(prev)) skillSelect.value = prev;
  };

  const getFiltered = (): MistakeEntry[] => {
    const sk = skillSelect?.value || '';
    return getMistakeList().filter(m => !sk || (m.skill || 'Tổng hợp') === sk);
  };

  const updateCount = () => {
    const total = getMistakeList().length;
    if (countEl) countEl.textContent = `${total} câu`;
  };

  const renderList = () => {
    const items = getFiltered();
    if (!items.length) {
      stage.innerHTML = `
        <div class="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-12 text-center">
          <div class="text-5xl mb-3">🎉</div>
          <h2 class="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">Sổ tay câu sai đang trống!</h2>
          <p class="text-sm text-gray-600 dark:text-gray-400">Khi bạn làm sai câu trắc nghiệm hoặc điền từ trong bài tập/đề thi, hệ thống sẽ tự động lưu lại tại đây để bạn ôn tập lại.</p>
        </div>
      `;
      return;
    }

    const labels = ['A', 'B', 'C', 'D', 'E', 'F'];
    stage.innerHTML = `
      <div class="space-y-4">
        ${items.map(m => {
          const correctText = m.type === 'mcq' && Array.isArray(m.options) && typeof m.correct === 'number'
            ? `${labels[m.correct] || m.correct + 1}. ${m.options[m.correct] || ''}`
            : String(m.correct);
          return `
            <article class="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5 sm:p-6 shadow-sm space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2 text-xs">
                  <span class="px-2.5 py-0.5 rounded-full font-bold bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300">Sai ${m.wrongCount} lần</span>
                  <span class="px-2.5 py-0.5 rounded-full font-semibold bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">${escapeHTML(m.skill || 'Tổng hợp')}</span>
                </div>
                <button type="button" data-mb-remove="${escapeHTML(m.id)}" class="px-3 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-100 cursor-pointer">✓ Đã hiểu (xóa)</button>
              </div>
              ${m.passage ? `<p class="text-xs sm:text-sm text-gray-600 dark:text-gray-300 bg-indigo-50 dark:bg-indigo-900/20 p-3 rounded-xl whitespace-pre-line">${escapeHTML(m.passage)}</p>` : ''}
              <p class="text-base font-bold text-gray-900 dark:text-gray-100 whitespace-pre-line">${escapeHTML(m.question)}</p>
              <div class="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border-l-4 border-emerald-500 text-sm">
                <p class="font-bold text-emerald-800 dark:text-emerald-300 mb-1">Đáp án đúng: ${escapeHTML(correctText)}</p>
                ${m.explanation ? `<p class="text-gray-700 dark:text-gray-300">${escapeHTML(m.explanation)}</p>` : ''}
              </div>
              <div class="text-xs text-gray-500 dark:text-gray-400">
                Nguồn: <a href="${escapeHTML(m.sourceHref)}" class="text-blue-600 dark:text-blue-400 hover:underline font-medium">${escapeHTML(m.sourceTitle)}</a>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    stage.querySelectorAll<HTMLButtonElement>('[data-mb-remove]').forEach(btn => {
      btn.addEventListener('click', () => {
        removeMistake(btn.dataset.mbRemove || '');
        populateSkills();
        updateCount();
        renderList();
      });
    });
  };

  const renderDrill = () => {
    if (!drillDeck.length) {
      return renderList();
    }
    if (drillIndex >= drillDeck.length) {
      stage.innerHTML = `
        <div class="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-10 text-center max-w-xl mx-auto">
          <div class="text-6xl mb-3">🏆</div>
          <h2 class="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Hoàn thành lượt ôn câu sai!</h2>
          <p class="text-sm text-gray-600 dark:text-gray-400 mb-6">Bạn đã sửa đúng và gỡ bỏ <strong>${drillCleared}</strong> / ${drillDeck.length} câu khỏi sổ tay.</p>
          <button type="button" id="mb-drill-again" class="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer">🔄 Ôn tiếp các câu còn lại</button>
        </div>
      `;
      stage.querySelector('#mb-drill-again')?.addEventListener('click', () => {
        drillDeck = getFiltered();
        drillIndex = 0;
        drillCleared = 0;
        drillAnswered = false;
        renderDrill();
      });
      return;
    }

    const m = drillDeck[drillIndex];
    const labels = ['A', 'B', 'C', 'D', 'E', 'F'];
    stage.innerHTML = `
      <div class="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 sm:p-8 shadow-sm space-y-5">
        <div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span class="font-bold text-blue-600 dark:text-blue-400">Câu ${drillIndex + 1} / ${drillDeck.length}</span>
          <span>${escapeHTML(m.skill || 'Tổng hợp')} · Sai ${m.wrongCount} lần</span>
        </div>
        ${m.passage ? `<p class="text-sm text-gray-700 dark:text-gray-300 bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-xl whitespace-pre-line">${escapeHTML(m.passage)}</p>` : ''}
        <p class="text-lg font-bold text-gray-900 dark:text-gray-100 whitespace-pre-line">${escapeHTML(m.question)}</p>
        ${m.type === 'mcq' && Array.isArray(m.options) ? `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${m.options.map((opt, oi) => `
              <button type="button" data-d-oi="${oi}" class="mb-opt text-left flex items-center gap-3 p-4 rounded-xl border-2 border-gray-200 dark:border-gray-600 hover:border-blue-400 cursor-pointer transition-all">
                <span class="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 font-bold text-sm flex items-center justify-center flex-shrink-0">${labels[oi] || oi + 1}</span>
                <span class="text-sm text-gray-800 dark:text-gray-200">${escapeHTML(opt)}</span>
              </button>
            `).join('')}
          </div>
        ` : `
          <form id="mb-sa-form" class="flex gap-3">
            <input id="mb-sa-in" type="text" class="flex-1 px-4 py-2.5 rounded-xl border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100" placeholder="Nhập đáp án..." autocomplete="off" />
            <button type="submit" class="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm cursor-pointer">Kiểm tra</button>
          </form>
        `}
        <div id="mb-drill-fb"></div>
      </div>
    `;

    const finishQuestion = (ok: boolean) => {
      if (ok) {
        drillCleared += 1;
        removeMistake(m.id);
        recordStudyDay();
        updateCount();
      }
      const fb = stage.querySelector('#mb-drill-fb');
      if (fb) {
        fb.innerHTML = `
          <div class="p-4 rounded-xl ${ok ? 'bg-emerald-50 dark:bg-emerald-900/20 border-l-4 border-emerald-500' : 'bg-rose-50 dark:bg-rose-900/20 border-l-4 border-rose-500'} space-y-2">
            <p class="font-bold ${ok ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}">
              ${ok ? '✅ Tuyệt vời! Câu này đã được gỡ khỏi sổ câu sai.' : `❌ Chưa đúng. Đáp án: ${escapeHTML(m.type === 'mcq' && Array.isArray(m.options) && typeof m.correct === 'number' ? m.options[m.correct] : m.correct)}`}
            </p>
            ${m.explanation ? `<p class="text-sm text-gray-700 dark:text-gray-300">${escapeHTML(m.explanation)}</p>` : ''}
            <div class="flex justify-end pt-1">
              <button type="button" id="mb-next-btn" class="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer">${drillIndex === drillDeck.length - 1 ? 'Xem tổng kết' : 'Câu tiếp →'}</button>
            </div>
          </div>
        `;
        fb.querySelector('#mb-next-btn')?.addEventListener('click', () => {
          drillIndex += 1;
          drillAnswered = false;
          renderDrill();
        });
      }
    };

    stage.querySelectorAll<HTMLButtonElement>('.mb-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        if (drillAnswered) return;
        drillAnswered = true;
        const chosen = parseInt(btn.dataset.dOi || '0', 10);
        const ok = chosen === m.correct;
        stage.querySelectorAll<HTMLButtonElement>('.mb-opt').forEach(b => {
          const bi = parseInt(b.dataset.dOi || '0', 10);
          b.disabled = true;
          if (bi === m.correct) b.classList.add('border-emerald-500', 'bg-emerald-50', 'dark:bg-emerald-900/20');
          else if (bi === chosen) b.classList.add('border-rose-500', 'bg-rose-50', 'dark:bg-rose-900/20');
        });
        finishQuestion(ok);
      });
    });

    stage.querySelector('#mb-sa-form')?.addEventListener('submit', e => {
      e.preventDefault();
      if (drillAnswered) return;
      drillAnswered = true;
      const inp = stage.querySelector<HTMLInputElement>('#mb-sa-in');
      const ua = (inp?.value || '').trim().toLowerCase();
      const ca = String(m.correct).trim().toLowerCase();
      if (inp) inp.disabled = true;
      finishQuestion(ua !== '' && ua === ca);
    });
  };

  const render = () => {
    document.querySelectorAll<HTMLButtonElement>('[data-mb-mode]').forEach(btn => {
      const on = btn.dataset.mbMode === mode;
      btn.className = on
        ? 'px-4 py-2 rounded-xl text-sm font-bold bg-blue-600 text-white cursor-pointer'
        : 'px-4 py-2 rounded-xl text-sm font-semibold bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 cursor-pointer';
    });
    if (mode === 'drill') renderDrill();
    else renderList();
  };

  document.querySelectorAll<HTMLButtonElement>('[data-mb-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      mode = (btn.dataset.mbMode || 'list') as Mode;
      if (mode === 'drill') {
        drillDeck = getFiltered();
        drillIndex = 0;
        drillCleared = 0;
        drillAnswered = false;
      }
      render();
    });
  });

  skillSelect?.addEventListener('change', () => {
    if (mode === 'drill') {
      drillDeck = getFiltered();
      drillIndex = 0;
      drillCleared = 0;
      drillAnswered = false;
    }
    render();
  });

  clearBtn?.addEventListener('click', () => {
    if (!getMistakeList().length) return;
    if (!confirm('Bạn có chắc muốn xóa toàn bộ câu sai đã lưu?')) return;
    clearMistakes();
    populateSkills();
    updateCount();
    mode = 'list';
    render();
  });

  populateSkills();
  updateCount();
  render();
}
