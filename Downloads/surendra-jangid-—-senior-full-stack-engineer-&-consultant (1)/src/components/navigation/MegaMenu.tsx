import React, { useEffect, useRef } from 'react';
import {
  Code2,
  Server,
  Compass,
  ArrowRight,
  Sparkles,
  Calendar,
  Layers,
  ChevronRight,
} from 'lucide-react';
import { MEGA_MENU_COLUMNS } from '../../data/portfolio-data.ts';

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectService: (serviceId: string) => void;
  onBookCallClick: () => void;
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  'web-development': <Code2 className="w-4 h-4 text-sky-400" />,
  engineering: <Server className="w-4 h-4 text-indigo-400" />,
  consulting: <Compass className="w-4 h-4 text-emerald-400" />,
};

export const MegaMenu: React.FC<MegaMenuProps> = ({
  isOpen,
  onClose,
  onSelectService,
  onBookCallClick,
}) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={menuRef}
      role="region"
      aria-label="Services Mega Menu"
      className="absolute top-full left-0 w-full bg-[#080f24] border-b border-slate-800 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-150"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* 3 Columns of Services */}
          {MEGA_MENU_COLUMNS.map((col) => (
            <div key={col.category} className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-800/80">
                {CATEGORY_ICONS[col.category]}
                <h3 className="font-semibold text-slate-100 text-sm tracking-wide">
                  {col.title}
                </h3>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                {col.description}
              </p>

              <div className="space-y-2 pt-1">
                {col.services.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSelectService(item.id);
                      onClose();
                    }}
                    className="w-full text-left p-2.5 rounded-lg hover:bg-slate-800/60 transition-colors group cursor-pointer block focus-visible:ring-2 focus-visible:ring-sky-500"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-200 group-hover:text-sky-400 transition-colors">
                        {item.title}
                      </span>
                      {item.badge && (
                        <span className="text-[10px] font-medium text-sky-400 bg-sky-950/80 border border-sky-800/60 px-1.5 py-0.5 rounded">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Right Column: Featured Callout & Discovery Booking */}
          <div className="bg-gradient-to-b from-slate-900 to-[#0c1633] p-5 rounded-xl border border-slate-800/90 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sky-400 text-xs font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>Technical Discovery</span>
              </div>
              <h4 className="text-sm font-semibold text-white leading-snug">
                Need an architectural plan before committing?
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Book a confidential 30-minute discovery call to evaluate tech stack viability, timelines, and budget ranges.
              </p>
            </div>

            <div className="pt-5 space-y-2">
              <button
                onClick={() => {
                  onBookCallClick();
                  onClose();
                }}
                className="w-full py-2 px-3 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Schedule Discovery Call</span>
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('estimator');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                  onClose();
                }}
                className="w-full py-2 px-3 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/80 rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5 text-slate-400" />
                <span>Calculate Scope & Estimate</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom strip in mega-menu */}
        <div className="mt-8 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Accepting 2 new client engagements for Q4 2026/Q1 2027</span>
          </div>

          <button
            onClick={() => {
              const el = document.getElementById('services');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
              onClose();
            }}
            className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium cursor-pointer"
          >
            <span>View All Detailed Service Specifications</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
