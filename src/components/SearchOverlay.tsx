import React, { useEffect, useRef, useState } from 'react';
import { X, Search } from 'lucide-react';
import type { MarketConfig, Product } from '../types';
import { formatPrice } from '../data/markets';

export function SearchOverlay({
  open,
  products,
  market,
  onClose,
  onSelect,
}: {
  open: boolean;
  products: Product[];
  market: MarketConfig;
  onClose: () => void;
  onSelect: (p: Product) => void;
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [open]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matches = q
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.fabric.toLowerCase().includes(q) ||
            p.sku.toLowerCase().includes(q) ||
            p.colors.some((c) => c.name.toLowerCase().includes(q))
        )
        .slice(0, 8)
    : products.slice(0, 4);

  return (
    <>
      <div className="overlay-backdrop" onClick={onClose} />
      <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search catalog">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <span className="eyebrow" style={{ margin: 0, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Search size={12} /> Search 512 Catalog Pieces
          </span>
          <button onClick={onClose} aria-label="Close search">
            <X size={20} />
          </button>
        </div>

        <input
          ref={inputRef}
          className="search-input-line"
          placeholder="Search linen, overcoat, loafers, SKU..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '0.9rem 0 1.5rem' }}>
          {['Linen', 'Virgin Wool', 'Loafers', 'Silk', 'Blazer', 'Tote'].map((term) => (
            <button
              key={term}
              className="facet-chip"
              onClick={() => setQuery(term)}
            >
              {term}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {matches.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                onSelect(p);
                onClose();
              }}
              style={{ textAlign: 'left', display: 'flex', gap: 12, alignItems: 'center', padding: 8, background: 'var(--surface)' }}
            >
              <img src={p.image} alt={p.name} style={{ width: 58, height: 74, objectFit: 'cover' }} />
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 500 }}>{p.name}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>{p.fabric}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, marginTop: 3 }}>
                  {formatPrice(p.priceINR, market)}
                </div>
              </div>
            </button>
          ))}
        </div>
        {q && matches.length === 0 && (
          <p style={{ color: 'var(--ink-muted)', marginTop: '1rem' }}>
            No pieces found matching “{query}”. Try searching by fabric, category, or SKU.
          </p>
        )}
      </div>
    </>
  );
}
