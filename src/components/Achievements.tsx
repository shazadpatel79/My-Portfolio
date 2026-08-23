import React from 'react';
import {
  Trophy,
  Award,
  Medal,
  Sparkles,
  Star,
  CheckCircle2,
} from 'lucide-react';
import { ACHIEVEMENTS_DATA } from '../data/portfolioData';

export const Achievements: React.FC = () => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Competition':
        return <Trophy className="w-5 h-5 text-amber-400" />;
      case 'Internship':
        return <Award className="w-5 h-5 text-blue-400" />;
      case 'Academic':
        return <Medal className="w-5 h-5 text-emerald-400" />;
      default:
        return <Star className="w-5 h-5 text-purple-400" />;
    }
  };

  return (
    <section id="achievements" className="py-24 bg-[#F9F8F6] relative border-t border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#1A1A1A]/15 text-[#A7823B] text-[11px] font-bold uppercase tracking-[0.2em] mb-3 shadow-2xs">
            <Trophy className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Honors & Recognitions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] tracking-tight">
            Key Achievements & Awards
          </h2>
          <p className="text-[#1A1A1A]/70 text-base sm:text-lg mt-3 font-light">
            Recognitions for brand strategy competitions, internship contributions at Synergy PR, and academic distinction.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ACHIEVEMENTS_DATA.map(item => (
            <div
              key={item.id}
              className="p-7 rounded-3xl bg-white border border-[#1A1A1A]/10 hover:border-[#C5A059] transition-all hover:shadow-md space-y-4 group"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-[#F4F2EE] border border-[#1A1A1A]/10 group-hover:scale-105 transition-transform">
                    {getCategoryIcon(item.category)}
                  </div>
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F4F2EE] text-[#1A1A1A] border border-[#1A1A1A]/10">
                      {item.category}
                    </span>
                    <div className="text-xs text-[#1A1A1A]/60 mt-1">
                      {item.organization}
                    </div>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-xl bg-[#F4F2EE] text-xs font-mono text-[#A7823B] font-bold border border-[#1A1A1A]/10">
                  {item.year}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-serif font-bold text-[#1A1A1A] group-hover:text-[#A7823B] transition-colors leading-snug">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-[#1A1A1A]/80 leading-relaxed font-light">
                {item.description}
              </p>

              {/* Impact Callout */}
              <div className="p-3.5 rounded-xl bg-[#F9F8F6] border border-[#1A1A1A]/10 flex items-center gap-2.5 text-xs text-[#1A1A1A] font-medium">
                <Sparkles className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>{item.impact}</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
