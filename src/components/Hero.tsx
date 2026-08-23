import React from 'react';
import {
  ArrowRight,
  Download,
  Send,
  Sparkles,
  GraduationCap,
  Award,
  Briefcase,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { analytics } from '../services/analytics';

interface HeroProps {
  onOpenResume: () => void;
  onOpenGA4Inspector: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onOpenGA4Inspector }) => {
  const handleViewWork = () => {
    analytics.trackPageView('#projects', 'Projects Section | Shazad Patel');
    const el = document.getElementById('projects');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadResume = () => {
    analytics.trackResumeDownload('Shazad_Patel_Digital_Marketing_Resume.pdf');
    onOpenResume();
  };

  const handleConnect = () => {
    analytics.trackPageView('#contact', 'Contact Section | Shazad Patel');
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#F9F8F6]"
    >
      {/* Background Subtle Editorial Lines */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#1A1A1A]/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Introduction, Titles, CTAs, UVP */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Academic Standing Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#1A1A1A]/15 text-[#A7823B] text-[11px] font-bold uppercase tracking-[0.2em] mb-6 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-pulse" />
              <span>Vol. 2026 • BBA 3rd Year • Synergy PR Intern</span>
            </div>

            {/* Main Greeting Heading */}
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-serif font-bold text-[#1A1A1A] tracking-tight leading-[1.12] mb-4">
              Hi, I'm <span className="italic font-serif font-normal text-[#A7823B]">Shazad Patel</span>
            </h1>

            {/* Professional Title */}
            <h2 className="text-lg sm:text-xl font-medium text-[#1A1A1A]/80 mb-5 leading-relaxed tracking-wide">
              Digital Marketing Student <span className="text-[#C5A059] font-serif px-1">/</span> Creative Marketer <span className="text-[#C5A059] font-serif px-1">/</span> Brand Strategist
            </h2>

            {/* Supporting Introduction Text */}
            <p className="text-base sm:text-lg text-[#1A1A1A]/70 leading-relaxed max-w-2xl mb-8 font-light">
              Third-year BBA student passionate about brand strategy, moment marketing, social listening, and conversion optimization. Bridging consumer insights with creative campaigns and Google Analytics 4 performance attribution.
            </p>

            {/* Unique Value Proposition Banner */}
            <div className="w-full max-w-2xl p-5 rounded-2xl bg-white border border-[#1A1A1A]/10 mb-9 relative overflow-hidden shadow-sm">
              <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-[#C5A059]" />
              <div className="flex items-start gap-3.5 pl-2">
                <Sparkles className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#A7823B] mb-1.5">
                    Unique Value Proposition
                  </div>
                  <blockquote className="text-[#1A1A1A] text-sm sm:text-base font-serif italic leading-relaxed">
                    "{PERSONAL_INFO.valueProposition}"
                  </blockquote>
                </div>
              </div>
            </div>

            {/* Call to Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto mb-10">
              <button
                id="hero-cta-view-work"
                onClick={handleViewWork}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#1A1A1A] hover:bg-[#2A2A2A] text-[#F9F8F6] font-semibold text-xs sm:text-sm uppercase tracking-wider shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 text-[#C5A059]" />
              </button>

              <button
                id="hero-cta-download-resume"
                onClick={handleDownloadResume}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white hover:bg-[#F4F2EE] border border-[#1A1A1A]/20 hover:border-[#1A1A1A]/40 text-[#1A1A1A] font-semibold text-xs sm:text-sm uppercase tracking-wider shadow-2xs hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#C5A059]" />
                <span>Download Resume</span>
              </button>

              <button
                id="hero-cta-connect"
                onClick={handleConnect}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-transparent hover:bg-[#1A1A1A]/5 border border-[#1A1A1A]/20 text-[#1A1A1A] font-medium text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#A7823B]" />
                <span>Let's Connect</span>
              </button>
            </div>

            {/* GA4 Verification Indicator for Academic Evaluators */}
            <div className="flex items-center gap-3 text-xs text-[#1A1A1A]/60 pt-3 border-t border-[#1A1A1A]/10 w-full">
              <div className="flex items-center gap-1.5 text-[#1A1A1A] font-mono font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />
                <span>GA4 Telemetry Connected</span>
              </div>
              <span>•</span>
              <button
                onClick={onOpenGA4Inspector}
                className="text-[#A7823B] hover:underline hover:text-[#1A1A1A] font-medium transition-colors"
              >
                Verify Live Events Stream & Proof Hub
              </button>
            </div>
          </div>

          {/* Right Column: Creative Profile Showcase Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              
              {/* Outer Editorial Box */}
              <div className="relative rounded-3xl bg-[#1A1A1A] text-[#F9F8F6] border border-[#1A1A1A] p-6 sm:p-7 shadow-2xl overflow-hidden">
                
                {/* Profile Card Header */}
                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-[#C5A059] p-0.5 shadow-md">
                      <div className="w-full h-full bg-[#1A1A1A] rounded-[14px] flex items-center justify-center text-[#C5A059] font-serif font-bold text-2xl">
                        SP
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-serif font-bold text-white leading-tight">
                        Shazad Patel
                      </h3>
                      <p className="text-xs text-[#C5A059] font-medium tracking-wide">
                        BBA Student • Marketer & Creator
                      </p>
                    </div>
                  </div>

                  <span className="px-3 py-1 rounded-full bg-white/10 text-[#C5A059] border border-[#C5A059]/30 text-[10px] font-bold uppercase tracking-wider">
                    Available 2026
                  </span>
                </div>

                {/* Experience & Core Focus Badges */}
                <div className="py-5 space-y-3">
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-[#C5A059]/20 text-[#C5A059]">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-[11px] text-white/60 uppercase tracking-wider">Agency Internship</div>
                        <div className="text-sm font-semibold text-white">Synergy PR</div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-[#C5A059] bg-black/40 px-2.5 py-1 rounded border border-white/5">
                      Brand Reputation
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-[#C5A059]/20 text-[#C5A059]">
                        <Award className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-[11px] text-white/60 uppercase tracking-wider">Academic Standing</div>
                        <div className="text-sm font-semibold text-white">9.36 Peak SGPA</div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-[#C5A059] bg-black/40 px-2.5 py-1 rounded border border-white/5">
                      Top 3% Rank
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-[#C5A059]/20 text-[#C5A059]">
                        <TrendingUp className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-[11px] text-white/60 uppercase tracking-wider">Core Disciplines</div>
                        <div className="text-sm font-semibold text-white">Brand + PR + GA4</div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-white/80 bg-black/40 px-2.5 py-1 rounded border border-white/5">
                      Certified
                    </span>
                  </div>
                </div>

                {/* Practical Skill Tags */}
                <div className="pt-4 border-t border-white/10">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-bold mb-2.5">
                    Core Strengths & Toolset
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {['Brand Positioning', 'Social Listening', 'Google Analytics 4', 'Topical PR', 'Canva Pro', 'Reels Strategy', 'Consumer Insights'].map(tag => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-white/5 text-white/80 border border-white/10 text-xs hover:border-[#C5A059] transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Highlight Stats Strip (PRD Section 10 & 11) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-8 border-t border-[#1A1A1A]/10">
          {PERSONAL_INFO.highlights.map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white border border-[#1A1A1A]/10 hover:border-[#C5A059] transition-all shadow-2xs group"
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1A1A1A]/60 mb-1 group-hover:text-[#A7823B] transition-colors">
                {item.label}
              </div>
              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#1A1A1A] tracking-tight">
                {item.value}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
