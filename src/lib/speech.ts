export type SpeechAccent = 'en-US' | 'en-GB';

export interface SpeechPrefs {
  accent: SpeechAccent;
  rate: number;
}

const PREFS_KEY = 'lms_speech_prefs';
const DEFAULT_PREFS: SpeechPrefs = { accent: 'en-US', rate: 1 };

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function getSpeechPrefs(): SpeechPrefs {
  if (typeof window === 'undefined') return { ...DEFAULT_PREFS };
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return { ...DEFAULT_PREFS };
    const parsed = JSON.parse(raw);
    const accent: SpeechAccent = parsed?.accent === 'en-GB' ? 'en-GB' : 'en-US';
    const rateNum = Number(parsed?.rate);
    const rate = Number.isFinite(rateNum) && rateNum >= 0.5 && rateNum <= 1.5 ? rateNum : 1;
    return { accent, rate };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

export function setSpeechPrefs(partial: Partial<SpeechPrefs>): SpeechPrefs {
  const next: SpeechPrefs = {
    ...getSpeechPrefs(),
    ...partial,
  };
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new CustomEvent('speechPrefsUpdated', { detail: next }));
  }
  return next;
}

function pickVoice(accent: SpeechAccent): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const exactRe = accent === 'en-GB' ? /^en[-_]GB$/i : /^en[-_]US$/i;
  const exact = voices.find(v => exactRe.test(v.lang));
  if (exact) return exact;

  const prefixRe = accent === 'en-GB' ? /^en[-_]GB/i : /^en[-_]US/i;
  const pref = voices.find(v => prefixRe.test(v.lang));
  if (pref) return pref;

  return voices.find(v => /^en\b/i.test(v.lang)) || null;
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
}

export function speakText(
  text: string,
  overrides?: { accent?: SpeechAccent; rate?: number; onEnd?: () => void; onError?: () => void }
): void {
  const clean = String(text ?? '').trim();
  if (!clean || !isSpeechSupported()) {
    overrides?.onEnd?.();
    return;
  }

  const prefs = getSpeechPrefs();
  const accent = overrides?.accent ?? prefs.accent;
  const rate = overrides?.rate ?? prefs.rate;

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = accent;
    utterance.rate = rate;
    const voice = pickVoice(accent);
    if (voice) utterance.voice = voice;
    if (overrides?.onEnd) utterance.onend = overrides.onEnd;
    if (overrides?.onError) utterance.onerror = overrides.onError;
    window.speechSynthesis.speak(utterance);
  } catch {
    overrides?.onError?.();
  }
}

export function createSpeechToolbar(onChange?: (prefs: SpeechPrefs) => void): HTMLElement {
  const wrap = document.createElement('div');
  wrap.className = 'inline-flex flex-wrap items-center gap-2 text-xs';

  const render = () => {
    const prefs = getSpeechPrefs();
    wrap.innerHTML = `
      <div class="inline-flex items-center rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/60 p-0.5">
        <button type="button" data-speech-accent="en-US" class="px-2.5 py-1 rounded-md font-semibold transition-colors cursor-pointer ${prefs.accent === 'en-US' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-200/70 dark:hover:bg-gray-600'}">US</button>
        <button type="button" data-speech-accent="en-GB" class="px-2.5 py-1 rounded-md font-semibold transition-colors cursor-pointer ${prefs.accent === 'en-GB' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-200/70 dark:hover:bg-gray-600'}">UK</button>
      </div>
      <div class="inline-flex items-center rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/60 p-0.5">
        ${[0.75, 1, 1.15].map(r => `
          <button type="button" data-speech-rate="${r}" class="px-2 py-1 rounded-md font-semibold transition-colors cursor-pointer ${Math.abs(prefs.rate - r) < 0.01 ? 'bg-emerald-600 text-white shadow-sm' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-200/70 dark:hover:bg-gray-600'}">${r}x</button>
        `).join('')}
      </div>
    `;

    wrap.querySelectorAll<HTMLButtonElement>('[data-speech-accent]').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = setSpeechPrefs({ accent: btn.dataset.speechAccent === 'en-GB' ? 'en-GB' : 'en-US' });
        onChange?.(next);
      });
    });

    wrap.querySelectorAll<HTMLButtonElement>('[data-speech-rate]').forEach(btn => {
      btn.addEventListener('click', () => {
        const rate = parseFloat(btn.dataset.speechRate || '1');
        const next = setSpeechPrefs({ rate });
        onChange?.(next);
      });
    });
  };

  render();
  if (typeof window !== 'undefined') {
    window.addEventListener('speechPrefsUpdated', render);
  }
  return wrap;
}
