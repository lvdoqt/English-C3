export interface MistakeEntry {
  id: string;
  type: 'mcq' | 'sa';
  question: string;
  passage?: string;
  options?: string[];
  correct: number | string;
  explanation: string;
  skill?: string;
  sourceTitle: string;
  sourceHref: string;
  wrongCount: number;
  lastWrongAt: string;
}

const KEY = 'lms_mistake_bank';
const MAX_ITEMS = 200;

export function getMistakeMap(): Record<string, MistakeEntry> {
  if (typeof window === 'undefined') return {};
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || '{}');
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveMistakeMap(map: Record<string, MistakeEntry>): void {
  if (typeof window === 'undefined') return;
  try {
    const entries = Object.values(map)
      .sort((a, b) => new Date(b.lastWrongAt).getTime() - new Date(a.lastWrongAt).getTime())
      .slice(0, MAX_ITEMS);
    const trimmed: Record<string, MistakeEntry> = {};
    for (const e of entries) trimmed[e.id] = e;
    localStorage.setItem(KEY, JSON.stringify(trimmed));
    window.dispatchEvent(new CustomEvent('mistakeBankUpdated', { detail: trimmed }));
  } catch {
    // ignore quota errors
  }
}

export function getMistakeList(): MistakeEntry[] {
  return Object.values(getMistakeMap()).sort(
    (a, b) => new Date(b.lastWrongAt).getTime() - new Date(a.lastWrongAt).getTime()
  );
}

export function recordMistake(entry: Omit<MistakeEntry, 'wrongCount' | 'lastWrongAt'>): void {
  if (typeof window === 'undefined' || !entry.id || !entry.question) return;
  const map = getMistakeMap();
  const prev = map[entry.id];
  map[entry.id] = {
    ...entry,
    wrongCount: (prev?.wrongCount || 0) + 1,
    lastWrongAt: new Date().toISOString(),
  };
  saveMistakeMap(map);
}

export function removeMistake(id: string): void {
  const map = getMistakeMap();
  if (!(id in map)) return;
  delete map[id];
  saveMistakeMap(map);
}

export function clearMistakes(): void {
  saveMistakeMap({});
}
