'use client'

import React, { useEffect, useRef } from 'react';

// Morphing Liquid Blob Component
export function LiquidBlob({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  return (
    <div className={\bsolute pointer-events-none \\}>
      <svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" className="filter blur-3xl opacity-60 animate-liquid-morph" style={{ animationDelay: \\s\ }}>        <defs>
          <filter id="blur">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" />
          </filter>
        </defs>
      </svg>
    </div>
  );
}

// Liquid Cursor Component
export function LiquidCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursorRef.current) {
        cursorRef.current.style.left = \\px\;
        cursorRef.current.style.top = \\px\;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return <div ref={cursorRef} className="fixed w-4 h-4 pointer-events-none z-[9999]" />;
}

// Scroll-triggered animation wrapper
export function ScrollAnimatedElement({
  children,
  className = '',
  animation = 'fade-up',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  animation?: string;
  delay?: number;
}) {
  return (
    <div
      data-scroll-animate="true" className={\opacity-0 \\}
      style={{
        animation: \scroll-\ 0.8s ease-out forwards\;
        animationDelay: \\ms\;
      }}
    >
      {children}
    </div>
  );
}