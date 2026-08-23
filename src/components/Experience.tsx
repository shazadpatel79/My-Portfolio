import React from 'react';
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Award,
  Sparkles,
  Layers,
} from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-[#F9F8F6] relative border-t border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#1A1A1A]/15 text-[#A7823B] text-[11px] font-bold uppercase tracking-[0.2em] mb-3 shadow-2xs">
            <Briefcase className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Professional Work Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] tracking-tight">
            Agency Internship & Practical Engagement
          </h2>
          <p className="text-[#1A1A1A]/70 text-base sm:text-lg mt-3 font-light">
            Translating marketing strategy into real-world agency execution, crisis management, and brand reputation monitoring.
          </p>
        </div>

        {/* Vertical Timeline (PRD Section 19) */}
        <div className="relative border-l-2 border-[#1A1A1A]/15 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
          {EXPERIENCE_DATA.map((exp, index) => (
            <div key={exp.id} className="relative group">
              
              {/* Timeline Bullet Node */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-[#1A1A1A] border-4 border-[#C5A059] flex items-center justify-center group-hover:scale-110 transition-all shadow-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-[#F9F8F6]" />
              </div>

              {/* Experience Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#1A1A1A]/10 hover:border-[#C5A059] transition-all shadow-2xs space-y-5">
                
                {/* Role, Company, Period */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-4 border-b border-[#1A1A1A]/10">
                  <div>
                    <div className="inline-flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F4F2EE] text-[#1A1A1A] border border-[#1A1A1A]/10">
                        {exp.type}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1A1A1A] tracking-tight">
                      {exp.role}
                    </h3>
                    <div className="text-base font-serif font-semibold text-[#A7823B] mt-0.5">
                      {exp.company}
                    </div>
                  </div>

                  <div className="flex flex-col md:items-end text-xs sm:text-sm text-[#1A1A1A]/60 space-y-1">
                    <div className="flex items-center gap-1.5 font-medium text-[#1A1A1A]/80">
                      <Calendar className="w-4 h-4 text-[#A7823B]" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#1A1A1A]/60">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-sm sm:text-base text-[#1A1A1A]/80 leading-relaxed font-light">
                  {exp.summary}
                </p>

                {/* Responsibilities */}
                <div className="space-y-2.5">
                  <div className="text-xs uppercase tracking-wider font-bold text-[#1A1A1A]/70">
                    Key Tasks & Responsibilities:
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#1A1A1A]/80">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Achievements */}
                {exp.keyAchievements && (
                  <div className="p-4 rounded-2xl bg-[#F9F8F6] border border-[#1A1A1A]/10 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A7823B]">
                      <Award className="w-4 h-4 text-[#C5A059]" />
                      <span>Key Accomplishment</span>
                    </div>
                    <ul className="space-y-1 text-xs sm:text-sm text-[#1A1A1A]/80 font-light">
                      {exp.keyAchievements.map((ach, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Skills & Tools used tags */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#1A1A1A]/10">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.skillsDeveloped.map(skill => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md bg-[#F4F2EE] text-xs font-medium text-[#1A1A1A]/80"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.toolsUsed.map(tool => (
                      <span
                        key={tool}
                        className="px-2 py-0.5 rounded-md bg-[#1A1A1A] text-[11px] font-mono text-[#F9F8F6]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
