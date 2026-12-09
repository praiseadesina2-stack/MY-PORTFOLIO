'use client';

import React from 'react';

export default function Wins() {
  const stubs = [
    {
      num: 'WIN 01 · 2026',
      badge: '700,000 GRANT',
      place: 'Winner',
      title: "Open Payments Hackathon 2026 · People's Choice",
      desc: "Paylance (for visually impaired people) — 700,000 grant, 1st Place & People's Choice Award",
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
      badge: 'VERIFIED',
      place: '2nd place',
      title: 'Interledger Hackathon (CU-NextGen)',
      desc: 'Paylance for Freelancers — 4-person team, cross-border escrow & AI milestone verification',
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
      badge: 'VERIFIED',
      place: '3rd Runner-Up',
      title: 'Kora Hackathon 2.0',
      desc: 'Afrizend — Pan-African freelance marketplace on Kora API with virtual wallets & dynamic FX',
      no: 'NO. 0003',
      bg: '#FFFFFF',
      color: '#0A0A0B',
      shadow: '#0A0A0B',
      rot: '1.5deg',
      dashed: '#0A0A0B',
      barcode: '#43434bff',
    },
    {
      num: 'WIN 04 · 2025',
      badge: 'VERIFIED',
      place: 'Finalist',
      title: 'Bank of America / SEO Africa',
      desc: 'Pan-African Technical Fellowship & Scholar Selection in High-Performance Technology',
      no: 'NO. 0004',
      bg: '#FFFFFF',
      color: '#0A0A0B',
      shadow: '#E3242B',
      rot: '-1.0deg',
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

              {/* Main Ticket Area */}
              <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between relative">
                <div className="flex items-center justify-between gap-2">
                  <span className="m text-[10px] tracking-[0.08em] font-bold opacity-80 uppercase">
                    {stub.num}
                  </span>
                  <span className="m text-[9px] tracking-widest font-bold px-2 py-0.5 border border-current rounded whitespace-nowrap">
                    {stub.badge}
                  </span>
                </div>

                <div>
                  <div className="d text-3xl sm:text-4xl lg:text-[44px] leading-none mb-1">
                    {stub.place}
                  </div>
                  <div className="m text-xs sm:text-[13px] font-bold opacity-90 leading-tight">
                    {stub.title}
                  </div>
                </div>

                <div className="m text-xs opacity-75 line-clamp-2 leading-[1.4]">
                  {stub.desc}
                </div>
              </div>

              {/* Dashed Tear Line */}
              <div
                style={{ borderColor: stub.dashed }}
                className="w-0 border-r-2 border-dashed opacity-50 relative my-3"
              />

              {/* Tear-Off Stub with Barcode */}
              <div className="w-[85px] sm:w-[100px] flex-none p-4 flex flex-col justify-between items-center text-center">
                <span className="m text-[8px] sm:text-[9px] font-bold tracking-[0.08em] opacity-80">
                  {stub.no}
                </span>

                {/* Repeating Linear-Gradient Barcode */}
                <div
                  style={{
                    backgroundImage: `repeating-linear-gradient(90deg, ${stub.barcode} 0 2px, transparent 2px 4px, ${stub.barcode} 4px 5px, transparent 5px 8px, ${stub.barcode} 8px 11px, transparent 11px 13px)`,
                  }}
                  className="w-12 sm:w-14 h-16 opacity-85"
                />

                <span className="m text-[7px] font-bold tracking-widest opacity-60">
                  ADMIT ONE
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
