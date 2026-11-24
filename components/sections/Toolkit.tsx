'use client';

import React, { useState } from 'react';

export default function Toolkit() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const cubes = [
    {
      label: 'REACT',
      topTop: '#FFFFFF',
      leftTop: '#0A0A0B',
      rightTop: '#E3242B',
      rot: -8,
      left: 'lg:left-[700px]',
      top: 'lg:top-[130px]',
    },
    {
      label: 'NEXT.JS',
      topTop: '#0A0A0B',
      leftTop: '#FFFFFF',
      rightTop: '#EFECE6',
      rot: 6,
      left: 'lg:left-[880px]',
      top: 'lg:top-[250px]',
    },
    {
      label: 'TYPESCRIPT',
      topTop: '#EFECE6',
      leftTop: '#E3242B',
      rightTop: '#0A0A0B',
      rot: -4,
      left: 'lg:left-[1080px]',
      top: 'lg:top-[120px]',
    },
    {
      label: 'NODE',
      topTop: '#FFFFFF',
      leftTop: '#EFECE6',
      rightTop: '#0A0A0B',
      rot: 8,
      left: 'lg:left-[1250px]',
      top: 'lg:top-[270px]',
    },
    {
      label: 'PRISMA',
      topTop: '#E3242B',
      leftTop: '#FFFFFF',
      rightTop: '#0A0A0B',
      rot: 5,
      left: 'lg:left-[760px]',
      top: 'lg:top-[420px]',
    },
    {
      label: 'POSTGRES',
      topTop: '#0A0A0B',
      leftTop: '#EFECE6',
      rightTop: '#FFFFFF',
      rot: -7,
      left: 'lg:left-[1000px]',
      top: 'lg:top-[440px]',
    },
    {
      label: 'PYTHON',
      topTop: '#FFFFFF',
      leftTop: '#0A0A0B',
      rightTop: '#EFECE6',
      rot: 4,
      left: 'lg:left-[1210px]',
      top: 'lg:top-[500px]',
    },
  ];

  return (
    <section
      id="toolkit"
      className="relative min-h-[660px] lg:h-[660px] bg-[#E3242B] overflow-hidden select-none py-16 lg:py-0"
    >
      {/* Top Jagged Ripped Edge with polygon from index.html */}
      <div
        style={{
          clipPath:
            'polygon(0 0,100% 0,100% 45%,97% 100%,94% 40%,91% 100%,88% 45%,85% 95%,82% 40%,79% 100%,76% 45%,73% 95%,70% 40%,67% 100%,64% 45%,61% 95%,58% 40%,55% 100%,52% 45%,49% 95%,46% 40%,43% 100%,40% 45%,37% 95%,34% 40%,31% 100%,28% 45%,25% 95%,22% 40%,19% 100%,16% 45%,13% 95%,10% 40%,7% 100%,4% 45%,0 95%)',
        }}
        className="absolute left-0 right-0 top-0 h-11 bg-[#0A0A0B] z-20 pointer-events-none"
      />

      {/* Header Row */}
      <div className="max-w-[1344px] mx-auto w-full px-6 md:px-12 lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:top-[84px] flex items-center gap-5 z-20">
        <span className="m text-[11px] tracking-[0.08em] font-bold text-white">
          03 / TOOLKIT
        </span>
        <span className="flex-1 h-[1px] bg-white" />
        <span className="m text-[11px] tracking-[0.08em] font-bold text-white">
          WHAT I REACH FOR
        </span>
      </div>

      {/* Monumental Headline */}
      <div className="max-w-[1344px] mx-auto w-full px-6 md:px-12 lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:top-[150px] z-10 my-8 lg:my-0">
        <h2 className="d text-6xl sm:text-8xl lg:text-[220px] leading-[0.88] font-normal text-white m-0">
          The<br />toolkit
        </h2>
      </div>

      {/* 3D Isometric SVG Cubes: Responsive Grid on Mobile / Absolute Coordinates on Desktop */}
      <div className="max-w-[1344px] mx-auto w-full px-6 md:px-12 lg:px-0 lg:max-w-none">
        
        {/* Mobile / Tablet Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 lg:hidden my-6">
          {cubes.map((cube, idx) => (
            <div
              key={cube.label}
              className="flex flex-col items-center gap-1.5"
            >
              <svg width="84" height="90" viewBox="0 0 120 130" role="img" aria-label={cube.label}>
                <polygon
                  points="60,4 114,34 60,64 6,34"
                  fill={cube.topTop}
                  stroke="#0A0A0B"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                <polygon
                  points="6,34 60,64 60,126 6,96"
                  fill={cube.leftTop}
                  stroke="#0A0A0B"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                <polygon
                  points="114,34 60,64 60,126 114,96"
                  fill={cube.rightTop}
                  stroke="#0A0A0B"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="m px-2.5 py-0.5 bg-[#0A0A0B] text-white text-[9px] font-bold tracking-[0.06em]">
                {cube.label}
              </span>
            </div>
          ))}
        </div>

        {/* Desktop Absolute Placement exactly matching index.html */}
        <div className="hidden lg:block">
          {cubes.map((cube, idx) => {
            const isHovered = hoveredIndex === idx;
            return (
              <div
                key={cube.label}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  transform: isHovered
                    ? `rotate(${cube.rot}deg) scale(1.15) translateY(-10px)`
                    : `rotate(${cube.rot}deg)`,
                  transition: 'transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)',
                  zIndex: isHovered ? 30 : 15,
                }}
                className={`absolute ${cube.left} ${cube.top} w-[130px] flex flex-col items-center gap-1.5 cursor-pointer`}
              >
                <svg width="130" height="140" viewBox="0 0 120 130" role="img" aria-label={cube.label}>
                  <polygon
                    points="60,4 114,34 60,64 6,34"
                    fill={cube.topTop}
                    stroke="#0A0A0B"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <polygon
                    points="6,34 60,64 60,126 6,96"
                    fill={cube.leftTop}
                    stroke="#0A0A0B"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <polygon
                    points="114,34 60,64 60,126 114,96"
                    fill={cube.rightTop}
                    stroke="#0A0A0B"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="m px-2.5 py-1 bg-[#0A0A0B] text-white text-[10px] font-bold tracking-[0.06em] shadow-sm">
                  {cube.label}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
