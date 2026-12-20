import type { APIContext } from 'astro';
import { getAllLessons } from '@/lib/lessons';
import { getAllVocabulary } from '@/lib/vocabulary';
import { getAllExams } from '@/lib/exams';

export interface SearchDoc {
  id: string;
  k: 'unit' | 'review' | 'lesson' | 'vocab' | 'exam';
  g: number;
  t: string;
  s: string;
  kw: string;
  u: string;
}

function compact(text: string | undefined, max = 140): string {
  return String(text || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

export function GET(_ctx: APIContext) {
  const base = import.meta.env.BASE_URL;
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const docs: SearchDoc[] = [];

  const lessons = getAllLessons();
  for (const lesson of lessons) {
    const grade = Number(lesson.conf_grade) || 0;
    const isReview = /review-\d+$/.test(lesson.id);
    const lessonHref = `${cleanBase}lessons/${lesson.subject_slug}-${grade}/${lesson.id}`;

    docs.push({
      id: lesson.id,
      k: isReview ? 'review' : 'unit',
      g: grade,
      t: compact(lesson.name, 90),
      s: compact(lesson.description, 120),
      kw: compact(`${lesson.chapter} lop ${grade} tieng anh ${grade}`, 120),
      u: lessonHref,
    });

    if (lesson.has_sub_lessons && lesson.sub_lessons) {
      for (const sl of lesson.sub_lessons) {
        const headings = (sl.content?.theory?.sections || [])
          .filter(sec => !/nguồn/i.test(sec.heading))
          .map(sec => sec.heading)
          .join(' ');
        docs.push({
          id: `${lesson.id}/${sl.slug}`,
          k: 'lesson',
          g: grade,
          t: compact(`${lesson.name} — ${sl.name}`, 110),
          s: compact(sl.description || sl.content?.theory?.title, 110),
          kw: compact(`${sl.content?.theory?.title || ''} ${headings}`, 140),
          u: `${lessonHref}/${sl.slug}`,
        });
      }
    }
  }

  for (const v of getAllVocabulary(cleanBase)) {
    docs.push({
      id: v.id,
      k: 'vocab',
      g: v.grade,
      t: v.term,
      s: compact(v.meaning, 100),
      kw: compact(`${v.ipa} ${v.unitName}`, 100),
      u: v.lessonUrl,
    });
  }

  for (const exam of getAllExams(cleanBase)) {
    const skills = Array.from(new Set(exam.questions.map(q => q.skill))).join(' ');
    docs.push({
      id: exam.id,
      k: 'exam',
      g: exam.grade,
      t: compact(exam.title, 100),
      s: compact(exam.subtitle, 100),
      kw: compact(skills, 120),
      u: `${cleanBase}luyen-thi/${exam.id}`,
    });
  }

  return new Response(JSON.stringify(docs), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
