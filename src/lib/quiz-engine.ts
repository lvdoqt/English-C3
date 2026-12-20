import type { Exercise } from './lessons';
import { recordMistake } from './mistakes';
import { recordStudyDay } from './study-activity';

export interface QuizPayload {
  exercises: Exercise[];
  progressKey?: string;
  parentLessonId?: string;
  allSubProgressKeys?: string[];
}

const STORAGE_KEY = 'lms_lesson_progress';

const MATCH_COLORS = [
  { border: 'border-blue-500', bg: 'bg-blue-100', ring: 'ring-blue-400', darkBg: 'dark:bg-blue-900/40' },
  { border: 'border-emerald-500', bg: 'bg-emerald-100', ring: 'ring-emerald-400', darkBg: 'dark:bg-emerald-900/40' },
  { border: 'border-purple-500', bg: 'bg-purple-100', ring: 'ring-purple-400', darkBg: 'dark:bg-purple-900/40' },
  { border: 'border-amber-500', bg: 'bg-amber-100', ring: 'ring-amber-400', darkBg: 'dark:bg-amber-900/40' },
  { border: 'border-pink-500', bg: 'bg-pink-100', ring: 'ring-pink-400', darkBg: 'dark:bg-pink-900/40' },
  { border: 'border-cyan-500', bg: 'bg-cyan-100', ring: 'ring-cyan-400', darkBg: 'dark:bg-cyan-900/40' },
  { border: 'border-indigo-500', bg: 'bg-indigo-100', ring: 'ring-indigo-400', darkBg: 'dark:bg-indigo-900/40' },
  { border: 'border-rose-500', bg: 'bg-rose-100', ring: 'ring-rose-400', darkBg: 'dark:bg-rose-900/40' },
  { border: 'border-teal-500', bg: 'bg-teal-100', ring: 'ring-teal-400', darkBg: 'dark:bg-teal-900/40' },
  { border: 'border-orange-500', bg: 'bg-orange-100', ring: 'ring-orange-400', darkBg: 'dark:bg-orange-900/40' },
];

function matchColorFor(i: string | number) {
  const n = typeof i === 'number' ? i : parseInt(i, 10) || 0;
  return MATCH_COLORS[((n % MATCH_COLORS.length) + MATCH_COLORS.length) % MATCH_COLORS.length];
}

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

