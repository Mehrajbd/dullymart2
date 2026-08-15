'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import styles from './MostPreferredCarousel.module.css';

const defaultProducts = [
  {
    id: 'mp-1',
    name: 'RedOne Aqua Gel Wax Black',
    slug: 'redone-black-gel-wax',
    category: 'Hair Care',
    price: 1250,
    originalPrice: 1500,
    image: '/hero-products/wax-black.png',
    rating: 4.9,
    badge: 'Best Seller'
  },
  {
    id: 'mp-2',
    name: 'RedOne Matte Hair Wax White',
    slug: 'redone-matte-white',
    category: 'Hair Care',
    price: 1200,
    originalPrice: 1450,
    image: '/hero-products/wax-silver.png',
    rating: 4.8,
    badge: 'Popular'
  },
  {
    id: 'mp-3',
    name: 'RedOne Spider Hair Wax Red',
    slug: 'redone-spider-red',
    category: 'Hair Care',
    price: 1300,
    originalPrice: 1600,
    image: '/hero-products/wax-red.png',
    rating: 4.9,
    badge: 'Hot'
  },
  {
    id: 'mp-4',
    name: 'RedOne Spider Hair Wax Blue',
    slug: 'redone-spider-blue',
    category: 'Hair Care',
    price: 1290,
    originalPrice: 1550,
    image: '/hero-products/wax-blue.png',
    rating: 4.7,
    badge: 'Trending'
  },
  {
    id: 'mp-5',
    name: 'RedOne Quicksilver Wax Gold',
    slug: 'redone-quicksilver-gold',
    category: 'Hair Care',
    price: 1350,
    originalPrice: 1650,
    image: '/hero-products/wax-gold.png',
    rating: 5.0,
    badge: 'Premium'
  },
  {
    id: 'mp-6',
    name: 'Pro Noise Cancelling Buds',
    slug: 'pro-buds',
    category: 'Electronics',
    price: 8500,
    originalPrice: 9900,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600',
    rating: 4.9,
    badge: 'Top Rated'
  },
  {
    id: 'mp-7',
    name: 'Classic Aviator Sunglasses',
    slug: 'classic-aviator',
    category: 'Eyewear',
    price: 2100,
    originalPrice: 2500,
    image: 'https://images.unsplash.com/photo-1513073114158-9f121e707dc3?w=600',
    rating: 4.8,
    badge: 'Sale'
  },
  {
    id: 'mp-8',
    name: 'Vitamin C Daily Serum',
    slug: 'vitamin-c-daily',
    category: 'Skin Care',
    price: 1800,
    originalPrice: 2200,
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600',
    rating: 4.9,
    badge: 'Featured'
  }
];

export default function MostPreferredCarousel({ products = defaultProducts }) {
  const list = products && products.length >= 5 ? products : defaultProducts;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Maximum index so 5 products remain visible
  const itemsPerPage = 5;
  const maxIndex = Math.max(0, list.length - itemsPerPage);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  useEffect(() => {
    if (!isPaused) {
      const timer = setInterval(() => {
        handleNext();
      }, 3500);
      return () => clearInterval(timer);
    }
  }, [isPaused, maxIndex]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) {
      handleNext();
    }
    if (touchEndX.current - touchStartX.current > 50) {
      handlePrev();
    }
  };

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>Most Preferred</h2>
      </div>

      <div 
        className={styles.carouselWrapper}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Navigation Arrow Left */}
        <button 
          className={`${styles.navBtn} ${styles.prevBtn}`}
          onClick={handlePrev}
          aria-label="Previous"
        >
          <svg width="14" height="24" viewBox="0 0 10 18" fill="none">
            <path d="M9 1L1 9L9 17" stroke="#ccc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* Carousel Window */}
        <div className={styles.viewport}>
          <div 
            className={styles.track}
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)`
            }}
          >
            {list.map((item) => (
              <div key={item.id} className={styles.slide}>
                <div className={styles.card}>
                  <Link href={`/product/${item.slug}`} className={styles.imageLink}>
                    <div className={styles.imageBox}>
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className={styles.productImg}
                      />
                    </div>
                  </Link>
                  <div className={styles.cardBody}>
                    <span className={styles.category}>{item.category}</span>
                    <Link href={`/product/${item.slug}`} className={styles.productNameLink}>
                      <h3 className={styles.productName}>{item.name}</h3>
                    </Link>
                    <div className={styles.priceRow}>
                      <span className={styles.price}>৳ {item.price.toLocaleString()}</span>
                      {item.originalPrice && (
                        <span className={styles.oldPrice}>৳ {item.originalPrice.toLocaleString()}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Arrow Right */}
        <button 
          className={`${styles.navBtn} ${styles.nextBtn}`}
          onClick={handleNext}
          aria-label="Next"
        >
          <svg width="14" height="24" viewBox="0 0 10 18" fill="none">
            <path d="M1 1L9 9L1 17" stroke="#ccc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Bullet Dots Pagination */}
      <div className={styles.paginationDots}>
        {Array.from({ length: maxIndex + 1 }).map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${index === currentIndex ? styles.activeDot : ''}`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
