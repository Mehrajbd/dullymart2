'use client';

import Link from 'next/link';
import { categories } from '@/data/categories';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import styles from './Header.module.css';
import BrandNavMenu from '@/components/BrandNavMenu/BrandNavMenu';
import { useState } from 'react';

const getShortName = (name) => {
  if (!name) return '';
  return name
    .replace(" & Girls' Fashion", "'s Fashion")
    .replace(" & Boys' Fashion", "'s Fashion")
    .replace(" & Jewellery", "")
    .replace(" & Home Appliances", " & TV")
    .replace("Electronic Devices", "Electronics")
    .replace("Electronic Accessories", "Accessories")
    .replace("Sports & Outdoor", "Sports")
    .replace("Home & Lifestyle", "Home & Living")
    .replace("Groceries & Pets", "Groceries");
};

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartItems, openDrawer, openUserDrawer } = useCart();
  const { wishlistItems } = useWishlist();
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <div className="container">
          <div className={styles.topBarContent}>
            <p>Welcome to DullyMart!</p>
            <div className={styles.topLinks}>
              <Link href="/wishlist">Wishlist ({wishlistItems.length})</Link>
              <Link href="/account">My Account</Link>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.mainHeader}>
        <div className="container">
          <div className={styles.mainHeaderContent}>
            <div className={styles.mobileActions}>
              <button className={styles.menuToggle} onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                ) : (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                )}
              </button>
              <Link href="/" className={styles.logo}>
                Dully<span>Mart</span>
              </Link>
            </div>

            <div className={styles.searchBar}>
              <input type="text" placeholder="Search for products, brands & categories..." />
              <button type="button">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              </button>
            </div>

            <div className={styles.headerIcons}>
              <button className={styles.iconBtn} onClick={openUserDrawer}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              </button>
              <div className={styles.cartBtn} onClick={openDrawer} style={{ cursor: 'pointer' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                <span className={styles.cartCount}>{cartCount}</span>
                <span className={styles.bagText}>BAG</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}>
        <div className={`container ${styles.navContainer}`}>
          <ul className={styles.navList}>
            <li className={styles.navItem}>
              <Link href="/">Home</Link>
            </li>

            {/* BRANDS Menu Dropdown */}
            <li className={styles.navItem}>
              <Link href="/brand">
                BRANDS <span className={styles.dropdownArrow}>▾</span>
              </Link>
              <BrandNavMenu />
            </li>

            {/* Category Items */}
            {categories.filter(cat => cat.slug !== 'automotive-motorbike').map((cat) => (
              <li key={`header-cat-${cat.id || cat.slug}`} className={styles.navItem}>
                <Link href={`/category/${cat.slug}`}>
                  {getShortName(cat.name)} <span className={styles.dropdownArrow}>▾</span>
                </Link>
                {cat.subcategories && (
                  <div className={styles.megaMenu}>
                    <div className="container">
                      <div className={styles.megaMenuContent}>
                        <div className={styles.menuLinks}>
                          {cat.subcategories.map((sub) => (
                            <div key={`header-sub-${cat.slug}-${sub.slug}`} className={styles.megaMenuColumn}>
                              <Link href={`/category/${cat.slug}/${sub.slug}`} className={styles.subHeading}>
                                {sub.name}
                              </Link>
                              {sub.items && (
                                <ul className={styles.subItemList}>
                                  {sub.items.map((item) => (
                                    <li key={`header-item-${sub.slug}-${item.slug}`}>
                                      <Link href={`/category/${cat.slug}/${sub.slug}/${item.slug}`}>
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
                            <img 
                              src={cat.image || "/category-promo.jpg"} 
                              alt={cat.name} 
                              onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600"; }}
                            />
                            <div className={styles.promoOverlay}>
                              <h4>NEW COLLECTION</h4>
                              <p>Discover the latest in {cat.name}</p>
                              <Link href={`/category/${cat.slug}`} className={styles.promoLink}>Explore Now</Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}

