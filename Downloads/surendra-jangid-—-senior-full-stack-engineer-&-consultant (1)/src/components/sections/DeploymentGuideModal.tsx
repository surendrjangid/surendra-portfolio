import React, { useEffect, useState } from 'react';
import { X, Copy, Check, Terminal, ExternalLink, FolderTree, Cloud, Rocket } from 'lucide-react';

interface DeploymentGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DeploymentGuideModal: React.FC<DeploymentGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Local Setup and Deployment Guide"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-3xl max-h-[90vh] bg-[#0c152e] border border-slate-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-10 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-start justify-between gap-4 bg-[#091024]">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-sky-400 uppercase tracking-wider flex items-center gap-1.5">
              <Rocket className="w-3.5 h-3.5" />
              <span>Developer Reference & Setup Guide</span>
            </div>
            <h2 className="text-xl font-bold text-white">
              Running Locally & Deploying to Production
            </h2>
            <p className="text-xs text-slate-300">
              Clean modular architecture with zero bloat. Ready for local hacking and one-click Vercel deployment.
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto text-xs text-slate-300">
          {/* Step 1: Run Locally */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Terminal className="w-4 h-4 text-sky-400" />
              <span>1. Run Locally (Quick Start)</span>
            </h3>
            <p className="text-slate-400">
              Clone or download the project files into your desired workspace directory and run:
            </p>
            <div className="relative bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-slate-200 text-xs">
              <pre className="overflow-x-auto whitespace-pre">
{`# 1. Install dependencies
npm install

# 2. Run unit tests
npm test # or node --test src/utils/portfolio-logic.test.ts

# 3. Start local development server (port 3000)
npm run dev`}
              </pre>
              <button
                onClick={() =>
                  copyToClipboard(
                    'npm install\nnode --test src/utils/portfolio-logic.test.ts\nnpm run dev',
                    'local'
                  )
                }
                className="absolute top-3 right-3 p-1.5 text-slate-400 hover:text-white bg-slate-900 border border-slate-800 rounded transition-colors cursor-pointer"
                title="Copy commands"
              >
                {copiedKey === 'local' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Step 2: Deploy to Vercel */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Cloud className="w-4 h-4 text-indigo-400" />
              <span>2. Deploy to Production (Vercel Recommended)</span>
            </h3>
            <p className="text-slate-400">
              This repository is pre-configured for instant zero-configuration deployment to Vercel, Netlify, or Cloud Run:
            </p>
            <div className="relative bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-slate-200 text-xs">
              <pre className="overflow-x-auto whitespace-pre">
{`# Option A: Deploy via Vercel CLI
npx vercel --prod

# Option B: Git Push to GitHub
# Connect your GitHub repository to vercel.com
# Build command: npm run build
# Output directory: dist`}
              </pre>
              <button
                onClick={() => copyToClipboard('npx vercel --prod', 'vercel')}
                className="absolute top-3 right-3 p-1.5 text-slate-400 hover:text-white bg-slate-900 border border-slate-800 rounded transition-colors cursor-pointer"
                title="Copy Vercel command"
              >
                {copiedKey === 'vercel' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Step 3: Architecture & File Structure */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <FolderTree className="w-4 h-4 text-emerald-400" />
              <span>3. Modular File Structure</span>
            </h3>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-[11px] text-slate-300">
              <pre className="overflow-x-auto whitespace-pre">
{`├── src/
│   ├── assets/images/          # High-fidelity project screenshots & portraits
│   ├── components/
│   │   ├── navigation/
│   │   │   ├── UtilityBar.tsx     # Thin top utility bar (GitHub, LinkedIn, Email, Hire Me)
│   │   │   ├── MainHeader.tsx     # Sticky main header with 3-zone contract
│   │   │   ├── MegaMenu.tsx       # Services 3-column dropdown menu
│   │   │   └── Footer.tsx         # Comprehensive footer with quick links
│   │   └── sections/
│   │       ├── HeroSection.tsx    # Split hero, headline, portrait, 4-column KPI strip
│   │       ├── ServicesSection.tsx# 3 service pillars, deliverables, inquire triggers
│   │       ├── ProjectsSection.tsx# Case studies (Problem, Solution, Outcome, Stack)
│   │       ├── ProjectModal.tsx   # Detailed architectural modal view
│   │       ├── ProjectEstimator.tsx# Scope & pricing calculation engine
│   │       ├── AboutSection.tsx   # Bio, skills matrix, career timeline
│   │       ├── TestimonialsSection.tsx# Client quotes with attributable proof
│   │       ├── ContactSection.tsx # Validation, pre-fill support, and direct booking
│   │       └── DeploymentGuideModal.tsx # This setup dialog
│   ├── data/
│   │   └── portfolio-data.ts      # Structured copy, projects, services, metrics
│   ├── types/
│   │   └── portfolio.ts           # Clean TypeScript definitions
│   └── utils/
│       ├── pricing-calculator.ts  # Pure estimation logic
│       ├── filter-projects.ts     # Pure project search & filtering
│       ├── contact-validator.ts   # Form validation logic
│       └── portfolio-logic.test.ts# Fast Node.js native unit tests
├── index.html                     # Semantic SEO meta & OpenGraph tags
└── package.json                   # Build & development scripts`}
              </pre>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-[#091024] flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-lg transition-colors cursor-pointer"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
