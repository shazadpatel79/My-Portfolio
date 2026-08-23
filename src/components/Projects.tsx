import React, { useState } from 'react';
import {
  FolderKanban,
  ArrowUpRight,
  Sparkles,
  Layers,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { Project } from '../types';
import { analytics } from '../services/analytics';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = [
    'ALL',
    'BRANDING',
    'SOCIAL MEDIA',
    'DIGITAL MARKETING',
    'CREATIVE',
    'WEB PROJECTS',
  ];

  const filteredProjects =
    selectedCategory === 'ALL'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter(
          p => p.category.toUpperCase() === selectedCategory
        );

  const handleOpenProject = (project: Project) => {
    // Trigger GA4 project_view conversion event (PRD Section 37 & 38)
    analytics.trackProjectView(project.title, project.category);
    setActiveProject(project);
  };

  return (
    <section id="projects" className="py-24 bg-[#F9F8F6] relative border-t border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#1A1A1A]/15 text-[#A7823B] text-[11px] font-bold uppercase tracking-[0.2em] mb-3 shadow-2xs">
              <FolderKanban className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Curated Case Studies</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] tracking-tight">
              Featured Marketing & Brand Campaigns
            </h2>
            <p className="text-[#1A1A1A]/70 text-base sm:text-lg mt-3 font-light">
              Strategic, research-backed campaigns combining consumer psychology, creative art direction, and data-driven performance.
            </p>
          </div>

          {/* Project Filters (PRD Section 17) */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-6 lg:mt-0 p-1.5 rounded-2xl bg-white border border-[#1A1A1A]/10 shadow-2xs">
            {categories.map(cat => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    analytics.trackEvent('custom_event', {
                      action: 'filter_projects',
                      filter_category: cat,
                    });
                  }}
                  className={`px-3 sm:px-4 py-1.5 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#1A1A1A] text-[#F9F8F6] shadow-sm'
                      : 'text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-[#F4F2EE]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map(project => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              onClick={() => handleOpenProject(project)}
              className="group cursor-pointer rounded-3xl bg-white border border-[#1A1A1A]/10 hover:border-[#C5A059] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl flex flex-col justify-between shadow-2xs"
            >
              <div>
                {/* Thumbnail Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#EFECE6]">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Category Pill Over Image */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#1A1A1A]/90 backdrop-blur-md text-[#F9F8F6] border border-white/10">
                      {project.category}
                    </span>
                  </div>

                  {/* Brand Pill Over Image */}
                  <div className="absolute top-4 right-4">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-white/95 backdrop-blur-md text-[#1A1A1A] border border-[#1A1A1A]/10">
                      {project.brand}
                    </span>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6">
                  <div className="text-[11px] font-bold text-[#A7823B] uppercase tracking-wider mb-1">
                    {project.brand}
                  </div>
                  <h3 className="text-xl font-serif font-bold text-[#1A1A1A] group-hover:text-[#A7823B] transition-colors line-clamp-1 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#1A1A1A]/70 line-clamp-2 leading-relaxed mb-4 font-light">
                    {project.tagline}
                  </p>

                  {/* Tools / Tags preview */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.toolsUsed.slice(0, 3).map((tool, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-[#F4F2EE] text-[10px] text-[#1A1A1A]/80 font-medium"
                      >
                        {tool}
                      </span>
                    ))}
                    {project.toolsUsed.length > 3 && (
                      <span className="px-1.5 py-0.5 rounded-md bg-[#F4F2EE] text-[10px] text-[#1A1A1A]/60">
                        +{project.toolsUsed.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer Button */}
              <div className="px-6 py-4 border-t border-[#1A1A1A]/10 bg-[#FAFAF8] flex items-center justify-between group-hover:bg-[#F4F2EE] transition-colors">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] group-hover:text-[#A7823B] transition-colors">
                  View Full Case Study
                </span>
                <div className="w-8 h-8 rounded-full bg-white border border-[#1A1A1A]/15 group-hover:bg-[#1A1A1A] group-hover:border-[#1A1A1A] flex items-center justify-center text-[#1A1A1A] group-hover:text-[#C5A059] transition-all">
                  <ArrowUpRight className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Case Study Note */}
        <div className="mt-12 p-5 rounded-2xl bg-white border border-[#1A1A1A]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-2xs">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-[#C5A059] shrink-0" />
            <span className="text-sm text-[#1A1A1A]/80 font-serif">
              Want to see detailed campaign presentation decks or survey datasets?
            </span>
          </div>
          <a
            href="#contact"
            className="px-4 py-2 rounded-xl bg-[#1A1A1A] hover:bg-[#2A2A2A] text-xs font-semibold text-[#F9F8F6] uppercase tracking-wider transition-colors"
          >
            Request Full Decks
          </a>
        </div>

      </div>

      {/* Project Case Study Deep-Dive Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onSelectProject={setActiveProject}
        allProjects={PROJECTS_DATA}
      />
    </section>
  );
};
