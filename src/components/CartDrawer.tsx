import React from 'react';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import type { CartItem, MarketConfig } from '../types';
import { formatPrice } from '../data/markets';
import { ArrowFillButton } from './HyperiuxUI';

export function CartDrawer({
  open,
  items,
  market,
  onClose,
  onUpdateQty,
  onRemove,
  onCheckout,
}: {
  open: boolean;
  items: CartItem[];
  market: MarketConfig;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onCheckout: () => void;
}) {
  if (!open) return null;

  const subtotalINR = items.reduce((s, it) => s + it.unitPriceINR * it.quantity, 0);
  const thresholdINR = market.freeShippingThresholdINR;
  const remainingINR = Math.max(0, thresholdINR - subtotalINR);
  const progress = Math.min(100, (subtotalINR / thresholdINR) * 100);
  const shippingINR = subtotalINR === 0 || remainingINR === 0 ? 0 : market.shippingFeeINR;

  return (
    <>
      <div className="overlay-backdrop" onClick={onClose} />
      <aside className="drawer-panel" role="dialog" aria-modal="true" aria-label="Shopping Bag">
        <div className="drawer-header">
          <h2 className="drawer-title">
            Your Bag{' '}
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--ink-muted)' }}>
              ({items.reduce((s, it) => s + it.quantity, 0)})
            </span>
          </h2>
          <button onClick={onClose} aria-label="Close bag">
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div className="shipping-meter">
          {remainingINR === 0 && subtotalINR > 0 ? (
            <span>
              Complimentary express shipping unlocked for <strong>{market.label}</strong>.
            </span>
          ) : (
            <span>
              Add <strong>{formatPrice(remainingINR, market)}</strong> more for free express shipping to{' '}
              {market.code === 'IN' ? 'India' : market.label}.
            </span>
          )}
          <div className="shipping-meter-bar">
            <div className="shipping-meter-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--ink-muted)' }}>
              <ShoppingBag size={28} strokeWidth={1.2} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ink)', margin: '0 0 0.4rem' }}>
                Your bag is empty
              </p>
              <p style={{ fontSize: 12.5, margin: 0 }}>
                Explore the AW26 collection or shop a full ensemble from the lookbook.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.key} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <span style={{ fontSize: 13.5, fontWeight: 500 }}>{item.name}</span>
                      <button
                        onClick={() => onRemove(item.key)}
                        aria-label={`Remove ${item.name}`}
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--ink-muted)', marginTop: 2 }}>
                      {item.color} · Size {item.size} · {item.fabric}
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
                    <div className="qty-box">
                      <button onClick={() => onUpdateQty(item.key, -1)} aria-label="Decrease quantity">
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => onUpdateQty(item.key, 1)} aria-label="Increase quantity">
                        +
                      </button>
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                      {formatPrice(item.unitPriceINR * item.quantity, market)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 6 }}>
              <span style={{ color: 'var(--ink-muted)' }}>Subtotal</span>
              <span style={{ fontFamily: 'var(--font-mono)' }}>{formatPrice(subtotalINR, market)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 12 }}>
              <span style={{ color: 'var(--ink-muted)' }}>Express Shipping</span>
              <span style={{ fontFamily: 'var(--font-mono)' }}>
                {shippingINR === 0 ? 'FREE' : formatPrice(shippingINR, market)}
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 14,
                fontWeight: 500,
                paddingTop: 10,
                borderTop: '1px solid var(--line-strong)',
                marginBottom: 14,
              }}
            >
              <span>Total ({market.currency})</span>
              <span style={{ fontFamily: 'var(--font-mono)' }}>
                {formatPrice(subtotalINR + shippingINR, market)}
              </span>
            </div>
            <ArrowFillButton onClick={onCheckout} className="w-full" variant="primary">
              Proceed to Checkout
            </ArrowFillButton>
            <div style={{ textAlign: 'center', fontSize: 10.5, color: 'var(--ink-muted)', marginTop: 10 }}>
              {market.code === 'IN'
                ? 'UPI · Razorpay · Cashfree · COD available'
                : 'Cards · Apple Pay · PayPal · Duties transparent'}
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
