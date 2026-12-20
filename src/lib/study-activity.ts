export interface LastLessonInfo {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  grade?: number;
  updatedAt: string;
}

export interface StudyActivity {
  dates: string[];
  lastLesson?: LastLessonInfo;
}

const KEY = 'lms_study_activity';

function localDateKey(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getStudyActivity(): StudyActivity {
  if (typeof window === 'undefined') return { dates: [] };
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || '{}');
    const dates = Array.isArray(parsed?.dates) ? parsed.dates.filter((x: unknown) => typeof x === 'string') : [];
    return {
      dates,
      lastLesson: parsed?.lastLesson && typeof parsed.lastLesson === 'object' ? parsed.lastLesson : undefined,
    };
  } catch {
    return { dates: [] };
  }
}

function saveStudyActivity(activity: StudyActivity): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(KEY, JSON.stringify(activity));
    window.dispatchEvent(new CustomEvent('studyActivityUpdated', { detail: activity }));
  } catch {
    // ignore storage errors
  }
}

export function recordStudyDay(): void {
  if (typeof window === 'undefined') return;
  const activity = getStudyActivity();
  const today = localDateKey();
  const set = new Set(activity.dates);
  if (!set.has(today)) {
    set.add(today);
    activity.dates = Array.from(set).sort().slice(-365);
    saveStudyActivity(activity);
  }
}

export function recordLastLesson(info: Omit<LastLessonInfo, 'updatedAt'>): void {
  if (typeof window === 'undefined') return;
  const activity = getStudyActivity();
  const today = localDateKey();
  const set = new Set(activity.dates);
  set.add(today);
  activity.dates = Array.from(set).sort().slice(-365);
  activity.lastLesson = {
    ...info,
    updatedAt: new Date().toISOString(),
  };
  saveStudyActivity(activity);
}

export function computeStreak(dates: string[]): {
  current: number;
  longest: number;
  last7Days: { date: string; label: string; active: boolean }[];
} {
  const unique = Array.from(new Set(dates)).sort();
  const dateSet = new Set(unique);
  const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

  const last7Days: { date: string; label: string; active: boolean }[] = [];
  for (let offset = 6; offset >= 0; offset--) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - offset);
    const key = localDateKey(d);
    last7Days.push({
      date: key,
      label: dayNames[d.getDay()],
      active: dateSet.has(key),
    });
  }

  // Current streak (counting back from today; allow yesterday if today not yet logged)
  let current = 0;
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  if (!dateSet.has(localDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (dateSet.has(localDateKey(cursor))) {
    current += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  // Longest streak
  let longest = 0;
  let run = 0;
  let prevMs: number | null = null;
  for (const key of unique) {
    const parts = key.split('-').map(Number);
    if (parts.length !== 3) continue;
    const ms = new Date(parts[0], parts[1] - 1, parts[2]).getTime();
    if (prevMs !== null && Math.round((ms - prevMs) / 86_400_000) === 1) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > longest) longest = run;
    prevMs = ms;
  }

  return { current, longest, last7Days };
}
