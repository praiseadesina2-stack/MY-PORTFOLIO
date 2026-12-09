'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight, Lock } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';

export default function Work() {
 const projects = [
  {
    num: '001',
    category: 'PAYMENT / ACCESSIBILITY',
    status: '● WINNER',
    title: 'Paylance',
    subtitle: 'Voice payments for visually impaired people',
    desc: 'A voice-driven payments app for visually impaired people, built on the Interledger Protocol. Winner of the Open Payments Conference Hackathon 2026.',
    url: '', // TODO: add live URL
    liveUrl: '', // TODO: add live URL
    deskImg: '/projects/payglance-desk.png',
    mobImg: '/projects/payglance-mob.png',
    kpis: [
      { val: 'WINNER', label: 'OPEN PAYMENTS CONF. HACKATHON' },
      { val: '2026', label: 'YEAR' },
      { val: 'ILP', label: 'PAYMENT RAILS' },
    ],
    features: [
      'Voice-controlled payments',
      'Built for visually impaired users',
      'Interledger Protocol rails',
    ],
    tags: ['Interledger', 'Open Payments', 'Voice', 'Accessibility'],
  },
  {
    num: '002',
    category: 'WEB / EDTECH',
    status: '● BETA',
    title: 'NoteQuest',
    subtitle: 'Student learning app',
    desc: 'A student learning app currently in beta, with 1,000 student users. I work on it as a product developer.',
    url: 'notequest.com',
    liveUrl: 'https://notequest.com',
    deskImg: '/projects/notequest-desk.png',
    mobImg: '/projects/notequest-mob.png',
    kpis: [
      { val: '1,000', label: 'STUDENT USERS' },
      { val: 'BETA', label: 'CURRENT PHASE' },
      { val: 'PRODUCT', label: 'DEVELOPER ROLE' },
    ],
    features: [
      'Built for students',
      'Live in beta',
    ],
    tags: ['EdTech', 'Beta', 'Product'],
  },
  {
    num: '002',
    category: 'WEB / FINTECH',
    status: '● 1ST RUNNER-UP',
    title: 'Paylance',
    subtitle: 'Cross-border payment plugin for freelance platforms',
    desc: 'A cross-border payment plugin that freelance platforms can drop in, with ILP payment rails and escrow release logic. 1st Runner-up at the CU-Interledger Hackathon 2026.',
    url: 'paylance-gmc1.onrender.com',
    liveUrl: 'https://paylance-gmc1.onrender.com',
    deskImg: '/projects/paylance-desk.png',
    mobImg: '/projects/paylance-mob.png',
    kpis: [
      { val: '1ST', label: 'RUNNER-UP, CU-INTERLEDGER' },
      { val: '2026', label: 'YEAR' },
      { val: 'ILP', label: 'PAYMENT RAILS' },
    ],
    features: [
      'Plugin for freelance platforms',
      'Escrow release logic',
      'Cross-border payments',
      'ILP payment rails',
    ],
    tags: ['Interledger', 'Open Payments', 'Escrow', 'Plugin'],
  },
  {
    num: '003',
    category: 'WEB / PAYMENTS',
    status: '● KORA FINALIST',
    title: 'Afrizend',
    subtitle: 'Pan-African freelance marketplace',
    desc: 'A Pan-African freelance marketplace that uses the Kora API for cross-border payments. Finalist at the Kora Hackathon.',
    url: 'afrizend.vercel.app',
    liveUrl: 'https://afrizend.vercel.app',
    deskImg: '/projects/afrizend-desk.png',
    mobImg: '/projects/afrizend-mob.png',
    kpis: [
      { val: 'FINALIST', label: 'KORA HACKATHON' },
      { val: 'KORA', label: 'PAYMENT API' },
      { val: 'PAN-AFRICAN', label: 'MARKETPLACE' },
    ],
    features: [
      'Freelance marketplace',
      'Cross-border payments',
      'Kora API integration',
    ],
    tags: ['Kora API', 'Marketplace', 'Cross-border'],
  },
  {
    num: '004',
    category: 'WEB / EVENTS',
    status: '● LIVE',
    title: 'OyaSpray',
    subtitle: 'Digital money-spraying for Nigerian events',
    desc: 'A real-time digital money-spraying app for Nigerian events, built on ILP / Open Payments with Socket.IO for live updates.',
    url: 'oyaspray.vercel.app',
    liveUrl: 'https://oyaspray.vercel.app', // alt: https://oyaspray-live.vercel.app
    deskImg: '/projects/oyaspray-desk.png',
    mobImg: '/projects/oyaspray-mob.png',
    kpis: [
      { val: 'LIVE', label: 'REAL-TIME SPRAYING' },
      { val: 'ILP', label: 'PAYMENT RAILS' },
      { val: 'NG', label: 'BUILT FOR NIGERIAN EVENTS' },
    ],
    features: [
      'Real-time digital spraying',
      'Socket.IO live updates',
      'ILP / Open Payments',
    ],
    tags: ['Interledger', 'Open Payments', 'Socket.IO'],
  },
  {
    num: '005',
    category: 'WEB / CAMPUS',
    status: '● PRODUCTION LIVE',
    title: 'CampusSecure',
    subtitle: 'AI-powered lost and found for campuses',
    desc: 'An AI-powered lost-and-found platform for campuses, with gamified points and blind claiming so owners can prove an item is theirs without exposing it.',
    url: 'campussecure.vercel.app',
    liveUrl: 'https://campussecure.vercel.app',
    deskImg: '/projects/campussecure-desk.png',
    mobImg: '/projects/campussecure-mob.png',
    kpis: [
      { val: 'AI', label: 'POWERED MATCHING' },
      { val: 'BLIND', label: 'CLAIMING' },
      { val: 'POINTS', label: 'GAMIFIED REWARDS' },
    ],
    features: [
      'AI-powered lost-and-found',
      'Blind claiming',
      'Gamified points',
    ],
    tags: ['AI', 'Campus', 'Gamification'],
  },
  {
    num: '006',
    category: 'WEB / BBP STUDIO',
    status: '● LIVE',
    title: 'Webphinix',
    subtitle: 'Website builder for small businesses',
    desc: 'A high-conversion business website builder from BBP Studio, engineered for small businesses, startups and freelancers who need digital velocity.',
    url: 'webphinix.vercel.app',
    liveUrl: 'https://webphinix.vercel.app',
    deskImg: '/projects/webphinix-desk.png',
    mobImg: '/projects/webphinix-mob.png',
    kpis: [
      { val: 'BBP', label: 'STUDIO PRODUCT' },
      { val: 'SMB', label: 'SMALL BUSINESSES & STARTUPS' },
      { val: 'FAST', label: 'DIGITAL VELOCITY' },
    ],
    features: [
      'High-conversion site builder',
      'Built for small businesses',
      'Startup and freelancer ready',
    ],
    tags: ['Website Builder', 'BBP Studio', 'Conversion'],
  },
  {
    num: '007',
    category: 'BOT / FOOD',
    status: '● BUILDING',
    title: 'Dine',
    subtitle: 'Telegram bot for automated food ordering',
    desc: 'A Telegram bot that automates food ordering. It plans your meals a week ahead and places each order at the right time.',
    url: 'github.com/praiseadesina2-stack/Dine',
    liveUrl: 'https://github.com/praiseadesina2-stack/Dine',
    deskImg: '/projects/dine-desk.png',
    mobImg: '/projects/dine-mob.png',
    kpis: [
      { val: '7 DAYS', label: 'MEAL PLANNING AHEAD' },
      { val: 'AUTO', label: 'ORDER PLACEMENT' },
      { val: 'TELEGRAM', label: 'BOT' },
    ],
    features: [
      'Weekly meal planning',
      'Automatic order placement',
      'Runs inside Telegram',
    ],
    tags: ['Telegram Bot', 'Automation'],
  }
  
];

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
            SELECTED · (03)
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

        {/* Project Showcases */}
        <div className="space-y-28 lg:space-y-36">
          {projects.map((proj, idx) => {
            const isReversed = idx % 2 !== 0;

            return (
              <div
                key={proj.num}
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
                      
                      {/* Mac Traffic Lights */}
                      <div className="flex items-center gap-2">
                        {/* Cancel / Close (Red) */}
                        <span
                          className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E] inline-block shadow-sm"
                          title="Close (Mac design)"
                        />
                        {/* Minimization (Orange/Yellow) */}
                        <span
                          className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123] inline-block shadow-sm"
                          title="Minimize (Mac design)"
                        />
                        {/* Maximization (Green) */}
                        <span
                          className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29] inline-block shadow-sm"
                          title="Maximize (Mac design)"
                        />
                      </div>

                      {/* URL Pill */}
                      <div className="flex items-center gap-1.5 px-3 py-1 bg-[#0A0A0B] border border-[#3A3A3E] rounded-md text-[10px] text-neutral-400 font-mono max-w-[240px] truncate">
                        <Lock size={10} className="text-[#27C93F] flex-shrink-0" />
                        <span className="truncate">https://{proj.url}</span>
                      </div>

                      <div className="w-12" />
                    </div>

                    {/* Product Website Image in Space */}
                    <div className="flex-1 relative overflow-hidden bg-[#0A0A0B]">
                      <Image
                        src={proj.deskImg}
                        alt={`${proj.title} website screenshot`}
                        fill
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>

                  {/* Overlapping Angled Mobile Phone Card with Actual Mobile Screenshot */}
                  <div
                    className={`absolute ${
                      isReversed ? '-left-4 sm:-left-8' : '-right-4 sm:-right-8'
                    } -bottom-3 w-[120px] sm:w-[145px] h-[240px] sm:h-[280px] box-border bg-[#0A0A0B] border-2 border-white rounded-[26px] shadow-[6px_6px_0px_#E3242B] overflow-hidden flex flex-col p-1.5 z-20 select-none group-hover:scale-105 transition-transform`}
                  >
                    {/* Dynamic Island / Top Speaker */}
                    <div className="w-10 h-2 bg-[#1C1C1F] rounded-full mx-auto my-1 flex-shrink-0" />
                    
                    {/* Mobile Screenshot */}
                    <div className="flex-1 relative rounded-[18px] overflow-hidden bg-[#141416]">
                      <Image
                        src={proj.mobImg}
                        alt={`${proj.title} mobile screenshot`}
                        fill
                        className="object-cover object-top"
                      />
                    </div>

                    {/* Bottom Home Indicator Bar */}
                    <div className="w-8 h-1 bg-white/40 rounded-full mx-auto my-1 flex-shrink-0" />
                  </div>

                </div>

                {/* Info Side */}
                <div className="w-full lg:flex-1 min-w-0 flex flex-col gap-4">
                  <div className="m flex items-center gap-2.5 text-[10px] tracking-[0.08em]">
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
                        <span className="d text-2xl sm:text-4xl lg:text-[44px] leading-none text-[#E3242B]">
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
                      <span>VISIT LIVE DEPLOYMENT</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}