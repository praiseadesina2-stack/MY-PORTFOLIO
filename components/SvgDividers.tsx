import React from 'react';

/**
 * Custom SVG Jagged / Torn Paper Dividers
 * Seamless edge transitions between Paper (#EFECE6), Ink (#0A0A0B), and Accent (#E3242B)
 */

interface DividerProps {
  className?: string;
  fillColor?: string;
}

export function TornEdgeTop({ className = '', fillColor = '#0A0A0B' }: DividerProps) {
  return (
    <div className={`w-full overflow-hidden leading-none pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 64"
        preserveAspectRatio="none"
        className="w-full h-8 md:h-14 block"
        style={{ fill: fillColor }}
      >
        <path d="M0,64 L0,22 Q35,8 70,26 Q115,44 150,18 Q190,4 230,28 Q275,48 310,16 Q350,2 390,24 Q435,46 470,14 Q510,5 550,26 Q595,45 630,19 Q670,4 710,25 Q755,47 790,15 Q830,3 870,27 Q915,46 950,17 Q990,5 1030,26 Q1075,48 1110,18 Q1155,5 1200,24 L1200,64 Z" />
      </svg>
    </div>
  );
}

export function TornEdgeBottom({ className = '', fillColor = '#0A0A0B' }: DividerProps) {
  return (
    <div className={`w-full overflow-hidden leading-none pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 64"
        preserveAspectRatio="none"
        className="w-full h-8 md:h-14 block"
        style={{ fill: fillColor }}
      >
        <path d="M0,0 L0,42 Q35,56 70,38 Q115,20 150,46 Q190,60 230,36 Q275,16 310,48 Q350,62 390,40 Q435,18 470,50 Q510,59 550,38 Q595,19 630,45 Q670,60 710,39 Q755,17 790,49 Q830,61 870,37 Q915,18 950,47 Q990,59 1030,38 Q1075,16 1110,46 Q1155,59 1200,40 L1200,0 Z" />
      </svg>
    </div>
  );
}

export function RippedPaperRibbonDivider() {
  return (
    <div className="relative w-full py-4 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="h-2 w-full bg-[#0A0A0B] opacity-10 border-t border-b border-black/20" />
    </div>
  );
}

