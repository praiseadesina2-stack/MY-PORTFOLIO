'use client';

import React from 'react';
import Image from 'next/image';

export default function About() {
  const skills = [
    {
      label: 'PYTHON',
      borderColor: 'border-[#387EB8]/60 hover:border-[#387EB8]',
      icon: (
        <svg viewBox="0 0 128 128" className="w-9 h-9">
          <path
            fill="#387EB8"
            d="M63.5 12c-27.4 0-25.7 11.9-25.7 11.9l.03 12.3h26.2v3.7H27.3S12 38.1 12 65.4c0 27.4 13.4 26.4 13.4 26.4h7.9V79.9s-.4-14.1 13.8-14.1h23.7s13.3.2 13.3-13.1V25.2S86.2 12 63.5 12zm-14.4 7.4a4.4 4.4 0 1 1 0 8.8 4.4 4.4 0 0 1 0-8.8z"
          />
          <path
            fill="#FFE052"
            d="M64.5 116c27.4 0 25.7-11.9 25.7-11.9l-.03-12.3H64v-3.7h36.7s15.3 1.8 15.3-25.5c0-27.4-13.4-26.4-13.4-26.4h-7.9v11.9s.4 14.1-13.8 14.1H57.2s-13.3-.2-13.3 13.1v26.9s-2.1 13.8 20.6 13.8zm14.4-7.4a4.4 4.4 0 1 1 0-8.8 4.4 4.4 0 0 1 0 8.8z"
          />
        </svg>
      ),
    },
    {
      label: 'JAVASCRIPT',
      borderColor: 'border-[#F7DF1E]/60 hover:border-[#F7DF1E]',
      icon: (
        <svg viewBox="0 0 128 128" className="w-9 h-9">
          <rect width="128" height="128" fill="#F7DF1E" rx="8" />
          <path
            d="M78.6 102.7c3.9 6.4 9 10.7 18.2 10.7 7.7 0 12.7-3.8 12.7-9.2 0-6.4-5.1-8.7-13.7-12.4l-4.7-2c-13.6-5.8-22.6-13.1-22.6-28.7 0-14.3 10.9-25.2 28.1-25.2 12.3 0 21.2 4.4 27.3 15.4l-11.6 7.4c-3.1-5.5-6.8-7.7-14.6-7.7-6.4 0-10.7 3.8-10.7 8.5 0 5.6 4.3 7.9 12.4 11.4l4.7 2c16 6.9 24.3 13.9 24.3 29.7 0 17-13.3 26.6-31.5 26.6-17.7 0-28.9-8.4-34.1-19.4l15.3-9.3zm-51.4-1.2c3 5.2 5.8 9.6 12.2 9.6 6.3 0 10.4-2.5 10.4-12.2V46.6h17v52.6c0 19.3-11.3 27.9-27.1 27.9-14.6 0-23.2-7.6-27.4-16.7l14.9-8.9z"
            fill="#000000"
          />
        </svg>
      ),
    },
    {
      label: 'C++',
      borderColor: 'border-[#00599C]/60 hover:border-[#00599C]',
      icon: (
        <svg viewBox="0 0 128 128" className="w-9 h-9">
          <polygon
            points="64,8 114,37 114,91 64,120 14,91 14,37"
            fill="#00599C"
            stroke="#004482"
            strokeWidth="4"
          />
          <path
            d="M56 46c-12 0-19 7-19 18s7 18 19 18c8 0 14-4 17-9l-9-5c-2 3-5 5-8 5-6 0-10-4-10-9s4-9 10-9c3 0 6 2 8 5l9-5c-3-5-9-9-17-9zm23 13h4v-7h6v7h7v6h-7v7h-6v-7h-4v-6zm19 0h4v-7h6v7h7v6h-7v7h-6v-7h-4v-6z"
            fill="#FFFFFF"
          />
        </svg>
      ),
    },
    {
      label: 'FLASK',
      borderColor: 'border-[#00B4D8]/60 hover:border-[#00B4D8]',
      icon: (
        <svg viewBox="0 0 128 128" className="w-9 h-9">
          <path
            d="M72 16h-16v16h6v32L34 104c-3 5 0 12 6 12h48c6 0 9-7 6-12L66 64V32h6V16z"
            fill="none"
            stroke="#00B4D8"
            strokeWidth="7"
            strokeLinejoin="round"
          />
          <path d="M42 96h44L76 78H52L42 96z" fill="#00B4D8" />
        </svg>
      ),
    },
    {
      label: 'FASTAPI',
      borderColor: 'border-[#009688]/60 hover:border-[#009688]',
      icon: (
        <svg viewBox="0 0 128 128" className="w-9 h-9">
          <circle cx="64" cy="64" r="54" fill="#009688" />
          <path d="M68 20L34 72h24l-8 36 34-52H60l8-36z" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      label: 'MYSQL',
      borderColor: 'border-[#00758F]/60 hover:border-[#00758F]',
      icon: (
        <svg viewBox="0 0 128 128" className="w-9 h-9">
          <path
            d="M96 32c-12-6-28-2-36 6-10 10-14 26-10 40 4 14 16 26 30 28 8 1 18-2 22-8-6-1-12-5-16-10-4-5-6-12-4-18 2-6 8-12 14-14 6-2 14-1 18 4 2-8 0-18-6-24-4-5-8-4-12-4z"
            fill="#00758F"
          />
          <text
            x="64"
            y="114"
            textAnchor="middle"
            fill="#00758F"
            fontFamily="Arial, sans-serif"
            fontSize="20"
            fontWeight="bold"
          >
            MySQL
          </text>
        </svg>
      ),
    },
    {
      label: 'GIT',
      borderColor: 'border-[#F05032]/60 hover:border-[#F05032]',
      icon: (
        <svg viewBox="0 0 128 128" className="w-9 h-9">
          <rect x="22" y="22" width="84" height="84" rx="14" transform="rotate(45 64 64)" fill="#F05032" />
          <circle cx="48" cy="48" r="8" fill="#FFFFFF" />
          <circle cx="80" cy="80" r="8" fill="#FFFFFF" />
          <circle cx="80" cy="48" r="8" fill="#FFFFFF" />
          <path d="M48 48L80 80M80 48v32" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      label: 'FIGMA',
      borderColor: 'border-[#A259FF]/60 hover:border-[#A259FF]',
      icon: (
        <svg viewBox="0 0 128 128" className="w-9 h-9">
          <path d="M44 34c0-11 9-20 20-20h20v20c0 11-9 20-20 20H44V34z" fill="#FF7262" />
          <path d="M24 34c0-11 9-20 20-20h20v40H44c-11 0-20-9-20-20z" fill="#F24E1E" />
          <path d="M24 74c0-11 9-20 20-20h20v40H44c-11 0-20-9-20-20z" fill="#A259FF" />
          <path d="M24 114c0-11 9-20 20-20h20v20c0 11-9 20-20 20s-20-9-20-20z" fill="#0ACF83" />
          <circle cx="84" cy="74" r="20" fill="#1ABCFE" />
        </svg>
      ),
    },
  ];

  const experience = [
    {
      tag: 'NOW',
      role: 'Full-Stack Development Intern',
      company: 'Codveda Technologies · Lagos / Remote',
    },
    {
      tag: 'FOUNDER',
      role: 'Studio Lead',
      company: 'BBP Studio · Creative Portfolio Sites',
    },
    {
      tag: 'Product Developer',
      role: 'Product Developer',
      company: 'NoteQuest · EdTech',
    },
    {
      tag: 'CAMPUS',
      role: 'Campus Ambassador (Tenkobo) & Cowrywise',
      company: 'Kronerland AS (Norway) · Covenant University, Cowrywise',
    },
  ];

  return (
    <section
      id="about"
      className="py-24 md:py-32 px-6 md:px-12 bg-[#EFECE6] drafting-grid border-b-2 border-[#0A0A0B] select-none"
    >
      <div className="max-w-[1344px] mx-auto">

        {/* Section Header */}
        <div className="flex items-center gap-5 mb-14">
          <span className="m text-[11px] tracking-[0.08em] font-bold text-[#0A0A0B]">
            01 / ABOUT
          </span>
          <span className="flex-1 h-[1px] bg-[#0A0A0B]" />
          <span className="m text-[11px] tracking-[0.08em] font-bold text-neutral-600">
            THE BUILDER
          </span>
        </div>

        {/* 3-Column Desktop Grid */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-14 items-start">

          {/* Left Column: Figma Bounding Box (In Vibrant Full Color) */}
          <div className="w-full lg:w-[380px] flex-none flex flex-col items-center lg:items-start gap-4">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] h-[440px] sm:h-[500px] border-[1.5px] border-[#E3242B] p-2 bg-[#EFECE6] brutal-shadow group">

              {/* 8 Figma Square Resize Handles */}
              <span className="absolute -left-[5px] -top-[5px] w-2.5 h-2.5 bg-white border border-[#E3242B] z-10" />
              <span className="absolute left-[calc(50%-5px)] -top-[5px] w-2.5 h-2.5 bg-white border border-[#E3242B] z-10" />
              <span className="absolute -right-[5px] -top-[5px] w-2.5 h-2.5 bg-white border border-[#E3242B] z-10" />
              <span className="absolute -right-[5px] top-[calc(50%-5px)] w-2.5 h-2.5 bg-white border border-[#E3242B] z-10" />
              <span className="absolute -right-[5px] -bottom-[5px] w-2.5 h-2.5 bg-white border border-[#E3242B] z-10" />
              <span className="absolute left-[calc(50%-5px)] -bottom-[5px] w-2.5 h-2.5 bg-white border border-[#E3242B] z-10" />
              <span className="absolute -left-[5px] -bottom-[5px] w-2.5 h-2.5 bg-white border border-[#E3242B] z-10" />
              <span className="absolute -left-[5px] top-[calc(50%-5px)] w-2.5 h-2.5 bg-white border border-[#E3242B] z-10" />

              {/* Figma Multiplayer Cursor 1: Reviewer */}
              <div className="absolute -top-7 left-8 flex items-center gap-1 z-20 pointer-events-none">
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M1 1 L14 6 L8 8 L6 14Z" fill="#0A0A0B" />
                </svg>
                <span className="m px-2 py-0.5 bg-[#0A0A0B] text-white text-[10px] font-bold rounded">
                  Reviewer
                </span>
              </div>

              {/* Figma Multiplayer Cursor 2: Praise */}
              <div className="absolute -bottom-6 right-6 flex items-center gap-1 z-20 pointer-events-none">
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M1 1 L14 6 L8 8 L6 14Z" fill="#E3242B" />
                </svg>
                <span className="m px-2 py-0.5 bg-[#E3242B] text-white text-[10px] font-bold rounded">
                  Praise
                </span>
              </div>

              {/* Avatar Portrait: Clean Full Vibrant Color (No Grayscale) */}
              <div className="w-full h-full relative overflow-hidden bg-[#D9D5CC]">
                <Image
                  src="/profile.png"
                  alt="Praise Adesina portrait"
                  fill
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Handwritten Caption */}
            <div className="h text-2xl lg:text-[26px] leading-tight text-[#0A0A0B] text-center lg:text-left mt-2">
              ↑ I look good in suits :)  <br />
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
              Some call me course rep. I&apos;m a third-year Computer Science student at Covenant University — a Software Engineer; full-stack by demand, frontend by habit. I like building products that people actually love to use because it solves their daily problems.
            </p>

            <p className="m text-sm lg:text-[15px] leading-[1.65] text-neutral-600 m-0">
              Right now I&apos;m interning as a full-stack developer at Codveda Technologies, shipping product at NoteQuest, and running BBP(Built by Praise) — a small studio that builds portfolio sites for professionals and creatives.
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
                CGPA [** / 5.0]
              </span>
            </div>
          </div>

          {/* Right Column: Skills & Experience */}
          <div className="w-full lg:w-[400px] flex-none flex flex-col gap-9">

            {/* Skills: 4x2 Cards with Language Logos Filling the Boxes (matching media_1795526082988_d14ba736.jpg) */}
            <div className="flex flex-col gap-3.5">
              <h3 className="d text-2xl lg:text-[30px] text-[#0A0A0B] m-0">
                Skills
              </h3>

              <div className="grid grid-cols-4 gap-2.5">
                {skills.map((skill) => (
                  <div
                    key={skill.label}
                    className={`aspect-square bg-[#0A0A0B] border-2 ${skill.borderColor} rounded-[14px] flex flex-col items-center justify-between p-2.5 shadow-[3px_3px_0px_#E3242B] group hover:-translate-y-1 hover:shadow-[4px_4px_0px_#E3242B] transition-all cursor-default select-none`}
                  >
                    <div className="flex-1 flex items-center justify-center">
                      {skill.icon}
                    </div>
                    <span className="m text-[8px] tracking-[0.06em] text-white font-bold group-hover:text-[#E3242B] transition-colors leading-none">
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