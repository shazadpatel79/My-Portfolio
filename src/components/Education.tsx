import React from 'react';
import {
  GraduationCap,
  Award,
  BookOpen,
  CheckCircle2,
  Sparkles,
  Calendar,
} from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 bg-[#F9F8F6] relative border-t border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#1A1A1A]/15 text-[#A7823B] text-[11px] font-bold uppercase tracking-[0.2em] mb-3 shadow-2xs">
            <GraduationCap className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] tracking-tight">
            Education & Academic Performance
          </h2>
          <p className="text-[#1A1A1A]/70 text-base sm:text-lg mt-3 font-light">
            Building a rigorous foundation in business management, marketing strategy, consumer psychology, and market research.
          </p>
        </div>

        {/* Main Degree Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Degree & Institutional Details */}
          <div className="lg:col-span-6 p-7 sm:p-8 rounded-3xl bg-white border border-[#1A1A1A]/10 shadow-2xs space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F4F2EE] text-[#1A1A1A] border border-[#1A1A1A]/10">
                  {EDUCATION_DATA.status}
                </span>
                <h3 className="text-2xl font-serif font-bold text-[#1A1A1A] mt-3 leading-tight">
                  {EDUCATION_DATA.degree}
                </h3>
                <div className="text-sm font-semibold text-[#A7823B] mt-1">
                  Specialization: {EDUCATION_DATA.specialization}
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-[#F4F2EE] text-[#A7823B] border border-[#1A1A1A]/10">
                <GraduationCap className="w-7 h-7" />
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#1A1A1A]/10 text-sm text-[#1A1A1A]/80">
              <div className="flex items-center justify-between">
                <span className="text-[#1A1A1A]/60">Academic Standing:</span>
                <span className="font-semibold text-[#1A1A1A]">{EDUCATION_DATA.year}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#1A1A1A]/60">Expected Graduation:</span>
                <span className="font-semibold text-[#1A1A1A]">{EDUCATION_DATA.expectedGraduation}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#1A1A1A]/60">Institution:</span>
                <span className="font-semibold text-[#1A1A1A]">{EDUCATION_DATA.institution}</span>
              </div>
            </div>

            {/* Core Coursework */}
            <div className="pt-4 border-t border-[#1A1A1A]/10">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1A1A1A]/70 mb-3">
                <BookOpen className="w-4 h-4 text-[#A7823B]" />
                <span>Key Coursework & Focus Areas:</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {EDUCATION_DATA.keyCourses.map((course, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-2 rounded-lg bg-[#F9F8F6] text-xs text-[#1A1A1A]/80 border border-[#1A1A1A]/10"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                    <span className="font-medium">{course}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Academic Performance & SGPA Scorecards (PRD Section 20) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-4 rounded-2xl bg-white border border-[#1A1A1A]/10 flex items-center justify-between shadow-2xs">
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-[#C5A059]" />
                <span className="text-sm font-serif font-bold text-[#1A1A1A]">
                  Academic Performance Distinction
                </span>
              </div>
              <span className="text-xs font-mono text-[#A7823B] bg-[#F4F2EE] px-2.5 py-1 rounded border border-[#1A1A1A]/10">
                Official Transcript
              </span>
            </div>

            {EDUCATION_DATA.scores.map((score, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white border border-[#1A1A1A]/10 hover:border-[#C5A059] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group shadow-2xs"
              >
                <div>
                  <div className="text-[11px] font-bold text-[#A7823B] uppercase tracking-wider">
                    {score.sem}
                  </div>
                  <div className="text-sm font-serif text-[#1A1A1A]/80 mt-1">
                    {score.highlight}
                  </div>
                </div>

                <div className="flex items-center gap-3 sm:self-center">
                  <div className="text-right">
                    <div className="text-[10px] text-[#1A1A1A]/60 uppercase font-bold tracking-wider">Grade Point</div>
                    <div className="text-3xl font-serif font-bold text-[#1A1A1A]">
                      {score.sgpa}
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#F4F2EE] border border-[#1A1A1A]/10 flex items-center justify-center text-[#A7823B] group-hover:scale-105 transition-transform">
                    <Award className="w-5 h-5" />
                  </div>
                </div>
              </div>
            ))}

            {/* Practical Project Integration Note */}
            <div className="p-5 rounded-2xl bg-white border border-[#1A1A1A]/10 text-xs sm:text-sm text-[#1A1A1A]/70 flex items-start gap-3 shadow-2xs font-light">
              <Sparkles className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
              <span>
                Maintained consistent high distinction while simultaneously executing practical research case studies on Indian consumer brands and managing live agency digital PR duties.
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
