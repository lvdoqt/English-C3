import type { APIContext } from 'astro';
import { getAllLessons } from '@/lib/lessons';
import { getGrades, getSubjects } from '@/lib/lessons';

const BASE = import.meta.env.BASE_URL;

function escapeXml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function lessonUrl(site: URL, id: string, subjectSlug: string, grade: number): string {
  return new URL(`${BASE}lessons/${subjectSlug}-${grade}/${id}`, site).href;
}

export function GET({ site }: APIContext) {
  if (!site) throw new Error('RSS requires Astro site configuration.');
  const SITE = site.origin;
  const lessons = getAllLessons();
  const grades = getGrades();
  const subjects = getSubjects();

  const gradeName = (id: number) => {
    const g = grades.find(g => Number(g.id) === id || g.id === String(id));
    return g ? g.name : `Lớp ${id}`;
  };
  const subjectName = (slug: string) => {
    const s = subjects.find(s => s.slug === slug);
    return s ? s.name : slug;
  };

  const items = lessons
    .filter(l => l.is_published)
    .sort((a, b) => {
      const da = a.lastModified ? new Date(a.lastModified).getTime() : 0;
      const db = b.lastModified ? new Date(b.lastModified).getTime() : 0;
      return db - da;
    })
    .slice(0, 50)
    .map(l => {
      const url = lessonUrl(site, l.id, l.subject_slug || 'tieng-anh', l.conf_grade || 12);
      const title = `${subjectName(l.subject_slug || 'tieng-anh')} ${gradeName(l.conf_grade || 12)} - ${l.name}`;
      const desc = l.description || l.name;
      const date = l.lastModified ? new Date(l.lastModified) : null;
      const pubDate = date && Number.isFinite(date.getTime()) ? `<pubDate>${date.toUTCString()}</pubDate>` : '';
      return `<item>
    <title>${escapeXml(title)}</title>
    <link>${escapeXml(url)}</link>
    <guid isPermaLink="true">${escapeXml(url)}</guid>
    <description>${escapeXml(desc)}</description>
    ${pubDate}
  </item>`;
    })
    .join('\n  ');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Học Tiếng Anh - Global Success</title>
    <link>${SITE}${BASE}</link>
    <description>Nền tảng học tập thông minh từ lớp 1 đến lớp 12</description>
    <language>vi</language>
    <atom:link href="${SITE}${BASE}rss.xml" rel="self" type="application/rss+xml" />
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    ${items}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
