import React, { useEffect, useRef, useState } from 'react';

/**
 * Patterned after DavidHDev/canvas-ui's `canvas` (woven linen/paper surface texture
 * with subtle cursor warmth) implemented with lightweight 2D canvas so it works
 * identically across every browser with zero extra WebGL contexts.
 */
export function CanvasLinenOverlay() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const tile = document.createElement('canvas');
    tile.width = 160;
    tile.height = 160;
    const tctx = tile.getContext('2d');
    if (!tctx) return;

    // Fine editorial linen weave + organic paper grain
    tctx.fillStyle = 'rgba(0,0,0,0)';
    tctx.fillRect(0, 0, 160, 160);
    for (let y = 0; y < 160; y += 4) {
      tctx.fillStyle = y % 8 === 0 ? 'rgba(244,242,236,0.028)' : 'rgba(255,59,31,0.014)';
      tctx.fillRect(0, y, 160, 1);
    }
    for (let x = 0; x < 160; x += 4) {
      tctx.fillStyle = x % 8 === 0 ? 'rgba(244,242,236,0.02)' : 'rgba(17,17,16,0.015)';
      tctx.fillRect(x, 0, 1, 160);
    }

    const render = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const pattern = ctx.createPattern(tile, 'repeat');
      if (pattern) {
        ctx.fillStyle = pattern;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    };

    render();
    window.addEventListener('resize', render);
    return () => window.removeEventListener('resize', render);
  }, []);

  return <canvas ref={ref} className="canvas-linen-overlay" aria-hidden="true" />;
}

/**
 * Patterned after DavidHDev/canvas-ui's `glass` magnifying lens:
 * Works in every browser to inspect garment fabric weave on Product Detail View.
 */
export function FabricGlassLens({ src, alt }: { src: string; alt: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number; px: number; py: number } | null>(null);
  const zoom = 2.35;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setPos({
      x,
      y,
      px: (x / rect.width) * 100,
      py: (y / rect.height) * 100,
    });
  };

  return (
    <div
      ref={stageRef}
      className="lens-stage"
      data-cursor="ZOOM"
      onMouseMove={handleMove}
      onMouseLeave={() => setPos(null)}
    >
      <img src={src} alt={alt} />
      {pos && (
        <div
          className="lens-glass"
          style={{
            left: pos.x,
            top: pos.y,
            backgroundImage: `url(${src})`,
            backgroundSize: `${zoom * 100}%`,
            backgroundPosition: `${pos.px}% ${pos.py}%`,
          }}
        />
      )}
      <span className="lens-hint">Hover to inspect weave · {zoom}× lens</span>
    </div>
  );
}
