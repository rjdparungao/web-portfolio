import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SiDjango,
  SiLaravel,
  SiMysql,
  SiPostgresql,
  SiGithub,
  SiBootstrap,
  SiPostman,
  SiJavascript,
  SiJquery,
  SiDocker,
  SiWordpress,
  SiReact,
  SiTailwindcss,
  SiGithubactions,
  SiAxios,
} from 'react-icons/si';
import { FaServer, FaTerminal, FaLayerGroup, FaShieldAlt } from 'react-icons/fa';

const CATEGORIES = ['All', 'Backend', 'Frontend', 'Database', 'DevOps & Tools'];

const technologies = [
  { name: 'Python Django', icon: <SiDjango />, category: 'Backend', core: true },
  { name: 'PHP Laravel', icon: <SiLaravel />, category: 'Backend', core: true },
  { name: 'RESTful APIs', icon: <FaServer />, category: 'Backend', core: true },
  { name: 'ReactJS', icon: <SiReact />, category: 'Frontend', core: true },
  { name: 'Tailwind CSS', icon: <SiTailwindcss />, category: 'Frontend', core: true },
  { name: 'JavaScript', icon: <SiJavascript />, category: 'Frontend', core: false },
  { name: 'PostgreSQL', icon: <SiPostgresql />, category: 'Database', core: true },
  { name: 'MySQL', icon: <SiMysql />, category: 'Database', core: true },
  { name: 'Docker', icon: <SiDocker />, category: 'DevOps & Tools', core: true },
  { name: 'CI/CD Workflows', icon: <SiGithubactions />, category: 'DevOps & Tools', core: false },
  { name: 'GitHub (GUI & CLI)', icon: <SiGithub />, category: 'DevOps & Tools', core: false },
  { name: 'Postman', icon: <SiPostman />, category: 'DevOps & Tools', core: false },
  { name: 'Ajax / Axios', icon: <SiAxios />, category: 'Frontend', core: false },
  { name: 'Bootstrap', icon: <SiBootstrap />, category: 'Frontend', core: false },
  { name: 'jQuery', icon: <SiJquery />, category: 'Frontend', core: false },
  { name: 'WordPress', icon: <SiWordpress />, category: 'Frontend', core: false },
];

const specs = [
  {
    icon: <FaTerminal className="text-hextech-blue text-base" />,
    label: 'Current Role',
    value: 'Information Systems Analyst · PSA',
  },
  {
    icon: <FaLayerGroup className="text-hextech-cyan text-base" />,
    label: 'Engineering Focus',
    value: 'Backend APIs & Full-Stack Web',
  },
  {
    icon: <FaShieldAlt className="text-hextech-gold text-base" />,
    label: 'Production Track Record',
    value: 'PSA, GFMIC Inc. & PUPQC Systems',
  },
];

