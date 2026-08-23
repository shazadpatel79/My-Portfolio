import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowLeft,
  X,
  ExternalLink,
  Layers,
  Sparkles,
  CheckCircle2,
  Calendar,
  Tag,
  Target,
  FileSpreadsheet,
  Award,
  ChevronRight,
  ChevronLeft,
  Share2,
} from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { Project } from '../types';
import { PageId } from '../components/Navbar';
import { analytics } from '../services/analytics';
import { PortfolioImage } from '../components/PortfolioImage';

interface ProjectsPageProps {
  onNavigate: (page: PageId) => void;
  initialProjectId?: string | null;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onNavigate,
  initialProjectId,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('ALL');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    if (initialProjectId) {
      const found = PROJECTS_DATA.find(p => p.id === initialProjectId);
      if (found) {
        handleOpenProject(found);
      }
    }
  }, [initialProjectId]);

  const filterTabs = ['ALL', 'BRANDING', 'DIGITAL', 'SOCIAL', 'CREATIVE', 'WEB'];

  const filteredProjects = PROJECTS_DATA.filter(project => {
    if (selectedFilter === 'ALL') return true;
    if (selectedFilter === 'BRANDING') return project.category === 'Branding';
    if (selectedFilter === 'DIGITAL') return project.category === 'Digital Marketing';
    if (selectedFilter === 'SOCIAL') return project.category === 'Social Media';
    if (selectedFilter === 'CREATIVE') return project.category === 'Creative';
    if (selectedFilter === 'WEB') return project.category === 'Web Projects';
    return true;
  });

  const handleOpenProject = (project: Project) => {
    setActiveProject(project);
    analytics.trackProjectView(project.id, project.title, project.category);
  };

  const handleNextProject = () => {
    if (!activeProject) return;
    const currentIndex = PROJECTS_DATA.findIndex(p => p.id === activeProject.id);
    const nextIndex = (currentIndex + 1) % PROJECTS_DATA.length;
    handleOpenProject(PROJECTS_DATA[nextIndex]);
  };

  const handlePrevProject = () => {
    if (!activeProject) return;
    const currentIndex = PROJECTS_DATA.findIndex(p => p.id === activeProject.id);
    const prevIndex = (currentIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length;
    handleOpenProject(PROJECTS_DATA[prevIndex]);
  };

  return (
    <div id="projects-page-container" className="min-h-screen text-slate-100 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      
      {/* SECTION 1: HEADER & INTRO */}
      <section className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-mono uppercase tracking-widest">
          <span>PAGE 4</span>
          <span className="w-1 h-1 rounded-full bg-violet-400" />
          <span>PORTFOLIO & CASE STUDIES</span>
        </div>
        
        <h1 className="font-display text-4xl sm:text-6xl font-black tracking-tight text-white">
          SELECTED <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-300">WORK</span>
        </h1>
        
        <p className="text-slate-300 text-lg sm:text-xl font-normal max-w-3xl leading-relaxed">
          A collection of academic, personal and practical projects where I applied marketing strategy, creativity and digital execution.
        </p>

        {/* Filter Navigation Bar */}
        <div className="pt-6 flex flex-wrap items-center gap-2">
          {filterTabs.map(tab => {
            const isActive = selectedFilter === tab;
            return (
              <button
                key={tab}
                id={`project-filter-${tab.toLowerCase()}`}
                onClick={() => setSelectedFilter(tab)}
                className={`px-5 py-2.5 rounded-2xl text-xs font-mono font-bold tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.5)]'
                    : 'bg-[#12131C] text-slate-300 hover:bg-[#1A1C2B] hover:text-white border border-white/10'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: ASYMMETRICAL EDITORIAL PORTFOLIO GRID */}
      <section className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {filteredProjects.map((project, index) => {
            // Asymmetrical layout: every 3rd card is featured 8 cols or 12 cols
            const isSpanned = index % 3 === 0;
            const colSpan = isSpanned ? 'md:col-span-8 lg:col-span-8' : 'md:col-span-4 lg:col-span-4';

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`${colSpan} group relative rounded-3xl bg-[#12131C] border border-white/10 hover:border-violet-500/60 shadow-xl overflow-hidden cursor-pointer transition-all flex flex-col justify-between`}
                onClick={() => handleOpenProject(project)}
                data-cursor="VIEW"
              >
                {/* Project Image & Gradient Layer */}
                <div className={`relative w-full ${isSpanned ? 'h-72 sm:h-96' : 'h-60'} overflow-hidden`}>
                  <PortfolioImage
                    src={project.thumbnail}
                    alt={project.title}
                    accentColor={project.accentColor}
                    category={project.category}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    aspectRatioClass={isSpanned ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12131C] via-[#12131C]/40 to-transparent pointer-events-none" />
                  
                  {/* Category & Brand Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-[#0B0C10]/80 text-violet-300 border border-violet-500/30 backdrop-blur-md">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-semibold text-slate-300 bg-[#0B0C10]/80 border border-white/10 backdrop-blur-md">
                      {project.brand}
                    </span>
                  </div>

                  {/* Hover Quick Action Indicator */}
                  <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-violet-600/90 text-white flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>

                {/* Card Content Footer */}
                <div className="p-6 sm:p-8 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-violet-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm mt-2 line-clamp-2 font-normal leading-relaxed">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-lg bg-[#181A26] text-slate-300 text-[10px] border border-white/5"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-violet-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      Read Strategy →
                    </span>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>
      </section>

      {/* FULL DETAILED CASE STUDY MODAL VIEW */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-6 bg-black/85 backdrop-blur-xl overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0D0E15] border border-violet-500/40 shadow-2xl p-6 sm:p-10 space-y-10 text-slate-100"
            >
              
              {/* Top Modal Controls */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 sticky top-0 bg-[#0D0E15]/95 backdrop-blur-md z-10">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase bg-violet-600/20 text-violet-300 border border-violet-500/40">
                    {activeProject.category}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    Client/Subject: <strong className="text-white">{activeProject.brand}</strong>
                  </span>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrevProject}
                    className="p-2 rounded-xl bg-[#161824] hover:bg-[#202336] text-slate-300 hover:text-white"
                    title="Previous Case Study"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNextProject}
                    className="p-2 rounded-xl bg-[#161824] hover:bg-[#202336] text-slate-300 hover:text-white"
                    title="Next Case Study"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveProject(null)}
                    className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white ml-2"
                    aria-label="Close Case Study"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Header Title & Hero Image */}
              <div className="space-y-4">
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
                  {activeProject.title}
                </h2>
                <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
                  {activeProject.tagline}
                </p>

                <div className="relative h-64 sm:h-96 rounded-2xl overflow-hidden border border-white/10">
                  <PortfolioImage
                    src={activeProject.thumbnail}
                    alt={activeProject.title}
                    accentColor={activeProject.accentColor}
                    category={activeProject.category}
                    className="w-full h-full object-cover"
                    aspectRatioClass="aspect-[16/9]"
                  />
                </div>
              </div>

              {/* Key Metrics / Highlights Ribbon */}
              {activeProject.metrics && activeProject.metrics.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {activeProject.metrics.map((metric, mIdx) => (
                    <div
                      key={mIdx}
                      className="p-4 rounded-2xl bg-[#151724] border border-white/5 space-y-1 text-center"
                    >
                      <div className="text-[11px] font-mono text-slate-400">{metric.label}</div>
                      <div className="font-display font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-violet-300 to-cyan-300">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Section: Overview & Objective */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-6 rounded-2xl bg-[#12131C] border border-white/5 space-y-3">
                  <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
                    <Target className="w-5 h-5 text-violet-400" />
                    <span>Project Overview</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {activeProject.overview}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#12131C] border border-white/5 space-y-3">
                  <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
                    <Award className="w-5 h-5 text-cyan-400" />
                    <span>Strategic Objective</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {activeProject.objective}
                  </p>
                </div>
              </div>

              {/* Section: Problem & Target Audience */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400">
                    The Problem / Whitespace
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {activeProject.problemStatement}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                    Target Audience
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {activeProject.targetAudience}
                  </p>
                </div>
              </div>

              {/* Section: My Role & Responsibilities */}
              <div className="space-y-4 p-6 rounded-2xl bg-[#141624] border border-violet-500/20">
                <h4 className="text-sm font-display font-bold text-white uppercase tracking-wider">
                  My Concrete Role & Responsibilities
                </h4>
                <div className="space-y-2">
                  {activeProject.myRole.map((roleItem, rIdx) => (
                    <div key={rIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                      <span>{roleItem}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section: Strategy & Execution Pillars */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-violet-400">
                    Strategic Pillars
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                    {activeProject.strategy.map((st, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-violet-400 font-mono font-bold">0{i + 1}.</span>
                        <span>{st}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                    Execution & Deliverables
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                    {activeProject.execution.map((ex, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-cyan-400 font-mono font-bold">✓</span>
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Tools Used Strip */}
              <div className="space-y-2">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  Tools & Technologies Deployed:
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeProject.toolsUsed.map((tool, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 rounded-xl bg-[#181A26] border border-white/10 text-xs font-mono text-slate-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Visual Gallery if available */}
              {activeProject.visualGallery && activeProject.visualGallery.length > 0 && (
                <div className="space-y-4 pt-4 border-t border-white/10">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Visual Strategy & Creative Mockups
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {activeProject.visualGallery.map((vis, vIdx) => (
                      <div key={vIdx} className="rounded-2xl bg-[#151724] border border-white/5 overflow-hidden">
                        <div className="w-full h-44 overflow-hidden">
                          <PortfolioImage
                            src={vis.url}
                            alt={vis.title}
                            accentColor={activeProject.accentColor}
                            category={activeProject.category}
                            className="w-full h-full object-cover"
                            aspectRatioClass="aspect-[16/9]"
                          />
                        </div>
                        <div className="p-3 text-left">
                          <div className="font-display font-semibold text-xs text-white">{vis.title}</div>
                          <div className="text-[11px] text-slate-400 mt-0.5">{vis.caption}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Bottom Modal Navigation Buttons */}
              <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  onClick={handlePrevProject}
                  className="flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-white uppercase tracking-wider"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous Case Study</span>
                </button>
                <button
                  onClick={handleNextProject}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs tracking-wider shadow-lg"
                >
                  <span>Next Case Study</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* BOTTOM NAVIGATION CTA */}
      <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
        <button
          onClick={() => onNavigate('skills')}
          className="text-xs font-mono text-slate-400 hover:text-white uppercase tracking-wider"
        >
          ← Back to Skills
        </button>
        <button
          onClick={() => onNavigate('experience')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs tracking-wider shadow-lg cursor-pointer"
        >
          <span>PROCEED TO EXPERIENCE</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
