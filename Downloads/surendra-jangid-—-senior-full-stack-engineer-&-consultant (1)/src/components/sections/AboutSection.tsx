import React from 'react';
import {
  Code2,
  Briefcase,
  Terminal,
  CheckCircle2,
  Calendar,
  Layers,
  Award,
} from 'lucide-react';
import {
  PERSONAL_INFO,
  SKILL_GROUPS,
  EXPERIENCE_TIMELINE,
} from '../../data/portfolio-data.ts';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-28 border-b border-slate-800/80 bg-[#080f24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="space-y-3 max-w-2xl pb-8 border-b border-slate-800/60">
          <div className="text-xs font-semibold text-sky-400 tracking-wide uppercase">
            Engineering Background & Philosophy
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Crafting software that survives scale and time.
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            I’m a senior full-stack developer and cloud architect with over 10 years of production experience shipping mission-critical applications for startups, SMEs, and established businesses.
          </p>
        </div>

        {/* Bio & Core Principles Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4 text-slate-300 text-sm leading-relaxed">
            <h3 className="text-lg font-bold text-white mb-2">
              Pragmatic engineering over fleeting hype.
            </h3>
            <p>
              My approach to client projects centers on three core commitments:
              <strong className="text-white"> unwavering type safety</strong>,
              <strong className="text-white"> resilient system architecture</strong>, and
              <strong className="text-white"> sub-second responsiveness</strong>. I don’t believe in bloated dependencies or premature over-engineering; I build clean, testable foundations that your internal engineers can easily understand, maintain, and scale long after our engagement concludes.
            </p>
            <p>
              Over my career, I’ve served as a principal architect, technical lead, and independent consultant. Having written production systems across financial analytics, HIPAA-compliant healthcare, and high-volume e-commerce, I bridge the gap between executive business priorities and deep technical execution.
            </p>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                <div className="text-xs font-semibold text-sky-400 uppercase tracking-wider">
                  Direct Collaboration
                </div>
                <div className="text-xs text-slate-400">
                  You work directly with me—no account managers, no offshore subcontracting.
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                  Post-Launch Warranty
                </div>
                <div className="text-xs text-slate-400">
                  Every project includes a 30-day bug fix warranty and thorough hand-off documentation.
                </div>
              </div>
            </div>
          </div>

          {/* Quick Facts Card */}
          <div className="lg:col-span-5 bg-[#0c152e] border border-slate-800 rounded-2xl p-6 space-y-5">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Award className="w-4 h-4 text-sky-400" />
              <span>Core Specializations</span>
            </h4>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>Next.js 15 & React 19 App Router architectures</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>Zero-downtime PostgreSQL migrations & database indexing</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>High-throughput Go & Node microservices with Redis caching</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>Stripe payment funnels & subscription lifecycle state machines</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>Docker & Cloud Run zero-to-scale container infrastructure</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
              <span>Location: Remote Global</span>
              <span>Timezone: UTC-7</span>
            </div>
          </div>
        </div>

        {/* Technical Skills & Tooling Grid */}
        <div className="space-y-6 pt-6">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-800/60">
            <Terminal className="w-4 h-4 text-sky-400" />
            <h3 className="text-base font-bold text-white tracking-wide">
              Proficiency Breakdown by Engineering Domain
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILL_GROUPS.map((group, idx) => (
              <div
                key={idx}
                className="bg-[#0b142c] border border-slate-800 rounded-xl p-5 space-y-3"
              >
                <div className="text-xs font-bold text-slate-200 uppercase tracking-wider pb-2 border-b border-slate-800">
                  {group.category}
                </div>

                <div className="space-y-2">
                  {group.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-center justify-between text-xs"
                    >
                      <span
                        className={`font-medium ${
                          skill.highlight ? 'text-sky-300 font-semibold' : 'text-slate-300'
                        }`}
                      >
                        {skill.name}
                      </span>
                      <span className="text-[11px] text-slate-500 font-mono">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience & Track Record Timeline */}
        <div className="space-y-6 pt-6">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-800/60">
            <Briefcase className="w-4 h-4 text-sky-400" />
            <h3 className="text-base font-bold text-white tracking-wide">
              Selected Professional Experience & Leadership
            </h3>
          </div>

          <div className="space-y-6">
            {EXPERIENCE_TIMELINE.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#0c152e] border border-slate-800 rounded-xl p-6 sm:p-8 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs text-slate-400">
                  <div className="text-sky-400 font-mono font-semibold">
                    {item.period}
                  </div>
                  <div className="text-slate-400">
                    {item.type}
                  </div>
                </div>

                <div className="text-lg font-bold text-white">
                  {item.role} <span className="text-slate-500">at</span> {item.company}
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.summary}
                </p>

                <div className="pt-2 space-y-1.5">
                  {item.achievements.map((ach, aIdx) => (
                    <div key={aIdx} className="flex items-start gap-2 text-xs text-slate-300">
                      <span className="text-sky-400 shrink-0 font-mono mt-0.5">›</span>
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
