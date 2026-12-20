import React, { useEffect, useMemo, useState } from 'react';
import { Menu, Search, ShoppingBag, Heart, SlidersHorizontal, X } from 'lucide-react';
import type { CartItem, Category, MarketCode, Product } from './types';
import { MARKETS, formatPrice } from './data/markets';
import {
  ALL_CATEGORIES,
  ALL_FABRICS,
  ALL_FITS,
  ALL_PRODUCTS,
  ALL_SIZES,
  FLAGSHIP_PRODUCTS,
  LOOKBOOK_SCENES,
} from './data/catalog';
import { MarqueeRibbon, TextReveal, WordCascade, WordRotate } from './components/TrickleText';
import { InteractiveDotsCanvas, Magnetic, SmoothCursorFollower } from './components/CursifyMotion';
import { CanvasLinenOverlay } from './components/CanvasEffects';
import {
  AnimatedFAQ,
  ArrowFillButton,
  ImmersiveNavOverlay,
  NumberCounter,
  ParallaxStripSlider,
} from './components/HyperiuxUI';
import { LookbookSection } from './components/LookbookSection';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { SearchOverlay } from './components/SearchOverlay';

const ANNOUNCEMENTS = [
  'AW26 Collection Now Live — 512 Curated Pieces',
  'Complimentary Express Shipping · India & 40+ Countries',
  'India: UPI, Razorpay, Cashfree & COD Available',
  'International: DDP Shipping · Duties Transparent',
];

