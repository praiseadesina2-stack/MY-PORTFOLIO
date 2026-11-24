'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import confetti from 'canvas-confetti';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolio';

export default function Hero() {
  const [clickedMascot, setClickedMascot] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  // Scroll-linked dynamic rotation for the cards fan
  const { scrollY } = useScroll();
  const cardScrollRot = useTransform(scrollY, [0, 500], [0, 20]);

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

  return (
    <section
      id="hero"
      className="relative min-h-[880px] lg:h-[880px] drafting-grid crosshair-corners overflow-hidden pt-24 pb-16 lg:py-0 select-none flex flex-col justify-between"
    >
      {/* 4 Corner Registration Marks */}
      <span className="m absolute left-6 top-[120px] text-xl font-bold text-neutral-400 pointer-events-none hidden lg:block">+</span>
      <span className="m absolute right-6 top-[120px] text-xl font-bold text-neutral-400 pointer-events-none hidden lg:block">+</span>
      <span className="m absolute left-6 top-[560px] text-xl font-bold text-neutral-400 pointer-events-none hidden lg:block">+</span>
      <span className="m absolute right-6 top-[560px] text-xl font-bold text-neutral-400 pointer-events-none hidden lg:block">+</span>

      {/* Top Metadata Row (Animated on Page Load) */}
      <motion.div
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1344px] mx-auto w-full px-4 lg:px-0 lg:absolute lg:top-[112px] lg:left-1/2 lg:-translate-x-1/2 flex flex-col sm:flex-row items-start justify-between gap-4 z-10"
      >
        <div className="d text-3xl sm:text-4xl lg:text-[40px] leading-[0.95] text-[#0A0A0B]">
          Welcome<br />to my
        </div>

        <div className="m hidden md:flex items-center gap-7 text-sm lg:text-base text-neutral-700 mt-2 font-medium">
          <span>/Frontend/</span>
          <span>/Backend/</span>
          <span>/Web/</span>
          <span>/Payments/</span>
        </div>

        <div className="flex flex-col items-start sm:items-end gap-1 font-mono text-[11px] tracking-[0.06em] text-neutral-800">
          <span>DEVELOPER / BUILDER</span>
          <span>CS UNDERGRAD · OTA, NG</span>
          <span className="d text-2xl lg:text-[32px] leading-none text-[#0A0A0B] mt-0.5">2026</span>
        </div>
      </motion.div>

      {/* Headline Stack with Offset Red Block, Echo Layer & Interactive Avatar 'O' */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-w-[1344px] mx-auto w-full px-4 lg:px-0 my-10 lg:my-0 lg:absolute lg:top-[236px] lg:left-1/2 lg:-translate-x-1/2 lg:h-[300px] flex flex-col items-center justify-center"
      >
        {/* Accent Red Rectangle Anchor: Dropdown load animation behind R/T/F */}
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          style={{ originY: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="absolute left-[26%] sm:left-[27%] lg:left-[352px] -top-6 w-28 sm:w-36 lg:w-[200px] h-full sm:h-[110%] lg:h-[340px] bg-[#E3242B] -z-10 pointer-events-none"
          aria-hidden="true"
        />

        {/* Outlined Stroke Echo Layer */}
        <div
          className="d hidden lg:block absolute left-[22px] top-[38px] text-[210px] leading-[0.9] text-outline-ink whitespace-nowrap pointer-events-none select-none z-0"
          aria-hidden="true"
        >
          PORTFOLIO
        </div>

        {/* Foreground Headline */}
        <h1 className="d relative m-0 flex items-center justify-between w-full text-[14vw] sm:text-[15vw] lg:text-[210px] leading-[0.9] font-normal z-10 text-[#0A0A0B]">
          <span>P</span>
          <span>O</span>
          <span>R</span>
          <span>T</span>
          <span>F</span>

          {/* Interactive 'O': Circular Avatar with Little Tilted Red Crown */}
          <span className="relative inline-flex items-center justify-center align-middle mx-1 lg:mx-0">
            
            {/* Little Tilted Red Crown Perched on Praise's Head */}
            <div className="absolute -top-5 -right-2 sm:-top-7 sm:-right-2 lg:-top-9 lg:right-1 z-30 pointer-events-none transform rotate-[16deg] filter drop-shadow-[2px_2px_0px_#0A0A0B]">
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
              className={`w-14 h-14 sm:w-24 sm:h-24 lg:w-[176px] lg:h-[176px] rounded-full bg-white border-4 sm:border-6 lg:border-[7px] border-[#0A0A0B] box-border relative flex items-center justify-center overflow-hidden cursor-pointer transition-transform duration-200 active:scale-95 ${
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
        <div className="h absolute right-4 lg:left-[760px] top-full lg:top-[276px] text-lg sm:text-2xl lg:text-[26px] -rotate-3 lg:-rotate-4 whitespace-nowrap text-[#0A0A0B] z-20">
          that&apos;s me, Praise :)
          <span className="m block text-[11px] text-neutral-500 mt-0.5 font-normal tracking-tight">
            (go on, click me)
          </span>
        </div>

        <div className="m hidden lg:block absolute left-0 top-[250px] text-[10px] tracking-[0.08em] font-bold text-neutral-600">
          PRAISE ADESINA
        </div>
      </motion.div>

      {/* Card Fan (Bottom Center Arc): transform-origin: 50% 560px with Scroll-Linked Rotation */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative lg:absolute lg:left-[360px] lg:right-[360px] lg:bottom-0 h-[250px] overflow-hidden my-6 lg:my-0 flex items-center justify-center"
      >
        {cards.map((card, idx) => {
          const isHovered = hoveredCard === idx;
          return (
            <motion.div
              key={card.num}
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                backgroundColor: card.bg,
                color: card.color,
                top: `${card.top}px`,
                transformOrigin: '50% 560px',
                rotate: card.rot,
                zIndex: isHovered ? 20 : idx + 1,
              }}
              animate={
                isHovered
                  ? { y: -24, scale: 1.05 }
                  : { y: 0, scale: 1 }
              }
              transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
              className="absolute left-[calc(50%-75px)] w-[150px] h-[210px] box-border p-3 border-2 border-[#0A0A0B] rounded-[14px] brutal-shadow flex flex-col justify-start gap-2.5 cursor-pointer select-none"
            >
              <span className="m text-[9px] tracking-[0.08em] font-bold opacity-80">
                {card.num}
              </span>
              <span className="d text-[22px] leading-[0.95]">
                {card.title}
              </span>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Editorial Bio Bottom-Left & Stacked CTAs Bottom-Right */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1344px] mx-auto w-full px-4 lg:px-0 lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:bottom-14 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 z-20 pointer-events-none"
      >
        <p className="s text-xl sm:text-2xl lg:text-[26px] leading-[1.15] text-[#0A0A0B] max-w-[340px] m-0 pointer-events-auto">
          Computer Science student at Covenant University — turning half-formed ideas into{' '}
          <span className="text-[#E3242B] underline decoration-2 decoration-[#0A0A0B]">
            shipped, working software.
          </span>
        </p>

        {/* Stacked CTAs Bottom-Right */}
        <div className="flex flex-col items-stretch gap-3 w-full sm:w-[210px] pointer-events-auto">
          <a
            href="#work"
            className="m brutal-btn brutal-btn-accent text-center"
          >
            SEE THE WORK ↓
          </a>
          <a
            href={`mailto:${PORTFOLIO_DATA.personal.links.email}`}
            className="m brutal-btn brutal-btn-paper text-center"
          >
            SAY HI ↗
          </a>
        </div>
      </motion.div>
    </section>
  );
}