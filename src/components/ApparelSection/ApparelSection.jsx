'use client';

import Link from 'next/link';
import { useState } from 'react';
import { apparelAccessories } from '@/data/categories';
import styles from './ApparelSection.module.css';

const BADGE_LABELS = {
  hot: 'HOT',
  new: 'NEW',
  trending: 'TRENDING',
};

const BADGE_COLORS = {
  hot: '#ff4757',
  new: '#2ed573',
  trending: '#ffa502',
};

export default function ApparelSection() {
  const [hovered, setHovered] = useState(null);

  return (
    <section className={styles.section}>
      {/* Section Header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.eyebrow}>Explore Collections</span>
          <h2 className={styles.title}>Apparel &amp; Accessories</h2>
        </div>
        <Link href="/shop" className={styles.browseBtn}>
          Browse All
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </Link>
      </div>

      {/* Cards Grid */}
      <div className={styles.grid}>
        {apparelAccessories.map((cat, index) => (
          <Link
            href={`/category/${cat.slug}`}
            key={cat.id}
            className={`${styles.card} ${index === 0 ? styles.cardFeatured : ''}`}
            onMouseEnter={() => setHovered(cat.id)}
            onMouseLeave={() => setHovered(null)}
          >
            {/* Background Image */}
            <div className={styles.imageWrapper}>
              <img
                src={cat.image}
                alt={cat.name}
                className={`${styles.image} ${hovered === cat.id ? styles.imageZoomed : ''}`}
              />
              {/* Gradient overlay */}
              <div className={styles.overlay} />
            </div>

            {/* Badge */}
            {cat.badge && (
              <span
                className={styles.badge}
                style={{ backgroundColor: BADGE_COLORS[cat.badge] || '#333' }}
              >
                {BADGE_LABELS[cat.badge] || cat.badge.toUpperCase()}
              </span>
            )}

            {/* Content */}
            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>{cat.name}</h3>
              <div className={styles.cardMeta}>
                {cat.itemCount && (
                  <span className={styles.itemCount}>{cat.itemCount}</span>
                )}
                {cat.startingPrice && (
                  <span className={styles.startingPrice}>From {cat.startingPrice}</span>
                )}
              </div>
              <span className={styles.shopLink}>
                Shop Now
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
