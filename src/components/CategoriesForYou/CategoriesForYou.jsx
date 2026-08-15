'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './CategoriesForYou.module.css';

const filterCategories = [
  { id: 'all', name: 'All Categories' },
  { id: 'mobiles', name: 'Mobiles', parent: 'Mobiles & Tablets', isSub: true, active: true },
  { id: 'powerbanks', name: 'Power Bank Skins', parent: 'Mobiles & Tablets', isSub: true },
  { id: 'tablets', name: 'Tablets', parent: 'Mobiles & Tablets', isSub: true },
  { id: 'accessories', name: 'Mobile Accessories', parent: 'Mobiles & Tablets', isSub: true },
  { id: 'beauty', name: 'Health & Beauty' },
  { id: 'fashion', name: 'Womens Fashion' },
];

const priceRanges = [
  { id: 'p1', label: '100 - 999 BDT', count: 293, min: 100, max: 999 },
  { id: 'p2', label: '1000 - 1999 BDT', count: 293, min: 1000, max: 1999 },
  { id: 'p3', label: '2000 - 2999 BDT', count: 293, min: 2000, max: 2999 },
  { id: 'p4', label: '3000+ BDT', count: 180, min: 3000, max: 100000 },
];

const brandFilters = ['Apple', 'Samsung', 'LG', 'Xiaomi', 'Sony', 'Moto', 'Google', 'DullyMart'];

const superDealsProducts = [
  {
    id: 1,
    name: 'Google Pixel 2 XL White 128GB 4G LTE',
    category: 'Mobile',
    price: 3042,
    oldPrice: 3202,
    discount: '5% OFF',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600',
    slug: 'smartphone-x',
    brand: 'Google'
  },
  {
    id: 2,
    name: 'P20 Pro Dual SIM Twilight 128GB 4G LTE',
    category: 'Mobile',
    price: 2849,
    oldPrice: 2999,
    discount: '5% OFF',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600',
    slug: 'smartphone-x',
    brand: 'Xiaomi'
  },
  {
    id: 3,
    name: 'iPhone X With FaceTime Silver 64GB 4G LTE',
    category: 'Mobile',
    price: 3899,
    oldPrice: 4599,
    discount: '16% OFF',
    image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600',
    slug: 'smartphone-x',
    brand: 'Apple'
  },
  {
    id: 4,
    name: 'Samsung Galaxy S20 Ultra 128GB Cloud White',
    category: 'Mobile',
    price: 3042,
    oldPrice: 3202,
    discount: '5% OFF',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600',
    slug: 'smartphone-x',
    brand: 'Samsung'
  },
  {
    id: 5,
    name: 'Sony Pro Noise Cancelling Wireless Earbuds',
    category: 'Audio',
    price: 8500,
    oldPrice: 9900,
    discount: '14% OFF',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600',
    slug: 'pro-buds',
    brand: 'Sony'
  },
  {
    id: 6,
    name: 'Classic Aviator Polarized Sunglasses',
    category: 'Accessories',
    price: 2100,
    oldPrice: 2500,
    discount: '16% OFF',
    image: 'https://images.unsplash.com/photo-1513073114158-9f121e707dc3?w=600',
    slug: 'classic-aviator',
    brand: 'Apple'
  },
  {
    id: 7,
    name: 'Vitamin C Daily Glowing Skin Serum',
    category: 'Beauty',
    price: 1800,
    oldPrice: 2200,
    discount: '18% OFF',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600',
    slug: 'vitamin-c-daily',
    brand: 'DullyMart'
  },
  {
    id: 8,
    name: 'Premium Silk Saree Traditional Festive Edition',
    category: 'Fashion',
    price: 12500,
    oldPrice: 14500,
    discount: '13% OFF',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600',
    slug: 'silk-saree-premium',
    brand: 'DullyMart'
  }
];

