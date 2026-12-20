import { recordStudyDay } from './study-activity';

interface WritingConfig {
  draftKey: string;
  prompt: string;
  minWords: number;
  maxWords: number;
  parentLessonId?: string;
  allSubProgressKeys?: string[];
}

interface WritingDraft {
  text: string;
  rubric: number[];
  updatedAt: string;
}

const DRAFTS_KEY = 'lms_writing_drafts';
const PROGRESS_KEY = 'lms_lesson_progress';

const RUBRIC_CRITERIA = [
  'Hoàn thành đúng yêu cầu đề bài & đủ số từ',
  'Ý rõ ràng, có ví dụ hoặc dẫn chứng hỗ trợ',
  'Bố cục mạch lạc và sử dụng từ nối hợp lý',
  'Từ vựng phù hợp chủ đề, ít lặp từ',
  'Ngữ pháp, chính tả và dấu câu chính xác',
];

function readDrafts(): Record<string, WritingDraft> {
  try {
    const parsed = JSON.parse(localStorage.getItem(DRAFTS_KEY) || '{}');
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveDraft(key: string, draft: WritingDraft): void {
  try {
    const map = readDrafts();
    map[key] = draft;
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

function countMetrics(text: string): { words: number; sentences: number; paragraphs: number } {
  const trimmed = text.trim();
  if (!trimmed) return { words: 0, sentences: 0, paragraphs: 0 };
  const words = trimmed.split(/\s+/).filter(Boolean).length;
  const sentences = trimmed.split(/[.!?]+/).map(s => s.trim()).filter(Boolean).length;
  const paragraphs = trimmed.split(/\n+/).map(p => p.trim()).filter(Boolean).length;
  return { words, sentences, paragraphs };
}

function markWritingComplete(cfg: WritingConfig, rubricTotal: number): void {
  try {
    const parsed = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
    const progress = parsed && typeof parsed === 'object' ? parsed : {};
    const now = new Date().toISOString();
    progress[cfg.draftKey] = {
      ...(progress[cfg.draftKey] || {}),
      completed: true,
      lastVisited: now,
      completedAt: now,
      score: rubricTotal * 10,
    };
    if (
      cfg.parentLessonId &&
      Array.isArray(cfg.allSubProgressKeys) &&
      cfg.allSubProgressKeys.length > 0 &&
      cfg.allSubProgressKeys.every(k => Boolean(progress[k]?.completed))
    ) {
      progress[cfg.parentLessonId] = {
        ...(progress[cfg.parentLessonId] || {}),
        completed: true,
        lastVisited: now,
        completedAt: now,
      };
    }
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    window.dispatchEvent(new CustomEvent('progressUpdated', { detail: progress }));
    recordStudyDay();
  } catch {
    // ignore
  }
}

export function initWritingWorkshop(): void {
  const dataEl = document.getElementById('writing-data');
  const root = document.getElementById('writing-workshop-root');
  if (!dataEl || !root) return;

  let cfg: WritingConfig;
  try {
    cfg = JSON.parse(dataEl.textContent || '{}');
  } catch {
    return;
  }
  if (!cfg.draftKey) return;

  const existing = readDrafts()[cfg.draftKey];
  let rubric: number[] = Array.isArray(existing?.rubric) && existing.rubric.length === 5
    ? existing.rubric.map(n => Math.max(0, Math.min(2, Number(n) || 0)))
    : [0, 0, 0, 0, 0];

  const textarea = root.querySelector<HTMLTextAreaElement>('#ww-textarea');
  const wordsEl = root.querySelector<HTMLElement>('#ww-words');
  const sentencesEl = root.querySelector<HTMLElement>('#ww-sentences');
  const paragraphsEl = root.querySelector<HTMLElement>('#ww-paragraphs');
  const savedBadge = root.querySelector<HTMLElement>('#ww-saved-badge');
  const rubricList = root.querySelector<HTMLElement>('#ww-rubric');
  const rubricTotalEl = root.querySelector<HTMLElement>('#ww-rubric-total');
  const copyBtn = root.querySelector<HTMLButtonElement>('#ww-copy-btn');
  const clearBtn = root.querySelector<HTMLButtonElement>('#ww-clear-btn');
  const completeBtn = root.querySelector<HTMLButtonElement>('#ww-complete-btn');
  const statusEl = root.querySelector<HTMLElement>('#ww-status');

  if (!textarea || !rubricList) return;
  textarea.value = existing?.text || '';

  const updateMetrics = () => {
    const m = countMetrics(textarea.value);
    if (wordsEl) {
      wordsEl.textContent = `${m.words} từ`;
      const inRange = m.words >= cfg.minWords && m.words <= cfg.maxWords;
      wordsEl.className = `px-3 py-1 rounded-full text-xs font-bold ${
        m.words === 0
          ? 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
          : inRange
            ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300'
            : 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300'
      }`;
    }
    if (sentencesEl) sentencesEl.textContent = `${m.sentences} câu`;
    if (paragraphsEl) paragraphsEl.textContent = `${m.paragraphs} đoạn`;
  };

  const renderRubric = () => {
    rubricList.innerHTML = RUBRIC_CRITERIA.map((label, idx) => `
      <div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600">
        <span class="text-sm text-gray-800 dark:text-gray-200 flex-1 min-w-[180px]">${idx + 1}. ${label}</span>
        <div class="flex items-center gap-1.5">
          ${[0, 1, 2].map(score => `
            <button type="button" data-rubric-idx="${idx}" data-rubric-val="${score}"
              class="w-9 h-8 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                rubric[idx] === score
                  ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                  : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-blue-400'
              }">${score}</button>
          `).join('')}
        </div>
      </div>
    `).join('');

    const total = rubric.reduce((a, b) => a + b, 0);
    if (rubricTotalEl) rubricTotalEl.textContent = `${total} / 10 điểm`;

    rubricList.querySelectorAll<HTMLButtonElement>('[data-rubric-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.rubricIdx || '0', 10);
        const val = parseInt(btn.dataset.rubricVal || '0', 10);
        rubric[idx] = val;
        saveDraft(cfg.draftKey, { text: textarea.value, rubric, updatedAt: new Date().toISOString() });
        renderRubric();
      });
    });
  };

  let timer: number | undefined;
  const persistNow = () => {
    saveDraft(cfg.draftKey, { text: textarea.value, rubric, updatedAt: new Date().toISOString() });
    if (savedBadge) {
      savedBadge.textContent = '✓ Đã tự lưu';
      savedBadge.classList.remove('opacity-0');
    }
  };

  textarea.addEventListener('input', () => {
    updateMetrics();
    if (savedBadge) savedBadge.textContent = 'Đang lưu...';
    window.clearTimeout(timer);
    timer = window.setTimeout(persistNow, 300);
  });

  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(textarea.value);
      if (statusEl) statusEl.textContent = '📋 Đã sao chép bài viết vào clipboard.';
    } catch {
      if (statusEl) statusEl.textContent = 'Không sao chép tự động được, hãy chọn văn bản và nhấn Ctrl+C.';
    }
  });

  clearBtn?.addEventListener('click', () => {
    if (!confirm('Bạn có chắc muốn xóa toàn bộ bản nháp này?')) return;
    textarea.value = '';
    rubric = [0, 0, 0, 0, 0];
    updateMetrics();
    renderRubric();
    persistNow();
    if (statusEl) statusEl.textContent = 'Đã xóa bản nháp.';
  });

  completeBtn?.addEventListener('click', () => {
    persistNow();
    const total = rubric.reduce((a, b) => a + b, 0);
    markWritingComplete(cfg, total);
    if (statusEl) {
      statusEl.textContent = `✅ Đã lưu bản nháp (${countMetrics(textarea.value).words} từ, tự chấm ${total}/10) và đánh dấu hoàn thành phần viết!`;
    }
  });

  updateMetrics();
  renderRubric();
}
