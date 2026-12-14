import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  LayoutGrid,
  ShoppingBag,
  Sparkles,
  Server,
  Zap,
  Database,
  ShieldCheck,
  Network,
  FileCode,
  ArrowRight,
  CheckCircle2,
  Clock,
  Code2,
} from 'lucide-react';
import { DETAILED_SERVICES } from '../../data/portfolio-data.ts';
import { ServiceCategory } from '../../types/portfolio.ts';
import { CINEMATIC_EASE, Reveal, SpotlightCard } from '../ui/MotionPrimitives.tsx';

interface ServicesSectionProps {
  onInquireService: (serviceTitle: string) => void;
  selectedCategoryFilter?: ServiceCategory | 'all';
}

const ICON_MAP: Record<string, React.ReactNode> = {
  LayoutGrid: <LayoutGrid className="w-5 h-5 text-sky-400" />,
  ShoppingBag: <ShoppingBag className="w-5 h-5 text-indigo-400" />,
  Sparkles: <Sparkles className="w-5 h-5 text-teal-400" />,
  Server: <Server className="w-5 h-5 text-sky-400" />,
  Zap: <Zap className="w-5 h-5 text-amber-400" />,
  Database: <Database className="w-5 h-5 text-emerald-400" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5 text-sky-400" />,
  Network: <Network className="w-5 h-5 text-indigo-400" />,
  FileCode: <FileCode className="w-5 h-5 text-teal-400" />,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onInquireService,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | ServiceCategory>('all');

  const filteredServices = DETAILED_SERVICES.filter(
    (s) => activeTab === 'all' || s.category === activeTab
  );

  return (
    <section id="services" className="py-20 lg:py-28 border-b border-slate-800/80 bg-[#080f24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-[10px] font-bold uppercase tracking-widest mb-4">
            <span className="w-2 h-2 rounded-full bg-sky-400" /> Core Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-6">
            End-to-End Engineering<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-indigo-400">
              Tailored for Speed & Stability
            </span>
          </h2>
          <p className="text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            From greenfield product development to forensic performance profiling, every engagement is delivered with direct communication, transparent milestones, and zero technical bloat.
          </p>
        </div>

        {/* Interactive Category Segmented Tabs with Sliding Pill */}
        <div className="flex items-center gap-1 p-1 bg-[#0a1123] border border-slate-800 rounded-xl shrink-0 self-start sm:self-center max-w-fit mx-auto mb-16 sm:mb-20 overflow-x-auto max-w-full">
          {(
            [
              { id: 'all', label: `All Services (${DETAILED_SERVICES.length})` },
              { id: 'web-development', label: 'Web Development' },
              { id: 'engineering', label: 'Engineering' },
              { id: 'consulting', label: 'Consulting' },
            ] as const
          ).map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-3.5 py-2.5 sm:px-4 sm:py-2.5 text-[10px] sm:text-xs font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer min-h-[44px] flex items-center ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="servicesActiveTab"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-sky-600 rounded-lg shadow-lg shadow-sky-900/40 z-0"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 gap-6 pt-8">
          {filteredServices.map((service, idx) => (
            <motion.div
              key={service.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.06, ease: CINEMATIC_EASE }}
              className="h-full"
            >
            <SpotlightCard className="h-full bg-[#0c152e]/50 border border-slate-800/60 hover:border-slate-600/60 rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-sky-900/10 group">
              <div className="space-y-5">
                {/* Header: Icon & Category */}
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-slate-900/60 border border-slate-700/60 flex items-center justify-center group-hover:bg-sky-600/20 transition-colors">
                    {ICON_MAP[service.iconName] || <Code2 className="w-5 h-5 text-sky-400" />}
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest group-hover:text-sky-400 transition-colors">
                    {service.categoryTitle}
                  </span>
                </div>

                {/* Title & Short Description */}
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-sky-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-300 mb-5 leading-relaxed">
                    {service.shortDescription}
                  </p>

                  {/* Deliverables Checklist */}
                  <div className="space-y-2">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                      Key Deliverables
                    </div>
                    {service.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Tags */}
                <div className="pt-4 border-t border-slate-800/60">
                  <div className="flex flex-wrap items-center gap-1.5 mb-3">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Stack:</span>
                    {service.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 text-[10px] font-mono text-slate-400 bg-[#0b142c] border border-slate-800 rounded-lg group-hover:border-sky-500/30 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <div className="flex items-center gap-1.5 text-slate-400 font-mono">
                      <Clock className="w-3 h-3 text-slate-500" />
                      <span>{service.timeline}</span>
                    </div>
                    <div className="px-2 py-1 text-[10px] font-bold text-slate-400 bg-[#0b142c] border border-slate-800 rounded">
                      Contact for pricing
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer: Inquire CTA */}
              <button
                onClick={() => onInquireService(service.title)}
                className="w-full py-3 text-xs sm:text-sm font-bold text-white bg-sky-600 hover:bg-sky-500 rounded-xl transition-all shadow-lg shadow-sky-900/20 hover:shadow-sky-900/40 flex items-center justify-center gap-2 uppercase tracking-wider mt-6"
              >
                <span>Start Inquiry</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
