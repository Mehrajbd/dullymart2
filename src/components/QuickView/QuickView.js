'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import styles from './QuickView.module.css';

export default function QuickView({ product, onClose }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { name, price, brand, inStock } = product;
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState('35mg');

  if (!product) return null;

  const isLiked = isInWishlist(product.id);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>×</button>
        
        <div className={styles.content}>
          <div className={styles.gallery}>
            <div className={styles.mainImage}>
               {product.image ? (
                 <img src={product.image} alt={name} className={styles.modalImage} />
               ) : (
                 <div className={styles.imagePlaceholder}>
                    <span>{name.charAt(0)}</span>
                 </div>
               )}
            </div>
          </div>

          <div className={styles.details}>
            <h1 className={styles.title}>{name}</h1>
            {brand ? (
              <div className={styles.brandBox}>
                <div className={styles.brandLogo}>
                  <span>{brand}</span>
                </div>
              </div>
            ) : null}

            <div className={styles.price}>{price.toLocaleString()} ৳</div>

            <p className={styles.shortDesc}>
              This is a premium product with exceptional quality. 
              Experience the best performance and style with DullyMart original products.
            </p>

            <div className={styles.optionsSection}>
              <span className={styles.optionLabel}>Option:</span>
              <div className={styles.options}>
                <button 
                  className={`${styles.optionBtn} ${selectedOption === '35mg' ? styles.activeOption : ''}`}
                  onClick={() => setSelectedOption('35mg')}
                >
                  35mg
                </button>
                <button 
                  className={`${styles.optionBtn} ${selectedOption === '50mg' ? styles.activeOption : ''}`}
                  onClick={() => setSelectedOption('50mg')}
                >
                  50mg
                </button>
              </div>
            </div>

            <div className={styles.actions}>
              <div className={styles.quantity}>
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <input type="number" value={quantity} readOnly />
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
              <button className={styles.addToCart} onClick={() => addToCart(product, quantity)}>ADD TO CART</button>
              <button className={styles.buyNow} onClick={() => { addToCart(product, quantity); }}>BUY NOW</button>
            </div>

            <button 
              className={`${styles.wishlistBtn} ${isLiked ? styles.activeWish : ''}`} 
              onClick={() => toggleWishlist(product)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill={isLiked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
              {isLiked ? 'Removed from Wishlist' : 'Add to Wishlist'}
            </button>

            <div className={styles.sidebarMeta}>
              <div>SKU: <span>{product.sku ? (String(product.sku).toLowerCase().includes('units') ? product.sku : `${product.sku} Units`) : 'N/A'}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
