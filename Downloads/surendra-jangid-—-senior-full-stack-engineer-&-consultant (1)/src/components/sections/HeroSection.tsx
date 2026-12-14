import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Code2, ShieldCheck, Zap, ChevronRight, Calendar } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolio-data.ts';
import { AnimatedCounter, CINEMATIC_EASE, Reveal, SpotlightCard } from '../ui/MotionPrimitives.tsx';

interface HeroSectionProps {
  onStartProjectClick: () => void;
  onExploreWorkClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartProjectClick,
  onExploreWorkClick,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-slate-800/80">
      {/* Architectural Grid + Ambient Aurora Glows */}
      <div aria-hidden="true" className="absolute inset-0 bg-grid-architect pointer-events-none" />
      <div aria-hidden="true" className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[360px] bg-sky-500/15 blur-[130px] pointer-events-none rounded-full animate-aurora" />
      <div aria-hidden="true" className="absolute top-1/3 right-10 w-[420px] h-[320px] bg-indigo-500/12 blur-[110px] pointer-events-none rounded-full animate-aurora" style={{ animationDelay: '-6s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Split Screen Hero: 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-7 space-y-6">
            {/* Clean unboxed kicker */}
            <motion.div
              initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.55, ease: CINEMATIC_EASE }}
              className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sky-400">Independent Practice</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>10+ Years Experience | Available for Select Engagements</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.65, delay: 0.08, ease: CINEMATIC_EASE }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-[1.15] text-balance"
            >
              Architecting <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-indigo-400 animate-gradient-text">resilient web applications</span> and high-scale systems.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.65, delay: 0.16, ease: CINEMATIC_EASE }}
              className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed"
            >
              Hi, I’m <strong className="text-white font-bold">Surendra Jangid</strong>. I help founders and engineering teams build mission-critical digital products, headless e-commerce, and high-throughput cloud backends that perform under pressure.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: CINEMATIC_EASE }}
              className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onStartProjectClick}
                className="px-6 py-3 text-sm font-bold text-white bg-gradient-to-r from-sky-600 to-sky-500 hover:from-sky-500 hover:to-teal-500 rounded-xl transition-all shadow-lg shadow-sky-900/40 flex items-center gap-2 cursor-pointer focus-visible:ring-2 focus-visible:ring-sky-400 uppercase tracking-wider text-[11px]"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onExploreWorkClick}
                className="px-6 py-3 text-sm font-bold text-slate-200 hover:text-white bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 rounded-xl transition-colors flex items-center gap-2 cursor-pointer uppercase tracking-wider text-[11px]"
              >
                <span>View Case Studies</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </motion.button>

              <button
                className="px-5 py-3 text-xs sm:text-sm font-bold text-slate-400 hover:text-sky-400 transition-colors flex items-center gap-1.5 cursor-pointer ml-auto sm:ml-0 border border-slate-800 rounded-xl hover:border-slate-600 uppercase tracking-wider"
                title="Book a discovery call"
                onClick={() => {
                  const el = document.getElementById('contact');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                <span>Book a Call</span>
              </button>
            </motion.div>

            {/* Trust Micro-Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="pt-5 border-t border-slate-800/60 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs sm:text-sm text-slate-400"
            >
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="font-medium">Production-Tested Architecture</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-sky-400" />
                <span className="font-medium">95+ Core Web Vitals Standard</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-indigo-400" />
                <span className="font-medium">Strict TypeScript & Test Coverage</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: High-Fidelity Photo / Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: CINEMATIC_EASE }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full max-w-sm sm:max-w-md group"
            >
              {/* Outer decorative pulsing ring */}
              <motion.div
                animate={{ opacity: [0.45, 0.9, 0.45] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-sky-500/30 via-indigo-500/20 to-teal-400/15 blur-md"
              />

              <SpotlightCard className="relative rounded-3xl bg-[#0c152e]/90 border border-slate-700/70 p-5 sm:p-7 shadow-2xl">
                {/* Photo frame */}
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-800">
                  {!imgError ? (
                    <img
                      src={PERSONAL_INFO.heroPortrait}
                      alt="Surendra Jangid - Senior Full-Stack Engineer"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      width={400}
                      height={400}
                      className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-900 to-[#0e1938]">
                      <div className="w-24 h-24 rounded-full bg-sky-500/10 border border-sky-400/30 flex items-center justify-center text-sky-400 font-mono text-3xl font-bold mb-4">
                        SJ
                      </div>
                      <h3 className="text-white font-bold text-lg">{PERSONAL_INFO.name}</h3>
                      <p className="text-xs text-slate-400 mt-1">{PERSONAL_INFO.role}</p>
                    </div>
                  )}

                  {/* Gradient Scrim */}
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex items-end justify-between">
                    <div>
                      <span className="text-xs font-bold text-white block">Surendra Jangid</span>
                      <span className="text-[11px] text-slate-300">Staff-Level Consultant & Architect</span>
                    </div>
                    <span className="text-[10px] text-emerald-300 font-bold bg-emerald-950/85 border border-emerald-700/70 px-2.5 py-0.5 rounded-full flex items-center gap-1.5 uppercase">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Available</span>
                    </span>
                  </div>
                </div>

                {/* Sub-card quick info */}
                <div className="mt-4 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-medium">Full-Stack & Cloud Architecture</span>
                  <span className="text-sky-400 font-mono">React · Next · Go · SQL</span>
                </div>
              </SpotlightCard>
            </motion.div>
          </motion.div>
        </div>

        {/* 4-Column KPI / Proof Strip in full-width row below the split */}
        <div className="mt-20 pt-10 border-t border-slate-800/80">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 sm:gap-8">
            {PERSONAL_INFO.stats.map((stat, i) => (
              <Reveal key={i} delay={i * 0.08} y={16} className="text-center space-y-1.5">
                <div className="text-3xl sm:text-4xl font-black text-white tracking-tight tabular-nums">
                  <AnimatedCounter value={stat.value} />
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-200 uppercase tracking-wider leading-snug">
                  {stat.label}
                </div>
                <div className="text-[10px] sm:text-xs text-slate-400 uppercase tracking-wider leading-snug">
                  {stat.subtext}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
