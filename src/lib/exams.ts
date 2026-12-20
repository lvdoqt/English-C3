import * as fs from 'fs';
import * as path from 'path';
import { getAllLessons, type Exercise } from './lessons';

export type ExamCategory = 'thpt' | 'vao-10' | 'primary' | 'review-45' | 'quick-15';

export interface ExamQuestion {
  id: string;
  type: 'mcq' | 'msq' | 'sa';
  skill: string;
  passage?: string;
  question: string;
  options?: string[];
  correct?: number | number[] | string;
  explanation: string;
  reviewHref?: string;
  reviewLabel?: string;
}

export interface ExamSet {
  id: string;
  title: string;
  subtitle: string;
  category: ExamCategory;
  grade: number;
  durationMinutes: number;
  description: string;
  questions: ExamQuestion[];
}

const CURATED_EXAMS_DIR = path.join(process.cwd(), 'src', 'data', 'exams');

function resolveHref(baseUrl: string, rel?: string): string | undefined {
  if (!rel) return undefined;
  const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  if (rel.startsWith('http://') || rel.startsWith('https://') || rel.startsWith(cleanBase)) return rel;
  return `${cleanBase}${rel.replace(/^\/+/, '')}`;
}

function inferSkill(ex: Exercise, subSlug = ''): string {
  const s = subSlug.toLowerCase();
  if (s.includes('vocab') || s.includes('closer-look-1')) return 'Từ vựng';
  if (s.includes('grammar') || s.includes('closer-look-2')) return 'Ngữ pháp';
  if (s.includes('reading') || ex.type === 'reading') return 'Đọc hiểu';
  if (s.includes('listening')) return 'Nghe hiểu';
  if (s.includes('speaking') || s.includes('communication')) return 'Giao tiếp';
  if (s.includes('writing')) return 'Viết & Diễn đạt';
  if (ex.type === 'msq') return 'Đúng / Sai';
  if (ex.type === 'sa') return 'Điền từ';
  const q = ((ex as any).question || (ex as any).question_text || '').toLowerCase();
  if (/pronounced|stress|sound|syllable|\/[a-zæɑːɪəɜː]/i.test(q)) return 'Phát âm & Trọng âm';
  if (/mean|synonym|antonym|definition|closest|opposite/i.test(q)) return 'Từ vựng';
  return 'Ngữ pháp & Từ vựng';
}

function flattenExercisesToExamQuestions(
  exercises: Exercise[],
  prefix: string,
  reviewHref: string,
  reviewLabel: string,
  subSlug = ''
): ExamQuestion[] {
  const out: ExamQuestion[] = [];
  exercises.forEach((ex, idx) => {
    if (ex.type === 'mcq') {
      if (!Array.isArray(ex.options) || ex.options.length < 2 || typeof ex.correct !== 'number') return;
      out.push({
        id: `${prefix}-${idx + 1}`,
        type: 'mcq',
        skill: inferSkill(ex, subSlug),
        question: ex.question,
        options: ex.options,
        correct: ex.correct,
        explanation: ex.explanation || '',
        reviewHref,
        reviewLabel,
      });
    } else if (ex.type === 'reading') {
      if (!ex.passage || !Array.isArray(ex.questions)) return;
      ex.questions.forEach((sub, qi) => {
        if (!Array.isArray(sub.options) || sub.options.length < 2 || typeof sub.correct !== 'number') return;
        out.push({
          id: `${prefix}-${idx + 1}-r${qi + 1}`,
          type: 'mcq',
          skill: 'Đọc hiểu',
          passage: ex.passage,
          question: sub.question,
          options: sub.options,
          correct: sub.correct,
          explanation: sub.explanation || '',
          reviewHref,
          reviewLabel,
        });
      });
    } else if (ex.type === 'msq') {
      const qText = ex.question || ex.question_text || '';
      if (!qText || !Array.isArray(ex.options) || !Array.isArray(ex.correct)) return;
      out.push({
        id: `${prefix}-${idx + 1}`,
        type: 'msq',
        skill: 'Đúng / Sai',
        question: qText,
        options: ex.options,
        correct: ex.correct,
        explanation: ex.explanation || '',
        reviewHref,
        reviewLabel,
      });
    } else if (ex.type === 'sa') {
      const ans = ex.correct ?? ex.answer;
      const qText = ex.question || ex.question_text || '';
      if (!qText || ans === undefined || ans === null || String(ans).trim() === '') return;
      out.push({
        id: `${prefix}-${idx + 1}`,
        type: 'sa',
        skill: 'Điền từ',
        question: qText,
        correct: String(ans).trim(),
        explanation: ex.explanation || '',
        reviewHref,
        reviewLabel,
      });
    }
  });
  return out;
}

