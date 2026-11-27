import {
  site,
  pages,
  projects,
  featuredProjects,
  expertise,
  principles,
  journey,
  lab,
  articles,
  resources,
  now,
  contact,
  stats
} from './content.mjs';
import {
  esc,
  icon,
  layout,
  sectionHead,
  tagList,
  projectLinks,
  projectVisual,
  ghostDiagram,
  billnestDiagram,
  articleCard,
  pageHero,
  relatedProjects,
  projectPager,
  structuredPerson,
  structuredWork,
  structuredArticle
} from './render.mjs';

const label = (text) => `<p class="section-label">${esc(text)}</p>`;

const capabilityStrip = () => `
<div class="capability-strip" aria-label="Areas of work">
  <div class="container capability-strip__inner">
    ${['Interfaces', 'APIs', 'Data', 'Applied AI', 'Deployment']
      .map(
        (item, index) =>
          `<span class="capability-strip__item"><span>0${index + 1}</span>${esc(item)}</span>`
      )
      .join('')}
  </div>
</div>`;

const featureCard = (project, index, base = '') => `
<article class="feature" data-reveal>
  <div class="feature__head">
    <span class="feature__index">0${index + 1}</span>
    <div class="feature__heading">
      <p class="feature__meta">${esc(project.category)} <span aria-hidden="true">·</span> ${esc(
  project.year
)} <span aria-hidden="true">·</span> ${esc(project.status)}</p>
      <h3 class="feature__title"><a href="${base}projects/${project.slug}/" data-umami-event="project-open" data-umami-event-project="${esc(project.slug)}">${esc(project.title)}</a></h3>
    </div>
    <a class="feature__arrow" href="${base}projects/${project.slug}/" data-umami-event="project-open" data-umami-event-project="${esc(project.slug)}" aria-label="Read the ${esc(
  project.title
)} case study">${icon('arrow-up-right')}</a>
  </div>
  <div class="feature__grid feature__grid--text-only">
    <div class="feature__copy">
      <p class="feature__summary">${esc(project.summary)}</p>
      <p class="feature__detail">${esc(project.card)}</p>
      ${tagList(project.tags)}
      ${projectLinks(project, base, { compact: true })}
    </div>
  </div>
</article>`;

const terminal = (base = '') => `
<div class="terminal" data-terminal data-base="${base}">
  <div class="terminal__bar">
    <span class="terminal__dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <span>rohan@portfolio: ~</span>
    <span class="terminal__hint">type <b>help</b></span>
  </div>
  <div class="terminal__body" data-terminal-output aria-live="polite">
    <p><span class="terminal__accent">Rohan shell</span> v1.0, November 2026</p>
    <p>An honest interface to the rest of this site.</p>
    <p class="terminal__muted">Type <b>help</b> for commands, or <b>work</b> to start.</p>
  </div>
  <form class="terminal__form" data-terminal-form autocomplete="off">
    <label class="sr-only" for="terminal-input">Terminal command</label>
    <span class="terminal__prompt" aria-hidden="true">rohan@portfolio ~ %</span>
    <input id="terminal-input" name="command" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="send">
  </form>
</div>`;

const contactBand = (base = '') => `
<section class="section section--contact">
  <div class="container">
    <div class="contact-band" data-reveal>
      <div class="contact-band__top">
        ${label('Contact')}
        <p class="contact-band__status"><span class="status-dot"></span>${esc(site.availability)}</p>
      </div>
      <h2 class="contact-band__title">Have something<br>worth <em>building?</em></h2>
      <div class="contact-band__bottom">
        <p>Tell me what you are making, what is stuck, or what you want to build next. A short message is enough.</p>
        <div class="contact-band__actions">
          <a class="btn btn--primary" href="${base}contact.html">Start a conversation ${icon('arrow')}</a>
          <a class="text-link" href="mailto:${site.email}">${esc(site.email)} ${icon('arrow-up-right')}</a>
        </div>
      </div>
    </div>
  </div>
</section>`;

