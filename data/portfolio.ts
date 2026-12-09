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
      { name: 'Python', category: 'Language/AI', icon: 'python', level: 'Production' },
      { name: 'JavaScript', category: 'Frontend', icon: 'js', level: 'Advanced' },
      { name: 'C++', category: 'Core/Systems', icon: 'cpp', level: 'Algorithms' },
      { name: 'Flask', category: 'Backend/Micro', icon: 'flask', level: 'Production' },
      { name: 'FastAPI', category: 'Backend/API', icon: 'fastapi', level: 'High-Performance' },
      { name: 'MySQL', category: 'Database', icon: 'mysql', level: 'Relational' },
      { name: 'Git', category: 'Tools', icon: 'git', level: 'Version Control' },
      { name: 'Figma', category: 'Design', icon: 'figma', level: 'UI/UX Systems' },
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
      publicRepos: '36',
    },
    pinnedRepos: [
      {
        name: 'paylance',
        description: 'Payment automation, financial management and accessibility built with Interledger Open Payments.',
        language: 'TypeScript',
        languageColor: '#3178c6',
        stars: 12,
        forks: 4,
        url: 'https://github.com/praiseadesina2-stack/paylance',
      },
      {
        name: 'PAYLANCE-REACT',
        description: 'Fintech interface for milestone escrow verification and multi-currency payouts.',
        language: 'JavaScript',
        languageColor: '#f7df1e',
        stars: 8,
        forks: 2,
        url: 'https://github.com/praiseadesina2-stack/PAYLANCE-REACT',
      },
      {
        name: 'Dine',
        description: 'Full-stack dining and culinary reservation platform with responsive modern UI.',
        language: 'TypeScript',
        languageColor: '#3178c6',
        stars: 6,
        forks: 1,
        url: 'https://github.com/praiseadesina2-stack/Dine',
      },
      {
        name: 'CAMPUS-SECURE',
        description: 'Campus lost-and-found registry with blind ownership claims and verification.',
        language: 'JavaScript',
        languageColor: '#f7df1e',
        stars: 9,
        forks: 3,
        url: 'https://github.com/praiseadesina2-stack/CAMPUS-SECURE',
      },
      {
        name: 'NexusOps',
        description: 'Intelligent graph-backed orchestration service leveraging FalkorDB and Python.',
        language: 'Python',
        languageColor: '#3572A5',
        stars: 5,
        forks: 1,
        url: 'https://github.com/praiseadesina2-stack/NexusOps',
      },
      {
        name: '3D-COMPANION',
        description: 'Interactive real-time 3D web companion experience built with WebGL and TypeScript.',
        language: 'TypeScript',
        languageColor: '#3178c6',
        stars: 7,
        forks: 2,
        url: 'https://github.com/praiseadesina2-stack/3D-COMPANION',
      },
    ],
  },

  wins: [
    {
      id: 'win-1',
      placement: "WINNER · 700,000 GRANT · PEOPLE'S CHOICE",
      title: 'Open Payments Hackathon 2026',
      track: 'Paylance (For Visually Impaired People) — Voice-Driven Accessible Financial Protocols',
      date: '2026',
      location: 'Open Payments Conference',
      serialNumber: 'ILP-OPC-2026-01',
      theme: 'black',
      rotation: '-2deg',
    },
    {
      id: 'win-2',
      placement: '2ND PLACE WINNER',
      title: 'Interledger Hackathon (CU-NextGen)',
      track: 'Paylance for Freelancers — 4-Person Team · AI-Verified Escrow & Cross-Border Settlements',
      date: '2026',
      location: 'Covenant University',
      serialNumber: 'CU-NG-2026-02',
      theme: 'red',
      rotation: '1.5deg',
    },
    {
      id: 'win-3',
      placement: '3RD RUNNER-UP · FINALIST',
      title: 'Kora Hackathon 2.0',
      track: 'Afrizend — Pan-African Freelance Marketplace & Virtual Multi-Currency Wallets',
      date: '2026',
      location: 'Lagos, Nigeria',
      serialNumber: 'KORA-2026-FIN-03',
      theme: 'white',
      rotation: '-1.5deg',
    },
    {
      id: 'win-4',
      placement: 'FINALIST & SCHOLAR',
      title: 'Bank of America / SEO Africa',
      track: 'High-Performance Technology & Technical Fellowship Selection',
      date: '2025',
      location: 'Pan-African Selection',
      serialNumber: 'BOA-2025-SCHOLAR-04',
      theme: 'white',
      rotation: '1.5deg',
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