function shuffleArray<T>(array: T[]): T[] {
  const out = [...array];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function saveQuizProgress(payload: QuizPayload, scorePercent: number | null) {
  const key = payload.progressKey;
  if (!key) return;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    const progress = parsed && typeof parsed === 'object' ? parsed : {};
    const now = new Date().toISOString();

    progress[key] = {
      ...(progress[key] || {}),
      completed: true,
      lastVisited: now,
      completedAt: now,
      ...(scorePercent !== null ? { score: Math.round(scorePercent) } : {}),
    };

    if (
      payload.parentLessonId &&
      Array.isArray(payload.allSubProgressKeys) &&
      payload.allSubProgressKeys.length > 0 &&
      payload.allSubProgressKeys.every(k => Boolean(progress[k]?.completed))
    ) {
      progress[payload.parentLessonId] = {
        ...(progress[payload.parentLessonId] || {}),
        completed: true,
        lastVisited: now,
        completedAt: now,
      };
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    window.dispatchEvent(new CustomEvent('progressUpdated', { detail: progress }));
  } catch {
    // Ignore storage quota/security errors
  }
}

export function initQuizEngine() {
  const dataEl = document.getElementById('quiz-data');
  const quizContainer = document.getElementById('quiz-container');
  const quizControls = document.getElementById('quiz-controls');
  const submitBtn = document.getElementById('submit-btn');
  const resultsDiv = document.getElementById('quiz-results');
  const retryBtn = document.getElementById('retry-btn');

  if (!dataEl || !quizContainer || !quizControls || !submitBtn || !resultsDiv || !retryBtn) {
    return;
  }

  let payload: QuizPayload;
  try {
    payload = JSON.parse(dataEl.textContent || '{}');
  } catch {
    return;
  }

  const rawExercises = Array.isArray(payload.exercises) ? payload.exercises : [];
  if (rawExercises.length === 0) return;

  // Guarantee unique runtime IDs for every exercise
  const exercises: any[] = rawExercises.map((ex, i) => ({
    ...ex,
    id: (ex as any).id || `q-${i + 1}`,
  }));

  const MATCH_LEFT_BASE = [
    'matching-left-item', 'cursor-pointer', 'p-4', 'rounded-xl', 'border-2',
    'bg-white', 'dark:bg-gray-800', 'text-center', 'font-bold',
    'text-gray-800', 'dark:text-gray-200', 'transition-all',
  ];
  const MATCH_RIGHT_BASE = [
    'matching-right-item', 'cursor-pointer', 'p-4', 'rounded-xl', 'border-2',
    'bg-white', 'dark:bg-gray-800', 'text-center', 'font-bold',
    'text-gray-800', 'dark:text-gray-200', 'transition-all',
  ];
  const MATCH_LEFT_UN = [
    'border-pink-200', 'dark:border-pink-700', 'hover:border-pink-400',
    'hover:bg-pink-50', 'dark:hover:bg-pink-900/30',
  ];
  const MATCH_RIGHT_UN = [
    'border-rose-200', 'dark:border-rose-700', 'hover:border-rose-400',
    'hover:bg-rose-50', 'dark:hover:bg-rose-900/30',
  ];

  let userAnswers: Record<string, any> = {};
  let currentExercises: any[] = [];

  function prepareQuizData() {
    const mcq = exercises.filter(ex => ex.type === 'mcq' || !ex.type);
    const msq = exercises.filter(ex => ex.type === 'msq');
    const sa = exercises.filter(ex => ex.type === 'sa');
    const reading = exercises.filter(ex => ex.type === 'reading');
    const matching = exercises.filter(ex => ex.type === 'matching');
    const fib = exercises.filter(ex => ex.type === 'fib' || ex.type === 'fill_in_blank');
    const essay = exercises.filter(ex => ex.type === 'essay' || ex.type === 'tl');

    const shuffledMCQ = shuffleArray(mcq).map(ex => {
      if (!Array.isArray(ex.options)) return ex;
      const withIdx = ex.options.map((opt: string, i: number) => ({ text: opt, originalIndex: i }));
      const shuffled = shuffleArray(withIdx);
      const newCorrect = shuffled.findIndex(o => o.originalIndex === ex.correct);
      return { ...ex, options: shuffled.map(o => o.text), correct: newCorrect };
    });

    currentExercises = [
      ...shuffledMCQ,
      ...shuffleArray(msq),
      ...shuffleArray(sa),
      ...shuffleArray(reading),
      ...shuffleArray(matching),
      ...shuffleArray(fib),
      ...shuffleArray(essay),
    ];
  }

  function renderQuiz() {
    userAnswers = {};
    quizContainer!.innerHTML = '';
    resultsDiv!.classList.add('hidden');
    quizControls!.classList.remove('hidden');

    currentExercises.forEach((exercise, index) => {
      const questionDiv = document.createElement('div');
      questionDiv.dataset.id = exercise.id;
      questionDiv.dataset.type = exercise.type || 'mcq';

      if (exercise.type === 'reading') {
        questionDiv.className = 'bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-indigo-900/20 dark:to-violet-900/20 rounded-2xl shadow-lg p-8 border-2 border-indigo-200 dark:border-indigo-700';

        const questionsHTML = (exercise.questions || []).map((q: any, qi: number) => `
          <div class="reading-q-block mb-6 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-indigo-100 dark:border-indigo-800">
            <div class="flex items-start mb-4">
              <span class="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-lg flex items-center justify-center font-bold mr-3 text-sm">${qi + 1}</span>
              <div class="flex-1">
                <div class="text-base font-semibold text-gray-900 dark:text-gray-100 mb-3">${escapeHTML(q.question)}</div>
                <div class="space-y-2">
                  ${(q.options || []).map((opt: string, oi: number) => `
                    <label class="flex items-start p-3 border-2 border-indigo-100 dark:border-indigo-800 rounded-lg cursor-pointer transition-all hover:border-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 option-label-reading group">
                      <input type="radio" name="reading-${escapeHTML(exercise.id)}-q${qi}" value="${oi}" data-question-index="${qi}"
                        class="mt-1 mr-3 w-4 h-4 text-indigo-600" />
                      <span class="flex-1 option-text text-gray-700 dark:text-gray-300">${escapeHTML(opt)}</span>
                    </label>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        `).join('');

        questionDiv.innerHTML = `
          <div class="mb-6">
            <div class="flex items-center mb-4">
              <span class="inline-block px-4 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-bold rounded-full shadow-md">📖 Đọc hiểu</span>
            </div>
            <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border-2 border-indigo-200 dark:border-indigo-700 mb-6">
              <div class="text-gray-800 dark:text-gray-200 leading-relaxed whitespace-pre-line">${escapeHTML(exercise.passage)}</div>
            </div>
            <div class="space-y-4">
              <h3 class="text-lg font-bold text-indigo-900 dark:text-indigo-300 mb-3">Câu hỏi:</h3>
              ${questionsHTML}
            </div>
          </div>
        `;

        questionDiv.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach(radio => {
          radio.addEventListener('change', e => {
            const target = e.target as HTMLInputElement;
            const qi = parseInt(target.dataset.questionIndex || '0', 10);
            if (!userAnswers[exercise.id]) userAnswers[exercise.id] = {};
            userAnswers[exercise.id][qi] = parseInt(target.value, 10);
          });
        });
      } else if (exercise.type === 'matching') {
        questionDiv.className = 'bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20 rounded-2xl shadow-lg p-8 border-2 border-pink-200 dark:border-pink-700';
        const pairs: { left: string; right: string }[] = exercise.pairs || [];
        const leftItems = pairs.map((p, i) => ({ text: p.left, index: i }));
        const rightItems = shuffleArray(pairs.map((p, i) => ({ text: p.right, originalIndex: i })));
        const matches: Record<string, string> = {};
        userAnswers[exercise.id] = {};

        questionDiv.innerHTML = `
          <div class="flex items-start mb-6">
            <span class="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-pink-600 to-rose-600 text-white rounded-xl flex items-center justify-center font-bold mr-4 shadow-lg">${index + 1}</span>
            <div class="flex-1">
              <div class="flex items-center mb-4">
                <span class="inline-block px-4 py-2 bg-gradient-to-r from-pink-600 to-rose-600 text-white text-sm font-bold rounded-full shadow-md">🔗 Ghép nối</span>
              </div>
              <div class="text-lg font-bold text-gray-900 dark:text-gray-100 mb-5">${escapeHTML(exercise.question || exercise.heading || 'Ghép các cặp tương ứng:')}</div>
              <div class="flex flex-col md:flex-row gap-6">
                <div class="flex-1">
                  <h4 class="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-3 text-center uppercase tracking-wider">Cột A</h4>
                  <div class="space-y-3">
                    ${leftItems.map(item => `
                      <div class="${[...MATCH_LEFT_BASE, ...MATCH_LEFT_UN].join(' ')}" data-left-index="${item.index}">${escapeHTML(item.text)}</div>
                    `).join('')}
                  </div>
                </div>
                <div class="flex-1">
                  <h4 class="text-sm font-semibold text-emerald-800 dark:text-emerald-300 mb-3 text-center uppercase tracking-wider">Cột B</h4>
                  <div class="space-y-3">
                    ${rightItems.map(item => `
                      <div class="${[...MATCH_RIGHT_BASE, ...MATCH_RIGHT_UN].join(' ')}" data-right-original-index="${item.originalIndex}">${escapeHTML(item.text)}</div>
                    `).join('')}
                  </div>
                </div>
              </div>
              <div class="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
                💡 Nhấp vào một mục bên trái, sau đó nhấp vào mục tương ứng bên phải để ghép cặp. Nhấp lại cặp đã ghép để hủy.
              </div>
            </div>
          </div>
        `;

        const leftEls = questionDiv.querySelectorAll<HTMLElement>('.matching-left-item');
        const rightEls = questionDiv.querySelectorAll<HTMLElement>('.matching-right-item');
        let selectedLeft: string | null = null;

        const mLClass = (li: string) => {
          const ri = matches[li];
          const c = ri !== undefined ? matchColorFor(li) : null;
          return [...MATCH_LEFT_BASE, ...(c ? [c.border, c.bg, c.ring, c.darkBg] : MATCH_LEFT_UN)].join(' ');
        };
        const mRClass = (ri: string) => {
          const left = Object.keys(matches).find(li => matches[li] === ri);
          const c = left !== undefined ? matchColorFor(left) : null;
          return [...MATCH_RIGHT_BASE, ...(c ? [c.border, c.bg, c.ring, c.darkBg] : MATCH_RIGHT_UN)].join(' ');
        };
        const paintMatching = () => {
          leftEls.forEach(el => { el.className = mLClass(el.dataset.leftIndex || '0'); });
          rightEls.forEach(el => {
            const ri = el.dataset.rightOriginalIndex || '0';
            el.className = mRClass(ri);
            el.style.opacity = Object.keys(matches).find(li => matches[li] === ri) !== undefined ? '1' : '0.75';
          });
          userAnswers[exercise.id] = { ...matches };
        };

        leftEls.forEach(el => {
          el.addEventListener('click', () => {
            const li = el.dataset.leftIndex || '0';
            if (matches[li] !== undefined) {
              delete matches[li];
              selectedLeft = null;
              paintMatching();
              return;
            }
            selectedLeft = li;
            leftEls.forEach(x => x.classList.remove('ring-2', 'ring-blue-500', 'bg-blue-200', 'dark:bg-blue-900/50'));
            el.classList.add('ring-2', 'ring-blue-500', 'bg-blue-200', 'dark:bg-blue-900/50');
          });
        });

        rightEls.forEach(el => {
          el.addEventListener('click', () => {
            const ri = el.dataset.rightOriginalIndex || '0';
            if (selectedLeft === null) {
              const existingLeft = Object.keys(matches).find(li => matches[li] === ri);
              if (existingLeft !== undefined) {
                delete matches[existingLeft];
                paintMatching();
              }
              return;
            }
            Object.keys(matches).forEach(k => { if (matches[k] === ri) delete matches[k]; });
            delete matches[selectedLeft];
            matches[selectedLeft] = ri;
            selectedLeft = null;
            paintMatching();
          });
        });

        paintMatching();
      } else if (exercise.type === 'fib' || exercise.type === 'fill_in_blank') {
        questionDiv.className = 'bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20 rounded-2xl shadow-lg p-8 border-2 border-teal-200 dark:border-teal-700';
        const sentences: string[] = Array.isArray(exercise.sentences)
          ? exercise.sentences
          : [String(exercise.question || '').replace(/_{2,}/, '{0}')];
        const blanks: string[] = Array.isArray(exercise.blanks)
          ? exercise.blanks
          : [String(exercise.answer ?? exercise.correct ?? '')];
        const fibMode = exercise.mode || 'hard';
        const wordBank = fibMode === 'easy' ? shuffleArray([...new Set(blanks.map(w => String(w).trim()))]) : [];

        const sentencesHTML = sentences.map((s, si) => {
          const parts = String(s).split(/\{(\d+)\}/);
          let html = '<div class="fib-sentence flex items-center flex-wrap gap-2 p-4 bg-white dark:bg-gray-800 rounded-xl border-2 border-teal-100 dark:border-teal-800 mb-3">';
          html += `<span class="text-sm font-bold text-teal-700 dark:text-teal-300 mr-1 shrink-0">${si + 1}.</span>`;
          parts.forEach((part, i) => {
            if (i % 2 === 0) {
              html += `<span class="text-gray-800 dark:text-gray-200">${escapeHTML(part)}</span>`;
            } else {
              const blankIdx = parseInt(part, 10);
              html += `<input type="text" ${fibMode === 'easy' ? 'readonly' : ''} class="fib-input ${fibMode === 'easy' ? 'fib-drop cursor-pointer text-center font-bold' : 'inline-block'} min-w-[7rem] w-32 px-3 py-1.5 border-2 border-teal-300 dark:border-teal-600 rounded-lg ${fibMode === 'easy' ? '' : 'focus:border-teal-500 focus:ring-2 focus:ring-teal-200'} transition-all text-center font-medium text-gray-800 dark:text-gray-200 dark:bg-gray-700" data-blank-index="${blankIdx}" placeholder="${fibMode === 'easy' ? 'chọn/kéo từ' : '...'}" autocomplete="off" />`;
            }
          });
          html += '</div>';
          return html;
        }).join('');

        const wordBankHTML = fibMode === 'easy' ? `
          <div class="mb-4 p-3 bg-amber-50 dark:bg-amber-900/20 border-2 border-dashed border-amber-300 dark:border-amber-700 rounded-xl">
            <p class="text-sm font-semibold text-amber-800 dark:text-amber-300 mb-2">🔤 Ngân hàng từ — nhấp chọn ô trống rồi nhấp vào từ, hoặc kéo từ vào ô trống:</p>
            <div class="flex flex-wrap gap-2">
              ${wordBank.map(w => `
                <div class="fib-chip cursor-pointer px-3 py-1.5 bg-white dark:bg-gray-800 border-2 border-amber-300 dark:border-amber-700 rounded-lg text-sm font-bold text-gray-800 dark:text-gray-200 hover:border-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-all" draggable="true" data-text="${escapeHTML(w)}">${escapeHTML(w)}</div>
              `).join('')}
            </div>
          </div>` : '';

        questionDiv.innerHTML = `
          <div class="flex items-start mb-6">
            <span class="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-teal-600 to-cyan-600 text-white rounded-xl flex items-center justify-center font-bold mr-4 shadow-lg">${index + 1}</span>
            <div class="flex-1">
              <div class="flex items-center mb-4">
                <span class="inline-block px-4 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white text-sm font-bold rounded-full shadow-md">✏️ Điền vào chỗ trống</span>
              </div>
              <div class="text-lg font-bold text-gray-900 dark:text-gray-100 mb-5">${escapeHTML(exercise.question_text || 'Điền từ thích hợp vào chỗ trống:')}</div>
              <div class="fib-container">${wordBankHTML}${sentencesHTML}</div>
            </div>
          </div>
        `;

        userAnswers[exercise.id] = {};

        if (fibMode === 'easy') {
          const chips = questionDiv.querySelectorAll<HTMLElement>('.fib-chip');
          const dropInputs = questionDiv.querySelectorAll<HTMLInputElement>('.fib-drop');
          let selectedBlank: HTMLInputElement | null = null;

          const findChip = (word: string) => {
            for (const c of Array.from(chips)) {
              if ((c.dataset.text || '') === word && !c.classList.contains('opacity-30')) return c;
            }
            for (const c of Array.from(chips)) {
              if ((c.dataset.text || '') === word) return c;
            }
            return null;
          };

          const placeWord = (inp: HTMLInputElement | null, word: string) => {
            if (!inp || !word) return;
            const chip = findChip(word);
            if (chip && chip.classList.contains('opacity-30')) return;
            if (inp.value) {
              const prevChip = findChip(inp.value);
              if (prevChip) prevChip.classList.remove('opacity-30', 'pointer-events-none');
            }
            inp.value = word;
            inp.classList.remove('border-amber-500', 'ring-2', 'ring-amber-300');
            userAnswers[exercise.id][inp.dataset.blankIndex || '0'] = word;
            if (chip) chip.classList.add('opacity-30', 'pointer-events-none');
            selectedBlank = null;
            dropInputs.forEach(x => x.classList.remove('border-amber-500', 'ring-2', 'ring-amber-300'));
          };

          dropInputs.forEach(inp => {
            inp.addEventListener('click', () => {
              const bi = inp.dataset.blankIndex || '0';
              if (inp.value) {
                const chip = findChip(inp.value);
                if (chip) chip.classList.remove('opacity-30', 'pointer-events-none');
                inp.value = '';
                delete userAnswers[exercise.id][bi];
                selectedBlank = null;
                return;
              }
              selectedBlank = inp;
              dropInputs.forEach(x => x.classList.remove('border-amber-500', 'ring-2', 'ring-amber-300'));
              inp.classList.add('border-amber-500', 'ring-2', 'ring-amber-300');
            });
            inp.addEventListener('dragover', e => e.preventDefault());
            inp.addEventListener('drop', e => {
              e.preventDefault();
              placeWord(inp, e.dataTransfer?.getData('text/plain') || '');
            });
          });

          chips.forEach(chip => {
            chip.addEventListener('click', () => {
              if (selectedBlank) placeWord(selectedBlank, chip.dataset.text || '');
            });
            chip.addEventListener('dragstart', e => {
              e.dataTransfer?.setData('text/plain', chip.dataset.text || '');
            });
          });
        } else {
          questionDiv.querySelectorAll<HTMLInputElement>('.fib-input').forEach(inp => {
            inp.addEventListener('input', e => {
              const target = e.target as HTMLInputElement;
              userAnswers[exercise.id][target.dataset.blankIndex || '0'] = target.value.trim();
            });
          });
        }
      } else if (exercise.type === 'essay' || exercise.type === 'tl') {
        questionDiv.className = 'bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl shadow-lg p-8 border-2 border-purple-200 dark:border-purple-700';
        questionDiv.innerHTML = `
          <div class="flex items-start mb-6">
            <span class="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-xl flex items-center justify-center font-bold mr-4 shadow-lg">${index + 1}</span>
            <div class="flex-1">
              <div class="flex items-center mb-4">
                <span class="inline-block px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-bold rounded-full shadow-md">✍️ Câu hỏi tự luận</span>
              </div>
              <div class="text-lg font-bold text-gray-900 dark:text-gray-100 mb-6 leading-relaxed whitespace-pre-line">${escapeHTML(exercise.question || exercise.question_text)}</div>
              <div class="mb-6 essay-input-wrap">
                <label class="block text-sm font-semibold text-purple-800 dark:text-purple-300 mb-3">📝 Câu trả lời của bạn:</label>
                <textarea
                  rows="8"
                  class="essay-textarea w-full p-4 border-2 border-purple-300 dark:border-purple-600 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all resize-y dark:bg-gray-800 dark:text-gray-100"
                  placeholder="Nhập câu trả lời của bạn vào đây..."
                ></textarea>
                ${exercise.answer_guide ? `
                <div class="mt-3 p-3 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-400 rounded">
                  <p class="text-xs font-semibold text-blue-800 dark:text-blue-300 mb-1">💡 Gợi ý:</p>
                  <div class="text-xs text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">${escapeHTML(exercise.answer_guide)}</div>
                </div>` : ''}
              </div>
              <div class="essay-solution hidden space-y-4">
                <div class="bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 rounded-lg p-5">
                  <span class="font-bold text-purple-900 dark:text-purple-300">📝 Câu trả lời của bạn</span>
                  <div class="text-sm text-gray-800 dark:text-gray-300 leading-relaxed whitespace-pre-wrap student-essay-answer mt-2"></div>
                </div>
                <div class="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 rounded-lg p-5">
                  <span class="font-bold text-green-900 dark:text-green-300">✅ Tiêu chí / Gợi ý chấm</span>
                  <div class="text-sm text-gray-800 dark:text-gray-300 leading-relaxed mt-2 whitespace-pre-line">${escapeHTML(exercise.explanation || exercise.answer_guide || '')}</div>
                </div>
              </div>
            </div>
          </div>
        `;
      } else if (exercise.type === 'sa') {
        questionDiv.className = 'bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl shadow-lg p-8 border-2 border-green-200 dark:border-green-700';
        questionDiv.innerHTML = `
          <div class="flex items-start mb-6">
            <span class="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-600 text-white rounded-xl flex items-center justify-center font-bold mr-4 shadow-lg">${index + 1}</span>
            <div class="flex-1">
              <div class="flex items-center mb-4">
                <span class="inline-block px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white text-sm font-bold rounded-full shadow-md">✏️ Trả lời ngắn</span>
              </div>
              <div class="text-lg font-bold text-gray-900 dark:text-gray-100 mb-6 leading-relaxed">${escapeHTML(exercise.question_text || exercise.question)}</div>
              <div class="mb-6">
                <input
                  type="text"
                  class="sa-input w-full max-w-xs p-3 border-2 border-green-300 dark:border-green-600 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all font-medium text-lg dark:bg-gray-800 dark:text-gray-100"
                  placeholder="Nhập câu trả lời..."
                  autocomplete="off"
                />
              </div>
              <div class="sa-result hidden mt-4"></div>
            </div>
          </div>
        `;

        const inp = questionDiv.querySelector<HTMLInputElement>('.sa-input');
        inp?.addEventListener('input', e => {
          userAnswers[exercise.id] = (e.target as HTMLInputElement).value;
        });
      } else if (exercise.type === 'msq') {
        questionDiv.className = 'bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 rounded-2xl shadow-lg p-8 border-2 border-orange-200 dark:border-orange-700';
        const optLabels = ['a', 'b', 'c', 'd', 'e', 'f'];
        questionDiv.innerHTML = `
          <div class="flex items-start mb-6">
            <span class="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-600 text-white rounded-xl flex items-center justify-center font-bold mr-4 shadow-lg">${index + 1}</span>
            <div class="flex-1">
              <div class="flex items-center mb-4">
                <span class="inline-block px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-600 text-white text-sm font-bold rounded-full shadow-md">⚖️ Đúng / Sai</span>
              </div>
              <div class="text-base font-bold text-gray-900 dark:text-gray-100 mb-5 leading-relaxed">${escapeHTML(exercise.question_text || exercise.question)}</div>
              <div class="space-y-3">
                ${(exercise.options || []).map((opt: string, oi: number) => `
                  <div class="msq-row flex flex-wrap items-center gap-3 p-4 border-2 border-orange-200 dark:border-orange-700 rounded-xl bg-white dark:bg-gray-800 hover:border-orange-300 transition-all" data-opt-index="${oi}">
                    <span class="flex-shrink-0 w-7 h-7 bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300 rounded-lg flex items-center justify-center font-bold text-sm">${optLabels[oi] || (oi + 1)})</span>
                    <span class="flex-1 text-gray-800 dark:text-gray-200 text-sm leading-relaxed min-w-[160px]">${escapeHTML(opt)}</span>
                    <div class="flex items-center gap-2 flex-shrink-0">
                      <label class="msq-choice flex items-center gap-1.5 px-3 py-1.5 border-2 border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer hover:border-green-400 hover:bg-green-50 dark:hover:bg-green-900/30 transition-all text-sm font-medium text-gray-600 dark:text-gray-300">
                        <input type="radio" name="msq-${escapeHTML(exercise.id)}-opt${oi}" value="true" class="w-3.5 h-3.5 text-green-600 accent-green-500" />
                        Đúng
                      </label>
                      <label class="msq-choice flex items-center gap-1.5 px-3 py-1.5 border-2 border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer hover:border-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 transition-all text-sm font-medium text-gray-600 dark:text-gray-300">
                        <input type="radio" name="msq-${escapeHTML(exercise.id)}-opt${oi}" value="false" class="w-3.5 h-3.5 text-red-600 accent-red-500" />
                        Sai
                      </label>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `;

        userAnswers[exercise.id] = {};
        (exercise.options || []).forEach((_: string, oi: number) => {
          questionDiv.querySelectorAll<HTMLInputElement>(`input[name="msq-${CSS.escape(exercise.id)}-opt${oi}"]`).forEach(radio => {
            radio.addEventListener('change', e => {
              const target = e.target as HTMLInputElement;
              userAnswers[exercise.id][oi] = target.value === 'true';
              const row = questionDiv.querySelector(`.msq-row[data-opt-index="${oi}"]`);
              row?.querySelectorAll('.msq-choice').forEach(lbl => {
                lbl.classList.remove('border-green-400', 'bg-green-100', 'border-red-400', 'bg-red-100');
              });
              const selLbl = target.closest('label');
              selLbl?.classList.add(
                target.value === 'true' ? 'border-green-400' : 'border-red-400',
                target.value === 'true' ? 'bg-green-100' : 'bg-red-100'
              );
            });
          });
        });
      } else {
        // MCQ default
        questionDiv.className = 'bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl shadow-lg p-8 border-2 border-blue-200 dark:border-blue-700';
        const mcqLabels = ['A', 'B', 'C', 'D', 'E', 'F'];
        questionDiv.innerHTML = `
          <div class="flex items-start mb-6">
            <span class="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-600 text-white rounded-xl flex items-center justify-center font-bold mr-4 shadow-lg">${index + 1}</span>
            <div class="flex-1">
              <div class="flex items-center mb-4">
                <span class="inline-block px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-bold rounded-full shadow-md">☑️ Trắc nghiệm</span>
              </div>
              <div class="text-lg font-bold text-gray-900 dark:text-gray-100 mb-5 leading-relaxed">${escapeHTML(exercise.question || exercise.question_text)}</div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                ${(exercise.options || []).map((opt: string, oi: number) => `
                  <label class="flex items-center gap-3 p-4 border-2 border-blue-200 dark:border-blue-700 rounded-xl cursor-pointer transition-all hover:border-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:shadow-md option-label group">
                    <input type="radio" name="question-${escapeHTML(exercise.id)}" value="${oi}" class="hidden" />
                    <span class="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-900/40 group-hover:bg-blue-200 text-blue-700 dark:text-blue-300 rounded-lg flex items-center justify-center font-bold text-sm transition-all mcq-letter">${mcqLabels[oi] || (oi + 1)}.</span>
                    <span class="flex-1 option-text text-gray-800 dark:text-gray-200 group-hover:text-blue-900 font-medium text-sm leading-snug">${escapeHTML(opt)}</span>
                  </label>
                `).join('')}
              </div>
            </div>
          </div>
        `;

        questionDiv.querySelectorAll('.option-label').forEach(lbl => {
          lbl.addEventListener('click', () => {
            questionDiv.querySelectorAll('.option-label').forEach(l => {
              l.classList.remove('border-blue-500', 'bg-blue-100');
              const lt = l.querySelector('.mcq-letter');
              if (lt) {
                lt.classList.remove('bg-blue-600', 'text-white');
                lt.classList.add('bg-blue-100', 'text-blue-700');
              }
            });
            lbl.classList.add('border-blue-500', 'bg-blue-100');
            const letter = lbl.querySelector('.mcq-letter');
            if (letter) {
              letter.classList.remove('bg-blue-100', 'text-blue-700');
              letter.classList.add('bg-blue-600', 'text-white');
            }
          });
        });
        questionDiv.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach(radio => {
          radio.addEventListener('change', e => {
            userAnswers[exercise.id] = parseInt((e.target as HTMLInputElement).value, 10);
          });
        });
      }

      quizContainer!.appendChild(questionDiv);
    });
  }

  function showResults() {
    quizControls!.classList.add('hidden');
    recordStudyDay();
    let totalScore = 0;
    let maxScore = 0;

    currentExercises.forEach((exercise, index) => {
      const questionDiv = quizContainer!.children[index] as HTMLElement;
      if (!questionDiv) return;

      if (exercise.type === 'reading') {
        const userRA = userAnswers[exercise.id] || {};
        let correct = 0;
        const containers = questionDiv.querySelectorAll('.reading-q-block');
        (exercise.questions || []).forEach((q: any, qi: number) => {
          const ua = userRA[qi];
          const ok = ua === q.correct;
          if (ok) { correct++; totalScore += 0.25; }
          else if (Array.isArray(q.options) && typeof q.correct === 'number') {
            recordMistake({
              id: `${window.location.pathname}#${exercise.id}-r${qi}`,
              type: 'mcq',
              skill: 'Đọc hiểu',
              passage: exercise.passage,
              question: q.question,
              options: q.options,
              correct: q.correct,
              explanation: q.explanation || '',
              sourceTitle: document.title.replace(/\s*—.*$/, ''),
              sourceHref: window.location.pathname,
            });
          }
          maxScore += 0.25;
          const qCont = containers[qi];
          if (!qCont) return;
          qCont.querySelectorAll('.option-label-reading').forEach((lbl, oi) => {
            const radio = lbl.querySelector('input');
            if (radio) radio.disabled = true;
            lbl.classList.remove('hover:border-indigo-300', 'hover:bg-indigo-50');
            if (oi === q.correct) {
              lbl.classList.add('bg-green-100', 'border-green-500', 'text-green-900', 'dark:bg-green-900/20', 'dark:text-green-200');
              const st = lbl.querySelector('.option-text');
              if (st) st.textContent = `${st.textContent} ✅`;
            } else if (oi === ua && !ok) {
              lbl.classList.add('bg-red-100', 'border-red-500', 'text-red-900', 'dark:bg-red-900/20', 'dark:text-red-200');
              const st = lbl.querySelector('.option-text');
              if (st) st.textContent = `${st.textContent} ❌`;
            } else {
              lbl.classList.add('opacity-50');
            }
          });
          if (q.explanation) {
            const expDiv = document.createElement('div');
            expDiv.className = 'mt-4 p-4 bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 rounded-lg';
            expDiv.innerHTML = `<div class="flex items-center mb-2"><span class="text-lg mr-2">💡</span><span class="font-bold text-amber-900 dark:text-amber-300">Giải thích</span></div><div class="text-sm text-gray-800 dark:text-gray-300">${escapeHTML(q.explanation)}</div>`;
            qCont.appendChild(expDiv);
          }
        });
        const sumDiv = document.createElement('div');
        sumDiv.className = 'mt-6 p-5 bg-indigo-100 dark:bg-indigo-900/30 border-2 border-indigo-300 dark:border-indigo-700 rounded-xl text-center';
        sumDiv.innerHTML = `<span class="text-xl font-bold text-indigo-900 dark:text-indigo-300">Kết quả đọc hiểu: ${correct}/${(exercise.questions || []).length} câu đúng</span>`;
        questionDiv.appendChild(sumDiv);
        return;
      }

      if (exercise.type === 'matching') {
        const pairs: { left: string; right: string }[] = exercise.pairs || [];
        const ua = userAnswers[exercise.id] || {};
        let correct = 0;
        const total = pairs.length;
        maxScore += total * 0.2;

        pairs.forEach((_, li) => {
          const matchedRi = ua[li];
          const ok = matchedRi !== undefined && parseInt(matchedRi, 10) === li;
          if (ok) { correct++; totalScore += 0.2; }
          const c = matchedRi !== undefined ? matchColorFor(li) : null;
          const leftEl = questionDiv.querySelector<HTMLElement>(`.matching-left-item[data-left-index="${li}"]`);
          if (leftEl) {
            leftEl.className = [...MATCH_LEFT_BASE, ...(c ? [c.border, c.bg, c.ring, c.darkBg] : MATCH_LEFT_UN), 'pointer-events-none'].join(' ');
            leftEl.innerHTML = `${escapeHTML(leftEl.textContent)} <span class="${ok ? 'text-green-600' : 'text-red-500'} font-bold">${ok ? '✅' : '❌'}</span>`;
          }
          if (matchedRi !== undefined) {
            const rightEl = questionDiv.querySelector<HTMLElement>(`.matching-right-item[data-right-original-index="${matchedRi}"]`);
            if (rightEl && !rightEl.dataset.graded) {
              rightEl.dataset.graded = '1';
              rightEl.className = [...MATCH_RIGHT_BASE, ...(c ? [c.border, c.bg, c.ring, c.darkBg] : MATCH_RIGHT_UN), 'pointer-events-none'].join(' ');
              rightEl.style.opacity = '1';
              rightEl.innerHTML = `${escapeHTML(rightEl.textContent)} <span class="${ok ? 'text-green-600' : 'text-red-500'} font-bold">${ok ? '✅' : '❌'}</span>`;
            }
          }
          if (!ok) {
            const correctRightEl = questionDiv.querySelector<HTMLElement>(`.matching-right-item[data-right-original-index="${li}"]`);
            if (correctRightEl && !correctRightEl.dataset.graded) {
              correctRightEl.dataset.graded = '1';
              correctRightEl.className = [...MATCH_RIGHT_BASE, 'border-green-500', 'bg-green-100', 'ring-2', 'ring-green-300', 'dark:bg-green-900/40', 'pointer-events-none'].join(' ');
              correctRightEl.style.opacity = '1';
              correctRightEl.innerHTML = `${escapeHTML(correctRightEl.textContent)} <span class="text-green-600 font-bold">✅</span>`;
            }
          }
        });

        const sumDiv = document.createElement('div');
        sumDiv.className = 'mt-6 p-5 bg-pink-100 dark:bg-pink-900/30 border-2 border-pink-300 dark:border-pink-700 rounded-xl text-center';
        sumDiv.innerHTML = `<span class="text-xl font-bold text-pink-900 dark:text-pink-300">Kết quả ghép nối: ${correct}/${total} cặp đúng</span>`;
        questionDiv.appendChild(sumDiv);

        if (exercise.explanation) {
          const expDiv = document.createElement('div');
          expDiv.className = 'mt-4 p-5 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border-l-4 border-amber-500 rounded-xl';
          expDiv.innerHTML = `<div class="flex items-center mb-3"><span class="text-2xl mr-2">💡</span><span class="font-bold text-amber-900 dark:text-amber-300 text-lg">Giải thích</span></div><div class="text-gray-800 dark:text-gray-300 leading-relaxed">${escapeHTML(exercise.explanation)}</div>`;
          questionDiv.appendChild(expDiv);
        }
        return;
      }

      if (exercise.type === 'fib' || exercise.type === 'fill_in_blank') {
        const blanks: string[] = Array.isArray(exercise.blanks)
          ? exercise.blanks
          : [String(exercise.answer ?? exercise.correct ?? '')];
        const ua = userAnswers[exercise.id] || {};
        let correct = 0;
        const total = blanks.length;
        maxScore += total * 0.25;

        blanks.forEach((answer, bi) => {
          const userAns = String(ua[bi] || '').toLowerCase().trim();
          const correctAns = String(answer).toLowerCase().trim();
          const ok = userAns !== '' && userAns === correctAns;
          if (ok) { correct++; totalScore += 0.25; }

          const input = questionDiv.querySelector<HTMLInputElement>(`.fib-input[data-blank-index="${bi}"]`);
          if (input) {
            input.disabled = true;
            input.classList.remove('border-teal-300', 'focus:border-teal-500', 'focus:ring-2', 'focus:ring-teal-200');
            if (ok) {
              input.classList.add('border-green-500', 'bg-green-50', 'text-green-900', 'font-bold');
            } else {
              input.classList.add('border-red-400', 'bg-red-50', 'text-red-900');
              const correctSpan = document.createElement('span');
              correctSpan.className = 'inline-block text-sm font-bold text-green-600 dark:text-green-400 ml-1';
              correctSpan.textContent = `(${answer})`;
              input.parentNode?.insertBefore(correctSpan, input.nextSibling);
            }
          }
        });

        const sumDiv = document.createElement('div');
        sumDiv.className = 'mt-6 p-5 bg-teal-100 dark:bg-teal-900/30 border-2 border-teal-300 dark:border-teal-700 rounded-xl text-center';
        sumDiv.innerHTML = `<span class="text-xl font-bold text-teal-900 dark:text-teal-300">Kết quả điền từ: ${correct}/${total} ô đúng</span>`;
        questionDiv.appendChild(sumDiv);

        if (exercise.explanation) {
          const expDiv = document.createElement('div');
          expDiv.className = 'mt-4 p-5 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border-l-4 border-amber-500 rounded-xl';
          expDiv.innerHTML = `<div class="flex items-center mb-2"><span class="text-xl mr-2">💡</span><span class="font-bold text-amber-900 dark:text-amber-300">Giải thích</span></div><div class="text-gray-800 dark:text-gray-300 leading-relaxed">${escapeHTML(exercise.explanation)}</div>`;
          questionDiv.appendChild(expDiv);
        }
        return;
      }

      if (exercise.type === 'essay' || exercise.type === 'tl') {
        const solDiv = questionDiv.querySelector('.essay-solution');
        const ta = questionDiv.querySelector<HTMLTextAreaElement>('.essay-textarea');
        const wrap = questionDiv.querySelector('.essay-input-wrap');
        if (solDiv) {
          solDiv.classList.remove('hidden');
          const disp = solDiv.querySelector('.student-essay-answer');
          if (disp) disp.textContent = ta?.value.trim() || 'Bạn chưa nhập câu trả lời.';
          wrap?.classList.add('hidden');
          questionDiv.classList.add('ring-2', 'ring-purple-300');
        }
        return;
      }

      if (exercise.type === 'sa') {
        const rawUser = String(userAnswers[exercise.id] || '').trim();
        const rawCorrect = String(exercise.correct ?? exercise.answer ?? '').trim();
        const norm = (s: string) => parseFloat(s.replace(',', '.'));
        const nu = norm(rawUser);
        const nc = norm(rawCorrect);
        const saOk =
          !isNaN(nu) && !isNaN(nc) && rawUser !== '' && rawCorrect !== ''
            ? Math.abs(nu - nc) < 1e-9
            : rawUser.toLowerCase() === rawCorrect.toLowerCase();

        maxScore += 0.5;
        if (saOk) totalScore += 0.5;
        else if (rawCorrect !== '') {
          recordMistake({
            id: `${window.location.pathname}#${exercise.id}`,
            type: 'sa',
            skill: 'Điền từ',
            question: exercise.question_text || exercise.question || '',
            correct: rawCorrect,
            explanation: exercise.explanation || '',
            sourceTitle: document.title.replace(/\s*—.*$/, ''),
            sourceHref: window.location.pathname,
          });
        }

        const inp = questionDiv.querySelector<HTMLInputElement>('.sa-input');
        const res = questionDiv.querySelector('.sa-result');
        if (inp) inp.disabled = true;
        if (res) {
          res.classList.remove('hidden');
          if (saOk) {
            inp?.classList.add('border-green-500', 'bg-green-50', 'text-green-900');
            res.innerHTML = `<div class="p-3 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-lg font-bold">✅ Chính xác! +0.5 điểm</div>`;
          } else {
            inp?.classList.add('border-red-500', 'bg-red-50', 'text-red-900');
            res.innerHTML = `<div class="p-3 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 rounded-lg mb-2 font-bold">❌ Chưa chính xác</div><div class="p-3 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-lg"><span class="font-bold">Đáp án đúng:</span> ${escapeHTML(rawCorrect)}</div>`;
          }
        }
        if (exercise.explanation) {
          const expDiv = document.createElement('div');
          expDiv.className = 'mt-4 p-5 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border-l-4 border-amber-500 rounded-xl';
          expDiv.innerHTML = `<div class="flex items-center mb-2"><span class="text-xl mr-2">💡</span><span class="font-bold text-amber-900 dark:text-amber-300">Giải thích</span></div><div class="text-gray-800 dark:text-gray-300 leading-relaxed">${escapeHTML(exercise.explanation)}</div>`;
          questionDiv.querySelector('.flex-1')?.appendChild(expDiv);
        }
        return;
      }

      if (exercise.type === 'msq') {
        const correctSet: number[] = Array.isArray(exercise.correct) ? exercise.correct : [];
        const usub = userAnswers[exercise.id] || {};
        let earned = 0;
        const msqMax = (exercise.options || []).length * 0.25;
        maxScore += msqMax;

        (exercise.options || []).forEach((_: string, oi: number) => {
          const expectedTrue = correctSet.includes(oi);
          const userChose = usub[oi];
          const ok = userChose === expectedTrue && userChose !== undefined;
          if (ok) { earned += 0.25; totalScore += 0.25; }

          const row = questionDiv.querySelector(`.msq-row[data-opt-index="${oi}"]`);
          if (!row) return;
          row.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach(r => (r.disabled = true));
          row.classList.remove('hover:border-orange-300');
          if (userChose === undefined) {
            row.classList.add('border-gray-400', 'opacity-60');
          } else if (ok) {
            row.classList.remove('border-orange-200');
            row.classList.add('border-green-500', 'bg-green-50', 'dark:bg-green-900/20');
            const si = row.querySelector(`input[value="${userChose ? 'true' : 'false'}"]:checked`);
            const lbl = si?.closest('label');
            if (lbl) lbl.insertAdjacentHTML('beforeend', ' ✅');
          } else {
            row.classList.remove('border-orange-200');
            row.classList.add('border-red-400', 'bg-red-50', 'dark:bg-red-900/20');
            const si = row.querySelector('input:checked');
            const selLbl = si?.closest('label');
            if (selLbl) selLbl.insertAdjacentHTML('beforeend', ' ❌');
            const ci = row.querySelector(`input[value="${expectedTrue ? 'true' : 'false'}"]`);
            const corLbl = ci?.closest('label');
            if (corLbl) {
              corLbl.classList.add('border-green-500', 'bg-green-100');
              corLbl.insertAdjacentHTML('beforeend', ' ✅');
            }
          }
        });

        if (exercise.explanation) {
          const fmt = (n: number) => parseFloat(n.toFixed(2)).toString();
          const expDiv = document.createElement('div');
          expDiv.className = 'mt-6 p-5 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border-l-4 border-amber-500 rounded-xl';
          expDiv.innerHTML = `<div class="flex items-center mb-3"><span class="text-2xl mr-2">💡</span><span class="font-bold text-amber-900 dark:text-amber-300 text-lg">Giải thích</span><span class="ml-auto px-3 py-1 rounded-full text-sm font-bold ${earned === msqMax ? 'bg-green-100 text-green-800' : earned > 0 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}">${fmt(earned)} / ${fmt(msqMax)} điểm</span></div><div class="text-gray-800 dark:text-gray-300 leading-relaxed">${escapeHTML(exercise.explanation)}</div>`;
          questionDiv.querySelector('.flex-1')?.appendChild(expDiv);
        }
        return;
      }

      // MCQ
      const mcqLabels = ['A', 'B', 'C', 'D', 'E', 'F'];
      const ua = userAnswers[exercise.id];
      const ok = ua === exercise.correct;
      maxScore += 0.25;
      if (ok) totalScore += 0.25;
      else if (Array.isArray(exercise.options) && typeof exercise.correct === 'number') {
        recordMistake({
          id: `${window.location.pathname}#${exercise.id}`,
          type: 'mcq',
          skill: 'Trắc nghiệm',
          question: exercise.question || exercise.question_text || '',
          options: exercise.options,
          correct: exercise.correct,
          explanation: exercise.explanation || '',
          sourceTitle: document.title.replace(/\s*—.*$/, ''),
          sourceHref: window.location.pathname,
        });
      }

      questionDiv.querySelectorAll<HTMLElement>('.option-label').forEach((lbl, oi) => {
        const radio = lbl.querySelector('input');
        if (radio) radio.disabled = true;
        lbl.style.cursor = 'default';
        lbl.style.pointerEvents = 'none';
        const lb = mcqLabels[oi] ? `${mcqLabels[oi]}.` : `${oi + 1}.`;
        const otEl = lbl.querySelector('.option-text');
        const text = otEl?.textContent || '';
        if (oi === exercise.correct) {
          lbl.className = 'flex items-center gap-3 p-4 border-2 border-green-500 bg-green-50 rounded-xl ring-2 ring-green-200 dark:bg-green-900/20';
          lbl.innerHTML = `<span class="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-lg flex items-center justify-center font-bold text-sm">${lb}</span><span class="flex-1 option-text text-green-900 dark:text-green-200 font-bold text-sm">${escapeHTML(text)}</span><span class="text-xl ml-1">✅</span>`;
        } else if (oi === ua && !ok) {
          lbl.className = 'flex items-center gap-3 p-4 border-2 border-red-500 bg-red-50 rounded-xl ring-2 ring-red-200 dark:bg-red-900/20';
          lbl.innerHTML = `<span class="flex-shrink-0 w-8 h-8 bg-red-400 text-white rounded-lg flex items-center justify-center font-bold text-sm">${lb}</span><span class="flex-1 option-text text-red-900 dark:text-red-200 font-bold text-sm">${escapeHTML(text)}</span><span class="text-xl ml-1">❌</span>`;
        } else {
          lbl.classList.add('opacity-50');
        }
      });

      if (exercise.explanation) {
        const expDiv = document.createElement('div');
        expDiv.className = 'mt-6 p-5 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border-l-4 border-amber-500 rounded-xl';
        expDiv.innerHTML = `<div class="flex items-center mb-3"><span class="text-2xl mr-2">💡</span><span class="font-bold text-amber-900 dark:text-amber-300 text-lg">Giải thích</span><span class="ml-auto px-3 py-1 rounded-full text-sm font-bold ${ok ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">${ok ? '+0.25' : '0'} điểm</span></div><div class="text-gray-800 dark:text-gray-300 leading-relaxed">${escapeHTML(exercise.explanation)}</div>`;
        questionDiv.querySelector('.flex-1')?.appendChild(expDiv);
      }
    });

    const ri = document.getElementById('result-icon');
    const rt = document.getElementById('result-title');
    const rm = document.getElementById('result-message');
    const rs = document.getElementById('result-score');
    const rtot = document.getElementById('result-total');
    const rb = document.getElementById('result-bar');

    if (maxScore > 0) {
      const pct = (totalScore / maxScore) * 100;
      const fmt = (n: number) => parseFloat(n.toFixed(2)).toString();
      if (rs) rs.textContent = fmt(totalScore);
      if (rtot) rtot.textContent = `${fmt(maxScore)} điểm`;
      if (rb) rb.style.width = `${pct}%`;

      if (pct >= 70) {
        saveQuizProgress(payload, pct);
      }

      if (pct === 100) {
        if (ri) ri.textContent = '🎉';
        if (rt) { rt.textContent = 'Xuất sắc!'; rt.className = 'text-3xl font-bold mb-2 text-green-600'; }
        if (rm) rm.textContent = 'Bạn đã trả lời đúng tất cả câu hỏi! Tiến độ bài học đã được lưu.';
        if (rb) rb.className = 'bg-gradient-to-r from-green-400 to-green-600 h-4 rounded-full transition-all duration-1000';
      } else if (pct >= 80) {
        if (ri) ri.textContent = '🌟';
        if (rt) { rt.textContent = 'Tốt lắm!'; rt.className = 'text-3xl font-bold mb-2 text-blue-600'; }
        if (rm) rm.textContent = 'Bạn đã làm rất tốt! Tiến độ bài học đã được lưu.';
        if (rb) rb.className = 'bg-gradient-to-r from-blue-400 to-blue-600 h-4 rounded-full transition-all duration-1000';
      } else if (pct >= 70) {
        if (ri) ri.textContent = '👍';
        if (rt) { rt.textContent = 'Đạt yêu cầu!'; rt.className = 'text-3xl font-bold mb-2 text-emerald-600'; }
        if (rm) rm.textContent = 'Tiến độ bài học đã được lưu. Hãy xem lại các câu chưa đúng nhé!';
        if (rb) rb.className = 'bg-gradient-to-r from-emerald-400 to-teal-600 h-4 rounded-full transition-all duration-1000';
      } else if (pct >= 60) {
        if (ri) ri.textContent = '👍';
        if (rt) { rt.textContent = 'Khá tốt!'; rt.className = 'text-3xl font-bold mb-2 text-yellow-600'; }
        if (rm) rm.textContent = 'Bạn cần đạt từ 70% trở lên để tự động đánh dấu hoàn thành.';
        if (rb) rb.className = 'bg-gradient-to-r from-yellow-400 to-yellow-600 h-4 rounded-full transition-all duration-1000';
      } else {
        if (ri) ri.textContent = '📚';
        if (rt) { rt.textContent = 'Cố gắng lên!'; rt.className = 'text-3xl font-bold mb-2 text-orange-600'; }
        if (rm) rm.textContent = 'Hãy ôn lại phần lý thuyết và thử làm lại nhé!';
        if (rb) rb.className = 'bg-gradient-to-r from-orange-400 to-orange-600 h-4 rounded-full transition-all duration-1000';
      }
    } else {
      saveQuizProgress(payload, null);
      if (ri) ri.textContent = '✍️';
      if (rt) { rt.textContent = 'Đã hoàn thành!'; rt.className = 'text-3xl font-bold mb-2 text-purple-600'; }
      if (rm) rm.textContent = 'Hãy tự đối chiếu bài làm với gợi ý chấm ở trên. Tiến độ đã được lưu.';
      if (rs) rs.textContent = 'Tự luận';
      if (rtot) rtot.textContent = 'tự chấm';
      if (rb) {
        rb.style.width = '100%';
        rb.className = 'bg-gradient-to-r from-purple-400 to-pink-600 h-4 rounded-full transition-all duration-1000';
      }
    }

    resultsDiv!.classList.remove('hidden');
    resultsDiv!.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  submitBtn.addEventListener('click', () => {
    let totalScored = 0;
    let answered = 0;

    currentExercises.forEach(ex => {
      if (ex.type === 'essay' || ex.type === 'tl') return;
      if (ex.type === 'reading') {
        totalScored += (ex.questions || []).length;
        answered += Object.keys(userAnswers[ex.id] || {}).length;
      } else if (ex.type === 'msq') {
        totalScored++;
        if (Object.keys(userAnswers[ex.id] || {}).length === (ex.options || []).length) answered++;
      } else if (ex.type === 'matching') {
        totalScored++;
        if (Object.keys(userAnswers[ex.id] || {}).length === (ex.pairs || []).length) answered++;
      } else if (ex.type === 'fib' || ex.type === 'fill_in_blank') {
        totalScored++;
        const expectedLen = Array.isArray(ex.blanks) ? ex.blanks.length : 1;
        if (Object.keys(userAnswers[ex.id] || {}).length === expectedLen) answered++;
      } else {
        totalScored++;
        if (userAnswers[ex.id] !== undefined && userAnswers[ex.id] !== '') answered++;
      }
    });

    if (answered < totalScored) {
      const ok = confirm(`Bạn chưa trả lời hết! Còn ${totalScored - answered} câu chưa làm. Bạn có chắc chắn muốn nộp bài không?`);
      if (!ok) return;
    }
    showResults();
  });

  retryBtn.addEventListener('click', () => {
    prepareQuizData();
    renderQuiz();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  prepareQuizData();
  renderQuiz();
}
