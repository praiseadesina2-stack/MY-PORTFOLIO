'use client';

import React from 'react';

export default function Toolkit() {
  // 3D Ice-like Cubes Data
  const iceCubes = [
    { label: 'REACT', color: '#61DAFB', delay: '0s' },
    { label: 'NEXT.JS', color: '#FFFFFF', delay: '1.2s' },
    { label: 'TYPESCRIPT', color: '#3178C6', delay: '2.5s' },
    { label: 'NODE', color: '#68A063', delay: '0.8s' },
    { label: 'PYTHON', color: '#FFE052', delay: '3.1s' },
    { label: 'PRISMA', color: '#FFFFFF', delay: '1.9s' },
    { label: 'POSTGRES', color: '#336791', delay: '2.2s' },
  ];

  // Exact 8-Category Matrix from user's image (media_1795526111268_b7a9fc4b.jpg)
  const leftCol = [
    {
      num: '01',
      title: 'FRONTEND',
      skills: 'HTML5 / CSS3 / Responsive Web Design',
    },
    {
      num: '03',
      title: 'LANGUAGES',
      skills: 'C / C++ / Java / Python / JavaScript',
    },
    {
      num: '05',
      title: 'CS FUNDAMENTALS',
      skills: 'Data Structures & Algorithms',
    },
    {
      num: '07',
      title: 'AI',
      skills: 'Cursor / Claude / Codex / GLM / Antigravity',
    },
  ];

  const rightCol = [
    {
      num: '02',
      title: 'BACKEND',
      skills: 'Python / Flask / FastAPI / REST APIs',
    },
    {
      num: '04',
      title: 'DATABASE',
      skills: 'MySQL / SQLite',
    },
    {
      num: '06',
      title: 'TOOLS',
      skills: 'Git / GitHub / Postman / Linux / VS Code',
    },
    {
      num: '08',
      title: 'DESIGN',
      skills: 'Figma',
    },
  ];

  return (
    <section
      id="toolkit"
      className="relative min-h-[920px] bg-[#E3242B] text-white overflow-hidden select-none py-20 lg:py-28 drafting-grid-red"
    >
      {/* Top Jagged Ripped Edge with polygon from index.html */}
      <div
        style={{
          clipPath:
            'polygon(0 0,100% 0,100% 45%,97% 100%,94% 40%,91% 100%,88% 45%,85% 95%,82% 40%,79% 100%,76% 45%,73% 95%,70% 40%,67% 100%,64% 45%,61% 95%,58% 40%,55% 100%,52% 45%,49% 95%,46% 40%,43% 100%,40% 45%,37% 95%,34% 40%,31% 100%,28% 45%,25% 95%,22% 40%,19% 100%,16% 45%,13% 95%,10% 40%,7% 100%,4% 45%,0 95%)',
        }}
        className="absolute left-0 right-0 top-0 h-11 bg-[#0A0A0B] z-20 pointer-events-none"
      />

      <div className="max-w-[1344px] mx-auto w-full px-6 md:px-12 relative z-10">
        
        {/* Header Row */}
        <div className="flex items-center gap-5 mb-12">
          <span className="m text-[11px] tracking-[0.08em] font-bold text-white">
            03 / TOOLKIT
          </span>
          <span className="flex-1 h-[1px] bg-white/70" />
          <span className="m text-[11px] tracking-[0.08em] font-bold text-white">
            WHAT I REACH FOR
          </span>
        </div>

        {/* Section Headline */}
        <div className="mb-14 lg:mb-16">
          <h2 className="d text-6xl sm:text-8xl lg:text-[140px] leading-[0.88] font-normal text-white m-0">
            The<br />toolkit
          </h2>
        </div>

        {/* 3D Floating/Rotating Ice-Like Cubes Showcase */}
        <div className="mb-16 py-6 px-4 bg-black/20 rounded-2xl border border-white/20 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-6">
            <span className="m text-xs font-bold tracking-widest text-white/90 uppercase">
              ✦ Real 3D Ice-Cube Tool Matrix (Floating &amp; Rotating)
            </span>
            <span className="m text-[10px] text-white/70">
              Interactive 3D Glass Preserves
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-6 justify-items-center">
            {iceCubes.map((cube) => (
              <div
                key={cube.label}
                className="perspective-1000 w-[90px] h-[100px] flex flex-col items-center justify-center animate-cube-float"
                style={{ animationDelay: cube.delay }}
              >
                {/* 3D Rotating Cube Container */}
                <div className="relative w-14 h-14 preserve-3d animate-cube-spin">
                  
                  {/* Front Face */}
                  <div
                    style={{ transform: 'translateZ(28px)' }}
                    className="absolute inset-0 bg-white/25 border border-white/80 rounded-md backdrop-blur-md flex items-center justify-center shadow-[inset_0_0_12px_rgba(255,255,255,0.4)]"
                  >
                    <span className="d text-[11px] text-white drop-shadow-md">
                      {cube.label.slice(0, 3)}
                    </span>
                  </div>

                  {/* Back Face */}
                  <div
                    style={{ transform: 'rotateY(180deg) translateZ(28px)' }}
                    className="absolute inset-0 bg-white/20 border border-white/70 rounded-md backdrop-blur-md flex items-center justify-center shadow-[inset_0_0_10px_rgba(255,255,255,0.3)]"
                  >
                    <span className="m text-[9px] text-white/80 font-bold">
                      3D
                    </span>
                  </div>

                  {/* Right Face */}
                  <div
                    style={{ transform: 'rotateY(90deg) translateZ(28px)' }}
                    className="absolute inset-0 bg-white/25 border border-white/80 rounded-md backdrop-blur-md flex items-center justify-center shadow-[inset_0_0_12px_rgba(255,255,255,0.4)]"
                  >
                    <div className="w-3 h-3 rounded-full bg-white/60" />
                  </div>

                  {/* Left Face */}
                  <div
                    style={{ transform: 'rotateY(-90deg) translateZ(28px)' }}
                    className="absolute inset-0 bg-white/20 border border-white/70 rounded-md backdrop-blur-md flex items-center justify-center shadow-[inset_0_0_10px_rgba(255,255,255,0.3)]"
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-white/50" />
                  </div>

                  {/* Top Face */}
                  <div
                    style={{ transform: 'rotateX(90deg) translateZ(28px)' }}
                    className="absolute inset-0 bg-white/35 border border-white rounded-md backdrop-blur-md flex items-center justify-center shadow-[inset_0_0_14px_rgba(255,255,255,0.5)]"
                  >
                    <span className="text-[10px] text-white">✦</span>
                  </div>

                  {/* Bottom Face */}
                  <div
                    style={{ transform: 'rotateX(-90deg) translateZ(28px)' }}
                    className="absolute inset-0 bg-white/15 border border-white/50 rounded-md backdrop-blur-md flex items-center justify-center"
                  />
                </div>

                {/* Neo-brutalist Label Below Cube */}
                <span className="m mt-3 px-2 py-0.5 bg-[#0A0A0B] text-white text-[9px] font-bold tracking-[0.06em] rounded shadow-sm">
                  {cube.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Exact 8-Category Editorial Layout from media_1795526111268_b7a9fc4b.jpg */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-14 gap-y-2 pt-4">
          
          {/* Left Column (01, 03, 05, 07) */}
          <div className="flex flex-col">
            {leftCol.map((item) => (
              <div
                key={item.num}
                className="py-5 border-b border-white/30 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 group"
              >
                <div className="flex items-baseline gap-4">
                  <span className="m text-xs font-bold text-white/70">
                    {item.num}
                  </span>
                  <span className="d text-2xl sm:text-3xl lg:text-[34px] leading-none text-white tracking-tight group-hover:translate-x-1 transition-transform">
                    {item.title}
                  </span>
                </div>

                <div className="m text-xs sm:text-[13px] text-white/90 sm:text-right font-medium">
                  {item.skills}
                </div>
              </div>
            ))}
          </div>

          {/* Right Column (02, 04, 06, 08) */}
          <div className="flex flex-col">
            {rightCol.map((item) => (
              <div
                key={item.num}
                className="py-5 border-b border-white/30 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 group"
              >
                <div className="flex items-baseline gap-4">
                  <span className="m text-xs font-bold text-white/70">
                    {item.num}
                  </span>
                  <span className="d text-2xl sm:text-3xl lg:text-[34px] leading-none text-white tracking-tight group-hover:translate-x-1 transition-transform">
                    {item.title}
                  </span>
                </div>

                <div className="m text-xs sm:text-[13px] text-white/90 sm:text-right font-medium">
                  {item.skills}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}