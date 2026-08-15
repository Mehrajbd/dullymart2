'use client';

import { useState } from 'react';
import Link from 'next/link';
import QuickView from '@/components/QuickView/QuickView';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const { id, name, price, oldPrice, image, badge, badgeText, slug } = product;
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [imgSrc, setImgSrc] = useState(image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600");

  const openQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsQuickViewOpen(true);
  };

  const closeQuickView = () => setIsQuickViewOpen(false);
  const isLiked = isInWishlist(id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <>
      <div className={styles.card}>
        <div className={styles.imageContainer}>
          {badge && (
            <span className={`${styles.badge} ${styles[badge]}`}>
              {badgeText || badge.toUpperCase()}
            </span>
          )}
          
          <Link href={`/product/${slug}`}>
            <div className={styles.productImageWrapper}>
              <img 
                src={imgSrc} 
                alt={name} 
                className={styles.productImage}
                onError={(e) => {
                  const fallback = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600";
                  if (e.currentTarget.src !== fallback) {
                    e.currentTarget.src = fallback;
                    setImgSrc(fallback);
                  }
                }}
              />
            </div>
          </Link>

          {/* Hover Actions */}
          <div className={styles.hoverActions}>
            <button className={`${styles.actionBtn} ${isLiked ? styles.activeWish : ''}`} onClick={handleWishlist}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill={isLiked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
            </button>
            <button className={styles.actionBtn} onClick={openQuickView}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
            </button>
          </div>

          <button className={styles.addToCartPopup} onClick={handleAddToCart}>
            ADD TO CART
          </button>
        </div>

        <div className={styles.info}>
          <Link href={`/product/${slug}`}>
            <h3 className={styles.name}>{name}</h3>
          </Link>
          <div className={styles.priceContainer}>
            {oldPrice && <span className={styles.oldPrice}>{oldPrice.toLocaleString()} ৳</span>}
            <span className={styles.price}>{price.toLocaleString()} ৳</span>
          </div>
        </div>
      </div>

      {isQuickViewOpen && (
        <QuickView product={product} onClose={closeQuickView} />
      )}
    </>
  );
}
