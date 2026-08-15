'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import styles from './MostPreferredHeroSlider.module.css';

const sliderProducts = [
  {
    id: 'p1',
    name: 'RedOne Aqua Hair Wax Black',
    price: '৳ 1,250',
    image: '/hero-products/wax-black.png',
    slug: 'redone-black-gel-wax'
  },
  {
    id: 'p2',
    name: 'RedOne Matte Hair Wax White',
    price: '৳ 1,200',
    image: '/hero-products/wax-silver.png',
    slug: 'redone-matte-white'
  },
  {
    id: 'p3',
    name: 'RedOne Spider Hair Wax Red',
    price: '৳ 1,300',
    image: '/hero-products/wax-red.png',
    slug: 'redone-spider-red'
  },
  {
    id: 'p4',
    name: 'RedOne Spider Hair Wax Blue',
    price: '৳ 1,290',
    image: '/hero-products/wax-blue.png',
    slug: 'redone-spider-blue'
  },
  {
    id: 'p5',
    name: 'RedOne Quicksilver Wax Gold',
    price: '৳ 1,350',
    image: '/hero-products/wax-gold.png',
    slug: 'redone-quicksilver-gold'
  },
  {
    id: 'p6',
    name: 'Pro Noise Cancelling Earbuds',
    price: '৳ 8,500',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600',
    slug: 'pro-buds'
  },
  {
    id: 'p7',
    name: 'Classic Aviator Sunglasses',
    price: '৳ 2,100',
    image: 'https://images.unsplash.com/photo-1513073114158-9f121e707dc3?w=600',
    slug: 'classic-aviator'
  },
  {
    id: 'p8',
    name: 'Vitamin C Daily Serum',
    price: '৳ 1,800',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600',
    slug: 'vitamin-c-daily'
  },
  {
    id: 'p9',
    name: 'Silk Saree Premium',
    price: '৳ 12,500',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600',
    slug: 'silk-saree-premium'
  },
  {
    id: 'p10',
    name: 'Smartphone X Ultra',
    price: '৳ 45,000',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600',
    slug: 'smartphone-x'
  },
  {
    id: 'p11',
    name: 'Embroidered Kurta Blue',
    price: '৳ 3,500',
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600',
    slug: 'embroidered-kurta-blue'
  },
  {
    id: 'p12',
    name: 'Retro Cat Eye Sunglasses',
    price: '৳ 1,800',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600',
    slug: 'retro-cat-eye'
  },
  {
    id: 'p13',
    name: 'Moisturizing Skin Cream',
    price: '৳ 1,200',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600',
    slug: 'moisturizing-cream-pro'
  },
  {
    id: 'p14',
    name: 'Coastal Clouds Menthol Salt',
    price: '৳ 1,149',
    image: 'https://images.unsplash.com/photo-1621252179027-94459d278660?w=600',
    slug: 'coastal-clouds-menthol-salt'
  }
];

export default function MostPreferredHeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const visibleCount = 5;
  const maxIndex = Math.max(0, sliderProducts.length - visibleCount);

  // Automatic smooth sliding interval
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 2800);

    return () => clearInterval(interval);
  }, [isHovered, maxIndex]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 40) {
      // swipe left
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    } else if (diff < -40) {
      // swipe right
      setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
    }
  };

  return (
    <section className={styles.sliderSection}>
      <div className={styles.header}>
        <h2 className={styles.title}>Most Preferred</h2>
      </div>

      <div
        className={styles.sliderContainer}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className={styles.viewport}>
          <div
            className={styles.track}
            style={{
              transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`
            }}
          >
            {sliderProducts.map((product) => (
              <div key={product.id} className={styles.slideItem}>
                <Link href={`/product/${product.slug}`} className={styles.productCard}>
                  <div className={styles.imageWrapper}>
                    <img
                      src={product.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"}
                      alt={product.name}
                      className={styles.productImg}
                      onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"; }}
                    />
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pagination Dots Matching RedOne Screenshot (around 10-14 dots) */}
      <div className={styles.dotsRow}>
        {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
          <button
            key={idx}
            className={`${styles.dot} ${idx === currentIndex ? styles.activeDot : ''}`}
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
