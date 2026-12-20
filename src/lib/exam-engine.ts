import type { ExamQuestion, ExamSet } from './exams';
import { recordMistake } from './mistakes';
import { recordStudyDay } from './study-activity';

const HISTORY_KEY = 'lms_exam_history';

export interface ExamHistoryEntry {
  bestScore10: number;
  lastScore10: number;
  attempts: number;
  lastTakenAt: string;
  weakSkills: string[];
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

function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mm = Math.floor(s / 60);
  const ss = s % 60;
  return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
}

export function getExamHistory(): Record<string, ExamHistoryEntry> {
  try {
    const parsed = JSON.parse(localStorage.getItem(HISTORY_KEY) || '{}');
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveExamResult(examId: string, score10: number, weakSkills: string[]): void {
  try {
    const history = getExamHistory();
    const prev = history[examId];
    history[examId] = {
      bestScore10: prev ? Math.max(prev.bestScore10, score10) : score10,
      lastScore10: score10,
      attempts: (prev?.attempts || 0) + 1,
      lastTakenAt: new Date().toISOString(),
      weakSkills,
    };
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch {
    // ignore storage errors
  }
}

export function initExamEngine(): void {
  const dataEl = document.getElementById('exam-data');
  const startBanner = document.getElementById('exam-start-banner');
  const startBtn = document.getElementById('exam-start-btn');
  const workspace = document.getElementById('exam-workspace');
  const listEl = document.getElementById('exam-questions');
  const navGrid = document.getElementById('exam-nav-grid');
  const timerEl = document.getElementById('exam-timer');
  const pauseBtn = document.getElementById('exam-pause-btn') as HTMLButtonElement | null;
  const submitBtn = document.getElementById('exam-submit-btn') as HTMLButtonElement | null;
  const resultsEl = document.getElementById('exam-results');
  const answeredCountEl = document.getElementById('exam-answered-count');

  if (!dataEl || !workspace || !listEl || !navGrid || !timerEl || !resultsEl) return;

  let exam: ExamSet;
  try {
    exam = JSON.parse(dataEl.textContent || '{}');
  } catch {
    return;
  }
  const questions: ExamQuestion[] = Array.isArray(exam.questions) ? exam.questions : [];
  if (!questions.length) return;

  const totalSeconds = Math.max(60, (exam.durationMinutes || 30) * 60);
  let remainingSeconds = totalSeconds;
  let elapsedSeconds = 0;
  let timerId: number | null = null;
  let paused = false;
  let submitted = false;

  const answers: Record<string, any> = {};
  const flags = new Set<string>();

  const isAnswered = (q: ExamQuestion): boolean => {
    const val = answers[q.id];
    if (q.type === 'msq') {
      const optsLen = (q.options || []).length;
      return Boolean(val && Object.keys(val).length === optsLen);
    }
    if (q.type === 'sa') {
      return typeof val === 'string' && val.trim() !== '';
    }
    return typeof val === 'number';
  };

  const updateNavGrid = (gradedMap?: Record<string, boolean>) => {
    let answeredTotal = 0;
    navGrid.innerHTML = questions.map((q, idx) => {
      const done = isAnswered(q);
      if (done) answeredTotal += 1;
      const flagged = flags.has(q.id);
      let cls = 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 border-gray-200 dark:border-gray-600';
      if (submitted && gradedMap) {
        cls = gradedMap[q.id]
          ? 'bg-emerald-500 text-white border-emerald-600'
          : 'bg-rose-500 text-white border-rose-600';
      } else if (flagged) {
        cls = 'bg-amber-400 text-gray-900 border-amber-500';
      } else if (done) {
        cls = 'bg-blue-600 text-white border-blue-700';
      }
      return `<button type="button" data-jump-q="${idx}" class="w-9 h-9 rounded-lg border text-xs font-bold cursor-pointer transition-transform hover:scale-105 ${cls}">${idx + 1}</button>`;
    }).join('');

    if (answeredCountEl) {
      answeredCountEl.textContent = `${answeredTotal}/${questions.length} câu đã làm`;
    }

    navGrid.querySelectorAll<HTMLButtonElement>('[data-jump-q]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = btn.dataset.jumpQ;
        const target = listEl.querySelector(`[data-q-card="${idx}"]`);
        target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  };

  const updateTimerDisplay = () => {
    timerEl.textContent = formatClock(remainingSeconds);
    if (remainingSeconds <= 300 && !submitted) {
      timerEl.classList.add('text-amber-500', 'animate-pulse');
    } else {
      timerEl.classList.remove('text-amber-500', 'animate-pulse');
    }
  };

  const stopTimer = () => {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  };

  const startTimer = () => {
    stopTimer();
    timerId = window.setInterval(() => {
      if (paused || submitted) return;
      remainingSeconds -= 1;
      elapsedSeconds += 1;
      updateTimerDisplay();
      if (remainingSeconds <= 0) {
        stopTimer();
        gradeExam(true);
      }
    }, 1000);
  };

  const renderQuestions = () => {
    const labels = ['A', 'B', 'C', 'D', 'E', 'F'];
    let lastPassage = '';

    listEl.innerHTML = questions.map((q, idx) => {
      const showPassage = Boolean(q.passage && q.passage !== lastPassage);
      if (q.passage) lastPassage = q.passage;

      let bodyHTML = '';
      if (q.type === 'sa') {
        bodyHTML = `
          <div class="mt-3">
            <input type="text" data-sa-id="${escapeHTML(q.id)}" placeholder="Nhập đáp án ngắn..." autocomplete="off"
              class="w-full max-w-sm px-4 py-2.5 rounded-xl border-2 border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 font-medium focus:border-blue-500 focus:outline-none" />
          </div>
          <div data-sa-fb="${escapeHTML(q.id)}" class="mt-3 hidden"></div>
        `;
      } else if (q.type === 'msq') {
        const optLetters = ['a', 'b', 'c', 'd', 'e', 'f'];
        bodyHTML = `
          <div class="space-y-2 mt-3">
            ${(q.options || []).map((opt, oi) => `
              <div class="flex flex-wrap items-center gap-3 p-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/40" data-msq-row="${escapeHTML(q.id)}-${oi}">
                <span class="font-bold text-xs text-orange-700 dark:text-orange-300">${optLetters[oi] || (oi + 1)})</span>
                <span class="flex-1 text-sm text-gray-800 dark:text-gray-200 min-w-[160px]">${escapeHTML(opt)}</span>
                <div class="flex items-center gap-2 text-xs">
                  <label class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-gray-300 dark:border-gray-500 cursor-pointer"><input type="radio" name="ex-${escapeHTML(q.id)}-${oi}" value="true" data-msq-id="${escapeHTML(q.id)}" data-msq-oi="${oi}" class="accent-emerald-600"/> Đúng</label>
                  <label class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-gray-300 dark:border-gray-500 cursor-pointer"><input type="radio" name="ex-${escapeHTML(q.id)}-${oi}" value="false" data-msq-id="${escapeHTML(q.id)}" data-msq-oi="${oi}" class="accent-rose-600"/> Sai</label>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      } else {
        bodyHTML = `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4">
            ${(q.options || []).map((opt, oi) => `
              <label data-opt-wrap="${escapeHTML(q.id)}-${oi}" class="flex items-start gap-3 p-3.5 rounded-xl border-2 border-gray-200 dark:border-gray-600 hover:border-blue-400 cursor-pointer transition-all">
                <input type="radio" name="ex-${escapeHTML(q.id)}" value="${oi}" data-mcq-id="${escapeHTML(q.id)}" class="mt-0.5 accent-blue-600" />
                <span class="font-bold text-sm text-blue-700 dark:text-blue-300">${labels[oi] || (oi + 1)}.</span>
                <span class="flex-1 text-sm text-gray-800 dark:text-gray-200">${escapeHTML(opt)}</span>
              </label>
            `).join('')}
          </div>
        `;
      }

      return `
        ${showPassage ? `
          <div class="rounded-2xl border-2 border-indigo-200 dark:border-indigo-700 bg-indigo-50/70 dark:bg-indigo-900/20 p-5 sm:p-6">
            <div class="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-2">📖 Đoạn văn đọc hiểu</div>
            <p class="text-sm sm:text-base text-gray-800 dark:text-gray-200 leading-relaxed whitespace-pre-line">${escapeHTML(q.passage)}</p>
          </div>
        ` : ''}
        <article data-q-card="${idx}" class="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5 sm:p-6 shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div class="flex items-center gap-2">
              <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600 text-white text-sm font-bold">${idx + 1}</span>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">${escapeHTML(q.skill)}</span>
            </div>
            <button type="button" data-flag-id="${escapeHTML(q.id)}" class="px-2.5 py-1 rounded-lg border border-gray-200 dark:border-gray-600 text-xs font-semibold text-gray-600 dark:text-gray-300 hover:border-amber-400 cursor-pointer">🚩 Đánh dấu</button>
          </div>
          <p class="text-base font-semibold text-gray-900 dark:text-gray-100 leading-relaxed whitespace-pre-line">${escapeHTML(q.question)}</p>
          ${bodyHTML}
          <div data-exp-id="${escapeHTML(q.id)}" class="hidden mt-4 p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 text-sm text-gray-800 dark:text-gray-200"></div>
        </article>
      `;
    }).join('');

    listEl.querySelectorAll<HTMLInputElement>('[data-mcq-id]').forEach(inp => {
      inp.addEventListener('change', () => {
        if (submitted) return;
        const id = inp.dataset.mcqId || '';
        answers[id] = parseInt(inp.value, 10);
        updateNavGrid();
      });
    });

    listEl.querySelectorAll<HTMLInputElement>('[data-msq-id]').forEach(inp => {
      inp.addEventListener('change', () => {
        if (submitted) return;
        const id = inp.dataset.msqId || '';
        const oi = inp.dataset.msqOi || '0';
        if (!answers[id]) answers[id] = {};
        answers[id][oi] = inp.value === 'true';
        updateNavGrid();
      });
    });

    listEl.querySelectorAll<HTMLInputElement>('[data-sa-id]').forEach(inp => {
      inp.addEventListener('input', () => {
        if (submitted) return;
        answers[inp.dataset.saId || ''] = inp.value;
        updateNavGrid();
      });
    });

    listEl.querySelectorAll<HTMLButtonElement>('[data-flag-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (submitted) return;
        const id = btn.dataset.flagId || '';
        if (flags.has(id)) {
          flags.delete(id);
          btn.classList.remove('bg-amber-100', 'border-amber-400', 'text-amber-800');
          btn.textContent = '🚩 Đánh dấu';
        } else {
          flags.add(id);
          btn.classList.add('bg-amber-100', 'border-amber-400', 'text-amber-800');
          btn.textContent = '🚩 Đã đánh dấu';
        }
        updateNavGrid();
      });
    });
  };

  const gradeExam = (autoTimedOut = false) => {
    if (submitted) return;
    submitted = true;
    stopTimer();
    recordStudyDay();
    if (pauseBtn) pauseBtn.disabled = true;
    if (submitBtn) submitBtn.disabled = true;

    let totalPoints = 0;
    let maxPoints = 0;
    let correctQuestions = 0;
    const gradedMap: Record<string, boolean> = {};
    const skillStats: Record<string, { correct: number; total: number }> = {};
    const reviewLinks = new Map<string, string>();

    questions.forEach(q => {
      if (!skillStats[q.skill]) skillStats[q.skill] = { correct: 0, total: 0 };
      skillStats[q.skill].total += 1;

      let ok = false;
      if (q.type === 'sa') {
        maxPoints += 1;
        const ua = String(answers[q.id] || '').trim().toLowerCase();
        const ca = String(q.correct || '').trim().toLowerCase();
        ok = ua !== '' && ua === ca;
        if (ok) totalPoints += 1;

        const inp = listEl.querySelector<HTMLInputElement>(`[data-sa-id="${CSS.escape(q.id)}"]`);
        const fb = listEl.querySelector(`[data-sa-fb="${CSS.escape(q.id)}"]`);
        if (inp) inp.disabled = true;
        if (fb) {
          fb.classList.remove('hidden');
          fb.innerHTML = ok
            ? `<span class="text-emerald-700 dark:text-emerald-300 font-bold text-sm">✅ Chính xác!</span>`
            : `<span class="text-rose-700 dark:text-rose-300 font-bold text-sm">❌ Đáp án đúng: ${escapeHTML(q.correct)}</span>`;
        }
      } else if (q.type === 'msq') {
        const opts = q.options || [];
        const corrArr = Array.isArray(q.correct) ? q.correct : [];
        const uMap = answers[q.id] || {};
        let hitCount = 0;
        maxPoints += 1;
        opts.forEach((_, oi) => {
          const expected = corrArr.includes(oi);
          const userVal = uMap[String(oi)];
          const subOk = userVal === expected;
          if (subOk) hitCount += 1;
          const row = listEl.querySelector(`[data-msq-row="${CSS.escape(q.id)}-${oi}"]`);
          row?.querySelectorAll<HTMLInputElement>('input').forEach(r => (r.disabled = true));
          row?.classList.add(subOk ? 'border-emerald-500' : 'border-rose-500');
        });
        const frac = opts.length > 0 ? hitCount / opts.length : 0;
        totalPoints += frac;
        ok = hitCount === opts.length;
      } else {
        maxPoints += 1;
        const chosen = answers[q.id];
        ok = chosen === q.correct;
        if (ok) totalPoints += 1;

        (q.options || []).forEach((_, oi) => {
          const wrap = listEl.querySelector(`[data-opt-wrap="${CSS.escape(q.id)}-${oi}"]`);
          const inp = wrap?.querySelector('input');
          if (inp) inp.disabled = true;
          if (!wrap) return;
          wrap.classList.remove('hover:border-blue-400');
          if (oi === q.correct) {
            wrap.classList.add('border-emerald-500', 'bg-emerald-50', 'dark:bg-emerald-900/20');
          } else if (oi === chosen && !ok) {
            wrap.classList.add('border-rose-500', 'bg-rose-50', 'dark:bg-rose-900/20');
          } else {
            wrap.classList.add('opacity-60');
          }
        });
      }

      gradedMap[q.id] = ok;
      if (ok) {
        correctQuestions += 1;
        skillStats[q.skill].correct += 1;
      } else {
        if (q.reviewHref) {
          reviewLinks.set(q.reviewHref, q.reviewLabel || q.skill);
        }
        if (q.type === 'mcq' && Array.isArray(q.options) && typeof q.correct === 'number') {
          recordMistake({
            id: `exam:${exam.id}#${q.id}`,
            type: 'mcq',
            skill: q.skill,
            passage: q.passage,
            question: q.question,
            options: q.options,
            correct: q.correct,
            explanation: q.explanation || '',
            sourceTitle: exam.title,
            sourceHref: q.reviewHref || window.location.pathname,
          });
        } else if (q.type === 'sa' && q.correct !== undefined && String(q.correct).trim() !== '') {
          recordMistake({
            id: `exam:${exam.id}#${q.id}`,
            type: 'sa',
            skill: q.skill,
            question: q.question,
            correct: String(q.correct),
            explanation: q.explanation || '',
            sourceTitle: exam.title,
            sourceHref: q.reviewHref || window.location.pathname,
          });
        }
      }

      const expEl = listEl.querySelector(`[data-exp-id="${CSS.escape(q.id)}"]`);
      if (expEl) {
        expEl.classList.remove('hidden');
        expEl.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2 mb-1">
            <span class="font-bold ${ok ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}">${ok ? '✅ Đúng' : '❌ Sai'}</span>
            ${!ok && q.reviewHref ? `<a href="${escapeHTML(q.reviewHref)}" class="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline">Ôn lại bài này →</a>` : ''}
          </div>
          <p>${escapeHTML(q.explanation || 'Hãy đối chiếu với kiến thức bài học liên quan.')}</p>
        `;
      }
    });

    updateNavGrid(gradedMap);

    const score10 = maxPoints > 0 ? Number(((totalPoints / maxPoints) * 10).toFixed(2)) : 0;
    const accuracy = Math.round((correctQuestions / questions.length) * 100);

    const sortedSkills = Object.entries(skillStats)
      .map(([skill, s]) => ({
        skill,
        correct: s.correct,
        total: s.total,
        pct: Math.round((s.correct / s.total) * 100),
      }))
      .sort((a, b) => a.pct - b.pct);

    const weakSkills = sortedSkills.filter(s => s.pct < 70).map(s => s.skill);
    saveExamResult(exam.id, score10, weakSkills);

    const recList = Array.from(reviewLinks.entries()).slice(0, 5);

    resultsEl.classList.remove('hidden');
    resultsEl.innerHTML = `
      <div class="bg-white dark:bg-gray-800 rounded-3xl border-2 border-blue-200 dark:border-blue-700 shadow-xl p-6 sm:p-8 space-y-6">
        <div class="text-center">
          <div class="text-5xl mb-2">${score10 >= 8 ? '🏆' : score10 >= 6.5 ? '🌟' : score10 >= 5 ? '👍' : '📚'}</div>
          ${autoTimedOut ? `<p class="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-1">⏰ Hết giờ — Hệ thống tự động nộp bài</p>` : ''}
          <h2 class="text-2xl sm:text-3xl font-display font-black text-gray-900 dark:text-gray-100">
            Điểm số: <span class="text-blue-600 dark:text-blue-400">${score10} / 10</span>
          </h2>
          <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Đúng <strong>${correctQuestions}/${questions.length}</strong> câu (${accuracy}%) · Thời gian làm bài: <strong>${formatClock(elapsedSeconds)}</strong>
          </p>
        </div>

        <div class="space-y-3">
          <h3 class="text-base font-bold text-gray-900 dark:text-gray-100">📊 Phân tích điểm mạnh / điểm yếu theo kỹ năng</h3>
          <div class="space-y-2.5">
            ${sortedSkills.map(s => {
              const color = s.pct < 60
                ? { bar: 'bg-rose-500', badge: 'bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300', label: 'Cần ôn gấp' }
                : s.pct < 80
                  ? { bar: 'bg-amber-500', badge: 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300', label: 'Cần củng cố' }
                  : { bar: 'bg-emerald-500', badge: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300', label: 'Tốt' };
              return `
                <div>
                  <div class="flex items-center justify-between text-sm mb-1">
                    <span class="font-semibold text-gray-800 dark:text-gray-200">${escapeHTML(s.skill)}</span>
                    <div class="flex items-center gap-2">
                      <span class="text-xs text-gray-500 dark:text-gray-400">${s.correct}/${s.total} (${s.pct}%)</span>
                      <span class="text-[11px] font-bold px-2 py-0.5 rounded-full ${color.badge}">${color.label}</span>
                    </div>
                  </div>
                  <div class="h-2.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div class="h-full ${color.bar} rounded-full transition-all duration-700" style="width:${s.pct}%"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        ${recList.length > 0 ? `
          <div class="pt-4 border-t border-gray-200 dark:border-gray-700">
            <h3 class="text-base font-bold text-gray-900 dark:text-gray-100 mb-3">🎯 Gợi ý bài học cần ôn lại</h3>
            <div class="flex flex-wrap gap-2">
              ${recList.map(([href, label]) => `
                <a href="${escapeHTML(href)}" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 text-blue-700 dark:text-blue-300 text-xs font-semibold hover:bg-blue-100 transition-colors">
                  📚 ${escapeHTML(label)} →
                </a>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div class="flex flex-wrap justify-center gap-3 pt-2">
          <button type="button" id="exam-retry-btn" class="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer">🔄 Làm lại đề này</button>
          <a href="../" class="px-6 py-2.5 rounded-xl bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-bold text-sm hover:bg-gray-300">← Chọn đề khác</a>
        </div>
      </div>
    `;

    resultsEl.querySelector('#exam-retry-btn')?.addEventListener('click', () => window.location.reload());
    resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  pauseBtn?.addEventListener('click', () => {
    if (submitted) return;
    paused = !paused;
    pauseBtn.textContent = paused ? '▶ Tiếp tục' : '⏸ Tạm dừng';
  });

  submitBtn?.addEventListener('click', () => {
    if (submitted) return;
    const unanswered = questions.filter(q => !isAnswered(q)).length;
    if (unanswered > 0 && !confirm(`Bạn còn ${unanswered} câu chưa trả lời. Bạn có chắc muốn nộp bài và chấm điểm ngay?`)) {
      return;
    }
    gradeExam(false);
  });

  const beginExam = () => {
    startBanner?.classList.add('hidden');
    workspace.classList.remove('hidden');
    renderQuestions();
    updateNavGrid();
    updateTimerDisplay();
    startTimer();
  };

  if (startBtn) {
    startBtn.addEventListener('click', beginExam);
  } else {
    beginExam();
  }
}
