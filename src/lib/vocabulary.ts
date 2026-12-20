import { getAllLessons } from './lessons';

export interface VocabEntry {
  id: string;
  term: string;
  ipa: string;
  meaning: string;
  example: string;
  grade: number;
  unitId: string;
  unitName: string;
  lessonUrl: string;
}

function decodeEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(parseInt(num, 10)));
}

function stripHtml(html: string): string {
  return decodeEntities(html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')).trim();
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

function isValidVocabPair(term: string, meaning: string): boolean {
  if (!term || !meaning) return false;
  if (term.length < 2 || term.length > 60) return false;
  if (meaning.length < 2 || meaning.length > 160) return false;
  if (!/[a-zA-Z]/.test(term)) return false;
  if (term.startsWith('/') || /^unit\s+\d+/i.test(term)) return false;
  return true;
}

function extractIpaAndCleanTerm(rawTerm: string, rawIpa: string): { term: string; ipa: string } {
  let term = rawTerm.trim();
  let ipa = rawIpa.trim();

  const ipaInTerm = term.match(/\/[^/]+\//);
  if (ipaInTerm) {
    if (!ipa) ipa = ipaInTerm[0];
    term = term.replace(ipaInTerm[0], '').trim();
  }

  // Strip trailing part-of-speech like (n), (v), (adj), (n, v)
  term = term.replace(/\s*\((?:n|v|adj|adv|prep|conj|phr|n,\s*v|v,\s*n)\.?[^)]*\)\s*$/i, '').trim();
  // Strip leading bullet/numbering
  term = term.replace(/^\d+[\.\)]\s*/, '').trim();

  const ipaInCol = ipa.match(/\/[^/]+\//);
  if (ipaInCol) ipa = ipaInCol[0];

  return { term, ipa };
}

function extractFromTables(html: string): { term: string; ipa: string; meaning: string; example: string }[] {
  const results: { term: string; ipa: string; meaning: string; example: string }[] = [];
  const tableMatches = html.match(/<table\b[\s\S]*?<\/table>/gi) || [];

  for (const tableHtml of tableMatches) {
    const theadMatch = tableHtml.match(/<thead\b[\s\S]*?<\/thead>/i);
    const headerRowHtml = theadMatch
      ? (theadMatch[0].match(/<tr\b[\s\S]*?<\/tr>/i)?.[0] || '')
      : (tableHtml.match(/<tr\b[\s\S]*?<\/tr>/i)?.[0] || '');

    const headers = [...headerRowHtml.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/gi)].map(m =>
      stripHtml(m[1]).toLowerCase()
    );

    if (headers.length < 2) continue;

    // Skip pronunciation phoneme tables (e.g., /æ/, /ɑ:/, /e/) or grammar comparison tables
    const isPhonemeTable = headers.every(h => /^\/.*\/$/.test(h.trim()) || h.includes('sound') || h.includes('phoneme'));
    const isGrammarTable = headers.some(h => h.includes('tense') || h.includes('structure') || h.includes('công thức') || h.includes('dạng'));
    if (isPhonemeTable || isGrammarTable) continue;

    const findCol = (keywords: string[]) =>
      headers.findIndex(h => keywords.some(kw => h.includes(kw)));

    const meaningIdx = findCol(['meaning', 'vietnamese', 'nghĩa', 'tiếng việt']);
    if (meaningIdx === -1) continue;

    let termIdx = findCol(['word', 'term', 'subject', 'activity', 'activities', 'problem', 'custom', 'helper', 'phrase', 'english', 'item', 'vocab']);
    if (termIdx === -1 || termIdx === meaningIdx) {
      termIdx = meaningIdx === 0 ? 1 : 0;
    }

    const ipaIdx = findCol(['ipa', 'phonetic', 'pronunciation']);
    const exampleIdx = findCol(['example', 'ví dụ', 'responsibility', 'usage', 'note']);

    const tbodyMatch = tableHtml.match(/<tbody\b[\s\S]*?<\/tbody>/i);
    const bodyHtml = tbodyMatch ? tbodyMatch[0] : tableHtml.replace(headerRowHtml, '');
    const rowMatches = [...bodyHtml.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)];

    for (const row of rowMatches) {
      const cells = [...row[1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map(m => stripHtml(m[1]));
      if (cells.length <= Math.max(termIdx, meaningIdx)) continue;

      const rawTerm = cells[termIdx] || '';
      const rawMeaning = cells[meaningIdx] || '';
      let rawIpa = ipaIdx !== -1 && cells[ipaIdx] ? cells[ipaIdx] : '';
      const rawExample = exampleIdx !== -1 && cells[exampleIdx] ? cells[exampleIdx] : '';

      // Some tables put Type & IPA together, e.g. "(n) /ˈhɒbi/"
      const { term, ipa } = extractIpaAndCleanTerm(rawTerm, rawIpa);
      if (!isValidVocabPair(term, rawMeaning)) continue;

      results.push({
        term,
        ipa,
        meaning: rawMeaning,
        example: rawExample,
      });
    }
  }

  return results;
}

function extractFromDashLines(html: string): { term: string; ipa: string; meaning: string; example: string }[] {
  const results: { term: string; ipa: string; meaning: string; example: string }[] = [];
  const pMatches = [...html.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)];
  for (const m of pMatches) {
    const line = stripHtml(m[1]);
    const parts = line.split(/\s+—\s+/);
    if (parts.length !== 2) continue;
    const { term, ipa } = extractIpaAndCleanTerm(parts[0], '');
    const meaning = parts[1].trim();
    if (isValidVocabPair(term, meaning)) {
      results.push({ term, ipa, meaning, example: '' });
    }
  }
  return results;
}

export function getAllVocabulary(baseUrl: string): VocabEntry[] {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const lessons = getAllLessons();
  const entries: VocabEntry[] = [];
  const seenKeys = new Set<string>();
  const usedIds = new Set<string>();

  for (const lesson of lessons) {
    const grade = Number(lesson.conf_grade) || 0;
    if (!grade || !lesson.has_sub_lessons || !lesson.sub_lessons) continue;

    const unitSlugMatch = lesson.id.match(/unit-(\d+)/);
    const unitTag = unitSlugMatch ? `u${unitSlugMatch[1]}` : slugify(lesson.id);

    for (const sl of lesson.sub_lessons) {
      const lessonUrl = `${normalizedBase}lessons/${lesson.subject_slug}-${grade}/${lesson.id}/${sl.slug}`;
      const content = sl.content;
      if (!content) continue;

      const addedForSub: { term: string; ipa: string; meaning: string; example: string }[] = [];

      // Source A: structured flashcards in practice
      for (const p of content.practice || []) {
        if (p.type === 'flashcard' && p.term && p.meaning) {
          const { term, ipa } = extractIpaAndCleanTerm(p.term, p.ipa || '');
          if (isValidVocabPair(term, p.meaning)) {
            addedForSub.push({
              term,
              ipa,
              meaning: p.meaning.trim(),
              example: (p.example || '').trim(),
            });
          }
        }
      }

      // Source B: vocabulary HTML tables
      const isVocabSub = /vocab|closer-look-1/i.test(sl.slug);
      if (isVocabSub) {
        const html = (content.theory?.sections || []).map(s => s.content).join('\n');
        const fromTables = extractFromTables(html);
        addedForSub.push(...fromTables);

        // Source C: dash-line fallback
        if (addedForSub.length === 0) {
          addedForSub.push(...extractFromDashLines(html));
        }
      }

      for (const item of addedForSub) {
        const dedupKey = `${grade}|${lesson.id}|${item.term.toLowerCase()}`;
        if (seenKeys.has(dedupKey)) continue;
        seenKeys.add(dedupKey);

        let id = `v-${grade}-${unitTag}-${slugify(item.term) || 'term'}`;
        let counter = 2;
        while (usedIds.has(id)) {
          id = `v-${grade}-${unitTag}-${slugify(item.term) || 'term'}-${counter}`;
          counter += 1;
        }
        usedIds.add(id);

        entries.push({
          id,
          term: item.term,
          ipa: item.ipa,
          meaning: item.meaning,
          example: item.example,
          grade,
          unitId: lesson.id,
          unitName: lesson.name,
          lessonUrl,
        });
      }
    }
  }

  return entries.sort((a, b) => {
    if (b.grade !== a.grade) return b.grade - a.grade;
    if (a.unitName !== b.unitName) return a.unitName.localeCompare(b.unitName, 'en', { numeric: true });
    return a.term.localeCompare(b.term, 'en');
  });
}
