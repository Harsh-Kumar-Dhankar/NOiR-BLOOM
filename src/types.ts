export type MarketCode = 'IN' | 'US' | 'EU';

export interface MarketConfig {
  code: MarketCode;
  label: string;
  flag: string;
  currency: 'INR' | 'USD' | 'EUR';
  symbol: string;
  rateFromINR: number;
  freeShippingThresholdINR: number;
  shippingFeeINR: number;
  taxLabel: string;
  paymentMethods: { id: string; label: string; sub: string; badge?: string }[];
  deliveryNote: string;
}

export type Category = 'All' | 'Outerwear' | 'Tailoring' | 'Tops & Knitwear' | 'Trousers' | 'Dresses' | 'Footwear' | 'Leather Goods';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  category: Exclude<Category, 'All'>;
  gender: 'Women' | 'Men' | 'Unisex';
  priceINR: number;
  compareAtINR?: number;
  image: string;
  secondaryImage: string;
  colors: ProductColor[];
  sizes: string[];
  fabric: string;
  fit: string;
  origin: string;
  stock: number;
  isNew?: boolean;
  isLimited?: boolean;
  isArchive?: boolean;
  description: string;
  details: string[];
  care: string;
  completeTheOutfitIds: string[];
  isFlagship?: boolean;
}

export interface LookbookHotspot {
  id: string;
  productId: string;
  x: number; // % from left
  y: number; // % from top
  label: string;
}

export interface LookbookScene {
  id: string;
  number: string;
  title: string;
  season: string;
  location: string;
  caption: string;
  image: string;
  hotspots: LookbookHotspot[];
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  image: string;
  color: string;
  colorHex: string;
  size: string;
  unitPriceINR: number;
  quantity: number;
  fabric: string;
}
