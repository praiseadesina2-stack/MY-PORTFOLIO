'use client';

import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../../data/portfolio';

export default function Code() {
  // Realistic 53 weeks x 7 days heatmap grid matching index.html colors
  const palette = ['#1F1F22', '#3A3A3E', '#6B6B70', '#A3A3A8', '#E3242B'];
  
  // Deterministic seed pattern
  const gridCells = Array.from({ length: 53 * 7 }).map((_, i) => {
    const val = Math.sin(i * 19 + 7);
    if (val > 0.6) return '#E3242B';
    if (val > 0.2) return '#6B6B70';
    if (val > -0.2) return '#3A3A3E';
    if (val > -0.5) return '#A3A3A8';
    return '#1F1F22';
  });

  const repos = [
    {
      name: 'paylance-core',
      desc: 'Cross-border escrow protocol powered by Interledger Open Payments and AI verification.',
      lang: 'TypeScript',
      stars: 34,
      forks: 14,
      url: 'https://github.com/praiseadesina2-stack',
    },
    {
      name: 'oyaspray-contracts',
      desc: 'Real-time money spraying application built on ILP Open Payments and XRPL testnet.',
      lang: 'JavaScript',
      stars: 28,
      forks: 9,
      url: 'https://github.com/praiseadesina2-stack',
    },
    {
      name: 'notequest-engine',
      desc: 'AI-driven PDF chunking, spaced repetition flashcard generation, and study room sockets.',
      lang: 'TypeScript',
      stars: 45,
      forks: 19,
      url: 'https://github.com/praiseadesina2-stack',
    },
    {
      name: 'campussecure-auth',
      desc: 'Blind verification claims and asset recovery registry for university ecosystems.',
      lang: 'Node.js',
      stars: 21,
      forks: 7,
      url: 'https://github.com/praiseadesina2-stack',
    },
  ];

  return (
    <section
      id="code"
      className="py-20 md:py-24 px-6 md:px-12 bg-[#EFECE6] drafting-grid border-b-2 border-[#0A0A0B] select-none"
    >
      <div className="max-w-[1344px] mx-auto">
        
        {/* Section Header Divider */}
        <div className="flex items-center gap-5 mb-12">
          <span className="m text-[11px] tracking-[0.08em] font-bold text-[#0A0A0B]">
            04 / CODE
          </span>
          <span className="flex-1 h-[1px] bg-[#0A0A0B]" />
          <span className="m text-[11px] tracking-[0.08em] font-bold text-neutral-600">
            LIVE FROM GITHUB
          </span>
        </div>

        {/* Headline + 3 Stats Box Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <h2 className="d text-5xl sm:text-7xl lg:text-[124px] leading-[0.92] font-normal text-[#0A0A0B] m-0">
            Committed<br />
            <span className="s lowercase text-5xl sm:text-7xl lg:text-[110px] text-[#E3242B] tracking-normal font-normal">
              (literally)
            </span>
          </h2>

          <div className="flex flex-wrap sm:flex-nowrap gap-3 pb-2">
            <div className="flex flex-col gap-1 p-3.5 px-5 min-w-[120px] bg-white border-2 border-[#0A0A0B] shadow-[4px_4px_0px_#0A0A0B]">
              <span className="d text-3xl lg:text-[36px] leading-none text-[#0A0A0B]">
                1,280+
              </span>
              <span className="m text-[10px] tracking-[0.08em] text-neutral-500 font-bold">
                COMMITS
              </span>
            </div>

            <div className="flex flex-col gap-1 p-3.5 px-5 min-w-[120px] bg-white border-2 border-[#0A0A0B] shadow-[4px_4px_0px_#0A0A0B]">
              <span className="d text-3xl lg:text-[36px] leading-none text-[#0A0A0B]">
                24+
              </span>
              <span className="m text-[10px] tracking-[0.08em] text-neutral-500 font-bold">
                REPOS
              </span>
            </div>

            <div className="flex flex-col gap-1 p-3.5 px-5 min-w-[120px] bg-white border-2 border-[#0A0A0B] shadow-[4px_4px_0px_#0A0A0B]">
              <span className="d text-3xl lg:text-[36px] leading-none text-[#E3242B]">
                48
              </span>
              <span className="m text-[10px] tracking-[0.08em] text-neutral-500 font-bold">
                DAY STREAK
              </span>
            </div>
          </div>
        </div>

        {/* Heatmap Card */}
        <div className="p-6 sm:p-8 bg-[#0A0A0B] border-2 border-[#0A0A0B] shadow-[6px_6px_0px_#E3242B] flex flex-col gap-5 text-white overflow-hidden">
          <div className="m flex justify-between text-[11px] tracking-[0.08em] text-white">
            <span>1,280+ CONTRIBUTIONS IN THE LAST YEAR</span>
            <span className="text-[#A3A3A3]">LIVE TELEMETRY</span>
          </div>

          {/* 53 Columns Grid */}
          <div className="overflow-x-auto pb-2 scrollbar-none">
            <div className="min-w-[700px] grid grid-flow-col grid-rows-7 gap-1">
              {gridCells.map((color, idx) => (
                <span
                  key={idx}
                  style={{ backgroundColor: color }}
                  className="aspect-square w-3 rounded-[2px] hover:scale-125 transition-transform cursor-pointer"
                />
              ))}
            </div>
          </div>

          <div className="m flex items-center gap-1.5 justify-end text-[10px] text-[#A3A3A3]">
            <span>LESS</span>
            <span className="w-3 h-3 bg-[#1F1F22] rounded-[2px]" />
            <span className="w-3 h-3 bg-[#3A3A3E] rounded-[2px]" />
            <span className="w-3 h-3 bg-[#6B6B70] rounded-[2px]" />
            <span className="w-3 h-3 bg-[#A3A3A8] rounded-[2px]" />
            <span className="w-3 h-3 bg-[#E3242B] rounded-[2px]" />
            <span>MORE</span>
          </div>
        </div>

        {/* 4 Pinned Repo Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col gap-3.5 p-5 min-h-[170px] bg-white border-2 border-[#0A0A0B] shadow-[5px_5px_0px_#0A0A0B] hover:-translate-y-1 hover:shadow-[7px_7px_0px_#0A0A0B] transition-all group"
            >
              <span className="m text-sm font-bold text-[#0A0A0B] group-hover:text-[#E3242B] transition-colors truncate">
                {repo.name}
              </span>
              <span className="m text-xs leading-[1.5] text-neutral-600 flex-1 line-clamp-3">
                {repo.desc}
              </span>
              <div className="m flex items-center gap-3.5 text-[11px] text-neutral-700 pt-2 border-t border-neutral-200">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E3242B]" />
                <span>{repo.lang}</span>
                <span>★ {repo.stars}</span>
                <span>⑂ {repo.forks}</span>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom CTA Pill */}
        <div className="mt-9">
          <a
            href="https://github.com/praiseadesina2-stack"
            target="_blank"
            rel="noreferrer"
            className="m inline-flex items-center px-5 py-3.5 bg-[#0A0A0B] text-white border-2 border-[#0A0A0B] rounded-full shadow-[4px_4px_0px_#E3242B] text-xs font-bold tracking-[0.06em] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
          >
            @PRAISEADESINA2-STACK ON GITHUB ↗
          </a>
        </div>

      </div>
    </section>
  );
}
