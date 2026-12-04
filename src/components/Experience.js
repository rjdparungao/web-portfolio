import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt } from 'react-icons/fa';
import pupLogo from '../assets/schools/pup-logo.png';
import srglogo from '../assets/srg-logo.png';
import psaLogo from '../assets/psa-logo.png';

const experiences = [
  {
    organization: 'Philippine Statistics Authority (PSA)',
    role: 'Information Systems Analyst',
    period: 'Present',
    logo: psaLogo,
    logoFit: 'contain',
    tag: 'Current',
    isCurrent: true,
    highlights: [
      'Develop, maintain, and optimize government statistical and information systems supporting public-sector operations.',
      'Build reliable data-driven workflows and uphold system stability across agency-level platforms.',
    ],
    scope: ['Information Systems', 'Public Sector', 'Data Workflows'],
  },
  {
    organization: 'PUP Quezon City',
    role: 'Fullstack Software Developer - Internship',
    period: 'February 2025 – June 2025',
    logo: pupLogo,
    logoFit: 'contain',
    tag: 'Internship',
    isCurrent: false,
    highlights: [
      'Built and maintained dynamic full-stack web applications using Python Django, PHP Laravel, and ReactJS.',
      'Led CI/CD workflow integration and designed scalable RESTful APIs to streamline deployments and improve performance.',
      'Collaborated across frontend and backend teams to ship production features aligned with institutional goals.',
    ],
    scope: ['Django', 'Laravel', 'ReactJS', 'REST APIs', 'CI/CD'],
  },
  {
    organization: 'Software Research Group',
    role: 'Lead Developer - External Team',
    period: 'February 2024 – June 2025',
    logo: srglogo,
    logoFit: 'cover',
    tag: 'Leadership',
    isCurrent: false,
    highlights: [
      'Led the external engineering team delivering real-world software solutions directly for outside clients.',
      'Directed technical planning, task delegation, and execution from initial concept through production deployment.',
      'Managed stakeholder communication and cross-functional coordination to keep deliverables on schedule.',
    ],
    scope: ['Technical Leadership', 'Client Delivery', 'System Architecture'],
  },
  {
    organization: 'Software Research Group',
    role: 'Assistant Overall Lead',
    period: 'February 2024 – June 2025',
    logo: srglogo,
    logoFit: 'cover',
    tag: 'Operations',
    isCurrent: false,
    highlights: [
      'Coordinated core engineering departments to align project roadmaps, timelines, and operational standards.',
      'Stepped in to resolve delivery blockers, facilitate team productivity, and maintain clear stakeholder alignment.',
    ],
    scope: ['Cross-Team Operations', 'Delivery Management', 'Stakeholder Alignment'],
  },
];

function Experience() {
  return (
    <div className="space-y-10">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-hextech-blue/20 pb-5">
        <div>
          <p className="font-rajdhani text-xs font-semibold uppercase tracking-[0.26em] text-hextech-gold">
            Career History
          </p>
          <h2 className="font-cinzel text-3xl sm:text-4xl font-bold uppercase tracking-wider text-white mt-1">
            Work <span className="text-hextech-blue">Experience</span>
          </h2>
        </div>
        <p className="font-rajdhani text-sm uppercase tracking-[0.18em] text-slate-400">
          {experiences.length} Roles · Engineering &amp; Leadership
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="relative pl-6 sm:pl-10 space-y-7 before:content-[''] before:absolute before:left-2 sm:before:left-3.5 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-hextech-blue before:via-hextech-blue/35 to-hextech-gold/30">
        {experiences.map((exp, index) => (
          <motion.article
            key={`${exp.organization}-${exp.role}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="relative"
          >
            {/* Timeline Node */}
            <span
              className={`absolute -left-[22px] sm:-left-[33px] top-7 w-3.5 h-3.5 rotate-45 bg-hextech-void border-2 ${
                exp.isCurrent
                  ? 'border-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.85)]'
                  : 'border-hextech-blue shadow-[0_0_10px_rgba(0,212,255,0.65)]'
              }`}
            />

            <div
              className={`relative p-6 sm:p-7 rounded-sm backdrop-blur-md border transition-all duration-300 ${
                exp.isCurrent
                  ? 'bg-hextech-surface/75 border-hextech-blue/55 shadow-[0_0_28px_rgba(0,212,255,0.12)]'
                  : 'bg-hextech-surface/55 border-hextech-blue/20 hover:border-hextech-blue/55'
              }`}
            >
              {/* Header Row */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-14 h-14 shrink-0 rounded-full p-[2px] ${
                      exp.isCurrent
                        ? 'bg-gradient-to-br from-emerald-400 via-hextech-blue to-hextech-gold shadow-[0_0_16px_rgba(0,212,255,0.3)]'
                        : 'bg-gradient-to-br from-hextech-blue/80 to-hextech-gold/80'
                    }`}
                  >
                    <div
                      className={`w-full h-full rounded-full overflow-hidden flex items-center justify-center ${
                        exp.logoFit === 'cover' ? 'bg-hextech-deep' : 'bg-white p-1'
                      }`}
                    >
                      <img
                        src={exp.logo}
                        alt={exp.organization}
                        className={
                          exp.logoFit === 'cover'
                            ? 'w-full h-full object-cover scale-105'
                            : 'w-full h-full object-contain'
                        }
                      />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-cinzel text-lg sm:text-xl font-bold text-white tracking-wide">
                      {exp.role}
                    </h3>
                    <p className="font-rajdhani text-sm sm:text-base font-semibold uppercase tracking-[0.14em] text-hextech-cyan">
                      {exp.organization}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
                  {exp.isCurrent ? (
                    <span className="inline-flex items-center gap-2 px-3 py-1 text-[11px] font-rajdhani font-bold uppercase tracking-[0.18em] text-emerald-300 border border-emerald-400/45 bg-emerald-500/10 rounded-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {exp.tag}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-rajdhani font-bold uppercase tracking-[0.18em] text-hextech-goldLight border border-hextech-gold/35 bg-hextech-void/70 rounded-sm">
                      <FaBriefcase className="text-hextech-gold text-[10px]" />
                      {exp.tag}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 font-rajdhani text-xs sm:text-sm tracking-wider text-slate-400">
                    <FaCalendarAlt className="text-hextech-blue/75 text-xs" />
                    {exp.period}
                  </span>
                </div>
              </div>

              {/* Impact Bullets */}
              <ul className="space-y-2.5 mb-5">
                {exp.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 font-poppins text-sm text-slate-300/95 leading-relaxed"
                  >
                    <span className="mt-2 w-1.5 h-1.5 shrink-0 rotate-45 bg-hextech-blue/80" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Scope / Tech Tags */}
              <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-hextech-blue/15">
                {exp.scope.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 font-rajdhani text-xs font-semibold uppercase tracking-[0.14em] text-slate-300 bg-hextech-deep/80 border border-hextech-blue/20 rounded-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

export default Experience;
