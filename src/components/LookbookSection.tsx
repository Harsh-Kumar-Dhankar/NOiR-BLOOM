import React, { useState } from 'react';
import { ShoppingBag, Eye } from 'lucide-react';
import type { LookbookScene, MarketConfig, Product } from '../types';
import { formatPrice } from '../data/markets';
import { ArrowFillButton } from './HyperiuxUI';
import { Magnetic } from './CursifyMotion';

export function LookbookSection({
  scenes,
  products,
  market,
  onAddToCart,
  onOpenProduct,
}: {
  scenes: LookbookScene[];
  products: Product[];
  market: MarketConfig;
  onAddToCart: (p: Product, size: string, colorName: string, colorHex: string) => void;
  onOpenProduct: (p: Product) => void;
}) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activePinId, setActivePinId] = useState<string>(scenes[0].hotspots[0].id);
  const [sizeSelections, setSizeSelections] = useState<Record<string, string>>({});

  const scene = scenes[sceneIdx];

  const getProduct = (id: string) => products.find((p) => p.id === id);

  const handleSceneSwitch = (idx: number) => {
    setSceneIdx(idx);
    setActivePinId(scenes[idx].hotspots[0].id);
  };

  const fullLookProducts = scene.hotspots
    .map((h) => getProduct(h.productId))
    .filter((p): p is Product => Boolean(p));

  const bundleTotalINR = fullLookProducts.reduce((sum, p) => sum + p.priceINR, 0);

  const addFullLook = () => {
    fullLookProducts.forEach((p) => {
      const sz = sizeSelections[p.id] || p.sizes[Math.min(1, p.sizes.length - 1)] || p.sizes[0];
      onAddToCart(p, sz, p.colors[0].name, p.colors[0].hex);
    });
  };

  return (
    <section id="lookbook" className="section">
      <div className="section-header">
        <div>
          <span className="eyebrow">Interactive Lookbook — Shop the Look</span>
          <h2 className="section-title">
            Architectural <em>Ensembles</em>
          </h2>
        </div>

        <div className="lookbook-switcher">
          {scenes.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => handleSceneSwitch(idx)}
              className={`look-tab ${idx === sceneIdx ? 'active' : ''}`}
            >
              {s.number}
            </button>
          ))}
        </div>
      </div>

      <div className="lookbook-grid">
        {/* Left: Full Editorial Image + Hotspot Pins */}
        <div className="lookbook-stage" data-cursor="LOOK">
          <img src={scene.image} alt={scene.title} />

          {scene.hotspots.map((pin, idx) => {
            const active = pin.id === activePinId;
            return (
              <button
                key={pin.id}
                className={`hotspot-pin ${active ? 'is-active' : ''}`}
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                onClick={() => setActivePinId(pin.id)}
                onMouseEnter={() => setActivePinId(pin.id)}
                aria-label={`Inspect ${pin.label}`}
              >
                {idx + 1}
                <span className="hotspot-tag">{pin.label}</span>
              </button>
            );
          })}

          <div className="lookbook-caption-bar">
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, letterSpacing: '0.16em', opacity: 0.85 }}>
                {scene.season}
              </div>
              <div style={{ fontSize: 13, marginTop: 2 }}>{scene.location}</div>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.12em' }}>
              {scene.hotspots.length} PIECES
            </div>
          </div>
        </div>

        {/* Right: Synchronized Shop-the-Look List */}
        <div>
          <span className="eyebrow">{scene.season} · {scene.number}</span>
          <h3 className="lookbook-panel-title">{scene.title}</h3>
          <p className="section-lead" style={{ maxWidth: 'none' }}>
            {scene.caption}
          </p>

          <div className="lookbook-list">
            {scene.hotspots.map((pin, idx) => {
              const p = getProduct(pin.productId);
              if (!p) return null;
              const active = pin.id === activePinId;
              const chosenSize =
                sizeSelections[p.id] || p.sizes[Math.min(1, p.sizes.length - 1)] || p.sizes[0];

              return (
                <div
                  key={pin.id}
                  className={`lookbook-item ${active ? 'is-active' : ''}`}
                  onMouseEnter={() => setActivePinId(pin.id)}
                >
                  <button
                    className="lookbook-item-thumb"
                    onClick={() => onOpenProduct(p)}
                    data-cursor="VIEW"
                  >
                    <img src={p.image} alt={p.name} />
                  </button>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 9.5,
                          color: 'var(--accent)',
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <button
                        onClick={() => onOpenProduct(p)}
                        className="lookbook-item-name"
                        style={{ textAlign: 'left' }}
                      >
                        {p.name}
                      </button>
                    </div>
                    <p className="lookbook-item-sub">
                      {p.fabric} · {p.colors[0].name}
                    </p>
                    <div className="lookbook-item-actions">
                      <select
                        className="mini-size-select"
                        aria-label={`Select size for ${p.name}`}
                        value={chosenSize}
                        onChange={(e) =>
                          setSizeSelections((prev) => ({ ...prev, [p.id]: e.target.value }))
                        }
                      >
                        {p.sizes.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <button
                        className="mini-add-btn"
                        onClick={() => onAddToCart(p, chosenSize, p.colors[0].name, p.colors[0].hex)}
                      >
                        Add +
                      </button>
                      <button
                        onClick={() => onOpenProduct(p)}
                        aria-label={`Quick view ${p.name}`}
                        style={{ color: 'var(--ink-muted)', padding: '2px 4px' }}
                      >
                        <Eye size={14} />
                      </button>
                    </div>
                  </div>

                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 12,
                      alignSelf: 'start',
                      paddingTop: 2,
                    }}
                  >
                    {formatPrice(p.priceINR, market)}
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
              padding: '1.1rem 1.25rem',
              background: 'var(--surface)',
              border: '1px solid var(--line)',
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 9.5,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--ink-muted)',
                }}
              >
                Complete {scene.number} Total
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', lineHeight: 1.1 }}>
                {formatPrice(bundleTotalINR, market)}
              </div>
            </div>
            <Magnetic>
              <ArrowFillButton onClick={addFullLook} variant="primary">
                <ShoppingBag size={13} style={{ display: 'inline', marginRight: 6, verticalAlign: '-2px' }} />
                Shop Full Look
              </ArrowFillButton>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