const FAQ_ITEMS = [
  {
    q: 'How does shipping work for India and international orders?',
    a: 'All Indian orders dispatch within 24 hours from our New Delhi studio via express air courier (2–5 business days, free above ₹12,000). International orders to the US, UK, EU, and 40+ destinations ship via DHL Express in 4–7 business days with full tracking and transparent duties.',
  },
  {
    q: 'Which payment methods do you support?',
    a: 'For India (INR), we support Razorpay UPI (Google Pay, PhonePe, Paytm), credit/debit cards, Netbanking, Cashfree wallets/EMI, and Cash on Delivery across 18,000+ pincodes. International shoppers can pay via Visa, Mastercard, Amex, Apple Pay, or PayPal in USD or EUR.',
  },
  {
    q: 'What is your return & exchange policy?',
    a: 'Unworn garments with original tags and garment bags may be exchanged or returned within 14 days of delivery in India and 21 days internationally. Complimentary size exchanges are prioritized for all AW26 tailoring and footwear.',
  },
  {
    q: 'How do I choose the right fit across oversized tailoring?',
    a: 'Most outerwear and blazers are intentionally cut with architectural ease. Take your true size for the intended runway drape, or size down one step for a closer shoulder line. Every product modal includes a detailed CM garment measurement chart.',
  },
];

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export default function App() {
  const [marketCode, setMarketCode] = useState<MarketCode>('IN');
  const [heroLoaded, setHeroLoaded] = useState(false);

  // Navigation & overlay state
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Cart & wishlist state (persisted in localStorage)
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem('nl_cart');
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('nl_wishlist');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  // Catalog filter state (512 SKUs)
  const [category, setCategory] = useState<Category>('All');
  const [genderFilter, setGenderFilter] = useState<'All' | 'Women' | 'Men' | 'Unisex'>('All');
  const [fabricFilter, setFabricFilter] = useState<string>('All');
  const [fitFilter, setFitFilter] = useState<string>('All');
  const [sizeFilter, setSizeFilter] = useState<string>('All');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [maxPriceINR, setMaxPriceINR] = useState(40000);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const market = MARKETS[marketCode];

  useEffect(() => {
    setHeroLoaded(true);
  }, []);

  useEffect(() => {
    localStorage.setItem('nl_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('nl_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    const anyModal = menuOpen || searchOpen || cartOpen || checkoutOpen || Boolean(selectedProduct);
    document.body.classList.toggle('modal-open', anyModal);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setSearchOpen(false);
        setCartOpen(false);
        setCheckoutOpen(false);
        setSelectedProduct(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen, searchOpen, cartOpen, checkoutOpen, selectedProduct]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2600);
  };

  const addToCart = (product: Product, size: string, colorName: string, colorHex: string) => {
    const key = `${product.id}__${colorName}__${size}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          image: product.image,
          color: colorName,
          colorHex,
          size,
          unitPriceINR: product.priceINR,
          quantity: 1,
          fabric: product.fabric,
        },
      ];
    });
    setSelectedProduct(null);
    setCartOpen(true);
    showToast(`Added ${product.name} (${size})`);
  };

  const updateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((it) => (it.key === key ? { ...it, quantity: it.quantity + delta } : it))
        .filter((it) => it.quantity > 0)
    );
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((it) => it.key !== key));
  };

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const resetFilters = () => {
    setCategory('All');
    setGenderFilter('All');
    setFabricFilter('All');
    setFitFilter('All');
    setSizeFilter('All');
    setInStockOnly(false);
    setMaxPriceINR(40000);
    setShowWishlistOnly(false);
    setVisibleCount(12);
  };

  const filteredProducts = useMemo(() => {
    let list = ALL_PRODUCTS.filter((p) => {
      if (showWishlistOnly && !wishlist.includes(p.id)) return false;
      if (category !== 'All' && p.category !== category) return false;
      if (genderFilter !== 'All' && p.gender !== genderFilter) return false;
      if (fabricFilter !== 'All' && p.fabric !== fabricFilter) return false;
      if (fitFilter !== 'All' && p.fit !== fitFilter) return false;
      if (sizeFilter !== 'All' && !p.sizes.includes(sizeFilter)) return false;
      if (inStockOnly && p.stock === 0) return false;
      if (p.priceINR > maxPriceINR) return false;
      return true;
    });

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.priceINR - b.priceINR);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.priceINR - a.priceINR);
    if (sortBy === 'newest') list = [...list].sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    return list;
  }, [category, genderFilter, fabricFilter, fitFilter, sizeFilter, inStockOnly, maxPriceINR, sortBy, showWishlistOnly, wishlist]);

  const activeFilterCount =
    (category !== 'All' ? 1 : 0) +
    (genderFilter !== 'All' ? 1 : 0) +
    (fabricFilter !== 'All' ? 1 : 0) +
    (fitFilter !== 'All' ? 1 : 0) +
    (sizeFilter !== 'All' ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (showWishlistOnly ? 1 : 0) +
    (maxPriceINR < 40000 ? 1 : 0);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const bagCount = cart.reduce((s, it) => s + it.quantity, 0);

  const scrollToSection = (target: string) => {
    if (target.startsWith('cat:')) {
      const cat = target.replace('cat:', '') as Category;
      setCategory(cat);
      setShowWishlistOnly(false);
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Subtle woven linen canvas overlay (canvas-ui) */}
      <CanvasLinenOverlay />

      {/* Custom minimal cursor follower (cursify) */}
      <SmoothCursorFollower />

      {/* Pure-CSS zero-runtime announcement marquee (trickle-ui-kit) */}
      <div className="announcement-bar">
        <MarqueeRibbon items={ANNOUNCEMENTS} />
      </div>

      {/* Header */}
      <header className="site-header">
        <div className="header-left">
          <button className="mobile-menu-trigger" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <Menu size={17} strokeWidth={1.6} />
            <span>Menu</span>
          </button>
          <nav className="desktop-nav" style={{ display: 'flex', gap: '1.25rem' }}>
            <button className="nav-link trickle-underline" onClick={() => scrollToSection('lookbook')}>
              Lookbook
            </button>
            <button className="nav-link trickle-underline" onClick={() => scrollToSection('catalog')}>
              Collection
            </button>
            <button className="nav-link trickle-underline" onClick={() => scrollToSection('cat:Footwear')}>
              Footwear
            </button>
          </nav>
        </div>

        <a
          href="#top"
          className="brand-mark"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          NOIR <span className="brand-amp">&amp;</span> LOOM
        </a>

        <div className="header-right">
          <select
            className="market-select market-select-desktop"
            aria-label="Select shipping market and currency"
            value={marketCode}
            onChange={(e) => {
              setMarketCode(e.target.value as MarketCode);
              showToast(`Switched market to ${MARKETS[e.target.value as MarketCode].label}`);
            }}
          >
            <option value="IN">IN · ₹ INR</option>
            <option value="US">US · $ USD</option>
            <option value="EU">EU · € EUR</option>
          </select>

          <button className="icon-btn" onClick={() => setSearchOpen(true)} aria-label="Search">
            <Search size={16} strokeWidth={1.6} />
          </button>

          <button
            className="icon-btn"
            onClick={() => {
              setShowWishlistOnly((v) => !v);
              document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
            }}
            aria-label="Wishlist"
          >
            <Heart
              size={16}
              strokeWidth={1.6}
              fill={showWishlistOnly ? 'var(--accent)' : 'none'}
              color={showWishlistOnly ? 'var(--accent)' : 'currentColor'}
            />
            {wishlist.length > 0 && <span className="count-pill">{wishlist.length}</span>}
          </button>

          <button className="icon-btn" onClick={() => setCartOpen(true)} aria-label="Open bag">
            <ShoppingBag size={16} strokeWidth={1.6} />
            <span className="count-pill">{bagCount}</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main id="top">
        {/* Hero Section */}
        <section className="hero">
          <div className={`hero-media ${heroLoaded ? 'is-loaded' : ''}`}>
            <img src="/images/hero-editorial.jpg" alt="NOIR & LOOM AW26 Editorial Campaign" />
            <div className="hero-scrim" />
          </div>

          <div className="hero-content">
            <div className="hero-kicker">
              AW26 Collection · <WordRotate words={['Architectural Tailoring', 'Handwoven Linen', 'Everyday Silhouettes']} />
            </div>
            <h1 className="hero-title">
              <WordCascade text="Quiet form" delay={80} step={85} />
              <br />
              <em>
                <TextReveal delay={260}>built to endure.</TextReveal>
              </em>
            </h1>
            <p className="hero-subtitle">
              Sculpted wool coats, Bhagalpur handwoven linens, and Blake-stitched calfskin footwear.
              Designed in New Delhi for wardrobes across India and 40+ countries.
            </p>
            <div className="hero-actions">
              <Magnetic>
                <ArrowFillButton variant="light" onClick={() => scrollToSection('lookbook')}>
                  Shop the Look
                </ArrowFillButton>
              </Magnetic>
              <button
                onClick={() => scrollToSection('catalog')}
                className="trickle-underline"
                style={{
                  color: '#faf9f7',
                  fontSize: 11,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  padding: '8px 4px',
                }}
              >
                Explore 512 Pieces →
              </button>
            </div>
          </div>

          <div className="hero-meta-strip">
            <span>New Delhi · Jaipur · Worldwide</span>
            <span>Active Market: {market.label}</span>
          </div>
        </section>

        {/* Editorial Manifesto Strip with Interactive Dots (cursify) + Counters (hyperiux) */}
        <section className="section-tight manifesto-band">
          <InteractiveDotsCanvas />
          <div className="manifesto-inner">
            <p className="manifesto-quote">
              Garments conceived as <em>quiet architecture</em> — balancing tactile Indian craft,
              unhurried Italian wool mills, and modern global proportion.
            </p>
            <div className="manifesto-stats">
              <div>
                <div className="stat-value">
                  <NumberCounter target={512} />
                </div>
                <div className="stat-label">Catalog SKUs</div>
              </div>
              <div>
                <div className="stat-value">
                  <NumberCounter target={40} suffix="+" />
                </div>
                <div className="stat-label">Countries</div>
              </div>
              <div>
                <div className="stat-value">
                  <NumberCounter target={24} suffix="h" />
                </div>
                <div className="stat-label">Dispatch</div>
              </div>
            </div>
          </div>
        </section>

        {/* Priority Feature: Interactive Shop-the-Look Lookbook */}
        <LookbookSection
          scenes={LOOKBOOK_SCENES}
          products={ALL_PRODUCTS}
          market={market}
          onAddToCart={addToCart}
          onOpenProduct={setSelectedProduct}
        />

        {/* Parallax Editorial Strip Slider (hyperiux-components) */}
        <ParallaxStripSlider
          products={FLAGSHIP_PRODUCTS}
          market={market}
          onSelect={setSelectedProduct}
        />

        {/* Full 512-SKU Faceted Catalog Browser */}
        <section id="catalog" className="section">
          <div className="section-header">
            <div>
              <span className="eyebrow">
                {showWishlistOnly ? 'Saved Items' : 'Complete Index — Faceted Search & Filtering'}
              </span>
              <h2 className="section-title">
                {showWishlistOnly ? (
                  <>
                    Your <em>Wishlist</em>
                  </>
                ) : (
                  <>
                    The <em>Collection</em>
                  </>
                )}
              </h2>
            </div>
            <p className="section-lead">
              Filter across <strong>{ALL_PRODUCTS.length}</strong> catalog pieces by category, size,
              fabric, fit, price, and availability — priced live in <strong>{market.currency}</strong>.
            </p>
          </div>

          {/* Toolbar */}
          <div className="catalog-toolbar">
            <div className="category-pills">
              {ALL_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className={`cat-pill ${category === cat ? 'active' : ''}`}
                  onClick={() => {
                    setCategory(cat);
                    setVisibleCount(12);
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="toolbar-controls">
              <span className="catalog-count">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
              </span>
              <button
                className={`filter-toggle-btn ${filtersOpen ? 'active' : ''}`}
                onClick={() => setFiltersOpen((v) => !v)}
              >
                <SlidersHorizontal size={13} />
                Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
              </button>
              <select
                className="market-select"
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
              >
                <option value="featured">Sort: Featured</option>
                <option value="newest">Sort: New Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Expandable Faceted Filter Drawer */}
          {filtersOpen && (
            <div className="facet-panel">
              <div>
                <h4 className="facet-group-title">Department</h4>
                <div className="facet-options">
                  {(['All', 'Women', 'Men', 'Unisex'] as const).map((g) => (
                    <button
                      key={g}
                      className={`facet-chip ${genderFilter === g ? 'active' : ''}`}
                      onClick={() => setGenderFilter(g)}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="facet-group-title">Fabric</h4>
                <div className="facet-options">
                  <button
                    className={`facet-chip ${fabricFilter === 'All' ? 'active' : ''}`}
                    onClick={() => setFabricFilter('All')}
                  >
                    All
                  </button>
                  {ALL_FABRICS.map((f) => (
                    <button
                      key={f}
                      className={`facet-chip ${fabricFilter === f ? 'active' : ''}`}
                      onClick={() => setFabricFilter(f)}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="facet-group-title">Fit</h4>
                <div className="facet-options">
                  <button
                    className={`facet-chip ${fitFilter === 'All' ? 'active' : ''}`}
                    onClick={() => setFitFilter('All')}
                  >
                    All
                  </button>
                  {ALL_FITS.map((f) => (
                    <button
                      key={f}
                      className={`facet-chip ${fitFilter === f ? 'active' : ''}`}
                      onClick={() => setFitFilter(f)}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="facet-group-title">Size</h4>
                <div className="facet-options">
                  <button
                    className={`facet-chip ${sizeFilter === 'All' ? 'active' : ''}`}
                    onClick={() => setSizeFilter('All')}
                  >
                    All
                  </button>
                  {ALL_SIZES.map((s) => (
                    <button
                      key={s}
                      className={`facet-chip ${sizeFilter === s ? 'active' : ''}`}
                      onClick={() => setSizeFilter(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="facet-group-title">
                  Max Price: <strong style={{ color: 'var(--ink)' }}>{formatPrice(maxPriceINR, market)}</strong>
                </h4>
                <input
                  type="range"
                  min={5000}
                  max={40000}
                  step={1000}
                  value={maxPriceINR}
                  onChange={(e) => setMaxPriceINR(Number(e.target.value))}
                  className="price-range-input"
                />
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, fontSize: 12, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                  />
                  In stock only
                </label>
              </div>
            </div>
          )}

          {/* Active Filters Chips */}
          {activeFilterCount > 0 && (
            <div className="active-filters-bar">
              {category !== 'All' && (
                <button className="active-filter-tag" onClick={() => setCategory('All')}>
                  {category} <X size={11} />
                </button>
              )}
              {genderFilter !== 'All' && (
                <button className="active-filter-tag" onClick={() => setGenderFilter('All')}>
                  {genderFilter} <X size={11} />
                </button>
              )}
              {fabricFilter !== 'All' && (
                <button className="active-filter-tag" onClick={() => setFabricFilter('All')}>
                  {fabricFilter} <X size={11} />
                </button>
              )}
              {fitFilter !== 'All' && (
                <button className="active-filter-tag" onClick={() => setFitFilter('All')}>
                  {fitFilter} <X size={11} />
                </button>
              )}
              {sizeFilter !== 'All' && (
                <button className="active-filter-tag" onClick={() => setSizeFilter('All')}>
                  Size {sizeFilter} <X size={11} />
                </button>
              )}
              {inStockOnly && (
                <button className="active-filter-tag" onClick={() => setInStockOnly(false)}>
                  In Stock <X size={11} />
                </button>
              )}
              {showWishlistOnly && (
                <button className="active-filter-tag" onClick={() => setShowWishlistOnly(false)}>
                  Wishlist Only <X size={11} />
                </button>
              )}
              {maxPriceINR < 40000 && (
                <button className="active-filter-tag" onClick={() => setMaxPriceINR(40000)}>
                  Under {formatPrice(maxPriceINR, market)} <X size={11} />
                </button>
              )}
              <button
                onClick={resetFilters}
                className="trickle-underline"
                style={{ fontSize: 10.5, fontFamily: 'var(--font-mono)', marginLeft: 6, textTransform: 'uppercase' }}
              >
                Clear All
              </button>
            </div>
          )}

          {/* Product Grid */}
          {visibleProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem', background: 'var(--surface)', border: '1px solid var(--line)' }}>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', margin: '0 0 0.5rem' }}>
                No pieces match those filters
              </p>
              <p style={{ color: 'var(--ink-muted)', marginBottom: '1.5rem' }}>
                Try widening your fabric, size, or price filter.
              </p>
              <ArrowFillButton variant="outline" onClick={resetFilters}>
                Reset Filters
              </ArrowFillButton>
            </div>
          ) : (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  market={market}
                  wishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={toggleWishlist}
                  onOpen={setSelectedProduct}
                  onQuickAdd={addToCart}
                />
              ))}
            </div>
          )}

          {/* Pagination / Load More */}
          {filteredProducts.length > 0 && (
            <div className="pagination-bar">
              <div className="catalog-count">
                Showing {visibleProducts.length} of {filteredProducts.length} pieces
              </div>
              <div className="load-progress">
                <div
                  className="load-progress-fill"
                  style={{ width: `${(visibleProducts.length / filteredProducts.length) * 100}%` }}
                />
              </div>
              {visibleCount < filteredProducts.length && (
                <ArrowFillButton
                  variant="outline"
                  onClick={() => setVisibleCount((c) => c + 12)}
                >
                  Load 12 More Pieces
                </ArrowFillButton>
              )}
            </div>
          )}
        </section>

        {/* Shipping, Payments & Care FAQ (hyperiux AnimatedFAQ) */}
        <section id="faq" className="section faq-section">
          <div className="faq-grid">
            <div>
              <span className="eyebrow">Client Services — India &amp; Global</span>
              <h2 className="section-title">
                Logistics, <em>Duties</em> &amp; Care
              </h2>
              <p className="section-lead" style={{ marginTop: '1rem' }}>
                Seamless multi-market fulfillment from our New Delhi studio with Razorpay UPI,
                Cashfree, COD, and international DHL Express checkout.
              </p>
            </div>
            <AnimatedFAQ items={FAQ_ITEMS} />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <div className="brand-mark" style={{ color: '#faf9f7', marginBottom: '1rem' }}>
              NOIR <span className="brand-amp">&amp;</span> LOOM
            </div>
            <p style={{ color: '#b5b0a6', maxWidth: 320, fontSize: 13, margin: '0 0 1.25rem' }}>
              Architectural apparel, handwoven linen, and sculpted leather objects crafted between
              India and Italian textile mills.
            </p>
            <select
              className="market-select"
              style={{ color: '#faf9f7', borderColor: 'rgba(250,249,247,0.3)' }}
              aria-label="Footer market switcher"
              value={marketCode}
              onChange={(e) => setMarketCode(e.target.value as MarketCode)}
            >
              <option value="IN" style={{ color: 'var(--ink)', background: 'var(--surface)' }}>India — INR (₹)</option>
              <option value="US" style={{ color: 'var(--ink)', background: 'var(--surface)' }}>United States — USD ($)</option>
              <option value="EU" style={{ color: 'var(--ink)', background: 'var(--surface)' }}>Europe — EUR (€)</option>
            </select>
          </div>

          <div>
            <h4 className="footer-heading">Shop</h4>
            <ul className="footer-links">
              <li><button onClick={() => scrollToSection('lookbook')}>Shop-the-Look</button></li>
              <li><button onClick={() => scrollToSection('cat:Outerwear')}>Outerwear</button></li>
              <li><button onClick={() => scrollToSection('cat:Tailoring')}>Tailoring</button></li>
              <li><button onClick={() => scrollToSection('cat:Footwear')}>Footwear</button></li>
              <li><button onClick={() => scrollToSection('cat:Leather Goods')}>Leather Goods</button></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Markets &amp; Pay</h4>
            <ul className="footer-links">
              <li>India — Razorpay / UPI / COD</li>
              <li>United States — USD Cards</li>
              <li>Europe — DDP VAT Prepaid</li>
              <li>DHL Express Worldwide</li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Private Client</h4>
            <ul className="footer-links">
              <li>Mehrauli Flagship, New Delhi</li>
              <li>studio@noirandloom.example</li>
              <li>Mon–Sat · 10:00–19:00 IST</li>
              <li><button onClick={() => scrollToSection('faq')}>Shipping &amp; Returns</button></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 NOIR &amp; LOOM. Built with Vite + React + TypeScript.</span>
          <span>Powered by patterns from cursify · canvas-ui · trickle-ui-kit · hyperiux</span>
        </div>
      </footer>

      {/* Overlays & Modals */}
      <ImmersiveNavOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigate={scrollToSection}
      />

      <SearchOverlay
        open={searchOpen}
        products={ALL_PRODUCTS}
        market={market}
        onClose={() => setSearchOpen(false)}
        onSelect={setSelectedProduct}
      />

      <ProductDetailModal
        product={selectedProduct}
        allProducts={ALL_PRODUCTS}
        market={market}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
        onSelectProduct={setSelectedProduct}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        market={market}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateQty}
        onRemove={removeFromCart}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        open={checkoutOpen}
        items={cart}
        market={market}
        onClose={() => setCheckoutOpen(false)}
        onOrderPlaced={() => setCart([])}
      />

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
