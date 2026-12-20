import React, { useState } from 'react';
import { X, CheckCircle2, Lock } from 'lucide-react';
import type { CartItem, MarketConfig } from '../types';
import { formatPrice } from '../data/markets';
import { ArrowFillButton } from './HyperiuxUI';

export function CheckoutModal({
  open,
  items,
  market,
  onClose,
  onOrderPlaced,
}: {
  open: boolean;
  items: CartItem[];
  market: MarketConfig;
  onClose: () => void;
  onOrderPlaced: () => void;
}) {
  const [step, setStep] = useState<'shipping' | 'payment' | 'done'>('shipping');
  const [paymentId, setPaymentId] = useState(market.paymentMethods[0].id);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [postal, setPostal] = useState('');
  const [orderId] = useState(() => `NL-${Math.floor(100000 + Math.random() * 899999)}`);

  if (!open) return null;

  const subtotalINR = items.reduce((s, it) => s + it.unitPriceINR * it.quantity, 0);
  const shippingINR = subtotalINR >= market.freeShippingThresholdINR ? 0 : market.shippingFeeINR;
  const codFeeINR = market.code === 'IN' && paymentId === 'cod' ? 150 : 0;
  const totalINR = subtotalINR + shippingINR + codFeeINR;

  const handleClose = () => {
    setStep('shipping');
    onClose();
  };

  return (
    <>
      <div className="overlay-backdrop" onClick={handleClose} />
      <div className="checkout-modal" role="dialog" aria-modal="true" aria-label="Checkout">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <span className="eyebrow" style={{ marginBottom: 2 }}>
              <Lock size={10} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 5 }} />
              {market.label} Checkout
            </span>
            <h2 className="drawer-title" style={{ fontSize: '1.9rem' }}>
              {step === 'shipping' && 'Shipping Details'}
              {step === 'payment' && 'Payment Method'}
              {step === 'done' && 'Order Confirmed'}
            </h2>
          </div>
          <button onClick={handleClose} aria-label="Close checkout">
            <X size={20} />
          </button>
        </div>

        {step === 'shipping' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep('payment');
            }}
          >
            <div className="field-grid" style={{ marginBottom: '0.9rem' }}>
              <div className="field">
                <label>Full Name</label>
                <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Aarav Mehta" />
              </div>
              <div className="field">
                <label>Email</label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                />
              </div>
            </div>
            <div className="field" style={{ marginBottom: '0.9rem' }}>
              <label>Street Address</label>
              <input required placeholder="12 Mehrauli Studio Lane, Apartment 4B" />
            </div>
            <div className="field-grid" style={{ marginBottom: '1.5rem' }}>
              <div className="field">
                <label>City</label>
                <input
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder={market.code === 'IN' ? 'New Delhi' : market.code === 'US' ? 'New York' : 'Paris'}
                />
              </div>
              <div className="field">
                <label>{market.code === 'IN' ? 'PIN Code' : 'Postal Code'}</label>
                <input
                  required
                  value={postal}
                  onChange={(e) => setPostal(e.target.value)}
                  placeholder={market.code === 'IN' ? '110030' : market.code === 'US' ? '10012' : '75003'}
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--line)', paddingTop: '1rem' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                Total: {formatPrice(totalINR, market)}
              </span>
              <ArrowFillButton type="submit">Continue to Payment</ArrowFillButton>
            </div>
          </form>
        )}

        {step === 'payment' && (
          <div>
            {market.paymentMethods.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`payment-option ${paymentId === m.id ? 'active' : ''}`}
                onClick={() => setPaymentId(m.id)}
              >
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 500 }}>{m.label}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-muted)', marginTop: 2 }}>{m.sub}</div>
                </div>
                {m.badge && (
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 9,
                      letterSpacing: '0.14em',
                      padding: '3px 7px',
                      background: 'var(--surface)',
                      border: '1px solid var(--line-strong)',
                    }}
                  >
                    {m.badge}
                  </span>
                )}
              </button>
            ))}

            <div
              style={{
                background: 'var(--surface)',
                padding: '0.9rem 1rem',
                fontSize: 12,
                margin: '1.1rem 0 1.35rem',
                border: '1px solid var(--line)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} pieces)</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{formatPrice(subtotalINR, market)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span>Shipping</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>
                  {shippingINR === 0 ? 'FREE' : formatPrice(shippingINR, market)}
                </span>
              </div>
              {codFeeINR > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span>COD Handling</span>
                  <span style={{ fontFamily: 'var(--font-mono)' }}>{formatPrice(codFeeINR, market)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, paddingTop: 6, borderTop: '1px solid var(--line-strong)' }}>
                <span>Total Due</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{formatPrice(totalINR, market)}</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
              <button
                onClick={() => setStep('shipping')}
                className="trickle-underline"
                style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: '0.1em' }}
              >
                ← Back
              </button>
              <ArrowFillButton
                onClick={() => {
                  setStep('done');
                  onOrderPlaced();
                }}
              >
                Place Demo Order
              </ArrowFillButton>
            </div>
          </div>
        )}

        {step === 'done' && (
          <div style={{ textAlign: 'center', padding: '1.5rem 0 0.5rem' }}>
            <CheckCircle2 size={44} strokeWidth={1.3} color="var(--success)" style={{ margin: '0 auto 1rem' }} />
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', color: 'var(--ink-muted)' }}>
              REFERENCE {orderId}
            </p>
            <p style={{ fontSize: 14, color: 'var(--ink-soft)', maxWidth: 420, margin: '0.6rem auto 1.5rem' }}>
              Thank you{name ? `, ${name}` : ''}. Your simulated storefront order for{' '}
              <strong>{city || market.label}</strong> has been recorded. Connect Razorpay / Cashfree / Stripe keys to go live!
            </p>
            <ArrowFillButton onClick={handleClose}>Continue Exploring</ArrowFillButton>
          </div>
        )}
      </div>
    </>
  );
}