function AboutMe() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredTech =
    selectedCategory === 'All'
      ? technologies
      : technologies.filter((t) => t.category === selectedCategory);

  return (
    <div className="space-y-10">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-hextech-blue/20 pb-5">
        <div>
          <p className="font-rajdhani text-xs font-semibold uppercase tracking-[0.26em] text-hextech-gold">
            Profile &amp; Capabilities
          </p>
          <h2 className="font-cinzel text-3xl sm:text-4xl font-bold uppercase tracking-wider text-white mt-1">
            About <span className="text-hextech-blue">Me</span>
          </h2>
        </div>
        <p className="font-rajdhani text-sm uppercase tracking-[0.18em] text-slate-400">
          Information Systems Analyst &amp; Full-Stack Developer
        </p>
      </div>

      {/* Top Grid: Profile Narrative + Quick Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Profile Panel */}
        <div className="lg:col-span-8 relative p-6 sm:p-8 bg-hextech-surface/60 border border-hextech-blue/25 rounded-sm backdrop-blur-md">
          {/* Subtle corner ticks */}
          <span className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-hextech-blue/80" />
          <span className="pointer-events-none absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-hextech-gold/70" />
          <span className="pointer-events-none absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-hextech-gold/70" />
          <span className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-hextech-blue/80" />

          <div className="flex items-center gap-3 mb-5">
            <span className="w-2 h-2 rotate-45 bg-hextech-blue shadow-[0_0_8px_#00D4FF]" />
            <h3 className="font-cinzel text-lg sm:text-xl font-bold uppercase tracking-widest text-hextech-goldLight">
              Engineering Overview
            </h3>
          </div>

          <p className="font-poppins text-sm sm:text-base text-slate-200 leading-relaxed">
            I&apos;m a{' '}
            <span className="text-hextech-cyan font-semibold">Full-Stack Developer</span>{' '}
            and{' '}
            <span className="text-hextech-cyan font-semibold">
              Information Systems Analyst
            </span>{' '}
            at the{' '}
            <span className="text-hextech-goldLight font-medium">
              Philippine Statistics Authority (PSA)
            </span>
            , specializing in backend architecture, RESTful APIs, and responsive web
            interfaces.
          </p>
          <p className="font-poppins text-sm sm:text-base text-slate-300/90 leading-relaxed mt-4">
            Beyond public-sector information systems, I&apos;ve led and delivered
            production platforms for{' '}
            <span className="text-hextech-goldLight font-medium">GFMIC Inc.</span>,{' '}
            <span className="text-hextech-goldLight font-medium">PUPQC</span>, and
            external client teams — focusing on maintainable code, automated CI/CD
            workflows, and software that solves real operational bottlenecks.
          </p>
        </div>

        {/* Quick Specs Column */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-4">
          {specs.map((spec) => (
            <div
              key={spec.label}
              className="flex items-center gap-4 p-4 sm:p-5 bg-hextech-deep/80 border border-hextech-blue/20 hover:border-hextech-blue/50 rounded-sm transition-colors duration-200"
            >
              <div className="w-10 h-10 shrink-0 flex items-center justify-center bg-hextech-surface border border-hextech-blue/30 rounded-sm">
                {spec.icon}
              </div>
              <div className="min-w-0">
                <p className="font-rajdhani text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  {spec.label}
                </p>
                <p className="font-rajdhani text-base font-bold text-slate-100 tracking-wide truncate">
                  {spec.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Skills & Interactive Category Filter */}
      <div className="relative p-6 sm:p-8 bg-hextech-surface/50 border border-hextech-blue/25 rounded-sm backdrop-blur-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rotate-45 bg-hextech-gold shadow-[0_0_8px_#C89B3C]" />
            <h3 className="font-cinzel text-lg sm:text-xl font-bold uppercase tracking-widest text-hextech-goldLight">
              Technical Stack
            </h3>
            <span className="font-rajdhani text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 ml-1">
              ({filteredTech.length})
            </span>
          </div>

          {/* Category Filter Pills */}
          <div
            role="group"
            aria-label="Filter technologies by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isSelected}
                  className={`relative px-3 py-1.5 font-rajdhani text-xs font-bold uppercase tracking-[0.16em] rounded-sm border transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-hextech-blue ${
                    isSelected
                      ? 'text-hextech-blue border-hextech-blue/70'
                      : 'bg-hextech-deep/70 text-slate-400 border-hextech-blue/15 hover:text-slate-100 hover:border-hextech-blue/40'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="techFilterPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-sm bg-hextech-blue/15 shadow-[0_0_12px_rgba(0,212,255,0.22)] pointer-events-none"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.14 } }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5"
          >
            {filteredTech.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.045 }}
                className={`group relative flex items-center gap-3.5 p-4 rounded-sm border transition-all duration-200 ${
                  tech.core
                    ? 'bg-hextech-deep/90 border-hextech-blue/35 hover:border-hextech-blue/80 hover:shadow-[0_0_20px_rgba(0,212,255,0.16)]'
                    : 'bg-hextech-deep/60 border-hextech-blue/15 hover:border-hextech-blue/50 hover:bg-hextech-surface/70'
                }`}
              >
                <div
                  className={`text-2xl sm:text-3xl shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                    tech.core
                      ? 'text-hextech-blue'
                      : 'text-slate-300 group-hover:text-hextech-cyan'
                  }`}
                >
                  {tech.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <p className="font-rajdhani text-sm sm:text-base font-bold tracking-wide text-slate-100 group-hover:text-white truncate">
                      {tech.name}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="font-rajdhani text-[11px] uppercase tracking-[0.16em] text-slate-400">
                      {tech.category}
                    </span>
                    {tech.core && (
                      <span className="px-1.5 py-0.2 text-[9px] font-rajdhani font-bold uppercase tracking-[0.16em] text-hextech-goldLight bg-hextech-gold/15 border border-hextech-gold/35 rounded-sm">
                        Core
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default AboutMe;
