#!/usr/bin/env node
// audit-seo.js — On-page SEO audit for every HTML page in the repo (no dependencies).
// Usage: node scripts/audit-seo.js [--only=title,description,...] [--json]
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SKIP_DIRS = new Set(['node_modules', '.git', 'shots', 'seo-work', 'scripts', '.agents', 'marketing', 'packages', 'backlink-work']);
const args = process.argv.slice(2);
const AS_JSON = args.includes('--json');

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      walk(path.join(dir, entry.name), out);
    } else if (entry.name.endsWith('.html')) {
      out.push(path.join(dir, entry.name));
    }
  }
  return out;
}

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'));
  return m ? (m[2] ?? m[3] ?? '') : null;
}

function metaContent(html, key, value) {
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of tags) {
    const name = (attr(tag, 'name') || attr(tag, 'property') || '').toLowerCase();
    if (name === key.toLowerCase() && (value === undefined || (attr(tag, 'content') || '') === value)) {
      return attr(tag, 'content') || '';
    }
  }
  return null;
}

function linkHrefs(html, rel) {
  const tags = html.match(/<link\b[^>]*>/gi) || [];
  return tags
    .filter((t) => (attr(t, 'rel') || '').toLowerCase().split(/\s+/).includes(rel))
    .map((t) => attr(t, 'href') || '');
}

function decode(s) {
  return s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
}

function analyze(file) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  const titleRaw = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '';
  const title = decode(titleRaw);
  const description = decode(metaContent(html, 'description') || '');
  const robots = (metaContent(html, 'robots') || '').toLowerCase();
  const canonical = linkHrefs(html, 'canonical')[0] || '';
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => decode(m[1].replace(/<[^>]+>/g, ' ')));
  const lang = (html.match(/<html\b[^>]*\blang\s*=\s*["']([^"']+)["']/i) || [])[1] || '';
  const imgs = html.match(/<img\b[^>]*>/gi) || [];
  // alt="" marks a decorative image and is valid; only a missing alt attribute is a defect.
  const missingAlt = imgs.filter((t) => !/\balt\s*=/i.test(t)).length;
  const themeColor = metaContent(html, 'theme-color') || '';
  const ldTypes = [];
  for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const data = JSON.parse(m[1]);
      const items = Array.isArray(data) ? data : (data['@graph'] || [data]);
      for (const item of items) {
        if (item && item['@type']) ldTypes.push(Array.isArray(item['@type']) ? item['@type'].join('+') : item['@type']);
      }
    } catch (e) { /* check-seo reports invalid JSON-LD */ }
  }
  const alternates = linkHrefs(html, 'alternate').filter((h) => h.includes('hreflang') === false);
  const hreflangs = (html.match(/<link\b[^>]*hreflang=[^>]*>/gi) || []).length;
  const words = decode(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, ' ')).split(/\s+/).filter(Boolean).length;
  return {
    file: rel,
    title,
    titleLen: title.length,
    description,
    descriptionLen: description.length,
    robots,
    noindex: /noindex|\bnone\b/.test(robots),
    canonical,
    h1: h1s.length,
    h1Text: h1s[0] || '',
    lang,
    ogTitle: metaContent(html, 'og:title'),
    ogDescription: metaContent(html, 'og:description'),
    ogImage: metaContent(html, 'og:image'),
    ogUrl: metaContent(html, 'og:url'),
    ogType: metaContent(html, 'og:type'),
    twitterCard: metaContent(html, 'twitter:card'),
    viewport: metaContent(html, 'viewport'),
    ldTypes,
    hreflangs,
    hreflangLinks: (html.match(/<link\b[^>]*hreflang=[^>]*>/gi) || []).map((t) => ({ lang: attr(t, 'hreflang') || '', href: attr(t, 'href') || '' })),
    alternates,
    themeColor,
    missingAlt,
    words,
    internalLinks: (html.match(/href\s*=\s*["'](?:\.\/|\.\.\/|https:\/\/quickbillfree\.com\/|\/(?!\/))[^"'#?]*["']/gi) || []).length
  };
}

