// Rohan content source. Everything user-facing lives here or in the page copy
// modules, so a content edit never means hunting through generated HTML.

export const site = {
  name: 'Rohan',
  fullName: 'Rohan Kumar',
  role: 'Developer and creative technologist',
  location: 'India',
  email: 'rohan922007@gmail.com',
  url: 'https://rohan-zes.run-on.dev',
  statement: 'Building ideas into experiences.',
  intro:
    'I am Rohan, a developer and creative technologist in India. I build useful, thoughtful digital products, from the first sketch to the live URL.',
  shortBio:
    'I work across the interface, the API and the launch. Most of what I build starts as a fuzzy idea and ends as something someone can use.',
  availability: 'Open to work and collaborations',
  response: 'I read everything. I usually reply within a day or two.',
  updated: 'November 2026',
  socials: [
    { label: 'GitHub', handle: 'RohanKodesss', href: 'https://github.com/RohanKodesss', external: true },
    { label: 'LinkedIn', handle: 'rohan-kodess', href: 'https://www.linkedin.com/in/rohan-kodess', external: true },
    { label: 'Instagram', handle: 'rohanzes.core', href: 'https://www.instagram.com/rohanzes.core', external: true },
    { label: 'Email', handle: 'rohan922007@gmail.com', href: 'mailto:rohan922007@gmail.com', external: false }
  ]
};

export const nav = [
  { label: 'Projects', href: 'projects/', key: 'work' },
  { label: 'About', href: 'about.html', key: 'about' },
  { label: 'Expertise', href: 'expertise.html', key: 'expertise' },
  { label: 'Journey', href: 'journey.html', key: 'journey' },
  { label: 'Contact', href: 'contact.html', key: 'contact' }
];

export const moreNav = [
  { label: 'Lab', href: 'lab.html', key: 'lab' },
  { label: 'Journal', href: 'journal.html', key: 'journal' },
  { label: 'Resources', href: 'resources.html', key: 'resources' },
  { label: 'Now', href: 'now.html', key: 'now' },
  { label: 'Résumé', href: 'resume.html', key: 'resume' }
];

export const pages = {
  home: {
    title: 'Rohan: developer and creative technologist',
    description:
      'Rohan is a developer and creative technologist in India building useful, thoughtful digital products from first sketch to live URL.'
  },
  about: {
    title: 'About',
    description:
      'Who Rohan is, how he works, what he is learning, and the kind of products he wants to build next.'
  },
  work: {
    title: 'Projects',
    description:
      'Selected projects by Rohan: Ghost Data, SmartPill, Lurkr, RepoQuest, Inkloom and BillNest, with case studies and source links.'
  },
  expertise: {
    title: 'Expertise',
    description:
      'The languages, frameworks, data stores, AI tools and deployment platforms Rohan actually uses, grouped by the work they do.'
  },
  journey: {
    title: 'Journey',
    description:
      'A build record: hackathons, shipped products, experiments and the milestones that led to the current body of work.'
  },
  lab: {
    title: 'Lab',
    description:
      'Experiments, prototypes and small utilities from Rohan, with an honest status on each one.'
  },
  journal: {
    title: 'Journal',
    description:
      'Notes on building software: evidence, interfaces, small tools and the decisions behind them.'
  },
  resources: {
    title: 'Resources',
    description:
      'A short, curated list of documentation, design references, learning paths and tools worth keeping close.'
  },
  now: {
    title: 'Now',
    description:
      'What Rohan is building, learning and exploring right now, updated by hand.'
  },
  contact: {
    title: 'Contact',
    description:
      'Start a conversation with Rohan about a role, a collaboration, a freelance project or a specific build.'
  },
  notFound: {
    title: 'Page not found',
    description: 'This page does not exist. Head back to the work or the home page.'
  },
  resume: {
    title: 'Résumé',
    description: 'A short, printable résumé for Rohan Kumar.'
  }
};

