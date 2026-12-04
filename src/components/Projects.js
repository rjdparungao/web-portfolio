import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SiDjango,
  SiLaravel,
  SiMysql,
  SiGithub,
  SiBootstrap,
  SiPostman,
  SiJquery,
  SiDocker,
  SiGithubactions,
  SiHostinger,
  SiPhp,
} from 'react-icons/si';
import { FaExternalLinkAlt, FaLock, FaExpandAlt, FaTimes } from 'react-icons/fa';

import LazyImage from './LazyImage';
import gunifyLandingPage from '../assets/projects/gunify/gunify-landingpage.png';
import alpsLandingPage from '../assets/projects/alps/alps-calendar.png';
import dalayLandingPage from '../assets/projects/dalay/dalay-login.png';
import crgsLoginPage from '../assets/projects/crgs/crgs-login.jpg';
import bitboLoginPage from '../assets/projects/bitbo/bitbo-login.png';
import eventLandingPage from '../assets/projects/gunify/gunify-event.png';
import financeLandingPage from '../assets/projects/gunify/gunify-finance.png';

const FILTERS = ['All', 'Django', 'Laravel', 'PHP'];

const projects = [
  {
    title: 'GUnify Information System',
    client: 'GFMIC',
    period: 'Jul 2024 – Mar 2025',
    primaryStack: 'Django',
    featured: true,
    description:
      'Built GUnify Information System — a modular platform combining event, member, finance, and web portal management through scalable microservices for seamless operations.',
    image: gunifyLandingPage,
    url: 'http://portal.gfmic.ph',
    stack: [
      { icon: <SiDjango />, name: 'Django' },
      { icon: <SiDocker />, name: 'Docker' },
      { icon: <SiMysql />, name: 'MySQL' },
      { icon: <SiGithubactions />, name: 'GitHub Actions' },
      { icon: <SiBootstrap />, name: 'Bootstrap' },
      { icon: <SiHostinger />, name: 'Hostinger' },
      { icon: <SiJquery />, name: 'jQuery' },
      { icon: <SiPostman />, name: 'Postman' },
      { icon: <SiGithub />, name: 'GitHub' },
    ],
  },
  {
    title: 'ALPS Calendar',
    client: 'ALPS',
    period: 'Oct 2024 – Feb 2025',
    primaryStack: 'Laravel',
    featured: false,
    description:
      'Developed a dynamic calendar system for ALPS to schedule trainings, assign facilitators and clients, and manage facilitator unavailability — enhancing coordination and efficiency.',
    image: alpsLandingPage,
    url: 'https://alpscalendar.com/',
    stack: [
      { icon: <SiLaravel />, name: 'Laravel' },
      { icon: <SiMysql />, name: 'MySQL' },
      { icon: <SiGithubactions />, name: 'GitHub Actions' },
      { icon: <SiBootstrap />, name: 'Bootstrap' },
      { icon: <SiHostinger />, name: 'Hostinger' },
      { icon: <SiJquery />, name: 'jQuery' },
      { icon: <SiPostman />, name: 'Postman' },
      { icon: <SiGithub />, name: 'GitHub' },
    ],
  },
  {
    title: 'DALAY',
    client: 'GFMIC',
    period: 'Feb 2023 – Feb 2025',
    primaryStack: 'Laravel',
    featured: false,
    description:
      'Created DALAY, a barangay management system with vaccine tracking and a forecasting algorithm — improving health service planning and distribution efficiency.',
    image: dalayLandingPage,
    url: 'https://trial-dalay.gfmic.ph/',
    stack: [
      { icon: <SiLaravel />, name: 'Laravel' },
      { icon: <SiMysql />, name: 'MySQL' },
      { icon: <SiGithubactions />, name: 'GitHub Actions' },
      { icon: <SiBootstrap />, name: 'Bootstrap' },
      { icon: <SiHostinger />, name: 'Hostinger' },
      { icon: <SiJquery />, name: 'jQuery' },
      { icon: <SiPostman />, name: 'Postman' },
      { icon: <SiGithub />, name: 'GitHub' },
    ],
  },
  {
    title: 'Collection Report Generator System',
    client: 'PUPQC',
    period: 'Mar 2025 – Jun 2025',
    primaryStack: 'PHP',
    featured: false,
    description:
      'Built CRGS, a collection and deposit tracking system with receipt printing and automated report generation — streamlining daily financial operations for the institution.',
    image: crgsLoginPage,
    url: null,
    stack: [
      { icon: <SiPhp />, name: 'PHP' },
      { icon: <SiMysql />, name: 'MySQL' },
      { icon: <SiBootstrap />, name: 'Bootstrap' },
      { icon: <SiJquery />, name: 'jQuery' },
      { icon: <SiGithub />, name: 'GitHub' },
    ],
  },
  {
    title: 'BitBo',
    client: 'GFMIC',
    period: 'Feb 2023 – Feb 2025',
    primaryStack: 'Laravel',
    featured: false,
    description:
      'Developed BitBo, a barangay management system for tracking residents, blotters, ordinances, and certifications — streamlining operations and improving records and reporting.',
    image: bitboLoginPage,
    url: null,
    stack: [
      { icon: <SiLaravel />, name: 'Laravel' },
      { icon: <SiMysql />, name: 'MySQL' },
      { icon: <SiGithubactions />, name: 'GitHub Actions' },
      { icon: <SiBootstrap />, name: 'Bootstrap' },
      { icon: <SiHostinger />, name: 'Hostinger' },
      { icon: <SiJquery />, name: 'jQuery' },
      { icon: <SiPostman />, name: 'Postman' },
      { icon: <SiGithub />, name: 'GitHub' },
    ],
  },
  {
    title: 'GUnify Event Module V2',
    client: 'GFMIC',
    period: 'Feb 2023 – Feb 2025',
    primaryStack: 'Django',
    featured: false,
    description:
      'Built GUnify Event Module V2 to manage event posts, speakers, attendees, and waitlists — streamlining event flow and automating certificate generation.',
    image: eventLandingPage,
    url: 'http://event.gfmic.ph/',
    stack: [
      { icon: <SiDjango />, name: 'Django' },
      { icon: <SiDocker />, name: 'Docker' },
      { icon: <SiMysql />, name: 'MySQL' },
      { icon: <SiGithubactions />, name: 'GitHub Actions' },
      { icon: <SiBootstrap />, name: 'Bootstrap' },
      { icon: <SiHostinger />, name: 'Hostinger' },
      { icon: <SiJquery />, name: 'jQuery' },
      { icon: <SiPostman />, name: 'Postman' },
      { icon: <SiGithub />, name: 'GitHub' },
    ],
  },
  {
    title: 'GUnify Finance Module V2',
    client: 'GFMIC',
    period: 'Feb 2023 – Feb 2025',
    primaryStack: 'Django',
    featured: false,
    description:
      'Developed GUnify Finance Module V2 to manage collections from events and memberships — automating revenue tracking and financial report generation.',
    image: financeLandingPage,
    url: 'http://finance.gfmic.ph/',
    stack: [
      { icon: <SiDjango />, name: 'Django' },
      { icon: <SiDocker />, name: 'Docker' },
      { icon: <SiMysql />, name: 'MySQL' },
      { icon: <SiGithubactions />, name: 'GitHub Actions' },
      { icon: <SiBootstrap />, name: 'Bootstrap' },
      { icon: <SiHostinger />, name: 'Hostinger' },
      { icon: <SiJquery />, name: 'jQuery' },
      { icon: <SiPostman />, name: 'Postman' },
      { icon: <SiGithub />, name: 'GitHub' },
    ],
  },
];

