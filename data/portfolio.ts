export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  categoryLabel: string;
  status: string;
  description: string;
  metrics: { label: string; value: string }[];
  features: string[];
  tags: string[];
  liveUrl: string;
  githubUrl?: string;
  imageUrl: string;
  mobileImageUrl?: string;
  stickerText: string;
}

export interface TicketStub {
  id: string;
  placement: string;
  title: string;
  track: string;
  date: string;
  location: string;
  serialNumber: string;
  theme: 'black' | 'red' | 'white';
  rotation: string;
}

export interface PinnedRepo {
  name: string;
  description: string;
  language: string;
  languageColor: string;
  stars: number;
  forks: number;
  url: string;
}

export interface Milestone {
  number: string;
  phase: string;
  title: string;
  timeline: string;
  description: string;
  isCurrent?: boolean;
  isFuture?: boolean;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: 'Praise Adesina',
    role: 'Full-Stack Software Engineer & Builder',
    titleDisplay: 'FULL-STACK BUILDER',
    bio: 'Engineering high-velocity web applications, open financial payment protocols via Interledger (ILP), and intelligent EdTech software with a little obsession.',
    location: 'Lagos, NG',
    timezone: 'Africa/Lagos',
    availableForWork: true,
    statusText: 'OPEN TO COLLABS',
    coordinates: '6.6726° N, 3.1612° E',
    education: {
      degree: 'B.Sc. Computer Science',
      institution: 'Covenant University',
      gpa: '4.57 / 5.0',
      period: '2024 — 2028',
    },
    links: {
      email: 'praiseadesina123@gmail.com',
      github: 'https://github.com/praiseadesina2-stack',
      linkedin: 'https://www.linkedin.com/in/praise-adesina-bb5905248',
      x: 'https://x.com/praiseadesina',
      whatsapp: 'https://wa.me/2347043503721',
    },
  },

  heroCards: [
    {
      id: 'h1',
      tag: '01 / HACKATHON',
      title: '2nd Place Global',
      subtitle: 'Interledger Next-Gen Hackathon',
      highlight: 'Cross-Border ILP Escrow',
      accentColor: '#E3242B',
      rotate: '-8deg',
    },
    {
      id: 'h2',
      tag: '02 / FINTECH',
      title: '3rd Runner-Up',
      subtitle: 'KORA Hackathon 2.0',
      highlight: 'Pan-African Virtual Wallets',
      accentColor: '#0A0A0B',
      rotate: '-4deg',
    },
    {
      id: 'h3',
      tag: '03 / EDTECH',
      title: '1,000+ Students',
      subtitle: 'MyNoteQuest Beta Platform',
      highlight: 'AI Anime Flashcards',
      accentColor: '#E3242B',
      rotate: '0deg',
    },
    {
      id: 'h4',
      tag: '04 / ACADEMICS',
      title: 'GPA 4.57 / 5.0',
      subtitle: 'Covenant University CS',
      highlight: 'Algorithms & Discrete Math',
      accentColor: '#0A0A0B',
      rotate: '4deg',
    },
    {
      id: 'h5',
      tag: '05 / INDUSTRY',
      title: 'Full-Stack Intern',
      subtitle: 'Codveda Technologies',
      highlight: 'Production Node & React',
      accentColor: '#E3242B',
      rotate: '8deg',
    },
    {
      id: 'h6',
      tag: '06 / GLOBAL',
      title: 'Ambassador (Norway)',
      subtitle: 'Kronerland AS / Tenkobo',
      highlight: 'Campus Tech Lead',
      accentColor: '#0A0A0B',
      rotate: '12deg',
    },
  ],

  about: {
    headline: 'HELLO',
    subheadline: 'Crafting high-contrast software with brutalist clarity.',
    paragraphs: [
      'I am Praise Adesina — a software engineer and Computer Science undergraduate at Covenant University with an obsession for high frame-rate interfaces, typed architectures, and real-time payment protocols.',
      'From placing second internationally in the Interledger NextGen Hackathon to shipping production features as an engineer at Codveda Technologies, I bridge rigorous computer science theory with zero-friction product execution.',
    ],
    skills: [
      { name: 'TypeScript', category: 'Language', icon: 'ts', level: 'Production' },
      { name: 'React / Next.js', category: 'Frontend', icon: 'next', level: 'Advanced' },
      { name: 'Node.js', category: 'Backend', icon: 'node', level: 'Production' },
      { name: 'Java', category: 'Language', icon: 'java', level: 'Academic/Core' },
      { name: 'Python', category: 'Language/AI', icon: 'python', level: 'Data/AI' },
      { name: 'Prisma / SQL', category: 'Database', icon: 'sql', level: 'Relational' },
      { name: 'Tailwind CSS', category: 'Styling', icon: 'tailwind', level: 'Expert' },
      { name: 'Figma', category: 'Design', icon: 'figma', level: 'Design Systems' },
    ],
    experience: [
      {
        role: 'Full-Stack Development Intern',
        company: 'Codveda Technologies',
        type: 'Remote / Lagos',
        period: 'MAY 2026 — PRESENT',
        tag: 'NOW',
        desc: 'Architecting full-stack web modules with React, Node.js, and PostgreSQL. Designed real-time event sockets and relational schemas.',
      },
      {
        role: 'Product Developer',
        company: 'NoteQuest (mynotequest.com)',
        type: 'EdTech Venture',
        period: 'DEC 2025 — PRESENT',
        tag: 'LIVE',
        desc: 'Directing technical development for 1,000+ active student users. Integrated spaced repetition algorithms and AI anime explainers.',
      },
      {
        role: 'Campus Ambassador (Tenkobo)',
        company: 'Kronerland AS (Norway)',
        type: 'Covenant University',
        period: 'MAR 2026 — PRESENT',
        tag: 'ONGOING',
        desc: 'Leading developer evangelism and community expansion for Norwegian software venture Tenkobo.',
      },
      {
        role: 'Open Payments Trainee',
        company: 'Interledger Foundation NextGen',
        type: 'Global Foundation',
        period: 'APR 2026 — PRESENT',
        tag: 'ONGOING',
        desc: 'Specializing in Interledger Protocol (ILP) and Open Payments SDK. Formulated multi-asset escrow proposals to 200+ engineers.',
      },
    ],
  },

  projects: [
    {
      id: 'paylance',
      index: '001',
      title: 'PAYLANCE',
      subtitle: 'Cross-Border Escrow on Open Payments',
      category: 'FINTECH & ESCROW',
      categoryLabel: 'FINTECH / ILP',
      status: '2ND PLACE GLOBAL WINNER',
      description:
        'AI-verified cross-border escrow protocol engineered with Interledger’s Open Payments SDK. Features multi-currency wallet settlement, automated milestone dispute mediation, and sub-second cryptographic remittance.',
      metrics: [
        { label: 'Global Hackathon', value: '2nd Place' },
        { label: 'Settlement Speed', value: '< 1.2s' },
        { label: 'Escrow Security', value: '100%' },
      ],
      features: [
        'Interledger Protocol (ILP) multi-asset wallet settlement',
        'Automated AI dispute verification and proof-of-work checks',
        'Real-time milestone state machine with encrypted webhooks',
        'Zero-collateral cryptographic escrow vault release',
      ],
      tags: ['React', 'PostgreSQL', 'Node.js', 'ILP SDK', 'Prisma', 'Tailwind'],
      liveUrl: 'https://paylance-gmc1.onrender.com',
      githubUrl: 'https://github.com/praiseadesina2-stack',
      imageUrl: 'https://api.microlink.io/?url=https://paylance-gmc1.onrender.com&screenshot=true&meta=false&embed=screenshot.url',
      stickerText: '2ND PLACE ILP',
    },
    {
      id: 'afrizend',
      index: '002',
      title: 'AFRIZEND',
      subtitle: 'Pan-African Freelance Protocol & Virtual FX',
      category: 'PAN-AFRICAN FINTECH',
      categoryLabel: 'FINTECH / FX',
      status: '3RD RUNNER-UP KORA HACK',
      description:
        'Pan-African freelance marketplace engineered directly on top of Kora’s payment infrastructure. Features virtual multi-currency wallets, automatic escrow payouts, and real-time foreign exchange conversions across African corridors.',
      metrics: [
        { label: 'Kora Hackathon 2.0', value: '3rd Place' },
        { label: 'Supported Currencies', value: '5+ Fiat' },
        { label: 'Settlement Guarantee', value: 'Instant' },
      ],
      features: [
        'Real-time foreign exchange quoting via Kora Gateway API',
        'Multi-currency virtual wallets with instant bank payouts',
        'Milestone-based escrow with automated verification releases',
        'Two-way encrypted client-freelancer messaging pipeline',
      ],
      tags: ['React', 'Node.js', 'Kora API', 'PostgreSQL', 'Express', 'Tailwind'],
      liveUrl: 'https://afrizend.vercel.app',
      githubUrl: 'https://github.com/praiseadesina2-stack',
      imageUrl: 'https://api.microlink.io/?url=https://afrizend.vercel.app&screenshot=true&meta=false&embed=screenshot.url',
      stickerText: 'KORA WINNER',
    },
    {
      id: 'mynotequest',
      index: '003',
      title: 'MYNOTEQUEST',
      subtitle: 'AI Anime Explainers & Spaced Repetition',
      category: 'EDTECH & GENERATIVE AI',
      categoryLabel: 'EDTECH / AI',
      status: '1,000+ BETA STUDENTS',
      description:
        'Next-generation AI EdTech application transforming dense academic PDF slides and textbook chapters into cinematic anime explainers, adaptive spaced-repetition flashcards, and live multiplayer peer study battles.',
      metrics: [
        { label: 'Active Beta Students', value: '1,000+' },
        { label: 'Exam Retention Lift', value: '85%' },
        { label: 'Flashcards Generated', value: '15,000+' },
      ],
      features: [
        'AI-powered PDF chunking and adaptive question synthesis',
        'Gamified multiplayer study rooms with real-time scoreboards',
        'Scientific spaced repetition algorithm (SM-2 implementation)',
        'Dynamic anime avatar progression and milestone trophies',
      ],
      tags: ['React', 'Firebase', 'Gemini AI', 'Tailwind CSS', 'Zustand'],
      liveUrl: 'https://mynotequest.com',
      githubUrl: 'https://github.com/praiseadesina2-stack',
      imageUrl: 'https://api.microlink.io/?url=https://mynotequest.com&screenshot=true&meta=false&embed=screenshot.url',
      stickerText: '1K+ USERS',
    },
    {
      id: 'campussecure',
      index: '004',
      title: 'CAMPUSSECURE',
      subtitle: 'Institutional Security & Asset Recovery',
      category: 'CAMPUS SECURITY & IDENTITY',
      categoryLabel: 'SECURITY / AUTH',
      status: 'PRODUCTION DEPLOYED',
      description:
        'Institutional campus safety and lost-and-found registry deployed with cryptographic JWT verification. Allows Covenant University students and security personnel to log recovered valuables, authenticate claims, and coordinate handoffs.',
      metrics: [
        { label: 'Recovered Valuables', value: '400+' },
        { label: 'Platform Uptime', value: '99.9%' },
        { label: 'Median Claim Time', value: '< 2 hrs' },
      ],
      features: [
        'Cryptographically signed item ownership verification',
        'Role-based access control for university security officers',
        'Real-time lost item matching algorithm with fuzzy search',
        'Automated email and SMS notification alert triggers',
      ],
      tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'JWT Security'],
      liveUrl: 'https://campussecure.vercel.app',
      githubUrl: 'https://github.com/praiseadesina2-stack',
      imageUrl: 'https://api.microlink.io/?url=https://campussecure.vercel.app&screenshot=true&meta=false&embed=screenshot.url',
      stickerText: 'CAMPUS SECURE',
    },
  ],

  toolkit: [
    { label: 'TS', name: 'TypeScript', role: 'Type-Safe Architecture', desc: 'Strict mode, generics, zero runtime exceptions.' },
    { label: 'Next', name: 'Next.js', role: 'App Router & SSR', desc: 'React Server Components, edge caching, streaming.' },
    { label: 'Java', name: 'Java', role: 'OOP & Core Systems', desc: 'Data structures, multithreading, robust backend design.' },
    { label: 'Node', name: 'Node.js', role: 'Event-Driven Services', desc: 'Express APIs, microservices, async event loops.' },
    { label: 'Py', name: 'Python', role: 'AI & Data Scripts', desc: 'Gemini multimodal agents, automation, scripting.' },
    { label: 'SQL', name: 'PostgreSQL', role: 'Relational Schemas', desc: 'ACID transactions, Prisma ORM, query tuning.' },
    { label: 'Git', name: 'Git & CI/CD', role: 'Version Control', desc: 'Atomic commits, PR workflows, automated builds.' },
    { label: 'AI', name: 'Generative AI', role: 'LLM Orchestration', desc: 'Context grounding, function calling, prompt engineering.' },
  ],

  github: {
    username: 'praiseadesina2-stack',
    profileUrl: 'https://github.com/praiseadesina2-stack',
    stats: {
      contributions: '1,280+',
      streak: '48 Days',
      publicRepos: '24+',
    },
    pinnedRepos: [
      {
        name: 'paylance-core',
        description: 'Cross-border escrow protocol powered by Interledger Open Payments and AI milestone verification.',
        language: 'TypeScript',
        languageColor: '#3178c6',
        stars: 34,
        forks: 14,
        url: 'https://github.com/praiseadesina2-stack',
      },
      {
        name: 'afrizend-contracts',
        description: 'Pan-African gig marketplace payment routing engine built on Kora Gateway virtual wallets.',
        language: 'JavaScript',
        languageColor: '#f7df1e',
        stars: 28,
        forks: 9,
        url: 'https://github.com/praiseadesina2-stack',
      },
      {
        name: 'notequest-engine',
        description: 'AI-driven PDF chunking, spaced repetition flashcard generation, and study room sockets.',
        language: 'TypeScript',
        languageColor: '#3178c6',
        stars: 45,
        forks: 19,
        url: 'https://github.com/praiseadesina2-stack',
      },
      {
        name: 'campus-secure-auth',
        description: 'Cryptographic JWT verification and lost-and-found matching registry for university campuses.',
        language: 'Node.js',
        languageColor: '#539e43',
        stars: 21,
        forks: 7,
        url: 'https://github.com/praiseadesina2-stack',
      },
    ],
  },

  wins: [
    {
      id: 'win-1',
      placement: '2ND PLACE WINNER',
      title: 'Interledger Next-Gen Hackathon',
      track: 'Global Open Payments Track',
      date: 'APRIL 2026',
      location: 'Global Virtual',
      serialNumber: 'ILP-2026-WINNER-02',
      theme: 'black',
      rotation: '-2deg',
    },
    {
      id: 'win-2',
      placement: '3RD RUNNER-UP',
      title: 'KORA Hackathon 2.0',
      track: 'Pan-African Multi-Currency Wallets',
      date: 'FEBRUARY 2026',
      location: 'Lagos, Nigeria',
      serialNumber: 'KOR-2026-WINNER-03',
      theme: 'red',
      rotation: '1.5deg',
    },
    {
      id: 'win-3',
      placement: 'EXECUTIVE COMMITTEE',
      title: 'Hult Prize Covenant University',
      track: 'Social Innovation & Impact',
      date: '2025 — 2026',
      location: 'Covenant University',
      serialNumber: 'HLT-2026-EXEC-01',
      theme: 'white',
      rotation: '-1deg',
    },
    {
      id: 'win-4',
      placement: 'FINALIST & SCHOLAR',
      title: 'Bank of America / SEO Africa',
      track: 'High-Performance Technology & Banking',
      date: 'SEPTEMBER 2025',
      location: 'Pan-African Selection',
      serialNumber: 'BOA-2025-SCHOLAR-04',
      theme: 'black',
      rotation: '2deg',
    },
  ] as TicketStub[],

  timeline: [
    {
      number: '01',
      phase: 'THEN',
      title: 'Foundations & Inception',
      timeline: '2024',
      description:
        'Enrolled in B.Sc. Computer Science at Covenant University. Mastered core Data Structures, algorithms, and OOP fundamentals with high academic honors.',
    },
    {
      number: '02',
      phase: 'ALONG THE WAY',
      title: 'Shipped Products & Hackathons',
      timeline: '2025',
      description:
        'Built NoteQuest to 1k+ students, landed Tenkobo (Norway) & Cowrywise ambassador appointments, and placed at Kora Hackathon 2.0.',
    },
    {
      number: '03',
      phase: 'NOW',
      title: 'Production Engineering & Protocols',
      timeline: '2026',
      description:
        'Engineering production systems at Codveda Technologies, building on Interledger (ILP) Open Payments, and maintaining an honors GPA of 4.57 / 5.0.',
      isCurrent: true,
    },
    {
      number: '04',
      phase: 'NEXT',
      title: 'High-Impact Scale & Startups',
      timeline: '2027+',
      description:
        'Scaling distributed fintech infrastructure, expanding cross-border payment protocols, and building global tech ventures.',
      isFuture: true,
    },
  ] as Milestone[],
};

