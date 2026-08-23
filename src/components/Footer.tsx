import React from 'react';
import { Sparkles, Linkedin, Instagram, Mail, FileText, Activity, ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { PageId, NAV_ITEMS } from './Navbar';
import { analytics } from '../services/analytics';

interface FooterProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenResume: () => void;
  onOpenGA4Inspector: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  currentPage,
  onNavigate,
  onOpenResume,
  onOpenGA4Inspector,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSocial = (platform: string, url: string) => {
    analytics.trackSocialClick(platform, url);
  };

  return (
    <footer id="main-footer" className="border-t border-white/10 bg-[#08090D] text-slate-400 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center text-white font-display font-extrabold text-xs shadow-md">
                SP
              </div>
              <div>
                <span className="font-display font-bold text-white text-lg tracking-tight">
                  SHAZAD PATEL
                </span>
                <p className="text-[11px] font-mono text-violet-400">
                  Digital Marketing Student & Creative Thinker
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Combining marketing strategy, creativity and digital tools to turn ideas into engaging digital experiences. BBA Class of 2026.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={PERSONAL_INFO.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleSocial('LinkedIn', PERSONAL_INFO.socialLinks.linkedin)}
                className="w-8 h-8 rounded-lg bg-[#141624] hover:bg-violet-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-white/5"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleSocial('Instagram', PERSONAL_INFO.socialLinks.instagram)}
                className="w-8 h-8 rounded-lg bg-[#141624] hover:bg-fuchsia-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-white/5"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                onClick={() => analytics.trackEmailClick(PERSONAL_INFO.email)}
                className="w-8 h-8 rounded-lg bg-[#141624] hover:bg-cyan-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-white/5"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Page Links */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-white font-bold">
              Portfolio Pages
            </div>
            <ul className="grid grid-cols-2 gap-2 text-xs font-mono">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      onNavigate(item.id);
                      scrollToTop();
                    }}
                    className={`hover:text-white transition-colors cursor-pointer ${
                      currentPage === item.id ? 'text-violet-400 font-bold' : 'text-slate-400'
                    }`}
                  >
                    ▸ {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Evaluation & Quick Actions */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-white font-bold">
              Academic & Proof
            </div>
            <div className="space-y-2 text-xs font-mono">
              <button
                onClick={onOpenResume}
                className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#12131C] hover:bg-[#1C1E2D] border border-white/5 text-slate-200 hover:text-white transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-violet-400" />
                  <span>Resume (PDF)</span>
                </span>
                <span className="text-[10px] text-slate-400">Download</span>
              </button>

              <button
                onClick={onOpenGA4Inspector}
                className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#12131C] hover:bg-[#1C1E2D] border border-violet-500/30 text-violet-300 hover:text-white transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-emerald-400" />
                  <span>GA4 Telemetry Hub</span>
                </span>
                <span className="text-[10px] text-emerald-400">Live</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            © {new Date().getFullYear()} Shazad Patel. Designed for Digital Marketing & Academic Evaluation.
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-400 hover:text-violet-300 transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
