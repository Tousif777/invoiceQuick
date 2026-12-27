#!/usr/bin/env node
// update-sitemap.js - Keep hub pages in sitemap.xml and exclude noindex programmatic local pages
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const SITEMAP_PATH = path.join(ROOT, 'sitemap.xml');
let sitemap = fs.readFileSync(SITEMAP_PATH, 'utf8');

// Remove any programmatic local SEO pages (marked noindex, follow)
sitemap = sitemap.replace(/\s*<url>\s*<loc>https:\/\/quickbillfree\.com\/invoice-generator-[^<]+<\/loc>[\s\S]*?<\/url>/g, '');

const FALLBACK_DATE = '2026-11-28'; // only used when git has no commit for the file

// lastmod = date of the file's last commit; index.html maps to the root path "/"
function lastmodFor(loc) {
  let p = loc.replace('https://quickbillfree.com', '') || '/';
  const file = p === '/' ? 'index.html' : (p.endsWith('/') ? p.slice(1) + 'index.html' : p.slice(1));
  let date = '';
  try {
    date = execSync(`git log -1 --format=%cs -- "${file}"`, { cwd: ROOT, encoding: 'utf8' }).trim();
  } catch (e) { /* not a git checkout (e.g. CI without .git) */ }
  if (!date) {
    // staged but not committed yet: fall back to the file's own last-modified date
    const stat = fs.statSync(path.join(ROOT, file), { throwIfNoEntry: false });
    if (stat) {
      const d = stat.mtime;
      date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }
  }
  return date || FALLBACK_DATE;
}

const hubPages = [
  { loc: 'https://quickbillfree.com/editor.html', changefreq: 'monthly', priority: '0.9' },
  { loc: 'https://quickbillfree.com/best-free-invoice-generator.html', changefreq: 'weekly', priority: '0.85' },
  { loc: 'https://quickbillfree.com/freebillgenie-alternative.html', changefreq: 'monthly', priority: '0.7' },
  { loc: 'https://quickbillfree.com/changelog.html', changefreq: 'weekly', priority: '0.8' }
];

const closingTag = '</urlset>';
let base = sitemap.replace(closingTag, '').trimEnd();

let added = 0;
for (const page of hubPages) {
  if (!base.includes(`<loc>${page.loc}</loc>`)) {
    base += `
  <url>
    <loc>${page.loc}</loc>
    <lastmod>${lastmodFor(page.loc)}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
    added++;
  }
}

let output = (base + '\n' + closingTag + '\n').replace(
  /<loc>([^<]+)<\/loc>(\s*<lastmod>)[^<]+(<\/lastmod>)/g,
  (m, loc, mid, end) => `<loc>${loc}</loc>${mid}${lastmodFor(loc)}${end}`
);
fs.writeFileSync(SITEMAP_PATH, output);
console.log(`Updated sitemap.xml cleanly (added ${added} missing hub URLs, excluded noindex local pages).`);
