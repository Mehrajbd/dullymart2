'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import styles from './HeroCarousel.module.css';

const carouselItems = [
  {
    id: 'wax-black',
    title: 'REDONE BLACK FULL FORCE',
    subtitle: 'Maximum Control Aqua Gel Wax',
    category: 'Hair Styling',
    price: '৳ 1,250',
    image: '/hero-products/wax-black.png',
    badge: 'Best Seller',
    color: '#1a1a1a',
    glowColor: 'rgba(30, 30, 30, 0.4)',
    slug: 'redone-black-gel-wax'
  },
  {
    id: 'wax-gold',
    title: 'REDONE QUICKSILVER GOLD',
    subtitle: 'Ultra Hold Aqua Hair Wax',
    category: 'Hair Styling',
    price: '৳ 1,350',
    image: '/hero-products/wax-gold.png',
    badge: 'Premium',
    color: '#d4af37',
    glowColor: 'rgba(212, 175, 55, 0.4)',
    slug: 'redone-quicksilver-gold'
  },
  {
    id: 'wax-blue',
    title: 'REDONE SPIDER BLUE',
    subtitle: 'Shine & Control Web Wax',
    category: 'Hair Styling',
    price: '৳ 1,290',
    image: '/hero-products/wax-blue.png',
    badge: 'Trending',
    color: '#0066cc',
    glowColor: 'rgba(0, 102, 204, 0.4)',
    slug: 'redone-spider-blue'
  },
  {
    id: 'wax-silver',
    title: 'REDONE MATTE WHITE',
    subtitle: 'Natural Matte Finish Hair Wax',
    category: 'Hair Styling',
    price: '৳ 1,200',
    image: '/hero-products/wax-silver.png',
    badge: 'New',
    color: '#6c757d',
    glowColor: 'rgba(108, 117, 125, 0.3)',
    slug: 'redone-matte-white'
  },
  {
    id: 'wax-red',
    title: 'REDONE SPIDER PASSIONATE',
    subtitle: 'Maximum Hold Red Hair Wax',
    category: 'Hair Styling',
    price: '৳ 1,300',
    image: '/hero-products/wax-red.png',
    badge: 'Hot Deal',
    color: '#cc0000',
    glowColor: 'rgba(204, 0, 0, 0.4)',
    slug: 'redone-spider-red'
  }
];

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(2); // Start at index 2 (center)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayRef = useRef(null);

  const totalItems = carouselItems.length;

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalItems);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalItems) % totalItems);
  };

  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(() => {
        handleNext();
      }, 3500);
    }
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isAutoPlaying, activeIndex]);

  const activeItem = carouselItems[activeIndex];

  // Calculate relative offset (-2, -1, 0, 1, 2)
  const getItemOffset = (index) => {
    let offset = index - activeIndex;
    if (offset < -Math.floor(totalItems / 2)) offset += totalItems;
    if (offset > Math.floor(totalItems / 2)) offset -= totalItems;
    return offset;
  };

  return (
    <section className={styles.heroSection}>
      <div className={styles.heroHeader}>
        <span className={styles.subHeading}>FEATURED SELECTION</span>
        <h1 className={styles.mainTitle}>Most Preferred</h1>
        <p className={styles.heroDescription}>
          Discover the top-rated professional hair styling & grooming collection for maximum control and shine.
        </p>
      </div>

      <div 
        className={styles.carouselContainer}
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
      >
        {/* Navigation Buttons */}
        <button 
          className={`${styles.navBtn} ${styles.prevBtn}`}
          onClick={handlePrev}
          aria-label="Previous Slide"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        <button 
          className={`${styles.navBtn} ${styles.nextBtn}`}
          onClick={handleNext}
          aria-label="Next Slide"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>

        {/* 3D Track */}
        <div className={styles.carouselTrack}>
          {carouselItems.map((item, index) => {
            const offset = getItemOffset(index);
            const isCenter = offset === 0;
            const absOffset = Math.abs(offset);

            // Dynamic inline styles for 3D layout
            let translateX = offset * 220; // horizontal spacing in pixels
            let scale = 1 - absOffset * 0.18;
            let opacity = 1 - absOffset * 0.35;
            let zIndex = 10 - absOffset;
            let rotateY = offset * -18; // perspective tilt angle

            if (absOffset > 2) {
              opacity = 0;
            }

            return (
              <div
                key={item.id}
                className={`${styles.carouselCard} ${isCenter ? styles.centerCard : ''}`}
                style={{
                  transform: `translateX(${translateX}px) scale(${scale}) rotateY(${rotateY}deg)`,
                  opacity: opacity,
                  zIndex: zIndex,
                  cursor: isCenter ? 'default' : 'pointer'
                }}
                onClick={() => !isCenter && setActiveIndex(index)}
              >
                <div 
                  className={styles.cardImageWrapper}
                  style={{ '--glow-color': item.glowColor }}
                >
                  {item.badge && (
                    <span className={styles.itemBadge} style={{ backgroundColor: item.color }}>
                      {item.badge}
                    </span>
                  )}
                  <img
                    src={item.image}
                    alt={item.title}
                    className={styles.productImg}
                  />
                  <div className={styles.floorReflection}></div>
                </div>

                <div className={styles.cardInfo}>
                  <h3 className={styles.itemTitle}>{item.title}</h3>
                  <p className={styles.itemSubtitle}>{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Product Details & CTA */}
        <div className={styles.activeDetailsContainer}>
          <div className={styles.activeBadgeGroup}>
            <span className={styles.activeCategory}>{activeItem.category}</span>
            <span className={styles.activePrice}>{activeItem.price}</span>
          </div>
          <Link href={`/product/${activeItem.slug}`} className={styles.shopNowBtn}>
            SHOP THIS ITEM
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>

        {/* Pagination Dots */}
        <div className={styles.dotsPagination}>
          {carouselItems.map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${index === activeIndex ? styles.activeDot : ''}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
