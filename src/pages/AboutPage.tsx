import React from 'react';
import { motion } from 'motion/react';
import {
  GraduationCap,
  Sparkles,
  Target,
  Brain,
  Compass,
  ArrowRight,
  Award,
  BookOpen,
  FileText,
  Briefcase,
  CheckCircle2,
  Lightbulb,
  Workflow,
  Zap,
} from 'lucide-react';
import { PERSONAL_INFO, EDUCATION_DATA } from '../data/portfolioData';
import { PageId } from '../components/Navbar';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenResume: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onOpenResume,
}) => {
  const personalityTraits = [
    {
      title: 'CURIOUS',
      tagline: 'Constantly dissecting marketing playbooks and emerging technology.',
      description: 'Always eager to understand the subtle psychology behind viral campaigns, test new AI-augmented creative tools, and uncover unconventional consumer insights.',
      icon: Lightbulb,
      color: 'text-amber-400',
      border: 'border-amber-500/30',
      bg: 'bg-amber-500/5',
    },
    {
      title: 'CREATIVE',
      tagline: 'Translating strategic frameworks into compelling visual stories.',
      description: 'Whether storyboarding an emotional video commercial, writing witty moment-marketing copy, or crafting aesthetic pitch decks, creativity is my primary execution vehicle.',
      icon: Sparkles,
      color: 'text-fuchsia-400',
      border: 'border-fuchsia-500/30',
      bg: 'bg-fuchsia-500/5',
    },
    {
      title: 'STRATEGIC',
      tagline: 'Focusing on the underlying "why" before picking the "how".',
      description: 'A great ad creative fails without proper audience segmentation, positioning differentiation, and clear conversion funnels. I align brand narratives directly with business KPIs.',
      icon: Target,
      color: 'text-cyan-400',
      border: 'border-cyan-500/30',
      bg: 'bg-cyan-500/5',
    },
    {
      title: 'ADAPTABLE',
      tagline: 'Thriving in fast-shifting digital and algorithmic landscapes.',
      description: 'From evolving GA4 event models to rapid social listening response windows at Synergy PR, I operate comfortably under dynamic agency and market conditions.',
      icon: Zap,
      color: 'text-emerald-400',
      border: 'border-emerald-500/30',
      bg: 'bg-emerald-500/5',
    },
  ];

  return (
    <div id="about-page-container" className="min-h-screen text-slate-100 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-24">
      
      {/* SECTION 1: HERO INTRODUCTION */}
      <section className="space-y-12">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-mono uppercase tracking-widest">
            <span>PAGE 2</span>
            <span className="w-1 h-1 rounded-full bg-violet-400" />
            <span>BACKGROUND & ACADEMIC STANDING</span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-black tracking-tight text-white">
            WHO IS <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-300">SHAZAD?</span>
          </h1>
          <p className="text-slate-300 text-lg sm:text-xl font-normal max-w-3xl leading-relaxed">
            A digital marketing student with an eye for brand positioning, creative storytelling, and data-backed performance.
          </p>
        </div>

        {/* Editorial Bio & Portrait/Visual Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Story & Paragraphs */}
          <div className="lg:col-span-7 space-y-6 text-slate-300 text-base leading-relaxed">
            <div className="p-8 rounded-3xl bg-[#12131C] border border-white/10 space-y-5 shadow-xl">
              <h2 className="font-display text-2xl font-bold text-white flex items-center gap-3">
                <Brain className="w-6 h-6 text-violet-400" />
                <span>The Story So Far</span>
              </h2>
              <p>
                I am a 3rd-year <strong>Bachelor of Business Administration (BBA)</strong> student specializing in marketing and digital business. My passion lies at the intersection of <strong>consumer behavior, creative campaign design, and measurable digital growth</strong>.
              </p>
              <p>
                During my internship at <strong>Synergy PR</strong>, I gained real-world exposure to brand reputation management, social listening, competitor Share of Voice (SOV) benchmarking, and proactive crisis detection. That experience reinforced my belief that every creative idea must be backed by rigorous research and clear telemetry.
              </p>
              <p>
                Whether crafting moment-marketing playbooks for Amul, designing modern packaging for heritage brands like Kayani Bakery, or instrumenting full-funnel GA4 event tracking, I focus on turning complex marketing concepts into tangible, memorable results.
              </p>
            </div>

            {/* Core Interest Pillars */}
            <div className="p-8 rounded-3xl bg-[#12131C] border border-white/10 space-y-4">
              <h3 className="font-display font-bold text-lg text-white">
                Primary Areas of Focus & Study
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-xs text-slate-300">
                {[
                  'Digital Marketing',
                  'Brand Strategy',
                  'Social Media (SMM)',
                  'Content Marketing',
                  'Digital PR',
                  'Consumer Insights',
                  'Marketing Analytics',
                  'GA4 Telemetry',
                  'AI in Marketing',
                ].map((interest, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-[#181A26] border border-white/5 flex items-center gap-2 hover:border-violet-500/40 transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                    <span>{interest}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Visual & Key Facts Card */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Holographic ID / Fact Sheet */}
            <div className="p-8 rounded-3xl bg-gradient-to-b from-[#181A26] to-[#12131C] border border-violet-500/30 shadow-2xl space-y-6 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <div className="font-display font-bold text-xl text-white">SHAZAD PATEL</div>
                  <div className="text-xs font-mono text-violet-400">Class of 2026 • BBA Final Year</div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-violet-600/20 border border-violet-500/40 flex items-center justify-center text-violet-300 font-mono text-xs font-bold">
                  SP
                </div>
              </div>

              <div className="space-y-4 text-xs font-mono">
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-slate-400">Academic Standing</span>
                  <span className="font-bold text-white">BBA 3rd Year (Final Year)</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-slate-400">Peak Semester SGPA</span>
                  <span className="font-bold text-emerald-400">9.36 SGPA (Sem 1)</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-slate-400">Agency Experience</span>
                  <span className="font-bold text-violet-300">Synergy PR Intern</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-slate-400">Location</span>
                  <span className="font-bold text-slate-200">Mumbai / Pune, India</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-400">Primary Goal</span>
                  <span className="font-bold text-cyan-300">Creative Brand Strategy</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-3">
                <button
                  onClick={onOpenResume}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs tracking-wider shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>VIEW FULL RESUME PDF</span>
                </button>
                <button
                  onClick={() => onNavigate('projects')}
                  className="w-full py-3 rounded-xl bg-[#12131C] hover:bg-[#1E2130] text-slate-200 border border-white/10 font-semibold text-xs tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>SEE PORTFOLIO PROJECTS</span>
                  <ArrowRight className="w-4 h-4 text-violet-400" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 2: HOW I WORK (4 PERSONALITY BLOCKS) */}
      <section className="space-y-10 border-t border-white/10 pt-16">
        <div className="space-y-3">
          <div className="text-xs font-mono uppercase tracking-widest text-violet-400">Work Ethic & Mindset</div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            HOW I WORK
          </h2>
          <p className="text-slate-400 text-base max-w-2xl">
            Four guiding values that shape how I approach every campaign, team project, and strategic problem.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {personalityTraits.map((trait, idx) => {
            const Icon = trait.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -6 }}
                className={`p-6 rounded-3xl bg-[#12131C] border ${trait.border} ${trait.bg} shadow-lg space-y-4 transition-all`}
              >
                <div className={`w-12 h-12 rounded-2xl bg-[#181A26] border ${trait.border} flex items-center justify-center ${trait.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-extrabold text-xl text-white tracking-wide">
                  {trait.title}
                </h3>
                <p className="text-xs font-mono text-slate-300 font-semibold leading-snug">
                  {trait.tagline}
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {trait.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: EDUCATION & ACADEMIC STANDING */}
      <section className="space-y-10 border-t border-white/10 pt-16">
        <div className="space-y-3">
          <div className="text-xs font-mono uppercase tracking-widest text-cyan-400">Academic Foundation</div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            EDUCATION & ACADEMIC STANDING
          </h2>
          <p className="text-slate-400 text-base max-w-2xl">
            Rigorous business and marketing coursework backed by consistent top-tier academic scores.
          </p>
        </div>

        <div className="p-8 sm:p-10 rounded-3xl bg-[#12131C] border border-white/10 space-y-8 shadow-xl">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                <GraduationCap className="w-4 h-4" />
                <span>{EDUCATION_DATA.status}</span>
              </div>
              <h3 className="font-display font-extrabold text-2xl text-white mt-2">
                {EDUCATION_DATA.degree}
              </h3>
              <p className="text-sm text-slate-400 font-mono">
                {EDUCATION_DATA.institution} • Expected Graduation: {EDUCATION_DATA.expectedGraduation}
              </p>
            </div>
            <div className="text-right">
              <div className="text-xs font-mono text-slate-400">Specialization</div>
              <div className="font-bold text-white text-base">{EDUCATION_DATA.specialization}</div>
            </div>
          </div>

          {/* Academic Semester Breakdown */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400">
              Verified Academic Performance
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {EDUCATION_DATA.scores.map((score, i) => (
                <div
                  key={i}
                  className="p-5 rounded-2xl bg-[#181A26] border border-white/5 space-y-2 hover:border-violet-500/30 transition-all"
                >
                  <div className="flex justify-between items-center text-xs font-mono text-slate-400">
                    <span>{score.sem}</span>
                    <Award className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="font-display font-black text-3xl text-transparent bg-clip-text bg-gradient-to-r from-white to-violet-300">
                    {score.sgpa}
                  </div>
                  <p className="text-[11px] text-slate-400 font-sans leading-tight">
                    {score.highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Coursework Modules */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-violet-400" />
              <span>Core Marketing & Business Coursework</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {EDUCATION_DATA.keyCourses.map((course, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#151724] border border-white/5 text-xs text-slate-200 font-medium flex items-center gap-2.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>{course}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* BOTTOM NAVIGATION CTA */}
      <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
        <button
          onClick={() => onNavigate('home')}
          className="text-xs font-mono text-slate-400 hover:text-white uppercase tracking-wider"
        >
          ← Back to Home
        </button>
        <button
          onClick={() => onNavigate('skills')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs tracking-wider shadow-lg cursor-pointer"
        >
          <span>PROCEED TO SKILLS & CERTIFICATIONS</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