function loadCuratedExams(baseUrl: string): ExamSet[] {
  if (!fs.existsSync(CURATED_EXAMS_DIR)) return [];
  const files = fs.readdirSync(CURATED_EXAMS_DIR).filter(f => f.endsWith('.json')).sort();
  return files.map(file => {
    const raw = fs.readFileSync(path.join(CURATED_EXAMS_DIR, file), 'utf-8');
    const doc = JSON.parse(raw);
    const questions: ExamQuestion[] = (doc.questions || []).map((q: any, i: number) => ({
      id: q.id || `${doc.id}-q${i + 1}`,
      type: q.type || 'mcq',
      skill: q.skill || 'Tổng hợp',
      passage: q.passage,
      question: q.question,
      options: q.options,
      correct: q.correct,
      explanation: q.explanation || '',
      reviewHref: resolveHref(baseUrl, q.reviewHref),
      reviewLabel: q.reviewLabel || (q.reviewHref ? `Ôn lại bài học (${q.skill || 'Liên quan'})` : undefined),
    }));
    return {
      id: doc.id,
      title: doc.title,
      subtitle: doc.subtitle || `${questions.length} câu · ${doc.durationMinutes} phút`,
      category: doc.category as ExamCategory,
      grade: Number(doc.grade),
      durationMinutes: Number(doc.durationMinutes),
      description: doc.description || '',
      questions,
    };
  });
}

export function getAllExams(baseUrl: string): ExamSet[] {
  const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const curated = loadCuratedExams(cleanBase);
  const lessons = getAllLessons();

  // Build 28 timed Review Exams (45 min) from *-review-[1-4]
  const reviewExams: ExamSet[] = [];
  const reviews = lessons
    .filter(l => /review-\d+$/.test(l.id) && l.content?.exercises?.length)
    .sort((a, b) => {
      const ga = Number(a.conf_grade) || 0;
      const gb = Number(b.conf_grade) || 0;
      if (gb !== ga) return gb - ga;
      return a.id.localeCompare(b.id, 'en', { numeric: true });
    });

  for (const rev of reviews) {
    const grade = Number(rev.conf_grade) || 0;
    const reviewHref = `${cleanBase}lessons/${rev.subject_slug}-${grade}/${rev.id}`;
    const questions = flattenExercisesToExamQuestions(
      rev.content?.exercises || [],
      `exam-${rev.id}`,
      reviewHref,
      `Lớp ${grade} · ${rev.name}`
    );
    if (questions.length < 5) continue;
    const durationMinutes = grade <= 2 ? 25 : grade <= 5 ? 35 : 45;
    reviewExams.push({
      id: `exam-${rev.id}`,
      title: `Đề ôn tập Tiếng Anh ${grade} — ${rev.name}`,
      subtitle: `${questions.length} câu tổng hợp · ${durationMinutes} phút`,
      category: 'review-45',
      grade,
      durationMinutes,
      description: rev.description || `Bài kiểm tra tổng hợp có bấm giờ cho ${rev.name} (Lớp ${grade}).`,
      questions,
    });
  }

  // Build deterministic Quick 15-minute diagnostic exams (one per grade 1–12 with content)
  const quickExams: ExamSet[] = [];
  for (const grade of [12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1]) {
    const unitLessons = lessons
      .filter(l => Number(l.conf_grade) === grade && l.has_sub_lessons && l.sub_lessons?.length)
      .sort((a, b) => a.lesson_id - b.lesson_id);

    const pool: ExamQuestion[] = [];
    for (const unit of unitLessons) {
      for (const sl of unit.sub_lessons || []) {
        const subHref = `${cleanBase}lessons/${unit.subject_slug}-${grade}/${unit.id}/${sl.slug}`;
        const mcqs = flattenExercisesToExamQuestions(
          (sl.content?.exercises || []).filter(e => e.type === 'mcq'),
          `q15-g${grade}-${unit.lesson_id}-${sl.order}`,
          subHref,
          `${unit.name} — ${sl.name}`,
          sl.slug
        );
        if (mcqs.length > 0) {
          pool.push(mcqs[0]);
          if (mcqs.length > 2) pool.push(mcqs[Math.floor(mcqs.length / 2)]);
        }
      }
    }

    if (pool.length < 5) continue;
    const target = Math.min(15, pool.length);
    const step = pool.length / target;
    const picked: ExamQuestion[] = [];
    const seen = new Set<string>();
    for (let i = 0; i < target; i++) {
      const idx = Math.min(pool.length - 1, Math.floor(i * step));
      const candidate = pool[idx];
      if (!seen.has(candidate.id)) {
        seen.add(candidate.id);
        picked.push({ ...candidate, id: `quick-g${grade}-${i + 1}` });
      }
    }

    quickExams.push({
      id: `exam-quick-anh${grade}`,
      title: `Kiểm tra nhanh Tiếng Anh Lớp ${grade} (15 phút)`,
      subtitle: `${picked.length} câu rải đều các Unit · 15 phút`,
      category: 'quick-15',
      grade,
      durationMinutes: 15,
      description: `Bài đánh giá nhanh kiến thức từ vựng & ngữ pháp xuyên suốt chương trình Global Success lớp ${grade}, có phân tích kỹ năng yếu.`,
      questions: picked,
    });
  }

  return [...curated, ...reviewExams, ...quickExams];
}
