import React, { useState } from 'react';
import { Github, Linkedin, Mail, Check, ArrowUpRight, Clock } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolio-data.ts';

interface UtilityBarProps {
  onHireMeClick: () => void;
}

export const UtilityBar: React.FC<UtilityBarProps> = ({ onHireMeClick }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#070d1e] text-slate-300 text-xs border-b border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 sm:h-9 flex items-center justify-between gap-4">
        {/* Left: Availability badge & Timezone */}
        <div className="flex items-center gap-3 sm:gap-6 min-h-[44px]">
          <button
            onClick={onHireMeClick}
            className="flex items-center gap-2 group text-left cursor-pointer hover:text-white transition-colors min-h-[44px] px-2"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-emerald-400/20" />
            <span className="font-medium text-slate-200 group-hover:text-white truncate max-w-[180px] sm:max-w-none">
              {PERSONAL_INFO.availabilityStatus}
            </span>
          </button>

          <div className="hidden md:flex items-center gap-1.5 text-slate-400">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            <span>IST (UTC+5:30) · Global Overlap</span>
          </div>
        </div>

        {/* Right: Social & Quick Actions */}
        <div className="flex items-center gap-3 sm:gap-4 min-h-[44px]">
          <div className="flex items-center gap-2 sm:gap-3 border-r border-slate-800 pr-2 sm:pr-4">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Surendra Jangid GitHub Profile"
              className="text-slate-400 hover:text-white transition-colors p-1.5 sm:p-0 min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <Github className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
            </a>

            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Surendra Jangid LinkedIn Profile"
              className="text-slate-400 hover:text-white transition-colors p-1.5 sm:p-0 min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <Linkedin className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
            </a>

            <button
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors cursor-pointer p-1.5 sm:p-0 min-w-[44px] min-h-[44px]"
              title="Click to copy email"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-emerald-400" />
                  <span className="hidden sm:inline text-emerald-400 text-[11px]">Copied</span>
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                  <span className="hidden sm:inline text-[11px]">{PERSONAL_INFO.email}</span>
                </>
              )}
            </button>
          </div>

          <button
            onClick={onHireMeClick}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sky-400 hover:text-sky-300 font-medium transition-colors cursor-pointer min-h-[44px] text-xs sm:text-sm"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="w-4 h-4 sm:w-3 sm:h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
