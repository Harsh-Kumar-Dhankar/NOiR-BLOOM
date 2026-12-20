import React, { useEffect, useRef, useState } from 'react';

/**
 * Refined Cursify-inspired pointer polish:
 * - Preserves the crisp native OS cursor everywhere (zero lag, zero hidden pointer).
 * - Renders a soft ambient radial spotlight behind content and a non-blocking
 *   offset micro-tag pill ONLY when hovering [data-cursor] showcase surfaces.
 * - Auto-disabled on touch/coarse pointers and prefers-reduced-motion.
 */
const CURSOR_GLYPHS: Record<string, string> = {
  VIEW: '↗',
  LOOK: '↗',
  DRAG: '↔',
  ZOOM: '⊕',
};

export function SmoothCursorFollower() {
  const glowRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [pointerActive, setPointerActive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isCoarse || isReduced) return;

    setEnabled(true);

    let mouseX = -400;
    let mouseY = -400;
    let glowX = -400;
    let glowY = -400;
    let pillX = -400;
    let pillY = -400;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setPointerActive(true);
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]');
      const overInteractive = (e.target as HTMLElement | null)?.closest('input, select, textarea, .quick-add-bar, .card-wishlist-btn, .hotspot-pin');
      setLabel(overInteractive ? '' : target?.dataset.cursor || '');
    };

    const onLeave = () => {
      setPointerActive(false);
      setLabel('');
    };

    const tick = () => {
      glowX += (mouseX - glowX) * 0.1;
      glowY += (mouseY - glowY) * 0.1;
      pillX += (mouseX + 18 - pillX) * 0.34;
      pillY += (mouseY + 18 - pillY) * 0.34;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowX.toFixed(1)}px, ${glowY.toFixed(1)}px, 0)`;
      }
      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${pillX.toFixed(1)}px, ${pillY.toFixed(1)}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={glowRef}
        className={`cursify-spotlight ${pointerActive ? 'is-visible' : ''}`}
        aria-hidden="true"
      />
      <div
        ref={pillRef}
        className={`cursify-pill ${label ? 'is-visible' : ''}`}
        aria-hidden="true"
      >
        <span className="cursify-pill-dot" />
        <span>
          {label} {CURSOR_GLYPHS[label] || ''}
        </span>
      </div>
    </>
  );
}

/**
 * Spring-feel magnetic CTA wrapper patterned after ui-layouts/cursify magnetic-cursor.tsx
 */
export function Magnetic({
  children,
  strength = 0.28,
  distance = 110,
}: {
  children: React.ReactNode;
  strength?: number;
  distance?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isCoarse || isReduced || !wrapRef.current) return;

    const el = wrapRef.current;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const dist = Math.hypot(dx, dy);

      if (dist < distance) {
        const pull = Math.pow(1 - dist / distance, 0.5);
        tx = dx * pull * strength;
        ty = dy * pull * strength;
      } else {
        tx = 0;
        ty = 0;
      }
    };

    const tick = () => {
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      el.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [strength, distance]);

  return (
    <div ref={wrapRef} className="magnetic-wrap">
      {children}
    </div>
  );
}

/**
 * Interactive subtle dot grid canvas patterned after ui-layouts/cursify interactive-dots.
 * Pauses automatically when off-screen or when reduced motion is enabled.
 */
export function InteractiveDotsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let visible = true;
    let raf = 0;
    const mouse = { x: -999, y: -999 };
    const gap = 28;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, rect.width * dpr);
      canvas.height = Math.max(1, rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      for (let x = 14; x < rect.width; x += gap) {
        for (let y = 14; y < rect.height; y += gap) {
          const dist = Math.hypot(x - mouse.x, y - mouse.y);
          const near = Math.max(0, 1 - dist / 140);
          const radius = 0.85 + near * 1.45;
          const isVoid = document.documentElement.dataset.theme !== 'editorial-light';
          ctx.fillStyle = isVoid
            ? `rgba(255, 59, 31, ${0.16 + near * 0.52})`
            : `rgba(127, 95, 66, ${0.14 + near * 0.4})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (!isReduced && visible) {
        raf = requestAnimationFrame(draw);
      }
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const obs = new IntersectionObserver((entries) => {
      visible = Boolean(entries[0]?.isIntersecting);
      if (visible && !isReduced) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(draw);
      }
    });

    resize();
    draw();
    obs.observe(canvas);
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="manifesto-canvas" aria-hidden="true" />;
}
