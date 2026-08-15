'use client';

import styles from './BrandSlider.module.css';

const brands = [
  'APPLE', 'SAMSUNG', 'SONY', 'LG', 'DELL', 'NIKE', 'ADIDAS',
  'APPLE', 'SAMSUNG', 'SONY', 'LG', 'DELL', 'NIKE', 'ADIDAS' // Duplicate for seamless loop
];

export default function BrandSlider() {
  return (
    <section className={styles.brandSection}>
      <div className="container">
        <h2 className={styles.sectionTitle}>OUR PARTNERS</h2>
        <div className={styles.sliderContainer}>
          <div className={styles.sliderTrack}>
            {brands.map((brand, index) => (
              <div key={index} className={styles.brandLogo}>
                <span>{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
