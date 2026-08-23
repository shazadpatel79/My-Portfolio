import React, { useState } from 'react';
import { Sparkles, Image as ImageIcon } from 'lucide-react';

interface PortfolioImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
  fallbackCategory?: string;
  accentColor?: string;
  aspectRatioClass?: string;
}

export const PortfolioImage: React.FC<PortfolioImageProps> = ({
  src,
  alt = 'Portfolio visual asset',
  className = '',
  fallbackTitle,
  fallbackCategory,
  accentColor = '#8B5CF6',
  aspectRatioClass,
  ...props
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // If error occurred or src is missing, render the bespoke in-line SVG canvas
  if (hasError || !src) {
    return (
      <div
        className={`w-full h-full min-h-[140px] flex flex-col items-center justify-center p-6 text-center relative overflow-hidden bg-gradient-to-br from-[#12131C] to-[#1C1E2D] border border-white/10 ${className}`}
        style={{ background: `linear-gradient(135deg, #0F1018 0%, #171926 100%)` }}
      >
        {/* Subtle decorative glow orb */}
        <div
          className="absolute w-40 h-40 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ backgroundColor: accentColor }}
        />
        
        <div className="relative z-10 flex flex-col items-center space-y-2">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center border shadow-lg"
            style={{
              backgroundColor: `${accentColor}20`,
              borderColor: `${accentColor}40`,
              color: accentColor,
            }}
          >
            <Sparkles className="w-6 h-6" />
          </div>

          {fallbackCategory && (
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-semibold">
              {fallbackCategory}
            </span>
          )}

          <div className="font-display font-bold text-sm text-white max-w-[80%] line-clamp-1">
            {fallbackTitle || alt}
          </div>
          
          <span className="text-[10px] font-mono text-slate-500">
            High-Resolution Creative Asset
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden ${aspectRatioClass || ''}`}>
      {/* Loading Skeleton */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-[#161824] animate-pulse flex items-center justify-center z-0">
          <ImageIcon className="w-6 h-6 text-slate-600 opacity-40 animate-pulse" />
        </div>
      )}

      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        crossOrigin="anonymous"
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`${className} ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } transition-opacity duration-300`}
        {...props}
      />
    </div>
  );
};