export const projects = [
  {
    slug: 'ghost-data',
    title: 'Ghost Data',
    category: 'AI and data',
    year: '2026',
    role: 'Lead architect',
    status: 'Hackathon build',
    featured: true,
    order: 1,
    summary:
      'A deletion-audit pipeline that checks whether personal data is actually gone, not just marked deleted.',
    card:
      'Built solo during a 24-hour hackathon, Ghost Data follows a request through identity resolution, evidence parsing, state reconstruction and rule-based review. It compares workflow claims with records from databases, logs and archived files, then returns a status with evidence-linked findings and ordered remediation and verification steps.',
    tags: ['Python', 'SQLite', 'Rules engine', 'AI-assisted'],
    image: null,
    diagram: 'ghost',
    links: {},
    problem:
      'A deletion workflow can report complete while data survives in replicas, logs, support attachments, exports, search indexes, archives and backups. The audit has to prove the current state, not trust the workflow.',
    objectives: [
      'Decide whether each request actually authorizes deletion.',
      'Resolve current and historical identifiers, including old email hashes.',
      'Inspect SQL, JSON, logs, text, PDF and image evidence up to the audit timestamp.',
      'Return COMPLETE, INCOMPLETE or NOT_APPLICABLE with ordered remediation and verification steps.'
    ],
    contribution:
      'Lead architect in a 24-hour solo hackathon. I designed the 9-stage pipeline, the rule set and the output contract, and directed the AI-assisted implementation.',
    architecture: [
      'Ingest and validate the request, identity and activity tables.',
      'Resolve current and historical identifiers, including SHA-256 email hashes.',
      'Parse multi-modal evidence: SQL snapshots, JSON bundles, logs, text, PDF and images.',
      'Reconstruct the state of each resource at audit_at, including replication drift.',
      'Apply 15 deletion, retention and tombstone rules.',
      'Decide status from four conditions, then compile findings, remediation and verification.',
      'Serialize and validate exactly one output row per request.'
    ],
    stack: ['Python', 'SQLite in-memory', 'Regex and logfmt', 'SHA-256 identity matching', 'AI-assisted development'],
    implementation: [
      {
        title: 'In-memory SQL replay',
        body:
          'Every SQL snapshot runs inside SQLite :memory: so primary and failover tables can be compared without writing target data to disk.'
      },
      {
        title: 'Trace-aware log correlation',
        body:
          'Support logs split lookup keys and resource IDs across lines. Grouping by trace_id before extraction recovered records that line-by-line parsing missed.'
      },
      {
        title: 'Historical identity graph',
        body:
          'Audit-log email changes are converted to SHA-256 hashes so analytics and search logs indexed by old identifiers still resolve to the same user.'
      },
      {
        title: 'Deterministic step compiler',
        body:
          'Findings, remediation and verification are ordered by phase, operation, system_id and resource_id, so the same case always produces the same sequence.'
      }
    ],
    challenges: [
      {
        title: 'Reported success is not evidence',
        body:
          'Workflow rows marked SUCCESS were contradicted by replica snapshots. The pipeline treats workflow claims as claims, not proof.'
      },
      {
        title: 'Tombstones can still leak PII',
        body:
          'Policy allows an internal stable reference to remain, but direct identifiers must be redacted. The rule engine separates the two.'
      },
      {
        title: 'Opt-outs are not deletion requests',
        body:
          'Marketing opt-outs and access requests must return NOT_APPLICABLE with no remediation steps.'
      }
    ],
    solutions: [
      {
        title: 'Evidence first',
        body:
          'Each finding cites an evidence ID and a reconstructed state. Remediation and future verification steps carry an empty evidence ID by contract.'
      },
      {
        title: 'Rule 15 split',
        body:
          'Stable internal references are preserved. Name, email and phone in a tombstone trigger REPORT_EXPOSED_PII and REDACT_RECORD.'
      },
      {
        title: 'Authorization gate',
        body:
          'Intent is classified before any system inspection, so a non-deletion request never produces destructive steps.'
      }
    ],
    outcomes: [
      '518 requests processed in one run, about 1.4 seconds.',
      '100% status accuracy on the 32 public sample cases.',
      '100% field accuracy for phase, system_id, resource_id and operation on the sample benchmark.',
      '70.74% step-level F1 and 6.25% exact sequence match on the sample benchmark. That is where the next iteration would focus.'
    ],
    lessons: [
      'A status label is a claim. Evidence is the product.',
      'Deterministic ordering matters as much as classification when another system has to execute the steps.',
      'The honest limitation is the useful one: the prototype was built for a fixed evidence schema and a 24-hour window.'
    ],
    limitations: [
      'Built for the supplied challenge dataset, not a live production data estate.',
      'The sample benchmark is 32 cases. The full 518-case output was not scored against hidden answers.',
      'No public repository or live demo is available for this build.'
    ]
  },
  {
    slug: 'smartpill',
    title: 'SmartPill',
    category: 'Health',
    year: '2026',
    role: 'Contributor, interface',
    status: 'Team build',
    featured: true,
    order: 2,
    summary:
      'A full-stack health workspace for medications, schedules, adherence and records.',
    card:
      'SmartPill brings the daily medication routine into one workspace: review today’s doses, record taken or skipped medication, check schedules and adherence, and keep health records nearby. I contributed to the interface in a team build, including its medication flows and offline fallback for previously available data.',
    tags: ['React 19', 'Express', 'MongoDB', 'JWT'],
    image: {
      src: 'assets/img/projects/smartpill.jpg',
      alt: 'SmartPill dashboard showing today\'s medications, adherence and a health overview.',
      caption: 'The SmartPill dashboard, captured from the local build with demo data.'
    },
    diagram: null,
    links: {},
    problem:
      'Medication routines and health records are scattered across alarms, notes, paper and messaging apps. A patient needs one place to see today\'s doses, record what happened and keep the paperwork close.',
    objectives: [
      'Make today\'s medication list obvious.',
      'Record taken, skipped and upcoming doses.',
      'Show adherence without judgement.',
      'Keep health records and history in the same workspace.',
      'Stay usable when the API is unavailable.'
    ],
    contribution:
      'Contributor on the interface with the team. I worked within the shared React codebase and the existing API contract. The architecture below describes the build I worked in, not solo work.',
    architecture: [
      'React 19 and Vite frontend, with a component for each workspace view.',
      'Express API exported as a Vercel serverless function.',
      'MongoDB with Mongoose models for users and medications.',
      'JWT authentication in an HttpOnly cookie, with a bearer-token fallback.',
      'localStorage cache for medications and a cached session when the API is unreachable.',
      'Client-side reminder timer and browser notification permission flow.'
    ],
    stack: ['React 19', 'Vite 8', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'bcrypt', 'Vercel'],
    implementation: [
      {
        title: 'Auth before workspace',
        body:
          'The app checks /api/auth/me on load, then falls back to a cached user if the backend cannot be reached. The workspace stays protected, but a demo session can survive a cold API.'
      },
      {
        title: 'API first, local second',
        body:
          'Medication reads try the API, then the user-scoped localStorage key, then a small seed set. Writes update state and the local cache, so the dashboard does not go blank when the network does.'
      },
      {
        title: 'One workspace, many views',
        body:
          'Dashboard, medications, history, schedule, adherence, health records, notifications and settings share a sidebar and a top bar. Each view owns its data shape and its empty state.'
      },
      {
        title: 'Visible adherence',
        body:
          'The dashboard turns the medication list into a daily percentage and a next-dose card, with taken and upcoming states on each row.'
      }
    ],
    challenges: [
      {
        title: 'Auth and offline in one app',
        body:
          'A protected workspace and an offline fallback pull in opposite directions. The compromise is a cached session and user-scoped local data, bounded to one browser.'
      },
      {
        title: 'Health data is sensitive',
        body:
          'The build uses JWT cookies and bcrypt hashing, but the local cache still contains medication data. That trade-off belongs in the product copy, not only in the code.'
      },
      {
        title: 'Notifications need an open tab',
        body:
          'Browser notifications are reliable only while the page or installed app is running. The interface should say that instead of implying a closed-tab alarm.'
      }
    ],
    solutions: [
      {
        title: 'Scoped cache keys',
        body:
          'Medication cache keys include the user id, so two accounts on one browser do not read each other\'s list.'
      },
      {
        title: 'Graceful degradation',
        body:
          'Every API call has a local path. The app shows the last known state rather than an error screen.'
      },
      {
        title: 'Honest status',
        body:
          'Taken, upcoming and completed are explicit row states. The dashboard does not invent a streak or a clinical claim.'
      }
    ],
    outcomes: [
      'A working multi-view health workspace with auth, medication CRUD, schedule, adherence and records.',
      'A dashboard that stays readable on a laptop and a phone.',
      'A clear list of what a production version still needs: encrypted local storage, a retention policy and a real notification service.'
    ],
    lessons: [
      'In health products, the empty state and the error state are part of the product.',
      'Offline support is a data-model decision, not a checkbox.',
      'Contributing to a shared codebase means reading first and changing less.'
    ],
    limitations: [
      'The public deployment is no longer online.',
      'The repository is not public.',
      'I was a contributor on the interface, not the owner of the backend architecture.'
    ]
  },
  {
    slug: 'lurkr',
    title: 'Lurkr',
    category: 'Security',
    year: '2026',
    role: 'Solo builder',
    status: 'Live',
    featured: true,
    order: 3,
    summary:
      'One scan for URL phishing, SSL, breach exposure and browser version.',
    card:
      'Lurkr combines URL pattern checks, TLS certificate inspection, an email breach lookup and a browser-version check in one scan. Each module can fail independently, and the result explains the reason behind its fixed 0–100 score. Recent scans stay in a capped in-memory list by default rather than becoming a permanent account history.',
    tags: ['Python', 'Flask', 'JavaScript', 'Security'],
    image: {
      src: 'assets/img/projects/lurkr.jpg',
      alt: 'The Lurkr home page with a security scanner and four live signal panels.',
      caption: 'Lurkr, live at lurkr-bsr.vercel.app.'
    },
    diagram: null,
    links: {
      live: 'https://lurkr-bsr.vercel.app',
      repo: 'https://github.com/RohanKodesss/Lurkr'
    },
    problem:
      'Checking digital safety usually means juggling separate tools for URLs, breaches, certificates and browser updates. Most people skip it.',
    objectives: [
      'Put four checks behind one form.',
      'Explain each finding in plain language.',
      'Keep scan history ephemeral by default.',
      'Fail one module without failing the whole scan.'
    ],
    contribution: 'Solo builder: product, Flask backend, checks, scoring and interface.',
    architecture: [
      'Vanilla HTML, CSS and JavaScript frontend with no build step.',
      'Flask route POST /check orchestrates the modules.',
      'URL checks use regex heuristics and TLS certificate inspection.',
      'Email checks query XposedOrNot with a timeout and a fallback.',
      'Browser check compares the client version against a benchmark.',
      'Score engine applies fixed deductions from 100.',
      'Recent scans live in a collections.deque in RAM; SQLite is optional.'
    ],
    stack: ['Python', 'Flask', 'JavaScript', 'XposedOrNot API', 'SQLite', 'Vercel'],
    implementation: [
      {
        title: 'Independent modules',
        body:
          'Each check is wrapped so a slow breach API or a failed certificate lookup returns unavailable instead of breaking the request.'
      },
      {
        title: 'Explainable score',
        body:
          'The score starts at 100 and subtracts fixed amounts for phishing patterns, invalid certificates, HTTP, breach exposure and outdated browsers. The deductions are visible.'
      },
      {
        title: 'Privacy-first history',
        body:
          'The default history is an in-memory deque capped at 20 scans. It disappears on restart or when the user flushes it.'
      }
    ],
    challenges: [
      {
        title: 'False confidence',
        body:
          'A clean score can read as a guarantee. The interface has to frame the result as a set of checks, not a verdict.'
      },
      {
        title: 'External API latency',
        body:
          'The breach lookup is the slowest and least predictable module. A timeout and a neutral score contribution keep the rest of the scan useful.'
      },
      {
        title: 'Evidence next to the score',
        body:
          'The first version summarised too much. The useful version puts the reason and the fix beside each check.'
      }
    ],
    solutions: [
      {
        title: 'Per-check reasons',
        body:
          'Every result carries a status, a reason and a recommendation, so the score is inspectable.'
      },
      {
        title: 'Graceful fallback',
        body:
          'A failed module reports unavailable and contributes zero deductions rather than a false positive.'
      },
      {
        title: 'Explicit privacy copy',
        body:
          'The interface says the cache is in RAM and flushable, instead of implying that nothing is stored.'
      }
    ],
    outcomes: [
      'Live at lurkr-bsr.vercel.app.',
      'A single scan returns four checks and a 0 to 100 score.',
      'The code and the API contract are public.'
    ],
    lessons: [
      'A security tool has to show its work.',
      'The privacy story is part of the interface.',
      'A narrow rule-based tool can be more useful than a broad model.'
    ],
    limitations: [
      'The checks are heuristics and external lookups, not a penetration test.',
      'A clean result does not prove a site or an email is safe.',
      'The SQLite history is optional and not a multi-user audit log.'
    ]
  },
  {
    slug: 'repoquest',
    title: 'RepoQuest',
    category: 'AI and data',
    year: '2026',
    role: 'Solo builder',
    status: 'Live',
    featured: false,
    order: 4,
    summary:
      'A public GitHub repository, explored as a short text adventure.',
    card:
      'RepoQuest reads a public repository’s tree, README, dependencies and issues, then turns those facts into rooms, keys, challenges and a short quiz. The map is built deterministically from repository data; optional Gemini narration adds atmosphere but is checked against real paths, with template text available when AI is unavailable.',
    tags: ['Python', 'Flask', 'Gemini', 'JavaScript'],
    image: {
      src: 'assets/img/projects/repoquest.jpg',
      alt: 'The RepoQuest start screen with a repository URL field and a Check Repo button.',
      caption: 'RepoQuest, live at repoquestt.vercel.app.'
    },
    diagram: null,
    links: {
      live: 'https://repoquestt.vercel.app',
      repo: 'https://github.com/RohanKodesss/Repoquest'
    },
    problem:
      'Joining an unfamiliar codebase is slow. A file tree does not explain where to start, and a general model can invent files that do not exist.',
    objectives: [
      'Turn real repository facts into a playable map.',
      'Keep the model out of the facts.',
      'Validate every repository name in the narration.',
      'Stay playable when the model is unavailable.'
    ],
    contribution:
      'Solo builder: parser, map builder, Flask API, narration validation, quizzes and interface.',
    architecture: [
      'Flask app with POST /api/check and POST /api/start.',
      'GitHub API fetch for metadata, tree, README, issues and dependencies.',
      'Deterministic map builder turns folders into rooms, dependencies into keys and issues into monsters.',
      'Gemini narration is optional; every path-like name is checked against the real repository.',
      'Quiz builder uses map facts.',
      'Server cache stores maps only; progress lives in the browser.'
    ],
    stack: ['Python', 'Flask', 'Gemini', 'GitHub API', 'JavaScript', 'Vercel'],
    implementation: [
      {
        title: 'Facts before narration',
        body:
          'The map is built by code. The model receives the map and adds atmosphere; it does not decide which rooms exist.'
      },
      {
        title: 'Narration validation',
        body:
          'Backticked and path-like names in the generated text are checked against the repository. A failed validation falls back to template text.'
      },
      {
        title: 'Useful failure modes',
        body:
          'Invalid URLs, private repositories, tiny repositories, rate limits and network failures each get a clear message.'
      }
    ],
    challenges: [
      {
        title: 'Hallucinated paths',
        body:
          'A convincing sentence that mentions a file which does not exist is worse than no sentence. Validation is the feature.'
      },
      {
        title: 'Cold starts',
        body:
          'Serverless instances lose their cache. Bundled demo maps keep the first run readable, and a fresh instance can rebuild on demand.'
      },
      {
        title: 'Scope',
        body:
          'A dungeon can grow faster than the value it adds. The first room has to load quickly and teach the loop.'
      }
    ],
    solutions: [
      {
        title: 'Deterministic map',
        body:
          'Rooms, keys, monsters and the boss come from repository data, so the map is checkable.'
      },
      {
        title: 'Safe fallback',
        body:
          'If Gemini is missing or the narration fails validation, the game still runs with template text.'
      },
      {
        title: 'Browser-owned progress',
        body:
          'Score, inventory and room progress stay in the browser. The server cache is not a session database.'
      }
    ],
    outcomes: [
      'Live at repoquestt.vercel.app.',
      'A playable onboarding flow with rooms, keys, quizzes and a boss.',
      'The repository is public.'
    ],
    lessons: [
      'The model is the narrator, not the source of truth.',
      'A demo needs a fast first room more than a large map.',
      'Failure states are part of the product.'
    ],
    limitations: [
      'The experience is a short onboarding adventure, not a full game.',
      'AI narration depends on an optional Gemini key.',
      'Repository data is limited by the public GitHub API and its rate limits.'
    ]
  },
  {
    slug: 'inkloom',
    title: 'Inkloom',
    category: 'AI and data',
    year: '2026',
    role: 'Founder and solo builder',
    status: 'Early access',
    featured: false,
    order: 5,
    summary:
      'Specialised models for logo construction, with the platform built before generation goes live.',
    card:
      'Inkloom is an early-access platform for a more structured approach to logo creation, centered on brand constraints, typography and symbol construction. The application, accounts, access codes, credit ledger and operations tooling are in place; logo generation remains disabled and is clearly marked as not live.',
    tags: ['TypeScript', 'React Router', 'Postgres', 'Cloudflare'],
    image: {
      src: 'assets/img/projects/inkloom.jpg',
      alt: 'The Inkloom home page, headlined Logos, built the way designers build them.',
      caption: 'Inkloom early access at inkloom.art. Generation is not live yet.'
    },
    diagram: null,
    links: {
      live: 'https://inkloom.art',
      repo: 'https://github.com/RohanKodesss/inkloom'
    },
    problem:
      'General image models produce logo-shaped images without construction rules, clear space or a one-colour version. A designer needs a mark that can be explained and reproduced.',
    objectives: [
      'Turn a business description into concrete brand constraints.',
      'Construct letterforms and symbols under rules.',
      'Produce lockups and clear-space guidance.',
      'Be explicit about what is not live yet.'
    ],
    contribution: 'Founder and solo builder. I built the product, the platform and the launch.',
    architecture: [
      'Cloudflare Workers serve the application and API from one origin.',
      'Postgres stores accounts, credits and access codes.',
      'React Router application with a first-party session cookie.',
      'Credit ledger and access-code redemption with a concurrency test.',
      'Backups are restore-tested; alerting is paired.',
      'Generation sits behind feature flags that default to off.'
    ],
    stack: ['TypeScript', 'React Router', 'Postgres', 'Cloudflare Workers'],
    implementation: [
      {
        title: 'Platform before model',
        body:
          'Accounts, auth, credits, access codes, operations and backups run today. Generation does not. Every page says so.'
      },
      {
        title: 'One origin',
        body:
          'Serving the app and API together makes the session cookie first-party and removes cross-origin handling.'
      },
      {
        title: 'Redemption under load',
        body:
          'The test that matters fires 25 simultaneous redemptions of one code and asserts exactly one redemption, one ledger entry and one balance.'
      }
    ],
    challenges: [
      {
        title: 'The temptation to imply',
        body:
          'An early-access product can look live before it is. The copy and the feature flags have to agree.'
      },
      {
        title: 'Data integrity',
        body:
          'Credits are money-like. Redemption and ledger writes need to be atomic.'
      },
      {
        title: 'Operational honesty',
        body:
          'Backups that are taken but never restored are not backups. The restore path is part of the build.'
      }
    ],
    solutions: [
      {
        title: 'Explicit status',
        body:
          'The site says generation is not live and credits are reserved, not spendable.'
      },
      {
        title: 'Flags off by default',
        body:
          'A feature that does not exist cannot be switched on from the console.'
      },
      {
        title: 'Restore-tested backups',
        body:
          'The deployment path refuses to migrate a database whose identity has not been confirmed.'
      }
    ],
    outcomes: [
      'Early access is open at inkloom.art.',
      'The platform, auth, credit ledger and operations console run today.',
      'The source is public for audit.'
    ],
    lessons: [
      'Do not let the landing page get ahead of the product.',
      'Money-like systems need concurrency tests, not optimism.',
      'Saying what is not built buys trust.'
    ],
    limitations: [
      'Logo generation is not live yet.',
      'The repository is published for audit, not as a distribution.',
      'Operational documentation is intentionally kept internal.'
    ]
  },
  {
    slug: 'billnest',
    title: 'BillNest',
    category: 'Tools',
    year: '2026',
    role: 'Solo builder',
    status: 'Source only',
    featured: false,
    order: 6,
    summary:
      'A small bill management system for creating bills, tracking dues and seeing what is left.',
    card:
      'BillNest keeps bill details, customer and item information, payment status and outstanding dues in a small Flask and SQLite dashboard. Paid and unpaid states are explicit, the outstanding total is derived from unpaid bills, and the list can be searched by customer or item. It is a public source project without a hosted demo or multi-user access.',
    tags: ['Python', 'Flask', 'SQLite', 'Bootstrap'],
    image: null,
    diagram: 'billnest',
    links: {
      repo: 'https://github.com/RohanKodesss/BillNest-'
    },
    problem:
      'Small businesses keep the same three numbers in four places. A bill, a payment status and an outstanding total should live together.',
    objectives: [
      'Create a bill with customer, item and amount.',
      'Track paid and unpaid status.',
      'Show outstanding dues.',
      'Search a bill by customer or item.'
    ],
    contribution: 'Solo builder.',
    architecture: [
      'Flask routes render Jinja templates.',
      'SQLite stores the bill table.',
      'Bootstrap 5 and vanilla JavaScript handle the dashboard and forms.',
      'Server-side validation and a simple summary query.'
    ],
    stack: ['Python', 'Flask', 'SQLite', 'Bootstrap 5', 'JavaScript'],
    implementation: [
      {
        title: 'One bill table',
        body:
          'Bill ID, customer, phone, item, quantity, amount, dates, payment mode and status live in one table. The dashboard is a query over it.'
      },
      {
        title: 'Status, not guesswork',
        body:
          'Paid and unpaid are explicit states. Outstanding is the sum of unpaid amounts, not a separate number to maintain.'
      },
      {
        title: 'Search',
        body:
          'The bill list filters by customer or item so a record can be found without paging through everything.'
      }
    ],
    challenges: [
      {
        title: 'Local file, single user',
        body:
          'SQLite is enough for one person and a demo. It is not a household or multi-tenant database.'
      },
      {
        title: 'Money formatting',
        body:
          'Amounts need consistent rounding and a clear currency. The first version kept it simple and documented the limit.'
      }
    ],
    solutions: [
      {
        title: 'Explicit schema',
        body:
          'The table is documented and the summary is derived, so the data has one source of truth.'
      },
      {
        title: 'Boring stack',
        body:
          'Flask, SQLite and Bootstrap were the fastest path to a working bill flow.'
      }
    ],
    outcomes: [
      'A working bill dashboard with create, search, status and outstanding totals.',
      'The code is public on GitHub.'
    ],
    lessons: [
      'The next version needs a real database and user accounts.',
      'A derived total is easier to trust than a stored one.',
      'A small tool should finish the one flow it promises.'
    ],
    limitations: [
      'Single-user local SQLite database.',
      'No hosted demo.',
      'No authentication or multi-user access control.'
    ]
  }
];

