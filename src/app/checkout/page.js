'use client';

import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import styles from './checkout.module.css';

export default function CheckoutPage() {
  const { user, loading } = useAuth();
  const { cartItems } = useCart();
  const router = useRouter();

  const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) return <div className={styles.loading}>Checking session...</div>;

  return (
    <div className={styles.checkoutPage}>
      <div className={styles.hero}>
        <div className="container text-center">
          <h1>Secure Checkout</h1>
          <nav className={styles.breadcrumbs}>
            <Link href="/">Home</Link> / <span>Checkout</span>
          </nav>
        </div>
      </div>

      <div className="container">
        <div className={styles.checkoutGrid}>
          <div className={styles.shippingSection}>
            <div className={styles.sectionHeader}>
              <span className={styles.stepNumber}>1</span>
              <h2>Shipping Address</h2>
            </div>
            <form className={styles.addressForm}>
              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label>First Name</label>
                  <input type="text" defaultValue={user.name} required />
                </div>
                <div className={styles.inputGroup}>
                  <label>Last Name</label>
                  <input type="text" defaultValue={user.lastName} required />
                </div>
              </div>
              <div className={styles.inputGroup}>
                <label>Street Address</label>
                <input type="text" placeholder="House number and street name" required />
              </div>
              <div className={styles.inputGroup}>
                <label>Town / City</label>
                <input type="text" required />
              </div>
              <div className={styles.inputGroup}>
                <label>Phone</label>
                <input type="tel" required />
              </div>
            </form>

            <div className={styles.sectionHeader} style={{marginTop: '40px'}}>
              <span className={styles.stepNumber}>2</span>
              <h2>Payment Method</h2>
            </div>
            <div className={styles.paymentOptions}>
              <label className={styles.paymentLabel}>
                <input type="radio" name="payment" defaultChecked />
                <span>Cash on Delivery</span>
              </label>
              <label className={styles.paymentLabel}>
                <input type="radio" name="payment" />
                <span>bKash / Nagad</span>
              </label>
            </div>
          </div>

          <div className={styles.orderSummary}>
            <h3>Order Summary</h3>
            <div className={styles.summaryList}>
              {cartItems.map(item => (
                <div key={item.id} className={styles.summaryItem}>
                  <span>{item.name} x {item.quantity}</span>
                  <span>{(item.price * item.quantity).toLocaleString()} ৳</span>
                </div>
              ))}
            </div>
            <div className={styles.totalRow}>
              <span>Subtotal</span>
              <span>{total.toLocaleString()} ৳</span>
            </div>
            <div className={styles.totalRow}>
              <span>Shipping</span>
              <span>Flat rate: 100 ৳</span>
            </div>
            <div className={`${styles.totalRow} ${styles.grandTotal}`}>
              <span>Total</span>
              <span>{(total + 100).toLocaleString()} ৳</span>
            </div>
            <button className={styles.placeOrderBtn}>PLACE ORDER</button>
          </div>
        </div>
      </div>
    </div>
  );
}
