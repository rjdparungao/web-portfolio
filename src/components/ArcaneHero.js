import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { SiIndeed } from 'react-icons/si';
import profileImage from '../assets/profile.jpg';

const NAV_TABS = ['About Me', 'Experience', 'Projects', 'Education', 'Certifications'];
const CORE_STACK = ['Django', 'Laravel', 'React', 'PostgreSQL', 'REST APIs'];

const HextechCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const mouse = { x: null, y: null, radius: 140 };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('resize', resize);
    if (!prefersReducedMotion) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseleave', handleMouseLeave);
    }

    const moteCount = Math.min(48, Math.max(20, Math.floor((width * height) / 28000)));
    const motes = Array.from({ length: moteCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -(Math.random() * 0.25 + 0.08),
      size: Math.random() * 1.8 + 0.7,
      alpha: Math.random() * 0.45 + 0.18,
      isBrass: Math.random() < 0.16,
    }));

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        if (!prefersReducedMotion) {
          m.x += m.vx;
          m.y += m.vy;

          if (m.x < -10) m.x = width + 10;
          if (m.x > width + 10) m.x = -10;
          if (m.y < -10) m.y = height + 10;
          if (m.y > height + 10) m.y = -10;

          if (mouse.x !== null && mouse.y !== null) {
            const dx = mouse.x - m.x;
            const dy = mouse.y - m.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < mouse.radius && dist > 1) {
              const force = (mouse.radius - dist) / mouse.radius;
              m.x -= (dx / dist) * force * 0.65;
              m.y -= (dy / dist) * force * 0.65;
            }
          }
        }

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2);
        ctx.fillStyle = m.isBrass
          ? `rgba(200, 155, 60, ${m.alpha})`
          : `rgba(0, 212, 255, ${m.alpha})`;
        ctx.shadowBlur = m.isBrass ? 6 : 12;
        ctx.shadowColor = m.isBrass ? 'rgba(200, 155, 60, 0.55)' : 'rgba(0, 212, 255, 0.75)';
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};

