import styles from './page.module.css';
import ProductCard from '@/components/ProductCard/ProductCard';
import { products, getNewProducts, getBestSellers, getSaleProducts } from '@/data/products';
import { categories, apparelAccessories } from '@/data/categories';
import Link from 'next/link';
import BrandSlider from '@/components/BrandSlider/BrandSlider';
import { fetchProducts } from '@/lib/api';

import MostPreferredHeroSlider from '@/components/MostPreferredHeroSlider/MostPreferredHeroSlider';
import ApparelSection from '@/components/ApparelSection/ApparelSection';


export default async function Home() {
  const dbProducts = await fetchProducts();

  const allNewProducts = [...dbProducts];
  getNewProducts().forEach(p => {
    if (!allNewProducts.some(db => db.slug === p.slug || db.id === p.id)) allNewProducts.push(p);
  });
  const newProducts = allNewProducts.slice(0, 5);

  const allBestSellers = dbProducts.filter(p => parseFloat(p.price) > 1000);
  getBestSellers().forEach(p => {
    if (!allBestSellers.some(db => db.slug === p.slug || db.id === p.id)) allBestSellers.push(p);
  });
  const bestSellers = allBestSellers.slice(0, 10);

  const allSaleProducts = [...dbProducts];
  getSaleProducts().forEach(p => {
    if (!allSaleProducts.some(db => db.slug === p.slug || db.id === p.id)) allSaleProducts.push(p);
  });
  const saleProducts = allSaleProducts.slice(0, 10);

  return (
    <div className={styles.home}>
      {/* Most Preferred Auto-Sliding Hero Section */}
      <MostPreferredHeroSlider />

      {/* Premium Apparel & Accessories masonry grid */}
      <ApparelSection />

      {/* New Arrivals Section */}
      <section className={styles.section}>
        <div className="container">
          <div className="section-title">
            <h2>New Arrivals</h2>
            <Link href="/new">View All</Link>
          </div>
          <div className="product-grid">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className={styles.promoBanner}>
        <div className="container">
          <div className={styles.promoContent}>
            <div className={styles.promoBox}>
              <div className={styles.promoText}>
                <h3>Smart Home Essentials</h3>
                <p>Upgrade your living space with the latest tech.</p>
                <Link href="/category/home">Explore More</Link>
              </div>
            </div>
            <div className={`${styles.promoBox} ${styles.promoAlt}`}>
              <div className={styles.promoText}>
                <h3>Summer Fashion Collection</h3>
                <p>Stay stylish with our new seasonal arrivals.</p>
                <Link href="/category/fashion">Shop Now</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className={styles.section}>
        <div className="container">
          <div className="section-title">
            <h2>Best Sellers</h2>
            <Link href="/bestsellers">View All</Link>
          </div>
          <div className="product-grid">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Flash Sale Section */}
      <section className={`${styles.section} ${styles.saleSection}`}>
        <div className="container">
          <div className={styles.saleHeader}>
            <div className="section-title">
              <h2>Flash Sale</h2>
              <div className={styles.countdown}>
                Ends in: <span>12:45:30</span>
              </div>
            </div>
          </div>
          <div className="product-grid">
            {saleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <BrandSlider />
    </div>
  );
}
