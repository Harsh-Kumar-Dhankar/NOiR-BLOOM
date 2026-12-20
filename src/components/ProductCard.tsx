import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import type { MarketConfig, Product } from '../types';
import { formatPrice } from '../data/markets';

export function ProductCard({
  product,
  market,
  wishlisted,
  onToggleWishlist,
  onOpen,
  onQuickAdd,
}: {
  product: Product;
  market: MarketConfig;
  wishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onOpen: (p: Product) => void;
  onQuickAdd: (p: Product, size: string, colorName: string, colorHex: string) => void;
}) {
  const [colorIdx, setColorIdx] = useState(0);
  const activeColor = product.colors[colorIdx] || product.colors[0];

  return (
    <article className="product-card">
      <div className="product-card-media" data-cursor="VIEW">
        <button
          onClick={() => onOpen(product)}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          aria-label={`View ${product.name}`}
        >
          <img className="primary" src={product.image} alt={product.name} loading="lazy" />
          <img
            className="secondary"
            src={product.secondaryImage}
            alt={`${product.name} editorial view`}
            loading="lazy"
          />
        </button>

        <div className="card-badges">
          {product.stock === 0 && <span className="card-badge soldout">Sold Out</span>}
          {product.stock > 0 && product.isNew && <span className="card-badge">New AW26</span>}
          {product.stock > 0 && product.isLimited && (
            <span className="card-badge">
              <span className="trickle-shimmer">Limited</span>
            </span>
          )}
          {product.stock > 0 && product.isArchive && <span className="card-badge">Archive</span>}
        </div>

        <button
          className="card-wishlist-btn"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
        >
          <Heart
            size={15}
            strokeWidth={1.6}
            fill={wishlisted ? 'var(--accent)' : 'none'}
            color={wishlisted ? 'var(--accent)' : 'var(--ink)'}
          />
        </button>

        {product.stock > 0 && (
          <div className="quick-add-bar">
            <div className="quick-add-label">Quick Add · {activeColor.name}</div>
            <div className="quick-sizes">
              {product.sizes.map((sz) => (
                <button
                  key={sz}
                  className="quick-size-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onQuickAdd(product, sz, activeColor.name, activeColor.hex);
                  }}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="product-card-info">
        <div className="product-card-top">
          <button className="product-name" onClick={() => onOpen(product)}>
            {product.name}
          </button>
          <span className="product-price">
            {formatPrice(product.priceINR, market)}
            {product.compareAtINR && (
              <span className="product-compare">{formatPrice(product.compareAtINR, market)}</span>
            )}
          </span>
        </div>

        <div className="product-sub">
          {product.fabric} · {product.fit}
        </div>

        <div className="swatch-row">
          {product.colors.map((c, idx) => (
            <button
              key={c.name}
              title={c.name}
              aria-label={`Select color ${c.name}`}
              className={`swatch-dot ${idx === colorIdx ? 'active' : ''}`}
              style={{ backgroundColor: c.hex }}
              onClick={() => setColorIdx(idx)}
            />
          ))}
          <span style={{ fontSize: 10.5, color: 'var(--ink-muted)', marginLeft: 4 }}>
            {activeColor.name}
          </span>
        </div>
      </div>
    </article>
  );
}