const sitemapXml = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
const sitemapLocs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const sitemapFiles = new Set(sitemapLocs.map((u) => {
  let p = u.replace('https://quickbillfree.com', '').replace(/^\//, '');
  if (p === '' || p.endsWith('/')) p += 'index.html';
  return p;
}));

const files = walk(ROOT).sort();
const pages = files.map(analyze);
const issues = [];
const add = (rule, page, detail) => issues.push({ rule, page: page.file, detail });

const seenTitles = new Map();
const seenDescriptions = new Map();
const KNOWN_HUB_LINKS = new Set(['index.html', 'editor.html', 'sitemap.xml']);
const DISALLOWED_DIRS = (fs.readFileSync(path.join(ROOT, 'robots.txt'), 'utf8').match(/^Disallow:\s*\/([^/\s]+)/gim) || [])
  .map((l) => l.replace(/^Disallow:\s*\//i, '').trim());

for (const p of pages) {
  const inSitemap = sitemapFiles.has(p.file);
  const disallowed = DISALLOWED_DIRS.some((d) => p.file.startsWith(d + '/'));
  if (inSitemap) {
    if (p.noindex) add('sitemap-noindex', p, `in sitemap but robots="${p.robots}"`);
    if (p.titleLen < 15 || p.titleLen > 70) add('title-length', p, `${p.titleLen} chars: "${p.title}"`);
    if (p.descriptionLen < 50 || p.descriptionLen > 165) add('description-length', p, `${p.descriptionLen} chars`);
    if (!p.canonical) add('missing-canonical', p, '');
    if (!/^https:\/\/quickbillfree\.com\//.test(p.canonical)) add('canonical-host', p, p.canonical);
    if (p.ogUrl && p.canonical && p.ogUrl !== p.canonical) add('og-url-mismatch', p, `${p.ogUrl} != ${p.canonical}`);
    if (!p.ogTitle) add('missing-og-title', p, '');
    if (!p.ogDescription) add('missing-og-description', p, '');
    if (!p.ogImage) add('missing-og-image', p, '');
    if (!p.ogUrl) add('missing-og-url', p, '');
    if (!p.twitterCard) add('missing-twitter-card', p, '');
    if (p.ldTypes.length === 0) add('missing-json-ld', p, '');
    if (p.hreflangs === 0 && /^(de|es|fr|it|pt)\//.test(p.file)) add('missing-hreflang', p, '');
  } else {
    if (!p.noindex && !disallowed && !KNOWN_HUB_LINKS.has(p.file)) add('orphan-indexable', p, 'not in sitemap, not noindex, not robots-disallowed');
  }
  if (!p.lang) add('missing-lang', p, '');
  if (!p.viewport && !disallowed) add('missing-viewport', p, '');
  if (p.missingAlt > 0) add('img-missing-alt', p, `${p.missingAlt} image(s) without alt`);
  if (p.h1 !== 1 && !disallowed) add('h1-count', p, `${p.h1} H1(s)`);
  if (inSitemap && p.titleLen > 65) add('title-truncation', p, `${p.titleLen} chars: "${p.title}"`);
  if (p.themeColor && /^#(4f46e5|6366f1|4338ca)$/i.test(p.themeColor)) add('legacy-theme-color', p, p.themeColor);
  if (p.description && seenTitles.has(p.title)) seenTitles.get(p.title).push(p.file); else if (p.title) seenTitles.set(p.title, [p.file]);
  if (p.description && seenDescriptions.has(p.description)) seenDescriptions.get(p.description).push(p.file); else if (p.description) seenDescriptions.set(p.description, [p.file]);
  for (const link of p.hreflangLinks) {
    if (!/^https:\/\/quickbillfree\.com\//.test(link.href)) continue;
    let target = link.href.replace('https://quickbillfree.com/', '');
    if (target === '' || target.endsWith('/')) target += 'index.html';
    if (!fs.existsSync(path.join(ROOT, target))) add('hreflang-broken-target', p, `${link.lang} -> ${link.href}`);
  }
}

for (const [title, list] of seenTitles) if (list.length > 1 && sitemapFiles.has(list[0])) add('duplicate-title', { file: list.join(', ') }, `"${title.slice(0, 60)}"`);
for (const [desc, list] of seenDescriptions) if (list.length > 1 && sitemapFiles.has(list[0])) add('duplicate-description', { file: list.join(', ') }, `${desc.slice(0, 60)}…`);

// llms.txt should point only to pages that exist and must cover the editor.
const llms = fs.readFileSync(path.join(ROOT, 'llms.txt'), 'utf8');
const llmsUrls = [...llms.matchAll(/https:\/\/quickbillfree\.com\/([^)\s]*)/g)].map((m) => m[1].replace(/[.,;)]+$/, ''));
for (const u of new Set(llmsUrls)) {
  if (!fs.existsSync(path.join(ROOT, u === '' || u.endsWith('/') ? u + 'index.html' : u))) add('llms-broken-link', { file: 'llms.txt' }, u || '/');
}
const llmsHas = (target) => llmsUrls.some((u) => (target === 'index.html' ? u === '' || u === 'index.html' : u === target));
for (const required of ['editor.html', 'index.html']) if (!llmsHas(required)) add('llms-missing-key-url', { file: 'llms.txt' }, required);

let filtered = issues;
if (args.some((a) => a.startsWith('--only='))) {
  const only = new Set(args.find((a) => a.startsWith('--only=')).slice(7).split(','));
  filtered = issues.filter((i) => only.has(i.rule));
}

if (AS_JSON) {
  console.log(JSON.stringify({ pages: pages.length, sitemap: sitemapFiles.size, issues: filtered }, null, 2));
} else {
  const byRule = new Map();
  for (const i of filtered) byRule.set(i.rule, [...(byRule.get(i.rule) || []), i]);
  console.log(`Scanned ${pages.length} HTML pages (${sitemapFiles.size} in sitemap) — ${filtered.length} finding(s) across ${byRule.size} rule(s)\n`);
  for (const [rule, list] of [...byRule].sort((a, b) => b[1].length - a[1].length)) {
    console.log(`## ${rule} (${list.length})`);
    for (const i of list.slice(0, 12)) console.log(`   ${i.page}${i.detail ? ' — ' + i.detail : ''}`);
    if (list.length > 12) console.log(`   … and ${list.length - 12} more`);
    console.log('');
  }
}
