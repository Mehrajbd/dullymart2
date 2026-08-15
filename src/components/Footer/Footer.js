import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerTop}>
          <div className={styles.footerCol}>
            <h3 className={styles.colTitle}>CONTACT INFO</h3>
            <ul className={styles.contactList}>
              <li>
                <span className={styles.icon}>📍</span>
                <span>Istanbul, Turkey</span>
              </li>
              <li>
                <span className={styles.icon}>📞</span>
                <Link href="https://wa.me/639978606744">WhatsApp Support Line</Link>
              </li>
              <li>
                <span className={styles.icon}>✉️</span>
                <Link href="mailto:mail@dullymart.com">mail@dullymart.com</Link>
              </li>
              <li>
                <span className={styles.icon}>🕒</span>
                <span>Mon - Fri: 8:00 - 20:00</span>
              </li>
            </ul>
          </div>

          <div className={styles.footerCol}>
            <h3 className={styles.colTitle}>STORE</h3>
            <ul className={styles.linkList}>
              <li><Link href="/new">New Arrivals</Link></li>
              <li><Link href="/bestsellers">Best Sellers</Link></li>
              <li><Link href="/discounts">Discounted Products</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className={styles.footerCol}>
            <h3 className={styles.colTitle}>SUPPORT</h3>
            <ul className={styles.linkList}>
              <li><Link href="/faq">FAQ</Link></li>
              <li><Link href="/returns">Returns & Exchanges</Link></li>
              <li><Link href="/loyalty">Loyalty System</Link></li>
              <li><Link href="/sitemap">Site Map</Link></li>
            </ul>
          </div>

          <div className={styles.footerCol}>
            <h3 className={styles.colTitle}>MY ACCOUNT</h3>
            <ul className={styles.linkList}>
              <li><Link href="/account">My Account</Link></li>
              <li><Link href="/register">Sign Up</Link></li>
              <li><Link href="/wishlist">Wishlist</Link></li>
              <li><Link href="/forgot-password">Forgot Password</Link></li>
            </ul>
          </div>
        </div>

        <div className={styles.footerInfo}>
          <p>
            All products we offer for sale on our site are 100% original. 
            The latest current DullyMart store is here with home electronics, fashion, beauty, 
            and grocery supplies at the most affordable prices. We work to deliver them to you quickly 
            with same-day delivery from stock and payment security with cash or credit card at the door.
          </p>
        </div>

        <div className={styles.footerBottom}>
          <div className={styles.copyright}>
            &copy; {currentYear} <strong>DullyMart</strong>. All rights reserved.
          </div>
          <div className={styles.bottomLinks}>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms & Conditions</Link>
          </div>
          <div className={styles.socialIcons}>
            <Link href="#"><span>FB</span></Link>
            <Link href="#"><span>TW</span></Link>
            <Link href="#"><span>IG</span></Link>
            <Link href="#"><span>YT</span></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
