import { t as __exportAll } from "./chunk_D7D4PA-g.mjs";
import { n as getAllLessons } from "./lessons_CcApPw5m.mjs";
import rss from "@astrojs/rss";
//#region src/pages/rss.xml.js
var rss_xml_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
async function GET(context) {
	const items = [...getAllLessons().map((lesson) => ({
		title: lesson.name,
		description: lesson.description,
		link: `/lessons/${lesson.id}`,
		pubDate: /* @__PURE__ */ new Date(),
		categories: [lesson.chapter, lesson.difficulty_level],
		customData: `
        <difficulty>${lesson.difficulty_level}</difficulty>
        <duration>${lesson.duration_minutes} phút</duration>
      `
	}))];
	items.sort((a, b) => b.pubDate - a.pubDate);
	return rss({
		title: "Học Tâp AI - Học tập thông minh",
		description: "Hệ thống học tập trực tuyến với hàng trăm bài học chất lượng cao về Toán học từ lớp 10 đến 12",
		site: context.site,
		items,
		customData: `
      <language>vi-VN</language>
      <lastBuildDate>${(/* @__PURE__ */ new Date()).toUTCString()}</lastBuildDate>
      <generator>Astro RSS Feed</generator>
      <webMaster>admin@hoc.io.vn (Học Tập AI)</webMaster>
      <copyright>Copyright ${(/* @__PURE__ */ new Date()).getFullYear()} Học Tập AI. All rights reserved.</copyright>
      <image>
        <url>https://hoc.io.vn/logo.png</url>
        <title>Học Tập AI</title>
        <link>https://hoc.io.vn</link>
      </image>
    `,
		stylesheet: "/rss-styles.xsl"
	});
}
//#endregion
//#region \0virtual:astro:page:src/pages/rss.xml@_@js
var page = () => rss_xml_exports;
//#endregion
export { page };