export const featuredProjects = projects.filter((project) => project.featured);

export const expertise = [
  {
    title: 'Languages',
    note: 'The languages I reach for first.',
    items: ['Python', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'SQL']
  },
  {
    title: 'Frontend',
    note: 'Interfaces that stay readable and fast.',
    items: ['React', 'Vite', 'Responsive CSS', 'Accessibility', 'Design systems', 'Browser APIs']
  },
  {
    title: 'Backend',
    note: 'APIs, auth and the shape of the data.',
    items: ['Flask', 'Express', 'REST APIs', 'JWT auth', 'Serverless functions']
  },
  {
    title: 'Data',
    note: 'Storage chosen for the job, not the trend.',
    items: ['PostgreSQL', 'MongoDB', 'Mongoose', 'SQLite', 'localStorage', 'In-memory caches']
  },
  {
    title: 'AI',
    note: 'Applied models with a deterministic shell.',
    items: ['Gemini API', 'Prompt design', 'Narration validation', 'AI-assisted development', 'Evaluation']
  },
  {
    title: 'Ship',
    note: 'From a local build to a live URL.',
    items: ['Git', 'GitHub', 'Vercel', 'Cloudflare Workers', 'Environment configuration']
  }
];

export const principles = [
  {
    title: 'Evidence over claims',
    body:
      'A status label is not proof. Whether it is a deletion audit or a project card, the useful version shows the evidence next to the conclusion.'
  },
  {
    title: 'The interface is part of the architecture',
    body:
      'Loading, empty and error states are not decoration added at the end. They are where the product either keeps its promise or breaks it.'
  },
  {
    title: 'Small tools, finished',
    body:
      'A narrow tool that completes one flow is more valuable than a broad prototype with six half-finished screens.'
  },
  {
    title: 'Say what is not built',
    body:
      'Early access is not live. A demo is not production. Being precise about the boundary is part of the craft.'
  }
];

