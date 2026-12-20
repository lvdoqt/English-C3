import * as fs from 'fs';
import * as path from 'path';

export interface LessonExample {
  question: string;
  answer: string;
  solution?: string;
}

export interface ProblemType {
  id: string;
  name: string;
  method: string;
  examples: LessonExample[];
}

export interface TheorySection {
  heading: string;
  content: string;
}

// Exercise & Practice types
export interface MCQExercise {
  id?: string;
  type: 'mcq';
  question: string;
  options: string[];
  correct: number;
  explanation?: string;
}

export interface MSQExercise {
  id?: string;
  type: 'msq';
  question?: string;
  question_text?: string;
  options: string[];
  correct: number[];
  explanation?: string;
}

export interface ShortAnswerExercise {
  id?: string;
  type: 'sa';
  question?: string;
  question_text?: string;
  correct?: string | number;
  answer?: string | number;
  explanation?: string;
}

export interface FillInBlankExercise {
  id?: string;
  type: 'fib';
  mode?: 'easy' | 'hard';
  question_text?: string;
  question?: string;
  sentences: string[];
  blanks: string[];
  explanation?: string;
}

export interface MatchingExercise {
  id?: string;
  type: 'matching';
  question?: string;
  heading?: string;
  pairs: { left: string; right: string }[];
  explanation?: string;
}

export interface ReadingSubQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation?: string;
}

export interface ReadingExercise {
  id?: string;
  type: 'reading';
  question?: string;
  passage: string;
  questions: ReadingSubQuestion[];
  explanation?: string;
}

export interface EssayExercise {
  id?: string;
  type: 'essay' | 'tl';
  question: string;
  answer_guide?: string;
  explanation?: string;
}

export interface AudioPractice {
  id?: string;
  type: 'audio';
  question: string;
  options: string[];
  correct: number;
  audio?: string;
  term?: string;
  explanation?: string;
}

export interface FlashcardPractice {
  id?: string;
  type: 'flashcard';
  term: string;
  meaning: string;
  ipa?: string;
  example?: string;
  example_vi?: string;
  audio?: string;
  image?: string;
}

export interface ReadingPractice {
  id?: string;
  type: 'reading';
  title?: string;
  text: string;
}

export type Exercise =
  | MCQExercise
  | MSQExercise
  | ShortAnswerExercise
  | FillInBlankExercise
  | MatchingExercise
  | ReadingExercise
  | EssayExercise;

export type PracticeItem =
  | MCQExercise
  | MSQExercise
  | ShortAnswerExercise
  | FillInBlankExercise
  | MatchingExercise
  | AudioPractice
  | FlashcardPractice
  | ReadingPractice;

export interface LessonContent {
  theory: {
    title: string;
    sections: TheorySection[];
  };
  practice?: PracticeItem[];
  practice_heading?: string;
  exercises_heading?: string;
  problemTypes?: ProblemType[];
  exercises?: Exercise[];
}

export interface SubLesson {
  id: string;
  name: string;
  slug: string;
  description: string;
  duration_minutes: number;
  difficulty_level: 'easy' | 'medium' | 'hard';
  order: number;
  file?: string;
  content?: LessonContent;
}

export interface StudyPlanItem {
  time: string;
  step: string;
  detail: string;
}

export interface Lesson {
  id: string;
  name: string;
  slug: string;
  chapter: string;
  chapter_id: string;
  lesson_id: number;
  description: string;
  duration_minutes: number;
  difficulty_level: 'easy' | 'medium' | 'hard';
  is_published: boolean;
  thumbnail_url?: string;
  has_sub_lessons?: boolean;
  sub_lessons?: SubLesson[];
  content?: LessonContent;
  learning_objectives?: string[];
  self_study_plan?: StudyPlanItem[];
  success_checklist?: string[];
  // Context injected by loader
  conf_subject?: string;
  conf_grade?: string | number;
  subject_slug?: string;
  lastModified?: string;
}

export interface LessonFile {
  subject: string;
  subject_id: number;
  lessons: Lesson[];
}

export interface LessonsByGrade {
  grade: string;
  gradeId: number;
  lessons: Lesson[];
}

export interface Subject {
  id: string;
  name: string;
  slug: string;
}

export interface Grade {
  id: string;
  name: string;
}

const CONTENT_DIR = path.join(process.cwd(), 'src', 'content');
const IS_DEV = Boolean((import.meta as any).env?.DEV);

let cachedLessons: { version: string; data: Lesson[] } | null = null;
let cachedCombinations: { version: string; data: SubjectGradeCombination[] } | null = null;

