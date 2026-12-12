// Builds feed.xml from modules.json. Usage: node scripts/build-feed.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const base = "https://sudip8981.github.io/learn-intune-visually/";
const modules = JSON.parse(readFileSync(join(root, "modules.json"), "utf8"));

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Formats an ISO 8601 date with offset as RFC 822, keeping the written offset.
function rfc822(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})([+-])(\d{2}):(\d{2})$/.exec(iso);
  if (!m) throw new Error(`Date must be ISO 8601 with offset, e.g. 2026-12-10T13:44:08+05:30: ${iso}`);
  const [, y, mo, d, h, mi, s, sign, oh, om] = m;
  const dow = days[new Date(Date.UTC(+y, +mo - 1, +d)).getUTCDay()];
  return `${dow}, ${d} ${months[+mo - 1]} ${y} ${h}:${mi}:${s} ${sign}${oh}${om}`;
}

for (const mod of modules) {
  for (const k of ["folder", "title", "summary", "date"]) {
    if (!mod[k]) throw new Error(`modules.json entry missing "${k}": ${JSON.stringify(mod)}`);
  }
  if (!existsSync(join(root, mod.folder, "index.html"))) {
    throw new Error(`Folder has no index.html: ${mod.folder}`);
  }
}

const sorted = modules
  .map((m, i) => ({ ...m, i }))
  .sort((a, b) => Date.parse(b.date) - Date.parse(a.date) || b.i - a.i);

const items = sorted
  .map((m) => {
    const link = `${base}${m.folder}/`;
    return `<item>
<title>${esc(m.title)}</title>
<link>${link}</link>
<guid isPermaLink="true">${link}</guid>
<pubDate>${rfc822(m.date)}</pubDate>
<description>${esc(m.summary)}</description>
</item>`;
  })
  .join("\n");

const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>Learn Intune Visually</title>
<link>${base}</link>
<atom:link href="${base}feed.xml" rel="self" type="application/rss+xml"/>
<description>New interactive Microsoft Intune diagrams as they are added.</description>
<language>en</language>
<lastBuildDate>${rfc822(sorted[0].date)}</lastBuildDate>
${items}
</channel>
</rss>
`;

writeFileSync(join(root, "feed.xml"), feed);
console.log(`feed.xml written with ${sorted.length} items`);
