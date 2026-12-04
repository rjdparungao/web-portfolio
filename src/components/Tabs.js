import React from 'react';
import { motion } from 'framer-motion';

const TABS = ['About Me', 'Experience', 'Projects', 'Education', 'Certifications'];

function Tabs({ activeTab, setActiveTab }) {
  return (
    <div className="sticky top-0 z-30 bg-hextech-void/90 backdrop-blur-md border-y border-hextech-blue/20 px-4 md:px-6">
      <div
        role="tablist"
        aria-label="Portfolio sections"
        className="max-w-7xl mx-auto flex justify-start sm:justify-center gap-2 sm:gap-6 overflow-x-auto no-scrollbar"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab;
          const tabId = `tab-${tab.toLowerCase().replace(/\s+/g, '-')}`;
          const panelId = `panel-${tab.toLowerCase().replace(/\s+/g, '-')}`;

          return (
            <button
              key={tab}
              id={tabId}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls={panelId}
              onClick={() => setActiveTab(tab)}
              className={`relative px-3 sm:px-4 py-4 font-rajdhani text-sm sm:text-base font-bold uppercase tracking-[0.18em] whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-hextech-blue/80 focus-visible:ring-inset rounded-sm ${
                isActive
                  ? 'text-hextech-blue'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              <span className="relative z-10">{tab}</span>
              {isActive && (
                <motion.span
                  layoutId="activeTabIndicator"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-hextech-blue via-sky-300 to-hextech-gold shadow-[0_0_12px_rgba(0,212,255,0.85)]"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default Tabs;
