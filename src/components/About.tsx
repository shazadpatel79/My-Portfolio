import React from 'react';
import {
  GraduationCap,
  Megaphone,
  Sparkles,
  Briefcase,
  Target,
  Compass,
  LineChart,
  Lightbulb,
  CheckCircle2,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  const highlightCards = [
    {
      title: 'BBA Student (3rd Year)',
      description: 'Department of Management Studies, Class of 2026. Strong foundation in marketing management, consumer psychology, and market research.',
      icon: GraduationCap,
      accent: 'from-blue-600/20 to-blue-500/5 text-blue-400 border-blue-500/30',
    },
    {
      title: 'Digital Marketing & PR',
      description: 'Experienced in full-funnel digital strategy, social listening, media relations, moment marketing, and Google Analytics 4 performance tracking.',
      icon: Megaphone,
      accent: 'from-purple-600/20 to-purple-500/5 text-purple-400 border-purple-500/30',
    },
    {
      title: 'Creative Projects & Direction',
      description: 'Crafted 9+ in-depth campaign case studies for brands like Kayani Bakery, Amul, LEGO India, Nykaa, Zepto, and Starbucks.',
      icon: Sparkles,
      accent: 'from-amber-600/20 to-amber-500/5 text-amber-400 border-amber-500/30',
    },
    {
      title: 'Marketing Experience (Synergy PR)',
      description: 'Hands-on agency internship experience in digital PR, crisis monitoring, competitor share-of-voice benchmarking, and media lists.',
      icon: Briefcase,
      accent: 'from-emerald-600/20 to-emerald-500/5 text-emerald-400 border-emerald-500/30',
    },
  ];

  const pillars = [
    {
      title: 'Consumer-Centric Insights',
      desc: 'Grounding every strategy in primary research, demographic sentiment, and authentic pain points.',
    },
    {
      title: 'Agile Moment Marketing',
      desc: 'Capitalizing on trending cultural moments within hours through witty, brand-safe creative execution.',
    },
    {
      title: 'Measurable Attribution',
      desc: 'Backing creative campaigns with Google Analytics 4 telemetry, event tracking, and conversion funnels.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#F9F8F6] relative border-t border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#1A1A1A]/15 text-[#A7823B] text-[11px] font-bold uppercase tracking-[0.2em] mb-3 shadow-2xs">
            <Compass className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Monograph & Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] tracking-tight leading-tight mb-4">
            Shaping brands through consumer empathy, creative storytelling & data intelligence.
          </h2>
          <p className="text-[#1A1A1A]/70 text-base sm:text-lg leading-relaxed font-light">
            I am a final-year BBA student building modern marketing frameworks that turn curiosity into loyalty and campaigns into measurable business outcomes.
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Visual Story & Philosophy */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-3xl bg-white border border-[#1A1A1A]/10 shadow-sm relative overflow-hidden">
              <div className="w-12 h-12 rounded-2xl bg-[#1A1A1A] flex items-center justify-center text-[#C5A059] mb-6">
                <Lightbulb className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-serif font-bold text-[#1A1A1A] mb-3">
                My Marketing Philosophy
              </h3>
              <blockquote className="text-[#1A1A1A]/80 text-sm font-serif italic leading-relaxed mb-6 border-l-2 border-[#C5A059] pl-3">
                "Marketing isn't just about making noise—it's about orchestrating relevant conversations where the brand becomes a natural, memorable part of the consumer's lifestyle."
              </blockquote>

              {/* 3 Pillars */}
              <div className="space-y-4 pt-4 border-t border-[#1A1A1A]/10">
                {pillars.map((pillar, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0" />
                    <div>
                      <h4 className="text-sm font-semibold text-[#1A1A1A]">
                        {pillar.title}
                      </h4>
                      <p className="text-xs text-[#1A1A1A]/70 mt-0.5 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Contact info snippet */}
            <div className="p-5 rounded-2xl bg-white border border-[#1A1A1A]/10 flex items-center justify-between shadow-2xs">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#1A1A1A]/60 font-semibold">Direct Inquiries</div>
                <div className="text-sm font-medium text-[#1A1A1A] mt-0.5">{PERSONAL_INFO.email}</div>
              </div>
              <a
                href="#contact"
                className="px-3.5 py-1.5 rounded-lg bg-[#1A1A1A] hover:bg-[#2A2A2A] text-xs font-semibold text-[#F9F8F6] uppercase tracking-wider transition-colors"
              >
                Send Note
              </a>
            </div>
          </div>

          {/* Right Column: About Narrative & 4 Highlight Cards */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Narrative text */}
            <div className="text-[#1A1A1A]/80 space-y-4 text-base leading-relaxed">
              <p>
                As a 3rd-year Bachelor of Business Administration (BBA) student preparing to graduate in 2026, I have dedicated my academic and practical journey to mastering the intersection of <strong className="text-[#1A1A1A] font-semibold">Brand Strategy, Digital Public Relations, and Social Media Marketing</strong>.
              </p>
              <p>
                My professional experience as a <strong className="text-[#1A1A1A] font-semibold">Digital PR & Social Listening Intern at Synergy PR</strong> gave me hands-on exposure to fast-paced agency workflows—monitoring brand sentiment spikes, analyzing competitor share of voice, and drafting digital press communications for major lifestyle brands.
              </p>
              <p>
                Whether revitalizing the legacy of Pune's iconic <em className="font-serif text-[#1A1A1A]">Kayani Bakery</em>, formulating a viral moment-marketing playbook inspired by <em className="font-serif text-[#1A1A1A]">Amul</em>, or conceptualizing a Gen-Z mindfulness campaign for <em className="font-serif text-[#1A1A1A]">LEGO India</em>, I approach every project with end-to-end discipline: from primary consumer surveys to high-impact creatives and rigorous Google Analytics 4 performance tracking.
              </p>
            </div>

            {/* 4 Highlight Cards Grid (PRD Section 11) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {highlightCards.map((card, idx) => {
                const IconComponent = card.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white border border-[#1A1A1A]/10 transition-all hover:border-[#C5A059] hover:-translate-y-0.5 shadow-2xs"
                  >
                    <div className="flex items-center gap-3 mb-2.5">
                      <div className="p-2 rounded-xl bg-[#F4F2EE] text-[#1A1A1A] border border-[#1A1A1A]/10">
                        <IconComponent className="w-5 h-5 text-[#A7823B]" />
                      </div>
                      <h4 className="font-serif font-bold text-[#1A1A1A] text-base">
                        {card.title}
                      </h4>
                    </div>
                    <p className="text-xs sm:text-sm text-[#1A1A1A]/70 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
