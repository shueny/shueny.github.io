import type {
  AboutSection,
  EducationItem,
  GlobalExperienceItem,
} from '@/types';

// Use const to make it available at runtime
export const LANGUAGES = ['EN', 'DE', 'ZH'] as const;
export type Language = (typeof LANGUAGES)[number];

export interface Translations {
  nav: {
    work: string;
    services: string;
    skills: string;
    impact: string;
    analysis: string;
    projects: string;
    about: string;
    experience: string;
    contact: string;
    blog: string;
    common: {
      changeLanguage: string;
    };
  };
  hero: {
    location: string;
    locationMobile: string;
    title1: string;
    title2: string;
    title3: string;
    title3Suffix: string;
    subtitle: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scroll: string;
  };
  services: {
    capabilities: string;
    subtitle: string;
    titlePart1: string; // "Technical" or "Core"
    titlePart2: string; // "Expertise" (serif italic orange)
    service1Title: string;
    service1Desc: string;
    service2Title: string;
    service2Desc: string;
    service3Title: string;
    service3Desc: string;
  };
  techStack: {
    label: string;
    titlePart1: string; // "Technologies"
    titlePart2: string; // "& Tools" (Italic part)
    subtitle: string;
    categories: {
      frontendArch: string;
      aiBackend: string;
      qaDevops: string;
      growthDesign: string;
    };
  };
  impact: {
    tagline: string; // "PROVEN RESULTS"
    titlePart1: string; // "Impact" (bold sans-serif)
    titlePart2: string; // "Dashboard" (italic serif orange)
    subtitle: string; // "Metrics derived from..." (右上的小字)

    // Metric 1 (左側)
    impact1Value: string; // "50%"
    impact1Title: string; // "Faster Time-to-Market" (商業價值)
    impact1Tag: string; // "AUTOMATED QA PIPELINES" (橘色技術標籤)
    impact1Desc: string; // "Reduced regression testing..." (詳細說明)

    // Metric 2 (中間)
    impact2Value: string; // "30%"
    impact2Title: string; // "Performance Boost"
    impact2Tag: string; // "MODULAR ARCHITECTURE"
    impact2Desc: string;

    // Metric 3 (右側)
    impact3Value: string; // "40%"
    impact3Title: string; // "Conversion Uplift"
    impact3Tag: string; // "DATA-DRIVEN UX STRATEGY"
    impact3Desc: string;
  };
  analysis: {
    title: string;
    subtitle: string;
    analysis1Title: string;
    analysis1Desc: string;
    analysis2Title: string;
    analysis2Desc: string;
  };
  about: {
    tagline: string; // "The Person Behind the Pixels"
    title: string;
    subtitle: string;
    intro: string;
    educationTitle: string;
    globalTitle: string;
    education: EducationItem[];
    global: GlobalExperienceItem[];
  };
  experience: {
    titlePart1: string; // "Professional"
    titlePart2: string; // "Trajectory"
    description: string;
    keyAchievements: string;
    items: Array<{
      id: string;
      role: string;
      company: string;
      period: string;
      description: string;
      achievements: string[];
    }>;
    education: {
      label: string; // "Education", used as a hashtag and breadcrumb
      website: string; // link text for the department site
      items: Array<{
        id: string;
        degree: string;
        school: string;
        department: string;
        url: string; // official department website
        period: string;
        description: string;
        focus: string[]; // programme focus + personal thesis / capstone
        areas: string[]; // short chips for the card
      }>;
    };
  };
  contact: {
    tagline: string; // "Open to opportunities"
    titlePart1: string; // "Let's build something"
    titlePart2: string; // "that ships."
    subtitle: string;
    startProject: string;
    linkedinProfile: string;
    bookCall: string; // Secondary Calendly link
  };
  footer: {
    copyright: string;
    allRightsReserved: string;
    impressum: string;
    privacyPolicy: string;
    designedWith: string;
  };
  cookieConsent: {
    title: string;
    description: string;
    customize: string;
    rejectAll: string;
    acceptAll: string;
    cookieSettings: string;
    necessaryCookies: string;
    necessaryCookiesDesc: string;
    alwaysActive: string;
    analyticsCookies: string;
    analyticsCookiesDesc: string;
    savePreferences: string;
    cancel: string;
  };
  projectModal: {
    close: string;
    theChallenge: string;
    theSolution: string;
    technicalArchitecture: string;
    keyFeatures: string;
    visualOverview: string;
    liveDemoNote: string;
    contactForDemo: string;
    launchLiveApp: string;
    viewSource: string;
    interestedInStack: string;
    checkOutLiveApp: string;
  };
  projects: {
    label: string; // "Innovation & Impact"
    titlePart1: string; // "Featured"
    titlePart2: string; // "AI & Web Solutions"
    subtitle: string;
    viewCaseStudy: string;
    newBadge: string;
    categories: {
      frontend: string;
      fullstack: string;
      design: string;
    };
    // Search + filter UI
    filterLabel: string; // "What are you building?"
    searchPlaceholder: string;
    searchAriaLabel: string;
    domains: {
      all: string;
      ai: string;
      fintech: string;
      enterprise: string;
      data: string;
      consumer: string;
      mvp: string;
    };
    resultsCount: string; // "{count} of {total} projects"
    noResults: string;
    clearFilters: string;
    // Carousel
    prevProject: string;
    nextProject: string;
    goToPage: string; // "Go to page {page}"
    showingRange: string; // "{from}–{to} of {total}"
    showingOne: string; // "{index} of {total}" (one card per screen)
    data: Array<{
      id: string;
      title: string;
      description: string;
      problem: string;
      solution: string;
      techDeepDive: string;
      features: string[];
    }>;
  };
  writing: {
    label: string; // "From the blog"
    titlePart1: string; // "Writing"
    titlePart2: string; // "& Notes" (serif italic accent)
    subtitle: string;
    readPost: string;
    viewAll: string;
  };
  common: {
    changeLanguage: string;
  };
}

