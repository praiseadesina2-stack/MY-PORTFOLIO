import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import confetti from 'canvas-confetti';
import { Mail, MapPin, Send, Check, Copy, ArrowUpRight, Sparkles } from 'lucide-react';

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);

    try {
      await emailjs.sendForm(
        'service_y0oy1e8',
        'template_gk9genb',
        e.target,
        'YGqUVfHKvv3okl2Bu'
      );

      confetti({ 
        particleCount: 160, 
        spread: 80, 
        origin: { y: 0.6 },
        colors: ['#FF2D7B', '#ffffff', '#00F0FF', '#FF0055']
      });
      setFeedback({ type: 'success', text: 'Message delivered. Praise will respond shortly.' });
      e.target.reset();
    } catch (error) {
      console.error(error);
      setFeedback({ type: 'error', text: 'Unable to send message directly. Please write directly to praiseadesina2@gmail.com' });
    } finally {
      setLoading(false);
      setTimeout(() => setFeedback(null), 6000);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText('praiseadesina2@gmail.com');
    setCopied(true);
    confetti({ 
      particleCount: 90, 
      spread: 70, 
      origin: { y: 0.6 },
      colors: ['#FF2D7B', '#ffffff']
    });
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div 
      style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
        gap: '48px',
        alignItems: 'start'
      }}
    >
      {/* Left Column: Direct Inquiries */}
      <div>
        <div className="section-eyebrow">
          <Sparkles size={14} />
          INITIATE CONTACT // COLLABORATION
        </div>
        <h3 
          style={{ 
            fontFamily: 'var(--font-display)', 
            fontSize: 'clamp(2.2rem, 4vw, 3.8rem)', 
            fontWeight: 800, 
            letterSpacing: '-0.03em', 
            color: '#ffffff', 
            lineHeight: 1.05,
            marginBottom: '18px' 
          }}
        >
          Let’s build something <span style={{ color: 'var(--accent-pink)' }}>extraordinary.</span>
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '16px', lineHeight: 1.6, marginBottom: '32px' }}>
          Available for software engineering internships, high-impact product engineering roles, and fintech protocol initiatives worldwide.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '36px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div 
              style={{ 
                width: '42px', 
                height: '42px', 
                borderRadius: '50%', 
                backgroundColor: 'rgba(255, 45, 123, 0.1)', 
                border: '1px solid rgba(255, 45, 123, 0.3)',
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                color: 'var(--accent-pink)' 
              }}
            >
              <MapPin size={20} />
            </div>
            <div>
              <div style={{ fontSize: '15px', fontWeight: 700, color: '#ffffff' }}>Covenant University, Nigeria</div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Ota, Ogun State / Lagos</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div 
              style={{ 
                width: '42px', 
                height: '42px', 
                borderRadius: '50%', 
                backgroundColor: 'rgba(255, 45, 123, 0.1)', 
                border: '1px solid rgba(255, 45, 123, 0.3)',
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                color: 'var(--accent-pink)' 
              }}
            >
              <Mail size={20} />
            </div>
            <div>
              <div style={{ fontSize: '15px', fontWeight: 700, color: '#ffffff' }}>Direct Line</div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>praiseadesina2@gmail.com</div>
            </div>
          </div>
        </div>

        {/* Quick Email Pill Copy Action */}
        <div style={{ marginBottom: '36px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '10px' }}>
            Quick Copy
          </div>
          <button
            onClick={handleCopy}
            type="button"
            className="metric-card"
            style={{ 
              width: '100%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              padding: '14px 20px',
              fontFamily: 'var(--font-mono)',
              fontSize: '14px',
              cursor: 'pointer',
              color: '#ffffff',
              textAlign: 'left'
            }}
          >
            <span>praiseadesina2@gmail.com</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--accent-pink)', fontWeight: 700, fontSize: '12px' }}>
              {copied ? <><Check size={16} /> COPIED TO CLIPBOARD</> : <><Copy size={16} /> CLICK TO COPY</>}
            </span>
          </button>
        </div>

        {/* Social Network Links */}
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '12px' }}>
            Channels & Socials
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {[
              { name: 'LinkedIn', url: 'https://www.linkedin.com/in/praise-adesina-bb5905248' },
              { name: 'GitHub', url: 'https://github.com/praiseadesina2-stack' },
              { name: 'Twitter / X', url: 'https://x.com/praiseadesina' },
              { name: 'WhatsApp', url: 'https://wa.me/2347043503721' }
            ].map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="filter-pill"
                style={{ 
                  textDecoration: 'none', 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '6px' 
                }}
              >
                <span>{social.name}</span>
                <ArrowUpRight size={13} style={{ color: 'var(--accent-pink)' }} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Contact Message Form */}
      <div 
        style={{ 
          backgroundColor: 'var(--bg-surface)', 
          border: '1px solid var(--border-medium)', 
          borderRadius: 'var(--radius-xl)', 
          padding: '36px',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.6)'
        }}
      >
        <h4 
          style={{ 
            fontFamily: 'var(--font-heading)', 
            fontSize: '20px', 
            fontWeight: 700, 
            color: '#ffffff',
            marginBottom: '20px' 
          }}
        >
          Send Direct Message
        </h4>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                Your Name
              </label>
              <input 
                name="name" 
                type="text" 
                placeholder="Ada Lovelace" 
                required 
                className="search-input-cyber"
                style={{ width: '100%', padding: '14px 18px' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                Email Address
              </label>
              <input 
                name="email" 
                type="email" 
                placeholder="ada@company.com" 
                required 
                className="search-input-cyber"
                style={{ width: '100%', padding: '14px 18px' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-secondary)', marginBottom: '8px' }}>
              Inquiry / Message
            </label>
            <textarea 
              name="message" 
              placeholder="Tell me about your role, startup, or engineering challenge..." 
              required 
              rows={4} 
              className="search-input-cyber"
              style={{ 
                width: '100%', 
                padding: '14px 18px', 
                borderRadius: 'var(--radius-md)', 
                resize: 'vertical'
              }} 
            />
          </div>

          <button 
            type="submit" 
            disabled={loading} 
            className="btn-pink" 
            style={{ width: '100%', justifyContent: 'center', padding: '14px', marginTop: '6px' }}
          >
            {loading ? 'Transmitting message...' : <><Send size={15} /> Transmit Direct Message</>}
          </button>

          {feedback && (
            <div 
              style={{ 
                padding: '14px 18px', 
                borderRadius: 'var(--radius-sm)', 
                backgroundColor: feedback.type === 'success' ? 'rgba(0, 255, 136, 0.1)' : 'rgba(255, 45, 123, 0.12)', 
                border: `1px solid ${feedback.type === 'success' ? '#00ff88' : 'var(--accent-pink)'}`,
                color: feedback.type === 'success' ? '#00ff88' : 'var(--accent-pink)', 
                textAlign: 'center', 
                fontSize: '14px', 
                fontWeight: 600,
                fontFamily: 'var(--font-mono)'
              }}
            >
              {feedback.text}
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Contact;
