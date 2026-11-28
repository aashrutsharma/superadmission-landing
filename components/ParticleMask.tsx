"use client";

import React, { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

interface ParticleMaskProps {
  text?: string;
  children?: React.ReactNode;
  /** If > 0, hovering/tapping reveals immediately and particles return after this delay (ms) */
  autoReturnMs?: number;
  onRevealChange?: (revealed: boolean) => void;
  className?: string;
}

export default function ParticleMask({
  text,
  children,
  autoReturnMs = 0,
  onRevealChange,
  className = "",
}: ParticleMaskProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [revealed, setRevealed] = useState(false);

  const revealNow = () => {
    setRevealed(true);
    onRevealChange?.(true);

    if (autoReturnMs > 0) {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setRevealed(false);
        onRevealChange?.(false);
        timerRef.current = null;
      }, autoReturnMs);
    }
  };

  const handleMouseLeave = () => {
    if (autoReturnMs <= 0) {
      setRevealed(false);
      onRevealChange?.(false);
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const init = () => {
      const w = container.offsetWidth;
      const h = container.offsetHeight;
      if (!w || !h) return;

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(95, Math.floor((w * h) / 9));
      const padX = 2;
      const padY = 1.5;
      const spanW = Math.max(1, w - padX * 2);
      const spanH = Math.max(1, h - padY * 2);

      const particles: Particle[] = Array.from({ length: count }, () => ({
        x: padX + Math.random() * spanW,
        y: padY + Math.random() * spanH,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.22,
        r: 0.6 + Math.random() * 0.85,
        alpha: 0.55 + Math.random() * 0.45,
      }));

      const tick = () => {
        ctx.clearRect(0, 0, w, h);
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < padX) p.x = w - padX;
          if (p.x > w - padX) p.x = padX;
          if (p.y < padY) p.y = h - padY;
          if (p.y > h - padY) p.y = padY;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(95, 95, 105, ${p.alpha})`;
          ctx.fill();
        }
        rafId = requestAnimationFrame(tick);
      };

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(tick);
    };

    init();
    const ro = new ResizeObserver(init);
    ro.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [text]);

  return (
    <span
      ref={containerRef}
      onMouseEnter={revealNow}
      onClick={revealNow}
      onMouseLeave={handleMouseLeave}
      className={`relative inline-flex items-center cursor-pointer align-baseline ${className}`}
    >
      <span
        className={`inline-flex items-center transition-opacity duration-300 ${
          revealed ? "opacity-100" : "opacity-0 select-none pointer-events-none"
        }`}
      >
        {children ?? text}
      </span>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[1px] w-[calc(100%-2px)] h-[calc(100%-2px)] transition-opacity duration-300 ${
          revealed ? "opacity-0" : "opacity-100"
        }`}
      />
    </span>
  );
}
