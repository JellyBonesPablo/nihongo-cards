// Fetches the latest headlines/videos from Japanese-learning-friendly feeds into data/feed.json.
// Only titles, links, dates and thumbnails are stored; content stays on the original sites.
// Usage: node scripts/update-feed.mjs   (Node 18+)
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const PER_SOURCE = 15;
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'data', 'feed.json');

const SOURCES = [
  // fresh: false = an archive that no longer updates; shown in the app's reading library instead of "Latest".
  { id: 'matcha', name: 'MATCHA やさしい日本語', kind: 'read', level: 'Beginner–Intermediate', fresh: false,
    about: 'Travel & culture articles in easy Japanese with furigana',
    url: 'https://matcha-jp.com/easy/feed' },
  { id: 'nhk', name: 'NHK ニュース', kind: 'read', level: 'Advanced', fresh: true,
    about: 'Real news headlines — try reading the headline, then the article',
    url: 'https://www.nhk.or.jp/rss/news/cat0.xml' },
  { id: 'sjn', name: 'Speak Japanese Naturally', kind: 'watch', level: 'Beginner–Intermediate', fresh: true,
    about: 'Natural Japanese with Japanese subtitles',
    url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCSbH_BPR_AoARW6RDYLlLog' },
  { id: 'teppei', name: 'Japanese with Teppei', kind: 'watch', level: 'Intermediate', fresh: true,
    about: 'Relaxed all-Japanese conversations (podcast)',
    url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCH88l3_ltyJm67gAFzDFNRw' },
  { id: 'yuyu', name: 'YUYUの日本語Podcast', kind: 'watch', level: 'Intermediate', fresh: true,
    about: 'Podcast about life, culture and learning, in Japanese',
    url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UC8dWfySP_cKDMFj6aFfQbFA' },
];

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) => {
  if (e[0] === '#') return String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
  return ENTITIES[e.toLowerCase()] ?? m;
});
const stripTags = (s) => s.replace(/<[^>]*>/g, '');
function clean(s = '') {
  const decoded = decode(stripTags(s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')));
  return stripTags(decoded.replace(/<rt>[\s\S]*?<\/rt>/gi, '')).replace(/\s+/g, ' ').trim();
}
// Titles that carry furigana as <ruby>base<rt>reading</rt></ruby> become segments: ["text"] or ["base", "reading"].
function rubySegments(raw = '') {
  const s = decode(stripTags(raw.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1'))).replace(/\s+/g, ' ');
  if (!/<ruby>/i.test(s)) return undefined;
  const segs = [];
  let last = 0;
  for (const m of s.matchAll(/<ruby>([\s\S]*?)<rt>([\s\S]*?)<\/rt>\s*<\/ruby>/gi)) {
    const before = stripTags(s.slice(last, m.index));
    if (before) segs.push([before]);
    segs.push([stripTags(m[1]).trim(), stripTags(m[2]).trim()]);
    last = m.index + m[0].length;
  }
  const rest = stripTags(s.slice(last));
  if (rest) segs.push([rest]);
  return segs;
}
const tag = (xml, name) => { const m = xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i')); return m ? m[1] : ''; };
const attr = (xml, name, a) => { const m = xml.match(new RegExp(`<${name}\\s[^>]*${a}="([^"]+)"`, 'i')); return m ? m[1] : ''; };
const safeUrl = (u) => { try { const x = new URL(clean(u)); return /^https?:$/.test(x.protocol) ? x.href.replace(/^http:/, 'https:') : ''; } catch { return ''; } };
const isoDate = (d) => { const t = Date.parse(clean(d)); return Number.isNaN(t) ? null : new Date(t).toISOString(); };

function parse(src, xml) {
  const items = [];
  if (src.kind === 'watch') {
    for (const [, e] of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
      const videoId = clean(tag(e, 'yt:videoId'));
      if (!/^[\w-]{11}$/.test(videoId)) continue;
      items.push({
        title: clean(tag(e, 'title')),
        url: `https://www.youtube.com/watch?v=${videoId}`,
        date: isoDate(tag(e, 'published')),
        thumb: `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
        videoId,
      });
    }
  } else {
    for (const [, it] of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
      const url = safeUrl(tag(it, 'link'));
      if (!url) continue;
      const thumb = safeUrl(attr(it, 'media:content', 'url') || attr(it, 'media:thumbnail', 'url') || attr(it, 'enclosure', 'url'));
      const rawTitle = tag(it, 'title');
      items.push({ title: clean(rawTitle), ruby: rubySegments(rawTitle), url, date: isoDate(tag(it, 'pubDate')), thumb: thumb || undefined });
    }
  }
  return items.filter((x) => x.title).slice(0, PER_SOURCE).map((x) => ({ src: src.id, ...x }));
}

const results = await Promise.allSettled(SOURCES.map(async (src) => {
  const res = await fetch(src.url, { headers: { 'User-Agent': 'NihongoCards-FeedUpdater/1.0' } });
  if (!res.ok) throw new Error(`${src.id}: HTTP ${res.status}`);
  return parse(src, await res.text());
}));

const items = [];
results.forEach((r, i) => {
  if (r.status === 'fulfilled') { items.push(...r.value); console.log(`✓ ${SOURCES[i].id}: ${r.value.length}`); }
  else console.warn(`✗ ${SOURCES[i].id}: ${r.reason.message}`);
});
if (!items.length) { console.error('No items fetched; keeping the existing feed.json.'); process.exit(1); }

items.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
const sources = SOURCES.map(({ url, ...s }) => s);
await writeFile(OUT, JSON.stringify({ updated: new Date().toISOString(), sources, items }, null, 1) + '\n');
console.log(`Wrote ${items.length} items to ${OUT}`);