function computeContentVersion(): string {
  const entries: string[] = [];
  const walk = (dir: string) => {
    if (!fs.existsSync(dir)) return;
    const list = fs.readdirSync(dir).sort();
    for (const file of list) {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      if (stat.isDirectory()) {
        walk(filePath);
      } else if (file.endsWith('.json')) {
        const rel = path.relative(CONTENT_DIR, filePath);
        entries.push(`${rel}:${stat.size}:${Math.trunc(stat.mtimeMs)}`);
      }
    }
  };
  walk(CONTENT_DIR);
  return `${entries.length}|${entries.join(';')}`;
}

export function getSubjects(): Subject[] {
  const data = fs.readFileSync(path.join(CONTENT_DIR, 'subjects.json'), 'utf-8');
  return JSON.parse(data);
}

export function getGrades(): Grade[] {
  const data = fs.readFileSync(path.join(CONTENT_DIR, 'grades.json'), 'utf-8');
  return JSON.parse(data);
}

function getFilesRecursively(dir: string): string[] {
  let results: string[] = [];
  if (!fs.existsSync(dir)) return [];

  const list = fs.readdirSync(dir);
  for (const file of list) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      results = results.concat(getFilesRecursively(filePath));
    } else if (
      file.endsWith('.json') &&
      !file.includes('subjects.json') &&
      !file.includes('grades.json') &&
      !file.includes('index') &&
      !file.includes('TEMPLATE')
    ) {
      results.push(filePath);
    }
  }
  return results;
}

export function getAllLessons(): Lesson[] {
  const version = IS_DEV ? computeContentVersion() : 'static-build';
  if (cachedLessons && cachedLessons.version === version) {
    return cachedLessons.data.map(l => ({
      ...l,
      ...(l.sub_lessons ? { sub_lessons: l.sub_lessons.map(sl => ({ ...sl })) } : {}),
    }));
  }
  cachedLessons = { version, data: loadAllLessons() };
  return cachedLessons.data.map(l => ({
    ...l,
    ...(l.sub_lessons ? { sub_lessons: l.sub_lessons.map(sl => ({ ...sl })) } : {}),
  }));
}

function loadAllLessons(): Lesson[] {
  const files = getFilesRecursively(CONTENT_DIR);
  const allLessons: Lesson[] = [];
  const subjects = getSubjects();

  for (const filePath of files) {
    let lessonFile: LessonFile;
    try {
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      lessonFile = JSON.parse(fileContent);
    } catch (error) {
      throw new Error(
        `Không thể đọc/parse file nội dung ${filePath}: ${error instanceof Error ? error.message : String(error)}`
      );
    }

    if (!lessonFile.lessons || !Array.isArray(lessonFile.lessons)) {
      continue;
    }

    const relativePath = path.relative(CONTENT_DIR, filePath);
    const pathParts = relativePath.split(path.sep);

    let subjectSlug = '';
    let subjectName = '';
    let gradeId = '';

    if (pathParts.length >= 2) {
      const dirName = pathParts[0];
      const subjectId = dirName.replace(/\d+$/, '');
      gradeId = (dirName.match(/\d+$/) || [''])[0];
      const subject = subjects.find(s => s.id === subjectId);
      if (subject) {
        subjectSlug = subject.slug;
        subjectName = subject.name;
      }
    }

    const fileMtimeIso = fs.statSync(filePath).mtime.toISOString();

    const enrichedLessons = lessonFile.lessons
      .filter(l => l.is_published)
      .map(l => {
        let subLessons: SubLesson[] | undefined = l.sub_lessons;
        if (l.has_sub_lessons && l.sub_lessons) {
          subLessons = l.sub_lessons
            .map(sl => {
              if (sl.file && !sl.content) {
                const subLessonPath = path.join(path.dirname(filePath), sl.file);
                if (!fs.existsSync(subLessonPath)) {
                  throw new Error(`Thiếu file sub-lesson "${sl.file}" được tham chiếu từ ${filePath}`);
                }
                const subLessonContent = fs.readFileSync(subLessonPath, 'utf-8');
                const subLessonData = JSON.parse(subLessonContent);
                if (!subLessonData || typeof subLessonData !== 'object' || !subLessonData.content) {
                  throw new Error(`File sub-lesson không có trường "content": ${subLessonPath}`);
                }
                return { ...sl, content: subLessonData.content };
              }
              return { ...sl };
            })
            .sort((a, b) => a.order - b.order);
        }

        return {
          ...l,
          sub_lessons: subLessons,
          conf_subject: subjectName || lessonFile.subject,
          conf_grade: gradeId,
          slug: subjectSlug,
          subject_slug: subjectSlug,
          lastModified: fileMtimeIso,
        };
      });

    allLessons.push(...enrichedLessons);
  }

  return allLessons.sort((a, b) => a.lesson_id - b.lesson_id);
}

