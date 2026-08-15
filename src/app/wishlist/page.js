'use client';

import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import ProductCard from '@/components/ProductCard/ProductCard';
import Link from 'next/link';
import styles from './wishlist.module.css';

export default function WishlistPage() {
  const { wishlistItems } = useWishlist();

  return (
    <div className={styles.wishlistPage}>
      <div className="container">
        <h1 className={styles.title}>My Wishlist</h1>
        
        {wishlistItems.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>❤️</div>
            <p>Your wishlist is currently empty.</p>
            <Link href="/" className={styles.shopBtn}>CONTINUE SHOPPING</Link>
          </div>
        ) : (
          <div className="product-grid">
            {wishlistItems.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
