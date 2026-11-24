import React, { useState, useEffect } from 'react';
import Chat from './Chat';
import Contact from './Contact';
import { 
  ExternalLink, Trophy, Award, Briefcase, 
  GraduationCap, Code2, Sparkles, MapPin, 
  Search, ArrowRight, ChevronRight, Menu, X,
  Terminal, Globe, Shield, Zap, Radio, Volume2, VolumeX
} from 'lucide-react';

const projectsData = [
  {
    id: 1,
    title: 'Afrizend',
    subtitle: 'afrizend.vercel.app',
    desc: 'Pan-African freelance marketplace built on the Kora API with virtual multi-currency wallets, automated escrow settlements, and dynamic FX conversion. Awarded 3rd runner-up at Kora Hackathon 2.0.',
    link: 'https://afrizend.vercel.app',
    tags: ['React', 'Node.js', 'Kora API', 'PostgreSQL'],
    category: 'fintech',
    img: 'https://api.microlink.io/?url=https://afrizend.vercel.app&screenshot=true&meta=false&embed=screenshot.url'
  },
  {
    id: 2,
    title: 'Paylance',
    subtitle: 'paylance-gmc1.onrender.com',
    desc: 'Cross-border escrow payment platform for global freelancers using the Interledger Protocol (ILP) and AI milestone verification. 2nd place winner, Interledger NextGen Hackathon.',
    link: 'https://paylance-gmc1.onrender.com',
    tags: ['React', 'PostgreSQL', 'Node.js', 'ILP SDK'],
    category: 'fintech',
    img: 'https://api.microlink.io/?url=https://paylance-gmc1.onrender.com&screenshot=true&meta=false&embed=screenshot.url'
  },
  {
    id: 3,
    title: 'MyNoteQuest',
    subtitle: 'mynotequest.com',
    desc: 'Transforms academic lecture PDFs into interactive anime explainers, adaptive recall flashcards, and competitive AI-powered study battles. Over 1,000 active beta student users.',
    link: 'https://mynotequest.com',
    tags: ['React', 'Firebase', 'Gemini 3', 'EdTech'],
    category: 'edtech',
    img: 'https://api.microlink.io/?url=https://mynotequest.com&screenshot=true&meta=false&embed=screenshot.url'
  },
  {
    id: 4,
    title: 'OyaSpray',
    subtitle: 'oyaspray.vercel.app',
    desc: 'Digital money-spraying application bringing Nigerian celebratory culture to real-time micropayments via Interledger Open Payments technology.',
    link: 'https://oyaspray.vercel.app',
    tags: ['Node.js', 'JavaScript', 'ILP SDK', 'Socket.io'],
    category: 'fintech',
    img: 'https://api.microlink.io/?url=https://oyaspray.vercel.app&screenshot=true&meta=false&embed=screenshot.url'
  },
  {
    id: 5,
    title: 'Webphinix',
    subtitle: 'webphinix.vercel.app',
    desc: 'High-conversion business website builder platform engineered for small businesses, startups, and freelancers demanding digital velocity.',
    link: 'https://webphinix.vercel.app',
    tags: ['React', 'Node.js', 'JavaScript'],
    category: 'fullstack',
    img: 'https://api.microlink.io/?url=https://webphinix.vercel.app&screenshot=true&meta=false&embed=screenshot.url'
  },
  {
    id: 6,
    title: 'Lost & Found System',
    subtitle: 'campussecure.vercel.app',
    desc: 'Campus security web platform allowing students to register found items and search for lost belongings with token-based JWT authentication.',
    link: 'https://campussecure.vercel.app',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    category: 'fullstack',
    img: 'https://api.microlink.io/?url=https://campussecure.vercel.app&screenshot=true&meta=false&embed=screenshot.url'
  },
  {
    id: 7,
    title: 'Flip Card Memory Game',
    subtitle: 'praise-flip.vercel.app',
    desc: 'Interactive memory and cognition browser game featuring custom card decks, dynamic scoring algorithms, and zero-latency sound effects.',
    link: 'https://praise-flip.vercel.app',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    category: 'web',
    img: '/flipgame.png'
  },
  {
    id: 8,
    title: 'Blog Platform',
    subtitle: 'praise-blog-website.vercel.app',
    desc: 'Editorial blogging platform for engineering writeups, software architectures, and technical deep-dives with MDX formatting.',
    link: 'https://praise-blog-website.vercel.app',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    category: 'web',
    img: 'https://api.microlink.io/?url=https://praise-blog-website.vercel.app&screenshot=true&meta=false&embed=screenshot.url'
  },
  {
    id: 9,
    title: 'COUCHD CINEMA',
    subtitle: 'couch-hd.vercel.app',
    desc: 'Cinema discovery platform fetching verified trailers and metadata from the TMDB API before dedicating time to watch films and series.',
    link: 'https://couch-hd.vercel.app/',
    tags: ['React', 'TMDB API', 'JavaScript'],
    category: 'fullstack',
    img: 'https://api.microlink.io/?url=https://couch-hd.vercel.app&screenshot=true&meta=false&embed=screenshot.url'
  },
  {
    id: 10,
    title: 'Portfolio Website',
    subtitle: 'praiseadesina.vercel.app',
    desc: 'Maximalist creative portfolio featuring deep monochrome atmosphere, neon magenta accents, kinetic typography, and conversational AI.',
    link: 'https://praiseadesina.vercel.app',
    tags: ['React', 'Vite', 'Creative Direction'],
    category: 'web',
    img: '/profile.png'
  }
];