export function getLatestLessons(limit: number = 5): Lesson[] {
  const allLessons = getAllLessons();
  return allLessons
    .sort((a, b) => {
      const timeA = a.lastModified ? new Date(a.lastModified).getTime() : 0;
      const timeB = b.lastModified ? new Date(b.lastModified).getTime() : 0;
      return timeB - timeA;
    })
    .slice(0, limit);
}

export function getLessonsByGrade(): LessonsByGrade[] {
  const files = getFilesRecursively(CONTENT_DIR);
  const gradeMap = new Map<string, LessonsByGrade>();

  for (const filePath of files) {
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const lessonFile: LessonFile = JSON.parse(fileContent);

    if (!lessonFile.lessons || !Array.isArray(lessonFile.lessons)) continue;

    if (!gradeMap.has(lessonFile.subject)) {
      gradeMap.set(lessonFile.subject, {
        grade: lessonFile.subject,
        gradeId: lessonFile.subject_id,
        lessons: [],
      });
    }

    const grade = gradeMap.get(lessonFile.subject)!;
    grade.lessons.push(...lessonFile.lessons.filter(l => l.is_published));
  }

  const result = Array.from(gradeMap.values());
  result.forEach(grade => {
    grade.lessons.sort((a, b) => a.lesson_id - b.lesson_id);
  });

  return result.sort((a, b) => a.gradeId - b.gradeId);
}

export function getLessonById(id: string): Lesson | undefined {
  return getAllLessons().find(lesson => lesson.id === id);
}

export interface AdjacentLessons {
  previous: Lesson | null;
  next: Lesson | null;
}

export function getAdjacentLessons(lessonId: string): AdjacentLessons {
  const allLessons = getAllLessons();
  const currentLesson = allLessons.find(l => l.id === lessonId);

  if (!currentLesson) {
    return { previous: null, next: null };
  }

  const sameChapterLessons = allLessons
    .filter(l => l.chapter_id === currentLesson.chapter_id)
    .sort((a, b) => a.lesson_id - b.lesson_id);

  const currentIndex = sameChapterLessons.findIndex(l => l.id === lessonId);

  return {
    previous: currentIndex > 0 ? sameChapterLessons[currentIndex - 1] : null,
    next: currentIndex < sameChapterLessons.length - 1 ? sameChapterLessons[currentIndex + 1] : null,
  };
}

export function getLessonsByChapter(chapterId: string): Lesson[] {
  return getAllLessons()
    .filter(l => l.chapter_id === chapterId)
    .sort((a, b) => a.lesson_id - b.lesson_id);
}

export interface SubjectGradeCombination {
  slug: string;
  subject: Subject;
  grade: Grade;
  lessonCount: number;
}

export function parseSubjectGrade(slug: string): { subjectId: string; gradeId: string } | null {
  const subjects = getSubjects();
  const grades = getGrades();

  for (const subject of subjects) {
    if (slug.startsWith(subject.slug + '-')) {
      const gradeId = slug.substring(subject.slug.length + 1);
      const grade = grades.find(g => g.id === gradeId);
      if (grade) {
        return { subjectId: subject.id, gradeId: grade.id };
      }
    }
  }

  return null;
}

export function matchesSubjectAndGrade(lesson: Lesson, subjectId: string, gradeId: string): boolean {
  return lesson.id.startsWith(`${subjectId}${gradeId}-`);
}

export function getSubjectGradeCombinations(): SubjectGradeCombination[] {
  const version = IS_DEV ? computeContentVersion() : 'static-build';
  if (cachedCombinations && cachedCombinations.version === version) {
    return cachedCombinations.data;
  }
  const subjects = getSubjects();
  const grades = getGrades();
  const allLessons = getAllLessons();
  const combinations: SubjectGradeCombination[] = [];

  subjects.forEach(subject => {
    grades.forEach(grade => {
      const lessonCount = allLessons.filter(lesson => matchesSubjectAndGrade(lesson, subject.id, grade.id)).length;
      if (lessonCount > 0) {
        combinations.push({
          slug: `${subject.slug}-${grade.id}`,
          subject,
          grade,
          lessonCount,
        });
      }
    });
  });

  cachedCombinations = { version, data: combinations };
  return combinations;
}

export function getLessonsBySubjectAndGrade(subjectId: string, gradeId: string): Lesson[] {
  return getAllLessons()
    .filter(lesson => matchesSubjectAndGrade(lesson, subjectId, gradeId))
    .sort((a, b) => a.lesson_id - b.lesson_id);
}
