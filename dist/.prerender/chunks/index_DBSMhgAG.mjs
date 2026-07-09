import { t as __exportAll } from "./chunk_D7D4PA-g.mjs";
import { _ as addAttribute, d as renderTemplate, h as maybeRenderHead, i as renderComponent, w as createComponent } from "./server_DMrjCjOk.mjs";
import { t as $$Layout } from "./Layout_BTScOgDb.mjs";
import { r as getLatestLessons } from "./lessons_CcApPw5m.mjs";
import "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/components/NewInfoSection.tsx
function NewInfoSection({ latestLessons }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "text-center mb-14",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "inline-flex items-center gap-2 px-4 py-1.5 bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 rounded-full text-sm font-semibold mb-4",
					children: "📰 Hệ thống học tập"
				}),
				/* @__PURE__ */ jsxs("h2", {
					className: "text-4xl md:text-5xl font-display font-black text-gray-900 dark:text-white mb-4",
					children: [
						"Nội dung",
						" ",
						/* @__PURE__ */ jsx("span", {
							style: {
								background: "linear-gradient(135deg, #7c3aed, #2563eb)",
								WebkitBackgroundClip: "text",
								WebkitTextFillColor: "transparent",
								backgroundClip: "text"
							},
							children: "mới nhất"
						})
					]
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto",
					children: "Học tập cùng các bài học mới nhất từ C3 Global Success."
				})
			]
		}), /* @__PURE__ */ jsx("div", {
			className: "max-w-3xl mx-auto",
			children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between mb-6",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ jsx("div", { className: "w-1 h-7 bg-gradient-to-b from-violet-500 to-purple-600 rounded-full" }), /* @__PURE__ */ jsx("h3", {
						className: "text-2xl font-bold text-gray-900 dark:text-white",
						children: "Bài học mới cập nhật"
					})]
				}), /* @__PURE__ */ jsxs("a", {
					href: "/lessons",
					className: "flex items-center gap-1 text-sm font-semibold text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors group",
					children: ["Xem tất cả bài học", /* @__PURE__ */ jsx("svg", {
						className: "w-4 h-4 group-hover:translate-x-0.5 transition-transform",
						fill: "none",
						stroke: "currentColor",
						viewBox: "0 0 24 24",
						children: /* @__PURE__ */ jsx("path", {
							strokeLinecap: "round",
							strokeLinejoin: "round",
							strokeWidth: 2,
							d: "M9 5l7 7-7 7"
						})
					})]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "space-y-4",
				children: latestLessons.map((lesson, idx) => /* @__PURE__ */ jsxs("a", {
					href: `/lessons/${lesson.id}`,
					className: "group flex gap-4 items-start p-4 bg-white dark:bg-gray-800 hover:bg-violet-50 dark:hover:bg-violet-900/20 rounded-2xl border border-gray-100 dark:border-gray-700 hover:border-violet-200 dark:hover:border-violet-700 shadow-sm hover:shadow-md transition-all duration-200",
					children: [lesson.thumbnail_url ? /* @__PURE__ */ jsx("img", {
						src: lesson.thumbnail_url,
						alt: lesson.name,
						className: "w-16 h-16 object-cover rounded-xl shadow-sm flex-shrink-0"
					}) : /* @__PURE__ */ jsxs("div", {
						className: "w-16 h-16 rounded-xl flex flex-col items-center justify-center flex-shrink-0 text-white font-black shadow-sm",
						style: { background: idx % 3 === 0 ? "linear-gradient(135deg,#7c3aed,#ec4899)" : idx % 3 === 1 ? "linear-gradient(135deg,#f59e0b,#ef4444)" : "linear-gradient(135deg,#10b981,#3b82f6)" },
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-xl",
							children: "📚"
						}), /* @__PURE__ */ jsx("span", {
							className: "text-[10px] uppercase opacity-90 tracking-wider",
							children: "HỌC"
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "flex-1 min-w-0",
						children: [/* @__PURE__ */ jsx("h4", {
							className: "font-bold text-gray-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors line-clamp-2 mb-1.5 text-sm leading-snug",
							children: lesson.name
						}), /* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap gap-1.5 mb-2",
							children: [/* @__PURE__ */ jsx("span", {
								className: "text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full font-medium",
								children: lesson.conf_subject
							}), /* @__PURE__ */ jsx("span", {
								className: `text-xs px-2 py-0.5 rounded-full font-medium ${lesson.difficulty_level === "easy" ? "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300" : lesson.difficulty_level === "medium" ? "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300" : "bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300"}`,
								children: lesson.difficulty_level === "easy" ? "🟢 Cơ bản" : lesson.difficulty_level === "medium" ? "🟡 Vận dụng" : "🔴 Nâng cao"
							})]
						})]
					})]
				}, lesson.id))
			})] })
		})]
	});
}
//#endregion
//#region src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
var $$Index = createComponent(($$result, $$props, $$slots) => {
	const latestLessons = getLatestLessons(5);
	const base = "/anh/";
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": "Học Tiếng Anh - Global Success | Nền tảng học tập thông minh",
		"data-astro-cid-lcdefpme": true
	}, { "default": ($$result2) => renderTemplate`
  
  ${maybeRenderHead($$result2)}<section class="relative min-h-screen flex items-center overflow-hidden" id="hero" data-astro-cid-lcdefpme><!-- Animated gradient background --><div class="absolute inset-0 hero-bg" data-astro-cid-lcdefpme></div><!-- Animated blobs --><div class="absolute inset-0 overflow-hidden pointer-events-none" data-astro-cid-lcdefpme><div class="blob blob-1" data-astro-cid-lcdefpme></div><div class="blob blob-2" data-astro-cid-lcdefpme></div><div class="blob blob-3" data-astro-cid-lcdefpme></div><!-- Floating letters decoration --><div class="floating-letter" style="top:15%;left:8%;animation-delay:0s" data-astro-cid-lcdefpme>A</div><div class="floating-letter" style="top:70%;left:5%;animation-delay:1.5s" data-astro-cid-lcdefpme>英</div><div class="floating-letter" style="top:25%;right:10%;animation-delay:0.8s" data-astro-cid-lcdefpme>B</div><div class="floating-letter" style="top:75%;right:8%;animation-delay:2.2s" data-astro-cid-lcdefpme>C</div><div class="floating-letter" style="top:50%;left:15%;animation-delay:3s;font-size:1.2rem" data-astro-cid-lcdefpme>📚</div><div class="floating-letter" style="top:20%;right:25%;animation-delay:1s;font-size:1.4rem" data-astro-cid-lcdefpme>🎯</div></div><!-- Grid pattern overlay --><div class="absolute inset-0 opacity-[0.03]" style="background-image: linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px); background-size: 50px 50px;" data-astro-cid-lcdefpme></div><div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center" data-astro-cid-lcdefpme><!-- Badge --><div class="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white/90 text-sm font-medium mb-8 animate-fade-in-up" data-astro-cid-lcdefpme><span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" data-astro-cid-lcdefpme></span>Chương trình Global Success — Chuẩn Bộ GD&ĐT</div><!-- Main title --><h1 class="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black text-white leading-[1.05] mb-6 animate-fade-in-up" style="animation-delay:0.1s" data-astro-cid-lcdefpme>Học Tiếng Anh<span class="block text-transparent bg-clip-text" style="background-image: linear-gradient(135deg, #fbbf24, #f472b6, #a78bfa);" data-astro-cid-lcdefpme>Hiệu Quả</span><span class="block text-4xl sm:text-5xl md:text-6xl font-bold mt-1 text-white/90" data-astro-cid-lcdefpme>Cùng Global Success</span></h1><p class="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style="animation-delay:0.2s" data-astro-cid-lcdefpme>Nền tảng học Tiếng Anh thông minh <strong class="text-white" data-astro-cid-lcdefpme>lớp 6–12</strong> theo chương trình Global Success. Bài học chất lượng · Luyện tập đa dạng · Hoàn toàn miễn phí.</p><!-- CTA buttons --><div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in-up" style="animation-delay:0.3s" data-astro-cid-lcdefpme><a${addAttribute(`${base}lessons/tieng-anh-12`, "href")} class="cta-primary" id="hero-cta-main" data-astro-cid-lcdefpme><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-lcdefpme><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" data-astro-cid-lcdefpme></path></svg>Bắt đầu học ngay<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-lcdefpme><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" data-astro-cid-lcdefpme></path></svg></a><a${addAttribute(`${base}huong-dan`, "href")} class="cta-secondary" id="hero-cta-guide" data-astro-cid-lcdefpme><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-lcdefpme><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" data-astro-cid-lcdefpme></path></svg>Xem hướng dẫn</a></div><!-- Stats bar --><div class="inline-flex flex-wrap justify-center gap-8 sm:gap-12 px-8 py-5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white animate-fade-in-up" style="animation-delay:0.4s" data-astro-cid-lcdefpme><div class="text-center" data-astro-cid-lcdefpme><p class="text-3xl font-black text-white drop-shadow" data-astro-cid-lcdefpme>7</p><p class="text-xs text-white/70 font-medium mt-0.5" data-astro-cid-lcdefpme>Khối lớp</p></div><div class="w-px bg-white/20 self-stretch" data-astro-cid-lcdefpme></div><div class="text-center" data-astro-cid-lcdefpme><p class="text-3xl font-black text-white drop-shadow" data-astro-cid-lcdefpme>100+</p><p class="text-xs text-white/70 font-medium mt-0.5" data-astro-cid-lcdefpme>Bài học</p></div><div class="w-px bg-white/20 self-stretch" data-astro-cid-lcdefpme></div><div class="text-center" data-astro-cid-lcdefpme><p class="text-3xl font-black text-white drop-shadow" data-astro-cid-lcdefpme>AI</p><p class="text-xs text-white/70 font-medium mt-0.5" data-astro-cid-lcdefpme>Hỗ trợ</p></div><div class="w-px bg-white/20 self-stretch" data-astro-cid-lcdefpme></div><div class="text-center" data-astro-cid-lcdefpme><p class="text-3xl font-black text-emerald-300 drop-shadow" data-astro-cid-lcdefpme>0đ</p><p class="text-xs text-white/70 font-medium mt-0.5" data-astro-cid-lcdefpme>Chi phí</p></div></div></div><!-- Scroll indicator --><a${addAttribute(`${base}#grades`, "href")} class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors animate-bounce" data-astro-cid-lcdefpme><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-lcdefpme><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" data-astro-cid-lcdefpme></path></svg></a></section>

  
  <section id="grades" class="py-20 relative overflow-hidden" data-astro-cid-lcdefpme><div class="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/50 to-transparent dark:via-blue-950/20" data-astro-cid-lcdefpme></div><div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-astro-cid-lcdefpme><!-- Section header --><div class="text-center mb-14" data-astro-cid-lcdefpme><div class="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full text-sm font-semibold mb-4" data-astro-cid-lcdefpme><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-lcdefpme><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" data-astro-cid-lcdefpme></path></svg>Chọn khối lớp của bạn</div><h2 class="text-4xl md:text-5xl font-display font-black text-gray-900 dark:text-white mb-4" data-astro-cid-lcdefpme>Học <span class="gradient-text" data-astro-cid-lcdefpme>Tiếng Anh</span> theo lớp</h2><p class="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto" data-astro-cid-lcdefpme>Chương trình Global Success chuẩn Bộ GD&ĐT — Nội dung đầy đủ, bài tập đa dạng cho từng khối lớp</p></div><!-- Grade cards grid --><div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4" data-astro-cid-lcdefpme>${[
		{
			grade: 12,
			href: `${base}lessons/tieng-anh-12`,
			color: "from-violet-500 to-purple-600",
			glow: "shadow-purple-200 dark:shadow-purple-900/50",
			icon: "🎓",
			label: "THPT",
			border: "hover:border-violet-300 dark:hover:border-violet-700"
		},
		{
			grade: 11,
			href: `${base}lessons/tieng-anh-11`,
			color: "from-blue-500 to-indigo-600",
			glow: "shadow-blue-200 dark:shadow-blue-900/50",
			icon: "📖",
			label: "THPT",
			border: "hover:border-blue-300 dark:hover:border-blue-700"
		},
		{
			grade: 10,
			href: `${base}lessons/tieng-anh-10`,
			color: "from-cyan-500 to-blue-600",
			glow: "shadow-cyan-200 dark:shadow-cyan-900/50",
			icon: "🚀",
			label: "THPT",
			border: "hover:border-cyan-300 dark:hover:border-cyan-700"
		},
		{
			grade: 9,
			href: `${base}lessons/tieng-anh-9`,
			color: "from-emerald-500 to-teal-600",
			glow: "shadow-emerald-200 dark:shadow-emerald-900/50",
			icon: "🌟",
			label: "THCS",
			border: "hover:border-emerald-300 dark:hover:border-emerald-700"
		},
		{
			grade: 8,
			href: `${base}lessons/tieng-anh-8`,
			color: "from-amber-500 to-orange-600",
			glow: "shadow-amber-200 dark:shadow-amber-900/50",
			icon: "💡",
			label: "THCS",
			border: "hover:border-amber-300 dark:hover:border-amber-700"
		},
		{
			grade: 7,
			href: `${base}lessons/tieng-anh-7`,
			color: "from-rose-500 to-pink-600",
			glow: "shadow-rose-200 dark:shadow-rose-900/50",
			icon: "🎯",
			label: "THCS",
			border: "hover:border-rose-300 dark:hover:border-rose-700"
		},
		{
			grade: 6,
			href: `${base}lessons/tieng-anh-6`,
			color: "from-orange-400 to-red-500",
			glow: "shadow-orange-200 dark:shadow-orange-900/50",
			icon: "🌱",
			label: "THCS",
			border: "hover:border-orange-300 dark:hover:border-orange-700"
		}
	].map(({ grade, href, color, glow, icon, label, border }) => renderTemplate`<a${addAttribute(href, "href")}${addAttribute(`grade-card group ${border}`, "class")}${addAttribute(`grade-card-${grade}`, "id")} data-astro-cid-lcdefpme><div${addAttribute(`grade-icon-wrap bg-gradient-to-br ${color} shadow-lg ${glow}`, "class")} data-astro-cid-lcdefpme><span class="text-2xl font-black text-white leading-none" data-astro-cid-lcdefpme>${grade}</span></div><span class="text-xl" aria-hidden="true" data-astro-cid-lcdefpme>${icon}</span><p class="font-bold text-gray-800 dark:text-white text-sm" data-astro-cid-lcdefpme>Lớp ${grade}</p><span class="level-badge" data-astro-cid-lcdefpme>${label}</span></a>`)}</div></div></section>

  
  <section class="py-20 bg-white dark:bg-gray-900" id="features" data-astro-cid-lcdefpme><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-astro-cid-lcdefpme><div class="text-center mb-14" data-astro-cid-lcdefpme><div class="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-semibold mb-4" data-astro-cid-lcdefpme>✨ Tính năng nổi bật</div><h2 class="text-4xl md:text-5xl font-display font-black text-gray-900 dark:text-white mb-4" data-astro-cid-lcdefpme>Tại sao chọn <span class="gradient-text" data-astro-cid-lcdefpme>Global Success?</span></h2><p class="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto" data-astro-cid-lcdefpme>Được thiết kế đặc biệt giúp học sinh Việt Nam học tiếng Anh hiệu quả và thú vị hơn</p></div><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-astro-cid-lcdefpme><!-- Feature 1 --><div class="feature-card group" data-astro-cid-lcdefpme><div class="feature-icon-wrap bg-gradient-to-br from-blue-500 to-indigo-600" data-astro-cid-lcdefpme><svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-lcdefpme><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" data-astro-cid-lcdefpme></path></svg></div><h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2" data-astro-cid-lcdefpme>Nội dung chuẩn SGK</h3><p class="text-gray-500 dark:text-gray-400 text-sm leading-relaxed" data-astro-cid-lcdefpme>Bài giảng bám sát chương trình sách giáo khoa Global Success theo chuẩn Bộ GD&ĐT từ lớp 6 đến lớp 12.</p><div class="feature-arrow" data-astro-cid-lcdefpme>→</div></div><!-- Feature 2 --><div class="feature-card group" data-astro-cid-lcdefpme><div class="feature-icon-wrap bg-gradient-to-br from-violet-500 to-purple-600" data-astro-cid-lcdefpme><svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-lcdefpme><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" data-astro-cid-lcdefpme></path></svg></div><h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2" data-astro-cid-lcdefpme>Bài tập trắc nghiệm</h3><p class="text-gray-500 dark:text-gray-400 text-sm leading-relaxed" data-astro-cid-lcdefpme>Hệ thống câu hỏi phong phú theo dạng thi thực tế, có giải thích chi tiết giúp các em tự kiểm tra và củng cố kiến thức.</p><div class="feature-arrow" data-astro-cid-lcdefpme>→</div></div><!-- Feature 3 --><div class="feature-card group" data-astro-cid-lcdefpme><div class="feature-icon-wrap bg-gradient-to-br from-emerald-500 to-teal-600" data-astro-cid-lcdefpme><svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-lcdefpme><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" data-astro-cid-lcdefpme></path></svg></div><h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2" data-astro-cid-lcdefpme>Trợ lý AI thông minh</h3><p class="text-gray-500 dark:text-gray-400 text-sm leading-relaxed" data-astro-cid-lcdefpme>AI hỗ trợ giải đáp thắc mắc 24/7. Từ ngữ pháp, từ vựng đến phát âm — mọi câu hỏi đều có lời giải thích tức thì.</p><div class="feature-arrow" data-astro-cid-lcdefpme>→</div></div><!-- Feature 4 --><div class="feature-card group" data-astro-cid-lcdefpme><div class="feature-icon-wrap bg-gradient-to-br from-amber-500 to-orange-600" data-astro-cid-lcdefpme><svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-lcdefpme><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" data-astro-cid-lcdefpme></path></svg></div><h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2" data-astro-cid-lcdefpme>Học mọi lúc, mọi nơi</h3><p class="text-gray-500 dark:text-gray-400 text-sm leading-relaxed" data-astro-cid-lcdefpme>Tương thích hoàn hảo trên điện thoại, máy tính bảng và máy tính. Học offline khi cần thiết.</p><div class="feature-arrow" data-astro-cid-lcdefpme>→</div></div><!-- Feature 5 --><div class="feature-card group" data-astro-cid-lcdefpme><div class="feature-icon-wrap bg-gradient-to-br from-rose-500 to-pink-600" data-astro-cid-lcdefpme><svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-lcdefpme><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" data-astro-cid-lcdefpme></path></svg></div><h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2" data-astro-cid-lcdefpme>Thi đua & Bảng xếp hạng</h3><p class="text-gray-500 dark:text-gray-400 text-sm leading-relaxed" data-astro-cid-lcdefpme>Hệ thống thi đua thú vị với bảng xếp hạng, giúp học sinh có động lực học tập mỗi ngày.</p><div class="feature-arrow" data-astro-cid-lcdefpme>→</div></div><!-- Feature 6 --><div class="feature-card group" data-astro-cid-lcdefpme><div class="feature-icon-wrap bg-gradient-to-br from-cyan-500 to-blue-600" data-astro-cid-lcdefpme><svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-lcdefpme><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" data-astro-cid-lcdefpme></path></svg></div><h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2" data-astro-cid-lcdefpme>Hoàn toàn miễn phí</h3><p class="text-gray-500 dark:text-gray-400 text-sm leading-relaxed" data-astro-cid-lcdefpme>Tất cả nội dung, bài học và tính năng hoàn toàn <strong data-astro-cid-lcdefpme>miễn phí</strong>. Không cần đăng ký tài khoản trả phí.</p><div class="feature-arrow" data-astro-cid-lcdefpme>→</div></div></div></div></section>

  
  <section class="py-20 relative overflow-hidden" id="trending" data-astro-cid-lcdefpme><div class="absolute inset-0 bg-gradient-to-br from-indigo-950 via-blue-950 to-violet-950" data-astro-cid-lcdefpme></div><div class="absolute inset-0 opacity-20" data-astro-cid-lcdefpme><div class="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500 rounded-full blur-[120px]" data-astro-cid-lcdefpme></div><div class="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-600 rounded-full blur-[100px]" data-astro-cid-lcdefpme></div></div><div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-astro-cid-lcdefpme><div class="text-center mb-14" data-astro-cid-lcdefpme><div class="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-sm text-white/90 rounded-full text-sm font-semibold mb-4 border border-white/20" data-astro-cid-lcdefpme>🔥 Đang thịnh hành</div><h2 class="text-4xl md:text-5xl font-display font-black text-white mb-4" data-astro-cid-lcdefpme>Xu hướng <span class="text-transparent bg-clip-text" style="background-image: linear-gradient(135deg, #60a5fa, #a78bfa, #f472b6)" data-astro-cid-lcdefpme>học ngoại ngữ</span> 2025</h2><p class="text-lg text-white/60 max-w-2xl mx-auto" data-astro-cid-lcdefpme>Khám phá những phương pháp và xu hướng học tiếng Anh được yêu thích nhất hiện nay</p></div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-astro-cid-lcdefpme><!-- Trend 1: Grammar --><div class="trend-card group" id="trend-grammar" data-astro-cid-lcdefpme><div class="trend-tag bg-blue-500/20 text-blue-300 border-blue-500/30" data-astro-cid-lcdefpme>#1 Xu hướng</div><div class="trend-icon" data-astro-cid-lcdefpme>🧠</div><h3 class="trend-title" data-astro-cid-lcdefpme>Ngữ pháp thực chiến</h3><p class="trend-desc" data-astro-cid-lcdefpme>Học ngữ pháp qua tình huống giao tiếp thực tế thay vì học thuộc lòng công thức. Phương pháp được 95% giáo viên tiếng Anh khuyến khích.</p><div class="trend-bar" data-astro-cid-lcdefpme><div class="trend-bar-fill" style="width:92%" data-astro-cid-lcdefpme></div></div><div class="flex justify-between text-xs text-white/50 mt-1 mb-4" data-astro-cid-lcdefpme><span data-astro-cid-lcdefpme>Mức độ phổ biến</span><span data-astro-cid-lcdefpme>92%</span></div><a${addAttribute(`${base}lessons/tieng-anh-12`, "href")} class="trend-link" data-astro-cid-lcdefpme>Khám phá bài học →</a></div><!-- Trend 2: Vocabulary --><div class="trend-card group" id="trend-vocab" data-astro-cid-lcdefpme><div class="trend-tag bg-violet-500/20 text-violet-300 border-violet-500/30" data-astro-cid-lcdefpme>#2 Hot nhất</div><div class="trend-icon" data-astro-cid-lcdefpme>📝</div><h3 class="trend-title" data-astro-cid-lcdefpme>Học từ vựng theo chủ đề</h3><p class="trend-desc" data-astro-cid-lcdefpme>Ghi nhớ từ vựng hiệu quả hơn thông qua các chủ đề quen thuộc trong sách giáo khoa. Kết hợp hình ảnh, âm thanh và ngữ cảnh sử dụng.</p><div class="trend-bar" data-astro-cid-lcdefpme><div class="trend-bar-fill bg-gradient-to-r from-violet-500 to-purple-500" style="width:88%" data-astro-cid-lcdefpme></div></div><div class="flex justify-between text-xs text-white/50 mt-1 mb-4" data-astro-cid-lcdefpme><span data-astro-cid-lcdefpme>Mức độ phổ biến</span><span data-astro-cid-lcdefpme>88%</span></div><a${addAttribute(`${base}lessons/tieng-anh-11`, "href")} class="trend-link" data-astro-cid-lcdefpme>Khám phá bài học →</a></div><!-- Trend 3: Reading --><div class="trend-card group" id="trend-reading" data-astro-cid-lcdefpme><div class="trend-tag bg-emerald-500/20 text-emerald-300 border-emerald-500/30" data-astro-cid-lcdefpme>#3 Phổ biến</div><div class="trend-icon" data-astro-cid-lcdefpme>📖</div><h3 class="trend-title" data-astro-cid-lcdefpme>Kỹ năng đọc hiểu</h3><p class="trend-desc" data-astro-cid-lcdefpme>Luyện tập đọc hiểu với các dạng bài tập đa dạng: skimming, scanning, inference. Chuẩn bị cho thi tốt nghiệp và IELTS.</p><div class="trend-bar" data-astro-cid-lcdefpme><div class="trend-bar-fill bg-gradient-to-r from-emerald-500 to-teal-500" style="width:85%" data-astro-cid-lcdefpme></div></div><div class="flex justify-between text-xs text-white/50 mt-1 mb-4" data-astro-cid-lcdefpme><span data-astro-cid-lcdefpme>Mức độ phổ biến</span><span data-astro-cid-lcdefpme>85%</span></div><a${addAttribute(`${base}lessons/tieng-anh-10`, "href")} class="trend-link" data-astro-cid-lcdefpme>Khám phá bài học →</a></div><!-- Trend 4: Speaking --><div class="trend-card group" id="trend-speaking" data-astro-cid-lcdefpme><div class="trend-tag bg-amber-500/20 text-amber-300 border-amber-500/30" data-astro-cid-lcdefpme>🎙️ Mới</div><div class="trend-icon" data-astro-cid-lcdefpme>💬</div><h3 class="trend-title" data-astro-cid-lcdefpme>Hội thoại & Giao tiếp</h3><p class="trend-desc" data-astro-cid-lcdefpme>Luyện các mẫu câu giao tiếp tiếng Anh tự nhiên từ sách giáo khoa. Từ chào hỏi đến thảo luận chủ đề phức tạp.</p><div class="trend-bar" data-astro-cid-lcdefpme><div class="trend-bar-fill bg-gradient-to-r from-amber-500 to-orange-500" style="width:79%" data-astro-cid-lcdefpme></div></div><div class="flex justify-between text-xs text-white/50 mt-1 mb-4" data-astro-cid-lcdefpme><span data-astro-cid-lcdefpme>Mức độ phổ biến</span><span data-astro-cid-lcdefpme>79%</span></div><a${addAttribute(`${base}lessons/tieng-anh-9`, "href")} class="trend-link" data-astro-cid-lcdefpme>Khám phá bài học →</a></div><!-- Trend 5: Writing --><div class="trend-card group" id="trend-writing" data-astro-cid-lcdefpme><div class="trend-tag bg-rose-500/20 text-rose-300 border-rose-500/30" data-astro-cid-lcdefpme>✍️ Trending</div><div class="trend-icon" data-astro-cid-lcdefpme>✏️</div><h3 class="trend-title" data-astro-cid-lcdefpme>Kỹ năng viết luận</h3><p class="trend-desc" data-astro-cid-lcdefpme>Hướng dẫn viết các dạng bài luận tiếng Anh: mô tả, lập luận, thuyết phục. Bám sát đề thi từ lớp 6 đến lớp 12.</p><div class="trend-bar" data-astro-cid-lcdefpme><div class="trend-bar-fill bg-gradient-to-r from-rose-500 to-pink-500" style="width:74%" data-astro-cid-lcdefpme></div></div><div class="flex justify-between text-xs text-white/50 mt-1 mb-4" data-astro-cid-lcdefpme><span data-astro-cid-lcdefpme>Mức độ phổ biến</span><span data-astro-cid-lcdefpme>74%</span></div><a${addAttribute(`${base}lessons/tieng-anh-8`, "href")} class="trend-link" data-astro-cid-lcdefpme>Khám phá bài học →</a></div><!-- Trend 6: AI Learning --><div class="trend-card group border-2 border-white/20" id="trend-ai" data-astro-cid-lcdefpme><div class="trend-tag bg-cyan-500/20 text-cyan-300 border-cyan-500/30" data-astro-cid-lcdefpme>🤖 AI mới nhất</div><div class="trend-icon" data-astro-cid-lcdefpme>⚡</div><h3 class="trend-title" data-astro-cid-lcdefpme>Học cùng AI</h3><p class="trend-desc" data-astro-cid-lcdefpme>Xu hướng học tiếng Anh kết hợp AI đang bùng nổ! Nhận phản hồi ngay lập tức, được giải thích cá nhân hóa theo trình độ của từng học sinh.</p><div class="trend-bar" data-astro-cid-lcdefpme><div class="trend-bar-fill bg-gradient-to-r from-cyan-500 to-blue-500" style="width:97%" data-astro-cid-lcdefpme></div></div><div class="flex justify-between text-xs text-white/50 mt-1 mb-4" data-astro-cid-lcdefpme><span data-astro-cid-lcdefpme>Tăng trưởng 2025</span><span data-astro-cid-lcdefpme>🔥 97%</span></div><a${addAttribute(`${base}huong-dan`, "href")} class="trend-link text-cyan-400 hover:text-cyan-300" data-astro-cid-lcdefpme>Tìm hiểu thêm →</a></div></div></div></section>

  
  <section class="py-20 bg-white dark:bg-gray-900" id="learning-path" data-astro-cid-lcdefpme><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-astro-cid-lcdefpme><div class="text-center mb-14" data-astro-cid-lcdefpme><div class="inline-flex items-center gap-2 px-4 py-1.5 bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 rounded-full text-sm font-semibold mb-4" data-astro-cid-lcdefpme>🗺️ Lộ trình học tập</div><h2 class="text-4xl md:text-5xl font-display font-black text-gray-900 dark:text-white mb-4" data-astro-cid-lcdefpme>Hành trình học <span class="gradient-text" data-astro-cid-lcdefpme>Tiếng Anh</span></h2><p class="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto" data-astro-cid-lcdefpme>Từ những bước đầu tiên đến thành thạo tiếng Anh trong 7 năm học</p></div><div class="relative" data-astro-cid-lcdefpme><!-- Timeline line desktop --><div class="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-200 via-indigo-300 to-violet-200 dark:from-blue-800 dark:via-indigo-700 dark:to-violet-800 -translate-y-1/2 z-0" data-astro-cid-lcdefpme></div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10" data-astro-cid-lcdefpme><!-- Step 1 --><div class="path-step" data-astro-cid-lcdefpme><div class="path-step-number bg-gradient-to-br from-blue-400 to-cyan-500" data-astro-cid-lcdefpme>1</div><h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2" data-astro-cid-lcdefpme>Khởi đầu (Lớp 6-7)</h3><p class="text-sm text-gray-500 dark:text-gray-400" data-astro-cid-lcdefpme>Xây dựng nền tảng từ vựng, ngữ pháp cơ bản. Làm quen với 4 kỹ năng: Nghe - Nói - Đọc - Viết.</p><div class="flex flex-wrap gap-1 mt-3" data-astro-cid-lcdefpme><span class="skill-tag" data-astro-cid-lcdefpme>Từ vựng</span><span class="skill-tag" data-astro-cid-lcdefpme>Ngữ âm</span><span class="skill-tag" data-astro-cid-lcdefpme>Giao tiếp</span></div></div><!-- Step 2 --><div class="path-step" data-astro-cid-lcdefpme><div class="path-step-number bg-gradient-to-br from-indigo-500 to-blue-600" data-astro-cid-lcdefpme>2</div><h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2" data-astro-cid-lcdefpme>Phát triển (Lớp 8-9)</h3><p class="text-sm text-gray-500 dark:text-gray-400" data-astro-cid-lcdefpme>Mở rộng vốn từ, nắm vững ngữ pháp nâng cao. Luyện viết đoạn văn và kỹ năng đọc hiểu.</p><div class="flex flex-wrap gap-1 mt-3" data-astro-cid-lcdefpme><span class="skill-tag" data-astro-cid-lcdefpme>Ngữ pháp</span><span class="skill-tag" data-astro-cid-lcdefpme>Đọc hiểu</span><span class="skill-tag" data-astro-cid-lcdefpme>Viết luận</span></div></div><!-- Step 3 --><div class="path-step" data-astro-cid-lcdefpme><div class="path-step-number bg-gradient-to-br from-violet-500 to-indigo-600" data-astro-cid-lcdefpme>3</div><h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2" data-astro-cid-lcdefpme>Nâng cao (Lớp 10-11)</h3><p class="text-sm text-gray-500 dark:text-gray-400" data-astro-cid-lcdefpme>Phát triển toàn diện, bắt đầu chuẩn bị IELTS/TOEFL. Tiếng Anh học thuật và chuyên ngành.</p><div class="flex flex-wrap gap-1 mt-3" data-astro-cid-lcdefpme><span class="skill-tag" data-astro-cid-lcdefpme>Academic</span><span class="skill-tag" data-astro-cid-lcdefpme>IELTS</span><span class="skill-tag" data-astro-cid-lcdefpme>Thuyết trình</span></div></div><!-- Step 4 --><div class="path-step" data-astro-cid-lcdefpme><div class="path-step-number bg-gradient-to-br from-purple-600 to-violet-700" data-astro-cid-lcdefpme>4</div><h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2" data-astro-cid-lcdefpme>Thành thạo (Lớp 12)</h3><p class="text-sm text-gray-500 dark:text-gray-400" data-astro-cid-lcdefpme>Ôn luyện thi tốt nghiệp, đại học. Tự tin giao tiếp tiếng Anh và sẵn sàng cho tương lai.</p><div class="flex flex-wrap gap-1 mt-3" data-astro-cid-lcdefpme><span class="skill-tag bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300" data-astro-cid-lcdefpme>Thi TN</span><span class="skill-tag bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300" data-astro-cid-lcdefpme>Đại học</span><span class="skill-tag bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300" data-astro-cid-lcdefpme>Quốc tế</span></div></div></div></div><div class="text-center mt-12" data-astro-cid-lcdefpme><a${addAttribute(`${base}lessons/tieng-anh-12`, "href")} class="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-bold text-lg rounded-2xl shadow-xl shadow-indigo-200 dark:shadow-indigo-900/50 transition-all duration-200 hover:scale-105 hover:shadow-2xl" id="start-journey-btn" data-astro-cid-lcdefpme>Bắt đầu hành trình<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-lcdefpme><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" data-astro-cid-lcdefpme></path></svg></a></div></div></section>

  
  <section class="py-20 bg-gray-50 dark:bg-gray-950" id="news-section" data-astro-cid-lcdefpme>${renderComponent($$result2, "NewInfoSection", NewInfoSection, {
		"latestLessons": latestLessons,
		"client:load": true,
		"data-astro-cid-lcdefpme": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/NewInfoSection.tsx",
		"client:component-export": "default"
	})}</section>

  
  <section class="py-20 relative overflow-hidden" id="cta-section" data-astro-cid-lcdefpme><div class="absolute inset-0 hero-bg opacity-90" data-astro-cid-lcdefpme></div><div class="absolute inset-0" data-astro-cid-lcdefpme><div class="blob blob-1 !w-[600px] !h-[600px] opacity-30" data-astro-cid-lcdefpme></div><div class="blob blob-3 !w-[500px] !h-[500px] opacity-20" data-astro-cid-lcdefpme></div></div><div class="relative max-w-4xl mx-auto px-4 text-center" data-astro-cid-lcdefpme><div class="text-6xl mb-6" data-astro-cid-lcdefpme>🚀</div><h2 class="text-4xl md:text-5xl font-display font-black text-white mb-6" data-astro-cid-lcdefpme>Sẵn sàng chinh phục<br data-astro-cid-lcdefpme>Tiếng Anh cùng nhau?</h2><p class="text-xl text-white/80 mb-10 max-w-2xl mx-auto" data-astro-cid-lcdefpme>Tham gia cùng hàng nghìn học sinh đang học Tiếng Anh hiệu quả với nền tảng Global Success. Hoàn toàn miễn phí, bắt đầu ngay hôm nay!</p><div class="flex flex-col sm:flex-row gap-4 justify-center" data-astro-cid-lcdefpme><a${addAttribute(`${base}lessons/tieng-anh-12`, "href")} class="cta-primary text-lg px-10 py-5" id="cta-bottom-main" data-astro-cid-lcdefpme><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-lcdefpme><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" data-astro-cid-lcdefpme></path></svg>Vào học ngay — Miễn phí</a><a${addAttribute(`${base}gioi-thieu`, "href")} class="cta-secondary text-lg px-10 py-5" id="cta-bottom-about" data-astro-cid-lcdefpme>Tìm hiểu thêm</a></div></div></section>
` })}`;
}, "D:/Englishc3/src/pages/index.astro", void 0);
var $$file = "D:/Englishc3/src/pages/index.astro";
var $$url = "/anh";
//#endregion
//#region \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
//#endregion
export { page };
