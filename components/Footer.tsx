'use client';

import React, { useState, useEffect } from 'react';
import { Copy, Check, ArrowUpRight, Send, Clock } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [lagosTime, setLagosTime] = useState('');

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  // Live Lagos Time Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Africa/Lagos',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setLagosTime(now.toLocaleTimeString('en-US', options));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.links.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    // Direct mailto transmission fallback
    const subject = encodeURIComponent(`Portfolio Transmission from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.open(`mailto:${PORTFOLIO_DATA.personal.links.email}?subject=${subject}&body=${body}`);

    setSent(true);
    setTimeout(() => {
      setSent(false);
      setName('');
      setEmail('');
      setMessage('');
    }, 4000);
  };

  return (
    <footer className="relative bg-[#0A0A0B] text-white pt-20 pb-12 px-4 md:px-8 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Massive Call To Action Headline & Direct Contact Form (Beside it) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-14 pb-12 border-b border-neutral-800">
          
          {/* Left Side: Headline */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#E3242B] uppercase tracking-widest mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E3242B] animate-ping" />
              <span>LET&apos;S TALK CODE, PROTOCOLS &amp; STARTUPS</span>
            </div>

            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white leading-tight">
              LET&apos;S BUILD SOMETHING <span className="font-serif-italic text-[#E3242B] font-normal lowercase">unforgettable.</span>
            </h2>

            <p className="font-mono text-xs sm:text-sm text-neutral-400 mt-6 max-w-lg leading-relaxed">
              Have an ambitious product to launch, a protocol to integrate, or an engineering role to fill? Send a transmission directly through this terminal.
            </p>
          </div>

          {/* Right Side: Quick Contact Form (Beside Headline) */}
          <div className="lg:col-span-5 w-full bg-[#141416] border-2 border-white/20 rounded-xl p-5 md:p-6 shadow-[6px_6px_0px_#E3242B]">
            <div className="font-mono text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center justify-between">
              <span>DIRECT DISPATCH TERMINAL</span>
              <span className="text-[#E3242B]">● LIVE</span>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3 font-mono text-xs">
              <div>
                <label className="block text-neutral-400 text-[10px] uppercase font-bold mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Turing"
                  className="w-full px-3 py-2 bg-[#0A0A0B] border border-neutral-700 rounded text-white focus:outline-none focus:border-[#E3242B] transition-colors"
                />
              </div>

              <div>
                <label className="block text-neutral-400 text-[10px] uppercase font-bold mb-1">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@protocol.xyz"
                  className="w-full px-3 py-2 bg-[#0A0A0B] border border-neutral-700 rounded text-white focus:outline-none focus:border-[#E3242B] transition-colors"
                />
              </div>

              <div>
                <label className="block text-neutral-400 text-[10px] uppercase font-bold mb-1">
                  Your Message
                </label>
                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your idea, timeline, or stack..."
                  className="w-full px-3 py-2 bg-[#0A0A0B] border border-neutral-700 rounded text-white focus:outline-none focus:border-[#E3242B] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="mt-1 w-full py-2.5 px-4 bg-[#E3242B] text-white font-bold rounded flex items-center justify-center gap-2 border-2 border-[#0A0A0B] shadow-[2px_2px_0px_#FFFFFF] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
              >
                {sent ? (
                  <>
                    <Check size={14} />
                    <span>TRANSMISSION SENT ✓</span>
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    <span>SEND MESSAGE ↗</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

        {/* Email & Contact Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-center">
          
          {/* Big One-Click Copy Email Pill */}
          <div className="lg:col-span-8">
            <div className="font-mono text-xs font-bold text-neutral-400 uppercase tracking-wider mb-3">
              Direct Transmission Channel
            </div>

            <button
              onClick={copyEmail}
              className="w-full sm:w-auto inline-flex items-center justify-between gap-4 p-4 md:p-5 bg-[#141416] border-2 border-white/80 brutal-shadow-white rounded-md hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all group text-left cursor-pointer"
            >
              <div>
                <div className="font-mono text-xs text-neutral-400 group-hover:text-[#E3242B] transition-colors">
                  {copied ? '✓ COPIED TO CLIPBOARD' : 'CLICK TO COPY EMAIL'}
                </div>
                <div className="font-display text-lg sm:text-2xl text-white tracking-tight mt-0.5">
                  {PORTFOLIO_DATA.personal.links.email}
                </div>
              </div>

              <div className="w-10 h-10 rounded-full bg-white text-[#0A0A0B] flex items-center justify-center flex-shrink-0 group-hover:bg-[#E3242B] group-hover:text-white transition-colors">
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </div>
            </button>
          </div>

          {/* Network Channels Grid */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
            <div className="font-mono text-xs font-bold text-neutral-400 uppercase tracking-wider">
              Network Channels
            </div>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={PORTFOLIO_DATA.personal.links.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 bg-[#141416] border border-neutral-800 rounded font-mono text-xs font-bold text-white hover:border-[#E3242B] hover:text-[#E3242B] transition-all"
              >
                <span>GITHUB</span>
                <ArrowUpRight size={14} />
              </a>

              <a
                href={PORTFOLIO_DATA.personal.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 bg-[#141416] border border-neutral-800 rounded font-mono text-xs font-bold text-white hover:border-[#E3242B] hover:text-[#E3242B] transition-all"
              >
                <span>LINKEDIN</span>
                <ArrowUpRight size={14} />
              </a>

              <a
                href={PORTFOLIO_DATA.personal.links.x}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 bg-[#141416] border border-neutral-800 rounded font-mono text-xs font-bold text-white hover:border-[#E3242B] hover:text-[#E3242B] transition-all"
              >
                <span>X / TWITTER</span>
                <ArrowUpRight size={14} />
              </a>

              <a
                href={PORTFOLIO_DATA.personal.links.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 bg-[#141416] border border-neutral-800 rounded font-mono text-xs font-bold text-white hover:border-[#E3242B] hover:text-[#E3242B] transition-all"
              >
                <span>WHATSAPP</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Telemetry, Lagos Clock & Copyright */}
        <div className="pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-neutral-400">
          
          {/* Lagos Time Live */}
          <div className="flex items-center gap-2">
            <Clock size={14} className="text-[#E3242B]" />
            <span>LAGOS WAT: {lagosTime || '01:00 AM'}</span>
            <span className="text-neutral-600">·</span>
            <span>6.6726° N, 3.1612° E</span>
          </div>

          {/* Copyright */}
          <div>
            © 2026 PRAISE ADESINA. HANDCRAFTED WITH HIGH FRAME-RATE EDITORIAL RIGOR.
          </div>

        </div>

      </div>
    </footer>
  );
}