'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import confetti from 'canvas-confetti';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolio';

export default function Hero() {
  const [clickedMascot, setClickedMascot] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  // Scroll-linked dynamic rotation for cards
  const { scrollY } = useScroll();
  const cardScrollRot = useTransform(scrollY, [0, 500], [0, 15]);

  const triggerConfetti = (e: React.MouseEvent) => {
    e.stopPropagation();
    setClickedMascot(true);
    confetti({
      particleCount: 110,
      spread: 85,
      origin: { y: 0.45 },
      colors: ['#E3242B', '#0A0A0B', '#FFFFFF', '#FFD700'],
    });
    setTimeout(() => setClickedMascot(false), 2000);
  };

  const cards = [
    { num: 'CARD 01', title: 'Paylance', bg: '#E3242B', color: '#FFFFFF', rot: -30, top: 70 },
    { num: 'CARD 02', title: 'OyaSpray', bg: '#FFFFFF', color: '#0A0A0B', rot: -15, top: 28 },
    { num: 'CARD 03', title: 'Campus Secure', bg: '#0A0A0B', color: '#FFFFFF', rot: 0, top: 6 },
    { num: 'CARD 04', title: 'NoteQuest', bg: '#E3242B', color: '#FFFFFF', rot: 15, top: 28 },
    { num: 'CARD 05', title: 'BBP Studio', bg: '#FFFFFF', color: '#0A0A0B', rot: 30, top: 70 },
  ];

  const mobileCards = [
    { num: 'CARD 01', title: 'Paylance', bg: '#E3242B', color: '#FFFFFF', rot: -22, top: 38 },
    { num: 'CARD 02', title: 'Campus Secure', bg: '#0A0A0B', color: '#FFFFFF', rot: 0, top: 10 },
    { num: 'CARD 03', title: 'OyaSpray', bg: '#FFFFFF', color: '#0A0A0B', rot: 22, top: 38 },
  ];

  return (
    <section
      id="hero"
      className="relative lg:h-screen lg:min-h-[760px] lg:max-h-[1080px] drafting-grid crosshair-corners overflow-hidden select-none"
    >
      {/* ==================== MOBILE / TABLET HERO VIEW (< lg) ==================== */}
      <div className="lg:hidden relative w-full pt-24 pb-8 px-4 sm:px-8 flex flex-col gap-6 z-10">
        {/* Top Metadata Row: Side-by-side, zero collision */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-start justify-between gap-3"
        >
          <div className="d text-[26px] sm:text-4xl leading-[0.95] text-[#0A0A0B]">
            WELCOME<br />TO MY
          </div>

          <div className="flex flex-col items-end text-right gap-0.5 font-mono text-[9px] sm:text-[11px] tracking-[0.06em] text-neutral-800">
            <span>DEVELOPER / BUILDER</span>
            <span>CS UNDERGRAD · OTA, NG</span>
            <span className="d text-[22px] sm:text-3xl leading-none text-[#0A0A0B] mt-0.5">
              2026
            </span>
          </div>
        </motion.div>

        {/* Stacked 2-Line Monumental PORTFOLIO Block matching mobile index.html */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative pt-2 pb-1"
        >
          {/* Accent Red Rectangle fitted cleanly behind the 2-line headline */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            style={{ originY: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
            className="absolute left-[24%] top-0 bottom-8 w-[26%] max-w-[130px] bg-[#E3242B] -z-10 pointer-events-none"
            aria-hidden="true"
          />

          <h1 className="d relative m-0 text-[21.5vw] sm:text-[108px] leading-[0.88] font-normal z-10 text-[#0A0A0B]">
            <span className="block">PORT</span>
            <span className="flex items-center">
              <span>F</span>
              <span className="relative inline-flex items-center justify-center mx-1">
                {/* Scaled Tilted Red Crown */}
                <div className="absolute -top-4 -right-1 sm:-top-6 sm:-right-1.5 z-30 pointer-events-none transform rotate-[16deg] filter drop-shadow-[1.5px_1.5px_0px_#0A0A0B]">
                  <svg
                    className="w-7 h-6 sm:w-10 sm:h-8"
                    viewBox="0 0 54 42"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4 36L8 10L21 24L27 4L33 24L46 10L50 36H4Z"
                      fill="#E3242B"
                      stroke="#0A0A0B"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <circle cx="8" cy="10" r="3.5" fill="#FFE500" stroke="#0A0A0B" strokeWidth="2" />
                    <circle cx="27" cy="4" r="4" fill="#FFE500" stroke="#0A0A0B" strokeWidth="2" />
                    <circle cx="46" cy="10" r="3.5" fill="#FFE500" stroke="#0A0A0B" strokeWidth="2" />
                    <path d="M6 36H48" stroke="#0A0A0B" strokeWidth="3" />
                  </svg>
                </div>

                <button
                  type="button"
                  onClick={triggerConfetti}
                  aria-label="Click Praise mascot for celebratory micro-interaction"
                  className={`w-[16.5vw] h-[16.5vw] min-w-[56px] min-h-[56px] max-w-[84px] max-h-[84px] rounded-full bg-white border-[5px] border-[#0A0A0B] box-border relative flex items-center justify-center overflow-hidden cursor-pointer transition-transform duration-200 active:scale-95 ${
                    clickedMascot ? 'rotate-12 scale-105' : ''
                  }`}
                >
                  <Image
                    src="/profile.png"
                    alt="Praise Adesina"
                    fill
                    priority
                    className="object-cover scale-105"
                  />
                </button>
              </span>
              <span>LIO</span>
            </span>
          </h1>

          {/* Handwritten Note tucked cleanly below headline */}
          <div className="flex justify-end mt-2 pr-1">
            <div className="h text-xl sm:text-2xl -rotate-3 text-[#0A0A0B] text-right leading-tight">
              that&apos;s me, Praise :)
              <span className="m block text-[10px] text-neutral-500 mt-0.5 font-normal tracking-tight">
                (go on, click me)
              </span>
            </div>
          </div>
        </motion.div>

        {/* Mobile 3-Card Fan Arc (Clean, centered, zero overlap) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[180px] sm:h-[205px] w-full overflow-hidden flex items-center justify-center"
        >
          {mobileCards.map((card, idx) => (
            <div
              key={card.num}
              style={{
                backgroundColor: card.bg,
                color: card.color,
                top: `${card.top}px`,
                transformOrigin: '50% 400px',
                transform: `rotate(${card.rot}deg)`,
                zIndex: idx === 1 ? 10 : idx + 1,
              }}
              className="absolute left-[calc(50%-58px)] sm:left-[calc(50%-68px)] w-[116px] h-[152px] sm:w-[136px] sm:h-[178px] box-border p-2.5 sm:p-3 border-2 border-[#0A0A0B] rounded-[12px] brutal-shadow flex flex-col justify-start gap-2 select-none"
            >
              <span className="m text-[8px] tracking-[0.08em] font-bold opacity-80">
                {card.num}
              </span>
              <span className="d text-[17px] sm:text-[20px] leading-[0.95]">
                {card.title}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Editorial Serif Bio */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="s text-[22px] sm:text-2xl leading-[1.2] text-[#0A0A0B] m-0"
        >
          Computer Science student at Covenant University — turning half-formed ideas into{' '}
          <span className="text-[#E3242B] underline decoration-2 decoration-[#0A0A0B]">
            shipped, working software.
          </span>
        </motion.p>

        {/* Side-by-Side Brutalist Pill CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-2 gap-3"
        >
          <a
            href="#work"
            className="m brutal-btn brutal-btn-accent text-center text-[11px] py-3.5 px-3"
          >
            SEE THE WORK ↓
          </a>
          <a
            href={`mailto:${PORTFOLIO_DATA.personal.links.email}`}
            className="m brutal-btn brutal-btn-paper text-center text-[11px] py-3.5 px-3"
          >
            SAY HI ↗
          </a>
        </motion.div>
      </div>

      {/* ==================== DESKTOP HERO VIEW (>= lg, UNCHANGED) ==================== */}
      <div className="hidden lg:block w-full h-full relative">
        {/* 4 Corner Registration Marks */}
        <span className="m absolute left-6 top-[120px] text-xl font-bold text-neutral-400 pointer-events-none">+</span>
        <span className="m absolute right-6 top-[120px] text-xl font-bold text-neutral-400 pointer-events-none">+</span>
        <span className="m absolute left-6 top-[560px] text-xl font-bold text-neutral-400 pointer-events-none">+</span>
        <span className="m absolute right-6 top-[560px] text-xl font-bold text-neutral-400 pointer-events-none">+</span>

        {/* Top Metadata Row: Centered cleanly using left-12 right-12 max-w-[1344px] mx-auto */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-[104px] left-12 right-12 max-w-[1344px] mx-auto flex flex-row items-start justify-between gap-4 z-10"
        >
          <div className="d text-[40px] leading-[0.95] text-[#0A0A0B]">
            WELCOME<br />TO MY
          </div>

          <div className="m flex items-center gap-7 text-[13px] text-neutral-700 mt-2 font-medium">
            <span>/Frontend/</span>
            <span>/Backend/</span>
            <span>/Web/</span>
            <span>/Payments/</span>
          </div>

          <div className="flex flex-col items-end gap-1 font-mono text-[11px] tracking-[0.06em] text-neutral-800">
            <span>DEVELOPER / BUILDER</span>
            <span>CS UNDERGRAD · OTA, NG</span>
            <span className="d text-[32px] leading-none text-[#0A0A0B] mt-0.5">2026</span>
          </div>
        </motion.div>

        {/* Headline Stack: Exact coordinates from index.html (top: 220px, left/right margins auto) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-[220px] left-12 right-12 max-w-[1344px] mx-auto h-[300px] z-10"
        >
          {/* Accent Red Rectangle Anchor: Smooth Dropdown Curtain animation */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            style={{ originY: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="absolute left-[352px] -top-6 w-[200px] h-[340px] bg-[#E3242B] -z-10 pointer-events-none"
            aria-hidden="true"
          />

          {/* Outlined Stroke Echo Layer */}
          <div
            className="d absolute left-[22px] top-[38px] text-[210px] leading-[0.9] text-outline-ink whitespace-nowrap pointer-events-none select-none z-0"
            aria-hidden="true"
          >
            PORTFOLIO
          </div>

          {/* Foreground Headline */}
          <h1 className="d relative m-0 flex items-center justify-between w-full text-[210px] leading-[0.9] font-normal z-10 text-[#0A0A0B]">
            <span>P</span>
            <span>O</span>
            <span>R</span>
            <span>T</span>
            <span>F</span>

            {/* Interactive 'O': Circular Avatar with Little Tilted Red Crown */}
            <span className="relative inline-flex items-center justify-center align-middle mx-0">
              {/* Little Tilted Red Crown Perched on Praise's Head */}
              <div className="absolute -top-9 right-1 z-30 pointer-events-none transform rotate-[16deg] filter drop-shadow-[2px_2px_0px_#0A0A0B]">
                <svg width="48" height="38" viewBox="0 0 54 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M4 36L8 10L21 24L27 4L33 24L46 10L50 36H4Z"
                    fill="#E3242B"
                    stroke="#0A0A0B"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <circle cx="8" cy="10" r="3.5" fill="#FFE500" stroke="#0A0A0B" strokeWidth="2" />
                  <circle cx="27" cy="4" r="4" fill="#FFE500" stroke="#0A0A0B" strokeWidth="2" />
                  <circle cx="46" cy="10" r="3.5" fill="#FFE500" stroke="#0A0A0B" strokeWidth="2" />
                  <path d="M6 36H48" stroke="#0A0A0B" strokeWidth="3" />
                </svg>
              </div>

              <button
                type="button"
                onClick={triggerConfetti}
                aria-label="Click Praise mascot for celebratory micro-interaction"
                className={`w-[176px] h-[176px] rounded-full bg-white border-[7px] border-[#0A0A0B] box-border relative flex items-center justify-center overflow-hidden cursor-pointer transition-transform duration-200 active:scale-95 ${
                  clickedMascot ? 'rotate-12 scale-105' : 'hover:scale-105'
                }`}
              >
                <Image
                  src="/profile.png"
                  alt="Praise Adesina"
                  fill
                  priority
                  className="object-cover scale-105 group-hover:scale-115 transition-transform"
                />
              </button>
            </span>

            <span>L</span>
            <span>I</span>
            <span>O</span>
          </h1>

          {/* Handwritten Note Below with Caveat font */}
          <div className="h absolute left-[760px] top-[276px] text-[26px] -rotate-4 whitespace-nowrap text-[#0A0A0B] z-20">
            that&apos;s me, Praise :)
            <span className="m block text-[11px] text-neutral-500 mt-0.5 font-normal tracking-tight">
              (go on, click me)
            </span>
          </div>

          <div className="m absolute left-0 top-[250px] text-[10px] tracking-[0.08em] font-bold text-neutral-600">
            PRAISE ADESINA
          </div>
        </motion.div>

        {/* Card Fan (Bottom Center Arc): Sits flush at bottom edge with ZERO gap underneath */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-0 right-0 bottom-0 h-[240px] overflow-hidden flex items-center justify-center z-10 pointer-events-auto"
        >
          <div className="relative w-full max-w-[600px] h-full flex items-center justify-center">
            {cards.map((card, idx) => {
              const isHovered = hoveredCard === idx;
              return (
                <div
                  key={card.num}
                  onMouseEnter={() => setHoveredCard(idx)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{
                    backgroundColor: card.bg,
                    color: card.color,
                    top: `${card.top + 16}px`,
                    transformOrigin: '50% 560px',
                    transform: isHovered
                      ? `rotate(${card.rot}deg) translateY(-24px) scale(1.05)`
                      : `rotate(${card.rot}deg)`,
                    zIndex: isHovered ? 25 : idx + 1,
                    transition: 'transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.2s ease',
                  }}
                  className="absolute left-[calc(50%-75px)] w-[150px] h-[210px] box-border p-3 border-2 border-[#0A0A0B] rounded-[14px] brutal-shadow flex flex-col justify-start gap-2.5 cursor-pointer select-none"
                >
                  <span className="m text-[9px] tracking-[0.08em] font-bold opacity-80">
                    {card.num}
                  </span>
                  <span className="d text-[22px] leading-[0.95]">
                    {card.title}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Editorial Bio Bottom-Left (width: 340px, bottom: 44px, left: 48px) matching index.html */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-12 bottom-10 max-w-[340px] z-20 pointer-events-auto"
        >
          <p className="s text-[26px] leading-[1.15] text-[#0A0A0B] m-0">
            Computer Science student at Covenant University — turning half-formed ideas into{' '}
            <span className="text-[#E3242B] underline decoration-2 decoration-[#0A0A0B]">
              shipped, working software.
            </span>
          </p>
        </motion.div>

        {/* Stacked CTAs Bottom-Right (width: 210px, bottom: 44px, right: 48px) matching index.html */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="absolute right-12 bottom-10 w-[210px] z-20 pointer-events-auto flex flex-col gap-3"
        >
          <a
            href="#work"
            className="m brutal-btn brutal-btn-accent text-center text-xs py-3"
          >
            SEE THE WORK ↓
          </a>
          <a
            href={`mailto:${PORTFOLIO_DATA.personal.links.email}`}
            className="m brutal-btn brutal-btn-paper text-center text-xs py-3"
          >
            SAY HI ↗
          </a>
        </motion.div>
      </div>
    </section>
  );
}
