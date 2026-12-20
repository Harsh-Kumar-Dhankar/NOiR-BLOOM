import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Plus, Minus, X } from 'lucide-react';
import type { MarketConfig, Product } from '../types';
import { formatPrice } from '../data/markets';

/**
 * Patterned after hyperiux-components: arrow-fill-button
 */
export function ArrowFillButton({
  children,
  variant = 'primary',
  onClick,
  type = 'button',
  showArrow = true,
  className = '',
  disabled = false,
}: {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'light';
  onClick?: () => void;
  type?: 'button' | 'submit';
  showArrow?: boolean;
  className?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`hyx-btn ${variant} ${className}`}
      style={disabled ? { opacity: 0.45, pointerEvents: 'none' } : undefined}
    >
      <span>{children}</span>
      {showArrow && <ArrowRight size={14} className="hyx-arrow" />}
    </button>
  );
}

/**
 * Patterned after hyperiux-components: number-counter
 */
export function NumberCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReduced || !ref.current) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        const start = performance.now();
        const duration = 1100;
        const step = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        obs.disconnect();
      },
      { threshold: 0.4 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

/**
 * Patterned after hyperiux-components: parallax-strip-slider
 */
export function ParallaxStripSlider({
  products,
  market,
  onSelect,
}: {
  products: Product[];
  market: MarketConfig;
  onSelect: (p: Product) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  const nudge = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 380, behavior: 'smooth' });
  };

  return (
    <section className="parallax-strip-wrap">
      <div className="parallax-strip-header">
        <div>
          <span className="eyebrow" style={{ color: 'var(--accent)' }}>
            AW26 — Curated Edit
          </span>
          <h2 className="section-title" style={{ color: '#faf9f7' }}>
            Flagship <em>Silhouettes</em>
          </h2>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={() => nudge(-1)}
            aria-label="Scroll left"
            style={{
              width: 38,
              height: 38,
              border: '1px solid rgba(250,249,247,0.3)',
              color: '#faf9f7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowRight size={14} style={{ transform: 'rotate(180deg)' }} />
          </button>
          <button
            onClick={() => nudge(1)}
            aria-label="Scroll right"
            style={{
              width: 38,
              height: 38,
              border: '1px solid rgba(250,249,247,0.3)',
              color: '#faf9f7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      <div ref={trackRef} className="parallax-strip-track" data-cursor="DRAG">
        {products.map((p, idx) => (
          <button
            key={p.id}
            onClick={() => onSelect(p)}
            className="parallax-slide"
            style={{ textAlign: 'left', color: '#faf9f7' }}
          >
            <div className="parallax-slide-img">
              <img src={p.image} alt={p.name} loading="lazy" />
              <span
                style={{
                  position: 'absolute',
                  top: 12,
                  left: 12,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 9,
                  letterSpacing: '0.16em',
                  background: 'rgba(17,17,16,0.7)',
                  padding: '4px 8px',
                }}
              >
                0{idx + 1} / {p.category.toUpperCase()}
              </span>
            </div>
            <div className="parallax-slide-meta">
              <span>{p.name}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--accent)' }}>
                {formatPrice(p.priceINR, market)}
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

/**
 * Patterned after hyperiux-components: animated-faq
 */
export function AnimatedFAQ({ items }: { items: { q: string; a: string }[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {items.map((item, idx) => {
        const open = openIdx === idx;
        return (
          <div key={item.q} className="faq-item">
            <button
              className="faq-trigger"
              onClick={() => setOpenIdx(open ? null : idx)}
              aria-expanded={open}
            >
              <span>{item.q}</span>
              {open ? <Minus size={18} strokeWidth={1.4} /> : <Plus size={18} strokeWidth={1.4} />}
            </button>
            <div className={`faq-body ${open ? 'open' : ''}`}>
              <div className="faq-body-inner">
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Patterned after hyperiux-components: immersive-full-screen-nav
 */
export function ImmersiveNavOverlay({
  open,
  onClose,
  onNavigate,
}: {
  open: boolean;
  onClose: () => void;
  onNavigate: (target: string) => void;
}) {
  const links = [
    { num: '01', label: 'Shop-the-Look', target: 'lookbook', img: '/images/lookbook-01.jpg' },
    { num: '02', label: 'Full Collection', target: 'catalog', img: '/images/prod-coat.jpg' },
    { num: '03', label: 'Tailoring & Wool', target: 'cat:Tailoring', img: '/images/prod-blazer.jpg' },
    { num: '04', label: 'Footwear', target: 'cat:Footwear', img: '/images/prod-loafers.jpg' },
    { num: '05', label: 'Leather Goods', target: 'cat:Leather Goods', img: '/images/prod-bag.jpg' },
    { num: '06', label: 'Shipping & Care', target: 'faq', img: '/images/lookbook-02.jpg' },
  ];
  const [preview, setPreview] = useState(links[0].img);

  if (!open) return null;

  return (
    <div className="immersive-nav" role="dialog" aria-modal="true" aria-label="Full navigation">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="brand-mark" style={{ color: '#faf9f7' }}>
          NOIR <span className="brand-amp">&amp;</span> LOOM
        </span>
        <button
          onClick={onClose}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            color: '#faf9f7',
            fontFamily: 'var(--font-mono)',
            fontSize: 10.5,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
          }}
        >
          Close <X size={18} />
        </button>
      </div>

      <div className="immersive-nav-grid">
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          {links.map((item) => (
            <button
              key={item.num}
              className="immersive-nav-link"
              onMouseEnter={() => setPreview(item.img)}
              onClick={() => {
                onNavigate(item.target);
                onClose();
              }}
            >
              <span className="immersive-nav-num">{item.num}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="immersive-preview-box">
          <img src={preview} alt="Collection preview" />
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          letterSpacing: '0.14em',
          color: '#9e998e',
          textTransform: 'uppercase',
        }}
      >
        <span>New Delhi · Jaipur · Mumbai · Worldwide Express</span>
        <span>512 Curated Pieces · India &amp; 40+ Markets</span>
      </div>
    </div>
  );
}
