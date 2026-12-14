import React from 'react';

export const SpecialtySection: React.FC = () => {
  return (
    <section id="specialty" className="py-20 lg:py-28 border-b border-slate-800/60 bg-[#080f24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-4 uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-amber-400" /> Specialty & Experience
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            10+ Years of Engineering Leadership
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            I don't just write code — I help founders and CTOs make the right technical decisions. From architecture to launch, every engagement starts with a discussion, not a price tag.
          </p>
        </div>

        {/* Experience Highlight Card */}
        <div className="bg-[#0b142c] border border-amber-500/20 rounded-3xl p-8 sm:p-12 shadow-2xl shadow-amber-950/10 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-sky-400 font-bold text-xl">
                  10+
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Years of Production Experience</h3>
                  <p className="text-sm text-slate-400 mt-1">
                    Shipping mission-critical systems since 2014 — from fintech to e-commerce to OTT streaming platforms.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400 font-bold text-xl">
                  45+
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Production Launches</h3>
                  <p className="text-sm text-slate-400 mt-1">
                    Zero critical downtime across every client deployment and migration.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-indigo-400 font-bold text-xl">
                  100%
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">IP Ownership Transfer</h3>
                  <p className="text-sm text-slate-400 mt-1">
                    You own 100% of source code, design assets, and documentation upon final payment.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/60">
                <h4 className="text-sm font-bold text-white mb-2">Core Specialties</h4>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li className="flex items-center gap-2">
                    <span className="text-xs text-sky-400">▸</span>
                    <span>High-throughput cloud architectures (AWS, GCP, Cloudflare)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-xs text-sky-400">▸</span>
                    <span>OTT streaming platforms with DRM & adaptive bitrate</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-xs text-sky-400">▸</span>
                    <span>Headless e-commerce & D2C storefronts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-xs text-sky-400">▸</span>
                    <span>Custom billing & POS systems (GST, hallmark weight math)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-xs text-sky-400">▸</span>
                    <span>API-first backends & microservices (Node.js, Go, PostgreSQL)</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/60">
                <h4 className="text-sm font-bold text-white mb-2">BDE Approach — Discussion First</h4>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li className="flex items-center gap-2">
                    <span className="text-xs text-amber-400">▸</span>
                    <span>No upfront pricing — every project starts with a technical discussion</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-xs text-amber-400">▸</span>
                    <span>Custom scoping based on your actual business needs</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-xs text-amber-400">▸</span>
                    <span>Transparent milestone-based payments with zero surprises</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-xs text-amber-400">▸</span>
                    <span>Direct collaboration — no account managers or subcontracting</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Row */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-bold text-white">Ready to discuss your project?</h3>
            <p className="text-sm text-slate-400 mt-1">
              Book a free technical discovery call — no sales pitch, just honest engineering advice.
            </p>
          </div>
          <button
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 rounded-xl transition-all shadow-lg shadow-amber-900/30 cursor-pointer"
          >
            Book Discovery Call
          </button>
        </div>
      </div>
    </section>
  );
};
