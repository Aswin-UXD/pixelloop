"use client";

import { Share2, Heart, TrendingUp, Eye } from 'lucide-react';
import { useEffect, useRef, ReactNode } from 'react';

interface ParallaxSectionProps {
  children: ReactNode;
  speed?: number;
}

export function ParallaxSection({ children, speed = 0.5 }: ParallaxSectionProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (elementRef.current) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * speed;
        elementRef.current.style.transform = `translateY(${rate}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return (
    <div ref={elementRef} className="parallax-element">
      {children}
    </div>
  );
}

interface DigitalMarketingAnimationsProps {}

export function DigitalMarketingAnimations({}: DigitalMarketingAnimationsProps) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Floating Social Media Icons */}
      <div className="absolute top-20 left-10 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}>
        <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-blue-500/30">
          <Share2 size={20} className="text-blue-400" />
        </div>
      </div>

      <div className="absolute top-40 right-20 animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }}>
        <div className="w-12 h-12 bg-pink-500/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-pink-500/30">
          <Heart size={20} className="text-pink-400" />
        </div>
      </div>

      <div className="absolute bottom-40 left-20 animate-bounce" style={{ animationDelay: '2s', animationDuration: '3.5s' }}>
        <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-green-500/30">
          <TrendingUp size={20} className="text-green-400" />
        </div>
      </div>

      {/* Growth Chart Animation */}
      <div className="absolute bottom-20 right-10">
        <div className="w-32 h-20 bg-white/5 rounded-lg backdrop-blur-sm border border-white/10 p-3">
          <div className="flex items-end justify-between h-full space-x-1">
            {[20, 35, 50, 75, 90, 85].map((height, i) => (
              <div
                key={i}
                className="bg-gradient-to-t from-[var(--color-brand-primary)] to-[var(--color-brand-highlight)] rounded-sm transition-all duration-1000 animate-pulse"
                style={{
                  height: `${height}%`,
                  width: '12px',
                  animationDelay: `${i * 0.2}s`
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Analytics Dashboard Preview */}
      <div className="absolute top-1/2 left-1/4 transform -translate-y-1/2">
        <div className="w-48 h-32 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10 p-4 opacity-70">
          <div className="flex items-center justify-between mb-2">
            <Eye size={16} className="text-[var(--color-brand-primary)]" />
            <span className="text-xs text-gray-400">Live Views</span>
          </div>
          <div className="text-2xl font-bold text-white mb-1">2,850</div>
          <div className="w-full bg-white/10 rounded-full h-1 mb-2">
            <div className="bg-[var(--color-brand-primary)] h-1 rounded-full animate-pulse" style={{ width: '75%' }} />
          </div>
          <div className="text-xs text-green-400">+15% from last week</div>
        </div>
      </div>

      {/* Mobile App Preview */}
      <div className="absolute top-1/3 right-1/4 transform -translate-y-1/2">
        <div className="w-24 h-44 bg-gray-900 rounded-2xl border border-white/20 p-2 relative overflow-hidden">
          <div className="w-full h-6 bg-black rounded-t-lg mb-2 flex items-center justify-center">
            <div className="w-8 h-1 bg-white/30 rounded-full" />
          </div>
          <div className="space-y-2">
            <div className="h-3 bg-[var(--color-brand-primary)]/30 rounded animate-pulse" />
            <div className="h-2 bg-white/20 rounded animate-pulse" style={{ animationDelay: '0.5s' }} />
            <div className="h-3 bg-[var(--color-brand-highlight)]/30 rounded animate-pulse" style={{ animationDelay: '1s' }} />
          </div>
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-white/30 rounded-full" />
        </div>
      </div>

      {/* SEO Keywords Floating */}
      <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-wrap gap-2">
          {['SEO', 'Marketing', 'Branding', 'Web Design'].map((keyword, i) => (
            <span
              key={keyword}
              className="px-3 py-1 bg-[var(--color-brand-primary)]/20 text-[var(--color-brand-primary)] text-xs rounded-full border border-[var(--color-brand-primary)]/30 animate-bounce"
              style={{ animationDelay: `${i * 0.3}s`, animationDuration: '2s' }}
            >
              #{keyword}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}