const navItems = [
  { label: 'Overview', href: '#hero', num: '01' },
  { label: 'Flagship Systems', href: '#flagship', num: '02' },
  { label: 'Selected Works', href: '#projects', num: '03' },
  { label: 'Experience', href: '#experience', num: '04' },
  { label: 'Capabilities & Stack', href: '#academics', num: '05' },
  { label: 'Terminal AI', href: '#chat', num: '06' },
  { label: 'Contact', href: '#contact', num: '07' }
];

const App = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(1);
  const [preloaderExiting, setPreloaderExiting] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuClosing, setMenuClosing] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [soundActive, setSoundActive] = useState(true);
  const [lagosTime, setLagosTime] = useState('');

  // Typewriter effect: Product Developer -> Full-Stack Software Engineer -> Fintech Protocol Architect -> AI Systems Builder
  const TYPEWRITER_ROLES = [
    'Product Developer',
    'Full-Stack Software Engineer',
    'Fintech Protocol Architect',
    'AI Systems Builder'
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentRoleText, setCurrentRoleText] = useState('');
  const [isDeletingRole, setIsDeletingRole] = useState(false);

  // Live Lagos Time Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = { 
        timeZone: 'Africa/Lagos', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: true 
      };
      setLagosTime(now.toLocaleTimeString('en-US', options));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Track scroll position for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Typewriter animation
  useEffect(() => {
    const targetRole = TYPEWRITER_ROLES[roleIndex];
    let timer;

    if (!isDeletingRole && currentRoleText === targetRole) {
      timer = setTimeout(() => {
        setIsDeletingRole(true);
      }, 1900);
    } else if (isDeletingRole && currentRoleText === '') {
      setIsDeletingRole(false);
      setRoleIndex((prev) => (prev + 1) % TYPEWRITER_ROLES.length);
      timer = setTimeout(() => {}, 300);
    } else {
      const speed = isDeletingRole ? 35 : 75;
      timer = setTimeout(() => {
        setCurrentRoleText((prev) =>
          isDeletingRole
            ? targetRole.substring(0, prev.length - 1)
            : targetRole.substring(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [currentRoleText, isDeletingRole, roleIndex]);

  // Preloader count progression
  useEffect(() => {
    let current = 1;
    const interval = setInterval(() => {
      const step = Math.floor(Math.random() * 4) + 2;
      current += step;
      if (current >= 100) {
        current = 100;
        setLoadingProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setPreloaderExiting(true);
          setTimeout(() => {
            setIsLoading(false);
          }, 650);
        }, 300);
      } else {
        setLoadingProgress(current);
      }
    }, 24);

    return () => clearInterval(interval);
  }, []);

  const filteredProjects = projectsData.filter(proj => {
    const matchesCategory = activeFilter === 'all' || proj.category === activeFilter;
    const matchesSearch = searchQuery === '' || 
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const openMenu = () => {
    setMenuOpen(true);
    setMenuClosing(false);
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    setMenuClosing(true);
    setTimeout(() => {
      setMenuOpen(false);
      setMenuClosing(false);
      document.body.style.overflow = '';
    }, 260);
  };

  const smoothScrollTo = (e, targetHash) => {
    if (e && e.preventDefault) e.preventDefault();
    const targetEl = document.querySelector(targetHash);
    if (targetEl) {
      const headerOffset = 70;
      const elementPosition = targetEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleMenuLink = (hash) => {
    closeMenu();
    setTimeout(() => {
      smoothScrollTo(null, hash);
    }, 280);
  };

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', backgroundColor: 'var(--bg-void)' }}>
      
      {/* 1. Analog Grain Texture Overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* 2. Ambient Neon Glow Spheres */}
      <div className="ambient-glow-1" aria-hidden="true" />
      <div className="ambient-glow-2" aria-hidden="true" />

      {/* ====================================================================
          0. Kinetic Cyber Preloader (1-100%)
          ==================================================================== */}
      {isLoading && (
        <div className={`preloader-overlay ${preloaderExiting ? 'preloader-exit' : ''}`} role="dialog" aria-modal="true">
          <div className="preloader-content">
            <div className="preloader-eyebrow">
              <span className="hud-pulse-dot" />
              <span>INITIALIZING DIGITAL SPACE</span>
            </div>

            <div className="preloader-count">
              {loadingProgress}%
            </div>

            <div className="preloader-bar-wrap">
              <div 
                className="preloader-bar-fill" 
                style={{ width: `${loadingProgress}%` }} 
              />
            </div>

            <div className="preloader-subtext">
              PRAISE ADESINA • COVENANT UNIVERSITY • ARCHITECT
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          1. Global Nav (Sticky Frosted Header with Audio Equalizer)
          ==================================================================== */}
      <header className={`global-nav ${isScrolled ? 'scrolled' : ''}`} role="banner">
        <div className="global-nav-container">
          
          <a 
            href="#hero" 
            onClick={(e) => smoothScrollTo(e, '#hero')}
            className="global-nav-brand"
            aria-label="Praise Adesina Home"
          >
            <div className="brand-monogram">PA</div>
            <div className="brand-text">
              <span className="brand-name">Praise Adesina</span>
              <span className="brand-role">Software Engineer</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="global-nav-links" aria-label="Main Navigation">
            <a 
              href="#flagship" 
              onClick={(e) => smoothScrollTo(e, '#flagship')}
              className="global-nav-link"
            >
              Flagship
            </a>
            <a 
              href="#projects" 
              onClick={(e) => smoothScrollTo(e, '#projects')}
              className="global-nav-link"
            >
              Selected Works
            </a>
            <a 
              href="#experience" 
              onClick={(e) => smoothScrollTo(e, '#experience')}
              className="global-nav-link"
            >
              Experience
            </a>
            <a 
              href="#academics" 
              onClick={(e) => smoothScrollTo(e, '#academics')}
              className="global-nav-link"
            >
              Capabilities
            </a>
            <a 
              href="#chat" 
              onClick={(e) => smoothScrollTo(e, '#chat')}
              className="global-nav-link"
            >
              Terminal AI
            </a>
          </nav>

          {/* Nav Actions: Audio Indicator & Connect Button */}
          <div className="global-nav-actions">
            
            <button 
              type="button" 
              onClick={() => setSoundActive(!soundActive)} 
              className="nav-audio-btn"
              title="Toggle audio ambiance indicator"
            >
              <div className="equalizer-wave">
                <span className="equalizer-bar" style={{ animationPlayState: soundActive ? 'running' : 'paused' }} />
                <span className="equalizer-bar" style={{ animationPlayState: soundActive ? 'running' : 'paused' }} />
                <span className="equalizer-bar" style={{ animationPlayState: soundActive ? 'running' : 'paused' }} />
                <span className="equalizer-bar" style={{ animationPlayState: soundActive ? 'running' : 'paused' }} />
              </div>
              <span>{soundActive ? 'VIBE ON' : 'MUTED'}</span>
            </button>

            <a 
              href="#contact" 
              onClick={(e) => smoothScrollTo(e, '#contact')}
              className="btn-pink"
            >
              <span>Get in Touch</span>
              <ArrowRight size={14} />
            </a>

            <button 
              type="button"
              onClick={openMenu} 
              aria-label="Open navigation menu"
              className="nav-menu-toggle-btn"
            >
              <span>Menu</span>
              <Menu size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* ====================================================================
          Fullscreen Creative Navigation Overlay
          ==================================================================== */}
      {menuOpen && (
        <div className={`fullscreen-menu ${menuClosing ? 'closing' : ''}`} role="dialog" aria-modal="true">
          <div className="fullscreen-menu-header">
            <div className="global-nav-container">
              <a 
                href="#hero" 
                onClick={(e) => {
                  e.preventDefault();
                  handleMenuLink('#hero');
                }}
                className="global-nav-brand"
              >
                <div className="brand-monogram">PA</div>
                <div className="brand-text">
                  <span className="brand-name">Praise Adesina</span>
                  <span className="brand-role">Software Engineer</span>
                </div>
              </a>

              <div className="global-nav-actions">
                <a 
                  href="#contact" 
                  onClick={(e) => {
                    e.preventDefault();
                    handleMenuLink('#contact');
                  }}
                  className="btn-pink"
                >
                  <span>Get in Touch</span>
                  <ArrowRight size={14} />
                </a>

                <button 
                  type="button"
                  onClick={closeMenu} 
                  aria-label="Close navigation menu"
                  className="btn-ghost"
                  style={{ padding: '8px 16px' }}
                >
                  <span>Close</span>
                  <X size={16} />
                </button>
              </div>
            </div>
          </div>

          <div className="fullscreen-menu-body">
            <div className="fullscreen-menu-content">
              <div className="menu-eyebrow">INDEX NAVIGATION // 07 SECTIONS</div>
              <nav className="fullscreen-nav-list" onMouseLeave={() => setHoveredNav(null)}>
                {navItems.map((item, index) => {
                  const isHovered = hoveredNav === index;
                  const isAnyHovered = hoveredNav !== null;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleMenuLink(item.href);
                      }}
                      onMouseEnter={() => setHoveredNav(index)}
                      className={`fullscreen-nav-item ${isHovered ? 'active' : ''} ${isAnyHovered && !isHovered ? 'dimmed' : ''}`}
                    >
                      <span className="nav-item-num">[{item.num}]</span>
                      <span className="nav-item-label">{item.label}</span>
                      <span className="nav-item-arrow">
                        <ArrowRight size={32} />
                      </span>
                    </a>
                  );
                })}
              </nav>

              <div className="fullscreen-menu-footer">
                <div className="footer-col">
                  <span className="footer-label">Direct Line</span>
                  <a href="mailto:praiseadesina2@gmail.com" className="footer-link">praiseadesina2@gmail.com</a>
                </div>
                <div className="footer-col">
                  <span className="footer-label">Location / Base</span>
                  <span style={{ color: 'var(--text-white)', fontSize: '14px' }}>Covenant University • Lagos, Nigeria</span>
                </div>
                <div className="footer-col">
                  <span className="footer-label">Network Channels</span>
                  <div className="footer-socials">
                    <a href="https://www.linkedin.com/in/praise-adesina-bb5905248" target="_blank" rel="noreferrer">LinkedIn</a>
                    <a href="https://github.com/praiseadesina2-stack" target="_blank" rel="noreferrer">GitHub</a>
                    <a href="https://x.com/praiseadesina" target="_blank" rel="noreferrer">X (Twitter)</a>
                    <a href="https://wa.me/2347043503721" target="_blank" rel="noreferrer">WhatsApp</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <main>
        {/* ====================================================================
            HERO SECTION: Monumental Typography & Cyber Telemetry
            ==================================================================== */}
        <section id="hero" className="hero-section">
          <div className="hero-container">
            
            {/* Top HUD Telemetry Bar */}
            <div className="hero-hud">
              <div className="hud-pill">
                <span className="hud-pulse-dot" />
                <span>AVAILABLE FOR ROLES & CONTRACTS</span>
              </div>
              <div className="hud-coords">
                LAGOS WAT: {lagosTime || '04:30 AM'} • 6.6726° N, 3.1612° E
              </div>
              <div style={{ color: 'var(--accent-pink)', fontFamily: 'var(--font-mono)' }}>
                COVENANT UNIVERSITY CS • BUILD V3.2
              </div>
            </div>

            {/* Monumental Giant Name Display */}
            <div className="hero-name-block">
              <h1 className="hero-giant-title">
                PRAISE <span className="outline-text">ADESINA</span><span className="pink-period">.</span>
              </h1>
            </div>

            {/* Split Editorial Row: Subtitle + Floating Hologram */}
            <div className="hero-editorial-row">
              
              <div className="hero-pitch-wrap">
                {/* Dynamic Typewriter Box */}
                <div className="hero-role-ticker">
                  <span className="ticker-bracket">[</span>
                  <span>SPECIALIZATION: </span>
                  <span className="ticker-text">{currentRoleText}</span>
                  <span className="ticker-cursor" />
                  <span className="ticker-bracket">]</span>
                </div>

                <p className="hero-lead-text">
                  Engineering <strong>high-velocity full-stack applications</strong>, open financial payment protocols via <strong>Interledger (ILP)</strong>, and <strong>intelligent EdTech platforms</strong> deployed to real users across Africa and globally.
                </p>

                <div className="hero-cta-group">
                  <a 
                    href="#flagship" 
                    onClick={(e) => smoothScrollTo(e, '#flagship')}
                    className="btn-pink"
                  >
                    <span>Explore Flagship Systems</span>
                    <ChevronRight size={16} />
                  </a>

                  <a 
                    href="#chat" 
                    onClick={(e) => smoothScrollTo(e, '#chat')}
                    className="btn-ghost"
                  >
                    <Terminal size={15} style={{ color: 'var(--accent-pink)' }} />
                    <span>Launch Terminal AI</span>
                  </a>

                  <a 
                    href="https://www.linkedin.com/in/praise-adesina-bb5905248" 
                    target="_blank" 
                    rel="noreferrer"
                    className="btn-ghost"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink size={14} />
                  </a>
                </div>

                {/* Key Metrics HUD Cards */}
                <div className="hero-metrics-grid">
                  <div className="metric-card">
                    <div className="metric-number">
                      <span>3<span className="pink">x</span></span>
                      <Trophy size={20} style={{ color: 'var(--accent-pink)' }} />
                    </div>
                    <div className="metric-label">Hackathon Placements</div>
                  </div>

                  <div className="metric-card">
                    <div className="metric-number">
                      <span>1,000<span className="pink">+</span></span>
                      <Sparkles size={20} style={{ color: 'var(--accent-pink)' }} />
                    </div>
                    <div className="metric-label">Active Users @ NoteQuest</div>
                  </div>

                  <div className="metric-card">
                    <div className="metric-number">
                      <span>10<span className="pink">+</span></span>
                      <Code2 size={20} style={{ color: 'var(--accent-pink)' }} />
                    </div>
                    <div className="metric-label">Production Apps Shipped</div>
                  </div>
                </div>

              </div>

              {/* Right Media: Floating Holographic Card */}
              <div className="hero-media-wrapper">
                <div className="hero-hologram-card">
                  <div className="hologram-image-wrap">
                    <span className="hologram-badge-top">
                      ✦ ARCHITECT // COVENANT CS
                    </span>
                    <img 
                      src="/profile.png" 
                      alt="Praise Adesina portrait" 
                      className="hologram-image"
                    />
                  </div>

                  <div className="hologram-footer">
                    <div className="hologram-status">
                      <span className="hologram-name">Praise Adesina</span>
                      <span className="hologram-role">Computer Science Undergraduate</span>
                    </div>
                    <span className="hologram-verified-chip">
                      <span className="hud-pulse-dot" style={{ width: '6px', height: '6px' }} />
                      ONLINE
                    </span>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Infinite Marquee Ribbon */}
          <div className="marquee-ribbon" aria-hidden="true">
            <div className="marquee-track">
              <span className="marquee-item">FULL-STACK SOFTWARE ENGINEER <span className="marquee-star">✦</span></span>
              <span className="marquee-item">3X HACKATHON PLACER <span className="marquee-star">✦</span></span>
              <span className="marquee-item">INTERLEDGER OPEN PAYMENTS (ILP) <span className="marquee-star">✦</span></span>
              <span className="marquee-item">1,000+ NOTEQUEST BETA USERS <span className="marquee-star">✦</span></span>
              <span className="marquee-item">KORA PAYMENT API HACKATHON 2.0 <span className="marquee-star">✦</span></span>
              <span className="marquee-item">TENKOBO AMBASSADOR (NORWAY) <span className="marquee-star">✦</span></span>
              <span className="marquee-item">CODVEDA TECHNOLOGIES INTERN <span className="marquee-star">✦</span></span>
              <span className="marquee-item">COVENANT UNIVERSITY CS <span className="marquee-star">✦</span></span>

              {/* Duplicate track for seamless infinite loop */}
              <span className="marquee-item">FULL-STACK SOFTWARE ENGINEER <span className="marquee-star">✦</span></span>
              <span className="marquee-item">3X HACKATHON PLACER <span className="marquee-star">✦</span></span>
              <span className="marquee-item">INTERLEDGER OPEN PAYMENTS (ILP) <span className="marquee-star">✦</span></span>
              <span className="marquee-item">1,000+ NOTEQUEST BETA USERS <span className="marquee-star">✦</span></span>
              <span className="marquee-item">KORA PAYMENT API HACKATHON 2.0 <span className="marquee-star">✦</span></span>
              <span className="marquee-item">TENKOBO AMBASSADOR (NORWAY) <span className="marquee-star">✦</span></span>
              <span className="marquee-item">CODVEDA TECHNOLOGIES INTERN <span className="marquee-star">✦</span></span>
              <span className="marquee-item">COVENANT UNIVERSITY CS <span className="marquee-star">✦</span></span>
            </div>
          </div>
        </section>

        {/* ====================================================================
            FLAGSHIP SHOWCASE: Deep Dive into Award-Winning Systems
            ==================================================================== */}
        <section id="flagship" className="section-wrapper" style={{ backgroundColor: '#07070a' }}>
          <div className="section-container">
            
            <div className="section-header">
              <span className="section-eyebrow">
                <Trophy size={14} />
                FLAGSHIP & COMPETITION PROTOTYPES
              </span>
              <h2 className="section-title">
                Engineered for Global Scale.
              </h2>
              <p className="section-subtitle">
                High-stakes hackathon implementations, real-world open payment architectures, and EdTech platforms built under extreme deadlines and evaluated by industry leaders.
              </p>
            </div>

            <div className="flagship-showcase-grid">
              
              {/* Flagship 1: Paylance */}
              <div className="flagship-hero-card">
                <div className="flagship-card-info">
                  <div>
                    <div className="flagship-award-tag">
                      <Trophy size={14} style={{ color: 'var(--accent-pink)' }} />
                      2ND PLACE // INTERLEDGER NEXTGEN HACKATHON
                    </div>
                    <div className="flagship-project-num">[SYSTEM 01 / 03]</div>
                    <h3 className="flagship-title">Paylance</h3>
                    <a href="https://paylance-gmc1.onrender.com" target="_blank" rel="noreferrer" className="flagship-url">
                      paylance-gmc1.onrender.com ↗
                    </a>
                    <p className="flagship-desc">
                      Led an engineering team building an AI-verified cross-border escrow protocol using Interledger's Open Payments SDK. Features multi-currency wallet settlement and automated dispute mediation.
                    </p>
                  </div>

                  <div>
                    <div className="flagship-tag-list">
                      {['React', 'PostgreSQL', 'Node.js', 'ILP SDK', 'Open Payments', 'AI Verification'].map(t => (
                        <span key={t} className="flagship-tag">{t}</span>
                      ))}
                    </div>
                    <a href="https://paylance-gmc1.onrender.com" target="_blank" rel="noreferrer" className="btn-pink">
                      <span>Launch Paylance Demo</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>

                <div className="flagship-card-media">
                  <img 
                    src="https://api.microlink.io/?url=https://paylance-gmc1.onrender.com&screenshot=true&meta=false&embed=screenshot.url" 
                    alt="Paylance preview"
                    className="flagship-preview-img"
                    loading="lazy"
                  />
                  <div className="flagship-overlay-reflection" />
                </div>
              </div>

              {/* Flagship 2: Afrizend */}
              <div className="flagship-hero-card">
                <div className="flagship-card-info">
                  <div>
                    <div className="flagship-award-tag">
                      <Award size={14} style={{ color: 'var(--accent-pink)' }} />
                      3RD RUNNER-UP // KORA HACKATHON 2.0
                    </div>
                    <div className="flagship-project-num">[SYSTEM 02 / 03]</div>
                    <h3 className="flagship-title">Afrizend</h3>
                    <a href="https://afrizend.vercel.app" target="_blank" rel="noreferrer" className="flagship-url">
                      afrizend.vercel.app ↗
                    </a>
                    <p className="flagship-desc">
                      Pan-African freelance marketplace engineered on top of the Kora API. Enables seamless cross-currency gig transactions, real-time FX conversion, and instant wallet payouts across African jurisdictions.
                    </p>
                  </div>

                  <div>
                    <div className="flagship-tag-list">
                      {['React', 'Node.js', 'Kora Gateway API', 'PostgreSQL', 'Virtual Wallets'].map(t => (
                        <span key={t} className="flagship-tag">{t}</span>
                      ))}
                    </div>
                    <a href="https://afrizend.vercel.app" target="_blank" rel="noreferrer" className="btn-pink">
                      <span>Launch Afrizend Demo</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>

                <div className="flagship-card-media">
                  <img 
                    src="https://api.microlink.io/?url=https://afrizend.vercel.app&screenshot=true&meta=false&embed=screenshot.url" 
                    alt="Afrizend preview"
                    className="flagship-preview-img"
                    loading="lazy"
                  />
                  <div className="flagship-overlay-reflection" />
                </div>
              </div>

              {/* Flagship 3: MyNoteQuest */}
              <div className="flagship-hero-card">
                <div className="flagship-card-info">
                  <div>
                    <div className="flagship-award-tag">
                      <Sparkles size={14} style={{ color: 'var(--accent-pink)' }} />
                      1,000+ ACTIVE BETA USERS // EDTECH
                    </div>
                    <div className="flagship-project-num">[SYSTEM 03 / 03]</div>
                    <h3 className="flagship-title">MyNoteQuest</h3>
                    <a href="https://mynotequest.com" target="_blank" rel="noreferrer" className="flagship-url">
                      mynotequest.com ↗
                    </a>
                    <p className="flagship-desc">
                      Next-generation AI EdTech platform turning academic PDF slides into cinematic anime explainers, adaptive spaced-repetition flashcards, and live peer battle arenas.
                    </p>
                  </div>

                  <div>
                    <div className="flagship-tag-list">
                      {['React', 'Firebase', 'Gemini 3', 'EdTech', 'Spaced Repetition'].map(t => (
                        <span key={t} className="flagship-tag">{t}</span>
                      ))}
                    </div>
                    <a href="https://mynotequest.com" target="_blank" rel="noreferrer" className="btn-pink">
                      <span>Visit MyNoteQuest</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>

                <div className="flagship-card-media">
                  <img 
                    src="https://api.microlink.io/?url=https://mynotequest.com&screenshot=true&meta=false&embed=screenshot.url" 
                    alt="MyNoteQuest preview"
                    className="flagship-preview-img"
                    loading="lazy"
                  />
                  <div className="flagship-overlay-reflection" />
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ====================================================================
            SELECTED WORKS ARCHIVE: Full 10 Project Catalog
            ==================================================================== */}
        <section id="projects" className="section-wrapper">
          <div className="section-container">
            
            <div className="section-header">
              <span className="section-eyebrow">
                <Code2 size={14} />
                FULL PRODUCTION REPERTOIRE
              </span>
              <h2 className="section-title">
                Selected Works.
              </h2>
              <p className="section-subtitle">
                An index of 10 shipped web applications, financial protocols, and experimental interfaces.
              </p>
            </div>

            {/* Interactive Search & Filter Controls */}
            <div className="projects-controls">
              <div className="search-wrap">
                <Search size={16} className="search-icon-inside" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by title, stack, or keywords..."
                  className="search-input-cyber"
                  aria-label="Filter projects"
                />
              </div>

              <div className="filter-pills-row">
                {[
                  { id: 'all', label: 'All Works (10)' },
                  { id: 'fintech', label: 'Fintech & ILP' },
                  { id: 'edtech', label: 'EdTech & AI' },
                  { id: 'fullstack', label: 'Full-Stack' },
                  { id: 'web', label: 'Web Applications' }
                ].map(chip => (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setActiveFilter(chip.id)}
                    className={`filter-pill ${activeFilter === chip.id ? 'active' : ''}`}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Projects Card Grid */}
            <div className="projects-card-grid">
              {filteredProjects.map(proj => (
                <div key={proj.id} className="project-tile">
                  
                  <div className="project-tile-image-box">
                    <img 
                      src={proj.img} 
                      alt={proj.title} 
                      className="project-tile-image"
                      loading="lazy"
                    />
                    <span className="project-category-badge">{proj.category}</span>
                  </div>

                  <div className="project-tile-body">
                    <div className="project-tile-title-row">
                      <h4 className="project-tile-title">{proj.title}</h4>
                      {proj.link !== '#' && (
                        <a href={proj.link} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)' }}>
                          <ExternalLink size={15} />
                        </a>
                      )}
                    </div>

                    <div className="project-tile-subtitle">{proj.subtitle}</div>
                    
                    <p className="project-tile-desc">{proj.desc}</p>

                    <div className="project-tile-tags">
                      {proj.tags.map(t => (
                        <span key={t} className="project-pill-tag">{t}</span>
                      ))}
                    </div>

                    <div className="project-tile-link-wrap">
                      <a href={proj.link} target="_blank" rel="noreferrer" className="project-tile-link">
                        <span>Launch Project</span>
                        <ChevronRight size={14} />
                      </a>
                    </div>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ====================================================================
            CAREER & LEADERSHIP: Futuristic Terminal Timeline
            ==================================================================== */}
        <section id="experience" className="section-wrapper" style={{ backgroundColor: '#07070a' }}>
          <div className="section-container">
            
            <div className="section-header">
              <span className="section-eyebrow">
                <Briefcase size={14} />
                CHRONOLOGY OF WORK
              </span>
              <h2 className="section-title">
                Experience & Roles.
              </h2>
              <p className="section-subtitle">
                Shipping production code, scaling student platforms, and representing premier international fintech programs.
              </p>
            </div>

            <div className="experience-timeline">
              
              <div className="experience-item-block">
                <span className="experience-node-dot" />
                <div className="experience-card-inner">
                  <div className="experience-period">MAY 2026 – PRESENT // CURRENT</div>
                  <h3 className="experience-role-title">Full-Stack Development Intern</h3>
                  <div className="experience-company-sub">Codveda Technologies • Remote / Lagos, Nigeria</div>
                  <p className="experience-body-desc">
                    Architecting full-stack web applications across multiple production modules utilizing React, Node.js, Express, and PostgreSQL. Designed robust relational schemas, authentication gateways, and real-time Socket.io channels for business users.
                  </p>
                </div>
              </div>

              <div className="experience-item-block">
                <span className="experience-node-dot" />
                <div className="experience-card-inner">
                  <div className="experience-period">DEC 2025 – PRESENT</div>
                  <h3 className="experience-role-title">Product Developer</h3>
                  <div className="experience-company-sub">NoteQuest (mynotequest.com) • EdTech Platform</div>
                  <p className="experience-body-desc">
                    Directing product feature rollout and technical architecture for an EdTech system serving over 1,000 active student users. Integrated AI flashcard generation, peer study rooms, and gamified quiz mechanics with high retention.
                  </p>
                </div>
              </div>

              <div className="experience-item-block">
                <span className="experience-node-dot" />
                <div className="experience-card-inner">
                  <div className="experience-period">MAR 2026 – PRESENT</div>
                  <h3 className="experience-role-title">Campus Ambassador (Tenkobo)</h3>
                  <div className="experience-company-sub">Kronerland AS (Norway) • Covenant University</div>
                  <p className="experience-body-desc">
                    Appointed as the official campus ambassador for Norwegian tech venture Tenkobo. Spearheaded user acquisition campaigns and on-campus digital community outreach.
                  </p>
                </div>
              </div>

              <div className="experience-item-block">
                <span className="experience-node-dot" />
                <div className="experience-card-inner">
                  <div className="experience-period">DEC 2025 – PRESENT</div>
                  <h3 className="experience-role-title">Campus Ambassador (Cowrywise)</h3>
                  <div className="experience-company-sub">Cowrywise Financial Technology</div>
                  <p className="experience-body-desc">
                    Selected from 480+ educational institutions across Nigeria to represent Cowrywise. Educating university peers on automated wealth management, budgeting APIs, and financial discipline.
                  </p>
                </div>
              </div>

              <div className="experience-item-block">
                <span className="experience-node-dot" />
                <div className="experience-card-inner">
                  <div className="experience-period">APR 2026 – PRESENT</div>
                  <h3 className="experience-role-title">Open Payments Trainee & Presenter</h3>
                  <div className="experience-company-sub">Interledger Foundation NextGen Program</div>
                  <p className="experience-body-desc">
                    Specialized in Interledger Protocol (ILP) and Open Payments SDK. Formulated and delivered technical proposals on multi-asset wallet structures to over 200 international developers.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* ====================================================================
            CAPABILITIES & ACADEMICS: Computer Science & Skill Matrix
            ==================================================================== */}
        <section id="academics" className="section-wrapper">
          <div className="section-container">
            
            <div className="section-header">
              <span className="section-eyebrow">
                <GraduationCap size={14} />
                RIGOROUS FOUNDATION & TOOLING
              </span>
              <h2 className="section-title">
                Capabilities Matrix.
              </h2>
              <p className="section-subtitle">
                Computer Science rigor paired with production proficiency in 40+ engineering tools, frameworks, and APIs.
              </p>
            </div>

            {/* University Card */}
            <div className="academics-hero-box">
              <div className="academic-badge-row">
                <div>
                  <h3 className="university-name">Covenant University</h3>
                  <div className="degree-title">Bachelor of Science (B.Sc.), Computer Science</div>
                </div>
                <span className="university-timeline">OCT 2024 – OCT 2028 // UNDERGRADUATE</span>
              </div>
              <p className="coursework-text">
                <strong>Core Academics:</strong> Data Structures & Algorithms, Database Management Systems (PostgreSQL), Systems Analysis & Architecture, Software Engineering Principles, Computer Networks, Discrete Mathematics, and Object-Oriented Design.
              </p>
            </div>

            {/* 4 Category Matrix */}
            <div className="skills-matrix-grid">
              
              <div className="matrix-group-card">
                <div className="matrix-group-label">
                  <Code2 size={14} />
                  <span>Languages</span>
                </div>
                <div className="matrix-pill-cloud">
                  {['JavaScript (ES6+)', 'TypeScript', 'Python', 'C++', 'C', 'Java', 'HTML5 / CSS3', 'SQL'].map(s => (
                    <span key={s} className="tech-bubble">{s}</span>
                  ))}
                </div>
              </div>

              <div className="matrix-group-card">
                <div className="matrix-group-label">
                  <Globe size={14} />
                  <span>Frontend Engineering</span>
                </div>
                <div className="matrix-pill-cloud">
                  {['React.js', 'Next.js', 'Vite', 'Redux / Zustand', 'Tailwind CSS', 'Responsive UI', 'MDX'].map(s => (
                    <span key={s} className="tech-bubble">{s}</span>
                  ))}
                </div>
              </div>

              <div className="matrix-group-card">
                <div className="matrix-group-label">
                  <Shield size={14} />
                  <span>Backend & Infrastructure</span>
                </div>
                <div className="matrix-pill-cloud">
                  {['Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'JWT Security', 'REST APIs', 'Socket.io', 'Firebase'].map(s => (
                    <span key={s} className="tech-bubble">{s}</span>
                  ))}
                </div>
              </div>

              <div className="matrix-group-card">
                <div className="matrix-group-label">
                  <Zap size={14} />
                  <span>Fintech & Protocols</span>
                </div>
                <div className="matrix-pill-cloud">
                  {['Interledger Protocol (ILP)', 'Open Payments SDK', 'Kora Gateway API', 'Virtual Wallets', 'Micropayments'].map(s => (
                    <span key={s} className="tech-bubble">{s}</span>
                  ))}
                </div>
              </div>

            </div>

            {/* Badges & Extra Accreditations */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
              <div className="matrix-group-card">
                <div style={{ fontSize: '15px', fontWeight: 700, color: '#ffffff' }}>Microsoft Office Specialist</div>
                <div style={{ fontSize: '13px', color: 'var(--accent-pink)', marginTop: '4px' }}>Word Associate (Office 2019)</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '6px' }}>Issued April 2025 • Microsoft</div>
              </div>

              <div className="matrix-group-card">
                <div style={{ fontSize: '15px', fontWeight: 700, color: '#ffffff' }}>Beyond Books Africa</div>
                <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>Organizing Team Member (Sep 2025)</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '6px' }}>Logistics, liaison, and awards coordination</div>
              </div>

              <div className="matrix-group-card">
                <div style={{ fontSize: '15px', fontWeight: 700, color: '#ffffff' }}>Young and Excellent Club</div>
                <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>Event Co-Host (Sep 2025)</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '6px' }}>Ogbomosho Secondary Schools Conference</div>
              </div>
            </div>

          </div>
        </section>

        {/* ====================================================================
            AI TERMINAL CHAT: Interactive Natural Language Assistant
            ==================================================================== */}
        <section id="chat" className="section-wrapper" style={{ backgroundColor: '#07070a' }}>
          <div className="section-container">
            
            <div className="section-header" style={{ textAlign: 'center' }}>
              <span className="section-eyebrow" style={{ justifyContent: 'center' }}>
                <Terminal size={14} />
                INTELLIGENT CONSOLE
              </span>
              <h2 className="section-title">
                Query The Terminal.
              </h2>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                Ask anything about Praise's engineering background, hackathons, open protocols, or internships in natural language.
              </p>
            </div>

            <div className="terminal-chat-wrapper">
              <div className="terminal-header">
                <div className="terminal-window-controls">
                  <span className="terminal-dot red" />
                  <span className="terminal-dot yellow" />
                  <span className="terminal-dot green" />
                </div>
                <div className="terminal-title">praises-assistant://v3.2.0 (bash)</div>
                <div style={{ width: '40px' }} />
              </div>
              <div style={{ padding: '24px' }}>
                <Chat />
              </div>
            </div>

          </div>
        </section>

        {/* ====================================================================
            CONTACT & COLLABORATE: High-Energy Inquiries Station
            ==================================================================== */}
        <section id="contact" className="section-wrapper">
          <div className="section-container">
            <Contact />
          </div>
        </section>

      </main>

      {/* ====================================================================
          CREATIVE EDITORIAL FOOTER
          ==================================================================== */}
      <footer className="creative-footer" role="contentinfo">
        
        {/* Giant Monogram Marquee */}
        <div className="footer-top-marquee">
          PRAISE ADESINA ✦ BUILD TO LAST ✦ OPEN SOURCE ✦ NIGERIA TO THE WORLD ✦
        </div>

        <div className="section-container">
          <div className="footer-main-grid">
            
            <div className="footer-brand-bio">
              <div className="global-nav-brand">
                <div className="brand-monogram">PA</div>
                <div className="brand-text">
                  <span className="brand-name">Praise Adesina</span>
                  <span className="brand-role">Software Engineer</span>
                </div>
              </div>
              <p className="footer-bio-text">
                Computer Science student at Covenant University. Building high-converting full-stack systems, Interledger open payment rails, and AI-powered products.
              </p>
            </div>

            <div>
              <div className="footer-section-title">Selected Works</div>
              <ul className="footer-nav-links">
                <li><a href="https://paylance-gmc1.onrender.com" target="_blank" rel="noreferrer">Paylance Escrow</a></li>
                <li><a href="https://afrizend.vercel.app" target="_blank" rel="noreferrer">Afrizend Marketplace</a></li>
                <li><a href="https://mynotequest.com" target="_blank" rel="noreferrer">MyNoteQuest EdTech</a></li>
                <li><a href="https://oyaspray.vercel.app" target="_blank" rel="noreferrer">OyaSpray Micropayments</a></li>
                <li><a href="https://webphinix.vercel.app" target="_blank" rel="noreferrer">Webphinix Business</a></li>
              </ul>
            </div>

            <div>
              <div className="footer-section-title">Navigation</div>
              <ul className="footer-nav-links">
                <li><a href="#hero" onClick={(e) => smoothScrollTo(e, '#hero')}>Overview</a></li>
                <li><a href="#flagship" onClick={(e) => smoothScrollTo(e, '#flagship')}>Flagship Systems</a></li>
                <li><a href="#projects" onClick={(e) => smoothScrollTo(e, '#projects')}>Selected Works</a></li>
                <li><a href="#experience" onClick={(e) => smoothScrollTo(e, '#experience')}>Career Journey</a></li>
                <li><a href="#academics" onClick={(e) => smoothScrollTo(e, '#academics')}>Capabilities</a></li>
                <li><a href="#chat" onClick={(e) => smoothScrollTo(e, '#chat')}>Terminal AI</a></li>
              </ul>
            </div>

            <div>
              <div className="footer-section-title">Connect</div>
              <ul className="footer-nav-links">
                <li><a href="https://www.linkedin.com/in/praise-adesina-bb5905248" target="_blank" rel="noreferrer">LinkedIn</a></li>
                <li><a href="https://github.com/praiseadesina2-stack" target="_blank" rel="noreferrer">GitHub</a></li>
                <li><a href="https://x.com/praiseadesina" target="_blank" rel="noreferrer">X (Twitter)</a></li>
                <li><a href="https://wa.me/2347043503721" target="_blank" rel="noreferrer">WhatsApp</a></li>
                <li><a href="mailto:praiseadesina2@gmail.com">Direct Email</a></li>
              </ul>
            </div>

          </div>

          <div className="footer-bottom-bar">
            <div>
              © {new Date().getFullYear()} Praise Adesina. All Rights Reserved. • Covenant University CS
            </div>
            <div>
              <a href="#hero" onClick={(e) => smoothScrollTo(e, '#hero')}>
                BACK TO TOP ↑
              </a>
            </div>
          </div>
        </div>

      </footer>

    </div>
  );
};

export default App;
