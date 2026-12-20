import { getAllLessons } from './lessons';

export interface RelatedGrammarLink {
  topic: string;
  grade: number;
  unitName: string;
  grammarTitle: string;
  href: string;
  relation: 'Ôn nền tảng' | 'Nâng cao' | 'Liên quan';
}

interface GrammarFamily {
  label: string;
  patterns: RegExp[];
}

const GRAMMAR_FAMILIES: GrammarFamily[] = [
  { label: 'Present Simple', patterns: [/\bpresent simple\b/i, /\bhiện tại đơn\b/i] },
  { label: 'Present Continuous', patterns: [/\bpresent continuous\b/i, /\bhiện tại tiếp diễn\b/i] },
  { label: 'Past Simple', patterns: [/\bpast simple\b/i, /\bquá khứ đơn\b/i] },
  { label: 'Past Continuous', patterns: [/\bpast continuous\b/i, /\bquá khứ tiếp diễn\b/i] },
  { label: 'Present Perfect', patterns: [/\bpresent perfect\b/i, /\bhiện tại hoàn thành\b/i] },
  { label: 'Future (Will / Be going to)', patterns: [/\bwill\b.*\bgoing to\b|\bgoing to\b|\bfuture simple\b|\bfuture continuous\b/i] },
  { label: 'Passive Voice', patterns: [/\bpassive voice\b|\bpassive\b|\bcâu bị động\b/i] },
  { label: 'Reported Speech', patterns: [/\breported speech\b|\btường thuật\b/i] },
  { label: 'Conditional Sentences', patterns: [/\bconditional\b|\bđiều kiện\b|\bfirst conditional\b|\bsecond conditional\b/i] },
  { label: 'Relative Clauses', patterns: [/\brelative clause|\brelative pronoun|\bmệnh đề quan hệ\b/i] },
  { label: 'Modal Verbs', patterns: [/\bmodal verb|\bmust\b.*\bhave to\b|\bshould\b|\bmight\b|\bcould\b/i] },
  { label: 'Gerunds & Infinitives', patterns: [/\bgerund|\binfinitive|\bverbs of liking\b|\bto-v\b|\bv-ing\b/i] },
  { label: 'Comparatives & Superlatives', patterns: [/\bcomparative|\bsuperlative|\bdouble comparative|\bso sánh\b/i] },
  { label: 'Prepositions', patterns: [/\bpreposition|\bgiới từ\b/i] },
  { label: 'Cleft Sentences & Linking', patterns: [/\bcleft sentence|\blinking verb|\blinking word|\bcompound sentence|\bcomplex sentence/i] },
];

export function getRelatedGrammarLessons(
  currentLessonId: string,
  currentGrade: number,
  grammarText: string,
  baseUrl: string,
  limit = 4
): RelatedGrammarLink[] {
  const matchedFamilies = GRAMMAR_FAMILIES.filter(f => f.patterns.some(re => re.test(grammarText)));
  if (!matchedFamilies.length) return [];

  const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const allLessons = getAllLessons();
  const candidates: (RelatedGrammarLink & { gradeDist: number })[] = [];

  for (const lesson of allLessons) {
    if (lesson.id === currentLessonId || !lesson.has_sub_lessons || !lesson.sub_lessons) continue;
    const grade = Number(lesson.conf_grade) || 0;
    if (!grade || grade === currentGrade) continue;

    for (const sl of lesson.sub_lessons) {
      if (!/grammar|closer-look-2/i.test(sl.slug)) continue;
      const targetText = `${sl.description || ''} ${sl.content?.theory?.title || ''}`;
      const family = matchedFamilies.find(f => f.patterns.some(re => re.test(targetText)));
      if (!family) continue;

      candidates.push({
        topic: family.label,
        grade,
        unitName: lesson.name,
        grammarTitle: sl.content?.theory?.title || sl.description || sl.name,
        href: `${cleanBase}lessons/${lesson.subject_slug}-${grade}/${lesson.id}/${sl.slug}`,
        relation: grade < currentGrade ? 'Ôn nền tảng' : 'Nâng cao',
        gradeDist: Math.abs(grade - currentGrade),
      });
    }
  }

  // Prefer one per grade, lower foundation first then higher extension
  const seenGrades = new Set<number>();
  const deduped: RelatedGrammarLink[] = [];
  const lower = candidates.filter(c => c.grade < currentGrade).sort((a, b) => a.gradeDist - b.gradeDist);
  const higher = candidates.filter(c => c.grade > currentGrade).sort((a, b) => a.gradeDist - b.gradeDist);

  const interleaved: typeof candidates = [];
  const maxLen = Math.max(lower.length, higher.length);
  for (let i = 0; i < maxLen; i++) {
    if (lower[i]) interleaved.push(lower[i]);
    if (higher[i]) interleaved.push(higher[i]);
  }

  for (const item of interleaved) {
    if (seenGrades.has(item.grade)) continue;
    seenGrades.add(item.grade);
    const { gradeDist: _, ...link } = item;
    deduped.push(link);
    if (deduped.length >= limit) break;
  }

  return deduped.sort((a, b) => a.grade - b.grade);
}
