import { readFileSync, existsSync } from 'node:fs';
import { readdirSync } from 'node:fs';
import { join, dirname, relative, resolve } from 'node:path';

const root = process.cwd();
const skip = new Set(['node_modules', '.git', '.shots', '.taste-skill', '.obsidian', '.agents', 'classic', 'docs', 'Mednest', 'assets']);
const files = [];

const walk = (directory) => {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    const full = join(directory, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) files.push(full);
  }
};

walk(root);

const issues = [];
const titles = new Map();
const descriptions = new Map();

for (const file of files) {
  const html = readFileSync(file, 'utf8');
  const rel = relative(root, file);
  const dir = dirname(file);

  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  const description = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];

  if (!title) issues.push(`${rel}: missing title`);
  if (!description) issues.push(`${rel}: missing description`);
  if (!/<link rel="canonical" href="[^"]+">/.test(html)) issues.push(`${rel}: missing canonical`);
  if (!/<meta property="og:image" content="[^"]+">/.test(html)) issues.push(`${rel}: missing og:image`);

  if (title) {
    if (titles.has(title)) issues.push(`${rel}: duplicate title, also ${titles.get(title)}`);
    titles.set(title, rel);
  }
  if (description) {
    if (descriptions.has(description)) issues.push(`${rel}: duplicate description, also ${descriptions.get(description)}`);
    descriptions.set(description, rel);
  }

  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) issues.push(`${rel}: ${h1s} h1 elements`);
  if (html.includes('undefined') || html.includes('[object Object]')) issues.push(`${rel}: contains undefined or object`);
  if (html.includes('—')) issues.push(`${rel}: contains em dash`);
  if (html.includes('href="null"')) issues.push(`${rel}: contains null href`);

  for (const block of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(block[1]);
    } catch {
      issues.push(`${rel}: invalid JSON-LD JSON`);
    }
  }

  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  if (duplicates.length) issues.push(`${rel}: duplicate ids ${[...new Set(duplicates)].join(', ')}`);

  const links = [
    ...html.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>/g),
    ...html.matchAll(/<img\b[^>]*src="([^"]*)"[^>]*>/g),
    ...html.matchAll(/<link\b[^>]*href="([^"]*)"[^>]*>/g),
    ...html.matchAll(/<script\b[^>]*src="([^"]*)"[^>]*>/g)
  ];

  for (const match of links) {
    const url = match[1];
    if (!url || /^(https?:|mailto:|tel:|data:)/.test(url)) continue;
    if (url.startsWith('#')) {
      if (url.length > 1 && !html.includes(`id="${url.slice(1)}"`)) issues.push(`${rel}: missing anchor ${url}`);
      continue;
    }
    const clean = url.split('?')[0].split('#')[0];
    const target = clean.startsWith('/') ? resolve(root, clean.slice(1)) : resolve(dir, clean);
    const isDirectoryIndex = existsSync(join(target, 'index.html'));
    if (!existsSync(target) && !isDirectoryIndex) issues.push(`${rel}: broken local link ${url}`);
  }

  for (const image of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="/.test(image[0])) issues.push(`${rel}: image without alt`);
  }

  for (const anchor of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
    if (!/rel="[^"]*noopener/.test(anchor[0])) issues.push(`${rel}: target blank without noopener`);
  }
}

console.log(`Checked ${files.length} HTML files, ${titles.size} unique titles and ${descriptions.size} unique descriptions.`);
if (issues.length) {
  console.log(issues.join('\n'));
  process.exitCode = 1;
} else {
  console.log('No structural, link, metadata or duplicate-content issues found.');
}

const sitemap = readFileSync(join(root, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const sitemapIssues = [];
if (new Set(sitemapUrls).size !== sitemapUrls.length) sitemapIssues.push('sitemap.xml: duplicate URLs');
for (const url of sitemapUrls) {
  let pathname;
  try {
    pathname = new URL(url).pathname;
  } catch {
    sitemapIssues.push(`sitemap.xml: invalid URL ${url}`);
    continue;
  }
  const relativePath = pathname.replace(/^\//, '') || 'index.html';
  const target = resolve(root, relativePath);
  if (!existsSync(target) && !existsSync(join(target, 'index.html'))) {
    sitemapIssues.push(`sitemap.xml: URL has no emitted page ${url}`);
  }
}
const robots = readFileSync(join(root, 'robots.txt'), 'utf8');
if (!/Sitemap:\s*\S+/.test(robots)) sitemapIssues.push('robots.txt: missing sitemap declaration');
console.log(`Checked ${sitemapUrls.length} sitemap URLs.`);
if (sitemapIssues.length) {
  console.log(sitemapIssues.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Sitemap URLs resolve to generated pages and robots.txt declares the sitemap.');
}
