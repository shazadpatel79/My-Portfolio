import React from 'react';
import { motion } from 'motion/react';
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Award,
  ArrowRight,
  TrendingUp,
  Radio,
  FileText,
  Users,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { EXPERIENCE_DATA, PERSONAL_INFO } from '../data/portfolioData';
import { PageId } from '../components/Navbar';

interface ExperiencePageProps {
  onNavigate: (page: PageId) => void;
  onOpenResume: () => void;
}

export const ExperiencePage: React.FC<ExperiencePageProps> = ({
  onNavigate,
  onOpenResume,
}) => {
  return (
    <div id="experience-page-container" className="min-h-screen text-slate-100 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20">
      
      {/* SECTION 1: HEADER */}
      <section className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-mono uppercase tracking-widest">
          <span>PAGE 5</span>
          <span className="w-1 h-1 rounded-full bg-violet-400" />
          <span>CAREER TIMELINE & AGENCY INTERNSHIP</span>
        </div>
        
        <h1 className="font-display text-4xl sm:text-6xl font-black tracking-tight text-white">
          PRACTICAL <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-300">EXPERIENCE</span>
        </h1>
        
        <p className="text-slate-300 text-lg sm:text-xl font-normal max-w-3xl leading-relaxed">
          Real-world agency internship experience in digital PR, social listening, and brand reputation combined with university leadership.
        </p>
      </section>

      {/* SECTION 2: FEATURED AGENCY INTERNSHIP SPOTLIGHT CARD */}
      <section className="space-y-6">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-[#161828] to-[#10111A] border border-violet-500/30 shadow-2xl space-y-8 relative overflow-hidden">
          
          {/* Subtle Ambient Background Accent */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none -z-0" />

          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-6 relative z-10">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-mono font-bold uppercase">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Primary Agency Internship</span>
              </div>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-white">
                Synergy PR
              </h2>
              <div className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-violet-300 to-cyan-300">
                Digital PR & Social Listening Intern
              </div>
            </div>

            <div className="space-y-1 text-left lg:text-right font-mono text-xs text-slate-300">
              <div className="flex items-center lg:justify-end gap-2 text-violet-300">
                <Calendar className="w-4 h-4" />
                <span>Summer 2025 – Present</span>
              </div>
              <div className="flex items-center lg:justify-end gap-2 text-slate-400">
                <MapPin className="w-4 h-4" />
                <span>Mumbai / Hybrid</span>
              </div>
              <div className="text-emerald-400 font-semibold">
                ● Active Industry Exposure
              </div>
            </div>
          </div>

          {/* Core Focus & Summary */}
          <div className="space-y-4 relative z-10">
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-400">
              Role Focus & Domain
            </h3>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-4xl">
              Engaged in brand reputation monitoring, social listening, sentiment analysis across news and social media, crisis detection, and competitive Share of Voice (SOV) benchmarking for lifestyle and consumer clients.
            </p>
          </div>

          {/* Concrete Responsibilities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
            {[
              'Conducted daily social listening across Twitter/X, Instagram, and digital news portals to flag brand sentiment spikes.',
              'Compiled competitive brand research reports and Share of Voice (SOV) analyses for client pitch presentations.',
              'Drafted digital press releases, event announcements, and media pitch notes for lifestyle publications.',
              'Assisted the digital strategy team in scouting relevant micro-influencers and tracking UGC metrics.',
              'Managed media contact databases and monitored digital clippings for monthly client reporting decks.',
            ].map((resp, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#141522] border border-white/5 flex items-start gap-3 text-xs sm:text-sm text-slate-300 leading-relaxed hover:border-violet-500/30 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                <span>{resp}</span>
              </div>
            ))}
          </div>

          {/* Key Achievements & Commendations */}
          <div className="p-6 rounded-2xl bg-[#181A2C] border border-violet-500/20 space-y-3 relative z-10">
            <h4 className="font-display font-bold text-sm text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              <span>Internship Achievements & Impact</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono text-slate-300">
              <div className="p-3 rounded-xl bg-[#12131C] border border-white/5">
                <span className="text-violet-300 font-bold block mb-1">Crisis Diffusion</span>
                Identified an emerging negative sentiment trend for a retail client, allowing the team to diffuse the risk within 2 hours.
              </div>
              <div className="p-3 rounded-xl bg-[#12131C] border border-white/5">
                <span className="text-cyan-300 font-bold block mb-1">Benchmarking Praise</span>
                Recognized by Senior Account Lead for producing meticulous competitor benchmarking decks.
              </div>
            </div>
          </div>

          {/* Tools & Skills Developed */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 relative z-10 text-xs font-mono">
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-slate-400">Tools Used:</span>
              {['Brandwatch', 'Canva', 'Google Analytics', 'Google Workspace', 'Meta Suite'].map((t, i) => (
                <span key={i} className="px-2.5 py-1 rounded-md bg-[#12131C] text-slate-200 border border-white/5">
                  {t}
                </span>
              ))}
            </div>
            <button
              onClick={onOpenResume}
              className="text-violet-300 hover:text-white font-bold flex items-center gap-1.5"
            >
              <span>Download Verified Resume</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </section>

      {/* SECTION 3: ANIMATED VERTICAL TIMELINE */}
      <section className="space-y-10 border-t border-white/10 pt-16">
        <div className="space-y-2">
          <div className="text-xs font-mono uppercase tracking-widest text-cyan-400">Career Trajectory</div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            EXPERIENCE & LEADERSHIP TIMELINE
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-10 space-y-12 border-l border-violet-500/30">
          
          {EXPERIENCE_DATA.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative space-y-4"
            >
              {/* Glowing Timeline Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-violet-600 border-2 border-[#0B0C10] shadow-[0_0_15px_#8b5cf6]" />

              {/* Card Container */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#12131C] border border-white/10 space-y-4 hover:border-violet-500/40 transition-all shadow-lg">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/20">
                      {item.type}
                    </span>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white mt-1">
                      {item.role}
                    </h3>
                    <p className="text-xs font-mono text-cyan-400 font-semibold">
                      {item.company} • {item.location}
                    </p>
                  </div>
                  <div className="text-xs font-mono text-slate-400 sm:text-right">
                    {item.period}
                  </div>
                </div>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {item.summary}
                </p>

                <div className="space-y-2 pt-2">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Key Deliverables:
                  </div>
                  <div className="space-y-1.5">
                    {item.responsibilities.slice(0, 3).map((r, rIdx) => (
                      <div key={rIdx} className="flex items-start gap-2 text-xs text-slate-300">
                        <span className="text-violet-400 font-mono">▸</span>
                        <span>{r}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {item.keyAchievements && item.keyAchievements.length > 0 && (
                  <div className="p-4 rounded-xl bg-[#161826] border border-white/5 text-xs text-slate-200 space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
                      Notable Impact:
                    </span>
                    <p>{item.keyAchievements[0]}</p>
                  </div>
                )}

              </div>
            </motion.div>
          ))}

        </div>
      </section>

      {/* BOTTOM NAVIGATION CTA */}
      <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
        <button
          onClick={() => onNavigate('projects')}
          className="text-xs font-mono text-slate-400 hover:text-white uppercase tracking-wider"
        >
          ← Back to Projects
        </button>
        <button
          onClick={() => onNavigate('contact')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs tracking-wider shadow-lg cursor-pointer"
        >
          <span>PROCEED TO CONTACT</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
