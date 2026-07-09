import { t as __exportAll } from "./chunk_D7D4PA-g.mjs";
import { C as createAstro, _ as addAttribute, a as Fragment, d as renderTemplate, h as maybeRenderHead, i as renderComponent, t as renderScript, w as createComponent } from "./server_DMrjCjOk.mjs";
import { t as $$Layout } from "./Layout_BTScOgDb.mjs";
import { a as getLessonsBySubjectAndGrade, o as getSubjectGradeCombinations } from "./lessons_CcApPw5m.mjs";
//#region src/components/LessonSearch.astro
var $$LessonSearch = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div class="mb-8 space-y-4"><!-- Search Bar --><div class="relative"><div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg></div><input type="text" id="lesson-search" placeholder="Tìm kiếm bài học..." class="w-full pl-12 pr-4 py-4 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400 focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-200"></div><!-- Filters --><div class="flex flex-wrap gap-3"><!-- Difficulty Filter --><select id="difficulty-filter" class="px-4 py-2.5 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400 focus:border-transparent transition-all duration-200 cursor-pointer"><option value="">Tất cả độ khó</option><option value="easy">🟢 Dễ</option><option value="medium">🟡 Trung bình</option><option value="hard">🔴 Khó</option></select><!-- Chapter Filter --><select id="chapter-filter" class="px-4 py-2.5 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400 focus:border-transparent transition-all duration-200 cursor-pointer"><option value="">Tất cả chương</option></select><!-- Progress Filter --><select id="progress-filter" class="px-4 py-2.5 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400 focus:border-transparent transition-all duration-200 cursor-pointer"><option value="">Tất cả trạng thái</option><option value="completed">✓ Đã hoàn thành</option><option value="not-completed">○ Chưa hoàn thành</option></select><!-- Clear Filters Button --><button id="clear-filters" class="px-4 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 flex items-center"><svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>Xóa bộ lọc</button></div><!-- Results Info --><div id="search-results-info" class="text-sm text-gray-600 dark:text-gray-400 hidden">Tìm thấy <span id="results-count" class="font-semibold text-primary-600 dark:text-primary-400">0</span> kết quả</div></div>${renderScript($$result, "D:/Englishc3/src/components/LessonSearch.astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/Englishc3/src/components/LessonSearch.astro", void 0);
//#endregion
//#region src/pages/lessons/[subjectGrade]/index.astro
var _subjectGrade__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://lop12.com");
async function getStaticPaths() {
	return getSubjectGradeCombinations().map((combo) => ({
		params: { subjectGrade: combo.slug },
		props: {
			subjectGrade: combo,
			subjectId: combo.subject.id,
			gradeId: combo.grade.id
		}
	}));
}
var $$Index = createComponent(($$result, $$props, $$slots) => {
	const Astro2 = $$result.createAstro($$props, $$slots);
	Astro2.self = $$Index;
	const base = "/anh/";
	const { subjectGrade, subjectId, gradeId } = Astro2.props;
	const lessons = getLessonsBySubjectAndGrade(subjectId, gradeId);
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": `${subjectGrade.subject.name} ${subjectGrade.grade.name}`,
		"data-astro-cid-vocyoneq": true
	}, { "default": ($$result2) => renderTemplate`
  
  ${maybeRenderHead($$result2)}<div class="relative bg-gradient-to-br from-primary-600 via-secondary-600 to-accent-500 text-white py-16 overflow-hidden" data-astro-cid-vocyoneq><div class="absolute inset-0 bg-black/10" data-astro-cid-vocyoneq></div><div class="absolute top-0 right-0 w-1/3 h-full opacity-10" data-astro-cid-vocyoneq><svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="w-full h-full" data-astro-cid-vocyoneq><path fill="currentColor" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.6,90,-16.3,88.5,-0.9C87,14.6,81.4,29.2,73.1,42.8C64.8,56.4,53.8,69,40.4,76.8C27,84.6,11.2,87.6,-4.8,85.9C-20.8,84.2,-37,77.8,-50.6,68.2C-64.2,58.6,-75.2,45.8,-81.4,30.8C-87.6,15.8,-89,-1.4,-85.2,-17.4C-81.4,-33.4,-72.4,-48.2,-60.2,-56.4C-48,-64.6,-32.6,-66.2,-18.2,-71C-3.8,-75.8,9.6,-83.8,24.7,-86.4C39.8,-89,56.6,-86.2,44.7,-76.4Z" transform="translate(100 100)" data-astro-cid-vocyoneq></path></svg></div><div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-astro-cid-vocyoneq><div class="flex items-center mb-4" data-astro-cid-vocyoneq><a${addAttribute(`${base}lessons`, "href")} class="text-white/80 hover:text-white transition-colors flex items-center text-sm font-medium" data-astro-cid-vocyoneq><svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-vocyoneq><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" data-astro-cid-vocyoneq></path></svg>Danh sách môn học</a></div><h1 class="text-4xl sm:text-5xl font-display font-bold mb-4" data-astro-cid-vocyoneq>${subjectGrade.subject.name} ${subjectGrade.grade.name}</h1><p class="text-xl text-white/90 max-w-2xl" data-astro-cid-vocyoneq>Danh sách các bài học chất lượng cao môn ${subjectGrade.subject.name} ${subjectGrade.grade.name}</p><!-- Stats --><div class="mt-8 grid grid-cols-2 gap-4 max-w-xl" data-astro-cid-vocyoneq><div class="bg-white/10 backdrop-blur-sm rounded-xl p-4" data-astro-cid-vocyoneq><div class="text-2xl font-bold mb-1" data-astro-cid-vocyoneq>${lessons.length}</div><div class="text-sm text-white/80" data-astro-cid-vocyoneq>Bài học</div></div><div class="bg-white/10 backdrop-blur-sm rounded-xl p-4" data-astro-cid-vocyoneq><div class="text-2xl font-bold mb-1" data-astro-cid-vocyoneq>${subjectGrade.grade.name}</div><div class="text-sm text-white/80" data-astro-cid-vocyoneq>Khối lớp</div></div></div></div></div>

  <div class="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8" data-astro-cid-vocyoneq><!-- Search and Filter -->${renderComponent($$result2, "LessonSearch", $$LessonSearch, { "data-astro-cid-vocyoneq": true })}${lessons.length > 0 ? renderTemplate`${renderComponent($$result2, "Fragment", Fragment, {}, { "default": ($$result3) => renderTemplate`<!-- Lessons Grid --><div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" data-astro-cid-vocyoneq>${lessons.map((lesson, lessonIndex) => {
		const colorScheme = [
			{
				gradient: "from-primary-500 to-primary-600",
				border: "border-primary-200",
				hover: "hover:border-primary-400",
				text: "text-primary-600"
			},
			{
				gradient: "from-secondary-500 to-secondary-600",
				border: "border-secondary-200",
				hover: "hover:border-secondary-400",
				text: "text-secondary-600"
			},
			{
				gradient: "from-accent-500 to-accent-600",
				border: "border-accent-200",
				hover: "hover:border-accent-400",
				text: "text-accent-600"
			}
		][lessonIndex % 3];
		return renderTemplate`<a${addAttribute(`${base}lessons/${subjectGrade.slug}/${lesson.id}`, "href")} class="block group" data-astro-cid-vocyoneq><div${addAttribute(`bg-white rounded-2xl shadow-soft hover:shadow-soft-lg transition-all duration-300 overflow-hidden h-full border-2 ${colorScheme.border} ${colorScheme.hover}`, "class")} data-astro-cid-vocyoneq><div${addAttribute(`h-32 bg-gradient-to-br ${colorScheme.gradient} relative overflow-hidden`, "class")} data-astro-cid-vocyoneq><div class="absolute inset-0 bg-black/5" data-astro-cid-vocyoneq></div><div class="absolute top-0 right-0 w-32 h-32 transform translate-x-8 -translate-y-8" data-astro-cid-vocyoneq><svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="w-full h-full opacity-20" data-astro-cid-vocyoneq><path fill="white" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.6,90,-16.3,88.5,-0.9C87,14.6,81.4,29.2,73.1,42.8C64.8,56.4,53.8,69,40.4,76.8C27,84.6,11.2,87.6,-4.8,85.9C-20.8,84.2,-37,77.8,-50.6,68.2C-64.2,58.6,-75.2,45.8,-81.4,30.8C-87.6,15.8,-89,-1.4,-85.2,-17.4C-81.4,-33.4,-72.4,-48.2,-60.2,-56.4C-48,-64.6,-32.6,-66.2,-18.2,-71C-3.8,-75.8,9.6,-83.8,24.7,-86.4C39.8,-89,56.6,-86.2,44.7,-76.4Z" transform="translate(100 100)" data-astro-cid-vocyoneq></path></svg></div><div class="relative z-10 p-6 flex items-center justify-between h-full" data-astro-cid-vocyoneq><div class="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg" data-astro-cid-vocyoneq><svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-vocyoneq><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" data-astro-cid-vocyoneq></path></svg></div></div></div><div class="p-6" data-astro-cid-vocyoneq><div class="flex items-center gap-2 mb-3" data-astro-cid-vocyoneq><span${addAttribute(`px-3 py-1 rounded-full text-xs font-semibold ${lesson.difficulty_level === "easy" ? "bg-success-100 text-success-700" : lesson.difficulty_level === "medium" ? "bg-warning-100 text-warning-700" : "bg-red-100 text-red-700"}`, "class")} data-astro-cid-vocyoneq>${lesson.difficulty_level === "easy" ? "🟢 Dễ" : lesson.difficulty_level === "medium" ? "🟡 Trung bình" : "🔴 Khó"}</span><span class="text-sm text-gray-500 flex items-center" data-astro-cid-vocyoneq><svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-vocyoneq><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" data-astro-cid-vocyoneq></path></svg>${lesson.duration_minutes} phút</span></div><div class="mb-3" data-astro-cid-vocyoneq><span${addAttribute(`inline-block px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide bg-gradient-to-r ${colorScheme.gradient} text-white`, "class")} data-astro-cid-vocyoneq>${lesson.chapter}</span></div><h3${addAttribute(`text-lg font-bold mb-2 text-gray-900 group-hover:${colorScheme.text} transition-colors line-clamp-2 min-h-[3.5rem]`, "class")} data-astro-cid-vocyoneq>${lesson.name}</h3><p class="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed" data-astro-cid-vocyoneq>${lesson.description}</p><div class="flex items-center justify-between" data-astro-cid-vocyoneq><div${addAttribute(`flex items-center ${colorScheme.text} font-semibold text-sm group-hover:translate-x-1 transition-transform`, "class")} data-astro-cid-vocyoneq><span data-astro-cid-vocyoneq>Xem bài học</span><svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-vocyoneq><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" data-astro-cid-vocyoneq></path></svg></div><div class="lesson-progress-indicator"${addAttribute(lesson.id, "data-lesson-id")} data-astro-cid-vocyoneq></div></div></div></div></a>`;
	})}</div>` })}` : renderTemplate`<div class="text-center py-16" data-astro-cid-vocyoneq><div class="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4" data-astro-cid-vocyoneq><svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-vocyoneq><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" data-astro-cid-vocyoneq></path></svg></div><h3 class="text-xl font-semibold text-gray-900 mb-2" data-astro-cid-vocyoneq>Không tìm thấy bài học</h3><p class="text-gray-600" data-astro-cid-vocyoneq>Hiện tại chưa có bài học nào cho ${subjectGrade.subject.name} ${subjectGrade.grade.name}.</p></div>`}</div>
` })}${renderScript($$result, "D:/Englishc3/src/pages/lessons/[subjectGrade]/index.astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/Englishc3/src/pages/lessons/[subjectGrade]/index.astro", void 0);
var $$file = "D:/Englishc3/src/pages/lessons/[subjectGrade]/index.astro";
var $$url = "/anh/lessons/[subjectGrade]";
//#endregion
//#region \0virtual:astro:page:src/pages/lessons/[subjectGrade]/index@_@astro
var page = () => _subjectGrade__exports;
//#endregion
export { page };