export const homePage = () => {
  const base = '';
  const content = `
<section class="hero">
  <div class="container">
    <div class="hero__meta">
      <p class="eyebrow">Portfolio 2026</p>
      <p class="eyebrow">${esc(site.fullName)} <span aria-hidden="true">·</span> ${esc(site.location)}</p>
      <p class="eyebrow hero__clock"><span data-clock>--:--</span> IST</p>
    </div>

    <h1 class="hero__title">
      <span class="hero__line"><span>Building</span></span>
      <span class="hero__line"><span><em>ideas</em> into</span></span>
      <span class="hero__line"><span>experiences.</span></span>
    </h1>

    <div class="hero__foot">
      <p class="hero__intro">${esc(site.intro)}</p>
      <div class="hero__actions">
        <a class="btn btn--primary" href="#selected-work">Selected work ${icon('arrow')}</a>
        <a class="btn btn--ghost" href="about.html">About me</a>
      </div>
      <div class="hero__status">
        <p><span class="status-dot"></span>${esc(site.availability)}</p>
        <p class="hero__note">${esc(site.response)}</p>
      </div>
    </div>

    <div class="hero__rail" aria-hidden="true">
      <span>Scroll</span>
      <i></i>
    </div>
  </div>
</section>

${capabilityStrip()}

<section class="section section--work" id="selected-work">
  <div class="container">
    ${sectionHead({
      label: '01 / Selected work',
      title: 'Three builds,<br><em>start to finish.</em>',
      intro:
        'Each case study covers the problem, the build, the decisions and the limits. Real screenshots where they exist, honest diagrams where they do not.'
    })}

    <div class="features">
      ${featuredProjects.map((project, index) => featureCard(project, index, base)).join('')}
    </div>

    <div class="section-foot">
      <a class="btn btn--ghost" href="projects/">All work ${icon('arrow')}</a>
      <p class="section-foot__note">${projects.length} projects documented, including the ones that are not live.</p>
    </div>
  </div>
</section>

<section class="section section--about">
  <div class="container split">
    <div class="split__aside">
      ${label('02 / About')}
      <p class="mono-note">${esc(site.location)}<br>${esc(site.updated)}</p>
    </div>
    <div class="split__main">
      <h2 class="statement" data-reveal>I build the whole thing, from the first sketch to the <em>live URL</em>.</h2>
      <div class="statement__body" data-reveal>
        <p>${esc(site.shortBio)}</p>
        <p>Most of my work sits where a clear interface meets a small, dependable backend. I care about what happens when the network fails, when the list is empty, and when a claim needs evidence behind it.</p>
      </div>

      <div class="principle-list" data-reveal>
        ${principles
          .map(
            (principle, index) => `
          <div class="principle">
            <span class="principle__index">0${index + 1}</span>
            <div>
              <h3>${esc(principle.title)}</h3>
              <p>${esc(principle.body)}</p>
            </div>
          </div>`
          )
          .join('')}
      </div>

      <a class="text-link" href="about.html">More about how I work ${icon('arrow')}</a>
    </div>
  </div>
</section>

<section class="section section--index">
  <div class="container">
    ${sectionHead({
      label: '03 / The index',
      title: 'Everything,<br><em>at a glance.</em>',
      intro: 'A flat list. No hidden tabs, no mystery. Every row leads to a case study.'
    })}

    <div class="index-table" role="table" aria-label="All projects">
      <div class="index-table__head" role="row">
        <span role="columnheader">No.</span>
        <span role="columnheader">Project</span>
        <span role="columnheader">Discipline</span>
        <span role="columnheader">Year</span>
        <span role="columnheader">Status</span>
        <span role="columnheader"><span class="sr-only">Open</span></span>
      </div>
      ${projects
        .map(
          (project, index) => `
        <a class="index-row" href="projects/${project.slug}/" role="row" data-reveal>
          <span class="index-row__num" role="cell">0${index + 1}</span>
          <span class="index-row__title" role="cell">${esc(project.title)}</span>
          <span class="index-row__cat" role="cell">${esc(project.category)}</span>
          <span class="index-row__year" role="cell">${esc(project.year)}</span>
          <span class="index-row__status" role="cell">${esc(project.status)}</span>
          <span class="index-row__arrow" role="cell" aria-hidden="true">${icon('arrow')}</span>
        </a>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="section section--proof">
  <div class="container">
    ${sectionHead({
      label: '04 / Proof',
      title: 'Numbers with<br><em>a source.</em>',
      intro:
        'No testimonials I cannot attribute, no client logos I cannot show. These are the measurements and the tools, with the limits stated.'
    })}

    <div class="proof-grid">
      <div class="stat-list">
        ${stats
          .map(
            (stat, index) => `
          <div class="stat" data-reveal>
            <span class="stat__value">${esc(stat.value)}</span>
            <p class="stat__label">${esc(stat.label)}</p>
            <span class="stat__index">0${index + 1}</span>
          </div>`
          )
          .join('')}
      </div>

      <div class="proof-terminal" data-reveal>
        ${label('A live interface')}
        <h3 class="proof-terminal__title">Try the terminal.</h3>
        <p class="proof-terminal__note">A small shell for the site. It runs entirely in your browser and says so.</p>
        ${terminal(base)}
      </div>
    </div>
  </div>
</section>

${contactBand(base)}
`;

  return layout({
    page: 'home',
    active: 'home',
    base,
    path: '',
    bodyClass: 'page-home',
    content,
    structuredData: structuredPerson()
  });
};

export const aboutPage = () => {
  const base = '';
  const content = `
${pageHero({
  label: 'About',
  title: 'A developer with<br>a <em>point of view.</em>',
  intro:
    'I am Rohan Kumar, a developer and creative technologist in India. I build digital products, mostly on the web, and I like the part where an idea becomes something someone can actually use.',
  meta: `<span>${esc(site.location)}</span><span>${esc(site.availability)}</span>`,
  base
})}

<section class="section section--about-page">
  <div class="container split">
    <div class="split__aside">
      ${label('01 / The short version')}
      <p class="mono-note">Read time<br>about 3 minutes</p>
    </div>
    <div class="split__main">
      <div class="prose prose--lead" data-reveal>
        <p>I started with small web pages and kept going. Today I work across the interface, the API and the launch: React and plain JavaScript on the front, Python and Node behind it, Postgres or SQLite or MongoDB depending on the job, and Vercel or Cloudflare at the edge.</p>
        <p>I am most useful on a product that needs someone to take a fuzzy idea, make the decisions visible, and ship a coherent first version. I am less interested in a beautiful screen that cannot survive an empty database.</p>
      </div>

      <div class="pull-quote" data-reveal>
        <p>“The interface is part of the architecture. Loading, empty and error states are where the product keeps its promise or breaks it.”</p>
      </div>

      <div class="prose" data-reveal>
        <h2>How I work</h2>
        <p>I read the existing code before I change it. I keep the first version narrow enough to finish. I write down what is not built, because that is usually the most useful sentence in a README.</p>
        <p>When a system makes a claim, I build the smallest thing that can check the claim. That habit comes from Ghost Data, a deletion audit where a workflow marked complete while data was still there. It shows up in smaller ways too: a score that shows its deductions, a game map built from real repository files, a bill total derived from unpaid rows.</p>
        <h2>What I am looking for</h2>
        <p>A role or a collaboration where I can build end to end. I like teams that care about the details users feel: speed, clarity, honest status and a clean failure. I am open to product work, interface work, and applied AI projects with a deterministic shell.</p>
      </div>

      <div class="about-facts" data-reveal>
        <div><span>Based in</span><strong>${esc(site.location)}</strong></div>
        <div><span>Focus</span><strong>Web products, applied AI</strong></div>
        <div><span>Working style</span><strong>Small scope, finished</strong></div>
        <div><span>Currently</span><strong>${esc(site.availability)}</strong></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--principles">
  <div class="container">
    ${sectionHead({
      label: '02 / Principles',
      title: 'Four rules<br><em>I keep returning to.</em>',
      intro: 'Not values on a wall. These are the checks I use when a build starts to drift.'
    })}
    <div class="principle-grid">
      ${principles
        .map(
          (principle, index) => `
        <article class="principle-card" data-reveal>
          <span class="principle-card__index">0${index + 1}</span>
          <h3>${esc(principle.title)}</h3>
          <p>${esc(principle.body)}</p>
        </article>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="section section--toolkit">
  <div class="container split">
    <div class="split__aside">
      ${label('03 / Toolkit')}
      <p class="mono-note">The short list.<br>See Expertise for detail.</p>
    </div>
    <div class="split__main">
      <h2 class="statement" data-reveal>Tools are not the identity. They are the <em>shape of the work.</em></h2>
      <div class="toolkit-list" data-reveal>
        ${expertise
          .map(
            (group) => `
          <div class="toolkit-row">
            <span>${esc(group.title)}</span>
            <p>${group.items.map((item) => esc(item)).join(', ')}</p>
          </div>`
          )
          .join('')}
      </div>
      <a class="text-link" href="expertise.html">See the full toolkit ${icon('arrow')}</a>
    </div>
  </div>
</section>

${contactBand(base)}
`;

  return layout({
    page: 'about',
    active: 'about',
    base,
    path: 'about.html',
    bodyClass: 'page-about',
    content,
    structuredData: structuredPerson()
  });
};

export const workPage = () => {
  const base = '../';
  const categories = ['All', ...new Set(projects.map((project) => project.category))];

  const content = `
${pageHero({
  label: 'Work',
  title: 'Built, shipped,<br><em>and documented.</em>',
  intro:
    'Six projects with a written case study. Some are live, some are early access, one is a 24-hour hackathon build. The status on each card is the real one.',
  meta: `<span>${projects.length} case studies</span><span>2026</span>`,
  base
})}

<section class="section section--work-index">
  <div class="container">
    <div class="work-controls" data-work-controls>
      <div class="filter-group" role="group" aria-label="Filter projects by discipline">
        ${categories
          .map(
            (category, index) => `
          <button class="filter-btn${index === 0 ? ' is-active' : ''}" type="button" data-filter="${
            category === 'All' ? 'all' : esc(category)
          }" aria-pressed="${index === 0 ? 'true' : 'false'}">${esc(category)}</button>`
          )
          .join('')}
      </div>
      <div class="work-tools">
        <div class="work-search">
          ${icon('search')}
          <label class="sr-only" for="work-search">Search projects</label>
          <input id="work-search" type="search" placeholder="Search projects, stacks, problems" data-work-search autocomplete="off">
          <button class="work-search__clear" type="button" data-work-clear aria-label="Clear project search" hidden>Clear</button>
        </div>
        <div class="work-sort">
          <label class="sr-only" for="work-sort">Sort projects</label>
          <select id="work-sort" data-work-sort>
            <option value="featured">Featured first</option>
            <option value="newest">Year, newest</option>
            <option value="title">A to Z</option>
          </select>
        </div>
      </div>
    </div>

    <p class="work-count" aria-live="polite"><span data-work-count>${projects.length}</span> projects</p>

    <div class="work-list" data-work-list>
      ${projects
        .map((project, index) => {
          const search = [
            project.title,
            project.category,
            project.summary,
            project.card,
            project.role,
            project.status,
            ...project.tags,
            ...project.stack
          ]
            .join(' ')
            .toLowerCase();

          return `
        <article class="work-row" data-project data-category="${esc(project.category)}" data-search="${esc(
            search
          )}" data-title="${esc(project.title)}" data-year="${esc(project.year)}" data-order="${project.order}" data-featured="${
            project.featured ? 'true' : 'false'
          }" data-reveal>
          <div class="work-row__body">
            <div class="work-row__meta">
              <span>0${index + 1}</span>
              <span>${esc(project.category)}</span>
              <span>${esc(project.year)}</span>
              <span class="work-row__status">${esc(project.status)}</span>
            </div>
            <h2 class="work-row__title"><a href="${base}projects/${project.slug}/" data-umami-event="project-open" data-umami-event-project="${esc(project.slug)}">${esc(project.title)}</a></h2>
            <p class="work-row__summary">${esc(project.summary)}</p>
            <p class="work-row__detail">${esc(project.card)}</p>
            ${tagList(project.tags)}
            <div class="work-row__actions">
              <a class="text-link" href="${base}projects/${project.slug}/" data-umami-event="project-open" data-umami-event-project="${esc(project.slug)}">Case study ${icon('arrow')}</a>
              ${
                project.links?.live
                  ? `<a class="text-link" href="${project.links.live}" data-umami-event="project-link" data-umami-event-project="${esc(project.slug)}" data-umami-event-kind="live" target="_blank" rel="noopener noreferrer">Live ${icon(
                      'arrow-up-right'
                    )}</a>`
                  : ''
              }
              <button class="text-link text-link--button" type="button" data-quickview="${project.slug}" data-umami-event="project-quick-view" data-umami-event-project="${esc(project.slug)}">Quick view ${icon(
                'plus'
              )}</button>
            </div>
          </div>
        </article>`;
        })
        .join('')}
    </div>

    <div class="empty-state" data-work-empty hidden>
      <p class="section-label">No matches</p>
      <h2>Nothing under that filter.</h2>
      <p>Try a broader term, or <button class="link-inline" type="button" data-reset-work>reset the filters</button>.</p>
    </div>
  </div>