export const journey = [
  {
    year: '2026',
    era: '2026',
    date: 'October 2026',
    title: 'Ghost Data',
    role: 'Lead architect, 24-hour solo hackathon',
    body:
      'Designed a 9-stage deletion-audit pipeline for HackerRank Orchestrate. The build processed 518 requests, reconstructed identity across systems and returned ordered remediation steps.',
    link: { label: 'Read the case study', href: 'projects/ghost-data/' },
    tags: ['Python', 'SQLite', 'Rules engine']
  },
  {
    year: '2026',
    era: '2026',
    date: 'Team build',
    title: 'SmartPill',
    role: 'Contributor, interface',
    body:
      'Worked on the interface of a full-stack health workspace with medications, schedules, adherence, records and an offline fallback.',
    link: { label: 'Read the case study', href: 'projects/smartpill/' },
    tags: ['React', 'Express', 'MongoDB']
  },
  {
    year: '2026',
    era: '2026',
    date: 'Solo build',
    title: 'Lurkr',
    role: 'Solo builder',
    body:
      'Built a four-check security scanner with a plain-language score and a privacy-first in-memory history. Live and public.',
    link: { label: 'Read the case study', href: 'projects/lurkr/' },
    tags: ['Python', 'Flask', 'Security']
  },
  {
    year: '2026',
    era: '2026',
    date: 'Solo build',
    title: 'RepoQuest',
    role: 'Solo builder',
    body:
      'Turned public GitHub repositories into short, playable onboarding adventures. The map is deterministic; the model only narrates.',
    link: { label: 'Read the case study', href: 'projects/repoquest/' },
    tags: ['Python', 'Gemini', 'GitHub API']
  },
  {
    year: '2026',
    era: '2026',
    date: 'Solo build',
    title: 'BillNest',
    role: 'Solo builder',
    body:
      'Built a small bill management system with Flask, SQLite and a dashboard for dues, status and search.',
    link: { label: 'Read the case study', href: 'projects/billnest/' },
    tags: ['Flask', 'SQLite']
  },
  {
    year: '2026',
    era: '2026',
    date: 'Founder build',
    title: 'Inkloom',
    role: 'Founder and solo builder',
    body:
      'Built the platform for specialised logo models: accounts, credits, access codes, operations and restore-tested backups. Generation is not live yet.',
    link: { label: 'Read the case study', href: 'projects/inkloom/' },
    tags: ['TypeScript', 'Postgres', 'Cloudflare']
  },
  {
    year: 'Earlier',
    era: 'earlier',
    date: 'Earlier',
    title: 'Small experiments',
    role: 'Learning in public',
    body:
      'Cashflow Compass, a movie review classifier and a long trail of HackerRank practice. Smaller builds, mostly to answer a question I had.',
    link: { label: 'See the Lab', href: 'lab.html' },
    tags: ['Python', 'Data', 'Practice']
  },
  {
    year: 'Now',
    era: 'now',
    date: 'Now',
    title: 'Looking for the next build',
    role: 'Open to work and collaborations',
    body:
      'Deepening React and Postgres, exploring applied AI, and looking for a team or a collaboration where I can build end to end.',
    link: { label: 'What I am doing now', href: 'now.html' },
    tags: ['Open to work']
  }
];

