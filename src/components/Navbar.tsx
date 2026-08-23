import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, FileText, Activity, ArrowUpRight, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export type PageId = 'home' | 'about' | 'skills' | 'projects' | 'experience' | 'contact';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenResume: () => void;
  onOpenGA4Inspector: () => void;
}

export const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills & Tools' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenResume,
  onOpenGA4Inspector,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePageSelect = (pageId: PageId) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      id="main-navigation-bar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-[#0B0C10]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
          : 'py-5 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo & Tag */}
        <button
          onClick={() => handlePageSelect('home')}
          className="group flex items-center gap-3 text-left focus:outline-none cursor-pointer"
          aria-label="Go to Home"
        >
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 via-indigo-500 to-cyan-400 p-[1px] shadow-[0_0_20px_rgba(139,92,246,0.3)] group-hover:shadow-[0_0_25px_rgba(139,92,246,0.6)] transition-all">
            <div className="w-full h-full bg-[#0D0E15] rounded-[11px] flex items-center justify-center">
              <span className="font-display font-extrabold text-sm tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white via-violet-200 to-cyan-300">
                SP
              </span>
            </div>
          </div>
          <div>
            <div className="font-display font-bold text-base sm:text-lg tracking-tight text-white group-hover:text-violet-300 transition-colors flex items-center gap-2">
              <span>{PERSONAL_INFO.name.toUpperCase()}</span>
              <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-violet-400"></span>
            </div>
            <p className="hidden sm:block text-[11px] font-medium tracking-wide text-slate-400">
              Creative Marketer & Brand Strategist
            </p>
          </div>
        </button>

        {/* Desktop Multi-Page Navigation Bar */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 p-1.5 rounded-full bg-[#12131C]/80 border border-white/10 backdrop-blur-md shadow-inner"
        >
          {NAV_ITEMS.map(item => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handlePageSelect(item.id)}
                className={`relative px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavTab"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 shadow-[0_0_15px_rgba(139,92,246,0.5)] -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          {/* GA4 Telemetry Hub Button */}
          <button
            id="nav-ga4-inspector-btn"
            onClick={onOpenGA4Inspector}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#161824] hover:bg-[#1E2130] border border-violet-500/30 hover:border-violet-500/60 text-xs font-medium text-violet-300 transition-all shadow-sm group cursor-pointer"
            title="Google Analytics 4 Live Telemetry & Evaluation Evidence"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            <Activity className="w-3.5 h-3.5 text-violet-400 group-hover:rotate-12 transition-transform" />
            <span className="font-mono text-[11px] font-semibold">GA4 Hub</span>
          </button>

          {/* Resume Modal Trigger */}
          <button
            id="nav-resume-btn"
            onClick={onOpenResume}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-700 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-violet-200" />
            <span>Resume (PDF)</span>
          </button>
        </div>

        {/* Mobile Hamburger Menu Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenGA4Inspector}
            className="p-2 rounded-xl bg-[#161824] border border-violet-500/30 text-violet-300 text-xs"
            aria-label="Open GA4 Inspector"
          >
            <Activity className="w-4 h-4 text-emerald-400" />
          </button>
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-[#161824] border border-white/10 text-slate-200 hover:text-white hover:bg-[#202336] transition-colors focus:outline-none cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Animated Dropdown Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-3 mx-4 p-5 rounded-3xl bg-[#0F101A]/95 border border-white/15 backdrop-blur-2xl shadow-2xl space-y-4"
          >
            <div className="text-[11px] font-bold uppercase tracking-widest text-violet-400 px-3">
              Portfolio Navigation
            </div>
            <nav className="space-y-1">
              {NAV_ITEMS.map(item => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handlePageSelect(item.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-70" />
                  </button>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shadow-md"
              >
                <FileText className="w-4 h-4" />
                <span>View & Download Resume PDF</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenGA4Inspector();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#161824] border border-violet-500/30 text-violet-300 text-xs font-semibold"
              >
                <Activity className="w-4 h-4 text-emerald-400" />
                <span>Open GA4 Telemetry & Evidence Hub</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
