'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight, Lock } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';

export default function Work() {
  const projects = [
    {
      num: '001',
      category: 'WEB / FINTECH',
      status: '● 1ST & 2ND PODIUM',
      title: 'Paylance',
      subtitle: 'Cross-border escrow for freelancers & accessibility',
      desc: 'An AI-verified cross-border freelance escrow platform built on Interledger Open Payments. Features multi-currency settlement and accessibility protocols so freelancers get paid across borders without trusting a stranger.',
      url: 'paylance-gmc1.onrender.com',
      liveUrl: 'https://paylance-gmc1.onrender.com',
      deskImg: '/projects/paylance-desk.png',
      mobImg: '/projects/paylance-mob.png',
      kpis: [
        { val: '1ST', label: 'INTERLEDGER OPC WINNER' },
        { val: '2ND', label: 'CU-NEXTGEN HACKATHON' },
        { val: '<1.2s', label: 'SETTLEMENT SPEED' },
      ],
      features: [
        'Milestone-based escrow release',
        'AI-verified deliverables',
        'Open Payments wallet settlement',
        'Accessibility audio interface',
      ],
      tags: ['Interledger', 'Open Payments', 'AI verification', 'React', 'TypeScript', 'Node.js'],
    },
    {
      num: '002',
      category: 'WEB / PAYMENTS',
      status: '● KORA FINALIST',
      title: 'Afrizend',
      subtitle: 'Pan-African freelance wallet & FX settlement',
      desc: 'A multi-currency gig marketplace and escrow platform built on the Kora payment rails, allowing African freelancers to receive cross-border payouts with automated FX conversion and virtual wallets.',
      url: 'afrizend.vercel.app',
      liveUrl: 'https://afrizend.vercel.app',
      deskImg: '/projects/afrizend-desk.png',
      mobImg: '/projects/afrizend-mob.png',
      kpis: [
        { val: 'FINALIST', label: 'KORA HACKATHON' },
        { val: '4+', label: 'CURRENCY CORRIDORS' },
        { val: '100%', label: 'AUTOMATED ESCROW' },
      ],
      features: [
        'Multi-currency virtual wallets',
        'Dynamic FX rate conversion',
        'Automated escrow release',
        'Kora Payment API integration',
      ],
      tags: ['React', 'Node.js', 'Kora API', 'PostgreSQL', 'Tailwind CSS'],
    },
    {
      num: '003',
      category: 'WEB / CAMPUS',
      status: '● PRODUCTION LIVE',
      title: 'CampusSecure',
      subtitle: 'Lost and found, with blind verification',
      desc: 'A campus asset recovery and safety registry where owners prove claims through cryptographic blind verification without the finder exposing item photos prematurely.',
      url: 'campussecure.vercel.app',
      liveUrl: 'https://campussecure.vercel.app',
      deskImg: '/projects/campussecure-desk.png',
      mobImg: '/projects/campussecure-mob.png',
      kpis: [
        { val: '400+', label: 'CAMPUS REGISTERED CLAIMS' },
        { val: '99.9%', label: 'SYSTEM RELIABILITY' },
        { val: '< 2 hrs', label: 'MEDIAN DISCOVERY TIME' },
      ],
      features: [
        'Blind verification claim proofs',
        'Role-based officer dashboard',
        'Real-time automated alerts',
        'Cryptographic JWT security',
      ],
      tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'JWT Security'],
    },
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