import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Sparkles,
  Layers,
  Compass,
  TrendingUp,
  Download,
  Activity,
  ArrowUpRight,
  Award,
  ChevronDown,
  Megaphone,
  Palette,
  ShieldCheck,
  CheckCircle2,
  FolderKanban,
} from 'lucide-react';
import { PERSONAL_INFO, PROJECTS_DATA } from '../data/portfolioData';
import { PageId } from '../components/Navbar';
import { analytics } from '../services/analytics';
import { PortfolioImage } from '../components/PortfolioImage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenResume: () => void;
  onOpenGA4Inspector: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenResume,
  onOpenGA4Inspector,
}) => {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  // Mouse parallax on desktop
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 30;
      const y = (e.clientY / innerHeight - 0.5) * 30;
      setMouseOffset({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleExploreProjects = () => {
    onNavigate('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConnect = () => {
    onNavigate('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="home-page-container" className="relative min-h-screen text-slate-100 overflow-hidden pt-20">
      
      {/* Background Animated Ambient Mesh & Grid */}
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none -z-10" />
      
      {/* Ambient Gradient Glow Orbs */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[600px] sm:h-[800px] rounded-full bg-gradient-to-tr from-violet-600/20 via-indigo-600/15 to-cyan-500/10 blur-[130px] pointer-events-none -z-10 animate-pulse-glow"
        style={{
          transform: `translate(${mouseOffset.x * -0.5}px, ${mouseOffset.y * -0.5}px)`,
        }}
      />
      
      <div
        className="absolute top-2/3 right-10 w-[400px] h-[400px] rounded-full bg-fuchsia-600/10 blur-[100px] pointer-events-none -z-10"
        style={{
          transform: `translate(${mouseOffset.x * 0.8}px, ${mouseOffset.y * 0.8}px)`,
        }}
      />

      {/* HERO SECTION */}
      <section
        ref={heroRef}
        id="home-hero-section"
        className="relative min-h-[90vh] flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Small Eyebrow Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161824]/90 border border-violet-500/30 text-violet-300 text-xs font-mono font-medium shadow-[0_0_15px_rgba(139,92,246,0.2)]"
            >
              <Sparkles className="w-3.5 h-3.5 text-violet-400 animate-spin" style={{ animationDuration: '8s' }} />
              <span>HELLO, I'M</span>
              <span className="w-1 h-1 rounded-full bg-violet-400" />
              <span className="text-slate-300">BBA FINAL YEAR (2026)</span>
            </motion.div>

            {/* Massive Display Heading */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-1"
            >
              <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter text-white leading-[0.95] drop-shadow-2xl">
                SHAZAD <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-300">
                  PATEL
                </span>
              </h1>
            </motion.div>

            {/* Professional Title & Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-3"
            >
              <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-slate-400 font-display">
                DIGITAL MARKETING STUDENT & CREATIVE THINKER
              </h2>
              
              <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-xl">
                I combine marketing strategy, creativity and digital tools to turn ideas into engaging digital experiences.
              </p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                id="hero-explore-work-btn"
                onClick={handleExploreProjects}
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-700 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-sm tracking-wide shadow-[0_0_30px_rgba(139,92,246,0.4)] hover:shadow-[0_0_40px_rgba(139,92,246,0.6)] transition-all transform hover:-translate-y-1 cursor-pointer"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>

              <button
                id="hero-connect-btn"
                onClick={handleConnect}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl bg-[#12131C] hover:bg-[#1C1E2D] text-slate-200 hover:text-white font-semibold text-sm border border-white/15 hover:border-violet-400/50 shadow-md transition-all cursor-pointer"
              >
                <span>LET'S CONNECT</span>
                <ArrowUpRight className="w-4 h-4 text-violet-400" />
              </button>

              <button
                id="hero-resume-download-btn"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-4 rounded-2xl bg-[#161824]/60 hover:bg-[#1E2130] text-slate-300 hover:text-violet-300 text-xs font-mono border border-white/10 hover:border-violet-500/40 transition-all cursor-pointer"
                title="Preview Resume"
              >
                <Download className="w-4 h-4 text-violet-400" />
                <span>Resume PDF</span>
              </button>
            </motion.div>

            {/* Quick Micro-Credentials Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-4 flex flex-wrap items-center gap-6 text-xs text-slate-400 font-mono"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Agency Experience: <strong className="text-white">Synergy PR</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-violet-400" />
                <span>Peak Academic SGPA: <strong className="text-white">9.36</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span>GA4 Telemetry: <strong className="text-white">Live Instrumented</strong></span>
              </div>
            </motion.div>

          </div>

          {/* Right Hero Moving Interactive 3D Visual */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] flex items-center justify-center"
              style={{
                transform: `perspective(1000px) rotateX(${mouseOffset.y * 0.4}deg) rotateY(${mouseOffset.x * -0.4}deg)`,
              }}
            >
              {/* Outer Glowing Cyber Ring */}
              <div className="absolute inset-0 rounded-full border border-violet-500/30 animate-spin" style={{ animationDuration: '40s' }}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_15px_#22d3ee]" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-violet-400 shadow-[0_0_15px_#a78bfa]" />
              </div>

              {/* Middle Reverse Ring */}
              <div className="absolute inset-8 rounded-full border border-dashed border-indigo-400/20 animate-spin" style={{ animationDuration: '30s', animationDirection: 'reverse' }} />

              {/* Center 3D-Style Glowing Orb & Creative Brand Hologram */}
              <div className="relative w-64 h-64 rounded-full bg-gradient-to-tr from-violet-600 via-indigo-900 to-cyan-700 p-1 shadow-[0_0_70px_rgba(139,92,246,0.5)] flex items-center justify-center overflow-hidden animate-float">
                <div className="w-full h-full rounded-full bg-[#0D0E15]/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-violet-500 to-cyan-400 p-[1px] shadow-lg">
                    <div className="w-full h-full bg-[#12131C] rounded-[15px] flex items-center justify-center text-white">
                      <Sparkles className="w-7 h-7 text-violet-300" />
                    </div>
                  </div>
                  <div>
                    <div className="font-display font-black text-xl tracking-wider text-white">
                      STRATEGY × CREATIVE
                    </div>
                    <p className="text-[11px] font-mono text-cyan-300 mt-1 uppercase tracking-widest">
                      Digital Brand Ecosystem
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span>Real-time GA4 Ready</span>
                  </div>
                </div>
              </div>

              {/* Floating Floating Badges around Orb */}
              <div
                className="absolute -top-2 -right-2 p-3 rounded-2xl glass-panel border border-violet-500/30 shadow-xl flex items-center gap-2.5 animate-float"
                style={{ animationDelay: '1s' }}
              >
                <Award className="w-5 h-5 text-amber-400" />
                <div className="text-left text-xs font-mono">
                  <div className="font-bold text-white">9.36 SGPA</div>
                  <div className="text-[10px] text-slate-400">Academic Rank</div>
                </div>
              </div>

              <div
                className="absolute -bottom-4 -left-2 p-3 rounded-2xl glass-panel border border-cyan-500/30 shadow-xl flex items-center gap-2.5 animate-float"
                style={{ animationDelay: '2.5s' }}
              >
                <Megaphone className="w-5 h-5 text-cyan-400" />
                <div className="text-left text-xs font-mono">
                  <div className="font-bold text-white">Synergy PR</div>
                  <div className="text-[10px] text-slate-400">Brand Reputation</div>
                </div>
              </div>

            </motion.div>
          </div>

        </div>

        {/* Scroll To Explore Indicator */}
        <div className="pt-16 pb-4 flex flex-col items-center justify-center gap-2 text-slate-400 text-xs font-mono">
          <span className="tracking-widest uppercase text-[11px] font-semibold text-violet-300">
            SCROLL TO EXPLORE
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ChevronDown className="w-4 h-4 text-violet-400" />
          </motion.div>
        </div>
      </section>

      {/* SECTION: MARKETING × CREATIVITY × TECHNOLOGY */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10 relative">
        <div className="space-y-12">
          
          {/* Section Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-mono uppercase tracking-widest">
              Core Philosophy
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              MARKETING × CREATIVITY × TECHNOLOGY
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Modern digital marketing demands more than static slogans. I merge consumer psychology, narrative storytelling, and data telemetry to create memorable brand impact.
            </p>
          </div>

          {/* 3 Animated Interactive Highlight Blocks */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Block 1: Digital Marketing */}
            <motion.div
              whileHover={{ y: -8 }}
              className="p-8 rounded-3xl bg-[#12131C] border border-white/10 hover:border-violet-500/50 shadow-xl transition-all relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/10 rounded-full blur-2xl group-hover:bg-violet-500/20 transition-all" />
              <div className="w-14 h-14 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 mb-6 group-hover:scale-110 transition-transform">
                <Megaphone className="w-7 h-7" />
              </div>
              <h3 className="font-display font-bold text-xl text-white mb-3">
                DIGITAL MARKETING
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                End-to-end full-funnel acquisition, SEO keyword architecture, social listening, and conversion rate optimization (CRO) built to convert.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-violet-400" />
                  <span>Full-Funnel Campaign Architecture</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-violet-400" />
                  <span>Social Listening & Sentiment Tracking</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-violet-400" />
                  <span>Google Analytics 4 Measurement</span>
                </li>
              </ul>
            </motion.div>

            {/* Block 2: Branding */}
            <motion.div
              whileHover={{ y: -8 }}
              className="p-8 rounded-3xl bg-[#12131C] border border-white/10 hover:border-cyan-500/50 shadow-xl transition-all relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all" />
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                <Compass className="w-7 h-7" />
              </div>
              <h3 className="font-display font-bold text-xl text-white mb-3">
                BRANDING
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Strategic brand positioning, perceptual whitespace mapping, brand archetypes, and cultural resonance playbooks that stand the test of time.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>Brand Guidelines & Identity Systems</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>Heritage Brand Revitalization</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>Competitor Share of Voice (SOV)</span>
                </li>
              </ul>
            </motion.div>

            {/* Block 3: Creative Work */}
            <motion.div
              whileHover={{ y: -8 }}
              className="p-8 rounded-3xl bg-[#12131C] border border-white/10 hover:border-fuchsia-500/50 shadow-xl transition-all relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-fuchsia-500/10 rounded-full blur-2xl group-hover:bg-fuchsia-500/20 transition-all" />
              <div className="w-14 h-14 rounded-2xl bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center text-fuchsia-400 mb-6 group-hover:scale-110 transition-transform">
                <Palette className="w-7 h-7" />
              </div>
              <h3 className="font-display font-bold text-xl text-white mb-3">
                CREATIVE WORK
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Thumb-stopping visual creatives, short-form viral storytelling (Reels/Shorts), video storyboard scripts, and high-conversion ad copy.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-fuchsia-400" />
                  <span>Video Editing & Motion Graphics</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-fuchsia-400" />
                  <span>Moment Marketing & Topical PR</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-fuchsia-400" />
                  <span>High-Impact Presentation Decks</span>
                </li>
              </ul>
            </motion.div>

          </div>

        </div>
      </section>

      {/* FEATURED WORK SPOTLIGHT STRIP */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-violet-400">Featured Portfolio Work</div>
            <h2 className="font-display text-3xl font-bold text-white mt-1">Practical Case Studies</h2>
          </div>
          <button
            onClick={handleExploreProjects}
            className="inline-flex items-center gap-2 text-xs font-bold text-violet-300 hover:text-white uppercase tracking-wider group cursor-pointer"
          >
            <span>View All {PROJECTS_DATA.length} Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS_DATA.slice(0, 3).map((project) => (
            <div
              key={project.id}
              onClick={handleExploreProjects}
              className="p-5 rounded-3xl bg-[#12131C] border border-white/10 hover:border-violet-500/50 shadow-lg cursor-pointer group transition-all"
            >
              <div className="relative h-48 rounded-2xl overflow-hidden mb-4">
                <PortfolioImage
                  src={project.thumbnail}
                  alt={project.title}
                  accentColor={project.accentColor}
                  category={project.category}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  aspectRatioClass="aspect-[16/9]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E15] via-transparent to-transparent opacity-80 pointer-events-none" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-[#0B0C10]/80 text-violet-300 border border-white/10">
                  {project.category}
                </span>
              </div>
              <div className="font-mono text-xs text-violet-400 font-semibold">{project.brand}</div>
              <h3 className="font-display font-bold text-lg text-white mt-1 group-hover:text-violet-300 transition-colors">
                {project.title}
              </h3>
              <p className="text-slate-400 text-xs line-clamp-2 mt-2 leading-relaxed font-light">
                {project.tagline}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* QUICK BOTTOM CTA BANNER */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-violet-900/40 via-indigo-900/30 to-cyan-900/30 border border-violet-500/30 backdrop-blur-xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-left">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Ready to see detailed strategies & data?
            </h3>
            <p className="text-slate-300 text-sm max-w-xl">
              Navigate through the full project portfolio, academic credentials, and live GA4 telemetry.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={handleExploreProjects}
              className="px-6 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs tracking-wide shadow-lg cursor-pointer"
            >
              BROWSE ALL WORK
            </button>
            <button
              onClick={handleConnect}
              className="px-6 py-3.5 rounded-xl bg-[#12131C] hover:bg-[#1E2130] text-slate-200 border border-white/20 font-semibold text-xs tracking-wide cursor-pointer"
            >
              SEND A MESSAGE
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
