'use client';

import { useEffect, useRef } from 'react';

type Mote = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  depth: number; // 0.3 (far) -> 1.0 (near) for parallax & glow
  warm: boolean;
};

/**
 * Feather-light live underwater light canvas.
 *
 * Renders two whisper-subtle ambient layers behind the entire page:
 *  1. Three soft volumetric caustic light ribbons whose hue cools gradually
 *     from sunlit coastal teal near the surface to deep abyssal cyan below.
 *  2. Sparse, slow-drifting bioluminescent marine snow motes that gently
 *     parallax with scroll and respond softly to pointer proximity.
 *
 * Automatically disables motion under prefers-reduced-motion, pauses when
 * the tab is hidden, and caps DPR at 1.5 for effortless 60fps performance.
 */
export function AmbientOceanCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let motes: Mote[] = [];
    let pointerX = -9999;
    let pointerY = -9999;
    let lastScrollY = window.scrollY;

    const seedMotes = (w: number, h: number) => {
      const count = Math.min(40, Math.max(18, Math.floor((w * h) / 42000)));
      motes = Array.from({ length: count }, (_, i) => {
        const depth = 0.35 + ((i * 19) % 100) / 150;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.9 + depth * 1.9,
          vx: (Math.random() - 0.5) * 0.14 * depth,
          vy: -(0.06 + Math.random() * 0.14) * depth,
          alpha: 0.08 + depth * 0.24,
          phase: Math.random() * Math.PI * 2,
          depth,
          warm: i % 9 === 0,
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedMotes(width, height);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
    };

    const onPointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    const draw = (now: number) => {
      if (document.hidden) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      const t = now * 0.00035;
      const scrollY = window.scrollY;
      const scrollDelta = scrollY - lastScrollY;
      lastScrollY = scrollY;

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - height);
      const diveRatio = Math.min(1, Math.max(0, scrollY / maxScroll));

      ctx.clearRect(0, 0, width, height);

      // 1. Soft volumetric underwater caustic light ribbons
      const ribbonIntensity = 0.085 - diveRatio * 0.035;
      for (let i = 0; i < 3; i++) {
        const cx =
          width * (0.2 + i * 0.34) + Math.sin(t * (0.9 + i * 0.3) + i * 2.1) * width * 0.08;
        const cy =
          height * (0.12 + i * 0.28) + Math.cos(t * (0.7 + i * 0.25) + i) * height * 0.06;
        const radius = Math.max(width, height) * (0.34 + i * 0.06);

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        const r = Math.round(32 - diveRatio * 14);
        const g = Math.round(178 - diveRatio * 52);
        const b = Math.round(196 - diveRatio * 24);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${ribbonIntensity.toFixed(4)})`);
        grad.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, ${(ribbonIntensity * 0.32).toFixed(4)})`);
        grad.addColorStop(1, 'rgba(4, 11, 20, 0)');

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Sparse bioluminescent marine snow motes
      for (const m of motes) {
        m.x += m.vx + Math.sin(t * 2 + m.phase) * 0.08;
        m.y += m.vy - scrollDelta * 0.14 * m.depth;

        // Soft organic drift away from cursor
        const dx = m.x - pointerX;
        const dy = m.y - pointerY;
        const distSq = dx * dx + dy * dy;
        if (distSq < 18000 && distSq > 1) {
          const dist = Math.sqrt(distSq);
          const push = ((134 - dist) / 134) * 0.32 * m.depth;
          m.x += (dx / dist) * push;
          m.y += (dy / dist) * push;
        }

        if (m.y < -12) m.y = height + 12;
        if (m.y > height + 12) m.y = -12;
        if (m.x < -12) m.x = width + 12;
        if (m.x > width + 12) m.x = -12;

        const twinkle = 0.62 + 0.38 * Math.sin(t * 4.2 + m.phase);
        const a = m.alpha * twinkle;

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = m.warm
          ? `rgba(245, 196, 158, ${(a * 0.8).toFixed(3)})`
          : `rgba(148, 238, 236, ${a.toFixed(3)})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
}
