import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCertificate, FaCheck, FaRegCopy } from 'react-icons/fa';
import fortinetLogo from '../assets/certifications/fortinet.png';
import mablLogo from '../assets/certifications/mabl.jpg';
import soloLearnLogo from '../assets/certifications/solo-learn.png';

const certifications = [
  {
    title: 'Fortinet Certified Fundamentals in Cybersecurity',
    issuer: 'Fortinet',
    credentialId: '2761837082RP',
    date: 'Issued: Jul 2024 · Expires: Jul 2026',
    status: 'Active',
    logo: fortinetLogo,
  },
  {
    title: 'mabl Skills Certification: Foundations',
    issuer: 'mabl',
    credentialId: 'pxxo9ogohkgv',
    date: 'Issued: May 2024',
    status: 'Completed',
    logo: mablLogo,
  },
  {
    title: 'PHP Fundamentals',
    issuer: 'Sololearn',
    credentialId: 'CT-JGUOYXO8',
    date: 'Issued: Oct 2022',
    status: 'Completed',
    logo: soloLearnLogo,
  },
  {
    title: 'Web Development Fundamentals',
    issuer: 'Sololearn',
    credentialId: 'CT-OCNQ9IGG',
    date: 'Issued: Sep 2022',
    status: 'Completed',
    logo: soloLearnLogo,
  },
];

function Certifications() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (credentialId) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(credentialId).catch(() => {});
    }
    setCopiedId(credentialId);
    setTimeout(() => {
      setCopiedId((current) => (current === credentialId ? null : current));
    }, 1800);
  };

  return (
    <div className="space-y-10">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-hextech-blue/20 pb-5">
        <div>
          <p className="font-rajdhani text-xs font-semibold uppercase tracking-[0.26em] text-hextech-gold">
            Verified Credentials
          </p>
          <h2 className="font-cinzel text-3xl sm:text-4xl font-bold uppercase tracking-wider text-white mt-1">
            Licenses &amp; <span className="text-hextech-blue">Certifications</span>
          </h2>
        </div>
        <p className="font-rajdhani text-sm uppercase tracking-[0.18em] text-slate-400">
          {certifications.length} Credentials · Click ID to Copy
        </p>
      </div>

      {/* Certifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certifications.map((cert, index) => {
          const isCopied = copiedId === cert.credentialId;
          const isActive = cert.status === 'Active';

          return (
            <motion.article
              key={cert.credentialId}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              className="group relative p-6 bg-hextech-surface/60 border border-hextech-blue/25 hover:border-hextech-blue/65 rounded-sm backdrop-blur-md transition-all duration-300 hover:shadow-[0_0_24px_rgba(0,212,255,0.14)] flex flex-col justify-between"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 shrink-0 rounded-full p-[2px] bg-gradient-to-br from-hextech-blue to-hextech-gold">
                  <div className="w-full h-full rounded-full bg-white p-1 flex items-center justify-center overflow-hidden">
                    <img
                      src={cert.logo}
                      alt={cert.issuer}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2 text-hextech-goldLight">
                      <FaCertificate className="text-hextech-gold text-xs shrink-0" />
                      <span className="font-rajdhani text-xs font-bold uppercase tracking-[0.18em]">
                        {cert.issuer}
                      </span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-rajdhani font-bold uppercase tracking-[0.16em] rounded-sm border ${
                        isActive
                          ? 'text-emerald-300 border-emerald-400/40 bg-emerald-500/10'
                          : 'text-slate-300 border-hextech-blue/25 bg-hextech-deep/70'
                      }`}
                    >
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      )}
                      {cert.status}
                    </span>
                  </div>

                  <h3 className="font-cinzel text-base sm:text-lg font-bold text-white leading-snug group-hover:text-hextech-cyan transition-colors">
                    {cert.title}
                  </h3>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-hextech-blue/15 flex flex-wrap items-center justify-between gap-3 text-xs font-rajdhani">
                <button
                  type="button"
                  onClick={() => handleCopy(cert.credentialId)}
                  title="Copy Credential ID"
                  className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-sm border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-hextech-blue ${
                    isCopied
                      ? 'bg-emerald-500/15 border-emerald-400/60 text-emerald-300'
                      : 'bg-hextech-void/80 border-hextech-blue/30 text-hextech-cyan hover:border-hextech-blue hover:bg-hextech-blue/10'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <FaCheck className="text-[11px]" />
                      <span className="uppercase tracking-wider font-bold">Copied</span>
                    </>
                  ) : (
                    <>
                      <FaRegCopy className="text-[11px] text-hextech-blue" />
                      <span className="tracking-wider uppercase">
                        ID: {cert.credentialId}
                      </span>
                    </>
                  )}
                </button>
                <span className="text-slate-400 tracking-wider">{cert.date}</span>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}

export default Certifications;