export const lab = [
  {
    slug: 'ghost-data',
    title: 'Ghost Data',
    status: 'Completed',
    category: 'AI and data',
    year: '2026',
    body: 'A 24-hour deletion-audit pipeline. 518 cases, 9 stages, one deterministic output contract.',
    href: 'projects/ghost-data/',
    tags: ['Python', 'SQLite']
  },
  {
    slug: 'genius-idiot',
    title: 'Genius Idiot',
    status: 'Live',
    category: 'Product',
    year: '2026',
    body: 'A study tracker where a missed day never becomes overdue debt. React, Supabase, a rolling queue and a public landing page.',
    href: 'https://genius-idiot.vercel.app',
    external: true,
    tags: ['React', 'Supabase', 'Tailwind']
  },
  {
    slug: 'repoquest',
    title: 'RepoQuest',
    status: 'Live',
    category: 'AI and data',
    year: '2026',
    body: 'A GitHub repository as a text adventure. Deterministic map, optional narration, validated names.',
    href: 'projects/repoquest/',
    tags: ['Python', 'Gemini']
  },
  {
    slug: 'lurkr',
    title: 'Lurkr',
    status: 'Live',
    category: 'Security',
    year: '2026',
    body: 'Four security checks behind one form, with a score you can inspect and a RAM-only history.',
    href: 'projects/lurkr/',
    tags: ['Flask', 'Security']
  },
  {
    slug: 'smartpill',
    title: 'SmartPill',
    status: 'Team build',
    category: 'Health',
    year: '2026',
    body: 'A multi-view medication and health workspace with auth and an offline fallback.',
    href: 'projects/smartpill/',
    tags: ['React', 'Express']
  },
  {
    slug: 'inkloom',
    title: 'Inkloom',
    status: 'Early access',
    category: 'AI and data',
    year: '2026',
    body: 'Specialised logo models. The platform is live; generation is not.',
    href: 'projects/inkloom/',
    tags: ['TypeScript', 'Postgres']
  },
  {
    slug: 'billnest',
    title: 'BillNest',
    status: 'Source only',
    category: 'Tools',
    year: '2026',
    body: 'A Flask and SQLite bill dashboard. The next version needs a real database and accounts.',
    href: 'projects/billnest/',
    tags: ['Flask', 'SQLite']
  },
  {
    slug: 'cashflow-compass',
    title: 'Cashflow Compass',
    status: 'Archived',
    category: 'Experiment',
    year: 'Earlier',
    body: 'A personal finance experiment built to answer a question about where the money actually goes.',
    href: null,
    external: false,
    tags: ['Python']
  },
  {
    slug: 'movie-review',
    title: 'Movie Review',
    status: 'Archived',
    category: 'Experiment',
    year: 'Earlier',
    body: 'A genre and review classifier in Python. A first pass at text classification.',
    href: null,
    external: false,
    tags: ['Python', 'Data']
  }
];

