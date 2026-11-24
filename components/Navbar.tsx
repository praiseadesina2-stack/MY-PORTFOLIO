'use client';

import React, { useState, useEffect } from 'react';
import CommandPalette from './CommandPalette';

const NAV_LINKS = [
  { id: 'about', label: '/ABOUT/' },
  { id: 'work', label: '/WORK/' },
  { id: 'toolkit', label: '/TOOLKIT/' },
  { id: 'code', label: '/CODE/' },
  { id: 'wins', label: '/WINS/' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('about');
  const [cmdOpen, setCmdOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: 0.1,
      }
    );

    const sections = ['about', 'work', 'toolkit', 'code', 'wins'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <header className="fixed top-6 left-4 right-4 md:left-12 md:right-12 z-50 flex items-center justify-between pointer-events-none">
        
        {/* Left Pill: Monogram PA + Praise Adesina / PRAISETECH */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="pointer-events-auto flex items-center gap-2.5 p-1.5 md:p-2 pr-4 bg-[#EFECE6] border-2 border-[#0A0A0B] rounded-full brutal-shadow hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all group"
        >
          <div className="w-8 h-8 md:w-9 md:h-9 rounded-full overflow-hidden border-2 border-[#0A0A0B] bg-[#0A0A0B] flex-shrink-0">
            <img
              src="/profile.png"
              alt="Praise Adesina"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="d text-xs md:text-[13px] leading-none text-[#0A0A0B]">
              Praise Adesina
            </span>
            <span className="m text-[8px] md:text-[9px] tracking-[0.08em] text-neutral-500 font-bold">
              PRAISETECH
            </span>
          </div>
        </a>

        {/* Center Pill: Desktop Nav Links */}
        <nav
          aria-label="Section Navigation"
          className="pointer-events-auto hidden md:flex items-center gap-1 p-1.5 bg-[#EFECE6] border-2 border-[#0A0A0B] rounded-full brutal-shadow"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`m text-[11px] font-bold px-4 py-2 rounded-full transition-all duration-150 ${
                  isActive
                    ? 'bg-[#E3242B] text-white shadow-sm'
                    : 'text-[#0A0A0B] hover:text-[#E3242B]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right Cluster: Collab Status, ⌘K, Mobile Toggle */}
        <div className="pointer-events-auto flex items-center gap-2 md:gap-2.5">
          
          {/* Open to Collabs Pill */}
          <div className="hidden lg:flex items-center gap-2 px-4 py-2.5 bg-[#EFECE6] border-2 border-[#0A0A0B] rounded-full brutal-shadow font-mono text-[10px] font-bold tracking-[0.06em] text-[#0A0A0B]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16A34A] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#16A34A]" />
            </span>
            <span>OPEN TO COLLABS</span>
          </div>

          {/* ⌘K Hotkey Button */}
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            className="m px-3 py-2 md:px-3.5 md:py-2.5 bg-[#EFECE6] border-2 border-[#0A0A0B] rounded-full brutal-shadow text-[10px] md:text-xs font-bold hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
            title="Open Command Palette (⌘K)"
          >
            ⌘K
          </button>

          {/* Mobile Red Circular Button with 2 White Lines */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="md:hidden w-10 h-10 rounded-full bg-[#E3242B] border-2 border-[#0A0A0B] brutal-shadow flex flex-col items-center justify-center gap-1 cursor-pointer hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
          >
            <span className="w-4 h-0.5 bg-white rounded-full" />
            <span className="w-4 h-0.5 bg-white rounded-full" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden flex flex-col justify-end"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-full bg-[#EFECE6] border-t-4 border-[#0A0A0B] p-6 pb-10 space-y-4 animate-in slide-in-from-bottom duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b-2 border-[#0A0A0B] pb-3">
              <span className="m text-xs font-bold uppercase tracking-wider text-neutral-600">
                NAVIGATION
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-8 h-8 rounded-full border border-[#0A0A0B] flex items-center justify-center bg-white font-bold text-xs"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className={`flex items-center justify-between px-4 py-3 rounded-full border-2 border-[#0A0A0B] font-mono text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-[#E3242B] text-white brutal-shadow'
                        : 'bg-white text-[#0A0A0B]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span>↗</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Command Palette */}
      <CommandPalette isOpen={cmdOpen} onClose={() => setCmdOpen(false)} />
    </>
  );
}