function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.primaryStack === activeFilter);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <div className="space-y-8">
      {/* Section Header + Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-hextech-blue/20 pb-5">
        <div>
          <p className="font-rajdhani text-xs font-semibold uppercase tracking-[0.26em] text-hextech-gold">
            Selected Systems
          </p>
          <h2 className="font-cinzel text-3xl sm:text-4xl font-bold uppercase tracking-wider text-white mt-1">
            Deployed <span className="text-hextech-blue">Projects</span>
          </h2>
        </div>

        {/* Filter Chips */}
        <div
          role="group"
          aria-label="Filter projects by backend stack"
          className="flex flex-wrap items-center gap-2"
        >
          {FILTERS.map((filter) => {
            const count =
              filter === 'All'
                ? projects.length
                : projects.filter((p) => p.primaryStack === filter).length;
            const isSelected = activeFilter === filter;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isSelected}
                className={`relative px-3.5 py-1.5 font-rajdhani text-xs font-bold uppercase tracking-[0.16em] rounded-sm border transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-hextech-blue ${
                  isSelected
                    ? 'text-hextech-blue border-hextech-blue/70'
                    : 'bg-hextech-deep/70 text-slate-400 border-hextech-blue/15 hover:text-slate-100 hover:border-hextech-blue/40'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-sm bg-hextech-blue/15 shadow-[0_0_14px_rgba(0,212,255,0.25)] pointer-events-none"
                  />
                )}
                <span className="relative z-10">
                  {filter}{' '}
                  <span className="opacity-70 ml-0.5">({count})</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.045, delayChildren: 0.02 },
            },
            exit: {
              opacity: 0,
              y: -6,
              transition: { duration: 0.15, ease: 'easeIn' },
            },
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project) => {
            const isFeatured = project.featured && activeFilter === 'All';
            const visibleStack = project.stack.slice(0, isFeatured ? 6 : 4);
            const remainingCount = project.stack.length - visibleStack.length;

            return (
              <motion.article
                key={project.title}
                variants={{
                  hidden: { opacity: 0, y: 14, scale: 0.985 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className={`group relative flex flex-col justify-between bg-hextech-surface/60 border border-hextech-blue/25 hover:border-hextech-blue/70 rounded-sm backdrop-blur-md overflow-hidden transition-colors duration-300 hover:shadow-[0_0_28px_rgba(0,212,255,0.16)] ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Preview Image */}
                <div
                  className={`relative overflow-hidden bg-hextech-deep border-b border-hextech-blue/20 ${
                    isFeatured ? 'h-56 sm:h-64' : 'h-48'
                  }`}
                >
                  <LazyImage
                    src={project.image}
                    alt={`${project.title} Screenshot`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-hextech-void/90 via-hextech-void/25 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 text-[11px] font-rajdhani font-bold uppercase tracking-[0.18em] text-hextech-cyan bg-hextech-void/85 border border-hextech-blue/40 rounded-sm">
                        {project.client}
                      </span>
                      {isFeatured && (
                        <span className="px-2.5 py-0.5 text-[10px] font-rajdhani font-bold uppercase tracking-[0.18em] text-hextech-goldLight bg-hextech-void/85 border border-hextech-gold/50 rounded-sm">
                          Flagship System
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect ${project.title} details`}
                      className="p-2 text-slate-200 bg-hextech-void/80 hover:bg-hextech-blue hover:text-hextech-void border border-hextech-blue/40 rounded-sm transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-hextech-blue"
                    >
                      <FaExpandAlt className="text-xs" />
                    </button>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-rajdhani text-xs uppercase tracking-[0.16em] text-hextech-gold">
                        {project.period}
                      </span>

                      {project.url ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-rajdhani font-bold uppercase tracking-[0.16em] text-hextech-blue hover:text-hextech-goldLight transition-colors"
                        >
                          Live Site
                          <FaExternalLinkAlt className="text-[10px]" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-rajdhani font-bold uppercase tracking-[0.16em] text-hextech-goldLight bg-hextech-deep/90 border border-hextech-gold/35 rounded-sm">
                          <FaLock className="text-hextech-gold text-[9px]" />
                          Internal Deployment
                        </span>
                      )}
                    </div>

                    <h3 className="font-cinzel text-base sm:text-lg font-bold text-white tracking-wide group-hover:text-hextech-cyan transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 font-poppins text-xs sm:text-sm text-slate-300/90 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Labeled Tech Pills */}
                  <div className="mt-5 pt-4 border-t border-hextech-blue/15 flex flex-wrap items-center gap-2">
                    {visibleStack.map((tech) => (
                      <span
                        key={tech.name}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-rajdhani font-semibold tracking-wider text-slate-200 bg-hextech-deep/85 border border-hextech-blue/20 rounded-sm"
                      >
                        <span className="text-hextech-blue text-xs">{tech.icon}</span>
                        {tech.name}
                      </span>
                    ))}
                    {remainingCount > 0 && (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="px-2 py-1 text-[11px] font-rajdhani font-bold tracking-wider text-hextech-cyan bg-hextech-blue/10 border border-hextech-blue/30 hover:border-hextech-blue rounded-sm transition-colors"
                      >
                        +{remainingCount} more
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-hextech-void/85 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-hextech-surface border border-hextech-blue/50 rounded-sm overflow-hidden shadow-[0_0_40px_rgba(0,212,255,0.2)] max-h-[90vh] flex flex-col"
            >
              <div className="relative h-56 sm:h-64 bg-hextech-deep border-b border-hextech-blue/25 shrink-0">
                <img
                  src={selectedProject.image}
                  alt={`${selectedProject.title} Screenshot`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-hextech-surface via-transparent to-hextech-void/40" />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-3 right-3 p-2 bg-hextech-void/85 text-slate-200 hover:text-hextech-blue border border-hextech-blue/40 rounded-sm transition-colors"
                >
                  <FaTimes />
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 text-xs font-rajdhani font-bold uppercase tracking-[0.18em] text-hextech-cyan bg-hextech-deep border border-hextech-blue/35 rounded-sm">
                      {selectedProject.client}
                    </span>
                    <span className="font-rajdhani text-xs uppercase tracking-[0.16em] text-hextech-gold">
                      {selectedProject.period}
                    </span>
                  </div>

                  {selectedProject.url ? (
                    <a
                      href={selectedProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 font-rajdhani text-xs font-bold uppercase tracking-[0.18em] text-hextech-void bg-hextech-blue hover:bg-sky-300 rounded-sm transition-colors"
                    >
                      Visit Project
                      <FaExternalLinkAlt className="text-[10px]" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-rajdhani font-bold uppercase tracking-[0.16em] text-hextech-goldLight bg-hextech-deep border border-hextech-gold/40 rounded-sm">
                      <FaLock className="text-hextech-gold text-[10px]" />
                      Internal Deployment
                    </span>
                  )}
                </div>

                <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-white">
                  {selectedProject.title}
                </h3>

                <p className="font-poppins text-sm text-slate-300 leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="pt-3 border-t border-hextech-blue/15">
                  <p className="font-rajdhani text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-3">
                    Full Technology Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech.name}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-rajdhani font-semibold tracking-wider text-slate-100 bg-hextech-deep border border-hextech-blue/25 rounded-sm"
                      >
                        <span className="text-hextech-blue">{tech.icon}</span>
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Projects;
