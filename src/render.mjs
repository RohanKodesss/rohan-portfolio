import { site, nav, moreNav, pages, projects } from './content.mjs';

export const esc = (value = '') =>
  String(value).replace(/[&<>"']/g, (character) => {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return map[character];
  });

export const rel = (href = '', base = '') => {
  if (!href) return '';
  if (/^(https?:|mailto:|tel:|#|data:)/.test(href)) return href;
  return `${base}${href}`;
};

const activeClass = (key, active) => (key === active ? ' is-active' : '');

export const icon = (name, className = '') => {
  const icons = {
    arrow: '<path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square"/>',
    'arrow-up-right': '<path d="M5 15 15 5M6 5h9v9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square"/>',
    'arrow-left': '<path d="M17 10H4M9 5l-5 5 5 5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square"/>',
    search: '<circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="m13 13 4 4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square"/>',
    close: '<path d="M5 5l10 10M15 5 5 15" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square"/>',
    menu: '<path d="M3 6h14M3 14h14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square"/>',
    copy: '<rect x="6" y="6" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M4 12V4h8" fill="none" stroke="currentColor" stroke-width="1.3"/>',
    check: '<path d="m4 10 4 4 8-9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/>',
    mail: '<rect x="2.5" y="4.5" width="15" height="11" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="m3 6 7 5 7-5" fill="none" stroke="currentColor" stroke-width="1.3"/>',
    github: '<path d="M10 1.8a8.2 8.2 0 0 0-2.6 16c.4.1.6-.2.6-.4v-1.5c-2.3.5-2.8-1-2.8-1-.4-1-1-1.2-1-1.2-.8-.5 0-.5 0-.5.9.1 1.3.9 1.3.9.8 1.3 2 .9 2.5.7.1-.6.3-.9.6-1.1-1.9-.2-3.8-.9-3.8-4a3.1 3.1 0 0 1 .8-2.2c-.1-.2-.3-1 .1-2.1 0 0 .7-.2 2.3.8a7.8 7.8 0 0 1 4.2 0c1.6-1 2.3-.8 2.3-.8.4 1.1.2 1.9.1 2.1.5.6.8 1.3.8 2.2 0 3.1-1.9 3.8-3.8 4 .3.3.6.8.6 1.6v2.3c0 .2.2.5.6.4A8.2 8.2 0 0 0 10 1.8Z" fill="currentColor"/>',
    linkedin: '<path d="M4.3 6.4H1.5V18h2.8V6.4ZM2.9 2a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM18.5 11.4c0-3-1.6-4.4-3.7-4.4-1.7 0-2.5.9-2.9 1.6V6.4H9.1V18h2.8v-6.4c0-1.7.8-2.6 2.1-2.6 1.2 0 1.8.8 1.8 2.6V18h2.8v-6.6Z" fill="currentColor"/>',
    instagram: '<rect x="2.5" y="2.5" width="15" height="15" rx="4" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="10" cy="10" r="3.4" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="14.5" cy="5.5" r="1" fill="currentColor"/>',
    terminal: '<rect x="2.5" y="3.5" width="15" height="13" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="m5 7 3 3-3 3M10 13h4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="square"/>',
    plus: '<path d="M10 4v12M4 10h12" fill="none" stroke="currentColor" stroke-width="1.3"/>',
    'chevron-down': '<path d="m5 8 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="square"/>',
    sun: '<circle cx="10" cy="10" r="3.4" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M10 1.8v2M10 16.2v2M1.8 10h2M16.2 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M15.8 4.2l-1.4 1.4M5.6 14.4l-1.4 1.4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="square"/>',
    moon: '<path d="M16 12.2A6.6 6.6 0 0 1 7.8 4a6.8 6.8 0 1 0 8.2 8.2Z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>'
  };

  return `<svg class="icon ${className}" viewBox="0 0 20 20" aria-hidden="true" focusable="false">${icons[name] || ''}</svg>`;
};

export const sprite = () => `
<svg class="svg-sprite" aria-hidden="true" focusable="false">
  <symbol id="i-arrow" viewBox="0 0 20 20"><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square"/></symbol>
  <symbol id="i-arrow-up-right" viewBox="0 0 20 20"><path d="M5 15 15 5M6 5h9v9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square"/></symbol>
  <symbol id="i-arrow-left" viewBox="0 0 20 20"><path d="M17 10H4M9 5l-5 5 5 5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square"/></symbol>
</svg>`;

export const preloader = () => `
<div class="preloader" id="preloader" aria-hidden="true">
  <div class="preloader__inner">
    <div class="preloader__mark">R</div>
    <p class="preloader__name">Rohan</p>
    <p class="preloader__status" id="preloader-status">Initializing experience</p>
    <div class="preloader__track"><span id="preloader-bar"></span></div>
  </div>
</div>`;

export const header = (active = '', base = '') => `
<header class="site-header" data-header>
  <div class="site-header__inner">
    <a class="wordmark" href="${base}index.html" aria-label="Rohan, home">Rohan</a>

    <nav class="site-nav" aria-label="Primary">
      ${nav
        .map(
          (item) => `<a class="site-nav__link${activeClass(item.key, active)}" href="${base}${item.href}"${
            item.key === active ? ' aria-current="page"' : ''
          }>${esc(item.label)}</a>`
        )
        .join('')}
    </nav>

    <div class="site-header__actions">
      <button class="theme-toggle" type="button" data-theme-toggle aria-label="Switch to light theme" title="Switch to light theme">
        ${icon('sun', 'theme-toggle__icon theme-toggle__icon--sun')}
        ${icon('moon', 'theme-toggle__icon theme-toggle__icon--moon')}
      </button>
      <button class="search-trigger" type="button" data-open-palette aria-label="Search the site (Command K)">
        ${icon('search')}
        <span class="search-trigger__label">Search</span>
        <kbd class="kbd">⌘K</kbd>
      </button>
      <a class="btn btn--primary btn--small header-cta" href="${base}contact.html">Let's talk ${icon('arrow')}</a>
      <button class="menu-trigger" type="button" data-open-menu aria-label="Open menu" aria-expanded="false" aria-controls="menu">
        <span></span><span></span>
      </button>
    </div>
  </div>
</header>`;

export const footer = (base = '') => `
<footer class="site-footer" id="footer">
  <div class="site-footer__inner">
    <div class="site-footer__top">
      <div class="site-footer__invite">
        <p class="section-label">Next</p>
        <h2>Let's build<br>something.</h2>
        <a class="btn btn--dark" href="${base}contact.html">Start a conversation ${icon('arrow')}</a>
      </div>

      <div class="site-footer__columns">
        <div>
          <p class="site-footer__heading">Pages</p>
          <ul class="site-footer__list">
            ${nav.map((item) => `<li><a href="${base}${item.href}">${esc(item.label)}</a></li>`).join('')}
            ${moreNav.map((item) => `<li><a href="${base}${item.href}">${esc(item.label)}</a></li>`).join('')}
          </ul>
        </div>
        <div>
          <p class="site-footer__heading">Elsewhere</p>
          <ul class="site-footer__list">
            ${site.socials
              .map(
                (social) =>
                  `<li><a href="${social.href}"${social.external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(
                    social.label
                  )} ${icon('arrow-up-right')}</a></li>`
              )
              .join('')}
          </ul>
        </div>
        <div>
          <p class="site-footer__heading">Now</p>
          <p class="site-footer__note">${esc(site.availability)}. Based in ${esc(site.location)}.</p>
          <p class="site-footer__note">${esc(site.response)}</p>
          <a class="site-footer__email" href="mailto:${site.email}">${esc(site.email)}</a>
        </div>
      </div>
    </div>

    <div class="site-footer__meta">
      <span>© 2026 Rohan</span>
      <span>Built by hand. No templates.</span>
      <span>Press <kbd class="kbd">⌘K</kbd> to search</span>
    </div>

    <div class="site-footer__word" aria-hidden="true">Rohan</div>
  </div>
</footer>`;

export const overlays = (base = '', active = '') => `
<div class="scroll-progress" aria-hidden="true"><span data-scroll-progress></span></div>
<button class="to-top" type="button" data-to-top aria-label="Back to top">${icon('arrow')}</button>
<div class="cursor" id="cursor" aria-hidden="true"><span></span></div>

<dialog class="palette" id="palette" aria-labelledby="palette-title">
  <div class="palette__panel">
    <h2 class="sr-only" id="palette-title">Search Rohan</h2>
    <div class="palette__search">
      ${icon('search')}
      <input id="palette-input" type="search" placeholder="Search pages, projects, writing, resources" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="false" aria-controls="palette-results" aria-autocomplete="list" />
      <kbd class="kbd">esc</kbd>
    </div>
    <div class="palette__results" id="palette-results" role="listbox" aria-label="Search results"></div>
    <div class="palette__foot">
      <span><kbd class="kbd">↑</kbd><kbd class="kbd">↓</kbd> navigate</span>
      <span><kbd class="kbd">↵</kbd> open</span>
      <span><kbd class="kbd">esc</kbd> close</span>
    </div>
  </div>
</dialog>

<dialog class="menu-dialog" id="menu" aria-labelledby="menu-title">
  <div class="menu-dialog__inner">
    <div class="menu-dialog__top">
      <a class="wordmark" href="${base}index.html" aria-label="Rohan, home">Rohan</a>
      <div class="menu-dialog__actions">
        <button class="theme-toggle" type="button" data-theme-toggle aria-label="Switch to light theme" title="Switch to light theme">
          ${icon('sun', 'theme-toggle__icon theme-toggle__icon--sun')}
          ${icon('moon', 'theme-toggle__icon theme-toggle__icon--moon')}
        </button>
        <button class="menu-dialog__close" type="button" data-close-menu aria-label="Close menu">${icon('close')}</button>
      </div>
    </div>
    <h2 class="sr-only" id="menu-title">All pages</h2>
    <nav class="menu-dialog__nav" aria-label="All pages">
      ${[...nav, ...moreNav]
        .map(
          (item, index) =>
            `<a class="${item.key === active ? 'is-active' : ''}" href="${base}${item.href}" style="--i:${index}"${
              item.key === active ? ' aria-current="page"' : ''
            }><span>${esc(item.label)}</span>${icon('arrow')}</a>`
        )
        .join('')}
    </nav>
    <div class="menu-dialog__foot">
      <a href="mailto:${site.email}">${esc(site.email)}</a>
      <div>
        ${site.socials
          .filter((social) => social.external)
          .map(
            (social) =>
              `<a href="${social.href}" target="_blank" rel="noopener noreferrer">${esc(social.label)}</a>`
          )
          .join('')}
      </div>
    </div>
  </div>
</dialog>

<dialog class="quickview" id="quickview" aria-labelledby="quickview-title">
  <div class="quickview__panel">
    <button class="quickview__close" type="button" data-close-quickview aria-label="Close quick view">${icon('close')}</button>
    <div id="quickview-body"></div>
  </div>
</dialog>`;

export const layout = ({
  page,
  active = '',
  base = '',
  path = '',
  bodyClass = '',
  content = '',
  structuredData = null,
  ogType = 'website',
  noindex = false,
  title = '',
  description = '',
  ogImage = '',
  ogImageWidth = 1200,
  ogImageHeight = 630,
  loader = page === 'home',
  analyticsPage = false
}) => {
  const meta = pages[page] || pages.home;
  const pageTitle = title || meta.title;
  const pageDescription = description || meta.description;
  const fullTitle = pageTitle.includes('Rohan') ? pageTitle : `${pageTitle} | Rohan`;
  const canonical = `${site.url}/${path}`.replace(/\/+$/, '/');
  const socialImage = ogImage || `${site.url}/assets/img/og.jpg`;

  return `<!DOCTYPE html>
<html lang="en" data-base="${base}" data-page="${page}" data-loader-page="${loader ? 'yes' : 'no'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(pageDescription)}">
<meta name="author" content="${esc(site.fullName)}">
<meta name="theme-color" content="#000000" id="theme-color">
${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow">'}
<link rel="canonical" href="${canonical}">
<link rel="icon" href="${base}assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${base}assets/img/apple-touch-icon.png">

<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="Rohan">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(pageDescription)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${socialImage}">
<meta property="og:image:width" content="${ogImageWidth}">
<meta property="og:image:height" content="${ogImageHeight}">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(fullTitle)}">
<meta name="twitter:description" content="${esc(pageDescription)}">
<meta name="twitter:image" content="${socialImage}">

<link rel="preload" href="${base}assets/fonts/instrument-serif-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}assets/fonts/instrument-serif-400-italic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}assets/fonts/inter-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}assets/fonts/jetbrains-mono-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}assets/css/site.css">
${structuredData ? `<script type="application/ld+json">${JSON.stringify(structuredData)}</script>` : ''}
<script>
(function () {
  var d = document.documentElement;
  var theme = 'dark';
  try {
    var stored = localStorage.getItem('rz-theme');
    if (stored === 'light' || stored === 'dark') {
      theme = stored;
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      theme = 'light';
    }
  } catch (e) {
    try {
      if (window.matchMedia('(prefers-color-scheme: light)').matches) theme = 'light';
    } catch (e2) {}
  }
  d.setAttribute('data-theme', theme);
  d.style.colorScheme = theme;
  d.classList.add('js');
  try {
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute('content', theme === 'light' ? '#f5f4f0' : '#000000');
  } catch (e) {}
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) d.classList.add('rz-reduced');
  } catch (e) {}
})();
</script>
<style>
  html { background: #000; color-scheme: dark; }
  body { margin: 0; background: #000; color: #f5f5f2; }
  html[data-theme="light"] { background: #f5f4f0; color-scheme: light; }
  html[data-theme="light"] body { background: #f5f4f0; color: #171717; }
  .preloader { position: fixed; inset: 0; z-index: 3000; display: none; place-items: center; background: #000; }
  html.js[data-loader-page="yes"] .preloader, html.rz-loader-active .preloader { display: grid; }
  html:not(.js) .preloader { display: none; }
  .preloader__inner { width: min(100% - 48px, 420px); }
  .preloader__mark { font-family: Georgia, serif; font-size: 72px; line-height: .9; color: #f5f5f2; }
  .preloader__mark span { color: #ff3b30; }
  .preloader__name { margin: 12px 0 40px; color: #858585; font: 12px/1.4 ui-monospace, monospace; letter-spacing: .14em; text-transform: uppercase; }
  .preloader__status { margin: 0 0 12px; color: #858585; font: 12px/1.4 ui-monospace, monospace; letter-spacing: .1em; text-transform: uppercase; }
  .preloader__track { height: 1px; background: #292929; overflow: hidden; }
  .preloader__track span { display: block; height: 100%; width: 34%; background: #ff3b30; transform: translateX(-110%); animation: loaderSweep 1.2s linear infinite; }
  .preloader__track span.is-complete { width: 100%; transform: none; animation: none; transition: width .35s cubic-bezier(.22,1,.36,1); }
  @keyframes loaderSweep { to { transform: translateX(300%); } }
  html[data-theme="light"] .preloader { background: #f5f4f0; }
  html[data-theme="light"] .preloader__mark { color: #171717; }
  html[data-theme="light"] .preloader__name,
  html[data-theme="light"] .preloader__status { color: #77746f; }
  html[data-theme="light"] .preloader__track { background: #dedcd5; }
</style>
</head>
<body class="${bodyClass}" data-page="${page}">
<a class="skip-link" href="#main">Skip to content</a>
${sprite()}
${preloader()}
${header(active, base)}
<main id="main" tabindex="-1">
${content}
</main>
${footer(base)}
${overlays(base, active)}
<script src="${base}assets/js/site-data.js" defer></script>
<script src="${base}assets/js/site.js" defer></script>
${!analyticsPage && process.env.UMAMI_WEBSITE_ID ? `<script defer src="${esc(process.env.UMAMI_SCRIPT_URL || 'https://cloud.umami.is/script.js')}" data-website-id="${esc(process.env.UMAMI_WEBSITE_ID)}" data-domains="${esc(new URL(site.url).hostname)}" data-exclude-search="true" data-do-not-track="true"></script>` : ''}
<script>
window.setTimeout(function () {
  var root = document.documentElement;
  if (root.classList.contains('rz-ready')) return;
  root.classList.add('rz-ready');
  root.classList.remove('rz-loader-active');
  if (document.body) document.body.classList.remove('is-locked');
  var loader = document.getElementById('preloader');
  if (loader) loader.remove();
}, 6500);
</script>
</body>
</html>`;
};

export const sectionHead = ({ label = '', title, intro = '', align = 'left' }) => `
<div class="section-head section-head--${align}" data-reveal>
  <div>
    ${label ? `<p class="section-label">${esc(label)}</p>` : ''}
    <h2 class="section-title">${title}</h2>
  </div>
  ${intro ? `<p class="section-intro">${esc(intro)}</p>` : ''}
</div>`;

export const tagList = (tags = [], className = 'tag-list') =>
  `<ul class="${className}">${tags.map((tag) => `<li>${esc(tag)}</li>`).join('')}</ul>`;

export const projectLinks = (project, base = '', { compact = false } = {}) => {
  const links = [];
  if (project.links?.live) {
    links.push(
      `<a class="text-link" href="${project.links.live}" data-umami-event="project-link" data-umami-event-project="${esc(project.slug)}" data-umami-event-kind="live" target="_blank" rel="noopener noreferrer">Live ${icon(
        'arrow-up-right'
      )}</a>`
    );
  }
  if (project.links?.repo) {
    links.push(
      `<a class="text-link" href="${project.links.repo}" data-umami-event="project-link" data-umami-event-project="${esc(project.slug)}" data-umami-event-kind="source" target="_blank" rel="noopener noreferrer">Source ${icon(
        'arrow-up-right'
      )}</a>`
    );
  }
  links.push(
    `<a class="text-link" href="${base}projects/${project.slug}/" data-umami-event="project-open" data-umami-event-project="${esc(project.slug)}">Case study ${icon('arrow')}</a>`
  );
  return `<div class="project-links${compact ? ' project-links--compact' : ''}">${links.join('')}</div>`;
};

export const projectVisual = (project, base = '', { eager = false, className = '' } = {}) => {
  if (project.image) {
    const width = 1440;
    const height = 1000;
    return `<figure class="project-visual ${className}">
      <div class="project-visual__frame">
        <img src="${base}${project.image.src}" alt="${esc(project.image.alt)}" width="${width}" height="${height}" ${
          eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'
        } decoding="async">
      </div>
      ${project.image.caption ? `<figcaption>${esc(project.image.caption)}</figcaption>` : ''}
    </figure>`;
  }
  if (project.diagram === 'ghost') return ghostDiagram();
  if (project.diagram === 'billnest') return billnestDiagram();
  return '';
};

export const ghostDiagram = () => `
<div class="artifact artifact--ghost" data-reveal>
  <div class="artifact__bar">
    <span>ghost-data / pipeline</span>
    <span>9 stages</span>
  </div>
  <ol class="pipeline">
    <li><span>01</span><strong>Ingest</strong><em>requests + identities</em></li>
    <li><span>02</span><strong>Resolve</strong><em>current + historical ids</em></li>
    <li><span>03</span><strong>Parse</strong><em>SQL, JSON, logs, PDF</em></li>
    <li><span>04</span><strong>Reconstruct</strong><em>state at audit_at</em></li>
    <li><span>05</span><strong>Apply</strong><em>15 deletion rules</em></li>
    <li><span>06</span><strong>Decide</strong><em>complete / incomplete</em></li>
    <li><span>07</span><strong>Compile</strong><em>ordered steps</em></li>
    <li><span>08</span><strong>Serialize</strong><em>one row per case</em></li>
    <li><span>09</span><strong>Evaluate</strong><em>sample benchmark</em></li>
  </ol>
  <div class="artifact__foot">
    <span><strong>518</strong> cases</span>
    <span><strong>1.4s</strong> run</span>
    <span><strong>32/32</strong> sample status</span>
  </div>
</div>`;

export const billnestDiagram = () => `
<div class="artifact artifact--billnest" data-reveal>
  <div class="artifact__bar">
    <span>billnest / bill table</span>
    <span>SQLite</span>
  </div>
  <table class="data-table">
    <caption class="sr-only">BillNest bill table fields from the project README</caption>
    <thead><tr><th>Field</th><th>What it holds</th></tr></thead>
    <tbody>
      <tr><td>Bill ID</td><td>Unique identifier</td></tr>
      <tr><td>Customer</td><td>Name and phone</td></tr>
      <tr><td>Item</td><td>Description and quantity</td></tr>
      <tr><td>Amount</td><td>Total bill value</td></tr>
      <tr><td>Dates</td><td>Bill date and due date</td></tr>
      <tr><td>Payment</td><td>Cash, UPI or card</td></tr>
      <tr><td>Status</td><td>Paid or unpaid</td></tr>
    </tbody>
  </table>
</div>`;

export const articleCard = (article, base = '') => `
<a class="article-row" href="${base}journal/${article.slug}.html" data-reveal>
  <span class="article-row__meta">${esc(article.displayDate)} · ${esc(article.reading)}</span>
  <span class="article-row__body">
    <span class="article-row__title">${esc(article.title)}</span>
    <span class="article-row__excerpt">${esc(article.excerpt)}</span>
  </span>
  <span class="article-row__arrow">${icon('arrow')}</span>
</a>`;

export const breadcrumb = (items, base = '') => `
<nav class="breadcrumb" aria-label="Breadcrumb">
  <a href="${base}index.html">Home</a>
  ${items
    .map((item, index) =>
      item.href
        ? `<span aria-hidden="true">/</span><a href="${base}${item.href}">${esc(item.label)}</a>`
        : `<span aria-hidden="true">/</span><span aria-current="page">${esc(item.label)}</span>`
    )
    .join('')}
</nav>`;

export const pageHero = ({ label, title, intro, meta = '', base = '', crumbs = null }) => `
<section class="page-hero">
  <div class="container">
    ${crumbs ? breadcrumb(crumbs, base) : ''}
    <div class="page-hero__grid">
      <div class="page-hero__main">
        ${label ? `<p class="section-label">${esc(label)}</p>` : ''}
        <h1 class="page-hero__title">${title}</h1>
      </div>
      <div class="page-hero__side">
        ${intro ? `<p class="page-hero__intro">${esc(intro)}</p>` : ''}
        ${meta ? `<div class="page-hero__meta">${meta}</div>` : ''}
      </div>
    </div>
  </div>
</section>`;

export const relatedProjects = (currentSlug, base = '') => {
  const related = projects.filter((project) => project.slug !== currentSlug).slice(0, 3);
  return `<section class="section section--related">
    <div class="container">
      ${sectionHead({ label: 'Keep reading', title: 'More work' })}
      <div class="related-grid">
        ${related
          .map(
            (project) => `<a class="related-card" href="${base}projects/${project.slug}/">
              <span class="related-card__meta">${esc(project.category)} · ${esc(project.year)}</span>
              <span class="related-card__title">${esc(project.title)}</span>
              <span class="related-card__summary">${esc(project.summary)}</span>
              <span class="related-card__arrow">${icon('arrow')}</span>
            </a>`
          )
          .join('')}
      </div>
    </div>
  </section>`;
};

export const projectPager = (project, base = '') => {
  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = index > 0 ? projects[index - 1] : null;
  const next = index > -1 && index < projects.length - 1 ? projects[index + 1] : null;

  if (!previous && !next) return '';

  const item = (entry, direction) => `
    <a class="project-pager__link project-pager__link--${direction}" href="${base}projects/${entry.slug}/">
      <span class="project-pager__direction">${direction === 'previous' ? 'Previous' : 'Next'} ${icon(
        direction === 'previous' ? 'arrow-left' : 'arrow'
      )}</span>
      <span class="project-pager__title">${esc(entry.title)}</span>
      <span class="project-pager__meta">${esc(entry.category)} <span aria-hidden="true">·</span> ${esc(entry.year)}</span>
    </a>`;

  return `<nav class="project-pager" aria-label="Project navigation">
    ${previous ? item(previous, 'previous') : '<span class="project-pager__spacer" aria-hidden="true"></span>'}
    ${next ? item(next, 'next') : '<span class="project-pager__spacer" aria-hidden="true"></span>'}
  </nav>`;
};

export const structuredPerson = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      name: site.fullName,
      url: site.url,
      email: site.email,
      jobTitle: site.role,
      address: { '@type': 'PostalAddress', addressCountry: 'IN' },
      sameAs: site.socials.filter((social) => social.external).map((social) => social.href)
    },
    {
      '@type': 'WebSite',
      name: 'Rohan',
      url: site.url,
      description: pages.home.description
    }
  ]
});

export const structuredWork = (project, path) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CreativeWork',
      name: project.title,
      description: project.summary,
      dateCreated: project.year,
      creator: { '@type': 'Person', name: site.fullName },
      url: `${site.url}/${path}`,
      keywords: project.stack.join(', ')
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${site.url}/projects/` },
        { '@type': 'ListItem', position: 3, name: project.title, item: `${site.url}/${path}` }
      ]
    }
  ]
});

export const structuredArticle = (article, path) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: article.title,
      description: article.excerpt,
      datePublished: article.date,
      dateModified: article.date,
      author: { '@type': 'Person', name: site.fullName },
      publisher: { '@type': 'Person', name: site.fullName },
      mainEntityOfPage: `${site.url}/${path}`,
      keywords: article.tags.join(', ')
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Journal', item: `${site.url}/journal.html` },
        { '@type': 'ListItem', position: 3, name: article.title, item: `${site.url}/${path}` }
      ]
    }
  ]
});
