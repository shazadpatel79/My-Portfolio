import React, { useState } from 'react';
import {
  Wrench,
  Palette,
  Activity,
  Share2,
  Search,
  Video,
  Sparkles,
  Film,
  Mail,
  Target,
  Cpu,
  Layout,
  TrendingUp,
} from 'lucide-react';
import { TOOLS_DATA } from '../data/portfolioData';
import { ToolItem } from '../types';

export const Tools: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All');

  const categories = ['All', 'Design', 'Analytics', 'Marketing & Ads', 'Video & Motion', 'AI & Tech'];

  const getToolIcon = (iconName: string) => {
    switch (iconName) {
      case 'Palette':
        return <Palette className="w-5 h-5" />;
      case 'Activity':
        return <Activity className="w-5 h-5" />;
      case 'Share2':
        return <Share2 className="w-5 h-5" />;
      case 'Search':
        return <Search className="w-5 h-5" />;
      case 'Video':
        return <Video className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Film':
        return <Film className="w-5 h-5" />;
      case 'Mail':
        return <Mail className="w-5 h-5" />;
      case 'Target':
        return <Target className="w-5 h-5" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5" />;
      case 'Layout':
        return <Layout className="w-5 h-5" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5" />;
      default:
        return <Wrench className="w-5 h-5" />;
    }
  };

  const filteredTools =
    activeTab === 'All'
      ? TOOLS_DATA
      : TOOLS_DATA.filter(t => t.category === activeTab);

  return (
    <section id="tools" className="py-24 bg-[#F9F8F6] relative border-t border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#1A1A1A]/15 text-[#A7823B] text-[11px] font-bold uppercase tracking-[0.2em] mb-3 shadow-2xs">
              <Wrench className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Digital Marketing Stack</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] tracking-tight">
              Tools & Technologies
            </h2>
            <p className="text-[#1A1A1A]/70 text-base sm:text-lg mt-3 font-light">
              Industry-standard platforms utilized for creative design, audience telemetry, campaign deployment, and video storytelling.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 mt-6 md:mt-0 p-1.5 rounded-2xl bg-white border border-[#1A1A1A]/10 shadow-2xs">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === cat
                    ? 'bg-[#1A1A1A] text-[#F9F8F6] shadow-xs'
                    : 'text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-[#F4F2EE]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Tools Grid (PRD Section 23) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredTools.map((tool, idx) => (
            <div
              key={idx}
              className="group p-5 rounded-2xl bg-white border border-[#1A1A1A]/10 hover:border-[#C5A059] transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2.5 rounded-xl bg-[#F4F2EE] text-[#A7823B] border border-[#1A1A1A]/10 group-hover:bg-[#1A1A1A] group-hover:text-[#C5A059] transition-all">
                    {getToolIcon(tool.icon)}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F4F2EE] text-[#1A1A1A]/70 border border-[#1A1A1A]/10">
                    {tool.category}
                  </span>
                </div>

                <h3 className="text-base font-serif font-bold text-[#1A1A1A] group-hover:text-[#A7823B] transition-colors mb-1">
                  {tool.name}
                </h3>
                <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-light">
                  {tool.description}
                </p>
              </div>

              {/* Primary Use Case Footer */}
              <div className="mt-4 pt-3 border-t border-[#1A1A1A]/10">
                <div className="text-[10px] uppercase font-bold text-[#1A1A1A]/60">
                  Primary Application:
                </div>
                <div className="text-xs font-semibold text-[#A7823B] mt-0.5 truncate font-serif">
                  {tool.useCase}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