</section>

${contactBand(base)}
`;

  return layout({
    page: 'work',
    loader: true,
    active: 'work',
    base,
    path: 'projects/',
    bodyClass: 'page-work',
    content,
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          name: 'Projects by Rohan',
          description: pages.work.description,
          url: `${site.url}/projects/`,
          hasPart: projects.map((project) => ({
            '@type': 'CreativeWork',
            name: project.title,
            url: `${site.url}/projects/${project.slug}/`
          }))
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
            { '@type': 'ListItem', position: 2, name: 'Projects', item: `${site.url}/projects/` }
          ]
        }
      ]
    }
  });
};

export const analyticsPage = () => layout({
  page: 'analytics',
  active: '',
  base: '../',
  path: 'analytics/',
  title: 'Private analytics | Rohan',
  description: 'Private website analytics dashboard.',
  noindex: true,
  analyticsPage: true,
  loader: false,
  content: `
<section class="analytics-shell" data-ui="analytics">
  <div class="container">
    <div class="analytics-heading">
      <div><p class="section-label">Private dashboard</p><h1>Site analytics</h1><p class="section-intro">Real traffic and project activity recorded by Umami.</p></div>
      <label class="analytics-range">Date range <select id="analytics-range" aria-label="Date range"><option value="today">Today</option><option value="7d" selected>Last 7 days</option><option value="30d">Last 30 days</option><option value="90d">Last 90 days</option></select></label>
    </div>
    <p class="analytics-status" id="analytics-status" role="status" aria-live="polite">Checking dashboard access…</p>
    <form id="analytics-login" class="analytics-login" hidden>
      <label for="analytics-password">Dashboard password</label>
      <div><input id="analytics-password" name="password" type="password" autocomplete="current-password" required><button class="btn btn--primary btn--small" type="submit">Sign in</button></div>
      <p id="analytics-login-error" class="analytics-error" role="alert" hidden></p>
    </form>
    <div id="analytics-dashboard" hidden>
      <div class="analytics-toolbar"><p>Umami website data</p><button class="text-link" id="analytics-logout" type="button">Sign out</button></div>
      <div class="analytics-metrics" aria-label="Overview metrics">
        <article><p>Page views</p><strong id="metric-pageviews"></strong></article>
        <article><p>Unique visitors</p><strong id="metric-visitors"></strong></article>
        <article><p>Sessions</p><strong id="metric-sessions"></strong></article>
        <article><p>Avg. visit duration</p><strong id="metric-duration"></strong></article>
      </div>
      <div class="analytics-grid">
        <section class="analytics-panel analytics-panel--trend"><h2>Traffic over time</h2><p id="traffic-summary" class="analytics-caption">Page views and sessions by day.</p><div id="traffic-chart" class="analytics-chart" role="img" aria-label="Traffic trend chart"></div></section>
        <section class="analytics-panel"><h2>Project engagement</h2><p class="analytics-caption">Project pages and tracked project actions.</p><div id="analytics-events" class="analytics-list"></div></section>
        <section class="analytics-panel"><h2>Most visited pages</h2><div id="analytics-pages" class="analytics-list"></div></section>
        <section class="analytics-panel"><h2>Traffic sources</h2><div id="analytics-referrers" class="analytics-list"></div></section>
        <section class="analytics-panel"><h2>Devices</h2><div id="analytics-devices" class="analytics-list"></div></section>
        <section class="analytics-panel"><h2>Browsers</h2><div id="analytics-browsers" class="analytics-list"></div></section>
      </div>
    </div>
  </div>
