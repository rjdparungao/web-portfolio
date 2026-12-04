import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendarAlt } from 'react-icons/fa';
import pupLogo from '../assets/schools/pup-logo.png';
import feulogo from '../assets/schools/feulogo.png';

const educationList = [
  {
    level: 'College Education',
    school: 'Polytechnic University of the Philippines – Quezon City',
    program: 'BS in Information Technology',
    period: '2019 – Present | Graduation Date: October 2025',
    logo: pupLogo,
    badge: 'Tertiary · Primary Degree',
    primary: true,
    focus: [
      'Software Engineering & Web Systems',
      'Database Design & Backend Architecture',
      'Lead Developer, Software Research Group',
    ],
  },
  {
    level: 'Senior High School',
    school: 'Far Eastern University – Diliman',
    program: 'STEM Strand w/ Specialization in Information Technology',
    period: '2017 – 2019',
    logo: feulogo,
    badge: 'Secondary',
    primary: false,
    focus: [
      'Foundations in Computing & Programming',
      'Science, Technology, Engineering & Math',
    ],
  },
];

function Education() {
  return (
    <div className="space-y-10">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-hextech-blue/20 pb-5">
        <div>
          <p className="font-rajdhani text-xs font-semibold uppercase tracking-[0.26em] text-hextech-gold">
            Academic Background
          </p>
          <h2 className="font-cinzel text-3xl sm:text-4xl font-bold uppercase tracking-wider text-white mt-1">
            <span className="text-hextech-blue">Education</span>
          </h2>
        </div>
        <p className="font-rajdhani text-sm uppercase tracking-[0.18em] text-slate-400">
          2 Institutions · Information Technology Track
        </p>
      </div>

      {/* 2-Column Asymmetric Academic Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {educationList.map((edu, index) => (
          <motion.article
            key={edu.school}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={`relative flex flex-col justify-between p-6 sm:p-8 rounded-sm backdrop-blur-md border transition-all duration-300 ${
              edu.primary
                ? 'lg:col-span-7 bg-hextech-surface/75 border-hextech-blue/50 shadow-[0_0_28px_rgba(0,212,255,0.1)]'
                : 'lg:col-span-5 bg-hextech-surface/50 border-hextech-blue/20 hover:border-hextech-blue/50'
            }`}
          >
            {edu.primary && (
              <>
                <span className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-hextech-blue" />
                <span className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-hextech-gold" />
              </>
            )}

            <div>
              <div className="flex items-start justify-between gap-4 mb-6">
                <div
                  className={`${
                    edu.primary ? 'w-20 h-20' : 'w-16 h-16'
                  } shrink-0 rounded-full p-[2px] bg-gradient-to-br from-hextech-blue to-hextech-gold shadow-[0_0_16px_rgba(0,212,255,0.25)]`}
                >
                  <div className="w-full h-full rounded-full bg-white p-1.5 flex items-center justify-center overflow-hidden">
                    <img
                      src={edu.logo}
                      alt={edu.school}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-rajdhani font-bold uppercase tracking-[0.18em] text-hextech-blue border border-hextech-blue/35 bg-hextech-void/75 rounded-sm">
                    <FaGraduationCap className="text-xs" />
                    {edu.level}
                  </span>
                  <span className="font-rajdhani text-xs uppercase tracking-[0.16em] text-hextech-gold">
                    {edu.badge}
                  </span>
                </div>
              </div>

              <h3
                className={`font-cinzel font-bold text-white tracking-wide leading-snug ${
                  edu.primary ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
                }`}
              >
                {edu.school}
              </h3>

              <p className="font-poppins text-sm sm:text-base text-hextech-cyan font-medium mt-2">
                {edu.program}
              </p>

              <ul className="mt-5 space-y-2">
                {edu.focus.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 font-poppins text-xs sm:text-sm text-slate-300/90"
                  >
                    <span className="w-1.5 h-1.5 shrink-0 rotate-45 bg-hextech-gold/80" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-hextech-blue/15 flex items-center gap-2 text-xs sm:text-sm font-rajdhani tracking-wider text-slate-400">
              <FaCalendarAlt className="text-hextech-gold/80 shrink-0" />
              <span>{edu.period}</span>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

export default Education;
