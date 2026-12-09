'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Lock, Mic, ShieldCheck, Award } from 'lucide-react';

interface FlagshipProject {
  id: string;
  num: string;
  category: string;
  status: string;
  title: string;
  subtitle: string;
  desc: string;
  url: string;
  liveUrl: string;
  ctaLabel: string;
  deskImg?: string;
  mobImg?: string;
  customPreview?: 'voice-accessibility';
  kpis: { val: string; label: string }[];
  features: string[];
  tags: string[];
}

interface CatalogProject {
  id: string;
  category: 'fintech' | 'edtech' | 'fullstack' | 'web';
  title: string;
  url: string;
  liveUrl: string;
  desc: string;
  tags: string[];
  img: string;
}

const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'paylance-accessibility',
    num: '001',
    category: 'PAYMENT / ACCESSIBILITY',
    status: "● WINNER · PEOPLE'S CHOICE · 700,000 GRANT",
    title: 'Paylance (Voice)',
    subtitle: 'Voice payments for visually impaired people',
    desc: "A voice-driven payments application for visually impaired people built on the Interledger Protocol. Winner of the Open Payments Hackathon 2026, awarded a 700,000 grant, and winner of the People's Choice Award.",
    url: 'github.com/praiseadesina2-stack/paylance',
    liveUrl: 'https://github.com/praiseadesina2-stack/paylance',
    ctaLabel: 'VIEW PROJECT ON GITHUB',
    customPreview: 'voice-accessibility',
    kpis: [
      { val: 'WINNER', label: 'OPEN PAYMENTS HACKATHON 2026' },
      { val: '700,000', label: 'GRANT AWARDED' },
      { val: 'CHOICE', label: "PEOPLE'S CHOICE AWARD" },
    ],
    features: [
      'Voice-controlled financial transactions',
      'Built for visually impaired users',
      'Interledger Open Payments rails',
      "700,000 grant & People's Choice Award",
    ],
    tags: ['Interledger', 'Open Payments', 'Voice UI', 'Accessibility'],
  },
  {
    id: 'paylance-freelancers',
    num: '002',
    category: 'WEB / FINTECH',
    status: '● 2ND PLACE — INTERLEDGER HACKATHON',
    title: 'Paylance',
    subtitle: 'Cross-border escrow payment platform for global freelancers',
    desc: 'Led a 4-person engineering team architecting a cross-border escrow payment platform utilizing Interledger Open Payments SDK with AI-driven milestone verification.',
    url: 'paylance-gmc1.onrender.com',
    liveUrl: 'https://paylance-gmc1.onrender.com/',
    ctaLabel: 'EXPERIENCE PAYLANCE DEMO',
    deskImg: '/projects/paylance-desk.png',
    mobImg: '/projects/paylance-mob.png',
    kpis: [
      { val: '2ND', label: 'PLACE · INTERLEDGER HACKATHON' },
      { val: '4', label: 'PERSON ENGINEERING TEAM' },
      { val: 'ILP', label: 'OPEN PAYMENTS SDK' },
    ],
    features: [
      'Cross-border escrow payment rails',
      'AI-driven milestone verification',
      'Interledger Open Payments SDK',
      'Built for global freelancers',
    ],
    tags: ['React', 'PostgreSQL', 'Node.js', 'ILP SDK'],
  },
  {
    id: 'afrizend',
    num: '003',
    category: 'WEB / FINTECH',
    status: '● 3RD RUNNER-UP — KORA HACKATHON 2.0',
    title: 'Afrizend',
    subtitle: 'African freelance marketplace powered by Kora API',
    desc: 'Pan-African freelance marketplace powered by the Kora payment gateway API, providing African talent with virtual wallets, automated escrow, and live dynamic currency settlement.',
    url: 'afrizend.vercel.app',
    liveUrl: 'https://afrizend.vercel.app/',
    ctaLabel: 'EXPERIENCE AFRIZEND DEMO',
    deskImg: '/projects/afrizend-desk.png',
    mobImg: '/projects/afrizend-desk.png',
    kpis: [
      { val: '3RD', label: 'RUNNER-UP · KORA HACKATHON 2.0' },
      { val: 'KORA', label: 'PAYMENT GATEWAY API' },
      { val: 'FX', label: 'LIVE DYNAMIC SETTLEMENT' },
    ],
    features: [
      'Virtual multi-currency wallets',
      'Automated escrow settlements',
      'Live dynamic currency conversion',
      'Pan-African freelance marketplace',
    ],
    tags: ['React', 'Node.js', 'Kora API', 'PostgreSQL'],
  },
  {
    id: 'mynotequest',
    num: '004',
    category: 'WEB / EDTECH',
    status: '● 1,000+ ACTIVE BETA USERS',
    title: 'MyNoteQuest',
    subtitle: 'AI-driven EdTech platform for students',
    desc: 'AI-driven EdTech platform that converts dense study PDFs into cinematic anime explainers, adaptive recall flashcards, and competitive peer study challenges.',
    url: 'mynotequest.com',
    liveUrl: 'https://mynotequest.com/',
    ctaLabel: 'VISIT MYNOTEQUEST',
    deskImg: '/projects/mynotequest-desk.png',
    mobImg: '/projects/mynotequest-mob.png',
    kpis: [
      { val: '1,000+', label: 'ACTIVE BETA USERS' },
      { val: 'GEMINI 3', label: 'ANIME EXPLAINERS' },
      { val: 'EDTECH', label: 'PEER STUDY BATTLES' },
    ],
    features: [
      'Dense PDFs to anime explainers',
      'Adaptive recall flashcards',
      'Competitive peer study challenges',
      '1,000+ active beta student users',
    ],
    tags: ['React', 'Firebase', 'Gemini 3', 'EdTech'],
  },
];

