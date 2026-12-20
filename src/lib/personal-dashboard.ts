import { getStudyActivity, computeStreak } from './study-activity';
import { getSrsMap, isDueForReview } from './vocab-storage';
import { getMistakeList } from './mistakes';

export function initPersonalDashboard(): void {
  const section = document.getElementById('personal-dashboard');
  if (!section) return;

  const base = section.dataset.base || '/anh/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;

  const render = () => {
    const activity = getStudyActivity();
    const streak = computeStreak(activity.dates);
    const srsCards = Object.values(getSrsMap()).filter(c => c.saved);
    const dueCount = srsCards.filter(c => isDueForReview(c)).length;
    const mistakeCount = getMistakeList().length;

    let completedLessons = 0;
    try {
      const prog = JSON.parse(localStorage.getItem('lms_lesson_progress') || '{}');
      if (prog && typeof prog === 'object') {
        completedLessons = Object.values(prog).filter((v: any) => Boolean(v?.completed)).length;
      }
    } catch {}

    let examsTaken = 0;
    try {
      const hist = JSON.parse(localStorage.getItem('lms_exam_history') || '{}');
      if (hist && typeof hist === 'object') {
        examsTaken = Object.values(hist).reduce((sum: number, v: any) => sum + (Number(v?.attempts) || 0), 0);
      }
    } catch {}

    const hasActivity = Boolean(
      activity.lastLesson ||
      streak.current > 0 ||
      srsCards.length > 0 ||
      mistakeCount > 0 ||
      completedLessons > 0 ||
      examsTaken > 0
    );

    section.classList.toggle('hidden', !hasActivity);
    if (!hasActivity) return;

    const resumeEl = section.querySelector<HTMLElement>('#pd-resume');
    const streakCountEl = section.querySelector<HTMLElement>('#pd-streak-count');
    const streakDotsEl = section.querySelector<HTMLElement>('#pd-streak-dots');
    const dueEl = section.querySelector<HTMLElement>('#pd-due-count');
    const mistakeEl = section.querySelector<HTMLElement>('#pd-mistake-count');
    const doneEl = section.querySelector<HTMLElement>('#pd-done-count');

    if (resumeEl) {
      if (activity.lastLesson?.href) {
        resumeEl.innerHTML = `
          <p class="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">Tiếp tục bài đang học</p>
          <p class="text-base font-bold text-gray-900 dark:text-gray-100 line-clamp-1">${activity.lastLesson.title.replace(/</g, '&lt;')}</p>
          <p class="text-xs text-gray-500 dark:text-gray-400 line-clamp-1 mb-3">${(activity.lastLesson.subtitle || '').replace(/</g, '&lt;')}</p>
          <a href="${activity.lastLesson.href}" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-colors">
            Học tiếp ngay →
          </a>
        `;
      } else {
        resumeEl.innerHTML = `
          <p class="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">Bắt đầu phiên học mới</p>
          <p class="text-sm text-gray-600 dark:text-gray-300 mb-3">Chọn một bài học hoặc đề luyện thi để duy trì chuỗi ngày học của bạn.</p>
          <a href="${cleanBase}lessons" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm">
            Xem danh sách bài học →
          </a>
        `;
      }
    }

    if (streakCountEl) streakCountEl.textContent = `${streak.current} ngày`;
    if (streakDotsEl) {
      streakDotsEl.innerHTML = streak.last7Days.map(d => `
        <div class="flex flex-col items-center gap-1">
          <span class="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
            d.active
              ? 'bg-amber-400 text-indigo-950 shadow-sm'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-400'
          }">${d.active ? '🔥' : '·'}</span>
          <span class="text-[10px] text-gray-500 dark:text-gray-400">${d.label}</span>
        </div>
      `).join('');
    }
    if (dueEl) dueEl.textContent = `${dueCount}`;
    if (mistakeEl) mistakeEl.textContent = `${mistakeCount}`;
    if (doneEl) doneEl.textContent = `${completedLessons}`;
  };

  render();
  ['studyActivityUpdated', 'vocabSrsUpdated', 'mistakeBankUpdated', 'progressUpdated'].forEach(evt => {
    window.addEventListener(evt, render);
  });
}