export const translations: Record<Language, Translations> = {
  EN: {
    nav: {
      work: 'Work',
      services: 'Services',
      about: 'About',
      experience: 'Experience',
      contact: 'Contact',
      skills: 'Skills',
      impact: 'Impact',
      analysis: 'Analysis',
      projects: 'Projects',
      blog: 'Blog',
      common: {
        changeLanguage: 'Change Language',
      },
    },
    hero: {
      location:
        'Based in Germany (CET) | Available for Hybrid (Ulm) & Global Remote',
      locationMobile: 'Germany (CET) | Hybrid & Remote',
      title1: 'Fullstack Product Engineer',
      title2: 'Shueny Wang',
      title3: 'AI Solutions',
      title3Suffix: 'Builder',
      subtitle:
        'Frontend architecture that scales. AI features that ship.',
      description:
        'Nine years of React and TypeScript across automotive cybersecurity, B2B SaaS, and e-commerce, including three and a half years at VicOne (Trend Micro) as sole frontend engineer. Since 2025, independent: lead frontend on enterprise platforms, and LLM products shipped end to end — RAG pipelines, agent workflows, and interfaces people trust.',
      ctaPrimary: 'View Projects',
      ctaSecondary: 'Get in Touch',
      scroll: 'Scroll',
    },
    services: {
      capabilities: 'What I Do',
      titlePart1: 'Three Things,',
      titlePart2: 'Done Deeply',
      subtitle:
        'Frontend architecture, AI integration, and the engineering practices that keep both maintainable.',

      // 1. Frontend Architecture at Scale
      service1Title: 'Frontend Architecture at Scale',
      service1Desc:
        'React, Next.js, Vue 3, and Nx monorepos for complex business domains. I design component systems and micro-frontend structures that stay fast and maintainable as teams and codebases grow.',

      // 2. AI Integration That Ships
      service2Title: 'AI Integration That Ships',
      service2Desc:
        'Beyond API calls: RAG pipelines, prompt orchestration, multimodal parsing, and cost-aware model routing. I have built AI features as the sole engineer, from schema design to production deployment.',

      // 3. Engineering Quality & Mentoring
      service3Title: 'Engineering Quality & Mentoring',
      service3Desc:
        'Automated testing (Cypress, Playwright), code review culture, and legacy refactoring. I raise the baseline so quality does not depend on any single person.',
    },
    techStack: {
      label: 'Technical Toolkit',
      titlePart1: 'Technologies',
      titlePart2: '& Tools',
      subtitle:
        'The tools behind the work. Frontend is the core, AI engineering is the edge, and testing is the habit.',
      categories: {
        frontendArch: 'Frontend & Architecture',
        aiBackend: 'AI Engineering & Backend',
        qaDevops: 'QA & DevOps',
        growthDesign: 'Design & Product',
      },
    },
    impact: {
      tagline: 'Proven Results',
      titlePart1: 'Impact',
      titlePart2: 'Dashboard',
      subtitle:
        'Numbers from real production systems at VicOne, Synttro, and Citiesocial, and from client platforms shipped independently since 2025 — not estimates from side projects.',

      // Metric 1
      impact1Value: '50%',
      impact1Title: 'Faster Time-to-Market',
      impact1Tag: 'AUTOMATED QA PIPELINES',
      impact1Desc:
        'Reduced regression testing cycles via Cypress & TestRail integration.',

      // Metric 2
      impact2Value: '30%',
      impact2Title: 'Performance Boost',
      impact2Tag: 'MODULAR ARCHITECTURE',
      impact2Desc:
        'Improved render speeds and scalability using Next.js & Nx Monorepos.',

      // Metric 3
      impact3Value: '40%',
      impact3Title: 'Conversion Uplift',
      impact3Tag: 'DATA-DRIVEN UX STRATEGY',
      impact3Desc:
        'Optimized e-commerce funnels based on user behavior analytics.',
    },
    analysis: {
      title: 'Technical Analysis',
      subtitle: 'Deep dive into technical implementations',
      analysis1Title: 'Performance Optimization',
      analysis1Desc:
        'Analyzed and optimized critical rendering paths to improve load times.',
      analysis2Title: 'Architecture Review',
      analysis2Desc:
        'Evaluated system architecture and proposed scalability improvements.',
    },
    experience: {
      titlePart1: 'Professional',
      titlePart2: 'Trajectory',
      description:
        'Nine years of frontend engineering across e-commerce, B2B SaaS, and automotive cybersecurity, with three years of design practice before that, and independent client work since 2025. I have seen jQuery spaghetti become React ecosystems, and led teams through the migration.',
      keyAchievements: 'Key Achievements',
      items: [
        {
          id: 'exp0',
          role: 'Independent Frontend & AI Engineer',
          company: 'Freelance & Independent Products',
          period: 'Mar 2025 - Present',
          description:
            'Client engagements as lead frontend engineer on long-running enterprise and research platforms, alongside my own AI products shipped end to end.',
          achievements: [
            'Data-centre asset management platform: lead frontend on a two-phase build scoped at ~289 person-days across 9 modules and 284 screens. Set the architecture — API-first boundaries, TanStack Query, zustand, RBAC via context — plus the shared component library every module composes from.',
            'Built a reusable three-stage approval flow and four-role RBAC with field-level amount masking, so permissions and audit trails are defined once instead of re-implemented per module.',
            'Toxicology research platform for a university research team: Nuxt 3 spectral analysis with Plotly mass-spectrum visualization, molecular similarity heatmaps, in-browser structure rendering, and PDF/Word report export from live analysis state.',
            'Pilotfit: shipped a full-stack AI job-search platform solo, running with real beta users. Hybrid RAG over pgvector, a LangGraph agent with cross-session memory, and tiered model routing that cut inference cost by 84%.',
            'Shipped independent products end to end: Lucky Duck rewards MVP and Daily Tomato Todo (Vue 3 + Pinia).',
            'Rebuilt this site from a client-rendered SPA into Astro islands with partial hydration, self-hosted fonts, and a trilingual blog.',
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
            'Automated UI end-to-end testing using Cypress and TestRail, reducing QA cycle time by 50%.',
            'Implemented B2B VSOC platform using Nx monorepo, reducing human error rates by 80%.',
            'Built multilingual websites (Next.js/i18n), improving render speed by 30% and SEO.',
            'Integrated Azure OpenAI into Wagtail CMS for auto-parsing source URLs.',
            'Refactored legacy apps into modular micro-frontends using Nx, React, and Vitest.',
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
            'Designed Shopify interfaces boosting conversion rates by 10%.',
            'Optimized SEO strategies securing first-page rankings (10% traffic boost).',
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
      ],
      education: {
        label: 'Education',
        website: 'Department website',
        items: [
          {
            id: 'edu0',
            degree: 'M.S. Information & Learning Technology',
            school: 'National University of Tainan',
            department: 'Department of Information and Learning Technology',
            url: 'http://ilt.nutn.edu.tw/',
            period: '2009 - 2011',
            description: 'A graduate programme that pairs information technology with learning theory, built around e-learning systems and digital learning content.',
            focus: [
              'Core training in research methods and quantitative data analysis, which every thesis in the programme is built on.',
              'Two tracks: e-learning systems (learning platforms, web-based and adaptive learning) and digital learning content (instructional design, multimedia materials).',
              'Applying technology to instructional design and courseware development, with the goal of measurably better learning.',
              'Thesis: a first-person 3D virtual museum guide built in Unity, validated with quantitative user research (SUS and IPO models).',
              'Degree recognised by the ZAB (Central Office for Foreign Education) in Germany.',
            ],
            areas: [
              'HCI',
              'E-learning systems',
              'Instructional design',
              'Research methods',
            ],
          },
          {
            id: 'edu1',
            degree: 'B.S. Computer Simulation & Design',
            school: 'Shih Chien University',
            department: 'Department of Computer Simulation and Design (Kaohsiung Campus)',
            url: 'https://csd.kh.usc.edu.tw/',
            period: '2005 - 2009',
            description: 'An applied-design degree in which programming, 3D graphics and visual design were taught as one curriculum.',
            focus: [
              'Information technology and creative design in a single curriculum: programming, 3D modelling, computer animation and interactive media.',
              'Practice-first and project-based, with work produced for exhibitions and design competitions.',
              'Capstone: built the front end of a fully working e-commerce platform, including the complete shopping flow.',
              'The department has since been renamed Digital Multimedia & Game Design, keeping its focus on games, animation and digital content.',
            ],
            areas: [
              '3D modelling',
              'Computer animation',
              'Interactive design',
              'Programming',
            ],
          },
        ],
      },
    },
    projects: {
      label: 'Innovation & Impact',
      titlePart1: 'Featured',
      titlePart2: 'AI & Web Solutions',
      subtitle:
        'Each project answers the same question: can AI capabilities become features real users rely on? Built end-to-end, from data pipeline to interface.',
      viewCaseStudy: 'View Case Study',
      newBadge: 'New',
      categories: {
        frontend: 'Frontend',
        fullstack: 'Full Stack',
        design: 'Design',
      },
      filterLabel: 'What am I building?',
      searchPlaceholder: 'Search by stack, industry or keyword…',
      searchAriaLabel: 'Search projects',
      domains: {
        all: 'All work',
        ai: 'AI products',
        fintech: 'Fintech',
        enterprise: 'Enterprise platforms',
        data: 'Data & research',
        consumer: 'Consumer apps',
        mvp: 'MVP & design',
      },
      resultsCount: '{count} of {total} projects',
      noResults: 'Nothing matches that yet. Try another keyword, or clear the filters to see everything.',
      clearFilters: 'Clear filters',
      prevProject: 'Previous projects',
      nextProject: 'Next projects',
      goToPage: 'Go to page {page}',
      showingRange: '{from}–{to} of {total}',
      showingOne: '{index} of {total}',
      data: [
        {
          id: "p-photo3d",
          title: "Photo 3D — Landscape Parallax in the Browser",
          description: "Turns one landscape photo into a 2.5D video with a moving camera. AI depth estimation and WebGL2 rendering run entirely on your device; the photo is never uploaded.",
          problem: "A travel photo is flat and easy to scroll past. Adding depth usually means uploading private pictures to a service. I wanted the effect with everything staying on the device.",
          solution: "Depth Anything V2 estimates depth in a Web Worker, a WebGL2 shader re-projects the photo as the camera orbits, sways or pushes in, and MediaRecorder saves one loop as a video. If the photo carries GPS data, an offline mini map can be added, only when you ask for it.",
          techDeepDive: "Occlusion-aware ray marching (nearest hit wins, then linear refinement) keeps subjects intact at depth edges. Gaps uncovered by the camera are filled from a backdrop computed once per photo. The end-to-end tests render a generated scene with unique colours and frozen time, so every frame can be judged by counting pixels.",
          features: [
            "Depth estimation in the browser (WebGPU, WASM fallback)",
            "Orbit, sway and push-in camera moves",
            "Drag to turn, pinch or wheel to zoom",
            "One-loop video export (MP4 / WebM)",
            "Offline mini map, opt-in per photo",
          ],
        },
        {
          id: "p-scan-inventory",
          title: "Scan Inventory — Plant Point Clouds to Reviewable Objects",
          description: "A web platform that streams a 151.9M-point laser scan of an industrial plant in the browser, lists its objects and checks them against the P&ID in a review queue.",
          problem: "Finding objects in a 3D scan is only half the job. A plant planner needs to know what is there, where it is, whether it matches the P&ID and which results to trust.",
          solution: "An offline Python pipeline turns the scan into level-of-detail tiles and small JSON files. A React app shows the cloud, inventory, review queue and dashboard over one data interface with two implementations: FastAPI + PostgreSQL, or a static invitation-only demo. The detections come from human annotations in the NORA dataset (CC BY 4.0); no model was trained.",
          techDeepDive: "Potree octree streaming with a 3M point budget, GPU picking by instance id, Eye-Dome Lighting, OpenAPI-generated types and one contract test suite for both data sources. Detection runs are stored separately from objects, so review decisions can outlive a model version.",
          features: [
            "151.9M-point scan streamed in the browser",
            "Click-to-inspect in 3D and in the table",
            "45-issue review queue with audit history",
            "Zone dashboard and CSV export",
            "Contract tests across API and static data",
          ],
        },
        {
          id: 'p-security-quest',
          title: "Security Quest — Pixel-Art Frontend Security Explainer",
          description:
            "An interactive, cute 8-bit learning post on the most common frontend security issues. A pixel-art player walks through every attack and the defense that stops it, with hands-on labs, in English, Chinese and German.",
          problem:
            "Frontend security is usually taught as a list of acronyms: XSS, CSRF, CORS, CSP. People memorise the names but cannot picture what actually travels between the browser, the server and the attacker, so the fixes feel like rules to follow rather than consequences of how the web works.\n\nI wanted a format where you can watch each attack happen step by step, then see exactly which step the right defense breaks, and try it yourself without anything ever executing for real.",
          solution:
            "The post groups the issues into four root causes (injection, abused browser defaults, trust boundaries in the wrong place, supply chain and transport). At the top, Security Quest plays them as a pixel-art game: START, four worlds of stages, CLEAR. Each stage shows a title card, five attack steps where a coin or a bomb hops between the actors, and then the defense: a shield, BLOCK!, and the attack knocked back.\n\nEvery topic below has its own attack player with a defense switch, and seven have hands-on labs: an XSS simulator, a token theft console, a CORS test bench, a redirect validator built on the real URL parser, a CSP switcher, a clickjacking overlay you can reveal, and an SRI check with live SHA-384 hashes. The post ends with an interactive checklist and a scenario quiz.",
          techDeepDive:
            "Built as React islands inside Astro MDX, hydrated with client:visible so the long post stays light. The player is driven by a single playhead: one timeline of beats (title, attack steps, defense) is derived from shared topic data, and the scene, dialog text, typing and controls are all pure functions of the current time, which makes seeking, chapter jumps and speed changes trivial. The scene is a 320×180 SVG rendered with crisp edges; sprites are character grids with palette swaps for attacker-owned actors, and labels sit in HTML with container-query units so CJK text stays readable at any width.\n\nThe redirect lab uses the WHATWG URL parser, so //evil.com and /\\evil.com behave exactly as in a browser, and the SRI lab hashes with Web Crypto. Playwright suites cover the player, every attack flow in all three languages, every lab outcome, blocked localStorage and mobile layout, with mutation checks to prove the tests fail when the logic breaks. Building it also surfaced and fixed a site-wide bug where blocked localStorage blanked every multilingual post.",
          features: [
            "Video-player style explainer: play, chapter jumps, 1x–2x speed, a keyboard-seekable timeline and a typing dialog box",
            "Original pixel sprites drawn as SVG, cute retro 8-bit look across the post and 15 standalone animations",
            "Per-topic attack players with a defense switch that stops the flow at the step the fix blocks",
            "Seven hands-on labs; the XSS lab only parses input and never runs it",
            "English, Chinese and German, reduced-motion support, works down to 375px",
          ],
        },
        {
          id: 'p-dream-globe',
          title: 'Dream Globe — Interactive 3D Night Earth',
          description:
            'An interactive 3D night-Earth globe where people pin their dreams at real places. Every country (258) and every state or province (4,596) is hoverable, clickable and searchable, offline, built on React and raw Three.js with no map SDK doing the hard parts.',
          problem:
            'Map SDKs make globes easy until you want something they did not plan for: custom night styling, borders that follow the sphere, a detail panel for every one of 4,596 states, and search that works without a network. I wanted the whole world explorable down to state level while staying a static site with no tile server and no API keys.',
          solution:
            'I built the globe directly on Three.js. Natural Earth 1:10m data is simplified at build time into a single TopoJSON topology, so country and state borders share arcs and line up exactly. Hover and click resolve through ray–sphere intersection → lat/lng → point-in-polygon, which drives highlights, fly-to framing, and a region panel with population, GDP, capital, neighbours, largest cities and the dreams pinned there. Search covers dreams, countries, states (English, local and Chinese names, ISO codes) and ~7k cities fully offline, with Open-Meteo geocoding as a fallback.',
          techDeepDive:
            'The scene is a pure Three.js module kept apart from the React shell: React owns state and selection, while the render loop never re-renders through React. A build script (mapshaper) turns Natural Earth sources into ~3.9 MB of TopoJSON (~1.2 MB gzipped) committed to the repo, so builds never need the network. Region fills are triangulated on the sphere; labels are laid out in the DOM, filtered by zoom using Natural Earth min_label / scalerank, and kept stable while the globe rotates. Geo math, search and the 3D layer builders are covered by Vitest, Playwright runs E2E against the production build, and every push to main deploys to GitHub Pages behind lint and tests.',
          features: [
            'Every country (258) and state / province (4,596) with sphere-following borders',
            'Ray–sphere picking → point-in-polygon hover, click and fly-to framing',
            'Zoom-aware labels for countries, states and ~7k cities with collision avoidance',
            'Offline search, deep links (#/JPN), guided tour and mobile bottom sheets',
          ],
        },
        {
          id: 'p3',
          title: 'Pilotfit — AI Job Search Platform',
          description:
            'A full-stack AI platform that turns the chaos of job searching into structured strategy, built solo and running with real beta users.',
          problem:
            "Job hunting is a data problem disguised as a document problem. Reading hundreds of unstructured JDs creates cognitive overload, making it difficult to objectively quantify skill gaps (e.g., 'Do I lack React or just Next.js?'). I needed a tool to find the signal in the noise.",
          solution:
            'I built the platform solo, end to end: a FastAPI backend, a React frontend, and an agent layer that turns raw job postings into structured strategy. It runs with real beta users, which keeps the engineering honest: reliability, cost, and trust matter more than demo polish.',
          techDeepDive:
            'Under the hood: hybrid RAG search combining pgvector embeddings with structured filters, a LangGraph coaching agent that maintains context across sessions, and tiered model routing that cut inference costs by 84 percent without degrading output quality. The frontend renders agent state transparently, so users always know what the system is doing and why. The lesson this project taught me: in AI products, the model is 20 percent of the work; reliability, cost, and interface trust are the other 80.',
          features: [
            'Hybrid RAG Search (pgvector + Structured Filters)',
            'LangGraph Coaching Agent with Cross-Session Memory',
            'Tiered Model Routing (84% Inference Cost Reduction)',
            'Transparent Agent-State Rendering',
          ],
        },
        {
          id: 'p-rag-explainer',
          title: 'RAG × pgvector — Animated Explainer',
          description:
            'A 6½-minute animated explainer of Retrieval-Augmented Generation with PostgreSQL + pgvector as the vector store. One support question, "I bought it 10 days ago. Can I still get a refund?", travels from chunked company documents to a cited answer, with two chapters on what pgvector actually stores and why it helps. Bilingual (EN / 中文), 10 chapters, runs offline.',
          problem:
            "What RAG is. A large language model answers from what it memorised during training. It has never seen your company's internal documents, so when it is asked about your refund policy it does not say \"I don't know\". It gives a fluent, generic answer that may be wrong for your business.\n\nRetrieval-Augmented Generation fixes this without retraining the model. At question time the system first looks up the relevant passages in your own documents, then gives them to the model together with the question, so the answer is grounded in a source that can be checked. Grounded, not guaranteed: retrieval can miss, and documents can be out of date.\n\nWhy an explainer. The idea is simple, but the parts are not: chunks, embeddings, vector search, a database, an LLM. Most explanations blur which component does what. This one keeps three roles strictly apart: the embedding model makes vectors, PostgreSQL with pgvector stores and searches them, and the LLM writes the answer.",
          solution:
            'The explainer follows one customer-support question through ten chapters:\n1. Why look things up first: the same question without and with the refund policy.\n2. Chunking: the policy is split by section; every chunk keeps its source and version, with a little overlap.\n3. Why search is hard: "10 days" and "within 14 days" share a topic but not the words, while "ships within 3 days" shares a number but not the topic.\n4. Embeddings: text becomes a vector; similar meaning lands close together (values shown are illustrative).\n5. PostgreSQL and pgvector: what one chunk record stores (ID, text, source, section and version, vector).\n6. One query: question → vector → distance ranking → Top K = 3.\n7. How pgvector helps: sources through table relations, filters by product and version, and no separate vector database to keep in sync.\n8. Generating the answer: a prompt built from the retrieved chunks, and an answer that cites Refund Policy v2 §1.\n9. Recap.\n10. What could go wrong: no answer in the documents, outdated versions, and chunks that are similar but do not answer the question.',
          techDeepDive:
            "Why pgvector. pgvector is a PostgreSQL extension that adds a vector column type and distance operators. Its main advantage is not speed but placement: vectors live in the same database as the text, the document metadata and the rest of the application data. One SQL query can therefore rank by vector distance, filter by product, version or user at the same time, and join back to the source document, with no second system to keep in sync. It is one option, not a requirement: at very large scale a dedicated vector database can make sense.\n\nIn practice: Pilotfit. My AI job-search platform Pilotfit uses exactly this setup to match a job posting against a user's own experiences. Each experience is embedded with Gemini (1,536 dimensions) whenever it is created or edited, and stored in PostgreSQL with pgvector and an HNSW index. At query time a single SQL statement scores every experience of that user as 60% embedding similarity (1 − cosine distance) plus 40% exact tech-tag overlap, keeps rows above a threshold, and returns the top 5 to the LLM. If retrieval fails, the analysis falls back to all of the user's experiences.\n\nWhen to use it, and when not: RAG earns its complexity when the answer lives in private documents the model has never seen, when that information changes often, when answers need citations people can check, or when the material is too large to fit in one prompt. It is overkill for general knowledge the model already has, for a source of a few pages that can simply go into the prompt, for structured data (orders, stock), where a SQL query or an API call is more precise, and for rewriting, translating or changing tone, which involve no retrieval at all.\n\nHow the explainer is built: designed in Claude Design as one continuous 6:36 timeline with a 2.5D scene, playback speed control, a chapter menu and an EN ⇄ 中文 switch that keeps the playback position. Each language is one self-contained HTML file with scripts, styles and fonts inlined.",
          features: [
            '10 chapters, one question: from chunking to a cited answer',
            'Two chapters on PostgreSQL + pgvector: what a chunk record stores and why it helps',
            'Three roles kept apart: embedding model, database, LLM',
            'Honest about limits: illustrative values, and a chapter on what can go wrong',
            'When RAG is worth it, and when it is overkill',
            'Real-world case: how Pilotfit uses pgvector for hybrid retrieval',
            'Speed control, chapter menu, EN ⇄ 中文 switch that keeps the playback position',
          ],
        },
        {
          id: 'p-gcd-angela',
          title: 'Global Career Discovery — Brand Website',
          description:
            'A single-page brand site for career counsellor Angela Baxter: three visual directions explored, one built, payment and booking integrations wired, deployed with CI — zero to live in a week so she could take her first pilot clients immediately.',
          problem:
            'Angela Baxter, a career counsellor with 20 years of experience, was launching a pilot "Career Discovery" program but had no web presence. Her existing tools — Jotform, Calendly, Stripe — lived in separate places with no single path connecting them.',
          solution:
            'I designed and built a single-page Astro 5 site in one week: three visual directions narrowed to one, a 10-section page with cream-and-navy rhythm, and an interactive gold SVG career path in the hero. All payment and booking links wired via Stripe Payment Links and Calendly — zero backend.',
          techDeepDive:
            'Astro 5 with fully static output. HTML 18 KB (5.5 KB gzipped), one CSS file, zero JS bundle files — build in 1.3 seconds. Five Content Collection schemas defined for future programmatic SEO pages. Deployment on Vercel with GitHub Actions CI.',
          features: [
            'Three visual directions explored before build',
            'Interactive SVG hero with hover-reveal career path nodes',
            'Zero JavaScript bundle — only two inline scripts',
            'Stripe × 3 + Calendly + Jotform link-based integrations',
            'Content Collections schemas for future SEO pages',
            'JSON-LD (Person, ProfessionalService, WebSite)',
          ],
        },
        {
          id: 'p-rate-calendar',
          title: 'Hotel Rate Calendar — Angular Pricing Engine',
          description:
            'A configurable hotel rate engine with a calendar UI, built in Angular 19 as a deliberate move from React to Angular. Weekend, holiday and peak-season rules compose through the Strategy Pattern, and an animated "How it works" page explains the system design using the real services, not mock numbers.',
          problem:
            'Hotel room rates shift with weekends, public holidays and peak seasons, and every new business rule tends to become one more if-statement in the pricing function. I wanted a model where adding a rule never means touching the existing ones, and I wanted to learn Angular properly by solving a real domain problem rather than a tutorial todo list.',
          solution:
            'Each rule implements a single PricingRule interface; the PricingEngineService applies enabled rules in order and multiplies their adjustments onto the base rate, so a new rule (say, a loyalty discount) is one class plus one registration. Holidays come from the Nager.Date API behind a HolidayService with a per-year cache, with loading and error state exposed as Signals, so the calendar never touches HTTP. Click any day for a line-by-line price breakdown; change the Reactive Forms config and every price updates immediately.',
          techDeepDive:
            'Standalone components, Signals and the new @if / @for control flow throughout, in TypeScript strict mode. The "How it works" figures are pure functions of a timeline, so play, step, scrub and speed come for free, and they run real instances of PricingEngineService and HolidayService fed by a simulated HttpHandler: holiday counts, error messages, cache hits and ignored stale responses all come from the actual code. Vitest (with Analog) covers rule stacking and edge cases such as a holiday on a weekend; Playwright E2E mocks the API with page.route(). CI runs lint → typecheck → test → build → E2E before deploying to GitHub Pages. Alongside it I wrote interactive learning notes, "From React to Angular", mapping React mental models onto Angular.',
          features: [
            'Composable rule engine (Strategy Pattern): weekend, holiday, peak season',
            'Signals-based HolidayService with per-year cache and error states',
            'Per-day price breakdown and live Reactive Forms configuration',
            'Animated, scrubbable "How it works" system-design walkthrough (EN / 中文)',
          ],
        },
        {
          id: 'p-datacenter-assets',
          title: 'Data-Centre Asset Management Platform',
          description:
            'Lead frontend on a client platform for managing data-centre inventory: 9 modules, 284 screens, four permission roles, and every write operation routed through a shared approval flow. The work here is architecture, not screens — decide once, compose everywhere.',
          problem:
            'A build this size fails by duplication, not by difficulty. Nine modules each needing CRUD, batch import, approvals, permissions and state pages is roughly 284 screens — and if every module solves those problems in its own way, the codebase becomes nine codebases. The real risk was not any single feature; it was the second engineer joining and having no single way to build a page.',
          solution:
            'I set the architecture first and made it non-negotiable. API-first boundaries keep business logic on the server, so the frontend stays a thin, testable layer. Server state goes through TanStack Query, global UI state through zustand, permissions through a context guard — one home per concern. Then I built the shared component library every module composes from, and a documented "golden path" for how a standard page is assembled, so new modules are wiring, not invention.',
          techDeepDive:
            'The decisive calls were about boundaries. The vendor admin template arrived with Redux-Saga wired through everything; I froze it rather than extending it, and routed all new data flow through TanStack Query so cache invalidation after a mutation is declarative instead of hand-managed. Approvals are a single component driven by config, not a per-module reimplementation, which is what makes the audit trail consistent. A mock API layer let the frontend be built and tested against the agreed contract before the backend existed — the schedule depended on those two tracks not blocking each other.',
          features: [
            'Reusable three-stage approval flow (initiator → reviewer → optional executive)',
            'Four-role RBAC with module-level access and field-level amount masking',
            'Batch .xlsx import as a three-step stepper with per-cell error reporting',
            'Shared component library plus a live showcase page for every primitive',
          ],
        },
        {
          id: 'p-toxintel',
          title: 'Toxicology Research Platform',
          description:
            'A Nuxt 3 analysis platform built for a university toxicology research team: mass-spectrum visualization, molecular similarity search, and reports that export straight out of a live analysis. Scientific tooling has a different bar — a plausible-looking chart is worse than no chart.',
          problem:
            'Researchers were reading spectral results in one tool, comparing candidate molecules in another, and rebuilding the write-up by hand in a third. The analysis was not the bottleneck — moving between the analysis and the document was. And in this domain the interface carries real risk: if the UI implies more certainty than the data supports, it does damage that a prettier chart cannot undo.',
          solution:
            'I built the analysis and the report as one continuous surface. Spectra render interactively with Plotly, candidate matches surface as a similarity heatmap and a comparison table, chemical structures draw from SMILES notation in the browser, and the finished analysis exports to PDF or Word carrying the same state the researcher was just looking at — no re-entry, no drift between screen and document.',
          techDeepDive:
            'Nuxt 3 static generation keeps hosting simple for the client while the analysis views stay fully interactive. Data access is centralized in composables (one per resource) so every screen shares the same fetching, error and toast behaviour rather than each page inventing its own. Export was the subtle part: PDF and Word are generated from the same structured analysis state as the on-screen view, so the document cannot silently disagree with the chart. The suite runs Vitest for components and composables plus Playwright end-to-end — in research tooling, a silently wrong number is the failure mode worth testing against.',
          features: [
            'Interactive mass-spectrum visualization with peak inspection',
            'Molecular similarity heatmap and candidate comparison table',
            'In-browser chemical structure rendering from SMILES',
            'PDF and Word report export from live analysis state',
          ],
        },
        {
          id: 'p-lucky-duck',
          title: 'Lucky Duck — Rewards Platform MVP',
          description:
            'A mobile-first MVP for a consumer rewards platform, designed and engineered end-to-end. The prototype is structured around measurable growth loops (acquisition, activation, retention) rather than static screens, so every interaction maps to a product hypothesis.',
          problem:
            "The hard part of a rewards product isn't building another marketplace — it's building enough momentum that people come back. A pile of disconnected screens doesn't prove that; it needs a coherent flow where every screen earns the next tap and maps to a real growth loop.",
          solution:
            'I designed a token-based design system (light + dark) and built the full primary happy flow as a working prototype: a mascot-led landing, low-friction signup with instant wallet setup, reward discovery with featured deals and odds, a portfolio of collections, and a confetti celebration moment — shipped on the exact stack the product would launch on.',
          techDeepDive:
            'Built as an Astro static page hosting a React island (mounted client:only to read the live theme with no flash). The interactive demo is a self-contained screen state machine animated with Framer Motion, driven by a single Palette abstraction so light/dark stay in lockstep. No backend coupling — the handoff for payments, credits and the odds engine stays clean.',
          features: [
            'Full clickable happy-flow prototype (5 core screens)',
            'Reusable light/dark design-system tokens',
            'Growth-loop structure: acquisition → activation → engagement → retention',
            'Animated celebration & mascot-led brand moments',
          ],
        },
        {
          id: 'p1',
          title: 'Personal AI German Tutor',
          description:
            'A voice-first language simulator for real-life German, built for my own integration in Germany. Whisper handles speech recognition, Gemini provides context-aware feedback on grammar and pronunciation, and the whole thing runs as a PWA. Textbook German is not street German; this closes that gap.',
          problem:
            "Traditional language apps are too rigid—they teach vocabulary but fail to build conversational confidence. Newcomers to Germany often struggle with the 'Sprechhemmung' (fear of speaking) because they lack a safe environment to practice chaotic, real-world scenarios like dealing with the Ausländerbehörde.",
          solution:
            "I engineered a 'Pocket Tutor' that simulates real-life pressure. It records user audio, transcribes it via Whisper, and uses a fine-tuned Gemini model to analyze syntax/grammar. It allows users to roleplay complex scenarios with instant feedback loops, functioning as a judgment-free conversation partner.",
          techDeepDive:
            "Architected with Next.js API routes to securely proxy requests and manage rate limits. The core innovation lies in the 'System Instructions'—forcing the LLM to output structured JSON that separates the 'corrected sentence' from the 'conversational reply,' enabling the UI to render distinct feedback components dynamically.",
          features: [
            'Real-time Speech Transcription (Whisper API)',
            'Context-Aware Grammar Correction (Gemini 2.0)',
            'German Bureaucracy Roleplay Scenarios',
            'Mobile-First PWA Architecture',
          ],
        },
        {
          id: 'p2',
          title: 'AI Smart Travel Expense Tracker',
          description:
            "Receipt in, structured data out. Gemini's multimodal parsing eliminates manual entry, while Supabase handles real-time group collaboration across currencies. The hard part was not the AI call; it was making the parsing reliable enough that users stop double-checking it.",
          problem:
            "Spreadsheets were killing the holiday vibe. During a multi-country trip, I realized splitting bills across EUR, JPY, and TWD was a logistical nightmare. My goal was simple yet ambitious: Eliminate manual data entry entirely. I wanted a 'fire-and-forget' solution where users snap a photo, and the system handles the math, currency, and splits instantly.",
          solution:
            "A 'Lovable' built application serving as an intelligent financial assistant. By leveraging Google Gemini (Multimodal AI) via Edge Functions, the app acts as a visual parser—reading complex receipts in seconds to extract merchants, dates, and totals, automatically converting them to the user's home currency.",
          techDeepDive:
            "Architecture focuses on security and latency. Utilized Google Gemini via Deno-based Edge Functions to process images without exposing API keys. Implemented strict Supabase Row Level Security (RLS) to ensure data isolation—a critical standard for financial privacy. Employed TanStack Query for optimistic updates, ensuring the app feels 'native-fast' even on unstable travel networks.",
          features: [
            'AI-Powered OCR & Currency Conversion (Gemini)',
            'Real-time Group Sync (Supabase Realtime)',
            'GDPR-Ready Privacy (Row Level Security)',
            'Interactive Google Maps integration',
            'Optimistic UI Updates (TanStack Query)',
          ],
        },
        {
          id: 'p4',
          title: 'Institutional Fintech Dashboard',
          description:
            'High-density financial visualization for institutional users, where API contract precision and rendering performance are non-negotiable. No AI here, deliberately: it demonstrates the frontend rigor that the AI projects are built on.',
          problem:
            "In institutional finance, data presentation cannot just be 'pretty'—it must be precise. The challenge was to consume a raw, extensive backend API and transform it into a user-friendly interface without losing data granularity or introducing rendering lag.",
          solution:
            'I spearheaded the frontend architecture, translating complex Swagger/OpenAPI definitions into a type-safe React application. The interface prioritizes data readability and responsiveness, utilizing component-driven development to ensure UI consistency across financial modules.',
          techDeepDive:
            'Implemented a robust Service Layer pattern to decouple UI logic from API communication. This allowed for transforming raw JSON from the Zeabur-hosted backend into consumable UI state while maintaining strict type safety via TypeScript interfaces, ensuring zero runtime errors in financial calculations.',
          features: [
            'High-Density Data Tables',
            'Strict Swagger/OpenAPI Integration',
            'Real-time Asset Valuation Updates',
            'Component-Driven UI Architecture',
          ],
        },
        {
          id: 'p-tomato',
          title: 'Daily Tomato Todo',
          description:
            'A Vue 3 + Pinia daily planner where the todo list and the Pomodoro timer are one product, not two features. Swipeable day cards, a calendar hidden behind the header date, and a focus mode that takes over the whole screen on purpose.',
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
          id: 'p-portfolio',
          title: 'This Site — From SPA to Astro Islands',
          description:
            'The site you are reading. Rebuilt from a fully client-rendered React SPA into Astro with islands architecture, then tuned until the mobile numbers stopped being embarrassing. Every optimization is written up in the blog, including the ones that did not work.',
          problem:
            'The previous version shipped the entire page as a React bundle: a hero that is pure text still cost a full hydration pass before anything rendered. On desktop the damage was invisible. On a mid-range phone it was the whole first impression — and a frontend engineer whose own portfolio has bad Core Web Vitals has an argument problem.',
          solution:
            'I moved the site to Astro and re-drew the line between static and interactive. The hero renders as plain HTML with zero JavaScript; each interactive region became its own island with a hydration directive matched to how soon it actually matters — client:load for navigation, client:visible for sections below the fold, client:idle for anything low-priority. Language switching in the static hero is a sub-1KB inline script rather than a reason to hydrate.',
          techDeepDive:
            'Islands are the headline, but the mobile score came from the unglamorous parts: self-hosting Outfit and Playfair Display as latin subsets to remove render-blocking CDN round-trips, inlining critical hero CSS to stop layout shift, splitting the React vendor chunk so islands do not drag in each other\'s dependencies, and converting the image set to WebP. The three.js hero accent is deliberately the strictest case — lazy-loaded, desktop-only, and disabled under prefers-reduced-motion, so the decorative layer can never cost a mobile visitor anything.',
          features: [
            'Per-component hydration (client:load / client:visible / client:idle)',
            'Self-hosted font subsets, replacing render-blocking CDN requests',
            'Trilingual blog (EN/DE/ZH) with per-language filtering and JSON-LD',
            'WebP image pipeline, service-worker caching, critical CSS inlining',
          ],
        },
      ],
    },
    about: {
      tagline: 'The Person Behind the Pixels',
      title: 'Never two careers.',
      subtitle: 'One education.',
      intro:
        "My degree is in <strong class='text-stone-900 font-medium'>Computer Simulation and Design</strong>, where programming, 3D graphics, and visual design were a single curriculum. My Master's thesis was a <strong class='text-stone-900 font-medium'>3D virtual museum guide</strong> built in Unity, then validated with quantitative usability research. Design and engineering have been <strong class='text-stone-900 font-medium'>one job</strong> for me ever since — which is why I own the architecture and the interface decisions together, rather than waiting for a finished spec to arrive.<br /><br />In practice that means starting where the problem is still ambiguous: running discovery with domain experts, shaping the data model, then building the backend, the frontend, and the AI layer on top. LLM features especially live or die on interface decisions — how uncertainty is shown, when to ask for confirmation, where automation should stop and a human should decide. Those are design problems and engineering problems at the same time, and I have always worked on both sides of that line.",
      educationTitle: 'Education & Research',
      globalTitle: 'Global Perspective & Resilience',

      education: [
        {
          degree: 'M.S. Information & Learning Technology',
          school: 'National University of Tainan',
          year: '2009 — 2011',
          desc: 'Thesis: a first-person <strong>3D virtual museum guide</strong> built in <strong>Unity</strong>, validated with quantitative user research (SUS/IPO models). Degree <strong>ZAB-recognized in Germany</strong>.',
        },
        {
          degree: 'B.S. Computer Simulation & Design',
          school: 'Shih Chien University',
          year: '2005 — 2009',
          desc: 'Foundation in 3D logic and visual programming. Capstone Project: Engineered a fully functional e-commerce web platform.',
        },
      ],
      global: [
        {
          title: 'Based in Germany',
          role: 'Achstetten, near Ulm',
          year: 'Now',
          icon: '🇩🇪',
          desc: 'Living and working in southern Germany with full work authorization (Aufenthaltserlaubnis). Mandarin native, English fluent, German in training.',
        },
        {
          title: 'TrendMicro Global AI Contest',
          role: 'Innovation Award Winner',
          year: '2023',
          icon: '🏆',
          highlight: true,
          desc: "Conceptualized 'GrandKid', an AI companion for elderly care. Recognized for innovative LLM application.",
        },
        {
          title: 'Honeymoon Backpacking Expedition',
          role: 'Chile, Argentina & Antarctica',
          year: '2020',
          icon: '🌎',
          desc: 'A 60-day self-guided honeymoon for two hikers: Torres del Paine, Iguazú Falls, the Atacama Desert, Patagonia, and Antarctica.',
        },
        {
          title: 'Wildlife Conservation Volunteer',
          role: 'Harnas Foundation, Namibia',
          year: '2013',
          icon: '🦁',
          desc: 'Collaborated with international teams on wildlife rehabilitation. Learned patience and execution in resource-constrained settings.',
        },
        {
          title: 'Working Holiday',
          role: 'Vancouver, Canada',
          year: '2012',
          icon: '🍁',
          desc: 'Year-long immersion in multicultural work environments, strengthening cross-cultural communication early in my career.',
        },
      ],
    },
    contact: {
      tagline: 'Open to opportunities',
      titlePart1: "Let's build something",
      titlePart2: 'that ships.',
      subtitle:
        'Open to senior frontend and AI engineering roles (hybrid Ulm or remote), and selective technical consulting.',
      startProject: 'Get in Touch',
      linkedinProfile: 'LinkedIn Profile',
      bookCall: 'Prefer a call? Book 30 minutes',
    },
    footer: {
      copyright: 'Shueny',
      allRightsReserved: 'All Rights Reserved',
      impressum: 'Impressum',
      privacyPolicy: 'Privacy Policy',
      designedWith: 'Astro',
    },
    cookieConsent: {
      title: 'Cookie Preferences',
      description:
        'With your consent, this site uses Google Analytics and Microsoft Clarity to measure visits and see how pages are used. Nothing is loaded until you accept. You can change your choice at any time under “Cookie Settings” in the footer.',
      customize: 'Customize',
      rejectAll: 'Reject All',
      acceptAll: 'Accept All',
      cookieSettings: 'Cookie Settings',
      necessaryCookies: 'Necessary Cookies',
      necessaryCookiesDesc: 'Remember your language and this cookie choice in your browser. No tracking, nothing sent to third parties.',
      alwaysActive: 'Always Active',
      analyticsCookies: 'Analytics Cookies',
      analyticsCookiesDesc:
        'Google Analytics (visit statistics) and Microsoft Clarity (heatmaps and session recordings). Both set cookies and may transfer data to the USA (EU-US Data Privacy Framework). Off unless you turn it on.',
      savePreferences: 'Save Preferences',
      cancel: 'Cancel',
    },
    projectModal: {
      close: 'Close',
      theChallenge: 'The Challenge',
      theSolution: 'The Solution',
      technicalArchitecture: 'Technical Architecture',
      keyFeatures: 'Key Features',
      visualOverview: 'Visual Overview',
      liveDemoNote: 'Live demo available upon request due to API costs.',
      contactForDemo: 'Contact for Demo',
      launchLiveApp: 'Launch Live App',
      viewSource: 'View Source on GitHub',
      interestedInStack: 'Interested in this stack?',
      checkOutLiveApp:
        'Check out the live application to see the performance optimizations in action.',
    },
    writing: {
      label: 'From the Blog',
      titlePart1: 'Writing',
      titlePart2: '& Notes',
      subtitle:
        'Build logs and technical notes — performance work with the numbers attached, case studies from shipped products, and what AI search changes about content.',
      readPost: 'Read post',
      viewAll: 'View all posts',
    },
    common: {
      changeLanguage: 'Change Language',
    },
  },
  DE: {
    nav: {
      work: 'Projekte',
      services: 'Leistungen',
      about: 'Über mich',
      experience: 'Erfahrung',
      contact: 'Kontakt',
      skills: 'Skills',
      impact: 'Impact',
      analysis: 'Analysis',
      projects: 'Projects',
      blog: 'Blog',
      common: {
        changeLanguage: 'Change Language',
      },
    },
    hero: {
      location:
        'Ansässig in Deutschland (MEZ) | Verfügbar für Hybrid (Ulm) & Global Remote',
      locationMobile: 'Deutschland (MEZ) | Hybrid & Remote',
      title1: 'Fullstack Product',
      title2: 'Engineer &',
      title3: 'KI-Lösungen',
      title3Suffix: 'Builder',
      subtitle:
        'Frontend-Architektur, die skaliert. KI-Features, die live gehen.',
      description:
        'Neun Jahre React und TypeScript in Automotive-Cybersecurity, B2B-SaaS und E-Commerce, davon dreieinhalb Jahre bei VicOne (Trend Micro) als alleiniger Frontend-Engineer. Seit 2025 selbstständig: leitender Frontend-Engineer für Enterprise-Plattformen und LLM-Produkte von A bis Z — RAG-Pipelines, Agent-Workflows und Interfaces, denen Menschen vertrauen.',
      ctaPrimary: 'Projekte ansehen',
      ctaSecondary: 'Kontakt aufnehmen',
      scroll: 'Scrollen',
    },
    services: {
      capabilities: 'Was ich mache',
      titlePart1: 'Drei Dinge,',
      titlePart2: 'mit Tiefe',
      subtitle:
        'Frontend-Architektur, KI-Integration und die Engineering-Praktiken, die beides wartbar halten.',

      service1Title: 'Frontend-Architektur im großen Maßstab',
      service1Desc:
        'React, Next.js, Vue 3 und Nx-Monorepos für komplexe Fachdomänen. Ich entwerfe Komponentensysteme und Micro-Frontend-Strukturen, die auch bei wachsenden Teams und Codebasen schnell und wartbar bleiben.',

      service2Title: 'KI-Integration, die live geht',
      service2Desc:
        'Mehr als API-Aufrufe: RAG-Pipelines, Prompt-Orchestrierung, multimodales Parsing und kostenbewusstes Model-Routing. Ich habe KI-Features als alleiniger Engineer gebaut, vom Schema-Design bis zum Produktiv-Deployment.',

      service3Title: 'Engineering-Qualität & Mentoring',
      service3Desc:
        'Automatisierte Tests (Cypress, Playwright), Code-Review-Kultur und Legacy-Refactoring. Ich hebe das Qualitätsniveau im Team, damit Qualität nicht von einer einzelnen Person abhängt.',
    },
    techStack: {
      label: 'Technisches Toolkit',
      titlePart1: 'Technologien',
      titlePart2: '& Tools',
      subtitle:
        'Die Werkzeuge hinter der Arbeit. Frontend ist der Kern, KI-Engineering der Vorsprung und Testing die Gewohnheit.',
      categories: {
        frontendArch: 'Frontend & Architektur',
        aiBackend: 'KI-Engineering & Backend',
        qaDevops: 'QA & DevOps',
        growthDesign: 'Design & Produkt',
      },
    },
    impact: {
      tagline: 'Nachgewiesene Erfolge',
      // 標題建議用 "Erfolgsbilanz" (成功記錄/業績) 或保留 "Impact Dashboard"
      // "Erfolgsbilanz" 對傳統德企很有吸引力
      titlePart1: 'Erfolgsbilanz &',
      titlePart2: 'Kennzahlen',

      subtitle:
        'Zahlen aus echten Produktivsystemen bei VicOne, Synttro und Citiesocial sowie aus Kundenplattformen, die ich seit 2025 selbstständig umgesetzt habe — keine Schätzungen aus Side-Projects.',

      // Metric 1: 50% Faster Time-to-Market
      impact1Value: '50%',
      impact1Title: 'Beschleunigte Markteinführung', // 比單純的 "Schneller" 更正式
      impact1Tag: 'AUTOMATISIERTE QA-PIPELINES', // 強調流程自動化
      impact1Desc:
        'Reduzierung der Regressionstest-Zyklen durch nahtlose Integration von Cypress & TestRail.',

      // Metric 2: 30% Performance Boost
      impact2Value: '30%',
      impact2Title: 'Performance-Steigerung', // 德國 IT 通用術語
      impact2Tag: 'MODULARE SYSTEMARCHITEKTUR', // "Systemarchitektur" 聽起來非常穩固
      impact2Desc:
        'Verbesserte Ladezeiten und Skalierbarkeit durch den Einsatz von Next.js & Nx Monorepos.',

      // Metric 3: 40% Conversion Uplift
      impact3Value: '40%',
      impact3Title: 'Conversion-Optimierung', // 強調優化的結果
      impact3Tag: 'DATENBASIERTE UX-STRATEGIE', // 強調不是憑感覺，是憑數據
      impact3Desc:
        'Optimierung der E-Commerce-Funnels basierend auf Analysen des Nutzerverhaltens.',
    },
    analysis: {
      title: 'Technische Analyse',
      subtitle: 'Detaillierte Einblicke in technische Implementierungen',
      analysis1Title: 'Performance-Optimierung',
      analysis1Desc:
        'Analyse und Optimierung kritischer Rendering-Pfade zur Verbesserung der Ladezeiten.',
      analysis2Title: 'Architektur-Review',
      analysis2Desc:
        'Bewertung der Systemarchitektur und Vorschläge zur Verbesserung der Skalierbarkeit.',
    },
    experience: {
      titlePart1: 'Professional',
      titlePart2: 'Trajectory',
      description:
        'Neun Jahre Frontend-Engineering in E-Commerce, B2B-SaaS und Automotive-Cybersecurity, davor drei Jahre Designpraxis, seit 2025 selbstständige Kundenprojekte. Ich habe erlebt, wie aus jQuery-Spaghetti React-Ökosysteme wurden, und Teams durch diese Migration geführt.',
      keyAchievements: 'Schlüsselerfolge',
      items: [
        {
          id: 'exp0',
          role: 'Selbstständiger Frontend- & KI-Engineer',
          company: 'Freelance & eigene Produkte',
          period: 'Mär 2025 - heute',
          description:
            'Kundenprojekte als leitender Frontend-Engineer für langfristige Enterprise- und Forschungsplattformen, parallel dazu eigene KI-Produkte von A bis Z.',
          achievements: [
            'Plattform für Rechenzentrums-Assetverwaltung: leitender Frontend-Engineer für einen zweiphasigen Aufbau mit rund 289 Personentagen über 9 Module und 284 Screens. Architektur gesetzt — API-First-Grenzen, TanStack Query, zustand, RBAC per Context — plus die gemeinsame Komponentenbibliothek, aus der sich jedes Modul zusammensetzt.',
            'Wiederverwendbaren dreistufigen Freigabe-Workflow und RBAC mit vier Rollen samt feldgenauer Betragsmaskierung gebaut, sodass Berechtigungen und Audit-Trails einmal definiert und nicht pro Modul neu implementiert werden.',
            'Toxikologie-Forschungsplattform für ein universitäres Forschungsteam: Nuxt-3-Spektralanalyse mit Plotly-Massenspektren, Heatmaps zur molekularen Ähnlichkeit, Strukturdarstellung im Browser und PDF-/Word-Export direkt aus dem laufenden Analysezustand.',
            'Pilotfit: eine Full-Stack-KI-Plattform für die Jobsuche im Alleingang umgesetzt, im Einsatz mit echten Beta-Nutzern. Hybrides RAG über pgvector, ein LangGraph-Agent mit sitzungsübergreifendem Gedächtnis und gestaffeltes Model-Routing, das die Inferenzkosten um 84% senkte.',
            'Eigene Produkte vollständig ausgeliefert: Lucky Duck Rewards-MVP und Daily Tomato Todo (Vue 3 + Pinia).',
            'Diese Website von einer clientseitig gerenderten React-SPA auf Astro Islands mit partieller Hydration, selbst gehosteten Fonts und dreisprachigem Blog umgebaut.',
          ],
        },
        {
          id: 'exp1',
          role: 'Senior Frontend-Entwickler',
          company: 'VicOne (Trend Micro)',
          period: 'Sep 2021 - Feb 2025',
          description:
            'Entwicklung von Cybersicherheitssoftware und -dienstleistungen für die Automobilindustrie. Spezialisiert auf Micro-Frontends, KI-Integration und automatisierte Tests.',
          achievements: [
            'Automatisierte UI-End-to-End-Tests mit Cypress und TestRail, Reduzierung der QA-Zykluszeit um 50%.',
            'Implementierung einer B2B VSOC-Plattform mit Nx Monorepo, Reduzierung der menschlichen Fehlerrate um 80%.',
            'Entwicklung mehrsprachiger Websites (Next.js/i18n), Verbesserung der Render-Geschwindigkeit um 30% und SEO.',
            'Integration von Azure OpenAI in Wagtail CMS zur automatischen Analyse von Quell-URLs.',
            'Refactoring von Legacy-Apps zu modularen Micro-Frontends mit Nx, React und Vitest.',
          ],
        },
        {
          id: 'exp2',
          role: 'Senior Frontend-Entwickler',
          company: 'Synttro',
          period: 'Mai 2020 - Sep 2021',
          description:
            'Entwicklung von Team-Collaboration-CMS-Systemen für die B2B-Bauindustrie.',
          achievements: [
            'Entwicklung eines Drag-and-Drop-Formular-Builders mit React DnD und Schema-Validierung.',
            'Entwicklung von digitalen Signatur-Genehmigungsabläufen mit Canvas-basierter Skizzen-Eingabe.',
            'Steigerung der Zusammenarbeitseffizienz um 60% durch ein maßgeschneidertes B2B-System.',
            'Automatisierung von E2E-Tests mit Puppeteer, Erreichung von über 80% Testabdeckung.',
          ],
        },
        {
          id: 'exp3',
          role: 'Frontend-Entwickler',
          company: 'Citiesocial',
          period: 'Mai 2018 - Aug 2019',
          description:
            'Online-Auswahlshop, etabliert von Shopify. Fokus auf E-Commerce-Optimierung.',
          achievements: [
            'Entwicklung von Shopify-Oberflächen, Steigerung der Conversion-Rate um 10%.',
            'Optimierung von SEO-Strategien, Sicherung von Rankings auf der ersten Seite (10% Traffic-Steigerung).',
            'Reduzierung der Startzeit von Aktivitätsseiten von 1 Woche auf 1 Tag durch Templates.',
            'Integration von Hotjar und GA/GTM für datengesteuerte UI-Optimierungen.',
          ],
        },
        {
          id: 'exp4',
          role: 'Entwickler',
          company: 'MOMO (Fubon Multimedia)',
          period: 'Aug 2016 - Mär 2018',
          description: 'Führendes Online-Einzelhandelsunternehmen in Taiwan.',
          achievements: [
            'Refactoring von Desktop- und Mobile-Homepage-Oberflächen für Barrierefreiheit.',
            'Nutzung von GA-Daten zur Personalisierung von Suchergebnissen und Vorschlägen.',
            'Verbesserung der SEO-Rankings auf Top 3 durch Optimierung von Metadaten und Keywords.',
          ],
        },
        {
          id: 'exp5',
          role: 'Grafik- & Web-Designer',
          company: 'Skyway Inc. & TUKEEN Inc.',
          period: '2013 - 2016',
          description: 'Design-Hintergrund-Grundlage.',
          achievements: [
            'Wartung von Websites und Optimierung der UI für KMU.',
            'Verwaltung von Fotografie, Branding und Ausstellungsmaterialien.',
          ],
        },
      ],
      education: {
        label: 'Ausbildung',
        website: 'Website des Fachbereichs',
        items: [
          {
            id: 'edu0',
            degree: 'M.Sc. Information & Learning Technology',
            school: 'National University of Tainan',
            department: 'Department of Information and Learning Technology',
            url: 'http://ilt.nutn.edu.tw/',
            period: '2009 - 2011',
            description: 'Ein Masterstudiengang, der Informationstechnologie mit Lerntheorie verbindet, aufgebaut um E-Learning-Systeme und digitale Lerninhalte.',
            focus: [
              'Kernausbildung in Forschungsmethoden und quantitativer Datenanalyse, auf der jede Masterarbeit im Studiengang aufbaut.',
              'Zwei Schwerpunkte: E-Learning-Systeme (Lernplattformen, web-basiertes und adaptives Lernen) und digitale Lerninhalte (Instructional Design, multimediale Materialien).',
              'Technologie gezielt für Instructional Design und die Entwicklung von Lernmaterialien einsetzen, mit messbar besserem Lernerfolg als Ziel.',
              'Masterarbeit: ein virtueller 3D-Museumsführer aus der Ich-Perspektive in Unity, validiert mit quantitativer Nutzerforschung (SUS- und IPO-Modell).',
              'Abschluss von der ZAB (Zentralstelle für ausländisches Bildungswesen) in Deutschland anerkannt.',
            ],
            areas: [
              'HCI',
              'E-Learning-Systeme',
              'Instructional Design',
              'Forschungsmethoden',
            ],
          },
          {
            id: 'edu1',
            degree: 'B.Sc. Computer Simulation & Design',
            school: 'Shih Chien University',
            department: 'Department of Computer Simulation and Design (Campus Kaohsiung)',
            url: 'https://csd.kh.usc.edu.tw/',
            period: '2005 - 2009',
            description: 'Ein angewandter Designstudiengang, in dem Programmierung, 3D-Grafik und visuelles Design ein gemeinsames Curriculum waren.',
            focus: [
              'Informationstechnologie und kreatives Design in einem Curriculum: Programmierung, 3D-Modellierung, Computeranimation und interaktive Medien.',
              'Praxisorientiert und projektbasiert, mit Arbeiten für Ausstellungen und Designwettbewerbe.',
              'Abschlussprojekt: das Frontend einer voll funktionsfähigen E-Commerce-Plattform inklusive des gesamten Kaufprozesses.',
              'Der Fachbereich heißt heute Digital Multimedia & Game Design und bleibt auf Games, Animation und digitale Inhalte ausgerichtet.',
            ],
            areas: [
              '3D-Modellierung',
              'Computeranimation',
              'Interaktionsdesign',
              'Programmierung',
            ],
          },
        ],
      },
    },
    projects: {
      label: 'Innovation & Impact',
      titlePart1: 'Featured',
      titlePart2: 'KI & Web-Lösungen',
      subtitle:
        'Jedes Projekt beantwortet dieselbe Frage: Können KI-Fähigkeiten zu Features werden, auf die sich echte Nutzer verlassen? End-to-end gebaut, von der Datenpipeline bis zum Interface.',
      viewCaseStudy: 'Fallstudie ansehen',
      newBadge: 'Neu',
      categories: {
        frontend: 'Frontend',
        fullstack: 'Full Stack',
        design: 'Design',
      },
      filterLabel: 'Was baue ich?',
      searchPlaceholder: 'Nach Stack, Branche oder Stichwort suchen…',
      searchAriaLabel: 'Projekte durchsuchen',
      domains: {
        all: 'Alle Projekte',
        ai: 'KI-Produkte',
        fintech: 'Fintech',
        enterprise: 'Enterprise-Plattformen',
        data: 'Daten & Forschung',
        consumer: 'Consumer-Apps',
        mvp: 'MVP & Design',
      },
      resultsCount: '{count} von {total} Projekten',
      noResults: 'Dazu passt noch nichts. Probieren Sie ein anderes Stichwort oder setzen Sie die Filter zurück.',
      clearFilters: 'Filter zurücksetzen',
      prevProject: 'Vorherige Projekte',
      nextProject: 'Nächste Projekte',
      goToPage: 'Zu Seite {page}',
      showingRange: '{from}–{to} von {total}',
      showingOne: '{index} von {total}',
      data: [
        {
          id: "p-photo3d",
          title: "Photo 3D — Landschafts-Parallaxe im Browser",
          description: "Macht aus einem Landschaftsfoto ein 2.5D-Video mit fahrender Kamera. KI-Tiefenschätzung und WebGL2-Rendering laufen auf dem eigenen Gerät; das Foto wird nie hochgeladen.",
          problem: "Ein Reisefoto ist flach und schnell weggewischt. Für Tiefe muss man private Bilder meist irgendwo hochladen. Ich wollte den Effekt, ohne dass etwas das Gerät verlässt.",
          solution: "Depth Anything V2 schätzt die Tiefe in einem Web Worker, ein WebGL2-Shader projiziert das Foto während der Kamerafahrt neu, MediaRecorder speichert eine Schleife als Video. Bei GPS-Daten lässt sich auf Wunsch eine Offline-Minikarte einblenden.",
          techDeepDive: "Ray Marching mit korrekter Verdeckung hält Motive an Tiefenkanten intakt. Freigelegte Lücken werden aus einem pro Foto berechneten Backdrop gefüllt. Die End-to-End-Tests rendern eine generierte Szene mit eindeutigen Farben und angehaltener Zeit und zählen Pixel.",
          features: [
            "Tiefenschätzung im Browser (WebGPU, WASM-Fallback)",
            "Kreisen, Schwenken, Heranfahren",
            "Ziehen zum Drehen, Zoomen per Rad oder Fingern",
            "Videoexport einer Schleife (MP4 / WebM)",
            "Offline-Minikarte, pro Foto wählbar",
          ],
        },
        {
          id: "p-scan-inventory",
          title: "Scan Inventory — Vom Anlagen-Scan zum prüfbaren Inventar",
          description: "Web-Plattform, die einen Laserscan mit 151,9 Mio. Punkten im Browser streamt, die Objekte auflistet und in einer Prüfliste mit dem R&I-Fließbild abgleicht.",
          problem: "Objekte im 3D-Scan zu finden ist nur die halbe Arbeit. Man muss wissen, was wo steht, ob es zum Fließbild passt und welchen Ergebnissen man trauen kann.",
          solution: "Eine Offline-Pipeline in Python erzeugt Detailstufen-Kacheln und kleine JSON-Dateien. Eine React-App zeigt Punktwolke, Inventar, Prüfliste und Dashboard über eine Datenschnittstelle mit zwei Implementierungen (FastAPI + PostgreSQL oder statische Demo). Die Erkennungen stammen aus manuellen Annotationen des NORA-Datensatzes (CC BY 4.0); es wurde kein Modell trainiert.",
          techDeepDive: "Potree-Octree-Streaming mit 3 Mio. Punkten Budget, GPU-Picking über Instanz-IDs, Eye-Dome Lighting, aus OpenAPI generierte Typen und eine Contract-Test-Suite für beide Datenquellen.",
          features: [
            "151,9 Mio. Punkte im Browser gestreamt",
            "Auswahl in 3D und in der Tabelle",
            "Prüfliste mit 45 Punkten und Historie",
            "Zonen-Dashboard und CSV-Export",
            "Contract-Tests für API und statische Daten",
          ],
        },
        {
          id: 'p-security-quest',
          title: "Security Quest — Frontend-Sicherheit als Pixel-Art-Abenteuer",
          description:
            "Ein interaktiver Lernbeitrag im niedlichen 8-Bit-Stil zu den häufigsten Sicherheitsproblemen im Frontend. Ein Pixel-Art-Player zeigt jeden Angriff und die Abwehr, die ihn stoppt, dazu Labore zum Ausprobieren, auf Englisch, Chinesisch und Deutsch.",
          problem:
            "Frontend-Sicherheit wird meist als Liste von Abkürzungen gelehrt: XSS, CSRF, CORS, CSP. Man lernt die Namen, kann sich aber nicht vorstellen, was zwischen Browser, Server und Angreifer tatsächlich hin- und hergeht. Die Lösungen wirken dann wie Regeln statt wie Folgen davon, wie das Web funktioniert.\n\nIch wollte ein Format, in dem man jeden Angriff Schritt für Schritt ablaufen sieht, genau erkennt, an welcher Stelle die richtige Abwehr ansetzt, und es selbst ausprobieren kann, ohne dass jemals etwas wirklich ausgeführt wird.",
          solution:
            "Der Beitrag ordnet die Probleme vier Grundursachen zu (Injection, missbrauchtes Browser-Verhalten, falsch gesetzte Vertrauensgrenzen, Lieferkette und Transport). Ganz oben spielt Security Quest sie als Pixel-Spiel ab: START, vier Welten mit Stages, CLEAR. Jede Stage zeigt eine Titelkarte, fünf Angriffsschritte, bei denen eine Münze oder eine Bombe zwischen den Figuren hüpft, und dann die Abwehr: ein Schild, BLOCK! und der zurückgeschleuderte Angriff.\n\nJedes Thema hat einen eigenen Angriffs-Player mit Abwehr-Schalter, sieben haben Labore: ein XSS-Simulator, eine Token-Diebstahl-Konsole, ein CORS-Prüfstand, ein Weiterleitungs-Prüfer mit dem echten URL-Parser, ein CSP-Umschalter, ein aufdeckbares Clickjacking-Overlay und ein SRI-Check mit echten SHA-384-Hashes. Am Ende stehen eine interaktive Checkliste und ein Szenario-Quiz.",
          techDeepDive:
            "Umgesetzt als React-Islands in Astro-MDX mit client:visible, damit der lange Beitrag leicht bleibt. Der Player hängt an einem einzigen Abspielkopf: Aus gemeinsamen Themendaten entsteht eine Zeitleiste aus Beats (Titel, Angriffsschritte, Abwehr), und Szene, Dialogtext, Tippeffekt und Steuerung sind reine Funktionen der aktuellen Zeit. Dadurch sind Springen, Kapitelwechsel und Geschwindigkeit trivial. Die Szene ist ein 320×180-SVG mit scharfen Kanten; Sprites sind Zeichenraster mit Paletten-Tausch für Angreifer-Figuren, Beschriftungen liegen im HTML mit Container-Query-Einheiten, damit CJK-Text überall lesbar bleibt.\n\nDas Weiterleitungs-Labor nutzt den WHATWG-URL-Parser, sodass //evil.com und /\\evil.com sich genau wie im Browser verhalten; das SRI-Labor hasht mit Web Crypto. Playwright-Suites prüfen den Player, jeden Angriffsablauf in allen drei Sprachen, jedes Labor-Ergebnis, blockiertes localStorage und das Mobil-Layout, mit Mutationstests als Nachweis, dass die Tests bei kaputter Logik fehlschlagen. Nebenbei wurde ein seitenweiter Fehler behoben, bei dem blockiertes localStorage jeden mehrsprachigen Beitrag leerte.",
          features: [
            "Erklärstück im Video-Player-Stil: Abspielen, Kapitelsprünge, 1x–2x, per Tastatur bedienbare Zeitleiste und tippende Dialogbox",
            "Eigene Pixel-Sprites als SVG, niedlicher Retro-8-Bit-Look im Beitrag und in 15 eigenständigen Animationen",
            "Angriffs-Player pro Thema mit Abwehr-Schalter, der den Ablauf an der richtigen Stelle stoppt",
            "Sieben Labore; das XSS-Labor analysiert Eingaben nur und führt nie etwas aus",
            "Englisch, Chinesisch und Deutsch, reduzierte Bewegung, funktioniert ab 375px",
          ],
        },
        {
          id: 'p-dream-globe',
          title: 'Dream Globe — Interaktive 3D-Nachterde',
          description:
            'Ein interaktiver 3D-Globus der Erde bei Nacht, auf dem Menschen ihre Träume an realen Orten markieren. Jedes Land (258) und jeder Bundesstaat bzw. jede Provinz (4.596) lässt sich hovern, anklicken und offline durchsuchen, gebaut mit React und reinem Three.js, ohne Karten-SDK.',
          problem:
            'Karten-SDKs machen Globen einfach, bis man etwas will, das sie nicht vorgesehen haben: eigenes Nacht-Styling, Grenzen, die der Kugel folgen, ein Detailpanel für jede der 4.596 Regionen und eine Suche, die ohne Netzwerk funktioniert. Ich wollte die ganze Welt bis auf Bundesstaat-Ebene erkundbar machen und dabei eine statische Seite ohne Tile-Server und ohne API-Keys bleiben.',
          solution:
            'Ich habe den Globus direkt auf Three.js gebaut. Natural-Earth-Daten (1:10m) werden beim Build zu einer einzigen TopoJSON-Topologie vereinfacht, sodass Länder- und Regionsgrenzen dieselben Bögen teilen und exakt übereinanderliegen. Hover und Klick laufen über Strahl-Kugel-Schnitt → Lat/Lng → Point-in-Polygon und steuern Highlights, Fly-to-Kamerafahrten und ein Regionspanel mit Einwohnerzahl, BIP, Hauptstadt, Nachbarn, größten Städten und den dort markierten Träumen. Die Suche umfasst Träume, Länder, Regionen (englische, lokale und chinesische Namen, ISO-Codes) und rund 7.000 Städte, komplett offline, mit Open-Meteo-Geocoding als Fallback.',
          techDeepDive:
            'Die Szene ist ein reines Three.js-Modul, getrennt von der React-Shell: React verwaltet Zustand und Auswahl, die Render-Loop rendert nie über React neu. Ein Build-Skript (mapshaper) erzeugt aus den Natural-Earth-Quellen rund 3,9 MB TopoJSON (~1,2 MB gzipped), die im Repo liegen, sodass Builds nie das Netzwerk brauchen. Regionsflächen werden auf der Kugel trianguliert; Labels werden im DOM gesetzt, per Zoom über Natural-Earth-min_label/scalerank gefiltert und beim Drehen stabil gehalten. Geo-Mathematik, Suche und 3D-Layer sind mit Vitest getestet, Playwright läuft E2E gegen den Production-Build, und jeder Push auf main wird nach Lint und Tests auf GitHub Pages deployt.',
          features: [
            'Alle Länder (258) und Regionen (4.596) mit kugelfolgenden Grenzen',
            'Strahl-Kugel-Picking → Point-in-Polygon für Hover, Klick und Fly-to',
            'Zoomabhängige Labels für Länder, Regionen und ~7.000 Städte mit Kollisionsvermeidung',
            'Offline-Suche, Deep Links (#/JPN), geführte Tour und mobile Bottom Sheets',
          ],
        },
        {
          id: 'p3',
          title: 'Pilotfit — KI-Plattform für die Jobsuche',
          description:
            'Eine Full-Stack-KI-Plattform, die das Chaos der Jobsuche in strukturierte Strategie verwandelt, solo gebaut und mit echten Beta-Nutzern im Betrieb.',
          problem:
            "Jobsuche ist ein Datenproblem, das als Dokumentproblem getarnt ist. Das Lesen von Hunderten unstrukturierter Stellenbeschreibungen erzeugt kognitive Überlastung und macht es schwierig, Qualifikationslücken objektiv zu quantifizieren (z.B. 'Fehlt mir React oder nur Next.js?'). Ich brauchte ein Tool, um das Signal im Rauschen zu finden.",
          solution:
            'Ich habe die Plattform solo und end-to-end gebaut: FastAPI-Backend, React-Frontend und eine Agenten-Schicht, die rohe Stellenanzeigen in strukturierte Strategie übersetzt. Sie läuft mit echten Beta-Nutzern, was das Engineering ehrlich hält: Zuverlässigkeit, Kosten und Vertrauen zählen mehr als Demo-Politur.',
          techDeepDive:
            'Unter der Haube: hybride RAG-Suche, die pgvector-Embeddings mit strukturierten Filtern kombiniert, ein LangGraph-Coaching-Agent, der Kontext über Sessions hinweg hält, und gestuftes Model-Routing, das die Inferenzkosten um 84 Prozent senkte, ohne die Ausgabequalität zu verschlechtern. Das Frontend stellt den Agentenzustand transparent dar, sodass Nutzer immer wissen, was das System tut und warum. Die Lektion dieses Projekts: In KI-Produkten ist das Modell 20 Prozent der Arbeit; Zuverlässigkeit, Kosten und Interface-Vertrauen sind die anderen 80.',
          features: [
            'Hybride RAG-Suche (pgvector + strukturierte Filter)',
            'LangGraph-Coaching-Agent mit Session-übergreifendem Gedächtnis',
            'Gestuftes Model-Routing (84% geringere Inferenzkosten)',
            'Transparente Darstellung des Agentenzustands',
          ],
        },
        {
          id: 'p-rag-explainer',
          title: 'RAG × pgvector — Animierte Erklärung',
          description:
            'Eine sechseinhalbminütige animierte Erklärung von Retrieval-Augmented Generation mit PostgreSQL + pgvector als Vektorspeicher. Eine Support-Frage („Ich habe es vor 10 Tagen gekauft. Kann ich es noch zurückgeben?“) führt von aufgeteilten Firmendokumenten bis zur Antwort mit Quelle, mit zwei Kapiteln dazu, was pgvector tatsächlich speichert und wobei es hilft. Zweisprachig (EN / 中文), 10 Kapitel, läuft offline.',
          problem:
            'Was RAG ist. Ein großes Sprachmodell antwortet aus dem, was es im Training gelernt hat. Die internen Dokumente eines Unternehmens hat es nie gesehen. Fragt man nach der Rückgaberichtlinie, sagt es nicht „weiß ich nicht“, sondern gibt eine flüssige, allgemeine Antwort, die für dieses Unternehmen falsch sein kann.\n\nRetrieval-Augmented Generation löst das, ohne das Modell neu zu trainieren. Zum Zeitpunkt der Frage sucht das System zuerst die passenden Abschnitte in den eigenen Dokumenten und gibt sie zusammen mit der Frage an das Modell. So stützt sich die Antwort auf eine überprüfbare Quelle. Gestützt, nicht garantiert: Das Abrufen kann etwas übersehen, und Dokumente können veraltet sein.\n\nWarum eine Erklärung. Die Idee ist einfach, die Bausteine nicht: Chunks, Embeddings, Vektorsuche, eine Datenbank, ein LLM. Viele Erklärungen verwischen, wer was macht. Diese trennt drei Rollen klar: Das Embedding-Modell erzeugt Vektoren, PostgreSQL mit pgvector speichert und durchsucht sie, und das LLM schreibt die Antwort.',
          solution:
            'Die Erklärung folgt einer Support-Frage durch zehn Kapitel:\n1. Warum zuerst nachschlagen: dieselbe Frage ohne und mit Rückgaberichtlinie.\n2. Aufteilen: Die Richtlinie wird nach Abschnitten geteilt; jeder Chunk behält Quelle und Version, mit etwas Überlappung.\n3. Warum Suchen schwer ist: „10 Tage“ und „innerhalb von 14 Tagen“ teilen das Thema, nicht die Wörter; „Versand innerhalb von 3 Tagen“ teilt eine Zahl, nicht das Thema.\n4. Embeddings: Text wird zu einem Vektor; ähnliche Bedeutung liegt nah beieinander (gezeigte Werte sind illustrativ).\n5. PostgreSQL und pgvector: was ein Chunk-Datensatz speichert (ID, Text, Quelle, Abschnitt und Version, Vektor).\n6. Eine Abfrage: Frage → Vektor → Sortierung nach Distanz → Top K = 3.\n7. Wobei pgvector hilft: Quellen über Tabellenbeziehungen, Filter nach Produkt und Version, keine separate Vektordatenbank, die synchron gehalten werden muss.\n8. Antwort erzeugen: ein Prompt aus den gefundenen Chunks und eine Antwort, die Rückgaberichtlinie v2 §1 zitiert.\n9. Rückblick.\n10. Was schiefgehen kann: keine Antwort in den Dokumenten, veraltete Versionen und Chunks, die ähnlich sind, aber die Frage nicht beantworten.',
          techDeepDive:
            'Warum pgvector. pgvector ist eine PostgreSQL-Erweiterung, die einen Vektor-Spaltentyp und Distanzoperatoren hinzufügt. Der größte Vorteil ist nicht die Geschwindigkeit, sondern der Ort: Vektoren liegen in derselben Datenbank wie Text, Dokument-Metadaten und die übrigen Anwendungsdaten. Eine einzige SQL-Abfrage kann daher nach Vektordistanz sortieren, gleichzeitig nach Produkt, Version oder Nutzer filtern und auf das Quelldokument zurückverweisen, ohne ein zweites System synchron zu halten. Es ist eine Option, keine Voraussetzung: Bei sehr großen Datenmengen kann eine eigene Vektordatenbank sinnvoll sein.\n\nIn der Praxis: Pilotfit. Meine KI-Plattform für die Jobsuche, Pilotfit, nutzt genau diesen Aufbau, um eine Stellenanzeige mit den eigenen Erfahrungen einer Person abzugleichen. Jede Erfahrung wird beim Anlegen oder Bearbeiten mit Gemini eingebettet (1.536 Dimensionen) und in PostgreSQL mit pgvector und einem HNSW-Index gespeichert. Bei der Abfrage bewertet eine einzige SQL-Anweisung jede Erfahrung dieser Person zu 60 % nach Embedding-Ähnlichkeit (1 − Kosinus-Distanz) und zu 40 % nach exakter Tech-Tag-Übereinstimmung, behält Zeilen über einem Schwellenwert und gibt die Top 5 an das LLM. Schlägt das Abrufen fehl, nutzt die Analyse alle Erfahrungen der Person.\n\nWann es sich lohnt und wann nicht: RAG rechtfertigt seinen Aufwand, wenn die Antwort in internen Dokumenten steckt, die das Modell nie gesehen hat, wenn sich diese Informationen oft ändern, wenn Antworten nachprüfbare Quellen brauchen oder wenn das Material zu groß für einen einzigen Prompt ist. Überdimensioniert ist es für Allgemeinwissen, das das Modell ohnehin hat, für wenige Seiten, die einfach in den Prompt passen, für strukturierte Daten (Bestellungen, Lagerbestand), bei denen eine SQL-Abfrage oder ein API-Aufruf präziser ist, und für Umformulieren, Übersetzen oder Tonwechsel, bei denen gar nichts abgerufen werden muss.\n\nSo ist die Erklärung gebaut: in Claude Design als eine durchgehende Timeline (6:36) mit einer 2,5D-Szene, Geschwindigkeitsregler, Kapitelmenü und einem EN ⇄ 中文-Umschalter, der die Wiedergabeposition beibehält. Jede Sprache ist eine eigenständige HTML-Datei mit eingebetteten Skripten, Styles und Schriften.',
          features: [
            '10 Kapitel, eine Frage: vom Aufteilen bis zur Antwort mit Quelle',
            'Zwei Kapitel zu PostgreSQL + pgvector: was ein Datensatz speichert und wobei es hilft',
            'Drei Rollen klar getrennt: Embedding-Modell, Datenbank, LLM',
            'Ehrlich zu Grenzen: illustrative Werte und ein Kapitel zu möglichen Fehlern',
            'Wann sich RAG lohnt und wann es mit Kanonen auf Spatzen schießt',
            'Praxisbeispiel: wie Pilotfit pgvector für hybrides Abrufen nutzt',
            'Geschwindigkeit, Kapitelmenü und EN ⇄ 中文-Umschalter, der die Position beibehält',
          ],
        },
        {
          id: 'p-gcd-angela',
          title: 'Global Career Discovery — Marken-Website',
          description:
            'Eine einseitige Marken-Website für die Karriereberaterin Angela Baxter: drei visuelle Richtungen erkundet, eine gebaut, Zahlungs- und Buchungsintegrationen verdrahtet, mit CI bereitgestellt — in einer Woche von null auf live.',
          problem:
            'Angela Baxter, eine Karriereberaterin mit 20 Jahren Erfahrung, startete ein Pilotprogramm „Career Discovery", hatte aber keine Webpräsenz. Ihre vorhandenen Tools — Jotform, Calendly, Stripe — existierten verstreut ohne verbindenden Pfad.',
          solution:
            'Ich entwarf und baute eine einseitige Astro-5-Seite in einer Woche: drei visuelle Richtungen zu einer verdichtet, 10 Sektionen mit Creme-und-Navy-Rhythmus und ein interaktiver goldener SVG-Karrierepfad im Hero. Alle Zahlungs- und Buchungslinks über Stripe Payment Links und Calendly — kein Backend.',
          techDeepDive:
            'Astro 5 mit vollständig statischer Ausgabe. HTML 18 KB (5,5 KB gzipped), eine CSS-Datei, null JS-Bundle-Dateien — Build in 1,3 Sekunden. Fünf Content-Collection-Schemas für zukünftige programmatische SEO-Seiten definiert. Deployment auf Vercel mit GitHub Actions CI.',
          features: [
            'Drei visuelle Richtungen vor dem Build erkundet',
            'Interaktiver SVG-Hero mit Hover-Reveal-Karrierepfad-Knoten',
            'Null JavaScript-Bundle — nur zwei Inline-Skripte',
            'Stripe × 3 + Calendly + Jotform link-basierte Integrationen',
            'Content-Collections-Schemas für zukünftige SEO-Seiten',
            'JSON-LD (Person, ProfessionalService, WebSite)',
          ],
        },
        {
          id: 'p-rate-calendar',
          title: 'Hotel-Ratenkalender — Angular Pricing Engine',
          description:
            'Eine konfigurierbare Hotel-Preis-Engine mit Kalender-UI, gebaut in Angular 19 als bewusster Wechsel von React zu Angular. Wochenend-, Feiertags- und Hochsaison-Regeln werden über das Strategy Pattern kombiniert, und eine animierte „How it works“-Seite erklärt das Systemdesign mit den echten Services statt mit Fantasiezahlen.',
          problem:
            'Zimmerpreise ändern sich mit Wochenenden, Feiertagen und Hochsaison, und jede neue Geschäftsregel wird schnell zu einem weiteren if-Statement in der Preisfunktion. Ich wollte ein Modell, in dem eine neue Regel nie bestehende Regeln berührt, und Angular richtig lernen, indem ich ein echtes Domänenproblem löse statt einer Tutorial-Todo-Liste.',
          solution:
            'Jede Regel implementiert ein einziges PricingRule-Interface; der PricingEngineService wendet aktive Regeln der Reihe nach an und multipliziert ihre Anpassungen auf den Basispreis. Eine neue Regel (etwa ein Treuerabatt) ist also eine Klasse plus eine Registrierung. Feiertage kommen von der Nager.Date-API hinter einem HolidayService mit Cache pro Jahr; Lade- und Fehlerzustand sind als Signals verfügbar, der Kalender berührt nie HTTP. Ein Klick auf einen Tag zeigt die Preisaufschlüsselung Zeile für Zeile; Änderungen in der Reactive-Forms-Konfiguration aktualisieren sofort jeden Preis.',
          techDeepDive:
            'Durchgehend Standalone Components, Signals und die neue @if/@for-Syntax, TypeScript im Strict Mode. Die „How it works“-Grafiken sind reine Funktionen einer Timeline, dadurch gibt es Play, Step, Scrub und Geschwindigkeit ohne Zusatzaufwand, und sie laufen auf echten Instanzen von PricingEngineService und HolidayService, gespeist von einem simulierten HttpHandler: Feiertagszahlen, Fehlermeldungen, Cache-Treffer und verworfene veraltete Antworten stammen aus dem echten Code. Vitest (mit Analog) deckt Regel-Stacking und Randfälle wie einen Feiertag am Wochenende ab; Playwright-E2E mockt die API per page.route(). Die CI läuft Lint → Typecheck → Test → Build → E2E vor dem Deployment auf GitHub Pages. Dazu habe ich interaktive Lernnotizen „From React to Angular“ geschrieben, die React-Denkmodelle auf Angular abbilden.',
          features: [
            'Kombinierbare Regel-Engine (Strategy Pattern): Wochenende, Feiertag, Hochsaison',
            'Signals-basierter HolidayService mit Cache pro Jahr und Fehlerzuständen',
            'Preisaufschlüsselung pro Tag und Live-Konfiguration über Reactive Forms',
            'Animierter, scrubbarer „How it works“-Walkthrough zum Systemdesign (EN / 中文)',
          ],
        },
        {
          id: 'p-datacenter-assets',
          title: 'Plattform für Rechenzentrums-Assetverwaltung',
          description:
            'Leitender Frontend-Engineer für eine Kundenplattform zur Verwaltung von Rechenzentrums-Inventar: 9 Module, 284 Screens, vier Berechtigungsrollen, und jeder schreibende Vorgang läuft über einen gemeinsamen Freigabe-Workflow. Die Arbeit hier ist Architektur, nicht Screens — einmal entscheiden, überall zusammensetzen.',
          problem:
            'Ein Aufbau dieser Größe scheitert an Duplikation, nicht an Schwierigkeit. Neun Module, die jeweils CRUD, Massenimport, Freigaben, Berechtigungen und Zustandsseiten brauchen, ergeben rund 284 Screens — und wenn jedes Modul diese Probleme auf eigene Weise löst, werden aus einer Codebasis neun. Das eigentliche Risiko war kein einzelnes Feature, sondern der zweite Entwickler, der dazustößt und keinen einheitlichen Weg findet, eine Seite zu bauen.',
          solution:
            'Ich habe zuerst die Architektur gesetzt und sie verbindlich gemacht. API-First-Grenzen halten die Geschäftslogik auf dem Server, sodass das Frontend eine dünne, testbare Schicht bleibt. Serverdaten laufen über TanStack Query, globaler UI-Zustand über zustand, Berechtigungen über einen Context-Guard — ein Ort pro Belang. Darauf aufbauend die gemeinsame Komponentenbibliothek, aus der sich jedes Modul zusammensetzt, plus ein dokumentierter „Golden Path“ für den Aufbau einer Standardseite, sodass neue Module Verdrahtung sind und keine Neuerfindung.',
          techDeepDive:
            'Die entscheidenden Punkte waren Grenzen. Das Admin-Template des Anbieters hatte Redux-Saga überall verdrahtet; ich habe es eingefroren statt erweitert und allen neuen Datenfluss über TanStack Query geführt, sodass Cache-Invalidierung nach einer Mutation deklarativ statt handgesteuert ist. Freigaben sind eine einzige, konfigurationsgetriebene Komponente statt einer Neuimplementierung pro Modul — genau das macht den Audit-Trail konsistent. Eine Mock-API-Schicht erlaubte es, das Frontend gegen den vereinbarten Vertrag zu bauen und zu testen, bevor das Backend existierte; der Zeitplan hing daran, dass sich beide Stränge nicht blockieren.',
          features: [
            'Wiederverwendbarer dreistufiger Freigabe-Workflow (Einreicher → Prüfer → optionale Geschäftsleitung)',
            'RBAC mit vier Rollen, Modulzugriff und feldgenauer Betragsmaskierung',
            'Massenimport (.xlsx) als dreistufiger Stepper mit zellgenauer Fehlermeldung',
            'Gemeinsame Komponentenbibliothek plus Live-Showcase für jedes Primitive',
          ],
        },
        {
          id: 'p-toxintel',
          title: 'Toxikologie-Forschungsplattform',
          description:
            'Eine Nuxt-3-Analyseplattform für ein universitäres Toxikologie-Forschungsteam: Massenspektren-Visualisierung, Suche nach molekularer Ähnlichkeit und Berichte, die direkt aus der laufenden Analyse exportiert werden. Wissenschaftliche Werkzeuge haben einen anderen Maßstab — ein plausibel aussehendes Diagramm ist schlimmer als gar keines.',
          problem:
            'Forschende lasen Spektralergebnisse in einem Werkzeug, verglichen Kandidatenmoleküle in einem zweiten und bauten die Auswertung im dritten von Hand nach. Nicht die Analyse war der Engpass, sondern der Weg zwischen Analyse und Dokument. Und in dieser Domäne trägt das Interface echtes Risiko: Suggeriert die Oberfläche mehr Sicherheit, als die Daten hergeben, richtet sie Schaden an, den kein schöneres Diagramm ausgleicht.',
          solution:
            'Ich habe Analyse und Bericht als eine durchgehende Fläche gebaut. Spektren rendern interaktiv mit Plotly, Kandidatentreffer erscheinen als Ähnlichkeits-Heatmap und Vergleichstabelle, chemische Strukturen werden aus SMILES-Notation im Browser gezeichnet, und die fertige Analyse exportiert nach PDF oder Word — mit genau dem Zustand, den die Forschenden gerade vor sich hatten. Keine Neueingabe, keine Abweichung zwischen Bildschirm und Dokument.',
          techDeepDive:
            'Nuxt-3-Static-Generation hält das Hosting für den Kunden einfach, während die Analyseansichten voll interaktiv bleiben. Der Datenzugriff ist in Composables gebündelt (eines pro Ressource), sodass alle Screens dasselbe Verhalten für Laden, Fehler und Toasts teilen, statt dass jede Seite ihr eigenes erfindet. Der Export war der subtile Teil: PDF und Word entstehen aus demselben strukturierten Analysezustand wie die Bildschirmansicht, sodass das Dokument dem Diagramm nicht stillschweigend widersprechen kann. Getestet wird mit Vitest für Komponenten und Composables plus Playwright end-to-end — bei Forschungswerkzeugen ist die still falsche Zahl der Fehlerfall, gegen den sich Testen lohnt.',
          features: [
            'Interaktive Massenspektren-Visualisierung mit Peak-Inspektion',
            'Heatmap zur molekularen Ähnlichkeit und Kandidaten-Vergleichstabelle',
            'Chemische Strukturdarstellung aus SMILES im Browser',
            'PDF- und Word-Export direkt aus dem laufenden Analysezustand',
          ],
        },
        {
          id: 'p-lucky-duck',
          title: 'Lucky Duck — Rewards-Plattform MVP',
          description:
            'Ein Mobile-First-MVP für eine Consumer-Rewards-Plattform, end-to-end gestaltet und umgesetzt. Der Prototyp ist um messbare Growth Loops (Akquise, Aktivierung, Retention) statt statischer Screens strukturiert, sodass jede Interaktion auf eine Produkthypothese einzahlt.',
          problem:
            'Das Schwierige an einem Rewards-Produkt ist nicht, einen weiteren Marktplatz zu bauen — sondern genug Momentum aufzubauen, damit Menschen zurückkommen. Eine Sammlung zusammenhangloser Screens beweist das nicht; es braucht einen stimmigen Flow, in dem jeder Screen den nächsten Tap verdient und auf einen echten Growth Loop einzahlt.',
          solution:
            'Ich habe ein token-basiertes Designsystem (hell + dunkel) entworfen und den kompletten primären Happy Flow als funktionierenden Prototyp gebaut: ein maskottchengeführtes Landing, reibungsarmes Signup mit sofortigem Wallet-Setup, Reward-Discovery mit Featured Deals und Gewinnchancen, ein Portfolio aus Sammlungen und ein Konfetti-Celebration-Moment — ausgeliefert auf exakt dem Stack, auf dem das Produkt starten würde.',
          techDeepDive:
            'Umgesetzt als statische Astro-Seite mit einer React-Insel (client:only gemountet, um das aktuelle Theme ohne Flackern zu lesen). Die interaktive Demo ist eine in sich geschlossene Screen-State-Machine, mit Framer Motion animiert und über eine einzige Palette-Abstraktion gesteuert, damit Hell/Dunkel synchron bleiben. Keine Backend-Kopplung — die Übergabe für Payments, Credits und die Odds-Engine bleibt sauber.',
          features: [
            'Vollständiger klickbarer Happy-Flow-Prototyp (5 Kern-Screens)',
            'Wiederverwendbare Designsystem-Tokens für Hell/Dunkel',
            'Growth-Loop-Struktur: Akquise → Aktivierung → Engagement → Retention',
            'Animierte Celebration- & maskottchengeführte Markenmomente',
          ],
        },
        {
          id: 'p1',
          title: 'Persönlicher KI-Deutschlehrer',
          description:
            'Ein Voice-First-Sprachsimulator für Alltagsdeutsch, gebaut für meine eigene Integration in Deutschland. Whisper übernimmt die Spracherkennung, Gemini liefert kontextbewusstes Feedback zu Grammatik und Aussprache, und das Ganze läuft als PWA. Lehrbuchdeutsch ist kein Alltagsdeutsch; genau diese Lücke schließt das Projekt.',
          problem:
            "Traditionelle Sprach-Apps sind zu starr—sie lehren Vokabeln, bauen aber kein Gesprächsvertrauen auf. Neuankömmlinge in Deutschland kämpfen oft mit der 'Sprechhemmung', weil ihnen eine sichere Umgebung fehlt, um chaotische, realistische Szenarien wie den Umgang mit der Ausländerbehörde zu üben.",
          solution:
            "Ich entwickelte einen 'Taschenlehrer', der realen Druck simuliert. Er nimmt Benutzer-Audio auf, transkribiert es über Whisper und nutzt ein feinabgestimmtes Gemini-Modell zur Analyse von Syntax/Grammatik. Benutzer können komplexe Szenarien mit sofortigen Feedback-Schleifen nachspielen und fungieren als urteilsfreier Gesprächspartner.",
          techDeepDive:
            "Architektur mit Next.js API-Routen zur sicheren Proxy-Anfragen und Rate-Limit-Verwaltung. Die Kerninnovation liegt in den 'Systemanweisungen'—das LLM wird gezwungen, strukturiertes JSON auszugeben, das den 'korrigierten Satz' von der 'konversationellen Antwort' trennt, sodass die UI verschiedene Feedback-Komponenten dynamisch rendern kann.",
          features: [
            'Echtzeit-Sprachtranskription (Whisper API)',
            'Kontextbewusste Grammatikkorrektur (Gemini 2.0)',
            'Deutsche Bürokratie-Rollenspiel-Szenarien',
            'Mobile-First PWA-Architektur',
          ],
        },
        {
          id: 'p2',
          title: 'KI-Reisekosten-Tracker',
          description:
            'Beleg rein, strukturierte Daten raus. Geminis multimodales Parsing eliminiert manuelle Eingaben, während Supabase die Echtzeit-Zusammenarbeit in der Gruppe über Währungen hinweg übernimmt. Die Schwierigkeit war nicht der KI-Aufruf, sondern das Parsing so zuverlässig zu machen, dass Nutzer aufhören, es nachzuprüfen.',
          problem:
            'Tabellenkalkulationen zerstörten die Urlaubsstimmung. Während einer mehrländerigen Reise erkannte ich, dass die Aufteilung von Rechnungen über EUR, JPY und TWD ein logistischer Albtraum war. Mein Ziel war einfach, aber ehrgeizig: Manuelle Dateneingabe vollständig eliminieren. Ich wollte eine "Fire-and-Forget"-Lösung, bei der Benutzer ein Foto machen und das System sofort die Mathematik, Währung und Aufteilung übernimmt.',
          solution:
            'Eine "Lovable"-Anwendung, die als intelligenter Finanzassistent dient. Durch Nutzung von Google Gemini (Multimodale KI) über Edge Functions fungiert die App als visueller Parser—liest komplexe Belege in Sekunden, um Händler, Daten und Summen zu extrahieren und sie automatisch in die Heimatwährung des Benutzers umzurechnen.',
          techDeepDive:
            'Die Architektur konzentriert sich auf Sicherheit und Latenz. Nutzte Google Gemini über Deno-basierte Edge Functions zur Bildverarbeitung ohne Preisgabe von API-Schlüsseln. Implementierte strikte Supabase Row Level Security (RLS) zur Gewährleistung der Datenisolation—ein kritischer Standard für Finanzdatenschutz. Verwendete TanStack Query für optimistische UI-Updates, sodass die App selbst auf instabilen Reisenetzwerken "nativ-schnell" wirkt.',
          features: [
            'KI-gestützte OCR & Währungsumrechnung (Gemini)',
            'Echtzeit-Gruppensynchronisation (Supabase Realtime)',
            'DSGVO-konformer Datenschutz (Row Level Security)',
            'Interaktive Google Maps-Integration',
            'Optimistische UI-Updates (TanStack Query)',
          ],
        },
        {
          id: 'p4',
          title: 'Institutionelles Fintech-Dashboard',
          description:
            'Hochverdichtete Finanzvisualisierung für institutionelle Nutzer, bei der Präzision im API-Vertrag und Rendering-Performance nicht verhandelbar sind. Bewusst ohne KI: Es zeigt die Frontend-Disziplin, auf der die KI-Projekte aufbauen.',
          problem:
            "Im institutionellen Finanzwesen kann Datenpräsentation nicht nur 'hübsch' sein—sie muss präzise sein. Die Herausforderung war, eine rohe, umfangreiche Backend-API zu konsumieren und in eine benutzerfreundliche Oberfläche zu transformieren, ohne Datengranularität zu verlieren oder Rendering-Verzögerungen einzuführen.",
          solution:
            'Ich leitete die Frontend-Architektur und übersetzte komplexe Swagger/OpenAPI-Definitionen in eine typsichere React-Anwendung. Die Oberfläche priorisiert Datenlesbarkeit und Reaktionsfähigkeit und nutzt komponentengetriebene Entwicklung, um UI-Konsistenz über Finanzmodule hinweg sicherzustellen.',
          techDeepDive:
            'Implementierte ein robustes Service-Layer-Muster zur Entkopplung der UI-Logik von der API-Kommunikation. Dies ermöglichte die Transformation von rohem JSON vom Zeabur-gehosteten Backend in konsumierbaren UI-Zustand bei gleichzeitiger Aufrechterhaltung strikter Typsicherheit über TypeScript-Schnittstellen, was null Laufzeitfehler bei Finanzberechnungen gewährleistet.',
          features: [
            'Hochdichte Datentabellen',
            'Strikte Swagger/OpenAPI-Integration',
            'Echtzeit-Vermögensbewertungs-Updates',
            'Komponentengetriebene UI-Architektur',
          ],
        },
        {
          id: 'p-tomato',
          title: 'Daily Tomato Todo',
          description:
            'Ein Vue-3-Tagesplaner mit Pinia, bei dem Todo-Liste und Pomodoro-Timer ein Produkt sind, nicht zwei Features. Wischbare Tageskarten, ein hinter dem Kopfzeilendatum verborgener Kalender und ein Fokusmodus, der bewusst den ganzen Bildschirm übernimmt.',
          problem:
            'Die meisten Todo-Apps behandeln Zeit als Label und Fokus als Nebensache: Aufgaben stapeln sich in einer endlosen Liste, und der Pomodoro-Timer lebt in einer Ecke, die man ignoriert. Ich wollte, dass Tagesplanung und Fokussieren auf eine Aufgabe dieselbe Bewegung sind, nicht zwei getrennte Apps.',
          solution:
            'Ich habe die App um eine Karte pro Tag strukturiert: zwischen Tagen wischen, jedes Datum im ausklappbaren Kalender antippen, und der Datums-Chip beim Anlegen folgt dem gerade sichtbaren Tag, sodass Planen für morgen keinen zusätzlichen Tap braucht. Ein Druck auf Play übergibt den ganzen Bildschirm an das Fokus-Overlay: Countdown-Ring, Aufgabenname, Pause und Stopp. Alles andere ist bewusst unerreichbar.',
          techDeepDive:
            'Das Tageskarussell ist reines CSS Scroll-Snap ohne Abhängigkeiten; die Scroll-Position ist über einen einzigen Pinia-Store mit Kopfzeilendatum, Tages-Pills und Kalenderauswahl synchronisiert. Kalenderzellen leiten Status-Punkte (offen, überfällig, alles erledigt) aus demselben Store ab. Der Pomodoro ist eine State Machine (idle, focus, paused, break) als Vollbild-Overlay mit SVG-Fortschrittsring; dass während des Fokus jede andere Interaktion blockiert ist, ist das Feature, keine Einschränkung.',
          features: [
            'Tageskarten-Karussell (CSS Scroll-Snap, ohne Abhängigkeiten)',
            'Ausklappbarer Kalender mit Status-Punkten',
            'Datums-Chip, der dem sichtbaren Tag folgt',
            'Vollbild-Pomodoro-Fokus-Overlay (25/5 & 50/10)',
          ],
        },
        {
          id: 'p-portfolio',
          title: 'Diese Website — von der SPA zu Astro Islands',
          description:
            'Die Seite, die Sie gerade lesen. Von einer vollständig clientseitig gerenderten React-SPA auf Astro mit Islands-Architektur umgebaut und dann so lange optimiert, bis die Mobilwerte nicht mehr peinlich waren. Jede Optimierung ist im Blog dokumentiert, auch die, die nicht funktioniert haben.',
          problem:
            'Die Vorgängerversion lieferte die ganze Seite als React-Bundle aus: Ein Hero, der reiner Text ist, kostete trotzdem einen vollständigen Hydration-Durchlauf, bevor überhaupt etwas gerendert wurde. Auf dem Desktop war der Schaden unsichtbar. Auf einem Mittelklasse-Smartphone war er der gesamte erste Eindruck — und ein Frontend-Engineer, dessen eigenes Portfolio schlechte Core Web Vitals hat, hat ein Argumentationsproblem.',
          solution:
            'Ich bin auf Astro umgestiegen und habe die Grenze zwischen statisch und interaktiv neu gezogen. Der Hero rendert als reines HTML ohne JavaScript; jede interaktive Region wurde zu einer eigenen Island mit einer Hydration-Direktive, die dazu passt, wie schnell sie tatsächlich gebraucht wird — client:load für die Navigation, client:visible für Abschnitte unterhalb der Falz, client:idle für alles Nachrangige. Der Sprachwechsel im statischen Hero ist ein Inline-Skript unter 1 KB statt eines Grundes zu hydrieren.',
          techDeepDive:
            'Islands sind die Schlagzeile, aber der Mobilwert kam aus den unglamourösen Teilen: Outfit und Playfair Display als Latin-Subsets selbst hosten, um renderblockierende CDN-Roundtrips zu entfernen; kritisches Hero-CSS inline setzen, um Layout-Shift zu stoppen; den React-Vendor-Chunk aufteilen, damit Islands nicht die Abhängigkeiten der jeweils anderen mitziehen; und den Bildbestand auf WebP umstellen. Der three.js-Akzent im Hero ist bewusst der strengste Fall — lazy geladen, nur Desktop, deaktiviert bei prefers-reduced-motion —, damit die dekorative Ebene mobile Besucher niemals etwas kosten kann.',
          features: [
            'Hydration pro Komponente (client:load / client:visible / client:idle)',
            'Selbst gehostete Font-Subsets statt renderblockierender CDN-Requests',
            'Dreisprachiger Blog (EN/DE/ZH) mit Sprachfilter und JSON-LD',
            'WebP-Bildpipeline, Service-Worker-Caching, kritisches CSS inline',
          ],
        },
      ],
    },
    about: {
      tagline: 'Die Person hinter den Pixeln',
      title: 'Nie zwei Karrieren.',
      subtitle: 'Eine Ausbildung.',
      intro:
        "Mein Studiengang heißt <strong class='text-stone-900 font-medium'>Computer Simulation and Design</strong>: Programmierung, 3D-Grafik und visuelles Design waren ein einziges Curriculum. Meine Masterarbeit war ein <strong class='text-stone-900 font-medium'>virtueller 3D-Museumsführer</strong> in Unity, validiert mit quantitativer Usability-Forschung. Design und Engineering sind für mich seitdem <strong class='text-stone-900 font-medium'>ein Beruf</strong> — deshalb verantworte ich Architektur- und Interface-Entscheidungen gemeinsam, statt auf eine fertige Spezifikation zu warten.<br /><br />In der Praxis heißt das: dort anfangen, wo das Problem noch unscharf ist. Discovery mit Fachexpertinnen und -experten, das Datenmodell formen, dann Backend, Frontend und die KI-Schicht darüber bauen. Gerade LLM-Features stehen und fallen mit Interface-Entscheidungen: wie Unsicherheit gezeigt wird, wann nach Bestätigung gefragt wird, wo Automatisierung endet und der Mensch entscheidet. Das sind Design- und Engineering-Probleme zugleich, und ich habe immer auf beiden Seiten dieser Linie gearbeitet.",
      educationTitle: 'Ausbildung & Forschung',
      globalTitle: 'Globale Perspektive & Resilienz',

      education: [
        {
          degree: 'M.Sc. Information & Learning Technology',
          school: 'National University of Tainan',
          year: '2009 — 2011',
          desc: 'Masterarbeit: ein virtueller <strong>3D-Museumsführer</strong> aus der Ich-Perspektive in <strong>Unity</strong>, validiert mit quantitativer Nutzerforschung (SUS/IPO). Abschluss <strong>von der ZAB in Deutschland anerkannt</strong>.',
        },
        {
          degree: 'B.Sc. Computer Simulation & Design',
          school: 'Shih Chien University',
          year: '2005 — 2009',
          desc: 'Fundament in 3D-Logik und visueller Programmierung. Abschlussprojekt: Entwicklung einer voll funktionsfähigen E-Commerce-Webplattform.',
        },
      ],
      global: [
        {
          title: 'Ansässig in Deutschland',
          role: 'Achstetten, bei Ulm',
          year: 'Jetzt',
          icon: '🇩🇪',
          desc: 'Leben und Arbeiten in Süddeutschland mit unbeschränkter Arbeitserlaubnis (Aufenthaltserlaubnis). Mandarin Muttersprache, Englisch fließend, Deutsch im Aufbau.',
        },
        {
          title: 'TrendMicro Global AI Contest',
          role: 'Innovation Award Winner',
          year: '2023',
          icon: '🏆',
          highlight: true,
          desc: "Konzeption von 'GrandKid', einem KI-Begleiter für die Altenpflege. Ausgezeichnet für innovative Anwendung von LLMs.",
        },
        {
          title: 'Backpacking-Hochzeitsreise',
          role: 'Chile, Argentinien & Antarktis',
          year: '2020',
          icon: '🌎',
          desc: '60 Tage selbstgeplante Hochzeitsreise für zwei Wanderer: Torres del Paine, Iguazú-Wasserfälle, Atacama-Wüste, Patagonien und die Antarktis.',
        },
        {
          title: 'Wildlife Conservation Volunteer',
          role: 'Harnas Foundation, Namibia',
          year: '2013',
          icon: '🦁',
          desc: 'Zusammenarbeit mit internationalen Teams zur Rehabilitation von Wildtieren. Geduld und präzise Ausführung unter Ressourcenbeschränkungen.',
        },
        {
          title: 'Working Holiday',
          role: 'Vancouver, Kanada',
          year: '2012',
          icon: '🍁',
          desc: 'Einjähriges Eintauchen in ein multikulturelles Arbeitsumfeld. Stärkung der interkulturellen Kommunikation zu Beginn meiner Karriere.',
        },
      ],
    },
    contact: {
      tagline: 'Offen für neue Aufgaben',
      titlePart1: 'Lassen Sie uns bauen,',
      titlePart2: 'was live geht.',
      subtitle:
        'Offen für Senior-Frontend- und KI-Engineering-Rollen (hybrid in Ulm oder remote) sowie ausgewählte technische Beratung.',
      startProject: 'Kontakt aufnehmen',
      linkedinProfile: 'LinkedIn Profil',
      bookCall: 'Lieber ein Gespräch? 30 Minuten buchen',
    },
    footer: {
      copyright: 'Shueny',
      allRightsReserved: 'Alle Rechte vorbehalten',
      impressum: 'Impressum',
      privacyPolicy: 'Datenschutzerklärung',
      designedWith: 'Astro',
    },
    cookieConsent: {
      title: 'Cookie-Einstellungen',
      description:
        'Mit Ihrer Einwilligung nutzt diese Website Google Analytics und Microsoft Clarity, um Besuche zu messen und zu sehen, wie Seiten genutzt werden. Vor Ihrer Zustimmung wird nichts davon geladen. Sie können Ihre Wahl jederzeit unter „Cookie-Einstellungen“ in der Fußzeile ändern.',
      customize: 'Anpassen',
      rejectAll: 'Alle ablehnen',
      acceptAll: 'Alle akzeptieren',
      cookieSettings: 'Cookie-Einstellungen',
      necessaryCookies: 'Notwendige Cookies',
      necessaryCookiesDesc:
        'Speichern Ihre Sprache und diese Cookie-Auswahl in Ihrem Browser. Kein Tracking, keine Übermittlung an Dritte.',
      alwaysActive: 'Immer aktiv',
      analyticsCookies: 'Analyse-Cookies',
      analyticsCookiesDesc:
        'Google Analytics (Besuchsstatistik) und Microsoft Clarity (Heatmaps und Sitzungsaufzeichnungen). Beide setzen Cookies und können Daten in die USA übermitteln (EU-US Data Privacy Framework). Nur aktiv, wenn Sie es einschalten.',
      savePreferences: 'Einstellungen speichern',
      cancel: 'Abbrechen',
    },
    projectModal: {
      close: 'Schließen',
      theChallenge: 'Die Herausforderung',
      theSolution: 'Die Lösung',
      technicalArchitecture: 'Technische Architektur',
      keyFeatures: 'Hauptfunktionen',
      visualOverview: 'Visuelle Übersicht',
      liveDemoNote: 'Live-Demo auf Anfrage verfügbar aufgrund von API-Kosten.',
      contactForDemo: 'Demo anfragen',
      launchLiveApp: 'Live-App öffnen',
      viewSource: 'Quellcode auf GitHub',
      interestedInStack: 'Interessiert an diesem Stack?',
      checkOutLiveApp:
        'Schauen Sie sich die Live-Anwendung an, um die Performance-Optimierungen in Aktion zu sehen.',
    },
    writing: {
      label: 'Aus dem Blog',
      titlePart1: 'Schreiben',
      titlePart2: '& Notizen',
      subtitle:
        'Build-Logs und technische Notizen — Performance-Arbeit mit den zugehörigen Zahlen, Fallstudien ausgelieferter Produkte und was die KI-Suche an Content verändert.',
      readPost: 'Beitrag lesen',
      viewAll: 'Alle Beiträge ansehen',
    },
    common: {
      changeLanguage: 'Sprache ändern',
    },
  },
  ZH: {
    nav: {
      work: '作品',
      services: '服務',
      about: '關於',
      experience: '經歷',
      contact: '聯絡',
      skills: '技能',
      impact: '成效',
      analysis: '分析',
      projects: '專案',
      blog: '文章',
      common: {
        changeLanguage: '切換語言',
      },
    },
    hero: {
      location: '位於德國（中歐時區）| 可進行混合辦公（烏爾姆）與全球遠程合作',
      locationMobile: '德國（中歐時區）| 混合辦公與遠程',
      title1: '全端產品',
      title2: '工程師 &',
      title3: 'AI 解決方案',
      title3Suffix: '實踐者',
      subtitle: '可擴展的前端架構。能真正上線的 AI 功能。',
      description:
        '九年 React 與 TypeScript 經驗，橫跨汽車網路安全、B2B SaaS 與電商，其中三年半在 VicOne（趨勢科技）以唯一前端工程師的身分打造安全平台。2025 年起獨立接案：擔任企業平台的前端主導，同時把 LLM 產品從頭做到上線——RAG pipeline、agent 工作流程，以及讓人信任的介面。',
      ctaPrimary: '查看專案',
      ctaSecondary: '與我聯繫',
      scroll: '向下滾動',
    },
    services: {
      capabilities: '我做的事',
      titlePart1: '三件事，',
      titlePart2: '做到深',
      subtitle: '前端架構、AI 整合，以及讓兩者都能長期維護的工程實踐。',

      service1Title: '可擴展的前端架構',
      service1Desc:
        'React、Next.js、Vue 3 與 Nx monorepo，服務複雜的商業領域。我設計的元件系統與微前端架構，在團隊與程式碼規模成長時仍能保持快速且可維護。',

      service2Title: '能真正上線的 AI 整合',
      service2Desc:
        '不只是呼叫 API：RAG pipeline、prompt 編排、多模態解析與成本導向的模型路由。我曾以唯一工程師的身分打造 AI 功能，從 schema 設計到正式部署。',

      service3Title: '工程品質與 Mentoring',
      service3Desc:
        '自動化測試（Cypress、Playwright）、code review 文化與舊系統重構。我提升團隊的品質基準線，讓品質不依賴任何單一個人。',
    },
    techStack: {
      label: '技術工具箱',
      titlePart1: '核心技術',
      titlePart2: '與工具',
      subtitle: '支撐作品的工具。前端是核心，AI 工程是優勢，測試是習慣。',
      categories: {
        frontendArch: '前端與架構',
        aiBackend: 'AI 工程與後端',
        qaDevops: 'QA 與 DevOps',
        growthDesign: '設計與產品',
      },
    },
    impact: {
      tagline: '實證成效',
      titlePart1: '成效數據',
      titlePart2: '儀表板',
      subtitle:
        '來自 VicOne、Synttro 與 Citiesocial 真實生產系統的數據，以及 2025 年起獨立交付的客戶平台，而非 side project 的估計值。',
      // Metric 1
      impact1Value: '50%',
      impact1Title: '加速產品上市',
      impact1Tag: '自動化 QA 流程',
      impact1Desc: '透過 Cypress 與 TestRail 整合，大幅縮短回歸測試週期。',

      // Metric 2
      impact2Value: '30%',
      impact2Title: '效能顯著提升',
      impact2Tag: '模組化架構設計',
      impact2Desc: '運用 Next.js 與 Nx Monorepo 優化渲染速度與系統擴展性。',

      // Metric 3
      impact3Value: '40%',
      impact3Title: '轉換率成長',
      impact3Tag: '數據驅動 UX 策略',
      impact3Desc: '基於使用者行為分析優化電商漏斗與購物體驗。',
    },
    analysis: {
      title: '技術分析',
      subtitle: '深入探討技術實作細節',
      analysis1Title: '效能優化',
      analysis1Desc: '分析並優化關鍵渲染路徑，提升載入速度。',
      analysis2Title: '架構評估',
      analysis2Desc: '評估系統架構並提出可擴展性改進方案。',
    },
    experience: {
      titlePart1: '專業',
      titlePart2: '職涯軌跡',
      description:
        '九年前端工程經驗，橫跨電商、B2B SaaS 與汽車網路安全，在此之前還有三年設計實務，2025 年起獨立接案。我看著 jQuery 義大利麵程式碼演變成 React 生態系，並帶領團隊完成這段遷移。',
      keyAchievements: '關鍵成就',
      items: [
        {
          id: 'exp0',
          role: '獨立前端與 AI 工程師',
          company: '接案與自有產品',
          period: '2025年3月 - 至今',
          description:
            '以前端主導的身分承接長期的企業與研究平台專案，同時把自己的 AI 產品從頭做到上線。',
          achievements: [
            '資料中心資產管理平台：擔任前端主導，兩階段開發、估算約 289 人天，涵蓋 9 個模組與 284 張畫面。定下整體架構——API First 的邊界、TanStack Query 管伺服器狀態、zustand 管全域 UI 狀態、權限走 Context——以及所有模組共用的元件庫。',
            '建立可複用的三關審核流程，以及四種角色的 RBAC 權限層（含欄位級金額遮罩），讓權限與稽核軌跡只定義一次，不必每個模組重寫一遍。',
            '毒理研究平台（某醫學大學研究團隊）：以 Nuxt 3 打造質譜分析介面，包含 Plotly 質譜視覺化、分子相似度熱圖、瀏覽器端化學結構繪製，以及直接由當前分析狀態匯出 PDF／Word 報告。',
            'Pilotfit：獨自完成一個全端 AI 求職平台並實際上線，有真實 beta 使用者。以 pgvector 做混合式 RAG、LangGraph agent 具跨對話記憶，並用分層模型路由把推論成本降低 84%。',
            '自有產品完整交付：Lucky Duck 獎勵平台 MVP，以及 Daily Tomato Todo（Vue 3 + Pinia）。',
            '把這個網站從純前端渲染的 React SPA 重構為 Astro Islands：部分水合、自架字體、三語部落格。',
          ],
        },
        {
          id: 'exp1',
          role: '資深前端工程師',
          company: 'VicOne (趨勢科技)',
          period: '2021年9月 - 2025年2月',
          description:
            '為汽車產業提供網路安全軟體與服務。專精於微前端架構、AI 整合與自動化測試。',
          achievements: [
            '架構可擴展的 Monorepo（使用 Nx）：透過 Nx 整合多個前端專案，實作 Computation Caching，將 CI/CD 建置時間縮短 40%，並透過 Shared Libraries 統一跨產品的 UI 規範，減少 30% 的重複程式碼。',
            '確定性狀態管理：在複雜的非同步資料流場景中引入 XState，解決了傳統 useEffect 難以維護的 Race Conditions，將該模組的 Bug Report 率降低至接近零。',
            '使用 Cypress 與 TestRail 自動化 UI 端對端測試，將 QA 週期時間減少 50%。',
            '建置多語系網站（Next.js/i18n），提升渲染速度 30% 並改善 SEO。',
            '整合 Azure OpenAI 至 Wagtail CMS，實現來源 URL 自動解析。',
            '將舊版應用程式重構為模組化微前端，提升可擴展性與可維護性，同時降低部署風險。',
          ],
        },
        {
          id: 'exp2',
          role: '資深前端工程師',
          company: 'Synttro',
          period: '2020年5月 - 2021年9月',
          description: '為 B2B 建築業開發團隊協作 CMS 系統。',
          achievements: [
            '開發拖放式表單建構器，使用 React DnD 與 schema 驗證。',
            '建置數位簽名審核流程，支援畫布式手繪輸入。',
            '透過客製化 B2B 系統，將協作效率提升 60%。',
            '使用 Puppeteer 自動化 E2E 測試，達成超過 80% 測試覆蓋率。',
          ],
        },
        {
          id: 'exp3',
          role: '前端開發工程師',
          company: 'Citiesocial',
          period: '2018年5月 - 2019年8月',
          description: '以 Shopify 建立的線上選物店。專注於電商優化。',
          achievements: [
            '設計 Shopify 介面，將轉換率提升 10%。',
            '優化 SEO 策略，確保首頁排名（流量提升 10%）。',
            '透過模板化，將活動頁面上線時間從 1 週縮短至 1 天。',
            '整合 Hotjar 與 GA/GTM，實現數據驅動的 UI 優化。',
          ],
        },
        {
          id: 'exp4',
          role: '工程師',
          company: 'MOMO（富邦媒體）',
          period: '2016年8月 - 2018年3月',
          description: '台灣領先的線上零售公司。',
          achievements: [
            '重構桌面與行動版首頁介面，提升無障礙性。',
            '運用 GA 數據個人化搜尋結果與建議。',
            '透過優化 metadata 與關鍵字，將 SEO 排名提升至前 3 名。',
          ],
        },
        {
          id: 'exp5',
          role: '平面與網頁設計師',
          company: 'Skyway Inc. & TUKEEN Inc.',
          period: '2013 - 2016',
          description: '設計背景基礎。',
          achievements: [
            '維護網站並為中小企業優化 UI。',
            '管理攝影、品牌與展覽素材。',
          ],
        },
      ],
      education: {
        label: '學歷',
        website: '系所網站',
        items: [
          {
            id: 'edu0',
            degree: '數位學習科技學系 碩士',
            school: '國立臺南大學',
            department: '數位學習科技學系',
            url: 'http://ilt.nutn.edu.tw/',
            period: '2009 - 2011',
            description: '結合資訊科技與學習理論的研究所，課程圍繞「數位學習系統」與「數位學習內容」兩大領域。',
            focus: [
              '核心課程為研究方法與資料分析，是系上每一篇碩士論文的量化研究基礎。',
              '兩大領域：數位學習系統（學習平台、網路與適性化學習）與數位學習內容（教學設計、多媒體教材）。',
              '將資訊科技運用於教學設計與教材開發，以提升教學品質與學習成效為目標。',
              '碩士論文：以 Unity 3D 開發第一人稱沉浸式虛擬博物館導覽系統，並以 SUS 易用性量表與 IPO 模式進行量化實證研究。',
              '學歷已通過德國 ZAB（外國教育中央辦公室）認證。',
            ],
            areas: [
              '人機互動',
              '數位學習系統',
              '教學設計',
              '研究方法',
            ],
          },
          {
            id: 'edu1',
            degree: '電腦模擬與設計學系 學士',
            school: '實踐大學',
            department: '電腦模擬與設計學系（高雄校區）',
            url: 'https://csd.kh.usc.edu.tw/',
            period: '2005 - 2009',
            description: '應用設計學位：程式、3D 圖學與視覺設計從第一天起就是同一套課程。',
            focus: [
              '資訊科技與創意設計整合的課程：程式設計、3D 建模、電腦動畫與互動多媒體。',
              '以實務與專題為主，作品參與專題展演與設計競賽。',
              '畢業專題：負責電子商務平台的網頁前端開發，實作完整購物流程。',
              '系所現已更名為「數位多媒體遊戲設計學系」，延續遊戲、動畫與數位內容的核心方向。',
            ],
            areas: [
              '3D 建模',
              '電腦動畫',
              '互動設計',
              '程式設計',
            ],
          },
        ],
      },
    },
    projects: {
      label: '創新與影響力',
      titlePart1: '精選',
      titlePart2: 'AI 與 Web 解決方案',
      subtitle:
        '每個專案都在回答同一個問題：AI 能力能否成為真實使用者依賴的功能？從資料管線到介面，端對端打造。',
      viewCaseStudy: '查看案例研究',
      newBadge: '新作品',
      categories: {
        frontend: '前端',
        fullstack: '全端',
        design: '設計',
      },
      filterLabel: '我在打造什麼？',
      searchPlaceholder: '搜尋技術、產業或關鍵字…',
      searchAriaLabel: '搜尋專案',
      domains: {
        all: '全部作品',
        ai: 'AI 產品',
        fintech: '金融科技',
        enterprise: '企業平台',
        data: '資料與研究',
        consumer: '消費者應用',
        mvp: 'MVP 與設計',
      },
      resultsCount: '共 {total} 個專案，符合 {count} 個',
      noResults: '目前沒有符合的專案。換個關鍵字，或清除篩選查看全部作品。',
      clearFilters: '清除篩選',
      prevProject: '上一組專案',
      nextProject: '下一組專案',
      goToPage: '前往第 {page} 頁',
      showingRange: '第 {from}–{to} 個，共 {total} 個',
      showingOne: '第 {index} 個，共 {total} 個',
      data: [
        {
          id: "p-photo3d",
          title: "Photo 3D — 風景照立體化",
          description: "把一張風景照變成鏡頭緩慢移動的 2.5D 影片。AI 深度估算與 WebGL2 渲染都在你的裝置上完成，照片不上傳。",
          problem: "旅行照片是平的，滑過去就忘了。想加上立體感，通常得把私人照片上傳到某個服務。我要同樣的效果，但全部留在裝置上。",
          solution: "Depth Anything V2 在 Web Worker 估算深度，WebGL2 shader 依環繞、左右、推近的運鏡重新投影畫面，MediaRecorder 錄一圈成影片。照片帶 GPS 時可加上離線小地圖，而且只在你勾選時才放進影片。",
          techDeepDive: "遮擋正確的 ray marching（最近命中優先，再線性內插）讓主體在深度邊緣保持完整；鏡頭露出的空隙由每張照片預先算好的 backdrop 填補。e2e 用程式產生、顏色唯一、時間固定的場景，每一格畫面都能靠數像素判斷。",
          features: [
            "瀏覽器內深度估算（WebGPU，WASM 備援）",
            "環繞、左右、推近三種運鏡",
            "拖拉轉動、滾輪或雙指縮放",
            "錄一圈匯出影片（MP4 / WebM）",
            "離線小地圖，每張照片自行決定",
          ],
        },
        {
          id: "p-scan-inventory",
          title: "Scan Inventory — 工廠點雲到可審核的設備清單",
          description: "在瀏覽器串流 151.9M 點的工廠雷射掃描，列出物件清單，並用審核佇列比對 P&ID 的 Web 平台。",
          problem: "在 3D 掃描裡認出物件只做了一半。規劃工程師需要知道現場有什麼、在哪裡、和 P&ID 對不對得上、哪些結果能信。",
          solution: "離線 Python pipeline 把掃描轉成多層次分塊和小型 JSON；React 前端用一套資料介面、兩種實作（FastAPI + PostgreSQL，或邀請制靜態 demo）呈現點雲、清單、審核佇列與儀表板。偵測結果來自 NORA 資料集的人工標註（CC BY 4.0），沒有訓練模型。",
          techDeepDive: "Potree octree 串流（300 萬點上限）、以 instance id 做 GPU picking、Eye-Dome Lighting、OpenAPI 產生型別，兩種資料來源跑同一套 contract tests。偵測結果與物件分開儲存，審核決定不會隨模型版本消失。",
          features: [
            "瀏覽器串流 151.9M 點掃描",
            "3D 與表格點選查看",
            "45 筆審核佇列與歷史紀錄",
            "分區儀表板與 CSV 匯出",
            "API 與靜態資料的 contract tests",
          ],
        },
        {
          id: 'p-security-quest',
          title: "Security Quest — 像素風前端資安大冒險",
          description:
            "一篇可愛 8-bit 風格的互動學習文章，介紹前端最常見的資安問題。像素動畫播放器帶你走過每一種攻擊、看防禦在哪一步把它擋下，還有可以動手玩的實驗，提供英文、中文、德文三種語言。",
          problem:
            "前端資安通常被教成一串縮寫：XSS、CSRF、CORS、CSP。大家記得名字，卻想像不出瀏覽器、伺服器和攻擊者之間到底傳了什麼，於是防禦方法變成要背的規則，而不是「網頁就是這樣運作，所以要這樣防」。\n\n我想做一種形式：可以一步步看攻擊怎麼發生，清楚看到正確的防禦在哪一步把它切斷，還能自己動手試，而且任何東西都不會真的被執行。",
          solution:
            "文章把這些問題歸納成四種根本原因（注入與執行、瀏覽器的自動行為被濫用、信任邊界放錯地方、供應鏈與傳輸）。最上方的 Security Quest 把它們做成像素遊戲：START、四個世界的關卡、CLEAR。每一關先出現標題卡，接著五步攻擊，金幣或炸彈在角色之間跳來跳去，最後是防禦：盾牌跳出、BLOCK!、攻擊被打回去。\n\n下面每一個主題都有自己的攻擊流程播放器和防禦開關，其中七個附上動手實驗：XSS 模擬器、偷 Token 的主控台、CORS 試驗台、用真正網址解析器的重導向驗證器、CSP 切換器、可以揭開的點擊劫持圖層，以及即時算出 SHA-384 的 SRI 比對。文章最後是互動檢查清單和情境小測驗。",
          techDeepDive:
            "以 Astro MDX 裡的 React islands 實作，用 client:visible 延後載入，讓長文章依然輕巧。播放器只由一個播放時間驅動：從共用的主題資料產生一條由片段組成的時間軸（標題、攻擊步驟、防禦），畫面、對話文字、打字效果和控制列都是「目前時間」的純函式，所以跳轉、換關和調速都很簡單。場景是 320×180 的 SVG，用 crisp edges 保持像素清晰；角色是字元格子，攻擊者的角色會換成紅色調色盤；標籤放在 HTML 並使用 container query 單位，讓中文在任何寬度都清楚。\n\n重導向實驗使用 WHATWG URL 解析器，//evil.com 和 /\\evil.com 的行為跟瀏覽器完全一樣；SRI 實驗用 Web Crypto 計算雜湊。Playwright 測試涵蓋播放器、三種語言的每一個攻擊流程、每個實驗的結果、localStorage 被封鎖的情況和手機版面，並用 mutation 檢查證明邏輯壞掉時測試會失敗。製作過程中也順便修好一個全站問題：localStorage 被封鎖時，所有多語言文章都會變成空白。",
          features: [
            "像影片播放器的教學動畫：播放、跳關、1x–2x 速度、可用鍵盤操作的時間軸、逐字打出的對話框",
            "自己畫的 SVG 像素角色，整篇文章和 15 個獨立動畫都是可愛的復古 8-bit 風格",
            "每個主題都有攻擊流程播放器，打開防禦會停在被擋下的那一步",
            "七個動手實驗；XSS 實驗只解析輸入，從不真的執行",
            "英文、中文、德文，支援減少動態效果，手機 375px 也能用",
          ],
        },
        {
          id: 'p-dream-globe',
          title: 'Dream Globe — 互動式 3D 夜間地球',
          description:
            '一顆互動式 3D 夜間地球，讓人把夢想釘在真實的地點上。全世界每個國家（258 個）與每個州／省（4,596 個）都能滑過、點選、離線搜尋，以 React 與原生 Three.js 打造，沒有任何地圖 SDK 代勞。',
          problem:
            '地圖 SDK 讓地球儀很好做，直到你想要它沒預料到的東西：自訂的夜間風格、貼合球面的邊界、4,596 個州省各自的資訊面板，以及不需要網路也能用的搜尋。我想讓整個世界能探索到州省層級，同時維持純靜態網站，不用圖磚伺服器、不用 API key。',
          solution:
            '我直接用 Three.js 打造地球。Natural Earth 1:10m 資料在建置時簡化成單一 TopoJSON 拓撲，國界與州界共用同一組弧線，完全對齊。滑過與點選透過「射線與球體求交 → 經緯度 → 點在多邊形內」判定，驅動高亮、飛行鏡頭框選，以及包含人口、GDP、首都、鄰國、主要城市和當地夢想的區域面板。搜尋涵蓋夢想、國家、州省（英文、當地語言、中文名稱與 ISO 代碼）及約 7 千個城市，完全離線，找不到時再以 Open-Meteo 地理編碼補上。',
          techDeepDive:
            '場景是純 Three.js 模組，與 React 外殼分離：React 管理狀態與選取，渲染迴圈永遠不經過 React 重繪。建置腳本（mapshaper）把 Natural Earth 原始資料轉成約 3.9 MB 的 TopoJSON（gzip 後約 1.2 MB）並提交進 repo，建置時完全不需網路。區域填色在球面上三角化；標籤以 DOM 排版，依 Natural Earth 的 min_label／scalerank 隨縮放過濾，旋轉時保持穩定。地理運算、搜尋與 3D 圖層以 Vitest 測試，Playwright 對正式建置跑 E2E，每次推上 main 都在 lint 與測試通過後部署到 GitHub Pages。',
          features: [
            '全部國家（258）與州／省（4,596），邊界貼合球面',
            '射線球體拾取 → 點在多邊形判定，支援滑過、點選與飛行框選',
            '國家、州省與約 7 千城市的縮放感知標籤，含碰撞避讓',
            '離線搜尋、深層連結（#/JPN）、導覽模式與手機底部面板',
          ],
        },
        {
          id: 'p3',
          title: 'Pilotfit — AI 求職平台',
          description:
            '一個把求職的混亂轉化為結構化策略的全端 AI 平台，獨立打造，並有真實 beta 使用者在使用。',
          problem:
            '求職是一個偽裝成文件問題的資料問題。閱讀數百個非結構化職位描述會造成認知超載，使得客觀量化技能差距變得困難（例如，「我缺少 React 還是只是 Next.js？」）。我需要一個工具來在噪音中找到信號。',
          solution:
            '我獨立完成整個平台：FastAPI 後端、React 前端，以及把原始職缺轉化為結構化策略的 agent 層。它有真實 beta 使用者在用，這讓工程必須誠實：可靠性、成本與信任比 demo 的華麗更重要。',
          techDeepDive:
            '技術核心：混合式 RAG 搜尋結合 pgvector 向量與結構化篩選；LangGraph 教練 agent 能跨 session 維持上下文，而不是每次對話都重來；分層模型路由在不犧牲輸出品質的前提下，將推論成本降低 84%。前端透明呈現 agent 狀態，讓使用者永遠知道系統在做什麼、為什麼。這個專案教我的一課：在 AI 產品裡，模型只佔兩成工作；可靠性、成本與介面信任才是另外八成。',
          features: [
            '混合式 RAG 搜尋（pgvector + 結構化篩選）',
            '具跨 session 記憶的 LangGraph 教練 agent',
            '分層模型路由（推論成本降低 84%）',
            'agent 狀態透明化呈現',
          ],
        },
        {
          id: 'p-rag-explainer',
          title: 'RAG × pgvector — 動畫解說',
          description:
            '一支 6 分半的動畫，解說 RAG（檢索增強生成），並以 PostgreSQL + pgvector 當向量資料庫。一個客服問題「我 10 天前買的，還能退款嗎？」從切好塊的公司文件，一路走到附出處的回答；其中兩章專門講 pgvector 到底存了什麼、實際幫上什麼忙。中英雙語、共 10 章、離線也能播放。',
          problem:
            'RAG 是什麼？大型語言模型只能根據訓練時記住的內容作答，從沒看過公司內部的文件；問它退款規定時，它不會說「我不知道」，而是給出一個流暢但通用、未必符合你公司規定的答案。\n\nRAG（Retrieval-Augmented Generation，檢索增強生成）不需要重新訓練模型：提問時，系統先到你自己的文件裡找出相關段落，再連同問題一起交給模型，讓回答有可以核對的出處。有根據，但不保證正確：檢索可能漏找，文件也可能過期。\n\n為什麼做這支動畫？概念簡單，零件卻很多：切塊、embedding、向量搜尋、資料庫、LLM。多數解釋會把誰負責什麼混在一起。這支動畫把三個角色分得很清楚：embedding 模型產生向量，PostgreSQL + pgvector 負責儲存與搜尋，LLM 負責寫出回答。',
          solution:
            '動畫跟著一個客服問題走完十個章節：\n1. 為什麼要先查資料：同一個問題，沒有與有退款政策時的差別。\n2. 文件切塊：依章節切開，每塊保留來源與版本，前後保留一點重疊。\n3. 搜尋的難處：「10 天」和「14 天內」主題相同、用字不同；「3 天內出貨」有數字，卻是另一個主題。\n4. Embedding 與向量：文字變成一串數字，意思相近的會靠在一起（畫面數值為示意）。\n5. PostgreSQL 與 pgvector：一筆切塊資料實際存了什麼（ID、原文、來源、章節與版本、向量）。\n6. 一次查詢：問題 → 向量 → 依距離排序 → 取前 K 筆（K = 3）。\n7. pgvector 的實際幫助：透過資料表關聯找到來源、依產品與版本篩選，也不必另外同步一套向量資料庫。\n8. 產生回答：用找到的段落組成提示，回答並引用「退款政策 v2 §1」。\n9. 回顧。\n10. 延伸思考：文件裡沒有答案、資料版本過期、段落意思相近卻答非所問。',
          techDeepDive:
            '為什麼用 pgvector？pgvector 是 PostgreSQL 的擴充模組，加入向量欄位型別與距離運算子。它最大的好處不是速度，而是位置：向量和原文、文件資訊、其他應用資料放在同一個資料庫裡。一條 SQL 就能同時依向量距離排序、依產品、版本或使用者篩選，並關聯回原始文件，不需要再維護第二套系統。它是一種選擇而不是必要條件；資料量非常大時，專用的向量資料庫也可能更合適。\n\n實際案例：Pilotfit。我的 AI 求職平台 Pilotfit 就是用這套做法，把職缺和使用者自己的經歷做比對。每段經歷在新增或修改時，用 Gemini 轉成 1,536 維向量，存進 PostgreSQL（pgvector，HNSW 索引）。查詢時，一條 SQL 為該使用者的每段經歷計分：60% 是 embedding 相似度（1 − 餘弦距離），40% 是技術標籤的精確比對；保留門檻以上的結果，取前 5 段交給 LLM。檢索失敗時，分析會改用使用者的全部經歷。\n\n什麼時候該用、什麼時候不用：當答案藏在模型沒看過的內部文件裡、資料經常更新、答案需要附出處讓人核對，或資料量大到一次 prompt 塞不下時，RAG 才值得它帶來的複雜度。反過來，一般常識模型本來就答得出來；只有幾頁的資料直接放進 prompt 就好；訂單、庫存這類結構化資料用 SQL 或 API 查詢更精準；改寫、翻譯、換語氣則完全不需要檢索。這些情況硬上 RAG，就是殺雞用牛刀。\n\n動畫怎麼做：在 Claude Design 裡以一條 6 分 36 秒的時間軸製作，2.5D 場景搭配播放速度切換、章節選單，以及會保留播放時間的中英切換。每種語言各是一個自包含的 HTML 檔，腳本、樣式與字型全部內嵌。',
          features: [
            '10 章、一個問題：從文件切塊到附出處的回答',
            '兩章講 PostgreSQL + pgvector：一筆資料存了什麼、實際幫上什麼',
            '把三個角色分清楚：embedding 模型、資料庫、LLM',
            '誠實面對限制：數值標明為示意，並有一章講可能出錯的地方',
            '什麼時候值得用 RAG、什麼時候是殺雞用牛刀',
            '實際案例：Pilotfit 如何用 pgvector 做混合檢索',
            '播放速度、章節選單，以及保留播放時間的 EN ⇄ 中文切換',
          ],
        },
        {
          id: 'p-gcd-angela',
          title: 'Global Career Discovery — 品牌官網',
          description:
            '為資深職涯顧問 Angela Baxter 打造的單頁品牌官網：探索三個視覺方向、前端實作、付款與預約串接，到部署與 CI，一週內從零上線，讓她能立刻開始接首批試營運學員。',
          problem:
            'Angela Baxter 是一位擁有 20 年經驗的職涯顧問，正在推出「Career Discovery」試營運方案，但完全沒有網站。她現有的工具——Jotform、Calendly、Stripe——散落各處，沒有一條路把它們串起來。',
          solution:
            '我在一週內設計並建構了一個 Astro 5 單頁網站：三個視覺方向收斂為一個，10 個區塊以米色與深藍交替的節奏排列，Hero 區有一條互動式金色 SVG 職涯路徑。所有付款與預約都以 Stripe Payment Links 和 Calendly 連結串接——零後端。',
          techDeepDive:
            'Astro 5 純靜態輸出。HTML 18 KB（gzip 後 5.5 KB），一支 CSS、零 JS bundle，build 1.3 秒。五個 Content Collection schema 已預先定義，為第二階段的程式化 SEO 頁面做準備。部署在 Vercel，GitHub Actions CI 把關每支 PR。',
          features: [
            '建構前探索三個視覺方向',
            '互動式 SVG Hero，hover 彈出職涯路徑節點說明',
            '零 JavaScript bundle——僅兩段 inline script',
            'Stripe × 3 + Calendly + Jotform 連結式串接',
            'Content Collections schema 預備未來 SEO 頁面',
            'JSON-LD（Person、ProfessionalService、WebSite）',
          ],
        },
        {
          id: 'p-rate-calendar',
          title: '飯店房價日曆 — Angular 定價引擎',
          description:
            '一個可設定的飯店房價引擎與日曆介面，以 Angular 19 打造，是我從 React 刻意轉向 Angular 的實作。週末、假日、旺季規則透過策略模式組合，另有一頁動畫版「How it works」，用真實的 service 而非假數字來解釋系統設計。',
          problem:
            '飯店房價會隨週末、國定假日與旺季浮動，而每條新的商業規則往往就變成定價函式裡多一個 if。我想要一個「新增規則永遠不必動到既有規則」的模型，也想透過解決真實領域問題、而不是教學用的 todo list，把 Angular 真正學起來。',
          solution:
            '每條規則實作同一個 PricingRule 介面；PricingEngineService 依序套用啟用的規則，把調整倍率乘到基本房價上，所以新增一條規則（例如會員折扣）只需要一個類別加一次註冊。假日資料來自 Nager.Date API，包在具備逐年快取的 HolidayService 裡，載入與錯誤狀態以 Signals 對外提供，日曆元件從不直接碰 HTTP。點任一天即可看到逐行的價格拆解；修改 Reactive Forms 設定，所有價格立即更新。',
          techDeepDive:
            '全面使用 Standalone Components、Signals 與新的 @if／@for 控制流程，TypeScript strict 模式。「How it works」的每張圖都是時間軸的純函式，因此播放、逐步、拖曳與變速都是順帶得到的；而且它們執行的是 PricingEngineService 與 HolidayService 的真實實例，搭配模擬的 HttpHandler：假日數量、錯誤訊息、快取命中與被忽略的過期回應，全都來自真正的程式碼。Vitest（搭配 Analog）涵蓋規則疊加與「假日剛好是週末」等邊界情境；Playwright E2E 以 page.route() 模擬 API。CI 依序執行 lint → typecheck → test → build → E2E 後才部署到 GitHub Pages。另外我也寫了互動式學習筆記《從 React 到 Angular》，把 React 的思考模型對應到 Angular。',
          features: [
            '可組合的規則引擎（策略模式）：週末、假日、旺季',
            '以 Signals 為基礎的 HolidayService，含逐年快取與錯誤狀態',
            '每日價格拆解，搭配即時生效的 Reactive Forms 設定',
            '可拖曳的動畫版「How it works」系統設計導覽（EN／中文）',
          ],
        },
        {
          id: 'p-datacenter-assets',
          title: '資料中心資產管理平台',
          description:
            '擔任客戶資料中心資產管理平台的前端主導：9 個模組、284 張畫面、四種權限角色，而且所有寫入操作都走同一套審核流程。這個案子的重點是架構，不是畫面——決定一次，到處組裝。',
          problem:
            '這種規模的專案不是敗在難，是敗在重複。九個模組各自都要 CRUD、批次匯入、審核、權限與各種狀態頁，加起來大約 284 張畫面；如果每個模組都用自己的方式解，一份程式碼就會變成九份。真正的風險從來不是某一個功能，而是第二個工程師加入時，發現「做一頁」沒有標準做法。',
          solution:
            '我先把架構定下來，而且定成不可協商。API First 的邊界讓商業邏輯留在後端，前端維持薄且可測試的一層。伺服器資料統一走 TanStack Query、全域 UI 狀態走 zustand、權限走 Context guard——每一種關注點只有一個家。接著建立所有模組共用的元件庫，以及一份「標準組法」文件，說明一頁標準頁面該怎麼組起來，讓新模組只是接線，而不是重新發明。',
          techDeepDive:
            '關鍵決策都在邊界上。廠商的後台模板整套綁著 Redux-Saga，我選擇凍結它而不是繼續擴充，所有新的資料流改走 TanStack Query，讓變更後的快取失效是宣告式的，而不是手動管理。審核流是一個由設定驅動的共用元件，不是每個模組各做一套——這正是稽核軌跡能保持一致的原因。另外用 mock API 層讓前端在後端還不存在時就能照談定的合約開發與測試；整個時程能成立，靠的就是這兩條線不互相卡住。',
          features: [
            '可複用的三關審核流（發動者 → 審核者 → 選填的主管核決）',
            '四角色 RBAC，模組級權限加欄位級金額遮罩',
            '批次 .xlsx 匯入採三步驟 stepper，錯誤回報到每一格',
            '共用元件庫，每個元件都有可實測的 showcase 頁',
          ],
        },
        {
          id: 'p-toxintel',
          title: '毒理研究分析平台',
          description:
            '為某醫學大學毒理研究團隊打造的 Nuxt 3 分析平台：質譜視覺化、分子相似度比對，以及直接從當前分析匯出的報告。科學工具的標準不一樣——一張看起來很合理但其實是錯的圖，比沒有圖更糟。',
          problem:
            '研究人員在一個工具裡看質譜結果、在另一個工具裡比對候選分子，再到第三個地方手動重打一份報告。瓶頸從來不是分析本身，而是在分析與文件之間來回搬運。而且這個領域的介面本身帶著風險：如果 UI 暗示的確定性超過資料能支撐的程度，那種傷害不是把圖畫漂亮一點就能補回來的。',
          solution:
            '我把分析和報告做成同一個連續的介面。質譜用 Plotly 互動呈現，候選比對結果以相似度熱圖與比較表列出，化學結構直接在瀏覽器端由 SMILES 繪製，而完成的分析可以匯出成 PDF 或 Word，帶著研究者剛剛看到的同一份狀態——不用重新輸入，畫面與文件也不會對不起來。',
          techDeepDive:
            'Nuxt 3 靜態生成讓客戶端的佈署維持單純，同時分析頁面保有完整互動性。資料存取集中在 composables（一種資源一個），讓所有畫面共用同一套抓取、錯誤與提示行為，而不是每頁各自發明。匯出是比較細膩的部分：PDF 與 Word 由與畫面相同的結構化分析狀態產生，所以文件不可能悄悄跟圖表講不一樣的話。測試用 Vitest 涵蓋元件與 composables，再加上 Playwright 端對端——在研究工具裡，「安靜地算錯一個數字」才是最值得防的失敗模式。',
          features: [
            '互動式質譜視覺化，可檢視個別波峰',
            '分子相似度熱圖與候選分子比較表',
            '瀏覽器端由 SMILES 繪製化學結構',
            '由當前分析狀態直接匯出 PDF 與 Word 報告',
          ],
        },
        {
          id: 'p-lucky-duck',
          title: 'Lucky Duck — 獎勵平台 MVP',
          description:
            '一個行動優先的消費者獎勵平台 MVP，從設計到工程一手完成。原型圍繞可衡量的成長迴圈（獲取、啟用、留存）而非靜態畫面構建，讓每一個互動都對應到一個產品假設。',
          problem:
            '獎勵產品難的不是再做一個商城，而是建立足夠的動能讓人願意回來。一堆彼此無關的畫面證明不了這件事；它需要一個連貫的流程，讓每個畫面都值得使用者點下一步，並對應到真實的成長迴圈。',
          solution:
            '我設計了一套以 token 為基礎的設計系統（淺色 + 深色），並把完整的主要 happy flow 做成可運作的原型：吉祥物主導的 Landing、低摩擦註冊與即時錢包設定、含精選優惠與中獎機率的獎勵探索、收藏組成的個人作品集，以及彩帶慶祝時刻——而且用的是產品實際上線會採用的同一套技術棧。',
          techDeepDive:
            '以 Astro 靜態頁面承載一個 React island（用 client:only 掛載，直接讀取當前主題、避免閃爍）。互動 demo 是一個自包含的畫面狀態機，用 Framer Motion 製作動畫，並由單一的 Palette 抽象驅動，讓淺色／深色保持同步。不與後端耦合——付款、點數與機率引擎的交接保持乾淨。',
          features: [
            '完整可點擊的 happy-flow 原型（5 個核心畫面）',
            '可重用的淺色／深色設計系統 token',
            '成長迴圈結構：獲取 → 啟用 → 參與 → 留存',
            '動畫慶祝與吉祥物主導的品牌時刻',
          ],
        },
        {
          id: 'p1',
          title: '專屬的AI德語教師',
          description:
            '一個為真實生活德語打造的語音優先模擬器，源自我自己在德國融入的需求。Whisper 負責語音辨識，Gemini 提供情境感知的文法與發音回饋，整體以 PWA 運行。教科書德語不等於街頭德語；這個專案就是要補上這段落差。',
          problem:
            '傳統語言應用程式過於僵化——它們教授詞彙，但無法建立對話信心。初到德國的新移民經常面臨「開口恐懼症」（Sprechhemmung），因為他們缺乏安全的環境來練習混亂的真實場景，例如與外國人辦公室打交道。',
          solution:
            '我設計了一個「口袋教師」，模擬真實生活壓力。它錄製用戶音訊，透過 Whisper 轉錄，並使用微調的 Gemini 模型分析語法/文法。它允許用戶在即時回饋循環中扮演複雜場景，作為無判斷的對話夥伴。',
          techDeepDive:
            '使用 Next.js API 路由架構，安全地代理請求並管理速率限制。核心創新在於「系統指令」——強制 LLM 輸出結構化 JSON，將「修正後的句子」與「對話回覆」分離，使 UI 能夠動態渲染不同的回饋組件。',
          features: [
            '即時語音轉錄（Whisper API）',
            '情境感知語法修正（Gemini 2.0）',
            '德國官僚角色扮演場景',
            '行動優先 PWA 架構',
          ],
        },
        {
          id: 'p2',
          title: 'AI 智慧旅行費用追蹤器',
          description:
            '收據進，結構化資料出。Gemini 的多模態解析消除了手動輸入，Supabase 則處理跨幣別的即時群組協作。難的不是呼叫 AI，而是讓解析可靠到使用者不再需要重複核對。',
          problem:
            '試算表破壞了假期氛圍。在一次多國旅行中，我意識到在 EUR、JPY 和 TWD 之間分攤帳單是一個後勤噩夢。我的目標簡單而雄心勃勃：完全消除手動資料輸入。我想要一個「發射後不管」的解決方案，用戶拍照，系統立即處理數學、貨幣和分攤。',
          solution:
            '一個「Lovable」建置的應用程式，作為智慧財務助手。透過 Edge Functions 利用 Google Gemini（多模態 AI），應用程式充當視覺解析器——在幾秒內讀取複雜收據，提取商家、日期和總額，自動將其轉換為用戶的本國貨幣。',
          techDeepDive:
            '架構專注於安全性和延遲。透過基於 Deno 的 Edge Functions 使用 Google Gemini 處理圖像，而不暴露 API 金鑰。實施嚴格的 Supabase 行級安全性（RLS）以確保資料隔離——這是財務隱私的關鍵標準。使用 TanStack Query 進行樂觀 UI 更新，確保應用程式即使在動盪的旅行網路上也能感覺「原生快速」。',
          features: [
            'AI 驅動的 OCR 和貨幣轉換（Gemini）',
            '即時群組同步（Supabase Realtime）',
            'GDPR 就緒的隱私（行級安全性）',
            '互動式 Google Maps 整合',
            '樂觀 UI 更新（TanStack Query）',
          ],
        },
        {
          id: 'p4',
          title: '機構金融科技儀表板',
          description:
            '為機構使用者打造的高密度金融視覺化，API 合約精確度與渲染效能沒有妥協空間。刻意不含 AI：它展示的是那些 AI 專案賴以建立的前端基本功。',
          problem:
            '在機構金融中，資料呈現不能只是「漂亮」——它必須精確。挑戰是消費一個原始、廣泛的後端 API，並將其轉換為用戶友好的介面，而不失去資料粒度或引入渲染延遲。',
          solution:
            '我領導了前端架構，將複雜的 Swagger/OpenAPI 定義轉換為類型安全的 React 應用程式。介面優先考慮資料可讀性和響應性，利用組件驅動開發確保跨金融模組的 UI 一致性。',
          techDeepDive:
            '實施了穩健的服務層模式，將 UI 邏輯與 API 通訊解耦。這允許將來自 Zeabur 託管後端的原始 JSON 轉換為可消費的 UI 狀態，同時透過 TypeScript 介面維持嚴格的類型安全，確保財務計算中的零運行時錯誤。',
          features: [
            '高密度資料表',
            '嚴格的 Swagger/OpenAPI 整合',
            '即時資產估值更新',
            '組件驅動的 UI 架構',
          ],
        },
        {
          id: 'p-tomato',
          title: 'Daily Tomato Todo',
          description:
            '一個 Vue 3 + Pinia 的每日計畫工具，待辦清單與蕃茄鐘是同一個產品，而不是兩個功能。可滑動的每日卡片、藏在標題日期後的行事曆，以及刻意接管全畫面的專注模式。',
          problem:
            '多數待辦 app 把時間當成標籤、把專注當成附加功能：任務堆在一條無盡的清單裡，蕃茄鐘則縮在你不會看的角落。我希望「按天計畫」和「專注做一件事」是同一個動作，而不是兩個分開的 app。',
          solution:
            '我以「一天一張卡」為核心結構：左右滑動切換日子、在可收合的行事曆點任何一天，而新增任務的日期 chip 會跟著你正在看的那天，所以規劃明天完全不用多點一下。按下任務的播放鍵後，整個畫面交給專注遮罩：倒數進度環、任務名稱、暫停與停止。其他一切刻意碰不到。',
          techDeepDive:
            '每日卡片輪播用純 CSS scroll-snap 實作、零依賴，捲動位置透過單一 Pinia store 與標題日期、日子膠囊、行事曆選取保持同步。行事曆格子的狀態圓點（未完成、逾期、全部完成）也從同一個 store 推導。蕃茄鐘是一個狀態機（idle、focus、paused、break），以全畫面遮罩加 SVG 進度環呈現；專注期間封鎖所有其他操作是功能，不是限制。',
          features: [
            '每日卡片輪播（CSS scroll-snap、零依賴）',
            '可收合行事曆與任務狀態圓點',
            '跟著檢視日的新增日期 chip',
            '全畫面蕃茄鐘專注遮罩（25/5 與 50/10）',
          ],
        },
        {
          id: 'p-portfolio',
          title: '這個網站 — 從 SPA 到 Astro Islands',
          description:
            '你正在看的這個網站。從純前端渲染的 React SPA 重構成 Astro 的 islands 架構，然後一路調到行動端分數不再難看為止。每一項優化都寫在部落格裡，包括沒有奏效的那些。',
          problem:
            '上一版把整頁當成 React bundle 送出：一個純文字的 hero，也要先跑完整套 hydration 才看得到東西。在桌機上這個代價是隱形的；在中階手機上，它就是使用者的全部第一印象——而一個前端工程師，自己的作品集 Core Web Vitals 很差，說什麼都沒有說服力。',
          solution:
            '我把網站搬到 Astro，重新畫了靜態與互動之間的那條線。Hero 以純 HTML 渲染、零 JavaScript；每個互動區塊各自成為一座 island，水合時機依照它「真正多快需要」來配——導覽用 client:load、首屏以下的區塊用 client:visible、低優先的用 client:idle。靜態 hero 的語言切換是一段不到 1KB 的 inline script，而不是拿來當作水合的理由。',
          techDeepDive:
            'islands 是標題，但行動端分數其實是那些不起眼的部分換來的：把 Outfit 與 Playfair Display 以 latin 子集自架，移除會阻擋渲染的 CDN 往返；把關鍵的 hero CSS inline 進去止住 layout shift；切開 React vendor chunk，讓各個 island 不會互相拖進對方的依賴；以及把整批圖片轉成 WebP。hero 的 three.js 裝飾刻意用最嚴格的規格——延遲載入、只在桌機、prefers-reduced-motion 時直接關閉——確保這層裝飾永遠不會讓行動端使用者付出代價。',
          features: [
            '逐元件水合（client:load / client:visible / client:idle）',
            '自架字體子集，取代會阻擋渲染的 CDN 請求',
            '三語部落格（EN/DE/ZH），含語系過濾與 JSON-LD',
            'WebP 圖片流程、Service Worker 快取、關鍵 CSS inline',
          ],
        },
      ],
    },
    about: {
      tagline: '像素背後的人',
      title: '設計與工程從來不是兩條路，',
      subtitle: '而是同一套教育。',
      intro:
        "我的學位是<strong class='text-stone-900 font-medium'>電腦模擬與設計</strong>：程式、3D 圖學與視覺設計從第一天起就是同一套課程。我的碩士論文是用 Unity 打造的<strong class='text-stone-900 font-medium'>第一人稱 3D 虛擬博物館導覽</strong>，並以量化易用性研究驗證。從那時起，設計與工程對我就是<strong class='text-stone-900 font-medium'>同一份工作</strong>——所以我把架構決策與介面決策一起扛下來，而不是等一份寫完的規格送到手上。<br /><br />實際做起來，就是從問題還很模糊的地方開始：跟領域專家一起做需求探索、把資料模型立起來，然後往上蓋後端、前端，以及最上層的 AI。LLM 功能尤其是成敗取決於介面決策：如何呈現不確定性、何時請使用者確認、自動化該在哪裡停下讓人來決定。這些同時是設計問題與工程問題，而我一直都在這條線的兩側工作。",
      educationTitle: '學歷與研究',
      globalTitle: '國際視野與適應力',

      education: [
        {
          degree: '數位學習科技學系 碩士',
          school: '國立臺南大學',
          year: '2009 — 2011',
          desc: '論文：以 <strong>Unity 3D</strong> 開發第一人稱沈浸式虛擬博物館導覽系統，並運用 IPO 模式與 SUS 易用性量表進行實證研究。學歷已<strong>通過德國 ZAB 學歷認證</strong>。',
        },
        {
          degree: '電腦模擬與設計學系 學士',
          school: '實踐大學',
          year: '2005 — 2009',
          desc: '建立 3D 邏輯與互動設計基礎。畢業專題：負責電子商務平台之網頁前端開發，實作購物流程。',
        },
      ],
      global: [
        {
          title: '定居德國',
          role: '烏爾姆近郊 Achstetten',
          year: '現在',
          icon: '🇩🇪',
          desc: '在德國南部生活與工作，持有完整工作許可（Aufenthaltserlaubnis）。中文母語、英文流利，德語持續進修中。',
        },
        {
          title: 'TrendMicro Global AI Contest',
          role: '創新獎得主',
          year: '2023',
          icon: '🏆',
          highlight: true,
          desc: "構思並製作了老年照護 AI 解決方案 'GrandKid' 原型。因創新應用 LLM 解決社會問題而獲獎。",
        },
        {
          title: '南美洲蜜月背包遠征',
          role: '智利、阿根廷與南極',
          year: '2020',
          icon: '🌎',
          desc: '喜歡健行的我們，花了 60 天自助走完蜜月：百內國家公園、伊瓜蘇瀑布、Atacama 沙漠、Patagonia，還有南極。',
        },
        {
          title: '野生動物保育志工',
          role: '納米比亞 Harnas 基金會',
          year: '2013',
          icon: '🦁',
          desc: '與國際團隊合作復育野生動物。在資源受限的環境中，磨練了耐心與精確執行的能力。',
        },
        {
          title: '海外打工度假',
          role: '加拿大溫哥華',
          year: '2012',
          icon: '🍁',
          desc: '沉浸於多元文化工作環境一年，在職涯早期即建立了跨文化溝通與英語協作能力。',
        },
      ],
    },
    contact: {
      tagline: '開放工作機會',
      titlePart1: '一起打造',
      titlePart2: '能上線的東西。',
      subtitle:
        '開放資深前端與 AI 工程職位（烏爾姆混合辦公或遠端），以及少量精選的技術顧問合作。',
      startProject: '與我聯繫',
      linkedinProfile: 'LinkedIn 檔案',
      bookCall: '想先聊聊？預約 30 分鐘通話',
    },
    footer: {
      copyright: 'Shueny',
      allRightsReserved: '版權所有',
      impressum: '法律聲明',
      privacyPolicy: '隱私政策',
      designedWith: 'Astro',
    },
    cookieConsent: {
      title: 'Cookie 偏好設定',
      description:
        '經您同意後，本網站會使用 Google Analytics 和 Microsoft Clarity 統計造訪並了解頁面的使用情形。您同意之前不會載入任何追蹤程式。您隨時可以在頁尾的「Cookie 設定」更改選擇。',
      customize: '自訂',
      rejectAll: '全部拒絕',
      acceptAll: '全部接受',
      cookieSettings: 'Cookie 設定',
      necessaryCookies: '必要 Cookie',
      necessaryCookiesDesc: '在您的瀏覽器記住語言與這次的 Cookie 選擇。不追蹤，也不傳給第三方。',
      alwaysActive: '始終啟用',
      analyticsCookies: '分析 Cookie',
      analyticsCookiesDesc:
        'Google Analytics（造訪統計）與 Microsoft Clarity（熱點圖與操作錄影）。兩者都會設定 Cookie，資料可能傳輸至美國（EU-US Data Privacy Framework）。預設關閉，開啟後才啟用。',
      savePreferences: '儲存偏好設定',
      cancel: '取消',
    },
    projectModal: {
      close: '關閉',
      theChallenge: '挑戰',
      theSolution: '解決方案',
      technicalArchitecture: '技術架構',
      keyFeatures: '關鍵功能',
      visualOverview: '視覺概覽',
      liveDemoNote: '由於 API 成本，可應要求提供即時演示。',
      contactForDemo: '聯絡以取得演示',
      launchLiveApp: '開啟即時應用',
      viewSource: '在 GitHub 查看原始碼',
      interestedInStack: '對這個技術棧感興趣？',
      checkOutLiveApp: '查看即時應用程式，親眼見證效能優化的效果。',
    },
    writing: {
      label: '來自部落格',
      titlePart1: '技術寫作',
      titlePart2: '與筆記',
      subtitle:
        '開發紀錄與技術筆記——附上實際數字的效能優化、已上線產品的案例研究，以及 AI 搜尋改變了什麼。',
      readPost: '閱讀文章',
      viewAll: '看所有文章',
    },
    common: {
      changeLanguage: '切換語言',
    },
  },
};
