'use client';

import React from 'react';
import { PORTFOLIO_DATA } from '../../data/portfolio';

export default function Work() {
  const projects = [
    {
      num: '001',
      category: 'WEB / FINTECH',
      status: '● HACKATHON PODIUM',
      title: 'Paylance',
      subtitle: 'Cross-border escrow for freelancers',
      desc: 'A freelance escrow platform on the Interledger Protocol. Milestones are verified by AI before funds are released, so freelancers get paid across borders without trusting a stranger.',
      url: 'paylance-gmc1.onrender.com',
      liveUrl: 'https://paylance-gmc1.onrender.com',
      kpis: [
        { val: '2ND', label: 'PLACE · ILP HACKATHON NIGERIA' },
        { val: '4', label: 'PERSON TEAM' },
        { val: '<1.2s', label: 'SETTLEMENT SPEED' },
      ],
      features: [
        'Milestone-based escrow',
        'AI-verified deliverables',
        'Interledger payments',
        'Cross-border payouts',
      ],
      tags: ['Interledger', 'Open Payments', 'AI verification', 'React', 'Node.js'],
    },
    {
      num: '002',
      category: 'WEB / PAYMENTS',
      status: '● PRESENTED LIVE',
      title: 'OyaSpray',
      subtitle: 'Money-spraying, made digital',
      desc: 'A real-time digital money-spraying app for Nigerian events, built on ILP Open Payments and the XRPL testnet with an NGN/USD corridor.',
      url: 'oyaspray.vercel.app',
      liveUrl: 'https://oyaspray.vercel.app',
      kpis: [
        { val: '200+', label: 'ATTENDEES · INTERLEDGER COMMUNITY CALL' },
        { val: '2', label: 'CURRENCIES · NGN / USD' },
        { val: '100%', label: 'LIVE REALTIME SPRAY' },
      ],
      features: [
        'Real-time spraying',
        'NGN / USD corridor',
        'Open Payments wallets',
        'XRPL testnet',
      ],
      tags: ['ILP', 'Open Payments', 'XRPL testnet', 'Socket.io', 'Node.js'],
    },
    {
      num: '003',
      category: 'WEB / CAMPUS',
      status: '● IN ITERATION',
      title: 'CampusSecure',
      subtitle: 'Lost and found, with blind verification',
      desc: 'A campus lost-and-found app where owners prove a claim without the finder revealing the item, with Gemini AI assisting the match.',
      url: 'campussecure.vercel.app',
      liveUrl: 'https://campussecure.vercel.app',
      kpis: [
        { val: '400+', label: 'CAMPUS REGISTERED CLAIMS' },
        { val: '99.9%', label: 'SYSTEM RELIABILITY' },
        { val: '< 2 hrs', label: 'MEDIAN DISCOVERY TIME' },
      ],
      features: [
        'Blind verification claims',
        'Gemini AI integration',
        'Campus-wide listings',
        'JWT Auth Security',
      ],
      tags: ['Gemini AI', 'React', 'Node.js', 'PostgreSQL', 'JWT'],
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
                {/* Visual Side: Browser Mockup + Overlapping Mobile Card */}
                <div className="relative w-full lg:flex-[1.15] min-w-0 h-[340px] sm:h-[420px]">
                  
                  {/* Browser Chrome (16:10) */}
                  <div className="h-[320px] sm:h-[400px] box-border bg-[#141416] border-2 border-[#3A3A3E] rounded-[14px] overflow-hidden flex flex-col group">
                    <div className="h-9 flex-none bg-[#1C1C1F] border-b-2 border-[#3A3A3E] flex items-center gap-2 px-3.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#E3242B]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#6B6B70]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#6B6B70]" />
                      <span className="m mx-auto px-10 py-1 bg-[#0A0A0B] rounded-[6px] text-[10px] text-neutral-400">
                        {proj.url}
                      </span>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#18181B] to-[#0A0A0B] relative overflow-hidden drafting-grid-dark">
                      <div className="d text-2xl sm:text-3xl text-neutral-400 group-hover:text-white transition-colors">
                        {proj.title}
                      </div>
                      <span className="m text-xs text-neutral-500 mt-1">
                        {proj.category}
                      </span>
                    </div>
                  </div>

                  {/* Overlapping Angled Mobile Card */}
                  <div
                    className={`absolute ${
                      isReversed ? '-left-4 sm:-left-6' : '-right-4 sm:-right-6'
                    } -bottom-4 w-[110px] sm:w-[128px] h-[220px] sm:h-[250px] box-border bg-[#1C1C1F] border-2 border-[#EFECE6] rounded-[24px] shadow-[6px_6px_0px_#E3242B] flex flex-col justify-between p-3 select-none`}
                  >
                    <div className="w-8 h-1 bg-[#3A3A3E] rounded-full mx-auto" />
                    <span className="m text-[9px] text-[#A3A3A3] text-center font-bold">
                      {proj.title}<br />
                      <span className="text-[8px] text-[#E3242B]">RESPONSIVE</span>
                    </span>
                    <div className="w-4 h-4 rounded-full border border-neutral-600 mx-auto" />
                  </div>

                </div>

                {/* Info Side */}
                <div className="w-full lg:flex-1 min-w-0 flex flex-col gap-4">
                  <div className="m flex items-center gap-2.5 text-[10px] tracking-[0.08em]">
                    <span>{proj.num}</span>
                    <span className="text-[#A3A3A3]">{proj.category}</span>
                    <span className="text-[#E3242B]">{proj.status}</span>
                  </div>

                  <h3 className="d text-4xl sm:text-5xl lg:text-[64px] leading-[0.95] font-normal text-[#EFECE6] m-0">
                    {proj.title}
                  </h3>

                  <div className="s text-xl sm:text-2xl text-[#D4D4D4]">
                    {proj.subtitle}
                  </div>

                  <p className="m text-sm leading-[1.65] text-[#D4D4D4] m-0">
                    {proj.desc}
                  </p>

                  {/* KPIs Grid */}
                  <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-[#3A3A3E]">
                    {proj.kpis.map((kpi, kIdx) => (
                      <div key={kIdx} className="flex flex-col gap-1.5">
                        <span className="d text-3xl sm:text-4xl lg:text-[52px] leading-none text-[#E3242B]">
                          {kpi.val}
                        </span>
                        <span className="m text-[10px] text-[#A3A3A3] tracking-[0.06em] leading-[1.4]">
                          {kpi.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Features List with Red Diamond Bullets */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-6 py-2">
                    {proj.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2.5 text-xs m">
                        <span className="w-2 h-2 flex-none bg-[#E3242B] rotate-45" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Pills */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="m px-3 py-1.5 border-[1.5px] border-[#6B6B70] rounded-full text-[11px] text-[#EFECE6]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Pill CTA */}
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="m self-start px-6 py-3.5 bg-[#E3242B] text-white border-2 border-[#EFECE6] rounded-full shadow-[4px_4px_0px_#EFECE6] text-xs font-bold tracking-[0.06em] mt-2 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
                  >
                    VIEW PROJECT ↗
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
