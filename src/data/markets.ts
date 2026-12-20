import type { MarketCode, MarketConfig } from '../types';

export const MARKETS: Record<MarketCode, MarketConfig> = {
  IN: {
    code: 'IN',
    label: 'India (INR)',
    flag: 'IN',
    currency: 'INR',
    symbol: '₹',
    rateFromINR: 1,
    freeShippingThresholdINR: 12000,
    shippingFeeINR: 350,
    taxLabel: 'Inclusive of GST',
    paymentMethods: [
      { id: 'upi', label: 'UPI / QR (Razorpay)', sub: 'Google Pay, PhonePe, Paytm, BHIM', badge: 'INSTANT' },
      { id: 'razorpay_card', label: 'Cards & Netbanking (Razorpay)', sub: 'Visa, Mastercard, RuPay, HDFC, ICICI' },
      { id: 'cashfree', label: 'Cashfree Pay Later / Wallets', sub: 'Zero-fee EMI & digital wallets' },
      { id: 'cod', label: 'Cash on Delivery (COD)', sub: 'Available across 18,000+ Indian pincodes (+₹150 handling)' },
    ],
    deliveryNote: 'Express dispatch in 24 hrs from New Delhi · 2–5 business days across India.',
  },
  US: {
    code: 'US',
    label: 'United States (USD)',
    flag: 'US',
    currency: 'USD',
    symbol: '$',
    rateFromINR: 1 / 84,
    freeShippingThresholdINR: 25200, // ~$300
    shippingFeeINR: 2100, // ~$25
    taxLabel: 'Duties & taxes calculated at checkout',
    paymentMethods: [
      { id: 'card', label: 'International Credit / Debit Card', sub: 'Visa, Mastercard, American Express', badge: 'GLOBAL' },
      { id: 'apple_pay', label: 'Apple Pay / Express Checkout', sub: 'Biometric one-tap confirmation' },
      { id: 'paypal', label: 'PayPal', sub: 'Protected international checkout' },
    ],
    deliveryNote: 'DHL Express worldwide air courier · 4–7 business days with full tracking.',
  },
  EU: {
    code: 'EU',
    label: 'Europe (EUR)',
    flag: 'EU',
    currency: 'EUR',
    symbol: '€',
    rateFromINR: 1 / 91,
    freeShippingThresholdINR: 27300, // ~€300
    shippingFeeINR: 2000, // ~€22
    taxLabel: 'DDP — VAT & import duties prepaid',
    paymentMethods: [
      { id: 'card', label: 'International Credit / Debit Card', sub: 'Visa, Mastercard, SEPA compatible', badge: 'DDP' },
      { id: 'apple_pay', label: 'Apple Pay / Express Checkout', sub: 'Instant multi-currency settlement' },
      { id: 'paypal', label: 'PayPal', sub: 'Buyer protection included' },
    ],
    deliveryNote: 'DHL Express DDP to 27 EU nations · 4–7 business days.',
  },
};

export function formatPrice(priceINR: number, market: MarketConfig): string {
  if (market.currency === 'INR') {
    return `₹${Math.round(priceINR).toLocaleString('en-IN')}`;
  }
  const converted = Math.round(priceINR * market.rateFromINR);
  return `${market.symbol}${converted.toLocaleString('en-US')}`;
}