export const articles = [
  {
    slug: 'evidence-over-claims',
    title: 'What a 24-hour deletion audit taught me about evidence',
    excerpt:
      'A deletion workflow can say complete while the data is still there. The lesson was not about models. It was about proof.',
    category: 'Engineering',
    date: '2026-10-25',
    displayDate: '25 October 2026',
    reading: '8 min read',
    tags: ['Ghost Data', 'AI', 'Data'],
    related: ['interface-is-architecture', 'small-tools-sharp-edges'],
    content: [
      {
        type: 'p',
        text:
          'The brief for Ghost Data was simple to say and hard to prove: build an agent that checks whether a user\'s personal data was actually deleted. A workflow may report complete while records survive in a replica, a support attachment, a search index, an export, a log or a backup. A sync job may even bring something back.'
      },
      {
        type: 'p',
        text:
          'The first temptation is to hand the whole problem to a model and ask for a verdict. That produces a confident paragraph and very little evidence. The second temptation is to write a rule for every case in the dataset. That produces a pipeline that looks accurate on the samples and has no idea what it is doing.'
      },
      {
        type: 'h2',
        text: 'Start with authorization, not systems'
      },
      {
        type: 'p',
        text:
          'Not every request is a deletion request. A marketing opt-out is not erasure. An access request is not erasure. The pipeline checks intent before it reads a single system. If the request is not authorized deletion, the answer is NOT_APPLICABLE and the step list is empty. That one gate prevents a whole class of destructive mistakes.'
      },
      {
        type: 'h2',
        text: 'Identity is a graph, not a row'
      },
      {
        type: 'p',
        text:
          'A user is not one email address. People change emails. Logs index old addresses by hash. Analytics cohorts keep a correlation key. The resolver had to reconstruct current and historical identifiers before it could search. The first version missed uppercase request emails. The second version missed old hashes. Both were identity bugs disguised as evidence bugs.'
      },
      {
        type: 'h2',
        text: 'Evidence has a timestamp'
      },
      {
        type: 'p',
        text:
          'A snapshot taken after the audit time is not evidence for the audit. The state reconstructor reads each resource up to audit_at. SQL snapshots run in an in-memory SQLite database so primary and failover tables can be compared without writing target data to disk. Logs are grouped by trace_id, because the lookup key and the resource id often sit on separate lines.'
      },
      {
        type: 'h2',
        text: 'A verdict is not a plan'
      },
      {
        type: 'p',
        text:
          'The output contract asked for ordered findings, remediation and verification. That is a different product from a classifier. A finding cites evidence. A remediation says what to delete, redact or anonymize. A verification says how to prove it afterwards. The compiler sorts them deterministically by phase, operation, system and resource, so the same case always produces the same sequence.'
      },
      {
        type: 'quote',
        text: 'A status label is a claim. Evidence is the product.'
      },
      {
        type: 'h2',
        text: 'What the numbers actually say'
      },
      {
        type: 'p',
        text:
          'On the 32 public sample cases, the pipeline matched all 32 statuses. Field accuracy for phase, system, resource and operation was 100%. Step-level F1 was 70.74%, and exact sequence match was 6.25%. Those last two numbers are the honest ones. Classification was strong; step-level reconstruction was not solved. A 24-hour build should say that out loud.'
      },
      {
        type: 'p',
        text:
          'The full run processed 518 requests in about 1.4 seconds. That number is real and also narrow: it is a fixed schema, a fixed evidence set and a local Python process. It is not a claim about a production data estate.'
      },
      {
        type: 'h2',
        text: 'The reusable lesson'
      },
      {
        type: 'p',
        text:
          'When a system makes a claim, build the smallest thing that can check the claim. Keep the model in the part where language helps. Keep the facts in code. Make the output explain itself. That pattern shows up in every project here, including the ones that have nothing to do with deletion.'
      }
    ]
  },
  {
    slug: 'interface-is-architecture',
    title: 'The interface is part of the architecture',
    excerpt:
      'On SmartPill, the hardest parts were not the CRUD routes. They were the empty state, the offline fallback and the sentence that tells the truth about notifications.',
    category: 'Interface',
    date: '2026-11-18',
    displayDate: '18 November 2026',
    reading: '6 min read',
    tags: ['SmartPill', 'React', 'Product'],
    related: ['evidence-over-claims', 'small-tools-sharp-edges'],
    content: [
      {
        type: 'p',
        text:
          'SmartPill is a health workspace. It has a dashboard, a medication list, a schedule, an adherence view, health records, notifications and settings. On a feature list, that reads like a lot of CRUD. In practice, the interface decisions were the architecture decisions.'
      },
      {
        type: 'h2',
        text: 'The first screen is a status, not a menu'
      },
      {
        type: 'p',
        text:
          'A medication app has one job in the morning: tell you what to take and whether you took it. The dashboard leads with today\'s list, a next-dose card and an adherence percentage. The sidebar is secondary. If the user has to navigate to find today\'s dose, the product has already failed.'
      },
      {
        type: 'h2',
        text: 'Offline is a data model'
      },
      {
        type: 'p',
        text:
          'The app tries the API first, then a user-scoped localStorage key, then a small seed set. Writes update both state and the local cache. That is not a caching detail. It changes what the app promises: the last known state is better than a blank screen, and the cache belongs to one user on one browser.'
      },
      {
        type: 'p',
        text:
          'The trade-off is real. Medication data in localStorage is still medication data. A production version needs encryption at rest, a retention policy and a clear way to wipe the cache. The interface should not imply that local means private by default.'
      },
      {
        type: 'h2',
        text: 'Notifications need a truthful sentence'
      },
      {
        type: 'p',
        text:
          'Browser notifications work while the page or installed app is running. They are not a closed-tab alarm. That limitation belongs next to the permission button, not in a help article. Saying it plainly is better than a feature that quietly disappoints.'
      },
      {
        type: 'h2',
        text: 'Contribution is a scope'
      },
      {
        type: 'p',
        text:
          'I joined as a contributor on the interface. The backend, auth and data model already had owners. The useful contribution was to read the existing code first, keep the changes small and make the states coherent. A portfolio case study should be as precise about that boundary as the product copy is about notifications.'
      },
      {
        type: 'quote',
        text: 'Loading, empty and error states are where the product keeps its promise or breaks it.'
      },
      {
        type: 'h2',
        text: 'What I would carry forward'
      },
      {
        type: 'p',
        text:
          'Design the empty state before the happy path. Write the limitation next to the control. Make the cache scope visible in the data model. Those three habits are more valuable than another component library.'
      }
    ]
  },
  {
    slug: 'small-tools-sharp-edges',
    title: 'Small tools, sharp edges',
    excerpt:
      'Lurkr, RepoQuest and BillNest are narrow on purpose. The constraint is what makes them finishable, and what makes their limits visible.',
    category: 'Building',
    date: '2026-11-24',
    displayDate: '24 November 2026',
    reading: '5 min read',
    tags: ['Lurkr', 'RepoQuest', 'BillNest'],
    related: ['evidence-over-claims', 'interface-is-architecture'],
    content: [
      {
        type: 'p',
        text:
          'A small tool has an advantage that a platform does not: it can finish. Lurkr checks four things. RepoQuest turns one repository into one short adventure. BillNest tracks one bill table. None of them tries to be a suite.'
      },
      {
        type: 'h2',
        text: 'Lurkr: show the deduction'
      },
      {
        type: 'p',
        text:
          'A security score is only useful if the user can see why it moved. Lurkr starts at 100 and subtracts fixed amounts for a phishing pattern, an invalid certificate, HTTP, a breach or an outdated browser. Every check returns a reason and a recommendation. The score is a summary, not a verdict.'
      },
      {
        type: 'p',
        text:
          'The privacy story is part of the tool. Recent scans live in a RAM deque and disappear on restart or when the user flushes them. Saying that plainly is better than a vague privacy badge.'
      },
      {
        type: 'h2',
        text: 'RepoQuest: the model narrates'
      },
      {
        type: 'p',
        text:
          'RepoQuest could have been a chatbot that describes a repository. That version is easy to demo and impossible to trust. The build separates the map from the narration. Folders become rooms, dependencies become keys, issues become monsters. The model adds atmosphere, and every path-like name it produces is checked against the real repository.'
      },
      {
        type: 'p',
        text:
          'The useful failure mode is the fallback. If Gemini is unavailable or the narration fails validation, the game still runs with template text. A demo that breaks without an API key is not a demo.'
      },
      {
        type: 'h2',
        text: 'BillNest: derive the total'
      },
      {
        type: 'p',
        text:
          'BillNest keeps one bill table and derives the outstanding total from unpaid rows. That is less impressive than a finance dashboard and much easier to trust. The next version needs a real database and accounts. Saying that in the README is part of finishing.'
      },
      {
        type: 'quote',
        text: 'A narrow tool that completes one flow beats a broad prototype with six half-finished screens.'
      },
      {
        type: 'p',
        text:
          'The edge is the point. A small tool can be understood, tested and explained. The constraint is not a compromise; it is the design.'
      }
    ]
  }
];

