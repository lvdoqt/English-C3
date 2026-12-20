import { createSpeechToolbar, getSpeechPrefs, speakText } from './speech';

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

function normalizeWord(word: string): string {
  return word.toLowerCase().replace(/[^a-z0-9']/g, '');
}

function scoreSpoken(target: string, spoken: string): { pct: number; tokensHTML: string } {
  const spokenSet = new Set(spoken.split(/\s+/).map(normalizeWord).filter(Boolean));
  const rawTokens = target.trim().split(/\s+/).filter(Boolean);
  let matched = 0;
  let total = 0;

  const tokensHTML = rawTokens
    .map(tok => {
      const norm = normalizeWord(tok);
      if (!norm) return escapeHTML(tok);
      total += 1;
      const hit = spokenSet.has(norm);
      if (hit) matched += 1;
      return `<span class="inline-block px-1 py-0.5 rounded mr-1 mb-1 ${
        hit
          ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-200 font-semibold'
          : 'bg-rose-100 dark:bg-rose-900/40 text-rose-800 dark:text-rose-200 underline decoration-wavy'
      }">${escapeHTML(tok)}</span>`;
    })
    .join('');

  const pct = total > 0 ? Math.round((matched / total) * 100) : 0;
  return { pct, tokensHTML };
}

export function initSpeakingPractice(): void {
  const dataEl = document.getElementById('speaking-data');
  const root = document.getElementById('speaking-practice-root');
  const toolbarMount = document.getElementById('speaking-speech-toolbar');
  if (!dataEl || !root) return;

  let sentences: string[] = [];
  try {
    const parsed = JSON.parse(dataEl.textContent || '{}');
    sentences = Array.isArray(parsed.sentences) ? parsed.sentences : [];
  } catch {
    return;
  }
  if (!sentences.length) return;

  if (toolbarMount) {
    toolbarMount.innerHTML = '';
    toolbarMount.appendChild(createSpeechToolbar());
  }

  const RecognitionCtor: any =
    typeof window !== 'undefined'
      ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      : null;
  const micSupported = Boolean(RecognitionCtor);

  let activeRec: any = null;
  let recordingIdx: number | null = null;

  root.innerHTML = `
    ${!micSupported ? `
      <div class="mb-4 p-3.5 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 text-xs sm:text-sm text-amber-800 dark:text-amber-200">
        ℹ️ Trình duyệt hiện tại chưa hỗ trợ nhận diện giọng nói. Bạn vẫn có thể bấm <strong>Nghe mẫu</strong> / <strong>Chậm 0.75x</strong> để tập đọc nhại, hoặc mở bằng Chrome / Edge để chấm điểm phát âm tự động.
      </div>
    ` : ''}
    <div class="space-y-4">
      ${sentences.map((s, i) => `
        <div class="rounded-2xl border border-indigo-100 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-900/20 p-5" data-sp-idx="${i}">
          <p class="text-base font-medium text-gray-900 dark:text-gray-100 leading-relaxed mb-4">
            <span class="inline-flex w-6 h-6 rounded-md bg-indigo-600 text-white text-xs font-bold items-center justify-center mr-2">${i + 1}</span>
            ${escapeHTML(s)}
          </p>
          <div class="flex flex-wrap gap-2">
            <button type="button" data-sp-play="${i}" class="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer transition-colors">🔊 Nghe mẫu</button>
            <button type="button" data-sp-slow="${i}" class="px-3.5 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:border-blue-400 text-xs font-bold cursor-pointer transition-colors">🐢 Chậm 0.75x</button>
            <button type="button" data-sp-mic="${i}" ${!micSupported ? 'disabled' : ''} class="px-3.5 py-2 rounded-lg text-xs font-bold transition-colors ${
              micSupported
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
            }">🎙️ Đọc theo (Shadowing)</button>
          </div>
          <div id="sp-result-${i}" class="mt-3 hidden"></div>
        </div>
      `).join('')}
    </div>
  `;

  root.querySelectorAll<HTMLButtonElement>('[data-sp-play]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.spPlay || '0', 10);
      speakText(sentences[idx] || '');
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-sp-slow]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.spSlow || '0', 10);
      speakText(sentences[idx] || '', { rate: 0.75 });
    });
  });

  if (!micSupported) return;

  root.querySelectorAll<HTMLButtonElement>('[data-sp-mic]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.spMic || '0', 10);
      const resEl = root.querySelector(`#sp-result-${idx}`);

      if (activeRec && recordingIdx === idx) {
        activeRec.stop();
        return;
      }
      if (activeRec) {
        try { activeRec.abort(); } catch {}
      }

      const rec = new RecognitionCtor();
      activeRec = rec;
      recordingIdx = idx;
      rec.lang = getSpeechPrefs().accent;
      rec.interimResults = false;
      rec.maxAlternatives = 1;

      btn.textContent = '⏹️ Đang nghe... (bấm để dừng)';
      btn.classList.remove('bg-emerald-600', 'hover:bg-emerald-700');
      btn.classList.add('bg-rose-600', 'hover:bg-rose-700');

      const resetBtn = () => {
        btn.textContent = '🎙️ Đọc theo (Shadowing)';
        btn.classList.remove('bg-rose-600', 'hover:bg-rose-700');
        btn.classList.add('bg-emerald-600', 'hover:bg-emerald-700');
        if (activeRec === rec) {
          activeRec = null;
          recordingIdx = null;
        }
      };

      rec.onresult = (event: any) => {
        const transcript = String(event.results?.[0]?.[0]?.transcript || '');
        const { pct, tokensHTML } = scoreSpoken(sentences[idx] || '', transcript);
        if (resEl) {
          resEl.classList.remove('hidden');
          resEl.innerHTML = `
            <div class="p-3.5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm space-y-2">
              <div class="flex items-center justify-between gap-2">
                <span class="font-bold text-gray-800 dark:text-gray-200">Độ khớp từ khóa:</span>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${
                  pct >= 80 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                  : pct >= 55 ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
                  : 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300'
                }">${pct}%</span>
              </div>
              <div class="leading-relaxed">${tokensHTML}</div>
              <p class="text-xs text-gray-500 dark:text-gray-400">Hệ thống nghe được: <em>"${escapeHTML(transcript)}"</em></p>
            </div>
          `;
        }
      };

      rec.onerror = (event: any) => {
        if (resEl) {
          resEl.classList.remove('hidden');
          resEl.innerHTML = `<div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-900/20 text-xs text-rose-700 dark:text-rose-300">Không ghi âm được (${escapeHTML(event?.error || 'unknown')}). Hãy kiểm tra quyền micro của trình duyệt.</div>`;
        }
        resetBtn();
      };

      rec.onend = resetBtn;
      try {
        rec.start();
      } catch {
        resetBtn();
      }
    });
  });
}
