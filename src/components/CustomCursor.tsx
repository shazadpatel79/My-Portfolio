import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isPointer, setIsPointer] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect touch device to disable custom cursor on mobile / tablet
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      // Check hovered element
      const target = e.target as HTMLElement | null;
      if (target) {
        const clickable = target.closest('button, a, input, textarea, select, [role="button"], .interactive-card');
        const customData = target.closest('[data-cursor]');
        
        setIsPointer(!!clickable);
        if (customData) {
          const text = customData.getAttribute('data-cursor') || '';
          setCursorText(text);
          setIsHovered(true);
        } else if (clickable) {
          setIsHovered(true);
          setCursorText('');
        } else {
          setIsHovered(false);
          setCursorText('');
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (isTouchDevice) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Primary Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(139,92,246,0.9)]"
        animate={{
          x: mousePosition.x - 5,
          y: mousePosition.y - 5,
          opacity: mousePosition.x > 0 ? 1 : 0,
        }}
        transition={{
          type: 'spring',
          damping: 28,
          stiffness: 400,
          mass: 0.1,
        }}
      />

      {/* Trailing Outer Ring */}
      <motion.div
        className={`fixed top-0 left-0 rounded-full border border-violet-400/50 flex items-center justify-center backdrop-blur-[1px] transition-colors duration-200 ${
          isHovered
            ? 'bg-violet-600/20 border-violet-400 scale-125'
            : 'bg-violet-500/5 border-violet-400/30'
        }`}
        animate={{
          x: mousePosition.x - (cursorText ? 36 : isHovered ? 24 : 16),
          y: mousePosition.y - (cursorText ? 36 : isHovered ? 24 : 16),
          width: cursorText ? 72 : isHovered ? 48 : 32,
          height: cursorText ? 72 : isHovered ? 48 : 32,
          opacity: mousePosition.x > 0 ? 1 : 0,
        }}
        transition={{
          type: 'spring',
          damping: 24,
          stiffness: 220,
          mass: 0.3,
        }}
      >
        {cursorText && (
          <span className="text-[9px] font-bold tracking-widest uppercase text-white font-mono">
            {cursorText}
          </span>
        )}
      </motion.div>
    </div>
  );
};
