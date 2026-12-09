'use client';

import React, { useState, useEffect } from 'react';

export default function Code() {
  const [hoveredNote, setHoveredNote] = useState<number | null>(null);
  const [stats, setStats] = useState({
    repos: 36,
    streak: '48 Days',
    commits: '1,280+',
  });

  // 6 Taped Sticky Notes replacing repeated repo cards (matching media_1795531824000_5bee781b.jpg)
  const stickyNotes = [
    {
      category: 'AI',
      text: 'Building with language models for dev tooling and health-tech.',
      bg: '#FFFFFF',
      color: '#0A0A0B',
      catColor: '#6B6B70',
      shadow: '#0A0A0B',
      rot: '-2deg',
    },
    {
      category: 'BACKEND',
      text: 'Edge-first architecture with Cloudflare Workers, D1, and R2.',
      bg: '#E3242B',
      color: '#FFFFFF',
      catColor: 'rgba(255,255,255,0.7)',
      shadow: '#0A0A0B',
      rot: '1.5deg',
    },
    {
      category: 'HARDWARE',
      text: 'Low-power GPS tracking with ESP32 and LoRa.',
      bg: '#0A0A0B',
      color: '#FFFFFF',
      catColor: 'rgba(255,255,255,0.6)',
      shadow: '#E3242B',
      rot: '-1deg',
    },
    {
      category: 'PRODUCT',
      text: 'SaaS workflows that feel simple but handle complex operations.',
      bg: '#FFFFFF',
      color: '#0A0A0B',
      catColor: '#6B6B70',
      shadow: '#0A0A0B',
      rot: '2deg',
    },
    {
      category: 'TYPE',
      text: 'Variable fonts and fluid type systems for product UI.',
      bg: '#E3242B',
      color: '#FFFFFF',
      catColor: 'rgba(255,255,255,0.7)',
      shadow: '#0A0A0B',
      rot: '-1.5deg',
    },
    {
      category: 'INTERFACES',
      text: 'Art-directed web: editorial design meets engineering.',
      bg: '#0A0A0B',
      color: '#FFFFFF',
      catColor: 'rgba(255,255,255,0.6)',
      shadow: '#E3242B',
      rot: '1deg',
    },
  ];

  // Fetch live repo stats from GitHub API
  useEffect(() => {
    fetch('https://api.github.com/users/praiseadesina2-stack')
      .then((res) => res.json())
      .then((user) => {
        if (user && user.public_repos) {
          setStats((prev) => ({
            ...prev,
            repos: user.public_repos,
          }));
        }
      })
      .catch(() => {});
  }, []);

  // 53 weeks x 7 days heatmap grid matching index.html colors
  const gridCells = Array.from({ length: 53 * 7 }).map((_, i) => {
    const val = Math.sin(i * 19 + 7);
    if (val > 0.6) return '#E3242B';
    if (val > 0.2) return '#6B6B70';
    if (val > -0.2) return '#3A3A3E';
    if (val > -0.5) return '#A3A3A8';
    return '#1F1F22';
  });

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
            LIVE FROM GITHUB · @praiseadesina2-stack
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
                {stats.commits}
              </span>
              <span className="m text-[10px] tracking-[0.08em] text-neutral-500 font-bold">
                COMMITS
              </span>
            </div>

            <div className="flex flex-col gap-1 p-3.5 px-5 min-w-[120px] bg-white border-2 border-[#0A0A0B] shadow-[4px_4px_0px_#0A0A0B]">
              <span className="d text-3xl lg:text-[36px] leading-none text-[#0A0A0B]">
                {stats.repos}
              </span>
              <span className="m text-[10px] tracking-[0.08em] text-neutral-500 font-bold">
                PUBLIC REPOS
              </span>
            </div>

            <div className="flex flex-col gap-1 p-3.5 px-5 min-w-[120px] bg-white border-2 border-[#0A0A0B] shadow-[4px_4px_0px_#0A0A0B]">
              <span className="d text-3xl lg:text-[36px] leading-none text-[#0A0A0B]">
                {stats.streak}
              </span>
              <span className="m text-[10px] tracking-[0.08em] text-neutral-500 font-bold">
                DAY STREAK
              </span>
            </div>
          </div>
        </div>

        {/* 53-Week Heatmap Container with Exact Hard Shadow */}
        <div className="p-6 md:p-8 bg-[#0A0A0B] border-2 border-[#0A0A0B] rounded-[16px] shadow-[6px_6px_0px_#E3242B] mb-14 overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E3242B] animate-ping" />
              <span className="m text-xs font-bold tracking-wider text-white uppercase">
                GitHub Contribution Activity · @praiseadesina2-stack
              </span>
            </div>

            <div className="flex items-center gap-2 m text-[10px] text-neutral-400 font-bold">
              <span>LESS</span>
              <span className="w-2.5 h-2.5 bg-[#1F1F22] rounded-[2px]" />
              <span className="w-2.5 h-2.5 bg-[#3A3A3E] rounded-[2px]" />
              <span className="w-2.5 h-2.5 bg-[#6B6B70] rounded-[2px]" />
              <span className="w-2.5 h-2.5 bg-[#A3A3A8] rounded-[2px]" />
              <span className="w-2.5 h-2.5 bg-[#E3242B] rounded-[2px]" />
              <span>MORE</span>
            </div>
          </div>

          <div className="overflow-x-auto pb-2">
            <div className="grid grid-flow-col grid-rows-7 gap-1 min-w-[740px]">
              {gridCells.map((color, idx) => (
                <div
                  key={idx}
                  style={{ backgroundColor: color }}
                  className="w-3 h-3 rounded-[2px] transition-transform hover:scale-125"
                />
              ))}
            </div>
          </div>
        </div>

        {/* 6 Taped Sticky Notes replacing repeated repo cards (matching media_1795531824000_5bee781b.jpg) */}
        <div className="pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 items-start">
            {stickyNotes.map((note, idx) => {
              const isHovered = hoveredNote === idx;
              return (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredNote(idx)}
                  onMouseLeave={() => setHoveredNote(null)}
                  style={{
                    backgroundColor: note.bg,
                    color: note.color,
                    boxShadow: isHovered
                      ? '6px 6px 0px #0A0A0B'
                      : `4px 4px 0px ${note.shadow}`,
                    transform: isHovered
                      ? 'rotate(0deg) translateY(-8px) scale(1.04)'
                      : `rotate(${note.rot})`,
                    transition:
                      'transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.2s ease',
                    zIndex: isHovered ? 20 : 1,
                  }}
                  className="relative min-h-[190px] p-5 pt-6 border-2 border-[#0A0A0B] rounded-[6px] flex flex-col justify-between cursor-pointer select-none"
                >
                  {/* Frosted Tape Piece at Top Center */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-5 bg-white/50 border border-white/70 shadow-sm backdrop-blur-[2px] rotate-[-1deg] z-10 pointer-events-none" />

                  {/* Category Header */}
                  <span
                    style={{ color: note.catColor }}
                    className="m text-[10px] tracking-[0.16em] uppercase font-bold"
                  >
                    {note.category}
                  </span>

                  {/* Handwritten Note Body (Caveat Font) */}
                  <p className="h text-xl sm:text-2xl leading-[1.25] font-semibold my-2">
                    {note.text}
                  </p>

                  <div className="h-2" />
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}