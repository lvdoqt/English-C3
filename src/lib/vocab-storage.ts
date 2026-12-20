import { recordStudyDay } from './study-activity';

export interface VocabSeed {
  id: string;
  term: string;
  meaning: string;
  ipa?: string;
  example?: string;
  grade: number;
  unitName?: string;
  lessonUrl?: string;
}

export interface SrsCard extends VocabSeed {
  saved: boolean;
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  nextReviewAt: string;
  lastReviewedAt?: string;
  correctCount: number;
  wrongCount: number;
}

export type ReviewQuality = 0 | 1 | 2 | 3; // 0=Again, 1=Hard, 2=Good, 3=Easy

const SRS_KEY = 'lms_vocab_srs';
const DAY_MS = 86_400_000;

export function getSrsMap(): Record<string, SrsCard> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(SRS_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveSrsMap(map: Record<string, SrsCard>): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SRS_KEY, JSON.stringify(map));
    window.dispatchEvent(new CustomEvent('vocabSrsUpdated', { detail: map }));
  } catch {
    // ignore quota errors
  }
}

export function isWordSaved(id: string): boolean {
  return Boolean(getSrsMap()[id]?.saved);
}

function createInitialCard(seed: VocabSeed, saved: boolean): SrsCard {
  return {
    ...seed,
    saved,
    repetitions: 0,
    intervalDays: 0,
    easeFactor: 2.5,
    nextReviewAt: new Date().toISOString(),
    correctCount: 0,
    wrongCount: 0,
  };
}

export function toggleSavedWord(seed: VocabSeed): boolean {
  const map = getSrsMap();
  const existing = map[seed.id];
  if (existing?.saved) {
    existing.saved = false;
    map[seed.id] = existing;
    saveSrsMap(map);
    return false;
  }

  map[seed.id] = existing
    ? { ...existing, ...seed, saved: true }
    : createInitialCard(seed, true);
  saveSrsMap(map);
  return true;
}

export function reviewWordSM2(seed: VocabSeed, quality: ReviewQuality): SrsCard {
  const map = getSrsMap();
  const current = map[seed.id]
    ? { ...map[seed.id], ...seed, saved: true }
    : createInitialCard(seed, true);

  let reps = current.repetitions || 0;
  let interval = current.intervalDays || 0;
  let ef = Number.isFinite(current.easeFactor) ? current.easeFactor : 2.5;
  let correctCount = current.correctCount || 0;
  let wrongCount = current.wrongCount || 0;

  if (quality === 0) {
    reps = 0;
    interval = 0;
    ef = Math.max(1.3, Number((ef - 0.2).toFixed(2)));
    wrongCount += 1;
  } else if (quality === 1) {
    reps = Math.max(1, reps);
    interval = Math.max(1, Math.round((interval || 1) * 1.2));
    ef = Math.max(1.3, Number((ef - 0.15).toFixed(2)));
    correctCount += 1;
  } else if (quality === 2) {
    if (reps === 0) interval = 1;
    else if (reps === 1) interval = 6;
    else interval = Math.max(1, Math.round(interval * ef));
    reps += 1;
    correctCount += 1;
  } else {
    if (reps === 0) interval = 4;
    else if (reps === 1) interval = Math.round(6 * 1.3);
    else interval = Math.max(1, Math.round(interval * ef * 1.3));
    reps += 1;
    ef = Number((ef + 0.15).toFixed(2));
    correctCount += 1;
  }

  const now = Date.now();
  const updated: SrsCard = {
    ...current,
    saved: true,
    repetitions: reps,
    intervalDays: interval,
    easeFactor: ef,
    lastReviewedAt: new Date(now).toISOString(),
    nextReviewAt: new Date(quality === 0 ? now : now + interval * DAY_MS).toISOString(),
    correctCount,
    wrongCount,
  };

  map[seed.id] = updated;
  saveSrsMap(map);
  recordStudyDay();
  return updated;
}

export function isDueForReview(card: SrsCard | undefined): boolean {
  if (!card?.saved) return false;
  const dueTime = new Date(card.nextReviewAt).getTime();
  if (!Number.isFinite(dueTime)) return true;
  return Date.now() >= dueTime;
}

export function formatIntervalLabel(intervalDays: number): string {
  if (intervalDays <= 0) return 'Ôn lại ngay';
  if (intervalDays === 1) return '1 ngày';
  if (intervalDays < 30) return `${intervalDays} ngày`;
  const months = Math.round(intervalDays / 30);
  return `${months} tháng`;
}
