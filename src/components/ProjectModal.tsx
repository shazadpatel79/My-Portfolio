import React, { useEffect } from 'react';
import {
  X,
  Target,
  AlertCircle,
  Users,
  UserCheck,
  Compass,
  Layers,
  Wrench,
  Trophy,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { Project } from '../types';
import { analytics } from '../services/analytics';
import { PortfolioImage } from './PortfolioImage';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  allProjects: Project[];
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onSelectProject,
  allProjects,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIndex = allProjects.findIndex(p => p.id === project.id);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  const handlePrev = () => {
    if (prevProject) {
      analytics.trackProjectView(prevProject.title, prevProject.category);
      onSelectProject(prevProject);
    }
  };

  const handleNext = () => {
    if (nextProject) {
      analytics.trackProjectView(nextProject.title, nextProject.category);
      onSelectProject(nextProject);
    }
  };

  return (
    <div
      id="project-detail-modal"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#1A1A1A]/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl bg-[#F9F8F6] text-[#1A1A1A] border border-[#1A1A1A]/20 rounded-3xl shadow-2xl my-8 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Sticky Modal Top Bar */}
        <div className="sticky top-0 z-20 px-6 py-4 bg-[#F9F8F6]/95 backdrop-blur-md border-b border-[#1A1A1A]/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#1A1A1A] text-[#F9F8F6]">
              {project.category}
            </span>
            <span className="text-[#1A1A1A]/60 text-xs font-serif italic hidden sm:inline">
              Case Study Monograph
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Prev / Next navigation */}
            <button
              onClick={handlePrev}
              disabled={!prevProject}
              className="p-1.5 rounded-lg bg-white border border-[#1A1A1A]/15 text-[#1A1A1A] hover:bg-[#F4F2EE] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              title="Previous project"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              disabled={!nextProject}
              className="p-1.5 rounded-lg bg-white border border-[#1A1A1A]/15 text-[#1A1A1A] hover:bg-[#F4F2EE] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              title="Next project"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            
            {/* Close Button */}
            <button
              id="close-project-modal-btn"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white border border-[#1A1A1A]/15 hover:bg-[#1A1A1A] hover:text-[#F9F8F6] text-[#1A1A1A] transition-colors ml-2 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
          
          {/* Header Banner */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-[#A7823B] uppercase tracking-[0.2em]">
              {project.brand}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#1A1A1A] tracking-tight">
              {project.title}
            </h2>
            <p className="text-base sm:text-lg text-[#1A1A1A]/80 font-serif italic">
              "{project.tagline}"
            </p>
          </div>

          {/* Featured Hero Thumbnail */}
          <div className="relative rounded-2xl overflow-hidden aspect-[16/9] border border-[#1A1A1A]/10 bg-[#EFECE6]">
            <PortfolioImage
              src={project.thumbnail}
              alt={project.title}
              accentColor={project.accentColor}
              category={project.category}
              className="w-full h-full object-cover"
              aspectRatioClass="aspect-[16/9]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-transparent to-transparent flex items-end p-6 pointer-events-none">
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-[#1A1A1A]/90 backdrop-blur-md text-[#F9F8F6] text-xs font-medium border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Key Metrics Strip if available */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-white border border-[#1A1A1A]/10 shadow-2xs">
              {project.metrics.map((metric, idx) => (
                <div key={idx} className="p-3 text-center">
                  <div className="text-xl sm:text-2xl font-serif font-bold text-[#1A1A1A]">
                    {metric.value}
                  </div>
                  <div className="text-xs text-[#1A1A1A]/60 mt-0.5">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 10 PRD Case Study Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            
            {/* 1. Project Overview */}
            <div className="p-5 rounded-2xl bg-white border border-[#1A1A1A]/10 space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 text-sm font-serif font-bold text-[#1A1A1A]">
                <Sparkles className="w-4 h-4 text-[#C5A059]" />
                <span>1. Project Overview</span>
              </div>
              <p className="text-xs sm:text-sm text-[#1A1A1A]/80 leading-relaxed font-light">
                {project.overview}
              </p>
            </div>

            {/* 2. Objective */}
            <div className="p-5 rounded-2xl bg-white border border-[#1A1A1A]/10 space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 text-sm font-serif font-bold text-[#1A1A1A]">
                <Target className="w-4 h-4 text-[#C5A059]" />
                <span>2. Campaign Objective</span>
              </div>
              <p className="text-xs sm:text-sm text-[#1A1A1A]/80 leading-relaxed font-light">
                {project.objective}
              </p>
            </div>

            {/* 3. Problem Statement */}
            <div className="p-5 rounded-2xl bg-white border border-[#1A1A1A]/10 space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 text-sm font-serif font-bold text-[#1A1A1A]">
                <AlertCircle className="w-4 h-4 text-[#C5A059]" />
                <span>3. Problem Statement</span>
              </div>
              <p className="text-xs sm:text-sm text-[#1A1A1A]/80 leading-relaxed font-light">
                {project.problemStatement}
              </p>
            </div>

            {/* 4. Target Audience */}
            <div className="p-5 rounded-2xl bg-white border border-[#1A1A1A]/10 space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 text-sm font-serif font-bold text-[#1A1A1A]">
                <Users className="w-4 h-4 text-[#C5A059]" />
                <span>4. Target Audience</span>
              </div>
              <p className="text-xs sm:text-sm text-[#1A1A1A]/80 leading-relaxed font-light">
                {project.targetAudience}
              </p>
            </div>

          </div>

          {/* 5. My Role (Shazad Patel) */}
          <div className="p-6 rounded-2xl bg-white border border-[#1A1A1A]/15 space-y-3 shadow-2xs">
            <div className="flex items-center gap-2 text-base font-serif font-bold text-[#1A1A1A]">
              <UserCheck className="w-5 h-5 text-[#C5A059]" />
              <span>5. My Role & Personal Contribution</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[#1A1A1A]/80">
              {project.myRole.map((roleItem, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>{roleItem}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 6. Strategy & 7. Execution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-white border border-[#1A1A1A]/10 space-y-3 shadow-2xs">
              <div className="flex items-center gap-2 text-sm font-serif font-bold text-[#1A1A1A]">
                <Compass className="w-4 h-4 text-[#C5A059]" />
                <span>6. Strategic Framework</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[#1A1A1A]/80">
                {project.strategy.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-1.5 shrink-0" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#1A1A1A]/10 space-y-3 shadow-2xs">
              <div className="flex items-center gap-2 text-sm font-serif font-bold text-[#1A1A1A]">
                <Layers className="w-4 h-4 text-[#C5A059]" />
                <span>7. Creative Execution</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[#1A1A1A]/80">
                {project.execution.map((e, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-1.5 shrink-0" />
                    <span>{e}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 8. Tools Used */}
          <div className="p-5 rounded-2xl bg-white border border-[#1A1A1A]/10 space-y-3 shadow-2xs">
            <div className="flex items-center gap-2 text-sm font-serif font-bold text-[#1A1A1A]">
              <Wrench className="w-4 h-4 text-[#C5A059]" />
              <span>8. Tools & Software Used</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.toolsUsed.map((tool, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-lg bg-[#F4F2EE] text-[#1A1A1A] text-xs font-semibold border border-[#1A1A1A]/10"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* 9. Outcome & Key Learnings */}
          <div className="p-6 rounded-2xl bg-white border border-[#1A1A1A]/15 space-y-3 shadow-2xs">
            <div className="flex items-center gap-2 text-base font-serif font-bold text-[#1A1A1A]">
              <Trophy className="w-5 h-5 text-[#C5A059]" />
              <span>9. Outcomes & Strategic Learnings</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[#1A1A1A]/80">
              {project.outcome.map((outItem, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>{outItem}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 10. Visual Gallery */}
          {project.visualGallery && project.visualGallery.length > 0 && (
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-2 text-base font-serif font-bold text-[#1A1A1A]">
                <ImageIcon className="w-5 h-5 text-[#C5A059]" />
                <span>10. Visual Gallery & Campaign Creatives</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.visualGallery.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl overflow-hidden border border-[#1A1A1A]/10 bg-white group shadow-2xs"
                  >
                    {item.url && (
                      <div className="aspect-[4/3] overflow-hidden bg-[#EFECE6]">
                        <PortfolioImage
                          src={item.url}
                          alt={item.title}
                          accentColor={project.accentColor}
                          category={project.category}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          aspectRatioClass="aspect-[4/3]"
                        />
                      </div>
                    )}
                    <div className="p-3.5 bg-white border-t border-[#1A1A1A]/10">
                      <div className="text-sm font-serif font-bold text-[#1A1A1A]">
                        {item.title}
                      </div>
                      <div className="text-xs text-[#1A1A1A]/60 mt-0.5 font-light">
                        {item.caption}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer CTA */}
        <div className="p-4 sm:p-6 bg-[#F9F8F6] border-t border-[#1A1A1A]/10 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-[#1A1A1A]/60 font-mono">
            Tracked in GA4 as: <code className="text-[#A7823B] font-bold">project_view</code>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#1A1A1A] hover:bg-[#2A2A2A] text-[#F9F8F6] text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all cursor-pointer"
          >
            Close Monograph
          </button>
        </div>

      </div>
    </div>
  );
};
