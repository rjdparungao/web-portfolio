import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ArcaneHero from './ArcaneHero';
import Tabs from './Tabs';
import AboutMe from './AboutMe';
import Education from './Education';
import Experience from './Experience';
import Certifications from './Certifications';
import Projects from './Projects';

function Introduction() {
  const [activeTab, setActiveTab] = useState('About Me');

  const panelId = `panel-${activeTab.toLowerCase().replace(/\s+/g, '-')}`;
  const tabId = `tab-${activeTab.toLowerCase().replace(/\s+/g, '-')}`;

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Experience':
        return <Experience />;
      case 'Projects':
        return <Projects />;
      case 'Education':
        return <Education />;
      case 'Certifications':
        return <Certifications />;
      case 'About Me':
      default:
        return <AboutMe />;
    }
  };

  return (
    <section id="home" className="bg-hextech-void text-slate-100 font-poppins min-h-screen pb-24">
      {/* Arcane Hextech Hero Section */}
      <ArcaneHero onSelectTab={setActiveTab} />

      {/* Portfolio Content */}
      <div id="portfolio" className="relative">
        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

        <div className="max-w-7xl mx-auto px-4 md:px-6 mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              id={panelId}
              role="tabpanel"
              aria-labelledby={tabId}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
            >
              {renderTabContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default Introduction;
