'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import styles from './UserDrawer.module.css';

export default function UserDrawer({ isOpen, onClose }) {
  const { wishlistItems } = useWishlist();

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h3>LOG IN</h3>
          <button className={styles.closeBtn} onClick={onClose}>×</button>
        </div>

        <div className={styles.content}>
          <form className={styles.form}>
            <div className={styles.inputGroup}>
              <label>Email <span>*</span></label>
              <input type="email" required />
            </div>
            <div className={styles.inputGroup}>
              <label>Password <span>*</span></label>
              <div className={styles.passwordWrapper}>
                <input type="password" required />
                <span className={styles.eyeIcon}>👁</span>
              </div>
            </div>
            <button type="submit" className={styles.loginBtn}>LOG IN</button>
            <a href="#" className={styles.forgotPass}>Forgot password?</a>
          </form>

          <div className={styles.createAccount}>
            <p>DON'T HAVE AN ACCOUNT? <Link href="/register" onClick={onClose}>CREATE ONE HERE.</Link></p>
          </div>

          <div className={styles.menu}>
            <Link href="/account" className={styles.menuItem} onClick={onClose}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <span>My Account</span>
            </Link>
            <div className={styles.menuItem}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
              <span>Wish List ({wishlistItems.length})</span>
            </div>
            <div className={styles.menuItem}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              <span>Contact us</span>
            </div>
            <div className={styles.menuItem}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>
              <span>BDT ৳</span>
              <span className={styles.arrowDown}>▼</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
