"use client";

import React, { useEffect, useRef } from "react";

export default function LiquidCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;
    let trailX = 0;
    let trailY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (cursorRef.current) {
        cursorRef.current.style.left = `${mouseX - 8}px`;
        cursorRef.current.style.top = `${mouseY - 8}px`;
      }
    };

    const animateTrail = () => {
      trailX += (mouseX - trailX) * 0.2;
      trailY += (mouseY - trailY) * 0.2;

      if (trailRef.current) {
        trailRef.current.style.left = `${trailX - 12}px`;
        trailRef.current.style.top = `${trailY - 12}px`;
      }

      requestAnimationFrame(animateTrail);
    };

    window.addEventListener("mousemove", handleMouseMove);
    animateTrail();

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed w-4 h-4 pointer-events-none z-[9999] hidden lg:block rounded-full"
        style={{
          background: "radial-gradient(circle, var(--color-brand-primary), transparent)",
          opacity: 0.8,
          filter: "blur(1px)",
        }}
      />
      <div
        ref={trailRef}
        className="fixed w-6 h-6 pointer-events-none z-[9998] hidden lg:block rounded-full"
        style={{
          background: "radial-gradient(circle, var(--color-brand-highlight), transparent)",
          opacity: 0.4,
          filter: "blur(4px)",
        }}
      />
    </>
  );
}
