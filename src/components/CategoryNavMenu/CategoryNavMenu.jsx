'use client';

import Link from 'next/link';
import { categories } from '@/data/categories';
import styles from './CategoryNavMenu.module.css';

export default function CategoryNavMenu({ selectedCategory }) {
  const currentCat = selectedCategory || categories[0];

  return (
    <div className={styles.categoryMegaMenu}>
      <div className={styles.container}>
        <div className={styles.megaMenuContent}>
          <div className={styles.categoryHeader}>
            <h3>Categories Catalog</h3>
            <Link href="/category/womens-girls-fashion" className={styles.allCatLink}>
              Browse All Categories &rarr;
            </Link>
          </div>

          <div className={styles.bodyGrid}>
            <div className={styles.menuLinks}>
              {currentCat?.subcategories?.slice(0, 8).map((sub) => (
                <div key={sub.slug} className={styles.megaMenuColumn}>
                  <Link 
                    href={`/category/${currentCat.slug}/${sub.slug}`} 
                    className={styles.subHeading}
                  >
                    {sub.name}
                  </Link>
                  {sub.items && (
                    <ul className={styles.subItemList}>
                      {sub.items.map((item) => (
                        <li key={item.slug}>
                          <Link href={`/category/${currentCat.slug}/${sub.slug}/${item.slug}`}>
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            <div className={styles.megaMenuPromo}>
              <div className={styles.promoImage}>
                <img src={currentCat?.image || "/category-promo.jpg"} alt={currentCat?.name} />
                <div className={styles.promoOverlay}>
                  <h4>NEW COLLECTION</h4>
                  <p>Discover the latest in {currentCat?.name}</p>
                  <Link href={`/category/${currentCat?.slug}`} className={styles.promoLink}>
                    Explore Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
