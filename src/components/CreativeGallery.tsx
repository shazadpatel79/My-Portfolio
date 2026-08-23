import React, { useState } from 'react';
import {
  Palette,
  X,
  Maximize2,
  Sparkles,
  ExternalLink,
  Tag,
} from 'lucide-react';
import { CREATIVE_GALLERY } from '../data/portfolioData';
import { CreativeItem } from '../types';
import { analytics } from '../services/analytics';
import { PortfolioImage } from './PortfolioImage';

export const CreativeGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<CreativeItem | null>(null);

  const categories = ['All', 'Social Creatives', 'Campaign Posters', 'Motion & Video', 'Brand Identity', 'Decks'];

  const filteredItems =
    selectedCategory === 'All'
      ? CREATIVE_GALLERY
      : CREATIVE_GALLERY.filter(item => item.category === selectedCategory);

  const handleOpenLightbox = (item: CreativeItem) => {
    analytics.trackEvent('custom_event', {
      action: 'view_creative_asset',
      creative_title: item.title,
      creative_category: item.category,
    });
    setLightboxItem(item);
  };

  return (
    <section id="creative" className="py-24 bg-[#F9F8F6] relative border-t border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#1A1A1A]/15 text-[#A7823B] text-[11px] font-bold uppercase tracking-[0.2em] mb-3 shadow-2xs">
              <Palette className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Visual Portfolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] tracking-tight">
              Creative Work & Advertising Creatives
            </h2>
            <p className="text-[#1A1A1A]/70 text-base sm:text-lg mt-3 font-light">
              A curated showcase of social carousels, campaign print ads, video storyboards, and pitch presentations.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 mt-6 lg:mt-0 p-1.5 rounded-2xl bg-white border border-[#1A1A1A]/10 shadow-2xs">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#1A1A1A] text-[#F9F8F6] shadow-xs'
                    : 'text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-[#F4F2EE]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map(item => (
            <div
              key={item.id}
              onClick={() => handleOpenLightbox(item)}
              className="group cursor-pointer rounded-3xl bg-white border border-[#1A1A1A]/10 hover:border-[#C5A059] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between"
            >
              <div>
                {/* Visual Image container */}
                <div className="relative aspect-[4/3] bg-[#F4F2EE] overflow-hidden">
                  <PortfolioImage
                    src={item.imageUrl}
                    alt={item.title}
                    category={item.category}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    aspectRatioClass="aspect-[4/3]"
                  />
                  <div className="absolute inset-0 bg-[#1A1A1A]/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                    <div className="p-3 rounded-full bg-[#1A1A1A] text-[#F9F8F6] shadow-lg">
                      <Maximize2 className="w-5 h-5 text-[#C5A059]" />
                    </div>
                  </div>
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/90 backdrop-blur-xs text-[#1A1A1A] border border-[#1A1A1A]/10 shadow-2xs pointer-events-none">
                    {item.category}
                  </span>
                </div>

                {/* Body Details */}
                <div className="p-5">
                  <div className="text-[11px] font-semibold text-[#A7823B] uppercase tracking-wider mb-1">
                    {item.clientOrBrand}
                  </div>
                  <h3 className="text-sm font-serif font-bold text-[#1A1A1A] group-hover:text-[#A7823B] transition-colors line-clamp-1 mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#1A1A1A]/70 line-clamp-2 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Tags */}
              <div className="px-5 pb-4 flex flex-wrap gap-1">
                {item.tags.map(t => (
                  <span
                    key={t}
                    className="text-[10px] px-2 py-0.5 rounded bg-[#F4F2EE] text-[#1A1A1A]/70 font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={e => {
            if (e.target === e.currentTarget) setLightboxItem(null);
          }}
        >
          <div className="relative max-w-4xl w-full bg-[#F9F8F6] border border-[#1A1A1A]/15 rounded-3xl overflow-hidden shadow-2xl space-y-4 max-h-[90vh] flex flex-col">
            
            <div className="px-6 py-4 bg-white border-b border-[#1A1A1A]/10 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#A7823B]">
                  {lightboxItem.clientOrBrand} • {lightboxItem.category}
                </span>
                <h3 className="text-lg font-serif font-bold text-[#1A1A1A] leading-tight">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                onClick={() => setLightboxItem(null)}
                className="p-1.5 rounded-lg bg-[#F4F2EE] text-[#1A1A1A]/70 hover:text-[#1A1A1A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 space-y-4">
              <div className="rounded-2xl overflow-hidden bg-[#F4F2EE] border border-[#1A1A1A]/10 flex items-center justify-center">
                <PortfolioImage
                  src={lightboxItem.imageUrl}
                  alt={lightboxItem.title}
                  category={lightboxItem.category}
                  className="max-h-[60vh] object-contain w-full"
                  aspectRatioClass="aspect-[16/9]"
                />
              </div>

              <p className="text-sm text-[#1A1A1A]/80 leading-relaxed font-light">
                {lightboxItem.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {lightboxItem.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg bg-white text-xs font-semibold text-[#1A1A1A] border border-[#1A1A1A]/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
