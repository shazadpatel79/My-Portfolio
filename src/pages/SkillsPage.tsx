import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Megaphone,
  Compass,
  Palette,
  Activity,
  Award,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Layers,
  Search,
  Share2,
  X,
} from 'lucide-react';
import {
  SKILL_CATEGORIES,
  CERTIFICATIONS_DATA,
  TOOLS_DATA,
  ACHIEVEMENTS_DATA,
} from '../data/portfolioData';
import { Certification } from '../types';
import { PageId } from '../components/Navbar';
import { analytics } from '../services/analytics';

interface SkillsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenGA4Inspector: () => void;
}

export const SkillsPage: React.FC<SkillsPageProps> = ({
  onNavigate,
  onOpenGA4Inspector,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  const categoryIcons: Record<string, any> = {
    'Digital Marketing': Megaphone,
    'Branding & Marketing': Compass,
    'Creative': Palette,
    'Analytics': Activity,
  };

  const filteredCategories = selectedCategory === 'all'
    ? SKILL_CATEGORIES
    : SKILL_CATEGORIES.filter(c => c.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  const handleCertClick = (cert: Certification) => {
    setSelectedCert(cert);
    analytics.trackCustomEvent('certificate_view', {
      certificate_id: cert.id,
      certificate_title: cert.title,
      issuing_org: cert.issuingOrg,
    });
  };

  return (
    <div id="skills-page-container" className="min-h-screen text-slate-100 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-24">
      
      {/* SECTION 1: HEADER */}
      <section className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-mono uppercase tracking-widest">
          <span>PAGE 3</span>
          <span className="w-1 h-1 rounded-full bg-violet-400" />
          <span>CAPABILITIES & VERIFIED CREDENTIALS</span>
        </div>
        <h1 className="font-display text-4xl sm:text-6xl font-black tracking-tight text-white">
          WHAT I BRING <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-300">TO THE TABLE</span>
        </h1>
        <p className="text-slate-300 text-lg sm:text-xl font-normal max-w-3xl leading-relaxed">
          A balanced synthesis of strategic brand planning, creative content execution, and rigorous analytics measurement.
        </p>

        {/* Filter Pills for Skills */}
        <div className="pt-4 flex flex-wrap gap-2">
          {['all', 'Digital Marketing', 'Branding', 'Creative', 'Analytics'].map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedCategory(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === tab
                  ? 'bg-violet-600 text-white shadow-[0_0_15px_rgba(139,92,246,0.4)]'
                  : 'bg-[#12131C] text-slate-300 hover:bg-[#1C1E2D] hover:text-white border border-white/10'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </section>

      {/* SECTION 2: 4 CORE SKILL CATEGORIES */}
      <section className="space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCategories.map((cat, idx) => {
            const Icon = categoryIcons[cat.category] || Sparkles;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-8 rounded-3xl bg-[#12131C] border border-white/10 hover:border-violet-500/40 shadow-xl space-y-6 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center text-violet-400 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-2xl text-white">
                      {cat.category}
                    </h2>
                    <p className="text-xs text-slate-400 font-mono">
                      {cat.skills.length} Core Competencies
                    </p>
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed">
                  {cat.description}
                </p>

                {/* Sub-skills list with descriptive tags */}
                <div className="space-y-3 pt-2">
                  {cat.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-4 rounded-2xl bg-[#181A26] border border-white/5 space-y-2 hover:border-violet-500/30 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm text-white font-display">
                          {skill.name}
                        </span>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/20">
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {skill.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {skill.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#12131C] text-slate-300 border border-white/5"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

              </motion.div>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: TOOLS & PLATFORMS ANIMATED MARQUEE */}
      <section className="space-y-8 border-t border-white/10 pt-16">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <div className="text-xs font-mono uppercase tracking-widest text-violet-400">Technical Stack</div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            TOOLS & PLATFORMS
          </h2>
          <p className="text-slate-400 text-sm">
            Hover over any tool to pause the marquee and view primary use cases.
          </p>
        </div>

        {/* Continuous Animated Marquee Strip */}
        <div className="relative w-full overflow-hidden py-4">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0B0C10] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0B0C10] to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee gap-4 flex items-center">
            {/* Duplicated tools for seamless infinite loop */}
            {[...TOOLS_DATA, ...TOOLS_DATA].map((tool, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-[#12131C] border border-white/10 hover:border-violet-500/50 shadow-md min-w-[240px] shrink-0 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#181A26] border border-white/5 flex items-center justify-center text-violet-400 group-hover:text-cyan-400 transition-colors">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-white group-hover:text-violet-300 transition-colors">
                    {tool.name}
                  </div>
                  <div className="text-[11px] font-mono text-slate-400">
                    {tool.useCase}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reverse Marquee for additional variety */}
        <div className="relative w-full overflow-hidden py-2">
          <div className="animate-marquee-reverse gap-4 flex items-center">
            {[...TOOLS_DATA.slice().reverse(), ...TOOLS_DATA.slice().reverse()].map((tool, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#151724] border border-white/5 hover:border-cyan-500/40 shadow-sm min-w-[220px] shrink-0 transition-all"
              >
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <div>
                  <span className="font-display font-semibold text-xs text-slate-200">
                    {tool.name}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 ml-2">
                    ({tool.category})
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: CERTIFICATIONS & CREDENTIALS (3D TILT CARDS) */}
      <section className="space-y-10 border-t border-white/10 pt-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-widest text-amber-400">Industry Verification</div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              CERTIFICATIONS & CREDENTIALS
            </h2>
            <p className="text-slate-400 text-sm max-w-xl">
              Click any certification card to open full verification details and skills validated.
            </p>
          </div>
          <button
            onClick={onOpenGA4Inspector}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#161824] border border-violet-500/40 text-violet-300 text-xs font-mono hover:bg-[#1E2130] transition-colors self-start cursor-pointer"
          >
            <Activity className="w-4 h-4 text-emerald-400" />
            <span>Verify Live GA4 Telemetry</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS_DATA.map((cert) => (
            <motion.div
              key={cert.id}
              whileHover={{ y: -6, scale: 1.02 }}
              onClick={() => handleCertClick(cert)}
              className="p-6 rounded-3xl bg-[#12131C] border border-white/10 hover:border-violet-500/60 shadow-xl space-y-4 transition-all cursor-pointer relative overflow-hidden group"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-[#181A26] border border-white/10 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                  <Award className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/20">
                  {cert.category}
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-lg text-white group-hover:text-violet-300 transition-colors">
                  {cert.title}
                </h3>
                <p className="text-xs font-mono text-slate-400 mt-1">
                  {cert.issuingOrg} • {cert.issueDate}
                </p>
              </div>

              <div className="pt-2 border-t border-white/5 space-y-2">
                <div className="text-[11px] font-mono text-slate-400">
                  Credential ID: <span className="text-slate-200">{cert.credentialId}</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {cert.skills.slice(0, 3).map((sk, idx) => (
                    <span
                      key={idx}
                      className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#181A26] text-slate-300"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs font-mono text-violet-400 group-hover:text-violet-300 font-semibold">
                <span>View Full Details</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* MODAL: CERTIFICATION PREVIEW */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg p-8 rounded-3xl bg-[#12131C] border border-violet-500/40 shadow-2xl space-y-6"
            >
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Award className="w-8 h-8" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-violet-400">
                    {selectedCert.category} Certification
                  </span>
                  <h3 className="font-display font-bold text-xl text-white">
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-400">
                    Issued by {selectedCert.issuingOrg}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#181A26] border border-white/5 space-y-3 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-400">Issue Date:</span>
                  <span className="text-white font-bold">{selectedCert.issueDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Credential ID:</span>
                  <span className="text-cyan-300 font-bold">{selectedCert.credentialId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Verification Status:</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Valid & Verified
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Validated Competencies:
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedCert.skills.map((s, i) => (
                    <span
                      key={i}
                      className="text-xs font-mono px-3 py-1 rounded-xl bg-violet-500/10 text-violet-300 border border-violet-500/20"
                    >
                      ✓ {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between gap-4">
                <a
                  href={selectedCert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs tracking-wider flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>OFFICIAL VERIFY LINK</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="px-5 py-3 rounded-xl bg-[#181A26] hover:bg-[#202336] text-slate-300 text-xs font-semibold"
                >
                  Close
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* BOTTOM NAVIGATION CTA */}
      <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
        <button
          onClick={() => onNavigate('about')}
          className="text-xs font-mono text-slate-400 hover:text-white uppercase tracking-wider"
        >
          ← Back to About
        </button>
        <button
          onClick={() => onNavigate('projects')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs tracking-wider shadow-lg cursor-pointer"
        >
          <span>PROCEED TO PROJECTS</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
