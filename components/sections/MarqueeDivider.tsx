'use client';

import React from 'react';

export default function MarqueeDivider() {
  const marqueeItems = [
    { text: 'Build.', outline: false },
    { text: 'Ship.', outline: true },
    { text: 'Repeat.', outline: false },
  ];

  return (
    <section className="relative h-[250px] bg-[#EFECE6] overflow-hidden select-none">
      
      {/* Black Ribbon with Exact Ripped Paper Polygon Clip-Path */}
      <div
        style={{
          clipPath:
            'polygon(0 10%,3% 2%,6% 11%,9% 3%,12% 12%,15% 2%,18% 10%,21% 3%,24% 11%,27% 2%,30% 10%,33% 3%,36% 12%,39% 2%,42% 10%,45% 3%,48% 11%,51% 2%,54% 10%,57% 3%,60% 12%,63% 2%,66% 10%,69% 3%,72% 11%,75% 2%,78% 10%,81% 3%,84% 12%,87% 2%,90% 10%,93% 3%,96% 11%,100% 4%,100% 92%,96% 98%,92% 90%,88% 98%,84% 91%,80% 99%,76% 90%,72% 98%,68% 91%,64% 99%,60% 90%,56% 98%,52% 91%,48% 99%,44% 90%,40% 98%,36% 91%,32% 99%,28% 90%,24% 98%,20% 91%,16% 99%,12% 90%,8% 98%,4% 91%,0 97%)',
        }}
        className="absolute -left-10 -right-10 top-[50px] h-[150px] bg-[#0A0A0B] -rotate-2 flex items-center overflow-hidden z-10"
      >
        <div className="flex whitespace-nowrap animate-marquee">
          {/* Loop 1 */}
          <div className="flex items-center gap-12 px-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <React.Fragment key={i}>
                <span className="d text-5xl md:text-[96px] text-[#EFECE6] leading-none">
                  Build.
                </span>
                <span className="d text-5xl md:text-[96px] text-outline-paper leading-none">
                  Ship.
                </span>
                <span className="d text-5xl md:text-[96px] text-[#EFECE6] leading-none">
                  Repeat.
                </span>
                <svg
                  width="54"
                  height="54"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="flex-shrink-0"
                >
                  <path
                    d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5Z"
                    fill="#E3242B"
                  />
                </svg>
              </React.Fragment>
            ))}
          </div>

          {/* Loop 2 */}
          <div className="flex items-center gap-12 px-6" aria-hidden="true">
            {Array.from({ length: 4 }).map((_, i) => (
              <React.Fragment key={`dup-${i}`}>
                <span className="d text-5xl md:text-[96px] text-[#EFECE6] leading-none">
                  Build.
                </span>
                <span className="d text-5xl md:text-[96px] text-outline-paper leading-none">
                  Ship.
                </span>
                <span className="d text-5xl md:text-[96px] text-[#EFECE6] leading-none">
                  Repeat.
                </span>
                <svg
                  width="54"
                  height="54"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="flex-shrink-0"
                >
                  <path
                    d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5Z"
                    fill="#E3242B"
                  />
                </svg>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Die-Cut White Bordered Sticker Overlapping Marquee */}
      <div className="absolute left-1/2 -translate-x-1/2 md:left-[620px] md:translate-x-0 top-[22px] w-[180px] h-[180px] md:w-[200px] md:h-[200px] -rotate-6 bg-[#EFECE6] border-[6px] border-white outline outline-[3px] outline-[#E3242B] rounded-[36px] shadow-2xl flex flex-col items-center justify-center p-4 z-20 pointer-events-none">
        <span className="d text-2xl font-bold text-[#0A0A0B]">PA</span>
        <span className="m text-[10px] tracking-wider text-center text-neutral-600 mt-1 uppercase font-bold leading-tight">
          HANDCRAFTED<br />IN LAGOS
        </span>
      </div>

      {/* Handwritten Certified Tag */}
      <div className="h hidden md:block absolute left-[790px] top-[32px] px-3 py-1.5 bg-white border-2 border-[#0A0A0B] rounded-[10px] text-xl rotate-[5deg] z-30 pointer-events-none shadow-md">
        certified builder ✓
      </div>
    </section>
  );
}
