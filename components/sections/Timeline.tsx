'use client';

import React from 'react';

export default function Timeline() {
  const steps = [
    {
      num: '01',
      tag: 'THEN',
      title: 'Frontend foundations',
      desc: 'Started with HTML, CSS and JavaScript, then added professional backend web development at SQI College of ICT.',
      type: 'completed',
    },
    {
      num: '02',
      tag: 'ALONG THE WAY',
      title: 'Hackathons, BBP and campus leadership',
      desc: 'Placed 2nd at the ILP Hackathon Nigeria, founded the BBP web studio and became course rep for ~200 CS coursemates.',
      type: 'completed',
    },
    {
      num: '03',
      tag: 'NOW',
      title: 'Interning and shipping',
      desc: 'Full-stack intern at Codveda Technologies and Product Developer at NoteQuest, in second year at Covenant University.',
      type: 'current',
    },
    {
      num: '04',
      tag: 'NEXT',
      title: 'Backend-deep',
      desc: 'Graduating 2028 on a First Class track — bigger systems and real payments infrastructure.',
      type: 'next',
    },
  ];

  return (
    <section
      id="timeline"
      className="py-20 md:py-28 px-6 md:px-12 bg-[#EFECE6] drafting-grid border-b-2 border-[#0A0A0B] select-none"
    >
      <div className="max-w-[1344px] mx-auto">
        
        {/* Section Header Divider */}
        <div className="flex items-center gap-5 mb-12">
          <span className="m text-[11px] tracking-[0.08em] font-bold text-[#0A0A0B]">
            06 / TIMELINE
          </span>
          <span className="flex-1 h-[1px] bg-[#0A0A0B]" />
          <span className="m text-[11px] tracking-[0.08em] font-bold text-neutral-600">
            STILL LOADING
          </span>
        </div>

        {/* Headline */}
        <h2 className="d text-6xl sm:text-8xl lg:text-[140px] leading-[0.92] font-normal text-[#0A0A0B] m-0 mb-16 lg:mb-24">
          Still in<br />
          the{' '}
          <span className="s lowercase text-6xl sm:text-8xl lg:text-[150px] text-[#E3242B] tracking-normal font-normal">
            making.
          </span>
        </h2>

        {/* Desktop Milestone Bar & Node Track */}
        <div className="hidden lg:block relative">
          {/* Horizontal Red Line */}
          <div className="h-1.5 bg-[#E3242B] w-full" />

          {/* 4 Columns with Nodes overlapping the line */}
          <div className="grid grid-cols-4 gap-8 -mt-[27px]">
            {steps.map((step) => (
              <div key={step.num} className="flex flex-col gap-3.5">
                
                {/* 48px Circular Node */}
                {step.type === 'current' ? (
                  <div className="w-12 h-12 rounded-full bg-[#E3242B] text-white border-4 border-[#EFECE6] flex items-center justify-center pulse-node z-10">
                    <span className="m text-xs font-bold">{step.num}</span>
                  </div>
                ) : step.type === 'next' ? (
                  <div className="w-12 h-12 rounded-full bg-[#EFECE6] text-[#0A0A0B] border-2 border-dashed border-[#0A0A0B] flex items-center justify-center z-10">
                    <span className="m text-xs font-bold">{step.num}</span>
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-full bg-[#0A0A0B] text-white border-2 border-[#0A0A0B] flex items-center justify-center z-10">
                    <span className="m text-xs font-bold">{step.num}</span>
                  </div>
                )}

                {/* Content */}
                <span className="m text-[11px] tracking-[0.1em] text-[#E3242B] font-bold mt-2">
                  {step.tag}
                </span>

                <h3 className="d text-[26px] leading-[1.05] tracking-tight text-[#0A0A0B] m-0">
                  {step.title}
                </h3>

                <p className="m text-[13px] leading-[1.6] text-neutral-600 m-0">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="lg:hidden relative pl-4 flex flex-col gap-8">
          <div className="absolute left-[34px] top-4 bottom-4 w-1 bg-[#E3242B]" />

          {steps.map((step) => (
            <div key={step.num} className="relative flex items-start gap-4">
              {step.type === 'current' ? (
                <div className="w-10 h-10 rounded-full flex-none bg-[#E3242B] text-white border-4 border-[#EFECE6] flex items-center justify-center pulse-node z-10">
                  <span className="m text-xs font-bold">{step.num}</span>
                </div>
              ) : step.type === 'next' ? (
                <div className="w-10 h-10 rounded-full flex-none bg-[#EFECE6] text-[#0A0A0B] border-2 border-dashed border-[#0A0A0B] flex items-center justify-center z-10">
                  <span className="m text-xs font-bold">{step.num}</span>
                </div>
              ) : (
                <div className="w-10 h-10 rounded-full flex-none bg-[#0A0A0B] text-white border-2 border-[#0A0A0B] flex items-center justify-center z-10">
                  <span className="m text-xs font-bold">{step.num}</span>
                </div>
              )}

              <div className="flex flex-col gap-1">
                <span className="m text-[10px] tracking-[0.1em] text-[#E3242B] font-bold">
                  {step.tag}
                </span>
                <h3 className="d text-xl text-[#0A0A0B] m-0">
                  {step.title}
                </h3>
                <p className="m text-xs leading-[1.6] text-neutral-600 m-0">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