function ArcaneHero({ onSelectTab }) {
  const prefersReducedMotion = useReducedMotion();
  const astrolabeRef = useRef(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 140, damping: 22, mass: 0.6 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const ringShiftX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const ringShiftY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const spotlightX = useTransform(smoothX, [-0.5, 0.5], [-24, 24]);
  const spotlightY = useTransform(smoothY, [-0.5, 0.5], [-24, 24]);

  const handleAstrolabeMove = (e) => {
    if (prefersReducedMotion || !astrolabeRef.current) return;
    const rect = astrolabeRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(Math.max(-0.5, Math.min(0.5, x)));
    pointerY.set(Math.max(-0.5, Math.min(0.5, y)));
  };

  const handleAstrolabeLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleNavigate = (tabName) => {
    if (onSelectTab && tabName) {
      onSelectTab(tabName);
    }
    const target = document.getElementById('portfolio');
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <header className="relative min-h-screen w-full overflow-hidden bg-hextech-void text-slate-100 flex flex-col justify-between">
      {/* Layered Arcane Atmospheric Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_28%,_rgba(0,212,255,0.16),_transparent_50%),radial-gradient(ellipse_at_15%_85%,_rgba(37,99,235,0.2),_transparent_52%),linear-gradient(180deg,_#040814_0%,_#071124_58%,_#040814_100%)]" />
      <div className="absolute inset-0 hextech-grid opacity-60 pointer-events-none" />
      <div className="absolute inset-0 hextech-noise pointer-events-none" />

      {/* Subtle Ambient Arcane Motes */}
      <HextechCanvas />

      {/* Architectural Corner Rules */}
      <div className="pointer-events-none absolute top-4 left-4 w-24 h-24 border-l border-t border-hextech-blue/25 hidden sm:block" />
      <div className="pointer-events-none absolute top-4 right-4 w-24 h-24 border-r border-t border-hextech-gold/25 hidden sm:block" />

      {/* Top Navigation */}
      <nav
        aria-label="Primary"
        className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-10 pt-6 pb-4 flex flex-wrap items-center justify-center md:justify-between gap-4"
      >
        <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7">
          {NAV_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => handleNavigate(tab)}
              className="font-rajdhani text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-slate-300 hover:text-hextech-blue transition-colors relative group py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-hextech-blue/70 rounded-sm"
            >
              {tab}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-hextech-blue to-hextech-gold group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2.5 px-3.5 py-1.5 rounded-sm border border-hextech-blue/25 bg-hextech-surface/60 backdrop-blur-md">
          <span className="w-1.5 h-1.5 rounded-full bg-hextech-blue shadow-[0_0_8px_#00D4FF]" />
          <span className="font-rajdhani text-xs font-semibold tracking-[0.16em] text-slate-200 uppercase">
            Quezon City, PH <span className="text-hextech-gold/80 mx-1">·</span> PSA
          </span>
        </div>
      </nav>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-10 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Typography & Actions */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-3 mb-5"
          >
            <span className="w-6 h-[1.5px] bg-hextech-gold hidden sm:inline-block" />
            <span className="font-rajdhani text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-hextech-cyan">
              Information Systems Analyst <span className="text-hextech-gold mx-1.5">·</span> Full-Stack Developer
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="font-cinzel text-5xl sm:text-6xl md:text-7xl xl:text-[5.5rem] font-extrabold tracking-[0.08em] leading-[1.04] uppercase bg-gradient-to-b from-white via-sky-100 to-hextech-blue bg-clip-text text-transparent hextech-text-glow"
          >
            RAFAEL
          </motion.h1>

          {/* Architectural Hairline Divider */}
          <motion.div
            initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="w-40 sm:w-56 h-[1.5px] my-6 bg-gradient-to-r from-hextech-blue via-hextech-gold/80 to-transparent origin-center lg:origin-left"
          />

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="max-w-xl font-poppins text-sm sm:text-base text-slate-300/95 leading-relaxed"
          >
            Building production web systems, RESTful APIs, and internal platforms for the{' '}
            <span className="text-white font-medium">Philippine Statistics Authority</span>,{' '}
            <span className="text-white font-medium">GFMIC</span>, and{' '}
            <span className="text-white font-medium">PUPQC</span> using{' '}
            <span className="text-hextech-cyan font-medium">Django</span>,{' '}
            <span className="text-hextech-cyan font-medium">Laravel</span>, and{' '}
            <span className="text-hextech-cyan font-medium">React</span>.
          </motion.p>

          {/* Grounded Stack Bar */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34 }}
            className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2"
          >
            {CORE_STACK.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-[11px] font-rajdhani font-semibold uppercase tracking-[0.14em] text-slate-300 border border-hextech-blue/20 bg-hextech-surface/55 rounded-sm"
              >
                {tech}
              </span>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
          >
            <button
              type="button"
              onClick={() => handleNavigate('Projects')}
              className="hextech-frame px-7 py-3.5 rounded-sm font-rajdhani font-bold text-sm sm:text-base uppercase tracking-[0.18em] text-hextech-void bg-gradient-to-r from-hextech-blue via-sky-300 to-hextech-cyan hover:brightness-110 transition-all duration-300 shadow-[0_0_26px_rgba(0,212,255,0.38)] hover:shadow-[0_0_36px_rgba(0,212,255,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Explore Projects
            </button>

            <button
              type="button"
              onClick={() => handleNavigate('About Me')}
              className="hextech-frame px-7 py-3.5 rounded-sm font-rajdhani font-bold text-sm sm:text-base uppercase tracking-[0.18em] text-hextech-goldLight border border-hextech-blue/45 bg-hextech-surface/70 hover:bg-hextech-blue/15 hover:border-hextech-blue transition-all duration-300 backdrop-blur-md focus:outline-none focus-visible:ring-2 focus-visible:ring-hextech-blue"
            >
              About Me
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.52 }}
            className="mt-8 flex items-center gap-3.5"
          >
            <span className="font-rajdhani text-xs uppercase tracking-[0.22em] text-slate-400 hidden sm:inline">
              Connect
            </span>
            <span className="w-6 h-[1px] bg-hextech-blue/35 hidden sm:inline-block" />
            <a
              href="https://www.linkedin.com/in/rafael-joar-parungao-330a202b9/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-sm flex items-center justify-center border border-hextech-blue/30 bg-hextech-surface/65 text-slate-200 hover:text-hextech-blue hover:border-hextech-blue hover:shadow-[0_0_16px_rgba(0,212,255,0.35)] transition-all duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-hextech-blue"
            >
              <FaLinkedin className="text-base" />
            </a>
            <a
              href="https://profile.indeed.com/p/rafaelp-yky264f"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Indeed"
              className="w-10 h-10 rounded-sm flex items-center justify-center border border-hextech-blue/30 bg-hextech-surface/65 text-slate-200 hover:text-hextech-blue hover:border-hextech-blue hover:shadow-[0_0_16px_rgba(0,212,255,0.35)] transition-all duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-hextech-blue"
            >
              <SiIndeed className="text-base" />
            </a>
            <a
              href="https://github.com/rjdparungao"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-sm flex items-center justify-center border border-hextech-blue/30 bg-hextech-surface/65 text-slate-200 hover:text-hextech-blue hover:border-hextech-blue hover:shadow-[0_0_16px_rgba(0,212,255,0.35)] transition-all duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-hextech-blue"
            >
              <FaGithub className="text-base" />
            </a>
          </motion.div>
        </div>

        {/* Right Column: Interactive Hextech Astrolabe & Portrait Core */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.16 }}
          className="lg:col-span-5 flex flex-col items-center justify-center order-1 lg:order-2"
        >
          <div
            ref={astrolabeRef}
            onMouseMove={handleAstrolabeMove}
            onMouseLeave={handleAstrolabeLeave}
            style={{ perspective: 900 }}
            className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center"
          >
            {/* Mouse-Reactive Hextech Blue Spotlight */}
            <motion.div
              style={prefersReducedMotion ? undefined : { x: spotlightX, y: spotlightY }}
              className="absolute inset-4 rounded-full bg-hextech-blue/20 blur-3xl animate-pulse-glow pointer-events-none"
            />
            <div className="absolute inset-12 rounded-full bg-blue-600/25 blur-2xl pointer-events-none" />

            {/* Parallax Outer Astrolabe SVG */}
            <motion.div
              style={prefersReducedMotion ? undefined : { x: ringShiftX, y: ringShiftY }}
              className="absolute inset-0 pointer-events-none"
            >
              <svg
                viewBox="0 0 400 400"
                className="w-full h-full animate-spin-slow"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="hexBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.85" />
                    <stop offset="50%" stopColor="#2563EB" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#C89B3C" stopOpacity="0.75" />
                  </linearGradient>
                </defs>
                <circle
                  cx="200"
                  cy="200"
                  r="188"
                  fill="none"
                  stroke="url(#hexBlueGrad)"
                  strokeWidth="1.4"
                  strokeDasharray="10 8"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="172"
                  fill="none"
                  stroke="#00D4FF"
                  strokeOpacity="0.25"
                  strokeWidth="1"
                />
                {/* Cardinal Diamonds */}
                <polygon points="200,5 205,15 200,25 195,15" fill="#00D4FF" fillOpacity="0.85" />
                <polygon points="200,375 205,385 200,395 195,385" fill="#C89B3C" fillOpacity="0.8" />
                <polygon points="5,200 15,195 25,200 15,205" fill="#00D4FF" fillOpacity="0.65" />
                <polygon points="375,200 385,195 395,200 385,205" fill="#00D4FF" fillOpacity="0.65" />
              </svg>
            </motion.div>

            {/* Inner Counter-Rotating Geometric Hextech Ring */}
            <svg
              viewBox="0 0 400 400"
              className="absolute inset-0 w-full h-full animate-spin-reverse-slower pointer-events-none"
              aria-hidden="true"
            >
              <polygon
                points="200,46 333,123 333,277 200,354 67,277 67,123"
                fill="none"
                stroke="#00D4FF"
                strokeOpacity="0.32"
                strokeWidth="1.3"
              />
              <circle
                cx="200"
                cy="200"
                r="142"
                fill="none"
                stroke="#C89B3C"
                strokeOpacity="0.42"
                strokeWidth="1.1"
                strokeDasharray="4 12"
              />
            </svg>

            {/* 3D Tilt Portrait Core */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { rotateX, rotateY, transformStyle: 'preserve-3d' }
              }
              className="relative w-44 h-44 sm:w-56 sm:h-56 rounded-full p-[3px] bg-gradient-to-br from-hextech-blue via-sky-300 to-hextech-gold shadow-[0_0_45px_rgba(0,212,255,0.4)]"
            >
              <div className="w-full h-full rounded-full overflow-hidden bg-hextech-deep border-2 border-hextech-void">
                <img
                  src={profileImage}
                  alt="Rafael Parungao"
                  className="w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-700"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Minimal Hairline Scroll Cue */}
      <div className="relative z-10 pb-6 flex flex-col items-center justify-center">
        <button
          type="button"
          onClick={() => handleNavigate()}
          className="group flex flex-col items-center gap-2 text-slate-400 hover:text-hextech-blue transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-hextech-blue/70 rounded-sm px-2 py-1"
          aria-label="Scroll to portfolio"
        >
          <span className="font-rajdhani text-[11px] font-semibold uppercase tracking-[0.28em]">
            Explore
          </span>
          <span className="w-[1px] h-7 bg-gradient-to-b from-hextech-blue/80 via-hextech-blue/30 to-transparent group-hover:h-9 transition-all duration-300" />
        </button>
      </div>
    </header>
  );
}

export default ArcaneHero;