export default function CategoriesForYou() {
  const [activeCategory, setActiveCategory] = useState('mobiles');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const visibleCards = 4;
  const maxSlide = Math.max(0, superDealsProducts.length - visibleCards);

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev >= maxSlide ? 0 : prev + 1));
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev <= 0 ? maxSlide : prev - 1));
  };

  const handleBrandToggle = (brand) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(selectedBrands.filter((b) => b !== brand));
    } else {
      setSelectedBrands([...selectedBrands, brand]);
    }
  };

  return (
    <section className={styles.categoriesSection}>
      <div className={styles.container}>
        <div className={styles.mainLayout}>
          {/* Left Sidebar Filters */}
          <aside className={styles.sidebar}>
            <div className={styles.filterGroup}>
              <h3 className={styles.filterTitle}>FILTERS</h3>
            </div>

            {/* Category Filter */}
            <div className={styles.filterGroup}>
              <h4 className={styles.sectionHeader}>CATEGORY</h4>
              <ul className={styles.categoryList}>
                <li className={styles.parentCat}>Mobiles & Tablets</li>
                {filterCategories.filter(c => c.isSub).map((cat) => (
                  <li 
                    key={cat.id} 
                    className={`${styles.subCat} ${activeCategory === cat.id ? styles.activeSubCat : ''}`}
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    {cat.name}
                  </li>
                ))}
              </ul>
            </div>

            {/* Price Filter Accordion */}
            <div className={styles.filterGroup}>
              <div className={styles.accordionHeader}>
                <h4 className={styles.sectionHeader}>PRICE</h4>
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                  <path d="M1 1L6 6L11 1" stroke="#666" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <ul className={styles.checkboxList}>
                {priceRanges.map((pr) => (
                  <li key={pr.id} className={styles.checkboxItem}>
                    <label className={styles.checkboxLabel}>
                      <input 
                        type="checkbox" 
                        checked={selectedPrice === pr.id}
                        onChange={() => setSelectedPrice(selectedPrice === pr.id ? null : pr.id)}
                      />
                      <span>{pr.label}</span>
                    </label>
                    <span className={styles.count}>[{pr.count}]</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Brand Filter Accordion */}
            <div className={styles.filterGroup}>
              <div className={styles.accordionHeader}>
                <h4 className={styles.sectionHeader}>BRAND</h4>
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                  <path d="M1 1L6 6L11 1" stroke="#666" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <ul className={styles.checkboxList}>
                {brandFilters.map((brand) => (
                  <li key={brand} className={styles.checkboxItem}>
                    <label className={styles.checkboxLabel}>
                      <input 
                        type="checkbox" 
                        checked={selectedBrands.includes(brand)}
                        onChange={() => handleBrandToggle(brand)}
                      />
                      <span>{brand}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Right Main Content */}
          <main className={styles.contentArea}>
            {/* Top Promo Banner */}
            <div className={styles.promoBanner}>
              <div className={styles.promoImageContainer}>
                <img 
                  src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800" 
                  alt="Redmi Note 5 Pro" 
                  className={styles.bannerMockupImg}
                />
              </div>
              <div className={styles.promoTextContainer}>
                <h2 className={styles.promoHeading}>Redmi Note 5 Pro</h2>
                <p className={styles.promoSubheading}>
                  The phone was originally released in India last month
                </p>
                <Link href="/shop" className={styles.buyNowBtn}>
                  BUY NOW
                </Link>
              </div>
            </div>

            {/* Super Deals Slider Section */}
            <div className={styles.superDealsSection}>
              <div className={styles.dealsHeader}>
                <h3 className={styles.dealsTitle}>SUPER DEALS</h3>
                <Link href="/shop" className={styles.viewAllBtn}>
                  VIEW ALL
                </Link>
              </div>

              {/* Deals Carousel Track */}
              <div className={styles.dealsCarouselWrapper}>
                <button 
                  className={`${styles.navBtn} ${styles.prevBtn}`}
                  onClick={handlePrevSlide}
                  aria-label="Previous Deal"
                >
                  <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
                    <path d="M8.5 15L1.5 8L8.5 1" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                <div className={styles.dealsViewport}>
                  <div 
                    className={styles.dealsTrack}
                    style={{ transform: `translateX(-${currentSlide * (100 / visibleCards)}%)` }}
                  >
                    {superDealsProducts.map((item) => (
                      <div key={item.id} className={styles.dealCardSlide}>
                        <div className={styles.productCard}>
                          <Link href={`/product/${item.slug}`} className={styles.cardImageLink}>
                            <div className={styles.cardImageBox}>
                              <img 
                                src={item.image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"} 
                                alt={item.name} 
                                className={styles.cardImg}
                                onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"; }}
                              />
                            </div>
                          </Link>

                          <div className={styles.cardContent}>
                            <Link href={`/product/${item.slug}`} className={styles.cardTitleLink}>
                              <h4 className={styles.cardTitle}>{item.name}</h4>
                            </Link>
                            <span className={styles.cardCategory}>{item.category}</span>

                            <div className={styles.priceContainer}>
                              <div className={styles.priceRow}>
                                <span className={styles.currentPrice}>
                                  BDT {item.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                </span>
                              </div>
                              {item.oldPrice && (
                                <div className={styles.discountRow}>
                                  <span className={styles.oldPrice}>
                                    BDT {item.oldPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                  </span>
                                  {item.discount && (
                                    <span className={styles.discountBadge}>{item.discount}</span>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  className={`${styles.navBtn} ${styles.nextBtn}`}
                  onClick={handleNextSlide}
                  aria-label="Next Deal"
                >
                  <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
                    <path d="M1.5 1L8.5 8L1.5 15" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </section>
  );
}
