'use client';

import React from 'react';
import Image from 'next/image';

export default function About() {
  const skills = [
    { label: 'HTML/CSS' },
    { label: 'JS' },
    { label: 'TS' },
    { label: 'REACT' },
    { label: 'NEXT.JS' },
    { label: 'NODE' },
    { label: 'PRISMA' },
    { label: 'POSTGRES' },
  ];

  const experience = [
    { tag: 'NOW', role: 'Full-Stack Intern', company: 'Codveda Technologies' },
    { tag: 'NOW', role: 'Product Developer', company: 'NoteQuest — student learning app' },
    { tag: 'FOUNDER', role: 'BBP Web Design Studio', company: 'Portfolio sites for creatives' },
    { tag: 'CAMPUS', role: 'Course Representative', company: 'Covenant CS — ~200 coursemates' },
  ];

  return (
    <section
      id="about"
      className="py-20 md:py-24 px-6 md:px-12 bg-[#EFECE6] drafting-grid border-b-2 border-[#0A0A0B]"
    >
      <div className="max-w-[1344px] mx-auto">
        
        {/* Section Header Divider */}
        <div className="flex items-center gap-5 mb-14">
          <span className="m text-[11px] tracking-[0.08em] font-bold text-[#0A0A0B]">
            01 / ABOUT
          </span>
          <span className="flex-1 h-[1px] bg-[#0A0A0B]" />
          <span className="m text-[11px] tracking-[0.08em] font-bold text-neutral-600">
            THE HUMAN BEHIND THE CODE
          </span>
        </div>

        {/* 3-Column Desktop Layout */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-14 items-start">
          
          {/* Left Column: Figma Bounding Box (380px) */}
          <div className="w-full lg:w-[380px] flex-none flex flex-col gap-6 lg:pt-6">
            <div className="relative w-full aspect-[380/500] max-w-[380px] mx-auto border-[1.5px] border-[#E3242B] bg-[#D9D5CC] flex items-center justify-center overflow-visible select-none group">
              
              {/* Top Red Chip */}
              <span className="m absolute -left-[1px] -top-[30px] px-2.5 py-1 bg-[#E3242B] text-white text-[10px] font-bold z-20">
                Praise.png — 380 × 500
              </span>

              {/* 8 Resize Handles (8px squares with red border) */}
              <i className="absolute -left-[5px] -top-[5px] w-2 h-2 bg-white border-[1.5px] border-[#E3242B] z-20" />
              <i className="absolute left-[calc(50%-4px)] -top-[5px] w-2 h-2 bg-white border-[1.5px] border-[#E3242B] z-20" />
              <i className="absolute -right-[5px] -top-[5px] w-2 h-2 bg-white border-[1.5px] border-[#E3242B] z-20" />
              <i className="absolute -left-[5px] top-[calc(50%-4px)] w-2 h-2 bg-white border-[1.5px] border-[#E3242B] z-20" />
              <i className="absolute -right-[5px] top-[calc(50%-4px)] w-2 h-2 bg-white border-[1.5px] border-[#E3242B] z-20" />
              <i className="absolute -left-[5px] -bottom-[5px] w-2 h-2 bg-white border-[1.5px] border-[#E3242B] z-20" />
              <i className="absolute left-[calc(50%-4px)] -bottom-[5px] w-2 h-2 bg-white border-[1.5px] border-[#E3242B] z-20" />
              <i className="absolute -right-[5px] -bottom-[5px] w-2 h-2 bg-white border-[1.5px] border-[#E3242B] z-20" />

              {/* Multiplayer Cursor 1: Reviewer (Dark) */}
              <div className="absolute right-10 top-14 flex items-start gap-1 z-30 animate-float pointer-events-none">
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M1 1 L14 6 L8 8 L6 14Z" fill="#0A0A0B" />
                </svg>
                <span className="m px-2 py-0.5 bg-[#0A0A0B] text-white text-[10px] font-bold rounded">
                  Reviewer
                </span>
              </div>

              {/* Multiplayer Cursor 2: Praise (Red) */}
              <div
                className="absolute -right-2 -bottom-8 flex items-start gap-1 z-30 pointer-events-none"
                style={{ animation: 'float 4.5s ease-in-out infinite 1s' }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M1 1 L14 6 L8 8 L6 14Z" fill="#E3242B" />
                </svg>
                <span className="m px-2 py-0.5 bg-[#E3242B] text-white text-[10px] font-bold rounded">
                  Praise
                </span>
              </div>

              {/* Avatar Portrait */}
              <div className="w-full h-full relative overflow-hidden bg-[#D9D5CC]">
                <Image
                  src="/profile.png"
                  alt="Praise Adesina portrait"
                  fill
                  className="object-cover object-top filter grayscale contrast-110 group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
            </div>

            {/* Handwritten Caption */}
            <div className="h text-2xl lg:text-[26px] leading-tight text-[#0A0A0B] text-center lg:text-left mt-2">
              ↑ me, shipping at 2am<br />
              <span className="text-neutral-500 text-lg sm:text-xl font-normal">
                (artist&apos;s impression)
              </span>
            </div>
          </div>

          {/* Center Column: Hello, Bio & Education */}
          <div className="flex-1 min-w-0 flex flex-col gap-6">
            <h2 className="d text-6xl sm:text-8xl lg:text-[124px] leading-[0.85] font-normal text-[#0A0A0B] m-0">
              Hello
            </h2>

            <p className="m text-sm lg:text-[15px] font-bold text-[#0A0A0B] m-0">
              Hi, I&apos;m Praise.
            </p>

            <p className="m text-sm lg:text-[15px] leading-[1.65] text-neutral-600 m-0">
              I&apos;m a second-year Computer Science student at Covenant University — a frontend developer by habit, full-stack by ambition. I like building products that students and freelancers actually use.
            </p>

            <p className="m text-sm lg:text-[15px] leading-[1.65] text-neutral-600 m-0">
              Right now I&apos;m interning as a full-stack developer at Codveda Technologies, shipping product at NoteQuest, and running BBP — a small studio that builds portfolio sites for professionals and creatives.
            </p>

            {/* Education Box */}
            <div className="flex flex-col gap-2.5 mt-3 pt-2">
              <h3 className="d text-2xl lg:text-[30px] text-[#0A0A0B] m-0">
                Education
              </h3>
              <div className="h-[2px] bg-[#0A0A0B]" />
              <span className="m text-[15px] font-bold text-[#0A0A0B]">
                B.Sc. Computer Science
              </span>
              <span className="m text-xs text-neutral-500">
                Covenant University · Ota, Nigeria · Class of 2028
              </span>
              <span className="m self-start px-3.5 py-1.5 bg-[#0A0A0B] text-white rounded-full text-[11px] font-bold tracking-[0.06em] mt-1">
                CGPA [4.57 / 5.0]
              </span>
            </div>
          </div>

          {/* Right Column: Skills & Experience */}
          <div className="w-full lg:w-[400px] flex-none flex flex-col gap-9">
            
            {/* Skills (4x2 Tiles with Red Box-Shadow) */}
            <div className="flex flex-col gap-3.5">
              <h3 className="d text-2xl lg:text-[30px] text-[#0A0A0B] m-0">
                Skills
              </h3>

              <div className="grid grid-cols-4 gap-2.5">
                {skills.map((skill) => (
                  <div
                    key={skill.label}
                    className="aspect-square bg-[#0A0A0B] border-2 border-[#0A0A0B] rounded-[12px] flex flex-col items-center justify-center gap-2 shadow-[3px_3px_0px_#E3242B] group hover:-translate-y-1 hover:shadow-[4px_4px_0px_#E3242B] transition-all cursor-default select-none"
                  >
                    <span className="w-6 h-6 border-2 border-white rounded-[6px] group-hover:border-[#E3242B] transition-colors" />
                    <span className="m text-[8px] tracking-[0.06em] text-white font-bold group-hover:text-[#E3242B] transition-colors">
                      {skill.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience List */}
            <div className="flex flex-col gap-1">
              <h3 className="d text-2xl lg:text-[30px] text-[#0A0A0B] m-0 mb-2">
                Experience
              </h3>

              {experience.map((exp, idx) => (
                <div
                  key={idx}
                  className="flex flex-col gap-1 py-3.5 border-t border-[#0A0A0B]/30"
                >
                  <span className="m text-[10px] tracking-[0.08em] text-[#E3242B] font-bold">
                    {exp.tag}
                  </span>
                  <span className="m text-sm font-bold text-[#0A0A0B]">
                    {exp.role}
                  </span>
                  <span className="m text-xs text-neutral-500">
                    {exp.company}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