const CATALOG_PROJECTS: CatalogProject[] = [
  {
    id: 'cat-afrizend',
    category: 'fintech',
    title: 'Afrizend',
    url: 'afrizend.vercel.app',
    liveUrl: 'https://afrizend.vercel.app/',
    desc: 'Pan-African freelance marketplace on the Kora API with virtual multi-currency wallets and dynamic FX conversion. Awarded 3rd runner-up at Kora Hackathon 2.0.',
    tags: ['React', 'Node.js', 'Kora API', 'PostgreSQL'],
    img: '/projects/afrizend-desk.png',
  },
  {
    id: 'cat-paylance',
    category: 'fintech',
    title: 'Paylance',
    url: 'paylance-gmc1.onrender.com',
    liveUrl: 'https://paylance-gmc1.onrender.com/',
    desc: 'Cross-border escrow payment platform for global freelancers using the Interledger Protocol (ILP) and AI milestone verification. 2nd place winner, Interledger Hackathon.',
    tags: ['React', 'PostgreSQL', 'Node.js', 'ILP SDK'],
    img: '/projects/paylance-desk.png',
  },
  {
    id: 'cat-mynotequest',
    category: 'edtech',
    title: 'MyNoteQuest',
    url: 'mynotequest.com',
    liveUrl: 'https://mynotequest.com/',
    desc: 'Transforms academic lecture PDFs into interactive anime explainers and competitive AI-powered study battles. Over 1,000 active beta student users.',
    tags: ['React', 'Firebase', 'Gemini 3', 'EdTech'],
    img: '/projects/mynotequest-desk.png',
  },
  {
    id: 'cat-oyaspray',
    category: 'fintech',
    title: 'OyaSpray',
    url: 'oyaspray.vercel.app',
    liveUrl: 'https://oyaspray.vercel.app/',
    desc: 'Digital money-spraying application bringing Nigerian celebratory culture to real-time micropayments via Interledger Open Payments technology.',
    tags: ['Node.js', 'JavaScript', 'ILP SDK', 'Socket.io'],
    img: '/projects/oyaspray-desk.png',
  },
  {
    id: 'cat-webphinix',
    category: 'fullstack',
    title: 'Webphinix',
    url: 'webphinix.vercel.app',
    liveUrl: 'https://webphinix.vercel.app/',
    desc: 'High-conversion business website builder platform engineered for small businesses, startups, and freelancers demanding digital velocity.',
    tags: ['React', 'Node.js', 'JavaScript'],
    img: '/projects/webphinix-desk.png',
  },
  {
    id: 'cat-campussecure',
    category: 'fullstack',
    title: 'Lost & Found System',
    url: 'campussecure.vercel.app',
    liveUrl: 'https://campussecure.vercel.app/',
    desc: 'Campus security web platform allowing students to register found items and search for lost belongings with token-based JWT authentication.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    img: '/projects/campussecure-desk.png',
  },
  {
    id: 'cat-flip',
    category: 'web',
    title: 'Flip Card Memory Game',
    url: 'praise-flip.vercel.app',
    liveUrl: 'https://praise-flip.vercel.app/',
    desc: 'Interactive memory and cognition browser game featuring custom card decks, dynamic scoring algorithms, and zero-latency sound effects.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    img: '/flipgame.png',
  },
  {
    id: 'cat-blog',
    category: 'web',
    title: 'Blog Platform',
    url: 'praise-blog-website.vercel.app',
    liveUrl: 'https://praise-blog-website.vercel.app/',
    desc: 'Editorial blogging platform for engineering writeups, software architectures, and technical deep-dives with MDX formatting.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    img: '/projects/blog-desk.png',
  },
  {
    id: 'cat-couchd',
    category: 'fullstack',
    title: 'COUCHD CINEMA',
    url: 'couch-hd.vercel.app',
    liveUrl: 'https://couch-hd.vercel.app/',
    desc: 'Cinema discovery platform fetching verified trailers and metadata from the TMDB API before dedicating time to watch films and series.',
    tags: ['React', 'TMDB API', 'JavaScript'],
    img: '/projects/couchd-desk.png',
  },
  {
    id: 'cat-portfolio',
    category: 'web',
    title: 'Portfolio Website',
    url: 'praiseadesina.vercel.app',
    liveUrl: 'https://praiseadesina.vercel.app/',
    desc: 'Apple design system implementation built with React and Vite, showcasing responsive full-bleed tiles and AI conversational assistance.',
    tags: ['React', 'Vite', 'Apple Design System'],
    img: '/projects/portfolio-desk.png',
  },
];

