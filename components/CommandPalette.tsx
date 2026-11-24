'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, ArrowRight, Copy, Check, ExternalLink, Sparkles, Terminal, X, CornerDownLeft } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const fireConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#E3242B', '#0A0A0B', '#FFFFFF'],
    });
    onClose();
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.links.email);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      onClose();
    }, 1200);
  };

  const navigateTo = (id: string) => {
    onClose();
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 90;
      const elPosition = el.getBoundingClientRect().top;
      const offsetPosition = elPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  if (!isOpen) return null;

  const navItems = [
    { id: 'about', label: '01 / ABOUT', desc: 'Background, Covenant CS GPA, and Core Skills' },
    { id: 'work', label: '02 / WORK', desc: 'Paylance, Afrizend, MyNoteQuest & Shipped Systems' },
    { id: 'toolkit', label: '03 / TOOLKIT', desc: 'Interactive 3D Tech Stack & Framework Matrix' },
    { id: 'code', label: '04 / CODE', desc: 'GitHub Heatmap, Contributions & Pinned Repos' },
    { id: 'wins', label: '05 / WINS', desc: 'Trophy Shelf, Ticket Stubs & Hackathon Honors' },
    { id: 'timeline', label: '06 / TIMELINE', desc: 'Chronology, Codveda Internship & What’s Next' },
  ];

  const filteredNav = navItems.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.desc.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-20 md:pt-28 px-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#EFECE6] border-2 border-[#0A0A0B] brutal-shadow-lg rounded-sm overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Search Bar */}
        <div className="flex items-center gap-3 px-4 py-3 border-b-2 border-[#0A0A0B] bg-white">
          <Search size={18} className="text-[#0A0A0B]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or jump to section..."
            className="w-full bg-transparent font-mono text-sm text-[#0A0A0B] placeholder:text-neutral-500 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 hover:bg-neutral-100 rounded border border-neutral-300 text-neutral-600"
            title="Close (Esc)"
          >
            <X size={16} />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-4">
          {/* Navigation Section */}
          <div>
            <div className="px-3 py-1 font-mono text-[10px] uppercase font-bold text-neutral-500 tracking-wider">
              Sections
            </div>
            <div className="space-y-1 mt-1">
              {filteredNav.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className="w-full text-left flex items-center justify-between p-2.5 hover:bg-white hover:border-[#0A0A0B] border border-transparent rounded transition-all group"
                >
                  <div>
                    <div className="font-mono text-xs font-bold text-[#0A0A0B] group-hover:text-[#E3242B] flex items-center gap-2">
                      <span>{item.label}</span>
                    </div>
                    <div className="font-sans text-[11px] text-neutral-600 mt-0.5">
                      {item.desc}
                    </div>
                  </div>
                  <ArrowRight size={14} className="text-neutral-400 group-hover:text-[#E3242B] group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
              {filteredNav.length === 0 && (
                <div className="p-3 text-xs font-mono text-neutral-500">
                  No matching sections found.
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="pt-2 border-t border-[#0A0A0B]/10">
            <div className="px-3 py-1 font-mono text-[10px] uppercase font-bold text-neutral-500 tracking-wider">
              Quick Actions
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-1">
              <button
                onClick={copyEmail}
                className="flex items-center gap-2 p-2.5 bg-white border border-[#0A0A0B]/20 hover:border-[#0A0A0B] hover:brutal-shadow rounded text-left transition-all group"
              >
                {copied ? <Check size={15} className="text-emerald-600" /> : <Copy size={15} className="text-[#0A0A0B]" />}
                <div className="overflow-hidden">
                  <div className="font-mono text-xs font-bold text-[#0A0A0B]">
                    {copied ? 'Copied to Clipboard!' : 'Copy Direct Email'}
                  </div>
                  <div className="text-[10px] text-neutral-500 truncate">{PORTFOLIO_DATA.personal.links.email}</div>
                </div>
              </button>

              <button
                onClick={fireConfetti}
                className="flex items-center gap-2 p-2.5 bg-white border border-[#0A0A0B]/20 hover:border-[#0A0A0B] hover:brutal-shadow rounded text-left transition-all group"
              >
                <Sparkles size={15} className="text-[#E3242B]" />
                <div>
                  <div className="font-mono text-xs font-bold text-[#0A0A0B]">Trigger Celebration</div>
                  <div className="text-[10px] text-neutral-500">Launch confetti cannons</div>
                </div>
              </button>

              <a
                href={PORTFOLIO_DATA.personal.links.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-2.5 bg-white border border-[#0A0A0B]/20 hover:border-[#0A0A0B] hover:brutal-shadow rounded text-left transition-all group"
              >
                <div>
                  <div className="font-mono text-xs font-bold text-[#0A0A0B]">GitHub Repositories</div>
                  <div className="text-[10px] text-neutral-500">@praiseadesina2-stack</div>
                </div>
                <ExternalLink size={13} className="text-neutral-400 group-hover:text-[#0A0A0B]" />
              </a>

              <a
                href={PORTFOLIO_DATA.personal.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-2.5 bg-white border border-[#0A0A0B]/20 hover:border-[#0A0A0B] hover:brutal-shadow rounded text-left transition-all group"
              >
                <div>
                  <div className="font-mono text-xs font-bold text-[#0A0A0B]">LinkedIn Network</div>
                  <div className="text-[10px] text-neutral-500">Praise Adesina</div>
                </div>
                <ExternalLink size={13} className="text-neutral-400 group-hover:text-[#0A0A0B]" />
              </a>
            </div>
          </div>
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2 border-t-2 border-[#0A0A0B] bg-[#E5E1D8] flex items-center justify-between text-[11px] font-mono text-neutral-600">
          <span>Navigate with mouse or keyboard</span>
          <div className="flex items-center gap-2">
            <span className="bg-white px-1.5 py-0.5 border border-[#0A0A0B] text-[10px] font-bold">ESC</span>
            <span>to close</span>
          </div>
        </div>
      </div>
    </div>
  );
}
