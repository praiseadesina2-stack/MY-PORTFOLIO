'use client';

import React from 'react';

export default function Wins() {
  const stubs = [
    {
      num: 'WIN 01 · 2026',
      place: '2nd place',
      desc: 'ILP Hackathon Nigeria — Paylance, a 4-person team',
      no: 'NO. 0001',
      bg: '#0A0A0B',
      color: '#FFFFFF',
      shadow: '#E3242B',
      rot: '-1.5deg',
      dashed: '#FFFFFF',
      barcode: '#FFFFFF',
    },
    {
      num: 'WIN 02 · 2026',
      place: '200+ live',
      desc: 'OyaSpray on an Interledger community call',
      no: 'NO. 0002',
      bg: '#E3242B',
      color: '#FFFFFF',
      shadow: '#0A0A0B',
      rot: '1.5deg',
      dashed: '#FFFFFF',
      barcode: '#FFFFFF',
    },
    {
      num: 'WIN 03 · 2026',
      place: '3rd Runner-Up',
      desc: 'KORA Hackathon 2.0 — Afrizend freelance wallet',
      no: 'NO. 0003',
      bg: '#FFFFFF',
      color: '#0A0A0B',
      shadow: '#0A0A0B',
      rot: '1.5deg',
      dashed: '#0A0A0B',
      barcode: '#0A0A0B',
    },
    {
      num: 'WIN 04 · 2025',
      place: 'Finalist',
      desc: 'Bank of America / SEO Africa Scholar Selection',
      no: 'NO. 0004',
      bg: '#FFFFFF',
      color: '#0A0A0B',
      shadow: '#E3242B',
      rot: '-1.5deg',
      dashed: '#0A0A0B',
      barcode: '#0A0A0B',
    },
  ];

  return (
    <section
      id="wins"
      className="py-20 md:py-24 px-6 md:px-12 bg-[#EFECE6] border-b-2 border-[#0A0A0B] select-none"
    >
      <div className="max-w-[1344px] mx-auto">
        
        {/* Section Header Divider */}
        <div className="flex items-center gap-5 mb-12">
          <span className="m text-[11px] tracking-[0.08em] font-bold text-[#0A0A0B]">
            05 / WINS
          </span>
          <span className="flex-1 h-[1px] bg-[#0A0A0B]" />
          <span className="m text-[11px] tracking-[0.08em] font-bold text-neutral-600">
            REAL ONES ONLY
          </span>
        </div>

        {/* Headline + Blurb */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-20">
          <h2 className="d text-6xl sm:text-8xl lg:text-[150px] leading-[0.88] font-normal text-[#0A0A0B] m-0">
            Trophy<br />shelf
          </h2>
          <p className="s text-xl sm:text-2xl lg:text-[26px] leading-[1.2] text-[#0A0A0B] max-w-[360px] m-0 mb-3">
            Hackathons, community calls and long nights that ended with a name on the board.
          </p>
        </div>

        {/* 2x2 Grid of Physical Event Ticket Stubs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          {stubs.map((stub) => (
            <div
              key={stub.no}
              style={{
                backgroundColor: stub.bg,
                color: stub.color,
                boxShadow: `6px 6px 0px ${stub.shadow}`,
                transform: `rotate(${stub.rot})`,
                transition: 'transform 0.25s ease, box-shadow 0.2s ease',
              }}
              className="relative h-[220px] sm:h-[250px] border-2 border-[#0A0A0B] flex overflow-hidden hover:!rotate-0 hover:-translate-y-2 cursor-pointer"
            >
              {/* Left & Right Notch Circles */}
              <span className="absolute -left-4 top-[calc(50%-16px)] w-8 h-8 rounded-full bg-[#EFECE6] border-2 border-[#0A0A0B] z-10" />
              <span className="absolute -right-4 top-[calc(50%-16px)] w-8 h-8 rounded-full bg-[#EFECE6] border-2 border-[#0A0A0B] z-10" />

              {/* Main Info Left Body */}
              <div className="flex-1 min-w-0 p-6 sm:p-8 pl-8 flex flex-col justify-between">
                <span className="m text-[10px] tracking-[0.1em] font-bold opacity-90">
                  {stub.num}
                </span>

                <div className="flex flex-col gap-2">
                  <span className="d text-2xl sm:text-4xl lg:text-[38px] leading-[0.95]">
                    {stub.place}
                  </span>
                  <span className="s text-base sm:text-xl lg:text-[22px] leading-[1.15] opacity-90">
                    {stub.desc}
                  </span>
                </div>
              </div>

              {/* Vertical Dashed Tear Line */}
              <div
                style={{ borderColor: stub.dashed }}
                className="w-0 border-l-2 border-dashed my-3.5"
              />

              {/* Right Ticket Stub: ADMIT ONE, Barcode, Serial Number */}
              <div className="w-[110px] sm:w-[150px] flex-none p-4 sm:p-6 flex flex-col justify-between items-stretch">
                <span className="m text-[9px] sm:text-[10px] tracking-[0.1em] font-bold text-center opacity-85">
                  ADMIT ONE
                </span>

                {/* Vertical Barcode Graphic */}
                <div
                  style={{
                    background: `repeating-linear-gradient(90deg, ${stub.barcode} 0 2px, transparent 2px 5px, ${stub.barcode} 5px 6px, transparent 6px 10px, ${stub.barcode} 10px 14px, transparent 14px 16px)`,
                  }}
                  className="h-14 sm:h-[72px] w-full my-auto"
                />

                <span className="m text-[9px] sm:text-[10px] tracking-[0.1em] font-bold text-center opacity-80">
                  {stub.no}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