</section>
<script src="/assets/js/analytics.js" defer></script>`
});

export const expertisePage = () => {
  const base = '';
  const content = `
${pageHero({
  label: 'Expertise',
  title: 'The tools,<br><em>and the judgment.</em>',
  intro:
    'A list of what I actually use, grouped by the work it does. No percentage bars, no invented proficiency levels. The honest boundary is at the bottom.',
  meta: `<span>6 areas</span><span>Updated ${esc(site.updated)}</span>`,
  base
})}

<section class="section section--expertise">
  <div class="container">
    <div class="expertise-grid">
      ${expertise
        .map(
          (group, index) => `
        <article class="expertise-card" data-reveal>
          <div class="expertise-card__head">
            <span class="expertise-card__index">0${index + 1}</span>
            <h2>${esc(group.title)}</h2>
          </div>
          <p class="expertise-card__note">${esc(group.note)}</p>
          <ul class="expertise-card__items">
            ${group.items.map((item) => `<li>${esc(item)}</li>`).join('')}
          </ul>
        </article>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="section section--process">
  <div class="container split">
    <div class="split__aside">
      ${label('How the work moves')}
      <p class="mono-note">Four steps.<br>No ceremony.</p>
    </div>
    <div class="split__main">
      <h2 class="statement" data-reveal>From a sentence to a <em>live URL</em>, without losing the thread.</h2>
      <ol class="process-list">
        ${[
          ['Frame', 'What is the one flow this has to finish? Who is it for? What does failure look like?'],
          ['Shape', 'Sketch the interface and the data together. The screen and the schema argue with each other early.'],
          ['Build', 'Keep the first version narrow. Make the states real: loading, empty, error, success.'],
          ['Prove', 'Test the claim, write the limit down, and ship the smallest honest version.']
        ]
          .map(
            ([title, body], index) => `
          <li data-reveal>
            <span class="process-list__index">0${index + 1}</span>
            <div><h3>${title}</h3><p>${body}</p></div>
          </li>`
          )
          .join('')}
      </ol>
    </div>
  </div>
</section>

<section class="section section--boundaries">
  <div class="container">
    <div class="boundary-panel" data-reveal>
      <div>
        ${label('The honest boundary')}
        <h2>What I am not claiming.</h2>
      </div>
      <div class="boundary-panel__body">
        <p>I am not a penetration tester. Lurkr is a set of heuristics and external lookups, not a security audit. I am not a trained ML researcher. RepoQuest uses a model for narration and keeps the facts in code. I have not run a production data platform. Ghost Data was built for a supplied challenge dataset in 24 hours.</p>
        <p>I am a developer who can take a product from an idea to a working, tested, deployed version, and who will tell you which parts are still thin.</p>
        <a class="text-link" href="contact.html">Ask me about a specific build ${icon('arrow')}</a>
      </div>
    </div>
  </div>
</section>

${contactBand(base)}
`;

  return layout({
    page: 'expertise',
    active: 'expertise',
    base,
    path: 'expertise.html',
    bodyClass: 'page-expertise',
    content
  });
};

export const journeyPage = () => {
  const base = '';
  const groups = [
    { key: '2026', label: '2026' },
    { key: 'earlier', label: 'Earlier' },
    { key: 'now', label: 'Now' }
  ];

  const content = `
${pageHero({
  label: 'Journey',
  title: 'A build record,<br><em>not a highlight reel.</em>',
  intro:
    'The work in order. Some entries are live products, some are hackathon builds, some are small experiments. The sequence is the point.',
  meta: `<span>2026</span><span>${esc(site.location)}</span>`,
  base
})}

<section class="section section--journey">
  <div class="container">
    ${groups
      .map((group) => {
        const entries = journey.filter((entry) => entry.era === group.key);
        if (!entries.length) return '';
        return `
      <div class="journey-group">
        <div class="journey-group__label">
          <span class="journey-group__year">${esc(group.label)}</span>
          <span class="mono-note">${entries.length} ${entries.length === 1 ? 'entry' : 'entries'}</span>
        </div>
        <div class="journey-list">
          ${entries
            .map(
              (entry, index) => `
            <article class="journey-item" data-reveal>
              <div class="journey-item__meta">
                ${entry.date !== group.label ? `<span>${esc(entry.date)}</span>` : ''}
                <span>0${index + 1}</span>
              </div>
              <div class="journey-item__body">
                <h2>${esc(entry.title)}</h2>
                <p class="journey-item__role">${esc(entry.role)}</p>
                <p>${esc(entry.body)}</p>
                ${tagList(entry.tags)}
                <a class="text-link" href="${entry.link.href}">${esc(entry.link.label)} ${icon('arrow')}</a>
              </div>
            </article>`
            )
            .join('')}
        </div>
      </div>`;
      })
      .join('')}

    <p class="journey-note">Dates are kept at the year level where a precise month is not documented. Nothing here is backdated to look older.</p>
  </div>
</section>

${contactBand(base)}
`;

  return layout({
    page: 'journey',
    active: 'journey',
    base,
    path: 'journey.html',
    bodyClass: 'page-journey',
    content
  });
};

export const labPage = () => {
  const base = '';
  const content = `
${pageHero({
  label: 'Lab',
  title: 'Experiments,<br><em>with a status.</em>',
  intro:
    'Small builds and prototypes. Each one says where it stands: live, early access, archived or a documented case study. No zombie projects presented as products.',
  meta: `<span>${lab.length} experiments</span><span>Honest status</span>`,
  base
})}

<section class="section section--lab">
  <div class="container">
    <div class="lab-grid">
      ${lab
        .map(
          (item, index) => `
        <article class="lab-card" data-reveal>
          <div class="lab-card__top">
            <span class="lab-card__index">0${index + 1}</span>
            <span class="status-chip status-chip--${item.status.toLowerCase().replace(/\s+/g, '-')}">${esc(
            item.status
          )}</span>
          </div>
          <h2>${
            item.href
              ? `<a href="${item.href}"${item.external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(
                  item.title
                )} ${item.external ? icon('arrow-up-right') : icon('arrow')}</a>`
              : `<span>${esc(item.title)}</span>`
          }</h2>
          <p class="lab-card__meta">${esc(item.category)} <span aria-hidden="true">·</span> ${esc(
            item.year
          )}${item.href ? '' : ' <span aria-hidden="true">·</span> Source not public'}</p>
          <p class="lab-card__body">${esc(item.body)}</p>
          ${tagList(item.tags)}
        </article>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="section section--lab-terminal">
  <div class="container split">
    <div class="split__aside">
      ${label('The live thing')}
      <p class="mono-note">Client-side only.<br>No commands leave the page.</p>
    </div>
    <div class="split__main">
      <h2 class="statement" data-reveal>A small shell for <em>the whole site.</em></h2>
      <p class="statement__body">Use it to move around, inspect a project, or find the contact page without touching the navigation. The commands are real. The output is written by hand.</p>
      ${terminal(base)}
      <p class="terminal-note">Try <code>help</code>, <code>work</code>, <code>cat smartpill</code>, <code>now</code> or <code>contact</code>.</p>
    </div>
  </div>
</section>

${contactBand(base)}
`;

  return layout({
    page: 'lab',
    active: 'lab',
    base,
    path: 'lab.html',
    bodyClass: 'page-lab',
    content
  });
};

export const journalPage = () => {
  const base = '';
  const [lead, ...rest] = articles;
  const content = `
${pageHero({
  label: 'Journal',
  title: 'Notes from<br><em>the build.</em>',
  intro:
    'Short essays about decisions, failures and the parts of a project that do not fit in a case study. Written while the work is still fresh.',
  meta: `<span>${articles.length} entries</span><span>2026</span>`,
  base
})}

<section class="section section--journal">
  <div class="container">
    <a class="journal-lead" href="journal/${lead.slug}.html" data-reveal>
      <div class="journal-lead__meta">
        <span>${esc(lead.category)}</span>
        <span>${esc(lead.displayDate)}</span>
        <span>${esc(lead.reading)}</span>
      </div>
      <h2>${esc(lead.title)}</h2>
      <p>${esc(lead.excerpt)}</p>
      <span class="journal-lead__cta">Read the essay ${icon('arrow')}</span>
    </a>

    <div class="article-list">
      ${rest.map((article) => articleCard(article, base)).join('')}
    </div>

    <p class="journal-note">Two more entries are planned. They will be published when they are true, not to fill a grid.</p>
  </div>
</section>

${contactBand(base)}
`;

  return layout({
    page: 'journal',
    active: 'journal',
    base,
    path: 'journal.html',
    bodyClass: 'page-journal',
    content
  });
};

export const resourcesPage = () => {
  const base = '';
  const categories = ['All', ...new Set(resources.map((resource) => resource.category))];

  const content = `
${pageHero({
  label: 'Resources',
  title: 'A short list<br><em>worth keeping.</em>',
  intro:
    'Documentation, design references, learning paths and tools I actually return to. Curated, not exhaustive. No affiliate links.',
  meta: `<span>${resources.length} links</span><span>${categories.length - 1} categories</span>`,
  base
})}

<section class="section section--resources">
  <div class="container">
    <div class="filter-group filter-group--resources" role="group" aria-label="Filter resources by category">
      ${categories
        .map(
          (category, index) => `
        <button class="filter-btn${index === 0 ? ' is-active' : ''}" type="button" data-resource-filter="${
            category === 'All' ? 'all' : esc(category)
          }" aria-pressed="${index === 0 ? 'true' : 'false'}">${esc(category)}</button>`
        )
        .join('')}
    </div>

    <div class="resource-list" data-resource-list>
      ${resources
        .map(
          (resource, index) => `
        <a class="resource-row" href="${resource.href}" target="_blank" rel="noopener noreferrer" data-resource data-category="${esc(
            resource.category
          )}" data-reveal>
          <span class="resource-row__index">${String(index + 1).padStart(2, '0')}</span>
          <span class="resource-row__name">${esc(resource.name)}</span>
          <span class="resource-row__note">${esc(resource.note)}</span>
          <span class="resource-row__cat">${esc(resource.category)}</span>
          <span class="resource-row__arrow" aria-hidden="true">${icon('arrow-up-right')}</span>
        </a>`
        )
        .join('')}
    </div>
  </div>
</section>

${contactBand(base)}
`;

  return layout({
    page: 'resources',
    active: 'resources',
    base,
    path: 'resources.html',
    bodyClass: 'page-resources',
    content
  });
};

export const nowPage = () => {
  const base = '';
  const content = `
${pageHero({
  label: 'Now',
  title: 'What I am<br><em>doing now.</em>',
  intro:
    'A hand-written snapshot, not an automated feed. It changes when the work changes. Last updated November 2026.',
  meta: `<span>${esc(site.location)}</span><span>${esc(site.availability)}</span>`,
  base
})}

<section class="section section--now">
  <div class="container">
    <div class="now-grid">
      ${[
        ['Building', now.building],
        ['Learning', now.learning],
        ['Exploring', now.exploring],
        ['Next', now.goals]
      ]
        .map(
          ([title, items], index) => `
        <article class="now-block" data-reveal>
          <div class="now-block__head">
            <span>0${index + 1}</span>
            <h2>${title}</h2>
          </div>
          <ul>
            ${items.map((item) => `<li>${esc(item)}</li>`).join('')}
          </ul>
        </article>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="section section--updates">
  <div class="container split">
    <div class="split__aside">
      ${label('Recent updates')}
      <p class="mono-note">Newest first.<br>No changelog theater.</p>
    </div>
    <div class="split__main">
      <h2 class="statement" data-reveal>The record of <em>what changed.</em></h2>
      <ol class="update-list">
        ${now.updates
          .map(
            (update) => `
          <li data-reveal>
            <span class="update-list__date">${esc(update.date)}</span>
            <p>${esc(update.text)}</p>
          </li>`
          )
          .join('')}
      </ol>
      <a class="text-link" href="journey.html">See the full journey ${icon('arrow')}</a>
    </div>
  </div>
</section>

${contactBand(base)}
`;

  return layout({
    page: 'now',
    active: 'now',
    base,
    path: 'now.html',
    bodyClass: 'page-now',
    content
  });
};

export const contactPage = () => {
  const base = '';
  const content = `
${pageHero({
  label: 'Contact',
  title: 'Start with<br><em>a sentence.</em>',
  intro:
    'A role, a collaboration, a freelance build or a question about a case study. Tell me what you are making and what part is stuck.',
  meta: `<span><span class="status-dot"></span>${esc(site.availability)}</span><span>${esc(site.response)}</span>`,
  base
})}

<section class="section section--contact-page">
  <div class="container contact-layout">
    <div class="contact-aside">
      <div class="contact-block" data-reveal>
        ${label('Direct')}
        <a class="contact-email" href="mailto:${site.email}">${esc(site.email)}</a>
        <button class="copy-btn" type="button" data-copy="${esc(site.email)}">${icon('copy')} <span>Copy email</span></button>
      </div>

      <div class="contact-block" data-reveal>
        ${label('Elsewhere')}
        <ul class="contact-socials">
          ${site.socials
            .filter((social) => social.external)
            .map(
              (social) => `
            <li><a href="${social.href}" target="_blank" rel="noopener noreferrer"><span>${esc(
                social.label
              )}</span><span>${esc(social.handle)} ${icon('arrow-up-right')}</span></a></li>`
            )
            .join('')}
        </ul>
      </div>

      <div class="contact-block" data-reveal>
        ${label('Good reasons to write')}
        <ul class="plain-list">
          ${contact.reasons.map((reason) => `<li>${esc(reason)}</li>`).join('')}
        </ul>
      </div>
    </div>

    <div class="contact-form-wrap" data-reveal>
      <form class="contact-form" data-contact-form novalidate>
        <div class="form-head">
          <p class="section-label">Compose a message</p>
          <p class="form-note">This form opens your email app with the message filled in. Nothing is sent from this page, and nothing is stored.</p>
        </div>

        <div class="form-row">
          <div class="field">
            <label for="contact-name">Your name</label>
            <input id="contact-name" name="name" type="text" autocomplete="name" required aria-describedby="name-error">
            <p class="field__error" id="name-error" data-error-for="name"></p>
          </div>
          <div class="field">
            <label for="contact-email">Your email</label>
            <input id="contact-email" name="email" type="email" autocomplete="email" required aria-describedby="email-error">
            <p class="field__error" id="email-error" data-error-for="email"></p>
          </div>
        </div>

        <div class="field">
          <label for="contact-reason">Reason</label>
          <select id="contact-reason" name="reason">
            ${contact.reasons.map((reason) => `<option>${esc(reason)}</option>`).join('')}
            <option>Something else</option>
          </select>
        </div>

        <div class="field">
          <label for="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows="6" required aria-describedby="message-error"></textarea>
          <p class="field__error" id="message-error" data-error-for="message"></p>
        </div>

        <div class="form-actions">
          <button class="btn btn--primary" type="submit">Open in email app ${icon('arrow')}</button>
          <p class="form-status" data-form-status role="status" aria-live="polite"></p>
        </div>

        <p class="form-privacy">Prefer to write directly? <a href="mailto:${site.email}">${esc(site.email)}</a></p>
      </form>

      <div class="contact-include">
        <p class="section-label">A useful message includes</p>
        <ul class="plain-list">
          ${contact.include.map((item) => `<li>${esc(item)}</li>`).join('')}
        </ul>
      </div>
    </div>
  </div>
</section>
`;

  return layout({
    page: 'contact',
    active: 'contact',
    base,
    path: 'contact.html',
    bodyClass: 'page-contact',
    content
  });
};

export const notFoundPage = () => {
  const base = '';
  const content = `
<section class="notfound">
  <div class="container">
    <div class="notfound__meta">
      <span class="section-label">Error 404</span>
      <span class="mono-note">The page is not here.</span>
    </div>
    <p class="notfound__code" aria-hidden="true">404</p>
    <h1 class="notfound__title">This page<br><em>does not exist.</em></h1>
    <p class="notfound__body">The link may be old, mistyped or never published. The work is still where you left it.</p>
    <div class="notfound__actions">
      <a class="btn btn--primary" href="index.html">Back home ${icon('arrow')}</a>
      <a class="btn btn--ghost" href="projects/">See the work</a>
      <button class="btn btn--ghost" type="button" data-open-palette>Search the site ${icon('search')}</button>
    </div>
    <div class="notfound__links">
      <a href="about.html">About</a>
      <a href="journal.html">Journal</a>
      <a href="contact.html">Contact</a>
      <a href="lab.html">Lab</a>
    </div>
  </div>
</section>
`;

  return layout({
    page: 'notFound',
    active: '',
    base,
    path: '404.html',
    bodyClass: 'page-404',
    content,
    noindex: true
  });
};

export const resumePage = () => {
  const base = '';
  const content = `
<section class="resume-page">
  <div class="container">
    <div class="resume-actions">
      <a class="text-link" href="index.html">${icon('arrow-left')} Back to portfolio</a>
      <button class="btn btn--ghost btn--small" type="button" data-print>Print or save as PDF</button>
    </div>

    <article class="resume-sheet">
      <header class="resume-head">
        <p class="section-label">Curriculum vitae, kept short</p>
        <h1>Rohan<br>Kumar</h1>
        <p class="resume-role">Developer and creative technologist. I turn ideas into working products.</p>
        <div class="resume-contact">
          <a href="mailto:${site.email}">${esc(site.email)}</a>
          <a href="https://github.com/RohanKodesss" target="_blank" rel="noopener noreferrer">github.com/RohanKodesss</a>
          <a href="https://www.linkedin.com/in/rohan-kodess" target="_blank" rel="noopener noreferrer">linkedin.com/in/rohan-kodess</a>
          <span>${esc(site.location)}</span>
        </div>
      </header>

      <section class="resume-section">
        <h2>Profile</h2>
        <p>Developer building useful web products from the first sketch to the live URL. I work across the interface, the API and the deployment, with a bias toward small scope, honest states and evidence over claims.</p>
      </section>

      <section class="resume-section">
        <h2>Selected work</h2>
        ${projects
          .slice(0, 5)
          .map(
            (project) => `
          <div class="resume-job">
            <div class="resume-job__head">
              <h3>${esc(project.title)}</h3>
              <span>${esc(project.year)} · ${esc(project.role)}</span>
            </div>
            <p>${esc(project.summary)}</p>
            <p class="resume-job__tags">${project.stack.map((item) => esc(item)).join(' · ')}</p>
            <p class="resume-job__links">
              <a href="${base}projects/${project.slug}/">Case study</a>
              ${project.links?.live ? ` · <a href="${project.links.live}" target="_blank" rel="noopener noreferrer">Live</a>` : ''}
              ${project.links?.repo ? ` · <a href="${project.links.repo}" target="_blank" rel="noopener noreferrer">Source</a>` : ''}
            </p>
          </div>`
          )
          .join('')}
      </section>

      <div class="resume-columns">
        <section class="resume-section">
          <h2>Toolkit</h2>
          <ul class="plain-list">
            <li>Python, JavaScript, TypeScript, SQL</li>
            <li>React, Vite, plain HTML and CSS</li>
            <li>Flask, Express, REST APIs</li>
            <li>PostgreSQL, MongoDB, SQLite</li>
            <li>Vercel, Cloudflare Workers, Git</li>
          </ul>
        </section>

        <section class="resume-section">
          <h2>How I work</h2>
          <ul class="plain-list">
            <li>Keep the first version narrow enough to finish.</li>
            <li>Design the empty, loading and error states.</li>
            <li>Write down what is not built.</li>
            <li>Test the claim, not the demo.</li>
          </ul>
        </section>
      </div>

      <section class="resume-section">
        <h2>Availability</h2>
        <p>${esc(site.availability)}. Open to product roles, collaborations and focused freelance builds. Fastest way to reach me is email: <a href="mailto:${site.email}">${esc(site.email)}</a>.</p>
      </section>

      <footer class="resume-foot">
        <span>${esc(site.fullName)} · ${esc(site.location)}</span>
        <span>Updated ${esc(site.updated)}</span>
      </footer>
    </article>
  </div>
</section>
`;

  return layout({
    page: 'resume',
    active: 'resume',
    base,
    path: 'resume.html',
    bodyClass: 'page-resume',
    content,
    noindex: false
  });
};

export const articlePage = (article) => {
  const base = '../';
  const path = `journal/${article.slug}.html`;
  const related = article.related
    .map((slug) => articles.find((item) => item.slug === slug))
    .filter(Boolean);

  const body = article.content
    .map((block) => {
      if (block.type === 'h2') return `<h2>${esc(block.text)}</h2>`;
      if (block.type === 'quote') return `<blockquote><p>${esc(block.text)}</p></blockquote>`;
      return `<p>${esc(block.text)}</p>`;
    })
    .join('');

  const content = `
<article class="article">
  <div class="container container--article">
    <header class="article__head">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="${base}index.html">Home</a>
        <span aria-hidden="true">/</span>
        <a href="${base}journal.html">Journal</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">${esc(article.category)}</span>
      </nav>
      <div class="article__meta">
        <span>${esc(article.displayDate)}</span>
        <span>${esc(article.reading)}</span>
        <span>${esc(article.category)}</span>
      </div>
      <h1>${esc(article.title)}</h1>
      <p class="article__excerpt">${esc(article.excerpt)}</p>
      <div class="article__byline">
        <span class="article__avatar" aria-hidden="true">R</span>
        <div><strong>${esc(site.fullName)}</strong><span>${esc(site.role)}</span></div>
      </div>
    </header>

    <div class="article__body">
      ${body}
    </div>

    <footer class="article__foot">
      <div class="article__tags">${tagList(article.tags)}</div>
      <div class="article__share">
        <span class="section-label">Share</span>
        <button class="copy-btn" type="button" data-copy-link>${icon('copy')} <span>Copy link</span></button>
        <a class="text-link" href="mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(
    `${site.url}/${path}`
  )}">Email ${icon('arrow-up-right')}</a>
      </div>
    </footer>
  </div>
</article>

<section class="section section--related-articles">
  <div class="container">
    ${sectionHead({ label: 'Keep reading', title: 'More from the journal' })}
    <div class="related-articles">
      ${related
        .map(
          (item) => `
        <a class="related-article" href="${base}journal/${item.slug}.html">
          <span class="related-article__meta">${esc(item.category)} · ${esc(item.reading)}</span>
          <span class="related-article__title">${esc(item.title)}</span>
          <span class="related-article__excerpt">${esc(item.excerpt)}</span>
          <span class="related-article__arrow">${icon('arrow')}</span>
        </a>`
        )
        .join('')}
    </div>
  </div>
</section>
`;

  return layout({
    page: 'journal',
    active: 'journal',
    base,
    path,
    bodyClass: 'page-article',
    content,
    ogType: 'article',
    title: article.title,
    description: article.excerpt,
    structuredData: structuredArticle(article, path)
  });
};

export const caseStudyPage = (project) => {
  const base = '../../';
  const path = `projects/${project.slug}/`;
  const meta = [
    ['Role', project.role],
    ['Year', project.year],
    ['Status', project.status],
    ['Stack', project.stack.join(', ')]
  ];

  const linkRow = [
    project.links?.live
      ? `<a class="btn btn--primary btn--small" href="${project.links.live}" target="_blank" rel="noopener noreferrer">Visit live ${icon(
          'arrow-up-right'
        )}</a>`
      : '',
    project.links?.repo
      ? `<a class="btn btn--ghost btn--small" href="${project.links.repo}" target="_blank" rel="noopener noreferrer">View source ${icon(
          'arrow-up-right'
        )}</a>`
      : ''
  ]
    .filter(Boolean)
    .join('');

  const sections = [
    {
      id: 'problem',
      label: '01 / Problem',
      title: 'The problem',
      body: `<p class="case-lead">${esc(project.problem)}</p>`
    },
    {
      id: 'objectives',
      label: '02 / Objectives',
      title: 'What it had to do',
      body: `<ul class="number-list">${project.objectives
        .map(
          (item, index) => `<li><span>0${index + 1}</span><p>${esc(item)}</p></li>`
        )
        .join('')}</ul>`
    },
    {
      id: 'contribution',
      label: '03 / Contribution',
      title: 'My part',
      body: `<div class="callout"><p>${esc(project.contribution)}</p></div>`
    },
    {
      id: 'architecture',
      label: '04 / Architecture',
      title: 'How it is put together',
      body: `<ol class="architecture-list">${project.architecture
        .map(
          (item, index) =>
            `<li><span>${String(index + 1).padStart(2, '0')}</span><p>${esc(item)}</p></li>`
        )
        .join('')}</ol>`
    },
    {
      id: 'build',
      label: '05 / Build notes',
      title: 'The parts that mattered',
      body: `<div class="build-grid">${project.implementation
        .map(
          (item) => `
        <article class="build-card">
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.body)}</p>
        </article>`
        )
        .join('')}</div>`
    },
    {
      id: 'challenges',
      label: '06 / Challenges',
      title: 'What was hard',
      body: `<div class="build-grid build-grid--two">${project.challenges
        .map(
          (item) => `
        <article class="build-card">
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.body)}</p>
        </article>`
        )
        .join('')}</div>`
    },
    {
      id: 'decisions',
      label: '07 / Decisions',
      title: 'What I chose instead',
      body: `<div class="build-grid build-grid--two">${project.solutions
        .map(
          (item) => `
        <article class="build-card build-card--accent">
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.body)}</p>
        </article>`
        )
        .join('')}</div>`
    },
    {
      id: 'outcomes',
      label: '08 / Outcomes',
      title: 'What it does now',
      body: `<ul class="plain-list plain-list--large">${project.outcomes
        .map((item) => `<li>${esc(item)}</li>`)
        .join('')}</ul>`
    },
    {
      id: 'lessons',
      label: '09 / Lessons',
      title: 'What I would carry forward',
      body: `<ul class="quote-list">${project.lessons
        .map((item) => `<li>${esc(item)}</li>`)
        .join('')}</ul>`
    },
    {
      id: 'limits',
      label: '10 / Limits',
      title: 'What this is not',
      body: `<div class="limits"><ul class="plain-list">${project.limitations
        .map((item) => `<li>${esc(item)}</li>`)
        .join('')}</ul></div>`
    }
  ];

  const content = `
<article class="case">
  <div class="container">
    <nav class="breadcrumb case__crumb" aria-label="Breadcrumb">
      <a href="${base}index.html">Home</a>
      <span aria-hidden="true">/</span>
      <a href="${base}projects/">Projects</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">${esc(project.title)}</span>
    </nav>

    <header class="case__hero">
      <p class="section-label">${esc(project.category)} <span aria-hidden="true">·</span> ${esc(
    project.year
  )} <span aria-hidden="true">·</span> ${esc(project.status)}</p>
      <h1>${esc(project.title)}</h1>
      <div class="case__hero-grid">
        <p class="case__summary">${esc(project.summary)}</p>
        <div class="case__links">${linkRow}</div>
      </div>
      <p class="case__detail">${esc(project.card)}</p>
    </header>

    <dl class="case__meta">
      ${meta
        .map(
          ([key, value]) => `
        <div><dt>${esc(key)}</dt><dd>${esc(value)}</dd></div>`
        )
        .join('')}
    </dl>

    <div class="case__visual">
      ${projectVisual(project, base, { eager: true })}
    </div>

    <div class="case__layout">
      <aside class="case__rail" aria-label="On this page">
        <p class="section-label">On this page</p>
        <nav>
          ${sections
            .map(
              (section) =>
                `<a href="#${section.id}" data-case-link="${section.id}">${esc(section.title)}</a>`
            )
            .join('')}
        </nav>
        <div class="case__rail-foot">
          <span>Written ${esc(site.updated)}</span>
          <button class="copy-btn copy-btn--small" type="button" data-copy-link>${icon(
            'copy'
          )} <span>Copy link</span></button>
        </div>
      </aside>

      <div class="case__body">
        ${sections
          .map(
            (section) => `
        <section class="case-section" id="${section.id}">
          <p class="section-label">${esc(section.label)}</p>
          <h2>${esc(section.title)}</h2>
          ${section.body}
        </section>`
          )
          .join('')}

        <div class="case__end">
          <p class="section-label">End of case study</p>
          <p>${esc(project.summary)}</p>
          <div class="case__end-actions">
            <a class="btn btn--primary" href="${base}contact.html">Talk about this work ${icon('arrow')}</a>
            <a class="btn btn--ghost" href="${base}projects/">All projects</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</article>

${projectPager(project, base)}

${relatedProjects(project.slug, base)}
`;

  return layout({
    page: 'work',
    loader: false,
    active: 'work',
    base,
    path,
    bodyClass: 'page-case',
    content,
    ogType: 'article',
    title: `${project.title} case study`,
    description: project.summary,
    ogImage: project.image ? `${site.url}/${project.image.src}` : '',
    ogImageWidth: project.image ? 1440 : 1200,
    ogImageHeight: project.image ? 1000 : 630,
    structuredData: structuredWork(project, path)
  });
};
