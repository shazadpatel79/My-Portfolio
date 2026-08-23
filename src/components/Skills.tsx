import React, { useState } from 'react';
import {
  Megaphone,
  Share2,
  PenTool,
  Search,
  Users,
  Radio,
  Mail,
  Compass,
  Target,
  UserCheck,
  BarChart2,
  ShieldCheck,
  Activity,
  TrendingUp,
  PieChart,
  MousePointerClick,
  Layers,
  Video,
  MonitorPlay,
  Sparkles,
  Award,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SkillCategory } from '../types';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Map icon names to Lucide Icon components
  const getIcon = (iconName: string) => {
    const iconMap: Record<string, React.ReactNode> = {
      Megaphone: <Megaphone className="w-5 h-5" />,
      Share2: <Share2 className="w-5 h-5" />,
      PenTool: <PenTool className="w-5 h-5" />,
      Search: <Search className="w-5 h-5" />,
      Users: <Users className="w-5 h-5" />,
      Radio: <Radio className="w-5 h-5" />,
      Mail: <Mail className="w-5 h-5" />,
      Compass: <Compass className="w-5 h-5" />,
      Target: <Target className="w-5 h-5" />,
      UserCheck: <UserCheck className="w-5 h-5" />,
      BarChart2: <BarChart2 className="w-5 h-5" />,
      ShieldCheck: <ShieldCheck className="w-5 h-5" />,
      Activity: <Activity className="w-5 h-5" />,
      TrendingUp: <TrendingUp className="w-5 h-5" />,
      PieChart: <PieChart className="w-5 h-5" />,
      MousePointerClick: <MousePointerClick className="w-5 h-5" />,
      Layers: <Layers className="w-5 h-5" />,
      Video: <Video className="w-5 h-5" />,
      MonitorPlay: <MonitorPlay className="w-5 h-5" />,
      Sparkles: <Sparkles className="w-5 h-5" />,
    };
    return iconMap[iconName] || <Sparkles className="w-5 h-5" />;
  };

  const categories = ['All', 'Digital Marketing', 'Branding & Marketing', 'Analytics', 'Creative'];

  const filteredCategories =
    selectedCategory === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter(c => c.category === selectedCategory);

  return (
    <section id="skills" className="py-24 bg-[#F9F8F6] relative border-t border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#1A1A1A]/15 text-[#A7823B] text-[11px] font-bold uppercase tracking-[0.2em] mb-3 shadow-2xs">
              <Award className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Skill Architecture</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] tracking-tight">
              Marketing Expertise & Discipline Matrix
            </h2>
            <p className="text-[#1A1A1A]/70 text-base sm:text-lg mt-3 font-light">
              Practical competencies grounded in academic research, agency execution at Synergy PR, and real-world brand case studies.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#1A1A1A] text-[#F9F8F6] shadow-sm'
                    : 'bg-white text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-[#F4F2EE] border border-[#1A1A1A]/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Categorized Skills Grids */}
        <div className="space-y-12">
          {filteredCategories.map(categoryGroup => (
            <div key={categoryGroup.category} className="space-y-4">
              
              {/* Category Header */}
              {selectedCategory === 'All' && (
                <div className="flex items-center gap-3 pb-2 border-b border-[#1A1A1A]/10">
                  <h3 className="text-xl font-serif font-bold text-[#1A1A1A] tracking-tight">
                    {categoryGroup.category}
                  </h3>
                  <span className="text-xs text-[#1A1A1A]/60 font-light">
                    — {categoryGroup.description}
                  </span>
                </div>
              )}

              {/* Skills Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {categoryGroup.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="group relative p-5 rounded-2xl bg-white hover:bg-white border border-[#1A1A1A]/10 hover:border-[#C5A059] transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between shadow-2xs"
                  >
                    <div>
                      {/* Icon & Level Badge */}
                      <div className="flex items-center justify-between mb-3.5">
                        <div className="p-2.5 rounded-xl bg-[#F4F2EE] text-[#A7823B] group-hover:bg-[#1A1A1A] group-hover:text-[#C5A059] transition-all duration-300">
                          {getIcon(skill.iconName)}
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider bg-[#F4F2EE] text-[#1A1A1A]/80 border border-[#1A1A1A]/10">
                          {skill.level}
                        </span>
                      </div>

                      {/* Title */}
                      <h4 className="font-serif font-bold text-[#1A1A1A] text-base mb-1.5 group-hover:text-[#A7823B] transition-colors">
                        {skill.name}
                      </h4>

                      {/* Description */}
                      <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-light">
                        {skill.description}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mt-4 pt-3 border-t border-[#1A1A1A]/10">
                      {skill.tags.map(tag => (
                        <span
                          key={tag}
                          className="text-[10px] px-2 py-0.5 rounded bg-[#F4F2EE] text-[#1A1A1A]/70 font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
