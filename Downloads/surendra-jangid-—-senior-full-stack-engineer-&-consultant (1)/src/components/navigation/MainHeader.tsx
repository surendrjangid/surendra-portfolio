import React, { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Code2,
  Server,
  Compass,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { MegaMenu } from './MegaMenu.tsx';
import { MEGA_MENU_COLUMNS } from '../../data/portfolio-data.ts';

interface MainHeaderProps {
  onStartProjectClick: () => void;
  onBookCallClick: () => void;
  onSelectService: (serviceId: string) => void;
}

export const MainHeader: React.FC<MainHeaderProps> = ({
  onStartProjectClick,
  onBookCallClick,
  onSelectService,
}) => {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on outside click or escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsServicesOpen(false);
        setIsMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setIsServicesOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#0a1128]/95 backdrop-blur-md border-b border-slate-800 shadow-md py-3'
          : 'bg-[#0a1128] border-b border-slate-800/80 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark (Single text element) */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-lg font-bold tracking-tight text-white hover:text-sky-400 transition-colors whitespace-nowrap shrink-0 flex items-center gap-2"
          >
            <span className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-400/20 text-sky-400 flex items-center justify-center font-mono text-sm font-bold">
              SJ
            </span>
            <span>Surendra Jangid</span>
          </a>

          {/* Zone 2: Navigation Links */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300"
          >
            {/* Services with MegaMenu trigger */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsServicesOpen((prev) => !prev)}
                aria-expanded={isServicesOpen}
                aria-haspopup="true"
                className={`flex items-center gap-1.5 py-1 transition-colors cursor-pointer hover:text-white ${
                  isServicesOpen ? 'text-sky-400' : 'text-slate-300'
                }`}
              >
                <span className="whitespace-nowrap">Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isServicesOpen ? 'rotate-180 text-sky-400' : 'text-slate-400'
                  }`}
                />
              </button>
            </div>

            <button
              onClick={() => scrollToSection('projects')}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Projects
            </button>

            <button
              onClick={() => scrollToSection('estimator')}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Estimator
            </button>

            <button
              onClick={() => scrollToSection('about')}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              About
            </button>

            <button
              onClick={() => scrollToSection('testimonials')}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Testimonials
            </button>

            <button
              onClick={() => scrollToSection('contact')}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Contact
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <button
              onClick={onStartProjectClick}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-lg transition-colors shadow-sm flex items-center gap-2 cursor-pointer focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-controls="mobile-navigation-drawer"
              className="p-3 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Mega-Menu dropdown */}
      <MegaMenu
        isOpen={isServicesOpen}
        onClose={() => setIsServicesOpen(false)}
        onSelectService={(serviceId) => {
          onSelectService(serviceId);
          scrollToSection('services');
        }}
        onBookCallClick={() => {
          onBookCallClick();
          scrollToSection('contact');
        }}
      />

      {/* Mobile Drawer Backdrop */}
      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="md:hidden fixed inset-0 z-39 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150"
          aria-hidden="true"
        />
      )}

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="md:hidden fixed inset-x-0 top-0 bottom-0 z-40 bg-[#0a1128] border-b border-slate-800 px-4 py-6 space-y-4 max-h-[calc(100vh-4rem)] overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-150 pt-[70px]"
        >
          {/* Services Accordion */}
          <div className="border-b border-slate-800 pb-3">
            <button
              onClick={() => setMobileServicesExpanded((prev) => !prev)}
              aria-expanded={mobileServicesExpanded}
              className="w-full flex items-center justify-between text-left py-3 font-medium text-slate-200 hover:text-white cursor-pointer min-h-[44px]"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 text-slate-400 transition-transform ${
                  mobileServicesExpanded ? 'rotate-180 text-sky-400' : ''
                }`}
              />
            </button>

            {mobileServicesExpanded && (
              <div className="pl-3 mt-2 space-y-3 pt-2 border-t border-slate-800/60">
                {MEGA_MENU_COLUMNS.map((col) => (
                  <div key={col.category} className="space-y-1">
                    <div className="text-xs font-semibold text-sky-400 uppercase tracking-wider">
                      {col.title}
                    </div>
                    {col.services.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          onSelectService(item.id);
                          scrollToSection('services');
                        }}
                        className="w-full text-left py-2.5 text-sm text-slate-300 hover:text-white block cursor-pointer min-h-[44px]"
                      >
                        {item.title}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => scrollToSection('projects')}
            className="w-full text-left py-3 text-sm font-medium text-slate-200 hover:text-white cursor-pointer min-h-[44px]"
          >
            Projects & Case Studies
          </button>

          <button
            onClick={() => scrollToSection('estimator')}
            className="w-full text-left py-3 text-sm font-medium text-slate-200 hover:text-white cursor-pointer min-h-[44px]"
          >
            Scope & Pricing Estimator
          </button>

          <button
            onClick={() => scrollToSection('about')}
            className="w-full text-left py-3 text-sm font-medium text-slate-200 hover:text-white cursor-pointer min-h-[44px]"
          >
            About & Experience
          </button>

          <button
            onClick={() => scrollToSection('testimonials')}
            className="w-full text-left py-3 text-sm font-medium text-slate-200 hover:text-white cursor-pointer min-h-[44px]"
          >
            Client Testimonials
          </button>

          <button
            onClick={() => scrollToSection('contact')}
            className="w-full text-left py-3 text-sm font-medium text-slate-200 hover:text-white cursor-pointer min-h-[44px]"
          >
            Contact & Inquiries
          </button>

          <div className="pt-4 border-t border-slate-800 space-y-2">
            <button
              onClick={() => {
                onStartProjectClick();
                setIsMobileMenuOpen(false);
              }}
              className="w-full py-4 text-center text-sm font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-lg transition-colors cursor-pointer min-h-[48px]"
            >
              Start a Project
            </button>

            <button
              onClick={() => {
                onBookCallClick();
                scrollToSection('contact');
              }}
              className="w-full py-3.5 text-center text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer min-h-[48px]"
            >
              Schedule Discovery Call
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
