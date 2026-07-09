import * as fs from "fs";
import * as path from "path";
//#region src/lib/lessons.ts
var CONTENT_DIR = path.join(process.cwd(), "src", "content");
function getSubjects() {
	try {
		const data = fs.readFileSync(path.join(CONTENT_DIR, "subjects.json"), "utf-8");
		return JSON.parse(data);
	} catch (e) {
		return [];
	}
}
function getGrades() {
	try {
		const data = fs.readFileSync(path.join(CONTENT_DIR, "grades.json"), "utf-8");
		return JSON.parse(data);
	} catch (e) {
		return [];
	}
}
function getFilesRecursively(dir) {
	let results = [];
	try {
		if (!fs.existsSync(dir)) return [];
		fs.readdirSync(dir).forEach((file) => {
			const filePath = path.join(dir, file);
			const stat = fs.statSync(filePath);
			if (stat && stat.isDirectory()) results = results.concat(getFilesRecursively(filePath));
			else if (file.endsWith(".json") && !file.includes("subjects.json") && !file.includes("grades.json") && !file.includes("index") && !file.includes("TEMPLATE")) results.push(filePath);
		});
	} catch (e) {
		console.warn(`Error reading directory ${dir}:`, e);
	}
	return results;
}
function getAllLessons() {
	const files = getFilesRecursively(CONTENT_DIR);
	const allLessons = [];
	const subjects = getSubjects();
	files.forEach((filePath) => {
		try {
			const fileContent = fs.readFileSync(filePath, "utf-8");
			const lessonFile = JSON.parse(fileContent);
			if (lessonFile.lessons && Array.isArray(lessonFile.lessons)) {
				const pathParts = path.relative(CONTENT_DIR, filePath).split(path.sep);
				let subjectSlug = "";
				let subjectName = "";
				if (pathParts.length >= 2) {
					const subjectId = pathParts[0];
					const subject = subjects.find((s) => s.id === subjectId);
					if (subject) {
						subjectSlug = subject.slug;
						subjectName = subject.name;
					}
				}
				const enrichedLessons = lessonFile.lessons.filter((l) => l.is_published).map((l) => {
					if (l.has_sub_lessons && l.sub_lessons) l.sub_lessons = l.sub_lessons.map((sl) => {
						if (sl.file && !sl.content) {
							const subLessonPath = path.join(path.dirname(filePath), sl.file);
							try {
								if (fs.existsSync(subLessonPath)) {
									const subLessonContent = fs.readFileSync(subLessonPath, "utf-8");
									const subLessonData = JSON.parse(subLessonContent);
									return {
										...sl,
										content: subLessonData.content
									};
								}
							} catch (error) {
								console.warn(`Error loading sub-lesson file ${subLessonPath}:`, error);
							}
						}
						return sl;
					});
					return {
						...l,
						conf_subject: subjectName || lessonFile.subject,
						slug: subjectSlug,
						subject_slug: subjectSlug,
						lastModified: fs.statSync(filePath).mtime.toISOString()
					};
				});
				allLessons.push(...enrichedLessons);
			}
		} catch (error) {
			console.warn(`Lỗi khi đọc file ${filePath}:`, error instanceof Error ? error.message : error);
		}
	});
	return allLessons.sort((a, b) => a.lesson_id - b.lesson_id);
}
function getLatestLessons(limit = 5) {
	return getAllLessons().sort((a, b) => {
		const timeA = a.lastModified ? new Date(a.lastModified).getTime() : 0;
		return (b.lastModified ? new Date(b.lastModified).getTime() : 0) - timeA;
	}).slice(0, limit);
}
function getAdjacentLessons(lessonId) {
	const allLessons = getAllLessons();
	const currentLesson = allLessons.find((l) => l.id === lessonId);
	if (!currentLesson) return {
		previous: null,
		next: null
	};
	const sortedLessons = allLessons.filter((l) => l.chapter_id === currentLesson.chapter_id).sort((a, b) => a.lesson_id - b.lesson_id);
	const currentIndex = sortedLessons.findIndex((l) => l.id === lessonId);
	return {
		previous: currentIndex > 0 ? sortedLessons[currentIndex - 1] : null,
		next: currentIndex < sortedLessons.length - 1 ? sortedLessons[currentIndex + 1] : null
	};
}
function getLessonsByChapter(chapterId) {
	return getAllLessons().filter((l) => l.chapter_id === chapterId).sort((a, b) => a.lesson_id - b.lesson_id);
}
function parseSubjectGrade(slug) {
	const subjects = getSubjects();
	const grades = getGrades();
	for (const subject of subjects) if (slug.startsWith(subject.slug + "-")) {
		const gradeId = slug.substring(subject.slug.length + 1);
		const grade = grades.find((g) => g.id === gradeId);
		if (grade) return {
			subjectId: subject.id,
			gradeId: grade.id
		};
	}
	return null;
}
function getSubjectGradeCombinations() {
	const subjects = getSubjects();
	const grades = getGrades();
	const allLessons = getAllLessons();
	const combinations = [];
	subjects.forEach((subject) => {
		grades.forEach((grade) => {
			const prefix = subject.id + grade.id;
			const lessonCount = allLessons.filter((lesson) => lesson.id.startsWith(prefix)).length;
			if (lessonCount > 0) combinations.push({
				slug: `${subject.slug}-${grade.id}`,
				subject,
				grade,
				lessonCount
			});
		});
	});
	return combinations;
}
function getLessonsBySubjectAndGrade(subjectId, gradeId) {
	const allLessons = getAllLessons();
	const prefix = subjectId + gradeId;
	return allLessons.filter((lesson) => lesson.id.startsWith(prefix)).sort((a, b) => a.lesson_id - b.lesson_id);
}
//#endregion
export { getLessonsBySubjectAndGrade as a, getLessonsByChapter as i, getAllLessons as n, getSubjectGradeCombinations as o, getLatestLessons as r, parseSubjectGrade as s, getAdjacentLessons as t };
