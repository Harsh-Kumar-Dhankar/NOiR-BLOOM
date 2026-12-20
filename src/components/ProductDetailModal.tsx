import React, { useEffect, useState } from 'react';
import { X, Ruler, Truck, Check, ShieldCheck } from 'lucide-react';
import type { MarketConfig, Product } from '../types';
import { formatPrice } from '../data/markets';
import { FabricGlassLens } from './CanvasEffects';
import { ArrowFillButton } from './HyperiuxUI';
import { Magnetic } from './CursifyMotion';

export function ProductDetailModal({
  product,
  allProducts,
  market,
  onClose,
  onAddToCart,
  onSelectProduct,
}: {
  product: Product | null;
  allProducts: Product[];
  market: MarketConfig;
  onClose: () => void;
  onAddToCart: (p: Product, size: string, colorName: string, colorHex: string) => void;
  onSelectProduct: (p: Product) => void;
}) {
  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState('');
  const [activeImg, setActiveImg] = useState<'primary' | 'secondary'>('primary');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [pincode, setPincode] = useState('');
  const [pinStatus, setPinStatus] = useState<string | null>(null);

  useEffect(() => {
    if (product) {
      setColorIdx(0);
      setSize(product.sizes[Math.min(1, product.sizes.length - 1)] || product.sizes[0]);
      setActiveImg('primary');
      setShowSizeGuide(false);
      setPinStatus(null);
    }
  }, [product]);

  if (!product) return null;

  const activeColor = product.colors[colorIdx] || product.colors[0];
  const outfitItems = product.completeTheOutfitIds
    .map((id) => allProducts.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const checkPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (/^[1-9][0-9]{5}$/.test(pincode.trim())) {
      setPinStatus(`Express delivery in 2–4 business days · COD & UPI eligible for ${pincode.trim()}.`);
    } else {
      setPinStatus('Please enter a valid 6-digit Indian pincode.');
    }
  };

  return (
    <>
      <div className="overlay-backdrop" onClick={onClose} />
      <div className="pdp-modal" role="dialog" aria-modal="true" aria-label={product.name}>
        <div className="pdp-media-pane">
          <FabricGlassLens
            src={activeImg === 'primary' ? product.image : product.secondaryImage}
            alt={product.name}
          />
          <div
            style={{
              position: 'absolute',
              top: 16,
              left: 16,
              display: 'flex',
              gap: 8,
              zIndex: 6,
            }}
          >
            <button
              onClick={() => setActiveImg('primary')}
              style={{
                width: 50,
                height: 64,
                overflow: 'hidden',
                border: activeImg === 'primary' ? '1.5px solid var(--accent)' : '1px solid var(--line-strong)',
                background: 'var(--surface)',
              }}
            >
              <img src={product.image} alt="Studio" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </button>
            <button
              onClick={() => setActiveImg('secondary')}
              style={{
                width: 50,
                height: 64,
                overflow: 'hidden',
                border: activeImg === 'secondary' ? '1.5px solid var(--accent)' : '1px solid var(--line-strong)',
                background: 'var(--surface)',
              }}
            >
              <img
                src={product.secondaryImage}
                alt="Editorial"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </button>
          </div>
        </div>

        <div className="pdp-info-pane">
          <button className="pdp-close" onClick={onClose} aria-label="Close product view">
            <X size={18} />
          </button>

          <span className="eyebrow">
            {product.sku} · {product.category}
          </span>
          <h2 className="pdp-title">{product.name}</h2>
          <p style={{ color: 'var(--ink-muted)', margin: 0, fontSize: 13 }}>{product.subtitle}</p>

          <div className="pdp-price">
            {formatPrice(product.priceINR, market)}
            {product.compareAtINR && (
              <span className="product-compare">{formatPrice(product.compareAtINR, market)}</span>
            )}
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--ink-muted)', marginBottom: '1.3rem' }}>
            {market.taxLabel} · {product.stock > 0 ? `${product.stock} in stock` : 'Currently sold out'}
          </div>

          {/* Color Swatches */}
          <div style={{ marginBottom: '1.2rem' }}>
            <div className="facet-group-title">
              Color — <strong style={{ color: 'var(--ink)' }}>{activeColor.name}</strong>
            </div>
            <div className="swatch-row">
              {product.colors.map((c, idx) => (
                <button
                  key={c.name}
                  className={`swatch-dot ${idx === colorIdx ? 'active' : ''}`}
                  style={{ width: 22, height: 22, backgroundColor: c.hex }}
                  onClick={() => setColorIdx(idx)}
                  aria-label={c.name}
                />
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="facet-group-title" style={{ margin: 0 }}>
                Select Size ({product.fit})
              </span>
              <button
                onClick={() => setShowSizeGuide((v) => !v)}
                className="trickle-underline"
                style={{ fontSize: 11, color: 'var(--ink-soft)' }}
              >
                <Ruler size={13} /> Size Guide
              </button>
            </div>
            <div className="pdp-size-grid">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  className={`pdp-size-btn ${size === s ? 'active' : ''}`}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {showSizeGuide && (
            <div
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--line)',
                padding: '0.9rem',
                marginBottom: '1.25rem',
                fontSize: 11.5,
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, letterSpacing: '0.12em', marginBottom: 6 }}>
                GARMENT MEASUREMENTS (CM) — {product.fit.toUpperCase()}
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--line-strong)', color: 'var(--ink-muted)' }}>
                    <th style={{ padding: '4px 0' }}>Size</th>
                    <th>Chest</th>
                    <th>Waist</th>
                    <th>Shoulder</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td style={{ padding: '4px 0' }}>XS</td><td>98</td><td>74</td><td>44</td></tr>
                  <tr><td style={{ padding: '4px 0' }}>S</td><td>104</td><td>80</td><td>46</td></tr>
                  <tr><td style={{ padding: '4px 0' }}>M</td><td>110</td><td>86</td><td>48</td></tr>
                  <tr><td style={{ padding: '4px 0' }}>L</td><td>116</td><td>92</td><td>50</td></tr>
                  <tr><td style={{ padding: '4px 0' }}>XL</td><td>122</td><td>98</td><td>52</td></tr>
                </tbody>
              </table>
            </div>
          )}

          <Magnetic strength={0.18}>
            <ArrowFillButton
              disabled={product.stock === 0}
              onClick={() => onAddToCart(product, size, activeColor.name, activeColor.hex)}
              className="w-full"
            >
              {product.stock === 0
                ? 'Sold Out'
                : `Add to Bag — ${formatPrice(product.priceINR, market)}`}
            </ArrowFillButton>
          </Magnetic>

          {/* Market Delivery & Indian Pincode Check */}
          <div
            style={{
              marginTop: '1.25rem',
              padding: '0.9rem 1rem',
              border: '1px solid var(--line)',
              background: 'var(--surface)',
              fontSize: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: market.code === 'IN' ? 8 : 0 }}>
              <Truck size={14} />
              <span>{market.deliveryNote}</span>
            </div>
            {market.code === 'IN' && (
              <form onSubmit={checkPincode} style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                <input
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit pincode (e.g. 110001)"
                  maxLength={6}
                  style={{
                    flex: 1,
                    border: '1px solid var(--line-strong)',
                    background: 'var(--surface-elevated)',
                    color: 'var(--ink)',
                    padding: '6px 10px',
                    fontSize: 12,
                  }}
                />
                <button
                  type="submit"
                  style={{
                    padding: '0 14px',
                    background: 'var(--ink)',
                    color: 'var(--bg)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 9.5,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                  }}
                >
                  Check
                </button>
              </form>
            )}
            {pinStatus && (
              <div style={{ marginTop: 7, fontSize: 11.5, color: 'var(--success)', display: 'flex', gap: 6, alignItems: 'center' }}>
                <Check size={13} /> {pinStatus}
              </div>
            )}
          </div>

          <p style={{ marginTop: '1.4rem', color: 'var(--ink-soft)', fontSize: 13.5, lineHeight: 1.65 }}>
            {product.description}
          </p>

          <ul style={{ paddingLeft: '1.1rem', color: 'var(--ink-soft)', fontSize: 12.5, lineHeight: 1.7 }}>
            {product.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 11.5,
              color: 'var(--ink-muted)',
              padding: '0.85rem 0',
              borderTop: '1px solid var(--line)',
              borderBottom: '1px solid var(--line)',
              marginTop: '1rem',
            }}
          >
            <ShieldCheck size={15} />
            <span>
              <strong>Origin:</strong> {product.origin} · <strong>Care:</strong> {product.care}
            </span>
          </div>

          {/* Priority Feature: Complete-the-Outfit */}
          {outfitItems.length > 0 && (
            <div style={{ marginTop: '1.75rem' }}>
              <span className="eyebrow" style={{ marginBottom: 2 }}>
                Complete the Outfit
              </span>
              <div className="outfit-grid">
                {outfitItems.map((item) => (
                  <button
                    key={item.id}
                    className="outfit-card"
                    onClick={() => onSelectProduct(item)}
                  >
                    <img src={item.image} alt={item.name} />
                    <div style={{ fontSize: 11, fontWeight: 500, lineHeight: 1.25 }}>{item.name}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-muted)', marginTop: 2 }}>
                      {formatPrice(item.priceINR, market)}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