const CATEGORIES = ['all', 'fintech', 'edtech', 'fullstack', 'web'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

export default function Work() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');

  const filteredCatalog =
    activeCategory === 'all'
      ? CATALOG_PROJECTS
      : CATALOG_PROJECTS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="work"
      className="bg-[#0A0A0B] text-[#EFECE6] px-6 md:px-12 py-16 md:py-28 select-none"
    >
      <div className="max-w-[1344px] mx-auto">
        {/* Section Header */}
        <div className="flex items-center gap-5 mb-14">
          <span className="m text-[11px] tracking-[0.08em] font-bold text-[#EFECE6]">
            02 / WORK
          </span>
          <span className="flex-1 h-[1px] bg-[#3A3A3E]" />
          <span className="m text-[11px] tracking-[0.08em] text-neutral-400 font-bold">
            FEATURED · (04) / CATALOG · (10)
          </span>
        </div>

        <h2 className="d text-5xl sm:text-7xl lg:text-[124px] leading-[0.95] font-normal text-[#EFECE6] m-0 mb-16 lg:mb-28">
          Things I<br />
          built{' '}
          <span className="s lowercase text-3xl sm:text-5xl lg:text-[90px] text-[#8A8A8A] font-normal tracking-normal">
            &amp;
          </span>{' '}
          <span className="text-[#E3242B]">shipped</span>
        </h2>

        {/* Flagship Project Showcases */}
        <div className="space-y-28 lg:space-y-36">
          {FLAGSHIP_PROJECTS.map((proj, idx) => {
            const isReversed = idx % 2 !== 0;

            return (
              <div
                key={proj.id}
                className={`flex flex-col ${
                  isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
                } gap-12 lg:gap-16 items-center`}
              >
                {/* Visual Side: Browser Window with macOS Traffic Lights + Overlapping Mobile Phone */}
                <div className="relative w-full lg:flex-[1.15] min-w-0 h-[360px] sm:h-[440px]">
                  {/* Browser Window Frame */}
                  <div className="h-[340px] sm:h-[410px] box-border bg-[#141416] border-2 border-[#3A3A3E] rounded-[14px] overflow-hidden flex flex-col group shadow-[6px_6px_0px_#0A0A0B]">
                    {/* Real Mac Tab Design: Red, Orange, Green Buttons (Non-working, pure design) */}
                    <div className="h-10 flex-none bg-[#1C1C1F] border-b border-[#3A3A3E] flex items-center justify-between px-3.5">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E] inline-block shadow-sm"
                          title="Close (Mac design)"
                        />
                        <span
                          className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123] inline-block shadow-sm"
                          title="Minimize (Mac design)"
                        />
                        <span
                          className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29] inline-block shadow-sm"
                          title="Maximize (Mac design)"
                        />
                      </div>

                      <div className="flex items-center gap-1.5 px-3 py-1 bg-[#0A0A0B] border border-[#3A3A3E] rounded-md text-[10px] text-neutral-400 font-mono max-w-[260px] truncate">
                        <Lock size={10} className="text-[#27C93F] flex-shrink-0" />
                        <span className="truncate">https://{proj.url}</span>
                      </div>

                      <div className="w-12" />
                    </div>

                    {/* Product Website Image or Custom Accessible Voice Preview */}
                    <div className="flex-1 relative overflow-hidden bg-[#0A0A0B]">
                      {proj.customPreview === 'voice-accessibility' ? (
                        <div className="w-full h-full drafting-grid-dark p-6 sm:p-8 flex flex-col justify-between">
                          <div className="flex items-center justify-between">
                            <span className="m inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#E3242B] text-white text-[9px] font-bold tracking-wider rounded">
                              <Award size={11} />
                              OPEN PAYMENTS HACKATHON 2026 WINNER
                            </span>
                            <span className="m text-[10px] text-neutral-400 font-bold">
                              700,000 GRANT · PEOPLE&apos;S CHOICE
                            </span>
                          </div>

                          <div className="flex flex-col items-center justify-center gap-4 my-auto">
                            <div className="w-16 h-16 rounded-full bg-[#E3242B]/20 border-2 border-[#E3242B] flex items-center justify-center shadow-[0_0_25px_rgba(227,36,43,0.35)]">
                              <Mic size={28} className="text-[#E3242B]" />
                            </div>
                            <div className="flex items-end gap-1.5 h-8">
                              {[14, 28, 20, 32, 18, 30, 12, 26, 22, 16, 28, 14].map((h, i) => (
                                <span
                                  key={i}
                                  style={{ height: `${h}px` }}
                                  className="w-1.5 rounded-full bg-[#EFECE6]"
                                />
                              ))}
                            </div>
                            <div className="text-center">
                              <div className="d text-xl sm:text-2xl text-white">
                                PAYLANCE VOICE ACCESSIBILITY
                              </div>
                              <div className="m text-[11px] text-neutral-400 mt-1">
                                &ldquo;Send payment via Interledger Open Payments&rdquo;
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-3 border-t border-[#2A2A2E] m text-[10px] text-neutral-400">
                            <span className="inline-flex items-center gap-1.5 text-white font-bold">
                              <ShieldCheck size={12} className="text-[#27C93F]" />
                              INTERLEDGER PROTOCOL VERIFIED
                            </span>
                            <span>SCREEN-READER FIRST</span>
                          </div>
                        </div>
                      ) : (
                        <Image
                          src={proj.deskImg || '/projects/paylance-desk.png'}
                          alt={`${proj.title} website screenshot`}
                          fill
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      )}
                    </div>
                  </div>

                  {/* Overlapping Angled Mobile Phone Card */}
                  <div
                    className={`absolute ${
                      isReversed ? '-left-4 sm:-left-8' : '-right-4 sm:-right-8'
                    } -bottom-3 w-[120px] sm:w-[145px] h-[240px] sm:h-[280px] box-border bg-[#0A0A0B] border-2 border-white rounded-[26px] shadow-[6px_6px_0px_#E3242B] overflow-hidden flex flex-col p-1.5 z-20 select-none group-hover:scale-105 transition-transform`}
                  >
                    <div className="w-10 h-2 bg-[#1C1C1F] rounded-full mx-auto my-1 flex-shrink-0" />

                    <div className="flex-1 relative rounded-[18px] overflow-hidden bg-[#141416]">
                      {proj.customPreview === 'voice-accessibility' ? (
                        <div className="w-full h-full p-3 flex flex-col items-center justify-between bg-[#141416] text-center">
                          <span className="m text-[8px] text-[#E3242B] font-bold tracking-widest mt-1">
                            VOICE PAY
                          </span>
                          <div className="w-12 h-12 rounded-full bg-[#E3242B] flex items-center justify-center text-white shadow-md">
                            <Mic size={20} />
                          </div>
                          <div className="space-y-1 mb-1">
                            <div className="d text-[10px] text-white leading-tight">
                              TAP &amp; SPEAK
                            </div>
                            <div className="m text-[7px] text-neutral-400">
                              ILP OPEN PAYMENTS
                            </div>
                          </div>
                        </div>
                      ) : (
                        <Image
                          src={proj.mobImg || proj.deskImg || '/projects/paylance-mob.png'}
                          alt={`${proj.title} mobile screenshot`}
                          fill
                          className="object-cover object-top"
                        />
                      )}
                    </div>

                    <div className="w-8 h-1 bg-white/40 rounded-full mx-auto my-1 flex-shrink-0" />
                  </div>
                </div>

                {/* Info Side */}
                <div className="w-full lg:flex-1 min-w-0 flex flex-col gap-4">
                  <div className="m flex flex-wrap items-center gap-2.5 text-[10px] tracking-[0.08em]">
                    <span>{proj.num}</span>
                    <span className="text-[#A3A3A3]">{proj.category}</span>
                    <span className="text-[#E3242B] font-bold">{proj.status}</span>
                  </div>

                  <h3 className="d text-4xl sm:text-5xl lg:text-[64px] leading-[0.95] font-normal text-[#EFECE6] m-0">
                    {proj.title}
                  </h3>

                  <div className="s text-xl sm:text-2xl text-[#D4D4D4]">
                    {proj.subtitle}
                  </div>

                  <p className="m text-sm leading-[1.6] text-neutral-400 m-0">
                    {proj.desc}
                  </p>

                  {/* 3 Metric Callouts */}
                  <div className="grid grid-cols-3 gap-3 my-2 pt-2 border-t border-[#3A3A3E]">
                    {proj.kpis.map((kpi, kIdx) => (
                      <div key={kIdx} className="flex flex-col">
                        <span className="d text-xl sm:text-3xl lg:text-[36px] leading-none text-[#E3242B]">
                          {kpi.val}
                        </span>
                        <span className="m text-[8px] sm:text-[9px] tracking-[0.06em] text-neutral-400 font-bold mt-1">
                          {kpi.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* 2-Column Feature List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 my-1">
                    {proj.features.map((feat, fIdx) => (
                      <div key={fIdx} className="m flex items-center gap-2 text-xs text-neutral-300">
                        <span className="text-[#E3242B] font-bold">✦</span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 my-1">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="m px-2.5 py-1 bg-[#1C1C1F] border border-[#3A3A3E] rounded-[6px] text-[10px] text-neutral-300 font-bold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Direct Project Link CTA */}
                  <div className="pt-2">
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="m inline-flex items-center gap-2 px-5 py-2.5 bg-[#E3242B] text-white border-2 border-white rounded-md font-bold text-xs tracking-wider shadow-[4px_4px_0px_#FFFFFF] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                    >
                      <span>{proj.ctaLabel}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Software Portfolio — Full 10-Project Catalog */}
        <div className="mt-28 lg:mt-36 pt-16 border-t-2 border-[#2A2A2E]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="m text-[11px] tracking-[0.12em] font-bold text-[#E3242B] uppercase mb-3">
                SOFTWARE PORTFOLIO · COMPLETE ARCHIVE
              </div>
              <h3 className="d text-4xl sm:text-6xl lg:text-[72px] leading-[0.95] text-[#EFECE6] m-0">
                Projects{' '}
                <span className="s lowercase text-[#E3242B] font-normal tracking-normal">
                  Catalog.
                </span>
              </h3>
              <p className="m text-xs sm:text-sm text-neutral-400 mt-3 max-w-2xl leading-relaxed">
                A collection of 10 production web applications, open protocols, and developer systems.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const count =
                  cat === 'all'
                    ? CATALOG_PROJECTS.length
                    : CATALOG_PROJECTS.filter((p) => p.category === cat).length;
                const isActive = activeCategory === cat;

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`m px-3.5 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.08em] border-2 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#E3242B] text-white border-white shadow-[3px_3px_0px_#FFFFFF]'
                        : 'bg-[#141416] text-neutral-300 border-[#3A3A3E] hover:border-white hover:text-white'
                    }`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Responsive Catalog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCatalog.map((item) => (
              <div
                key={item.id}
                className="bg-[#141416] border-2 border-[#3A3A3E] rounded-[14px] overflow-hidden flex flex-col justify-between group hover:border-white hover:-translate-y-1 hover:shadow-[5px_5px_0px_#E3242B] transition-all duration-200"
              >
                <div>
                  {/* Mini Mac Chrome Header */}
                  <div className="h-8 bg-[#1C1C1F] border-b border-[#3A3A3E] flex items-center justify-between px-3">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                    </div>
                    <span className="m text-[9px] text-neutral-400 truncate max-w-[170px]">
                      {item.url}
                    </span>
                    <span className="m text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#E3242B]/20 text-[#E3242B]">
                      {item.category}
                    </span>
                  </div>

                  {/* Preview Image */}
                  <div className="relative h-44 bg-[#0A0A0B] overflow-hidden border-b border-[#2A2A2E]">
                    <Image
                      src={item.img}
                      alt={`${item.title} preview`}
                      fill
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col gap-2.5">
                    <h4 className="d text-2xl text-[#EFECE6] leading-tight m-0 group-hover:text-[#E3242B] transition-colors">
                      {item.title}
                    </h4>

                    <p className="m text-xs text-neutral-400 leading-[1.6] m-0">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* Footer Tags + Live Link */}
                <div className="px-5 pb-5 pt-2 flex flex-col gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="m px-2 py-0.5 bg-[#0A0A0B] border border-[#3A3A3E] rounded text-[9px] text-neutral-300 font-bold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="m inline-flex items-center justify-between px-3.5 py-2 bg-[#0A0A0B] border border-[#3A3A3E] rounded-md text-[10px] font-bold tracking-wider text-[#EFECE6] hover:bg-[#E3242B] hover:border-white hover:text-white transition-all"
                  >
                    <span>VISIT LIVE DEPLOYMENT</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
