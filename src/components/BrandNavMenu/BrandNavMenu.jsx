'use client';

import Link from 'next/link';
import { brands } from '@/data/brands';
import styles from './BrandNavMenu.module.css';

export default function BrandNavMenu() {
  const featuredBrands = brands.slice(0, 8);
  const remainingBrands = brands.slice(8);

  return (
    <div className={styles.brandMegaMenu}>
      <div className={styles.container}>
        <div className={styles.headerRow}>
          <div className={styles.headerTitle}>
            <h3>Shop By Brand</h3>
            <p>Explore your favorite official brand stores</p>
          </div>
          <Link href="/brand" className={styles.viewAllBtn}>
            View All Brands ({brands.length}) &rarr;
          </Link>
        </div>

        <div className={styles.gridContainer}>
          {/* Featured Brand Grid */}
          <div className={styles.featuredGrid}>
            {featuredBrands.map((brand) => (
              <Link 
                key={brand.id} 
                href={`/brand/${brand.slug}`}
                className={styles.brandCard}
              >
                <div className={styles.logoWrapper}>
                  <img 
                    src={brand.logo} 
                    alt={brand.name} 
                    className={styles.brandLogo} 
                    onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=200"; }}
                  />
                  {brand.badge && <span className={styles.badge}>{brand.badge}</span>}
                </div>
                <div className={styles.brandInfo}>
                  <h4 className={styles.brandName}>{brand.name}</h4>
                  <span className={styles.itemCount}>{brand.itemCount} Products</span>
                </div>
              </Link>
            ))}
          </div>

          {/* Side Brand Column */}
          <div className={styles.sideColumn}>
            <h4 className={styles.columnTitle}>MORE TOP BRANDS</h4>
            <ul className={styles.sideBrandList}>
              {remainingBrands.map((brand) => (
                <li key={brand.id}>
                  <Link href={`/brand/${brand.slug}`} className={styles.sideBrandLink}>
                    <span className={styles.sideBrandDot}></span>
                    <span>{brand.name}</span>
                    <span className={styles.sideCount}>{brand.itemCount}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className={styles.promoBox}>
              <h5>Authenticity Guaranteed</h5>
              <p>100% Genuine Brand Products with official warranty support.</p>
              <Link href="/brand" className={styles.promoLink}>Browse All Stores</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
