import type {
  Experience,
  Project,
  SkillData,
  Education,
  SpecialExperience,
  EducationItem,
  GlobalExperienceItem,
  AboutSection,
} from './types';

// Inline helper to avoid import resolution issues across different build environments
const getAssetUrl = (filename: string): string => {
  if (!filename) return '';
  // Astro uses import.meta.env.BASE_URL
  // Type assertion needed because TypeScript doesn't recognize Astro's env types in this context
  const baseUrl = (import.meta as any).env?.BASE_URL ?? '/';

  // Clean up input path (remove leading slash)
  const cleanName = filename.replace(/^\//, '');

  // If path explicitly starts with known directories (images/ or assets/), use it as is relative to base
  if (cleanName.startsWith('images/') || cleanName.startsWith('assets/')) {
    return `${baseUrl}${cleanName}`;
  }

  // Default behavior: assume file is in assets/ if no folder specified
  return `${baseUrl}assets/${cleanName}`;
};

export const PORTFOLIO_OWNER = 'Shueny Wang';

export const SKILLS_DATA: SkillData[] = [
  { subject: 'React/Next.js', A: 95, fullMark: 100 },
  { subject: 'TypeScript/Nx', A: 90, fullMark: 100 },
  { subject: 'Testing (Cypress/Vitest)', A: 85, fullMark: 100 },
  { subject: 'UI/UX (Figma/Tailwind)', A: 90, fullMark: 100 },
  { subject: 'AI Integration', A: 80, fullMark: 100 },
  { subject: 'Analytics (GA/GTM)', A: 75, fullMark: 100 },
];

export const EDUCATION_DATA: Education[] = [
  {
    degree: 'M.S. Information and Learning Technology',
    school: 'National University of Tainan',
    period: '2009 - 2011',
    description:
      'Focused on human-computer interaction and educational technology. Thesis: a first-person 3D virtual museum guide built in Unity. Degree ZAB-recognized in Germany.',
  },
  {
    degree: 'B.S. Computer Simulation & Design',
    school: 'Shih Chien University',
    period: '2005 - 2009',
    description: 'Foundation in multimedia design and 3D simulation.',
  },
];

export const SPECIAL_EXPERIENCE_DATA: SpecialExperience[] = [
  {
    title: 'TrendMicro Global AI Contest',
    description:
      "Conceptualized 'GrandKid', an AI companion designed to provide emotional support for the elderly.",
    year: '2023',
  },
  {
    title: 'Honeymoon Backpacking Trip',
    location: 'Chile, Argentina & Antarctica',
    description:
      'A 60-day self-guided honeymoon for two hikers: Torres del Paine, Iguazú Falls, the Atacama Desert, Patagonia, and Antarctica.',
    year: '2020',
  },
  {
    title: 'Wildlife Volunteer',
    location: 'Harnas Wildlife Foundation, Namibia',
    description:
      'One of the few wildlife orphanages in the world. Cared for abused and injured wild animals.',
    year: '2013',
  },
  {
    title: 'Working Holiday',
    location: 'Canada',
    description: 'Year-long immersive experience working and living in Canada.',
    year: '2012',
  },
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: 'exp0',
    role: 'Independent Frontend & AI Engineer',
    company: 'Freelance & Independent Products',
    period: 'Mar 2025 - Present',
    description:
      'Client engagements as lead frontend engineer on long-running enterprise and research platforms, alongside my own AI products shipped end to end.',
    achievements: [
      'Data-centre asset management platform: lead frontend on a two-phase build scoped at ~289 person-days across 9 modules and 284 screens. Set the architecture — API-first boundaries, TanStack Query for server state, zustand for UI state, RBAC via context — and a shared component library that every module composes from.',
      'Built a reusable three-stage approval flow (initiator, reviewer, optional executive sign-off) and a four-role RBAC layer with field-level amount masking, so permissions and audit trails are defined once instead of re-implemented per module.',
      'Toxicology research platform for a university research team: Nuxt 3 application for spectral analysis — Plotly mass-spectrum visualization, molecular similarity heatmaps, chemical structure rendering, and one-click PDF/Word report export from live analysis state.',
      'Pilotfit: designed and shipped a full-stack AI job-search platform solo, running with real beta users. Hybrid RAG over pgvector, a LangGraph agent with cross-session memory, and tiered model routing that cut inference cost by 84% without degrading output.',
      'Shipped independent products end to end: Lucky Duck rewards-platform MVP (design system plus full prototype) and Daily Tomato Todo (Vue 3 + Pinia planner).',
      'Rebuilt this site from a client-rendered SPA into Astro islands with partial hydration, self-hosted font subsets, and a trilingual blog — and wrote up the performance work publicly.',
    ],
  },
  {
    id: 'exp1',
    role: 'Senior Front-End Engineer',
    company: 'VicOne (Trend Micro)',
    period: 'Sep 2021 - Feb 2025',
    description:
      'Delivering cybersecurity software and services for the automotive industry. Specializing in micro-frontends, AI integration, and automated testing.',
    achievements: [
      'Architected a Scalable Monorepo with Nx: Integrated multiple frontend projects through Nx, implemented Computation Caching to reduce CI/CD build time by 40%, and unified cross-product UI standards via Shared Libraries, eliminating 30% of duplicate code.',
      'Deterministic State Management: Introduced XState in complex asynchronous data flow scenarios, resolving Race Conditions that were difficult to maintain with traditional useEffect patterns, reducing bug report rates for that module to near zero.',
      'Automated UI end-to-end testing using Cypress and TestRail, reducing QA cycle time by 50%.',
      'Built multilingual websites (Next.js/i18n), improving render speed by 30% and SEO.',
      'Integrated Azure OpenAI into Wagtail CMS for auto-parsing source URLs.',
      'Refactored legacy apps into modular micro-frontends, improving scalability and maintainability while reducing deployment risks.',
    ],
  },
  {
    id: 'exp2',
    role: 'Senior Front-End Engineer',
    company: 'Synttro',
    period: 'May 2020 - Sep 2021',
    description:
      'Developed team collaboration CMS systems for the B2B construction industry.',
    achievements: [
      'Developed a drag-and-drop form builder with React DnD and schema validation.',
      'Built digital signature approval flows with canvas-based sketch input.',
      'Enhanced collaboration efficiency by 60% through a custom B2B system.',
      'Automated E2E tests with Puppeteer achieving over 80% test coverage.',
    ],
  },
  {
    id: 'exp3',
    role: 'Front-End Developer',
    company: 'Citiesocial',
    period: 'May 2018 - Aug 2019',
    description:
      'Online selection shop established by Shopify. Focused on e-commerce optimization.',
    achievements: [
      'Designed Shopify interfaces boosting conversion rates by 40%.',
      'Optimized SEO strategies securing first-page rankings (40% traffic boost).',
      'Reduced activity page launch time from 1 week to 1 day via templates.',
      'Integrated Hotjar and GA/GTM for data-driven UI optimizations.',
    ],
  },
  {
    id: 'exp4',
    role: 'Engineer',
    company: 'MOMO (Fubon Multimedia)',
    period: 'Aug 2016 - Mar 2018',
    description: 'Leading online retail company in Taiwan.',
    achievements: [
      'Refactored desktop and mobile homepage interfaces for accessibility.',
      'Leveraged GA data to personalize search results and suggestions.',
      'Improved SEO rankings to top 3 by optimizing metadata and keywords.',
    ],
  },
  {
    id: 'exp5',
    role: 'Graphic & Web Designer',
    company: 'Skyway Inc. & TUKEEN Inc.',
    period: '2013 - 2016',
    description: 'Design background foundation.',
    achievements: [
      'Maintained websites and optimized UI for SMEs.',
      'Managed photography, branding, and exhibition materials.',
    ],
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'p-photo3d',
    title: "Photo 3D — Landscape Parallax in the Browser",
    description: "Turns one landscape photo into a 2.5D video with a moving camera. AI depth estimation and WebGL2 rendering run entirely on your device; the photo is never uploaded.",
    tags: ["React 19", "WebGL2", "Depth Anything V2", "Transformers.js", "Web Worker", "Playwright"],
    image: getAssetUrl('images/photo-3d-cover.webp'),
    banner: getAssetUrl('images/photo-3d-cover.webp'),
    gallery: [
      getAssetUrl('images/photo-3d-cover.webp'),
      getAssetUrl('images/photo-3d-gallery-1.webp'),
      getAssetUrl('images/photo-3d-gallery-2.webp'),
    ],
    link: 'https://photo-3d.vercel.app',
    isNew: true,
    visualDescription: "A landscape photo moving in 2.5D inside the tool.",
    category: 'frontend',
    domains: ["ai", "consumer"],
  },
  {
    id: 'p-scan-inventory',
    title: "Scan Inventory — Plant Point Clouds to Reviewable Objects",
    description: "A web platform that streams a 151.9M-point laser scan of an industrial plant in the browser, lists its objects and checks them against the P&ID in a review queue.",
    tags: ["Three.js", "Potree", "React", "FastAPI", "PostgreSQL", "Python", "Playwright"],
    image: getAssetUrl('images/blog/scan-inventory-overview.jpg'),
    banner: getAssetUrl('images/blog/scan-inventory-overview.jpg'),
    gallery: [
      getAssetUrl('images/blog/scan-inventory-overview.jpg'),
      getAssetUrl('images/blog/scan-inventory-object.jpg'),
      getAssetUrl('images/blog/scan-inventory-review-queue.jpg'),
    ],
    link: '/blog/scan-inventory-point-cloud/',
    isNew: true,
    visualDescription: "Industrial plant point cloud coloured by class, with inventory and review panels. Data: NORA, CC BY 4.0.",
    category: 'fullstack',
    domains: ["data", "enterprise"],
  },
  {
    id: 'p-gcd-angela',
    title: 'Global Career Discovery — Brand Website',
    description:
      'A single-page brand site for career counsellor Angela Baxter: three visual directions explored, one built, payment and booking integrations wired, deployed with CI — zero to live in a week so she could take her first pilot clients immediately.',
    tags: [
      'Astro 5',
      'Zero JS Bundle',
      'Stripe',
      'Calendly',
      'SEO',
      'JSON-LD',
      'Vercel',
      'Content Collections',
    ],
    image: getAssetUrl('images/gcd-angela-cover.webp'),
    banner: getAssetUrl('images/gcd-angela-cover.webp'),
    gallery: [
      getAssetUrl('images/gcd-angela-gallery-1.png'),
      getAssetUrl('images/gcd-angela-gallery-2.png'),
      getAssetUrl('images/gcd-angela-gallery-3.png'),
    ],
    link: 'https://www.angelacareerpath.com',
    visualDescription:
      'Desktop screenshot of the GCD homepage: cream background with navy text, gold SVG career path illustration, and dual call-to-action buttons.',
    category: 'frontend',
    domains: ['consumer', 'mvp'],
    problem:
      'Angela Baxter, a career counsellor with 20 years of experience, was launching a pilot "Career Discovery" program but had no web presence. Her existing tools — Jotform for self-assessments, Calendly for booking, Stripe for payments — lived in separate places with no single path connecting them. She needed a site that could explain what she offers and close the sale, not a brochure.',
    solution:
      'I designed and built a single-page Astro 5 site in one week: three visual directions (warm/bold/editorial) narrowed to one, a 10-section page with cream-and-navy rhythm, and an interactive gold SVG "career path" in the hero that tells the story through motion instead of copy. All payment and booking links wired via Stripe Payment Links and Calendly — zero backend, zero payment data handled.',
    features: [
      'Three visual directions explored before build',
      'Interactive SVG hero with hover-reveal career path nodes',
      'Zero JavaScript bundle — only two inline scripts (hero + scroll reveal)',
      'Stripe × 3 + Calendly + Jotform link-based integrations',
      'Content Collections schemas for future programmatic SEO pages',
      'JSON-LD (Person, ProfessionalService, WebSite) for search presence',
    ],
    techDeepDive:
      'Astro 5 with fully static output. The entire HTML is 18 KB (5.5 KB gzipped), one CSS file with CSS custom properties, and zero JS bundle files — build completes in 1.3 seconds. Five Content Collection schemas (guides, testimonials, FAQs, countries, audiences) are defined up front for programmatic SEO pages in Phase 2. Deployment is Vercel with GitHub Actions gating every PR on `astro check` + build. Solved deployment source confusion (CLI push vs Git-driven), commit email blocks, price mismatches between page copy and Stripe links, and production domain SEO alignment across canonical, sitemap, robots, and JSON-LD.',
  },
  {
    id: 'p1',
    title: 'Personal AI German Tutor',
    description:
      'A voice-first language simulator for real-life German, built for my own integration in Germany. Whisper handles speech recognition, Gemini provides context-aware feedback on grammar and pronunciation, and the whole thing runs as a PWA. Textbook German is not street German; this closes that gap.',
    tags: [
      'Next.js',
      'OpenAI/Gemini',
      'Speech-to-Text',
      'PWA',
      'Prompt Engineering',
    ],
    image: getAssetUrl('images/german-tutor-cover.webp'),
    banner: getAssetUrl('images/german-tutor-cover.webp'),
    gallery: [
      getAssetUrl('images/german-tutor-gallery-1.svg'),
      getAssetUrl('images/german-tutor-gallery-2.svg'),
    ],
    visualDescription:
      'GIF: Mobile chat interface showing voice waves and instant text corrections.',
    category: 'fullstack',
    domains: ['ai', 'consumer'],

    // ⭐️ 核心修改：從單純的「App太死板」提升到解決「開口恐懼症 (Sprechhemmung)」
    problem:
      "Traditional language apps are too rigid—they teach vocabulary but fail to build conversational confidence. Newcomers to Germany often struggle with the 'Sprechhemmung' (fear of speaking) because they lack a safe environment to practice chaotic, real-world scenarios like dealing with the Ausländerbehörde.",

    // ⭐️ 核心修改：強調 "Simulation" 而非單純的 "Translation"
    solution:
      "I engineered a 'Pocket Tutor' that simulates real-life pressure. It records user audio, transcribes it via Whisper, and uses a fine-tuned Gemini model to analyze syntax/grammar. It allows users to roleplay complex scenarios with instant feedback loops, functioning as a judgment-free conversation partner.",

    features: [
      'Real-time Speech Transcription (Whisper API)',
      'Context-Aware Grammar Correction (Gemini 2.0)',
      'German Bureaucracy Roleplay Scenarios', // ✨ 針對德國市場的幽默與實用性
      'Mobile-First PWA Architecture',
    ],

    // ⭐️ 核心修改：展示對 Prompt Engineering 和 API 架構的控制力
    techDeepDive:
      "Architected with Next.js API routes to securely proxy requests and manage rate limits. The core innovation lies in the 'System Instructions'—forcing the LLM to output structured JSON that separates the 'corrected sentence' from the 'conversational reply,' enabling the UI to render distinct feedback components dynamically.",
  },
  {
    id: 'p2',
    title: 'AI Smart Travel Expense Tracker',
    description:
      "Receipt in, structured data out. Gemini's multimodal parsing eliminates manual entry, while Supabase handles real-time group collaboration across currencies. The hard part was not the AI call; it was making the parsing reliable enough that users stop double-checking it.",
    tags: [
      'React',
      'Supabase',
      'Gemini AI',
      'Google Maps',
      'Full-Stack',
      'Edge Functions',
    ],
    image: getAssetUrl('images/expense-tracker-cover.webp'),
    banner: getAssetUrl('images/expense-tracker-cover.webp'),
    gallery: [
      getAssetUrl('images/expense-tracker-cover.webp'),
      getAssetUrl('images/expense-tracker-app.webp'),
      // getAssetUrl('images/expense-tracker-modal.webp'),
    ],
    link: 'https://minni.lovable.app/',
    visualDescription:
      'UI Screenshot: Clean mobile dashboard showing "Recent Transactions" with auto-converted dual currency (NT$ / €) and category icons.',
    category: 'fullstack',
    domains: ['ai', 'fintech', 'consumer'],
    problem:
      "Spreadsheets were killing the holiday vibe. During a multi-country trip, I realized splitting bills across EUR, JPY, and TWD was a logistical nightmare. My goal was simple yet ambitious: Eliminate manual data entry entirely. I wanted a 'fire-and-forget' solution where users snap a photo, and the system handles the math, currency, and splits instantly.",
    solution:
      "A 'Lovable' built application serving as an intelligent financial assistant. By leveraging Google Gemini (Multimodal AI) via Edge Functions, the app acts as a visual parser—reading complex receipts in seconds to extract merchants, dates, and totals, automatically converting them to the user's home currency.",
    features: [
      'AI-Powered OCR & Currency Conversion (Gemini)',
      'Real-time Group Sync (Supabase Realtime)',
      'GDPR-Ready Privacy (Row Level Security)',
      'Interactive Google Maps integration',
      'Optimistic UI Updates (TanStack Query)',
    ],
    techDeepDive:
      "Architecture focuses on security and latency. Utilized Google Gemini via Deno-based Edge Functions to process images without exposing API keys. Implemented strict Supabase Row Level Security (RLS) to ensure data isolation—a critical standard for financial privacy. Employed TanStack Query for optimistic updates, ensuring the app feels 'native-fast' even on unstable travel networks.",
  },
  {
    id: 'p3',
    title: 'Pilotfit — AI Job Search Platform',
    description:
      'A full-stack AI platform that turns the chaos of job searching into structured strategy, built solo and running with real beta users.',
    tags: ['FastAPI', 'React', 'LangGraph', 'pgvector', 'Gemini'],
    image: getAssetUrl('images/job-analyzer-cover.webp'),
    banner: getAssetUrl('images/job-analyzer-cover.webp'),
    gallery: [
      getAssetUrl('images/pilotfit-gallery-1.svg'),
      getAssetUrl('images/pilotfit-gallery-2.svg'),
    ],
    visualDescription:
      'Image: Split screen showing raw text input vs. structured JSON dashboard.',
    category: 'fullstack',
    domains: ['ai', 'data'],

    problem:
      "Job hunting is a data problem disguised as a document problem. Reading hundreds of unstructured JDs creates cognitive overload, making it difficult to objectively quantify skill gaps (e.g., 'Do I lack React or just Next.js?'). I needed a tool to find the signal in the noise.",

    solution:
      'I built the platform solo, end to end: a FastAPI backend, a React frontend, and an agent layer that turns raw job postings into structured strategy. It runs with real beta users, which keeps the engineering honest: reliability, cost, and trust matter more than demo polish.',

    features: [
      'Hybrid RAG Search (pgvector + Structured Filters)',
      'LangGraph Coaching Agent with Cross-Session Memory',
      'Tiered Model Routing (84% Inference Cost Reduction)',
      'Transparent Agent-State Rendering',
    ],

    techDeepDive:
      'Under the hood: hybrid RAG search combining pgvector embeddings with structured filters, a LangGraph coaching agent that maintains context across sessions, and tiered model routing that cut inference costs by 84 percent without degrading output quality. The frontend renders agent state transparently, so users always know what the system is doing and why. The lesson this project taught me: in AI products, the model is 20 percent of the work; reliability, cost, and interface trust are the other 80.',
  },
  {
    id: 'p4',
    title: 'Institutional Fintech Dashboard',
    description:
      'High-density financial visualization for institutional users, where API contract precision and rendering performance are non-negotiable. No AI here, deliberately: it demonstrates the frontend rigor that the AI projects are built on.',
    tags: ['React', 'TypeScript', 'Data Visualization', 'REST API'],
    image: getAssetUrl('images/f13-cover.webp'),
    banner: getAssetUrl('images/f13-cover.webp'),
    gallery: [
      getAssetUrl('images/f13-fintech-1.webp'),
      getAssetUrl('images/f13-fintech-2.webp'),
    ],
    link: 'https://f13-fintech.lovable.app',
    visualDescription:
      'UI Screenshot: Professional financial dashboard showing dense asset tables and institutional metrics.',
    category: 'frontend',
    domains: ['fintech', 'data'],

    // ⭐️ 核心修改：強調 "Data Integrity" (數據完整性)，這對金融業至關重要
    problem:
      "In institutional finance, data presentation cannot just be 'pretty'—it must be precise. The challenge was to consume a raw, extensive backend API and transform it into a user-friendly interface without losing data granularity or introducing rendering lag.",

    // ⭐️ 核心修改：展現前端與後端的協作深度
    solution:
      'I spearheaded the frontend architecture, translating complex Swagger/OpenAPI definitions into a type-safe React application. The interface prioritizes data readability and responsiveness, utilizing component-driven development to ensure UI consistency across financial modules.',

    features: [
      'High-Density Data Tables',
      'Strict Swagger/OpenAPI Integration',
      'Real-time Asset Valuation Updates',
      'Component-Driven UI Architecture',
    ],

    // ⭐️ 核心修改：強調 "Service Layer" 設計模式
    techDeepDive:
      'Implemented a robust Service Layer pattern to decouple UI logic from API communication. This allowed for transforming raw JSON from the Zeabur-hosted backend into consumable UI state while maintaining strict type safety via TypeScript interfaces, ensuring zero runtime errors in financial calculations.',
  },
  {
    id: 'p-lucky-duck',
    title: 'Lucky Duck — Rewards Platform MVP',
    description:
      'A mobile-first MVP for a consumer rewards platform, designed and engineered end-to-end. The prototype is structured around measurable growth loops (acquisition, activation, retention) rather than static screens, so every interaction maps to a product hypothesis.',
    tags: ['Astro', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    image: getAssetUrl('images/lucky-duck-card.png'),
    banner: getAssetUrl('images/lucky-duck-card.png'),
    gallery: [
      getAssetUrl('images/lucky-duck-gallery-1.png'),
      getAssetUrl('images/lucky-duck-gallery-2.png'),
      getAssetUrl('images/lucky-duck-gallery-3.png'),
    ],
    link: '/lucky-duck',
    visualDescription:
      'Interactive phone prototype walking through Landing, Signup/Wallet, Reward Discovery, Portfolio and Celebration in light & dark themes.',
    category: 'design',
    domains: ['mvp', 'consumer'],
    problem:
      "The hard part of a rewards product isn't building another marketplace — it's building enough momentum that people come back. A pile of disconnected screens doesn't prove that; it needs a coherent flow where every screen earns the next tap and maps to a real growth loop.",
    solution:
      'I designed a token-based design system (light + dark) and built the full primary happy flow as a working prototype: a mascot-led landing, low-friction signup with instant wallet setup, reward discovery with featured deals and odds, a portfolio of collections, and a confetti celebration moment — shipped on the exact stack the product would launch on.',
    features: [
      'Full clickable happy-flow prototype (5 core screens)',
      'Reusable light/dark design-system tokens',
      'Growth-loop structure: acquisition → activation → engagement → retention',
      'Animated celebration & mascot-led brand moments',
    ],
    techDeepDive:
      'Built as an Astro static page hosting a React island (mounted client:only to read the live theme with no flash). The interactive demo is a self-contained screen state machine animated with Framer Motion, driven by a single Palette abstraction so light/dark stay in lockstep. No backend coupling — the handoff for payments, credits and the odds engine stays clean.',
  },
  {
    id: 'p-dream-globe',
    title: 'Dream Globe — Interactive 3D Night Earth',
    description:
      'An interactive 3D night-Earth globe where people pin their dreams at real places. Every country (258) and every state or province (4,596) is hoverable, clickable and searchable, offline, built on React and raw Three.js with no map SDK doing the hard parts.',
    tags: ['React 19', 'Three.js', 'TopoJSON', 'Natural Earth', 'Vite', 'Vitest', 'Playwright'],
    image: getAssetUrl('images/dream-globe-cover.webp'),
    banner: getAssetUrl('images/dream-globe-cover.webp'),
    gallery: [
      getAssetUrl('images/dream-globe-gallery-1.webp'),
      getAssetUrl('images/dream-globe-gallery-2.webp'),
      getAssetUrl('images/dream-globe-gallery-3.webp'),
    ],
    link: 'https://shueny.github.io/dream-globe/',
    repo: 'https://github.com/shueny/dream-globe',
    isNew: true,
    visualDescription:
      'Night-Earth globe with glowing dream markers and arcs; Japan selected with prefecture borders and a country panel.',
    category: 'frontend',
    domains: ['consumer', 'data'],
    problem:
      'Map SDKs make globes easy until you want something they did not plan for: custom night styling, borders that follow the sphere, a detail panel for every one of 4,596 states, and search that works without a network. I wanted the whole world explorable down to state level while staying a static site with no tile server and no API keys.',
    solution:
      'I built the globe directly on Three.js. Natural Earth 1:10m data is simplified at build time into a single TopoJSON topology, so country and state borders share arcs and line up exactly. Hover and click resolve through ray–sphere intersection → lat/lng → point-in-polygon, which drives highlights, fly-to framing, and a region panel with population, GDP, capital, neighbours, largest cities and the dreams pinned there. Search covers dreams, countries, states (English, local and Chinese names, ISO codes) and ~7k cities fully offline, with Open-Meteo geocoding as a fallback.',
    features: [
      'Every country (258) and state / province (4,596) with sphere-following borders',
      'Ray–sphere picking → point-in-polygon hover, click and fly-to framing',
      'Zoom-aware labels for countries, states and ~7k cities with collision avoidance',
      'Offline search, deep links (#/JPN), guided tour and mobile bottom sheets',
    ],
    techDeepDive:
      'The scene is a pure Three.js module kept apart from the React shell: React owns state and selection, while the render loop never re-renders through React. A build script (mapshaper) turns Natural Earth sources into ~3.9 MB of TopoJSON (~1.2 MB gzipped) committed to the repo, so builds never need the network. Region fills are triangulated on the sphere; labels are laid out in the DOM, filtered by zoom using Natural Earth min_label / scalerank, and kept stable while the globe rotates. Geo math, search and the 3D layer builders are covered by Vitest, Playwright runs E2E against the production build, and every push to main deploys to GitHub Pages behind lint and tests.',
  },
  {
    id: 'p-rate-calendar',
    title: 'Hotel Rate Calendar — Angular Pricing Engine',
    description:
      'A configurable hotel rate engine with a calendar UI, built in Angular 19 as a deliberate move from React to Angular. Weekend, holiday and peak-season rules compose through the Strategy Pattern, and an animated "How it works" page explains the system design using the real services, not mock numbers.',
    tags: ['Angular 19', 'Signals', 'TypeScript', 'Strategy Pattern', 'RxJS', 'Vitest', 'Playwright'],
    image: getAssetUrl('images/rate-calendar-cover.webp'),
    banner: getAssetUrl('images/rate-calendar-cover.webp'),
    gallery: [
      getAssetUrl('images/rate-calendar-gallery-1.webp'),
      getAssetUrl('images/rate-calendar-gallery-2.webp'),
    ],
    link: 'https://shueny.github.io/angular-rate-calendar/',
    repo: 'https://github.com/shueny/angular-rate-calendar',
    isNew: true,
    visualDescription:
      'Monthly rate calendar with weekend and holiday surcharges, a per-day price breakdown, and the animated system map.',
    category: 'frontend',
    domains: ['enterprise'],
    problem:
      'Hotel room rates shift with weekends, public holidays and peak seasons, and every new business rule tends to become one more if-statement in the pricing function. I wanted a model where adding a rule never means touching the existing ones, and I wanted to learn Angular properly by solving a real domain problem rather than a tutorial todo list.',
    solution:
      'Each rule implements a single PricingRule interface; the PricingEngineService applies enabled rules in order and multiplies their adjustments onto the base rate, so a new rule (say, a loyalty discount) is one class plus one registration. Holidays come from the Nager.Date API behind a HolidayService with a per-year cache, with loading and error state exposed as Signals, so the calendar never touches HTTP. Click any day for a line-by-line price breakdown; change the Reactive Forms config and every price updates immediately.',
    features: [
      'Composable rule engine (Strategy Pattern): weekend, holiday, peak season',
      'Signals-based HolidayService with per-year cache and error states',
      'Per-day price breakdown and live Reactive Forms configuration',
      'Animated, scrubbable "How it works" system-design walkthrough (EN / 中文)',
    ],
    techDeepDive:
      'Standalone components, Signals and the new @if / @for control flow throughout, in TypeScript strict mode. The "How it works" figures are pure functions of a timeline, so play, step, scrub and speed come for free, and they run real instances of PricingEngineService and HolidayService fed by a simulated HttpHandler: holiday counts, error messages, cache hits and ignored stale responses all come from the actual code. Vitest (with Analog) covers rule stacking and edge cases such as a holiday on a weekend; Playwright E2E mocks the API with page.route(). CI runs lint → typecheck → test → build → E2E before deploying to GitHub Pages. Alongside it I wrote interactive learning notes, "From React to Angular", mapping React mental models onto Angular.',
  },
  {
    id: 'p-rag-explainer',
    title: 'RAG × pgvector — Animated Explainer',
    description:
      'A 6½-minute animated explainer of Retrieval-Augmented Generation with PostgreSQL + pgvector as the vector store. One support question, "I bought it 10 days ago. Can I still get a refund?", travels from chunked company documents to a cited answer, with two chapters on what pgvector actually stores and why it helps. Bilingual (EN / 中文), 10 chapters, runs offline.',
    tags: ['RAG', 'pgvector', 'PostgreSQL', 'Embeddings', 'Vector Search', 'LLM', 'Claude Design', 'i18n'],
    image: getAssetUrl('images/rag-explainer-cover.webp'),
    banner: getAssetUrl('images/rag-explainer-cover.webp'),
    gallery: [
      getAssetUrl('images/rag-explainer-gallery-1.webp'),
      getAssetUrl('images/rag-explainer-gallery-2.webp'),
      getAssetUrl('images/rag-explainer-gallery-3.webp'),
    ],
    link: 'https://shueny.github.io/rag-explainer/en.html',
    repo: 'https://github.com/shueny/rag-explainer',
    isNew: true,
    visualDescription:
      'Warm 2.5D scene: support chat, company documents, an embedding model, PostgreSQL + pgvector tables and the AI model, ending in a prompt and a cited answer.',
    category: 'design',
    domains: ['ai'],
    problem:
      "What RAG is. A large language model answers from what it memorised during training. It has never seen your company's internal documents, so when it is asked about your refund policy it does not say \"I don't know\". It gives a fluent, generic answer that may be wrong for your business.\n\nRetrieval-Augmented Generation fixes this without retraining the model. At question time the system first looks up the relevant passages in your own documents, then gives them to the model together with the question, so the answer is grounded in a source that can be checked. Grounded, not guaranteed: retrieval can miss, and documents can be out of date.\n\nWhy an explainer. The idea is simple, but the parts are not: chunks, embeddings, vector search, a database, an LLM. Most explanations blur which component does what. This one keeps three roles strictly apart: the embedding model makes vectors, PostgreSQL with pgvector stores and searches them, and the LLM writes the answer.",
    solution:
      'The explainer follows one customer-support question through ten chapters:\n1. Why look things up first: the same question without and with the refund policy.\n2. Chunking: the policy is split by section; every chunk keeps its source and version, with a little overlap.\n3. Why search is hard: "10 days" and "within 14 days" share a topic but not the words, while "ships within 3 days" shares a number but not the topic.\n4. Embeddings: text becomes a vector; similar meaning lands close together (values shown are illustrative).\n5. PostgreSQL and pgvector: what one chunk record stores (ID, text, source, section and version, vector).\n6. One query: question → vector → distance ranking → Top K = 3.\n7. How pgvector helps: sources through table relations, filters by product and version, and no separate vector database to keep in sync.\n8. Generating the answer: a prompt built from the retrieved chunks, and an answer that cites Refund Policy v2 §1.\n9. Recap.\n10. What could go wrong: no answer in the documents, outdated versions, and chunks that are similar but do not answer the question.',
    features: [
      '10 chapters, one question: from chunking to a cited answer',
      'Two chapters on PostgreSQL + pgvector: what a chunk record stores and why it helps',
      'Three roles kept apart: embedding model, database, LLM',
      'Honest about limits: illustrative values, and a chapter on what can go wrong',
      'When RAG is worth it, and when it is overkill',
      'Real-world case: how Pilotfit uses pgvector for hybrid retrieval',
      'Speed control, chapter menu, EN ⇄ 中文 switch that keeps the playback position',
    ],
    techDeepDive:
      "Why pgvector. pgvector is a PostgreSQL extension that adds a vector column type and distance operators. Its main advantage is not speed but placement: vectors live in the same database as the text, the document metadata and the rest of the application data. One SQL query can therefore rank by vector distance, filter by product, version or user at the same time, and join back to the source document, with no second system to keep in sync. It is one option, not a requirement: at very large scale a dedicated vector database can make sense.\n\nIn practice: Pilotfit. My AI job-search platform Pilotfit uses exactly this setup to match a job posting against a user's own experiences. Each experience is embedded with Gemini (1,536 dimensions) whenever it is created or edited, and stored in PostgreSQL with pgvector and an HNSW index. At query time a single SQL statement scores every experience of that user as 60% embedding similarity (1 − cosine distance) plus 40% exact tech-tag overlap, keeps rows above a threshold, and returns the top 5 to the LLM. If retrieval fails, the analysis falls back to all of the user's experiences.\n\nWhen to use it, and when not: RAG earns its complexity when the answer lives in private documents the model has never seen, when that information changes often, when answers need citations people can check, or when the material is too large to fit in one prompt. It is overkill for general knowledge the model already has, for a source of a few pages that can simply go into the prompt, for structured data (orders, stock), where a SQL query or an API call is more precise, and for rewriting, translating or changing tone, which involve no retrieval at all.\n\nHow the explainer is built: designed in Claude Design as one continuous 6:36 timeline with a 2.5D scene, playback speed control, a chapter menu and an EN ⇄ 中文 switch that keeps the playback position. Each language is one self-contained HTML file with scripts, styles and fonts inlined.",
  },
  {
    id: 'p-security-quest',
    title: "Security Quest — Pixel-Art Frontend Security Explainer",
    description:
      "An interactive, cute 8-bit learning post on the most common frontend security issues. A pixel-art player walks through every attack and the defense that stops it, with hands-on labs, in English, Chinese and German.",
    tags: ['React', 'TypeScript', 'Astro MDX', 'SVG Pixel Art', 'Web Security', 'Playwright', 'i18n'],
    image: getAssetUrl('images/security-quest-cover.svg'),
    banner: getAssetUrl('images/security-quest-cover.svg'),
    gallery: [
      getAssetUrl('images/security-quest-gallery-1.webp'),
      getAssetUrl('images/security-quest-gallery-2.webp'),
      getAssetUrl('images/security-quest-gallery-3.webp'),
    ],
    link: '/blog/frontend-security/',
    isNew: true,
    visualDescription:
      'Retro pixel stage with a hero, servers and a bug attacker; a coin or bomb hops between them and a shield blocks the attack.',
    category: 'design',
    domains: ['mvp'],
    problem:
      "Frontend security is usually taught as a list of acronyms: XSS, CSRF, CORS, CSP. People memorise the names but cannot picture what actually travels between the browser, the server and the attacker, so the fixes feel like rules to follow rather than consequences of how the web works.\n\nI wanted a format where you can watch each attack happen step by step, then see exactly which step the right defense breaks, and try it yourself without anything ever executing for real.",
    solution:
      "The post groups the issues into four root causes (injection, abused browser defaults, trust boundaries in the wrong place, supply chain and transport). At the top, Security Quest plays them as a pixel-art game: START, four worlds of stages, CLEAR. Each stage shows a title card, five attack steps where a coin or a bomb hops between the actors, and then the defense: a shield, BLOCK!, and the attack knocked back.\n\nEvery topic below has its own attack player with a defense switch, and seven have hands-on labs: an XSS simulator, a token theft console, a CORS test bench, a redirect validator built on the real URL parser, a CSP switcher, a clickjacking overlay you can reveal, and an SRI check with live SHA-384 hashes. The post ends with an interactive checklist and a scenario quiz.",
    features: [
      "Video-player style explainer: play, chapter jumps, 1x–2x speed, a keyboard-seekable timeline and a typing dialog box",
      "Original pixel sprites drawn as SVG, cute retro 8-bit look across the post and 15 standalone animations",
      "Per-topic attack players with a defense switch that stops the flow at the step the fix blocks",
      "Seven hands-on labs; the XSS lab only parses input and never runs it",
      "English, Chinese and German, reduced-motion support, works down to 375px",
    ],
    techDeepDive:
      "Built as React islands inside Astro MDX, hydrated with client:visible so the long post stays light. The player is driven by a single playhead: one timeline of beats (title, attack steps, defense) is derived from shared topic data, and the scene, dialog text, typing and controls are all pure functions of the current time, which makes seeking, chapter jumps and speed changes trivial. The scene is a 320×180 SVG rendered with crisp edges; sprites are character grids with palette swaps for attacker-owned actors, and labels sit in HTML with container-query units so CJK text stays readable at any width.\n\nThe redirect lab uses the WHATWG URL parser, so //evil.com and /\\evil.com behave exactly as in a browser, and the SRI lab hashes with Web Crypto. Playwright suites cover the player, every attack flow in all three languages, every lab outcome, blocked localStorage and mobile layout, with mutation checks to prove the tests fail when the logic breaks. Building it also surfaced and fixed a site-wide bug where blocked localStorage blanked every multilingual post.",
  },
  {
    id: 'p-tomato',
    title: 'Daily Tomato Todo',
    description:
      'A Vue 3 + Pinia daily planner where the todo list and the Pomodoro timer are one product, not two features. Swipeable day cards, a calendar hidden behind the header date, and a focus mode that takes over the whole screen on purpose.',
    tags: ['Vue 3', 'Pinia', 'CSS Scroll Snap', 'PWA'],
    image: getAssetUrl('images/tomato-todo-cover.svg'),
    banner: getAssetUrl('images/tomato-todo-cover.svg'),
    gallery: [
      getAssetUrl('images/tomato-todo-gallery-1.svg'),
      getAssetUrl('images/tomato-todo-gallery-2.svg'),
    ],
    link: 'https://shueny.github.io/vue-daily-tomato-todo/',
    visualDescription:
      'Interactive phone mockup: day-card carousel, collapsible calendar and full-screen Pomodoro focus overlay.',
    category: 'frontend',
    domains: ['consumer', 'mvp'],
    problem:
      'Most todo apps treat time as a label and focus as an afterthought: tasks pile up in one endless list, and the Pomodoro timer lives in a corner you ignore. I wanted planning by day and focusing on one task to be the same motion, not two separate apps.',
    solution:
      'I structured the app around one card per day: swipe between days, tap any date in the collapsible calendar, and the add-task date chip follows whichever day you are looking at, so planning tomorrow needs zero extra taps. Pressing play on a task hands the entire screen to the focus overlay: countdown ring, task name, pause and stop. Nothing else is reachable, deliberately.',
    techDeepDive:
      'The day carousel is plain CSS scroll-snap, zero dependencies, with scroll position synced to the header date, day pills and calendar selection through a single Pinia store. Calendar cells derive status dots (open, overdue, all done) from the same store. The Pomodoro is a state machine (idle, focus, paused, break) rendered as a full-screen overlay with an SVG progress ring; blocking every other interaction during focus is the feature, not a limitation.',
    features: [
      'Day-Card Carousel (CSS Scroll Snap, Zero Dependencies)',
      'Collapsible Calendar with Task-Status Dots',
      'Date Chip That Follows the Day in View',
      'Full-Screen Pomodoro Focus Overlay (25/5 & 50/10)',
    ],
  },
  {
    id: 'p-datacenter-assets',
    title: 'Data-Centre Asset Management Platform',
    description:
      'Lead frontend on a client platform for managing data-centre inventory: 9 modules, 284 screens, four permission roles, and every write operation routed through a shared approval flow. The work here is architecture, not screens — decide once, compose everywhere.',
    tags: [
      'React 18',
      'TanStack Query',
      'zustand',
      'RBAC',
      'Design System',
      'i18next',
    ],
    image: getAssetUrl('images/datacenter-assets-cover.svg'),
    banner: getAssetUrl('images/datacenter-assets-cover.svg'),
    gallery: [
      getAssetUrl('images/dc-keeper-gallery-1.svg'),
      getAssetUrl('images/dc-keeper-gallery-2.svg'),
      getAssetUrl('images/dc-keeper-gallery-3.svg'),
    ],
    link: '/dc-keeper',
    visualDescription:
      'SaaS-style landing page showing the DC Keeper dashboard with asset inventory, rack management, and approval flow.',
    category: 'frontend',
    domains: ['enterprise'],
    problem:
      'A build this size fails by duplication, not by difficulty. Nine modules each needing CRUD, batch import, approvals, permissions and state pages is roughly 284 screens — and if every module solves those problems in its own way, the codebase becomes nine codebases. The real risk was not any single feature; it was the second engineer joining and having no single way to build a page.',
    solution:
      'I set the architecture first and made it non-negotiable. API-first boundaries keep business logic on the server, so the frontend stays a thin, testable layer. Server state goes through TanStack Query, global UI state through zustand, permissions through a context guard — one home per concern. Then I built the shared component library every module composes from, and a documented "golden path" for how a standard page is assembled, so new modules are wiring, not invention.',
    features: [
      'Reusable three-stage approval flow (initiator → reviewer → optional executive)',
      'Four-role RBAC with module-level access and field-level amount masking',
      'Batch .xlsx import as a three-step stepper with per-cell error reporting',
      'Shared component library plus a live showcase page for every primitive',
    ],
    techDeepDive:
      'The decisive calls were about boundaries. The vendor admin template arrived with Redux-Saga wired through everything; I froze it rather than extending it, and routed all new data flow through TanStack Query so cache invalidation after a mutation is declarative instead of hand-managed. Approvals are a single component driven by config, not a per-module reimplementation, which is what makes the audit trail consistent. A mock API layer (axios-mock-adapter) let the frontend be built and tested against the agreed contract before the backend existed — the schedule depended on those two tracks not blocking each other.',
  },
  {
    id: 'p-toxintel',
    title: 'Toxicology Research Platform',
    description:
      'A Nuxt 3 analysis platform built for a university toxicology research team: mass-spectrum visualization, molecular similarity search, and reports that export straight out of a live analysis. Scientific tooling has a different bar — a plausible-looking chart is worse than no chart.',
    tags: ['Nuxt 3', 'Vue 3', 'Plotly.js', 'Data Visualization', 'Vitest', 'Playwright'],
    image: getAssetUrl('images/toxintel-cover.svg'),
    banner: getAssetUrl('images/toxintel-cover.svg'),
    gallery: [
      getAssetUrl('images/toxintel-gallery-1.svg'),
      getAssetUrl('images/toxintel-gallery-2.svg'),
    ],
    visualDescription:
      'Mass spectrum with a flagged peak, rendered molecular structure, and a similarity heatmap strip.',
    category: 'frontend',
    domains: ['data', 'enterprise'],
    problem:
      'Researchers were reading spectral results in one tool, comparing candidate molecules in another, and rebuilding the write-up by hand in a third. The analysis was not the bottleneck — moving between the analysis and the document was. And in this domain the interface carries real risk: if the UI implies more certainty than the data supports, it does damage that a prettier chart cannot undo.',
    solution:
      'I built the analysis and the report as one continuous surface. Spectra render interactively with Plotly, candidate matches surface as a similarity heatmap and a comparison table, chemical structures draw from SMILES notation in the browser, and the finished analysis exports to PDF or Word carrying the same state the researcher was just looking at — no re-entry, no drift between screen and document.',
    features: [
      'Interactive mass-spectrum visualization with peak inspection',
      'Molecular similarity heatmap and candidate comparison table',
      'In-browser chemical structure rendering from SMILES',
      'PDF and Word report export from live analysis state',
    ],
    techDeepDive:
      'Nuxt 3 static generation keeps hosting simple for the client while the analysis views stay fully interactive. Data access is centralized in composables (one per resource) so every screen shares the same fetching, error and toast behaviour rather than each page inventing its own. Export was the subtle part: PDF and Word are generated from the same structured analysis state as the on-screen view, so the document cannot silently disagree with the chart. The suite runs Vitest for components and composables plus Playwright end-to-end — in research tooling, a silently wrong number is the failure mode worth testing against.',
  },
  {
    id: 'p-portfolio',
    title: 'This Site — From SPA to Astro Islands',
    description:
      'The site you are reading. Rebuilt from a fully client-rendered React SPA into Astro with islands architecture, then tuned until the mobile numbers stopped being embarrassing. Every optimization is written up in the blog, including the ones that did not work.',
    tags: ['Astro', 'React', 'Islands Architecture', 'Core Web Vitals', 'i18n', 'three.js'],
    image: getAssetUrl('images/portfolio-site-cover.svg'),
    banner: getAssetUrl('images/portfolio-site-cover.svg'),
    link: '/blog',
    visualDescription:
      'Static HTML shell with dashed hydration islands beside a panel of Lighthouse score rings.',
    category: 'frontend',
    domains: ['mvp'],
    problem:
      'The previous version shipped the entire page as a React bundle: a hero that is pure text still cost a full hydration pass before anything rendered. On desktop the damage was invisible. On a mid-range phone it was the whole first impression — and a frontend engineer whose own portfolio has bad Core Web Vitals has an argument problem.',
    solution:
      'I moved the site to Astro and re-drew the line between static and interactive. The hero renders as plain HTML with zero JavaScript; each interactive region became its own island with a hydration directive matched to how soon it actually matters — client:load for navigation, client:visible for sections below the fold, client:idle for anything low-priority. Language switching in the static hero is a sub-1KB inline script rather than a reason to hydrate.',
    features: [
      'Per-component hydration (client:load / client:visible / client:idle)',
      'Self-hosted font subsets, replacing render-blocking CDN requests',
      'Trilingual blog (EN/DE/ZH) with per-language filtering and JSON-LD',
      'WebP image pipeline, service-worker caching, critical CSS inlining',
    ],
    techDeepDive:
      'Islands are the headline, but the mobile score came from the unglamorous parts: self-hosting Outfit and Playfair Display as latin subsets to remove render-blocking CDN round-trips, inlining critical hero CSS to stop layout shift, splitting the React vendor chunk so islands do not drag in each other\'s dependencies, and converting the image set to WebP. The three.js hero accent is deliberately the strictest case — lazy-loaded, desktop-only, and disabled under prefers-reduced-motion, so the decorative layer can never cost a mobile visitor anything.',
  },
];

export const ANALYSIS_REPORT = [
  {
    title: 'QA Efficiency',
    before: 'Manual testing bottlenecks and high regression rates.',
    after: 'Automated Cypress/TestRail pipelines.',
    impact: 'High',
  },
  {
    title: 'Content Management',
    before: 'Manual data entry for threat intelligence.',
    after: 'Integrated Azure OpenAI to parse URLs automatically.',
    impact: 'High',
  },
  {
    title: 'Conversion Rate',
    before: 'Generic e-commerce templates.',
    after: 'Custom Shopify UX design & behavioral tracking.',
    impact: 'High',
  },
];