export const resources = [
  { name: 'MDN Web Docs', category: 'Documentation', href: 'https://developer.mozilla.org/', note: 'The reference for HTML, CSS, JavaScript and the browser platform.' },
  { name: 'React', category: 'Documentation', href: 'https://react.dev/', note: 'The current React docs, with the mental model before the API.' },
  { name: 'Python', category: 'Documentation', href: 'https://docs.python.org/3/', note: 'The language reference and standard library.' },
  { name: 'Flask', category: 'Documentation', href: 'https://flask.palletsprojects.com/', note: 'A small Python web framework with a clear request model.' },
  { name: 'Express', category: 'Documentation', href: 'https://expressjs.com/', note: 'Minimal Node.js routing and middleware.' },
  { name: 'Mongoose', category: 'Documentation', href: 'https://mongoosejs.com/docs/', note: 'Schema-based modelling for MongoDB.' },
  { name: 'PostgreSQL', category: 'Documentation', href: 'https://www.postgresql.org/docs/', note: 'The parts of Postgres worth knowing before the ORM.' },
  { name: 'SQLite', category: 'Documentation', href: 'https://sqlite.org/docs.html', note: 'A complete database in one file, and an excellent test bed.' },
  { name: 'Vercel', category: 'Documentation', href: 'https://vercel.com/docs', note: 'Deployment, functions and the platform behaviour behind the live builds.' },
  { name: 'GitHub Docs', category: 'Documentation', href: 'https://docs.github.com/', note: 'Actions, APIs, authentication and repository settings.' },
  { name: 'web.dev', category: 'Documentation', href: 'https://web.dev/', note: 'Core Web Vitals, performance and modern web guidance.' },
  { name: 'WCAG 2.2 Quick Reference', category: 'Documentation', href: 'https://www.w3.org/WAI/WCAG22/quickref/', note: 'The accessibility checklist I return to when a component gets clever.' },
  { name: 'Can I use', category: 'Documentation', href: 'https://caniuse.com/', note: 'Browser support before a progressive enhancement becomes a dependency.' },
  { name: 'Figma', category: 'Design', href: 'https://www.figma.com/', note: 'Interface design, components and the handoff that survives implementation.' },
  { name: 'Fontshare', category: 'Design', href: 'https://www.fontshare.com/', note: 'A smaller, well-curated library of typefaces.' },
  { name: 'Google Fonts', category: 'Design', href: 'https://fonts.google.com/', note: 'A fast way to audition a face before self-hosting it.' },
  { name: 'Excalidraw', category: 'Design', href: 'https://excalidraw.com/', note: 'A whiteboard for architecture before it becomes code.' },
  { name: 'Type Scale', category: 'Design', href: 'https://typescale.com/', note: 'A quick way to test a type scale against real copy.' },
  { name: 'Laws of UX', category: 'Design', href: 'https://lawsofux.com/', note: 'Short principles that explain why an interface feels wrong.' },
  { name: 'Full Stack Open', category: 'Learning', href: 'https://fullstackopen.com/', note: 'A free, practical path through React, Node and testing.' },
  { name: 'CS50', category: 'Learning', href: 'https://cs50.harvard.edu/x/', note: 'The fundamentals, taught with unusual clarity.' },
  { name: 'freeCodeCamp', category: 'Learning', href: 'https://www.freecodecamp.org/', note: 'Exercises and projects when a concept needs repetition.' },
  { name: 'HackerRank', category: 'Learning', href: 'https://www.hackerrank.com/', note: 'Practice for the kind of problems that appear in interviews.' },
  { name: 'Google AI Studio', category: 'AI', href: 'https://aistudio.google.com/', note: 'A direct way to test Gemini prompts and model behaviour.' },
  { name: 'Hugging Face', category: 'AI', href: 'https://huggingface.co/', note: 'Models, datasets and the ecosystem around both.' },
  { name: 'Ollama', category: 'AI', href: 'https://ollama.com/', note: 'Local models for experiments that should not leave the machine.' },
  { name: 'Prompt Engineering Guide', category: 'AI', href: 'https://www.promptingguide.ai/', note: 'A structured reference for prompting, evaluation and failure modes.' },
  { name: 'Git', category: 'Tools', href: 'https://git-scm.com/', note: 'The version control model, not just the commands.' },
  { name: 'Postman', category: 'Tools', href: 'https://www.postman.com/', note: 'A quick way to inspect an API before wiring the interface.' },
  { name: 'Obsidian', category: 'Tools', href: 'https://obsidian.md/', note: 'Local Markdown notes with links that stay readable without the app.' },
  { name: 'Raycast', category: 'Tools', href: 'https://www.raycast.com/', note: 'A launcher that makes keyboard-first work feel natural.' },
  { name: 'Designing Data-Intensive Applications', category: 'Books', href: 'https://dataintensive.net/', note: 'The book that makes storage and consistency decisions legible.' },
  { name: 'The Pragmatic Programmer', category: 'Books', href: 'https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/', note: 'Habits that outlast a framework.' },
  { name: 'Refactoring', category: 'Books', href: 'https://martinfowler.com/books/refactoring.html', note: 'Small, safe changes instead of a rewrite.' },
  { name: 'Don\'t Make Me Think', category: 'Books', href: 'https://sensible.com/dont-make-me-think/', note: 'The shortest argument for obvious interfaces.' },
  { name: 'WebAIM', category: 'Books', href: 'https://webaim.org/', note: 'Practical accessibility guidance and contrast tools.' }
];

