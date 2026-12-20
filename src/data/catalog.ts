import type { LookbookScene, Product } from '../types';

export const FLAGSHIP_PRODUCTS: Product[] = [
  {
    id: 'nl-coat-01',
    sku: 'NL-AW26-OW-001',
    name: 'Architectural Double-Breasted Overcoat',
    subtitle: 'Brushed Virgin Wool · Charcoal',
    category: 'Outerwear',
    gender: 'Unisex',
    priceINR: 28900,
    compareAtINR: 33500,
    image: '/images/prod-coat.jpg',
    secondaryImage: '/images/lookbook-01.jpg',
    colors: [
      { name: 'Charcoal', hex: '#2F3032' },
      { name: 'Obsidian', hex: '#141413' },
      { name: 'Stone Taupe', hex: '#9A9083' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Virgin Wool',
    fit: 'Oversized',
    origin: 'Tailored in New Delhi, Italian wool mill',
    stock: 14,
    isNew: true,
    isLimited: true,
    isFlagship: true,
    description:
      'Cut with dropped shoulders and an elongated single-vent silhouette from 580gsm brushed Italian virgin wool. Half-canvassed chest construction holds a quiet architectural drape across seasons.',
    details: [
      '100% RWS-certified brushed virgin wool (580gsm)',
      'Corozo nut matte tonal buttons',
      'Full cupro-viscose Bemberg lining',
      'Two deep welt pockets + twin interior passport pockets',
    ],
    care: 'Specialist dry clean only. Brush lightly with garment brush after wear.',
    completeTheOutfitIds: ['nl-trousers-01', 'nl-shirt-01', 'nl-loafers-01'],
  },
  {
    id: 'nl-blazer-01',
    sku: 'NL-AW26-TL-014',
    name: 'Single-Breasted Structured Blazer',
    subtitle: 'Wool-Silk Twill · Obsidian',
    category: 'Tailoring',
    gender: 'Women',
    priceINR: 19800,
    image: '/images/prod-blazer.jpg',
    secondaryImage: '/images/lookbook-01.jpg',
    colors: [
      { name: 'Obsidian', hex: '#171716' },
      { name: 'Espresso', hex: '#3D2F27' },
      { name: 'Warm Sand', hex: '#C7B8A5' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Wool-Silk',
    fit: 'Relaxed',
    origin: 'Hand-finished in Mumbai atelier',
    stock: 22,
    isNew: true,
    isFlagship: true,
    description:
      'Engineered with soft shoulder padding and a gently nipped elongated waist. Dry-hand tropical wool-silk twill resists creasing across long-haul travel while maintaining crisp lapel roll.',
    details: [
      '72% Merino wool, 28% mulberry silk twill',
      'Natural horn single-button closure',
      'Functional surgeon cuffs with hand-sewn buttonholes',
      'Unfused floating horsehair canvas lapel',
    ],
    care: 'Dry clean only. Steam vertically to restore drape.',
    completeTheOutfitIds: ['nl-shirt-01', 'nl-trousers-01', 'nl-bag-01'],
  },
  {
    id: 'nl-shirt-01',
    sku: 'NL-AW26-TK-022',
    name: 'Handwoven Band-Collar Shirt',
    subtitle: 'Long-Staple Linen · Raw Ivory',
    category: 'Tops & Knitwear',
    gender: 'Unisex',
    priceINR: 7400,
    image: '/images/prod-linen-shirt.jpg',
    secondaryImage: '/images/lookbook-02.jpg',
    colors: [
      { name: 'Raw Ivory', hex: '#EFEBE2' },
      { name: 'Obsidian', hex: '#151514' },
      { name: 'Slate Mist', hex: '#889094' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Handwoven Linen',
    fit: 'Relaxed',
    origin: 'Loomed in Bhagalpur, India',
    stock: 46,
    isNew: true,
    isFlagship: true,
    description:
      'Woven on slow wooden shuttle looms for a subtle organic slub that softens with every wash. Finished with French seams, concealed mother-of-pearl placket, and curved architectural hem.',
    details: [
      '100% single-origin handwoven European flax linen',
      'Trocas mother-of-pearl hidden button placket',
      'Single-needle French interior seam finishing',
      'Pre-washed for zero shrinkage',
    ],
    care: 'Cold gentle wash with mild soap. Line dry in shade.',
    completeTheOutfitIds: ['nl-trousers-01', 'nl-coat-01', 'nl-loafers-01'],
  },
  {
    id: 'nl-trousers-01',
    sku: 'NL-AW26-TR-009',
    name: 'Double-Pleat Wide Wool Trousers',
    subtitle: 'High-Twist Tropical Wool · Obsidian',
    category: 'Trousers',
    gender: 'Unisex',
    priceINR: 11200,
    image: '/images/prod-trousers.jpg',
    secondaryImage: '/images/lookbook-01.jpg',
    colors: [
      { name: 'Obsidian', hex: '#121211' },
      { name: 'Charcoal', hex: '#383A3E' },
      { name: 'Ecru', hex: '#E4DED3' },
    ],
    sizes: ['28', '30', '32', '34', '36'],
    fabric: 'Virgin Wool',
    fit: 'Wide Leg',
    origin: 'Tailored in New Delhi',
    stock: 31,
    isFlagship: true,
    description:
      'Generous full-length volume anchored by crisp twin forward pleats and an extended tab waistband. High-twist open weave lets air flow effortlessly from warm Mumbai evenings to crisp European mornings.',
    details: [
      '100% high-twist crease-resistant virgin wool',
      'Extended hook-and-bar waistband with internal waist adjuster',
      'Half-lined to the knee in breathable cotton cupro',
      'Unfinished 2-inch blind hem allowance for custom tailoring',
    ],
    care: 'Dry clean or spot steam. Hang clipped by the cuffs.',
    completeTheOutfitIds: ['nl-blazer-01', 'nl-shirt-01', 'nl-loafers-01'],
  },
  {
    id: 'nl-knit-01',
    sku: 'NL-AW26-TK-031',
    name: 'Heavy Ribbed Merino-Cashmere Knit',
    subtitle: '5-Gauge Yarn · Oatmeal',
    category: 'Tops & Knitwear',
    gender: 'Unisex',
    priceINR: 14500,
    image: '/images/prod-knit.jpg',
    secondaryImage: '/images/lookbook-02.jpg',
    colors: [
      { name: 'Oatmeal', hex: '#D8CEBF' },
      { name: 'Espresso', hex: '#403229' },
      { name: 'Charcoal', hex: '#2F3032' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Merino Cashmere',
    fit: 'Relaxed',
    origin: 'Knitted in Ludhiana, India',
    stock: 19,
    isNew: true,
    isLimited: true,
    isFlagship: true,
    description:
      'Substantial 5-gauge fisherman rib spun from extra-fine merino wool blended with 25% combed cashmere. Features fully fashioned saddle shoulders and a structured double-linked mock crew collar.',
    details: [
      '75% extra-fine Australian merino, 25% Mongolian cashmere',
      'Hand-linked double-layer collar retains shape',
      'Relaxed boxy torso designed to layer under coats',
      'Individually washed in soft mountain water for halo finish',
    ],
    care: 'Hand wash cold with wool detergent. Dry flat on towel.',
    completeTheOutfitIds: ['nl-jacket-01', 'nl-trousers-01', 'nl-bag-01'],
  },
  {
    id: 'nl-dress-01',
    sku: 'NL-AW26-DR-004',
    name: 'Bias-Cut Draped Silk Midi Dress',
    subtitle: 'Heavyweight Charmeuse · Warm Ecru',
    category: 'Dresses',
    gender: 'Women',
    priceINR: 21400,
    image: '/images/prod-dress.jpg',
    secondaryImage: '/images/lookbook-02.jpg',
    colors: [
      { name: 'Warm Ecru', hex: '#E8E0D1' },
      { name: 'Obsidian', hex: '#141413' },
      { name: 'Umber', hex: '#6B4F3A' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    fabric: 'Mulberry Silk',
    fit: 'Fluid',
    origin: 'Crafted in Bengaluru silk atelier',
    stock: 11,
    isNew: true,
    isLimited: true,
    isFlagship: true,
    description:
      'Cut on a true 45-degree bias from 30-momme matte mulberry silk crepe charmeuse so the fabric moves like liquid architecture without clinging. Subtle asymmetric drape falls just above the ankle.',
    details: [
      '100% 30-momme mulberry silk (zero synthetic sheen)',
      'True bias grain construction with French seam edges',
      'Invisible side-seam closure with silk internal ties',
      'Subtle weighted hem for poised movement',
    ],
    care: 'Specialist eco dry clean only. Store on padded hanger.',
    completeTheOutfitIds: ['nl-blazer-01', 'nl-bag-01', 'nl-loafers-01'],
  },
  {
    id: 'nl-jacket-01',
    sku: 'NL-AW26-OW-017',
    name: 'Cropped Cotton Twill Utility Jacket',
    subtitle: 'Organic Brushed Twill · Warm Sand',
    category: 'Outerwear',
    gender: 'Unisex',
    priceINR: 13800,
    image: '/images/prod-jacket.jpg',
    secondaryImage: '/images/lookbook-02.jpg',
    colors: [
      { name: 'Warm Sand', hex: '#CBBCA6' },
      { name: 'Obsidian', hex: '#181817' },
      { name: 'Olive Slate', hex: '#5C5F53' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Organic Cotton',
    fit: 'Boxy',
    origin: 'Sewn in Jaipur, India',
    stock: 27,
    isFlagship: true,
    description:
      'A disciplined reimagining of chore tailoring in dense 12oz organic Japanese cotton twill. Clean cropped length pairs effortlessly with high-waisted wide trousers and layered knitwear.',
    details: [
      '100% GOTS-certified organic brushed cotton twill (12oz)',
      'Natural buffalo horn buttons',
      'Reinforced double-entry architectural patch pockets',
      'Unlined interior with contrast cotton binding',
    ],
    care: 'Machine wash cold inside out. Hang dry.',
    completeTheOutfitIds: ['nl-knit-01', 'nl-shirt-01', 'nl-trousers-01'],
  },
  {
    id: 'nl-loafers-01',
    sku: 'NL-AW26-FW-002',
    name: 'Sculpted Calfskin Penny Loafers',
    subtitle: 'Blake-Stitched Leather · Noir',
    category: 'Footwear',
    gender: 'Unisex',
    priceINR: 16900,
    image: '/images/prod-loafers.jpg',
    secondaryImage: '/images/lookbook-01.jpg',
    colors: [
      { name: 'Noir', hex: '#141414' },
      { name: 'Espresso', hex: '#3D2B22' },
    ],
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    fabric: 'Full-Grain Leather',
    fit: 'True to Size',
    origin: 'Hand-lasted in Agra & Marche tannery leather',
    stock: 16,
    isNew: true,
    isFlagship: true,
    description:
      'Low-profile architectural loafer featuring an elongated almond-square toe and stacked leather heel. Blake-stitched construction delivers sleek flexibility while remaining resolable for decades.',
    details: [
      'Italian vegetable-tanned full-grain calfskin upper',
      'Supple unbleached lambskin lining & cork footbed',
      'Blake-stitched leather outsole with discreet rubber forepart',
      'Includes organic cotton travel dust bags & cedar horn',
    ],
    care: 'Condition quarterly with neutral beeswax cream. Store with shoe trees.',
    completeTheOutfitIds: ['nl-trousers-01', 'nl-coat-01', 'nl-bag-01'],
  },
  {
    id: 'nl-bag-01',
    sku: 'NL-AW26-LG-005',
    name: 'Architectural Folded Tote',
    subtitle: 'Full-Grain Saddle Leather · Espresso',
    category: 'Leather Goods',
    gender: 'Unisex',
    priceINR: 22500,
    image: '/images/prod-bag.jpg',
    secondaryImage: '/images/lookbook-02.jpg',
    colors: [
      { name: 'Espresso', hex: '#392A21' },
      { name: 'Obsidian', hex: '#141414' },
      { name: 'Stone Taupe', hex: '#9A9083' },
    ],
    sizes: ['ONE SIZE'],
    fabric: 'Full-Grain Leather',
    fit: 'Structured',
    origin: 'Hand-saddled in Kolkata leather studio',
    stock: 9,
    isLimited: true,
    isFlagship: true,
    description:
      'Built from two uninterrupted panels of 2.2mm vegetable-tanned saddle leather with hand-painted raw edges and zero external hardware. Fits a 16-inch laptop comfortably without losing its sculptural pinch.',
    details: [
      '2.2mm Italian vegetable-tanned full-grain leather',
      'Suede-bonded interior with magnetic hidden clasp',
      'Removable zippered linen-leather organizer pouch',
      'Hand-waxed linen saddle stitching',
    ],
    care: 'Wipe with dry soft cloth. Develops a rich patina with age.',
    completeTheOutfitIds: ['nl-coat-01', 'nl-dress-01', 'nl-loafers-01'],
  },
];

// Programmatically expand to 512 realistic catalog SKUs modeling a large 500+ product fashion store
const ARCHETYPE_TEMPLATES: {
  baseId: string;
  suffixes: string[];
  fabrics: string[];
  fits: string[];
  priceDeltas: number[];
}[] = [
  {
    baseId: 'nl-coat-01',
    suffixes: ['Atelier Edition', 'Belted Trench', 'Raglan Car Coat', 'Peak Lapel Coat', 'Cashmere Blend', 'Longline Duster'],
    fabrics: ['Virgin Wool', 'Merino Cashmere', 'Organic Cotton'],
    fits: ['Oversized', 'Relaxed', 'Tailored'],
    priceDeltas: [0, 2400, -1800, 4200, -3200, 1500],
  },
  {
    baseId: 'nl-blazer-01',
    suffixes: ['Double-Breasted', 'Collarless', 'Boxy Studio', 'Cropped Tailored', 'Evening Shawl', 'Travel Hopsack'],
    fabrics: ['Wool-Silk', 'Virgin Wool', 'Handwoven Linen'],
    fits: ['Relaxed', 'Tailored', 'Boxy'],
    priceDeltas: [-1200, 1800, 900, 3100, -2400, 600],
  },
  {
    baseId: 'nl-shirt-01',
    suffixes: ['Poplin Tunic', 'Oversized Camp', 'Concealed Placket', 'Stand Collar', 'Pleated Front', 'Heavy Oxford'],
    fabrics: ['Handwoven Linen', 'Organic Cotton', 'Mulberry Silk'],
    fits: ['Relaxed', 'Oversized', 'Tailored'],
    priceDeltas: [-900, 400, 1600, -600, 2200, 800],
  },
  {
    baseId: 'nl-trousers-01',
    suffixes: ['Barrel Leg', 'Straight Tailored', 'Drawstring Studio', 'High-Waist Wide', 'Cropped Ankle', 'Flannel Pleat'],
    fabrics: ['Virgin Wool', 'Handwoven Linen', 'Organic Cotton'],
    fits: ['Wide Leg', 'Relaxed', 'Tailored'],
    priceDeltas: [-1400, 800, 1900, -500, 1200, 400],
  },
  {
    baseId: 'nl-knit-01',
    suffixes: ['Mock Neck', 'Cardigan Vest', 'Quarter-Zip', 'Fine Gauge Tee', 'Dropped Shoulder', 'Shawl Cardigan'],
    fabrics: ['Merino Cashmere', 'Organic Cotton', 'Wool-Silk'],
    fits: ['Relaxed', 'Boxy', 'Oversized'],
    priceDeltas: [-3600, 1200, 2800, -1800, 900, 3400],
  },
  {
    baseId: 'nl-dress-01',
    suffixes: ['Column Slip', 'Gathered Waist', 'Pleated Cape', 'Knit Ribbed', 'Wrap Shirt', 'Asymmetric Midi'],
    fabrics: ['Mulberry Silk', 'Handwoven Linen', 'Wool-Silk'],
    fits: ['Fluid', 'Relaxed', 'Tailored'],
    priceDeltas: [-2800, 1900, 3500, -4100, 600, 2200],
  },
  {
    baseId: 'nl-jacket-01',
    suffixes: ['Field Overshirt', 'Minimal Bomber', 'Zip Blouson', 'Waxed Canvas', 'Boxy Work', 'Suede Trim'],
    fabrics: ['Organic Cotton', 'Handwoven Linen', 'Virgin Wool'],
    fits: ['Boxy', 'Relaxed', 'Oversized'],
    priceDeltas: [-1500, 2100, 3900, -800, 1400, 2600],
  },
  {
    baseId: 'nl-loafers-01',
    suffixes: ['Soft Derby', 'Minimal Mule', 'Square Boot', 'Split-Toe', 'Chelsea Ankle', 'Sculpted Runner'],
    fabrics: ['Full-Grain Leather'],
    fits: ['True to Size'],
    priceDeltas: [-1800, 2400, 3800, -900, 1500, 600],
  },
  {
    baseId: 'nl-bag-01',
    suffixes: ['North-South Tote', 'Crossbody Sling', 'Structured Clutch', 'Weekender Duffle', 'Card Folio', 'Sculpted Bucket'],
    fabrics: ['Full-Grain Leather'],
    fits: ['Structured'],
    priceDeltas: [-6500, -9200, 4800, 8400, -12500, -2100],
  },
];

const EXTRA_COLORS: { name: string; hex: string }[][] = [
  [{ name: 'Obsidian', hex: '#141413' }, { name: 'Raw Ivory', hex: '#EFEBE2' }],
  [{ name: 'Stone Taupe', hex: '#9A9083' }, { name: 'Espresso', hex: '#3D2B22' }],
  [{ name: 'Charcoal', hex: '#2F3032' }, { name: 'Warm Sand', hex: '#C7B8A5' }],
  [{ name: 'Slate Mist', hex: '#889094' }, { name: 'Umber', hex: '#6B4F3A' }],
  [{ name: 'Olive Slate', hex: '#5C5F53' }, { name: 'Ecru', hex: '#E4DED3' }],
];

const GENDERS: ('Women' | 'Men' | 'Unisex')[] = ['Women', 'Men', 'Unisex'];
const SEASONS = ['AW26', 'CORE', 'RS26', 'ARC'];

function buildLargeCatalog(): Product[] {
  const catalog: Product[] = [...FLAGSHIP_PRODUCTS];
  let idx = 10;

  while (catalog.length < 512) {
    const t = ARCHETYPE_TEMPLATES[idx % ARCHETYPE_TEMPLATES.length];
    const base = FLAGSHIP_PRODUCTS.find((p) => p.id === t.baseId)!;
    const suffix = t.suffixes[(idx * 3) % t.suffixes.length];
    const fabric = t.fabrics[idx % t.fabrics.length];
    const fit = t.fits[(idx * 7) % t.fits.length];
    const delta = t.priceDeltas[idx % t.priceDeltas.length];
    const season = SEASONS[idx % SEASONS.length];
    const gender = base.category === 'Dresses' ? 'Women' : GENDERS[idx % GENDERS.length];
    const colors = EXTRA_COLORS[idx % EXTRA_COLORS.length];
    const batchNum = Math.floor(idx / 9) + 1;
    const price = Math.max(3800, Math.round((base.priceINR + delta) / 100) * 100);
    const inStock = idx % 17 !== 0;

    catalog.push({
      ...base,
      id: `nl-sku-${idx}`,
      sku: `NL-${season}-${String(idx).padStart(3, '0')}`,
      name: `${suffix} ${base.name.split(' ').slice(-2).join(' ')}`,
      subtitle: `${fabric} · ${colors[0].name} · No. ${String(batchNum).padStart(2, '0')}`,
      gender,
      priceINR: price,
      compareAtINR: idx % 8 === 0 ? Math.round((price * 1.18) / 100) * 100 : undefined,
      colors,
      fabric,
      fit,
      stock: inStock ? (idx % 24) + 3 : 0,
      isNew: season === 'AW26' && idx % 5 === 0,
      isLimited: idx % 13 === 0,
      isArchive: season === 'ARC',
      isFlagship: false,
    });
    idx++;
  }

  return catalog;
}

export const ALL_PRODUCTS: Product[] = buildLargeCatalog();

export const LOOKBOOK_SCENES: LookbookScene[] = [
  {
    id: 'look-01',
    number: 'LOOK 01',
    title: 'Concrete Silence — Evening Tailoring',
    season: 'AW26 / DROP I',
    location: 'Mehrauli Gallery, New Delhi',
    caption:
      'Disciplined wool silhouettes layered over fluid Bhagalpur silk-linen. Click any pin to inspect sizing, fabric weave, or add the full ensemble directly to your bag.',
    image: '/images/lookbook-01.jpg',
    hotspots: [
      { id: 'h1', productId: 'nl-blazer-01', x: 40, y: 39, label: 'Structured Blazer' },
      { id: 'h2', productId: 'nl-shirt-01', x: 49, y: 38, label: 'Band-Collar Shirt' },
      { id: 'h3', productId: 'nl-trousers-01', x: 48, y: 66, label: 'Wide Wool Trousers' },
      { id: 'h4', productId: 'nl-loafers-01', x: 58, y: 90, label: 'Calfskin Loafers' },
    ],
  },
  {
    id: 'look-02',
    number: 'LOOK 02',
    title: 'Sunlit Courtyard — Transitional Form',
    season: 'AW26 / DROP II',
    location: 'Jaipur Sandstone Studio',
    caption:
      'Weightless organic cotton twill, heavyweight merino-cashmere rib, and saddle-stitched leather designed to move smoothly between Indian warmth and cool global transit.',
    image: '/images/lookbook-02.jpg',
    hotspots: [
      { id: 'h5', productId: 'nl-jacket-01', x: 41, y: 40, label: 'Utility Linen Coat' },
      { id: 'h6', productId: 'nl-knit-01', x: 52, y: 36, label: 'Merino-Cashmere Knit' },
      { id: 'h7', productId: 'nl-bag-01', x: 38, y: 70, label: 'Folded Saddle Tote' },
      { id: 'h8', productId: 'nl-trousers-01', x: 56, y: 63, label: 'Ecru Wide Trousers' },
    ],
  },
];

export const ALL_FABRICS = [
  'Virgin Wool',
  'Wool-Silk',
  'Handwoven Linen',
  'Merino Cashmere',
  'Mulberry Silk',
  'Organic Cotton',
  'Full-Grain Leather',
];

export const ALL_FITS = ['Oversized', 'Relaxed', 'Tailored', 'Wide Leg', 'Boxy', 'Fluid', 'Structured', 'True to Size'];
export const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', '28', '30', '32', '34', '36', 'UK 7', 'UK 8', 'UK 9', 'UK 10'];
export const ALL_CATEGORIES = [
  'All',
  'Outerwear',
  'Tailoring',
  'Tops & Knitwear',
  'Trousers',
  'Dresses',
  'Footwear',
  'Leather Goods',
] as const;
