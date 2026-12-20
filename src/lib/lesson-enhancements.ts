import { createSpeechToolbar, speakText, stopSpeaking } from './speech';
import { isWordSaved, toggleSavedWord } from './vocab-storage';
import { recordLastLesson } from './study-activity';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

function getRowMeaning(row: HTMLTableRowElement, termCell: HTMLTableCellElement): string {
  const table = row.closest('table');
  const headers = table
    ? Array.from(table.querySelectorAll('thead th')).map(th => (th.textContent || '').trim().toLowerCase())
    : [];
  const cells = Array.from(row.querySelectorAll('td'));
  const meaningIdx = headers.findIndex(
    h => h.includes('meaning') || h.includes('vietnamese') || h.includes('nghĩa') || h.includes('tiếng việt')
  );
  if (meaningIdx !== -1 && cells[meaningIdx] && cells[meaningIdx] !== termCell) {
    return (cells[meaningIdx].textContent || '').trim();
  }
  const fallback = cells.find(td => td !== termCell && (td.textContent || '').trim().length > 1);
  return (fallback?.textContent || '').trim();
}

export function initLessonEnhancements(): void {
  const metaEl = document.getElementById('lesson-enhance-meta');
  if (!metaEl) return;

  const subSlug = (metaEl.dataset.subSlug || '').toLowerCase();
  const lessonId = metaEl.dataset.lessonId || '';
  const unitName = metaEl.dataset.unitName || '';
  const grade = Number(metaEl.dataset.grade || '0') || 0;
  const lessonUrl = window.location.pathname;
  const hasAudioPractice = metaEl.dataset.hasAudio === 'true';

  if (lessonId && unitName) {
    const partHeading = document.querySelector('h1')?.textContent?.trim() || '';
    recordLastLesson({
      id: `${lessonId}/${subSlug}`,
      title: partHeading || unitName,
      subtitle: `${unitName}${grade ? ` · Lớp ${grade}` : ''}`,
      href: lessonUrl,
      grade: grade || undefined,
    });
  }

  const unitMatch = lessonId.match(/unit-(\d+)/);
  const unitTag = unitMatch ? `u${unitMatch[1]}` : slugify(lessonId);

  // Add Speech Toolbar above inline practice when it has audio or reading
  const practiceSectionToolbar = document.getElementById('practice-speech-toolbar');
  if (practiceSectionToolbar && hasAudioPractice) {
    practiceSectionToolbar.innerHTML = '';
    practiceSectionToolbar.appendChild(createSpeechToolbar());
  }

  // Upgrade vocabulary tables with UK/US + speed toolbar, speaker button, and ★ SRS save button
  if (!subSlug.includes('vocab') && !subSlug.includes('closer-look-1')) {
    return;
  }

  const wordCells = Array.from(
    document.querySelectorAll<HTMLTableCellElement>('.lesson-content table td.font-semibold')
  );

  // Fallback for tables where term column doesn't have font-semibold (e.g. anh9)
  const targetCells = wordCells.length > 0
    ? wordCells
    : Array.from(document.querySelectorAll<HTMLTableCellElement>('.lesson-content table tbody tr')).flatMap(row => {
        const table = row.closest('table');
        const headers = table
          ? Array.from(table.querySelectorAll('thead th')).map(th => (th.textContent || '').trim().toLowerCase())
          : [];
        if (headers.length < 2) return [];
        const isMeaningTable = headers.some(
          h => h.includes('meaning') || h.includes('vietnamese') || h.includes('nghĩa') || h.includes('tiếng việt')
        );
        if (!isMeaningTable) return [];
        const td = row.querySelector<HTMLTableCellElement>('td');
        return td ? [td] : [];
      });

  if (!targetCells.length) return;

  const words: string[] = [];

  targetCells.forEach(cell => {
    const rawTerm = (cell.textContent || '').replace(/[🔊★☆]/g, '').trim();
    if (!rawTerm || rawTerm.length < 2 || rawTerm.startsWith('/') || !/[a-zA-Z]/.test(rawTerm)) return;
    const term = rawTerm.replace(/\s*\([^)]*\)\s*$/, '').trim() || rawTerm;
    const row = cell.closest('tr') as HTMLTableRowElement | null;
    const meaning = row ? getRowMeaning(row, cell) : '';
    const vocabId = `v-${grade}-${unitTag}-${slugify(term) || 'term'}`;
    words.push(term);

    const actions = document.createElement('span');
    actions.className = 'inline-flex items-center gap-1 ml-2 align-middle';

    const speakBtn = document.createElement('button');
    speakBtn.type = 'button';
    speakBtn.textContent = '🔊';
    speakBtn.title = `Nghe phát âm: ${term}`;
    speakBtn.className = 'speaker-btn text-base leading-none cursor-pointer opacity-75 hover:opacity-100';
    speakBtn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      speakText(term);
    });

    actions.appendChild(speakBtn);

    if (meaning) {
      const saveBtn = document.createElement('button');
      saveBtn.type = 'button';
      const syncSave = () => {
        const saved = isWordSaved(vocabId);
        saveBtn.textContent = saved ? '★' : '☆';
        saveBtn.title = saved ? 'Bỏ lưu khỏi Sổ từ SRS' : 'Lưu vào Sổ từ SRS';
        saveBtn.className = saved
          ? 'text-amber-500 text-base leading-none cursor-pointer hover:scale-110 transition-transform'
          : 'text-gray-400 hover:text-amber-500 text-base leading-none cursor-pointer transition-colors';
      };
      syncSave();
      saveBtn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        toggleSavedWord({ id: vocabId, term, meaning, grade, unitName, lessonUrl });
        syncSave();
      });
      window.addEventListener('vocabSrsUpdated', syncSave);
      actions.appendChild(saveBtn);
    }

    cell.appendChild(actions);
  });

  // Insert unified toolbar (Play all + Stop + US/UK + Speed) in first section
  const firstContent = document.querySelector('#section-0 .lesson-content');
  if (firstContent && words.length > 0) {
    const bar = document.createElement('div');
    bar.className = 'mb-4 p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 flex flex-wrap items-center justify-between gap-3';

    const left = document.createElement('div');
    left.className = 'flex items-center gap-2';

    const playAllBtn = document.createElement('button');
    playAllBtn.type = 'button';
    playAllBtn.textContent = '🔊 Phát âm tất cả';
    playAllBtn.className = 'px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm cursor-pointer';

    const stopBtn = document.createElement('button');
    stopBtn.type = 'button';
    stopBtn.textContent = '⏹ Dừng';
    stopBtn.className = 'px-3 py-1.5 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 text-xs font-semibold cursor-pointer hidden';

    let playing = false;
    playAllBtn.addEventListener('click', () => {
      let i = 0;
      playing = true;
      stopBtn.classList.remove('hidden');
      const next = () => {
        if (!playing || i >= words.length) {
          playing = false;
          stopBtn.classList.add('hidden');
          return;
        }
        speakText(words[i++], {
          onEnd: () => { if (playing) window.setTimeout(next, 250); },
          onError: () => { playing = false; stopBtn.classList.add('hidden'); },
        });
      };
      next();
    });

    stopBtn.addEventListener('click', () => {
      playing = false;
      stopSpeaking();
      stopBtn.classList.add('hidden');
    });

    left.appendChild(playAllBtn);
    left.appendChild(stopBtn);
    bar.appendChild(left);
    bar.appendChild(createSpeechToolbar());
    firstContent.insertBefore(bar, firstContent.firstChild);
  }
}
