import React, { useState } from 'react';
import { PERSONAL_INFO } from '../../data/portfolio-data.ts';

const FAQS = [
  {
    q: 'What is your typical project timeline?',
    a: 'Most custom web applications take 3–8 weeks from kickoff to launch. E-commerce stores take 4–8 weeks. Simpler landing pages can be delivered in 1–3 weeks. Timelines depend on scope, features, and your feedback cadence.',
  },
  {
    q: 'How much does a project cost?',
    a: 'Starting prices range from ₹20,000 (landing pages) to ₹85,000 (full e-commerce). Final cost depends on scope tier (MVP/Growth/Enterprise), features selected, and urgency. Use the Interactive Estimator on this page for a real-time quote.',
  },
  {
    q: 'Do you provide post-launch support?',
    a: 'Yes. Every project includes a 30-day bug-fix warranty. After that, I offer monthly retainer plans (₹6,000/month) or annual AMC contracts (₹45,000/year) with priority support, backups, and updates.',
  },
  {
    q: 'Will I own the code and intellectual property?',
    a: 'Yes. All final source code, design assets, and documentation are transferred to you upon final payment. You own 100% of the IP.',
  },
  {
    q: 'Do you handle server setup and domain?',
    a: 'Yes. I can configure AWS/Cloudflare, domain DNS, SSL, and CI/CD. Server costs are billed directly to you (no markup). I also provide step-by-step documentation so your team can manage it.',
  },
  {
    q: 'Can you integrate Razorpay, Stripe, or UPI payments?',
    a: 'Yes. I have built production Razorpay, Stripe, PhonePe, and Google Pay integrations with subscription billing, webhook handling, and payment reconciliation.',
  },
  {
    q: 'Do you work remotely or on-site?',
    a: 'I work remotely with clients across India, US, and EU timezones. All collaboration happens via email, WhatsApp, Google Meet, and shared project dashboards.',
  },
  {
    q: 'How do I start?',
    a: 'Fill out the Project Inquiry form below or book a discovery call. We’ll discuss your goals, I’ll send a scoped proposal with timeline and pricing, and we start after you approve the milestone plan.',
  },
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 lg:py-28 border-b border-slate-800/80 bg-[#080f24]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <div className="text-xs font-semibold text-sky-400 tracking-wide uppercase">
            Frequently Asked Questions
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Everything you need to know before we start
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Have more questions? Book a discovery call and I’ll walk you through everything.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#0b142c] border border-slate-800 rounded-xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left hover:bg-slate-900/80 transition-colors focus:outline-none"
                >
                  <div className="text-sm sm:text-base font-medium text-white flex-1">
                    {faq.q}
                  </div>
                  <div className={`w-5 h-5 shrink-0 rounded-full flex items-center justify-center transition-transform duration-200 ${
                    isOpen ? 'bg-sky-600 text-white rotate-180' : 'bg-slate-800 text-slate-400'
                  }`}>
                    <span className="text-[10px]">{isOpen ? '−' : '+'}</span>
                  </div>
                </button>
                {isOpen && (
                  <div className="border-t border-slate-800/60 px-5 sm:p-6 pb-5 text-sm text-slate-300 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800/60 text-center">
          <h3 className="text-lg font-bold text-white mb-3">
            Ready to discuss your project?
          </h3>
          <p className="text-sm text-slate-300 mb-6 max-w-md mx-auto">
            Book a free 30-minute discovery call. No sales pitch — just an honest technical conversation about your goals.
          </p>
          <a
            href={`mailto:${PERSONAL_INFO.email}?subject=Discovery%20Call%20Request`}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-sky-600 to-teal-500 hover:from-sky-500 hover:to-teal-400 rounded-xl transition-all shadow-lg shadow-sky-900/40 cursor-pointer"
          >
            <span>Book Discovery Call</span>
            <span className="w-4 h-4">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};
