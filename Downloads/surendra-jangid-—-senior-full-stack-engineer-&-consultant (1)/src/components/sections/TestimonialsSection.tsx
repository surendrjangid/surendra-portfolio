import React from 'react';
import { Quote, TrendingUp } from 'lucide-react';
import { TESTIMONIALS } from '../../data/portfolio-data.ts';
import { Reveal, SpotlightCard } from '../ui/MotionPrimitives.tsx';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 lg:py-24 border-b border-slate-800/80 bg-[#060c1e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <Reveal className="space-y-3 max-w-2xl">
          <div className="text-xs font-semibold text-sky-400 tracking-wide uppercase">
            Client Endorsements & Proof
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Trusted by technology leaders and founders.
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Read directly from the CTOs and VPs who partnered with me to architect high-throughput platforms, scale revenue, and pass rigorous technical audits.
          </p>
        </Reveal>

        {/* Testimonials 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <Reveal key={t.id} delay={idx * 0.08} className="h-full">
            <SpotlightCard
              className="h-full bg-[#0b142c] border border-slate-800 hover:border-slate-700/80 rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6 transition-all hover:-translate-y-1 shadow-lg"
            >
              <div className="space-y-4">
                <Quote className="w-8 h-8 text-sky-500/30" />

                <blockquote className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
                  "{t.quote}"
                </blockquote>
              </div>

              <div className="pt-4 border-t border-slate-800/80 space-y-3">
                {/* Quantified outcome result tag */}
                <div className="flex items-center gap-1.5 text-xs text-sky-400 font-medium">
                  <TrendingUp className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.projectOutcome}</span>
                </div>

                {/* Author profile */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-xs text-slate-200">
                    {t.avatarInitials}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">
                      {t.author}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {t.role} · {t.company}
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