export const now = {
  building: [
    'This portfolio, and the case studies behind it.',
    'Small tools that make everyday work lighter.',
    'A clearer way to present technical work without inflating it.'
  ],
  learning: [
    'Deeper React: state boundaries, rendering and the parts that matter in production.',
    'Postgres: schema design, queries and the cost of a join.',
    'Applied AI evaluation: how to check a model instead of trusting a demo.'
  ],
  exploring: [
    'Local-first interfaces and honest offline behaviour.',
    'Evidence-based AI systems: deterministic facts, model narration.',
    'Small design systems that stay readable as they grow.'
  ],
  goals: [
    'Find a role or collaboration where I can build end to end.',
    'Keep shipping small, useful things.',
    'Write down what I learn while it is still fresh.'
  ],
  updates: [
    { date: 'November 2026', text: 'Rebuilt the portfolio as a multi-page editorial site with case studies, a command palette and a terminal.' },
    { date: 'November 2026', text: 'Published the SmartPill case study with a real dashboard capture and a scoped contribution note.' },
    { date: 'October 2026', text: 'Completed Ghost Data for HackerRank Orchestrate: 518 cases, 9 stages, one output contract.' }
  ]
};

export const contact = {
  intro:
    'Tell me what you are making, what is stuck, or what you want to build next. A short message is enough.',
  reasons: [
    'A role on a product team',
    'A freelance build or a focused interface project',
    'A collaboration on an AI or developer tool',
    'A question about a case study'
  ],
  include: [
    'What you are building and who it is for.',
    'The part you want help with.',
    'Any deadline or constraint that matters.'
  ]
};

export const stats = [
  { value: '518', label: 'deletion-audit cases processed in one Ghost Data run' },
  { value: '32/32', label: 'public sample cases classified correctly' },
  { value: '6', label: 'builds with a written case study' }
];
