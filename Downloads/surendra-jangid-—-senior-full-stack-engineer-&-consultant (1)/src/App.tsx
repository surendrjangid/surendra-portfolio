/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { UtilityBar } from './components/navigation/UtilityBar.tsx';
import { MainHeader } from './components/navigation/MainHeader.tsx';
import { HeroSection } from './components/sections/HeroSection.tsx';
import { ServicesSection } from './components/sections/ServicesSection.tsx';
import { ProjectsSection } from './components/sections/ProjectsSection.tsx';
import { AboutSection } from './components/sections/AboutSection.tsx';
import { TestimonialsSection } from './components/sections/TestimonialsSection.tsx';
import { ContactSection } from './components/sections/ContactSection.tsx';
import { FAQSection } from './components/sections/FAQSection.tsx';
import { SpecialtySection } from './components/sections/SpecialtySection.tsx';
import { Footer } from './components/navigation/Footer.tsx';
import { ScrollProgressBar, TechMarquee } from './components/ui/MotionPrimitives.tsx';

export default function App() {
  const [selectedServiceInquiry, setSelectedServiceInquiry] = useState<string>('custom-web-apps');

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectServiceFromMegaMenu = (serviceId: string) => {
    setSelectedServiceInquiry(serviceId);
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInquireFromServiceCard = (serviceTitle: string) => {
    // Map service title to select option
    const titleLower = serviceTitle.toLowerCase();
    let serviceVal = 'custom-web-apps';
    if (titleLower.includes('commerce')) serviceVal = 'ecommerce';
    else if (titleLower.includes('landing')) serviceVal = 'landing-pages';
    else if (titleLower.includes('api')) serviceVal = 'api-development';
    else if (titleLower.includes('performance')) serviceVal = 'performance-optimization';
    else if (titleLower.includes('database')) serviceVal = 'database-design';
    else if (titleLower.includes('audit')) serviceVal = 'technical-audits';
    else if (titleLower.includes('architecture')) serviceVal = 'architecture-review';
    else if (titleLower.includes('code review')) serviceVal = 'code-review';

    setSelectedServiceInquiry(serviceVal);
    scrollToContact();
  };

  const handleInquireFromProject = (projectTitle: string) => {
    scrollToContact();
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-[#070d1e] text-slate-100 flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      <ScrollProgressBar />
      {/* 1. Thin Utility Bar at very top */}
      <UtilityBar onHireMeClick={scrollToContact} />

      {/* 2. Sticky Main Header with MegaMenu */}
      <MainHeader
        onStartProjectClick={scrollToContact}
        onBookCallClick={() => {
          setInquiryDescription('Requesting a 30-minute technical discovery call.');
          scrollToContact();
        }}
        onSelectService={handleSelectServiceFromMegaMenu}
      />

      {/* Main Content Area */}
      <main id="main-content" className="flex-1">
        {/* Hero Section */}
        <HeroSection
          onStartProjectClick={scrollToContact}
          onExploreWorkClick={scrollToProjects}
        />

        {/* Infinite Tech Stack Marquee */}
        <TechMarquee />

        {/* Services Section with 3 Pillars & Cards */}
        <ServicesSection
          onInquireService={handleInquireFromServiceCard}
        />

        {/* Selected Project Case Studies */}
        <ProjectsSection
          onInquireProject={handleInquireFromProject}
        />

        {/* About & Skills & Track Record */}
        <AboutSection />

        {/* Specialty & Experience — BDE Focus */}
        <SpecialtySection />

        {/* Client Endorsements / Testimonials */}
        <TestimonialsSection />

        {/* Trust & Guarantee Bar — reduces risk perception */}
        <section className="py-12 bg-[#0b142c] border-t border-slate-800/80 border-b border-slate-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="p-4 rounded-xl bg-[#080f24]/50 border border-slate-800/60">
                <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider mb-1">30-Day Warranty</div>
                <div className="text-xs sm:text-sm text-white">Bug fixes & free support after launch</div>
              </div>
              <div className="p-4 rounded-xl bg-[#080f24]/50 border border-slate-800/60">
                <div className="text-[10px] font-bold text-sky-400 uppercase tracking-wider mb-1">100% IP Ownership</div>
                <div className="text-xs sm:text-sm text-white">You own all source code & design assets</div>
              </div>
              <div className="p-4 rounded-xl bg-[#080f24]/50 border border-slate-800/60">
                <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider mb-1">Direct Collaboration</div>
                <div className="text-xs sm:text-sm text-white">No account managers or subcontracting</div>
              </div>
              <div className="p-4 rounded-xl bg-[#080f24]/50 border border-slate-800/60">
                <div className="text-[10px] font-bold text-amber-400 uppercase tracking-wider mb-1">No Server Markup</div>
                <div className="text-xs sm:text-sm text-white">AWS/Cloudflare billed directly to you</div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section — handles objections before they email */}
        <FAQSection />

        {/* Contact Form & Direct Channels */}
        <ContactSection
          initialServiceInterest={selectedServiceInquiry}
        />
      </main>

      {/* Footer */}
      <Footer />

    </div>
    </MotionConfig>
  );
}
