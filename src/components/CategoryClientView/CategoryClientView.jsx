'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard/ProductCard';
import styles from './CategoryClientView.module.css';

const CATEGORY_BRAND_MAP = {
  'mens-boys-fashion': ["Nike", "Adidas", "DullyMart Luxe", "Gucci", "Levi's"],
  'womens-girls-fashion': ["DullyMart Luxe", "Gucci", "Ray-Ban"],
  'electronics-device': ["Apple", "Samsung", "Sony", "Dell", "Xiaomi"],
  'electronic-accessories': ["Apple", "Xiaomi", "Sony", "Samsung"],
  'tv-home-appliances': ["LG", "Samsung", "Sony"],
  'health-beauty': ["Cetaphil", "Nivea", "Gucci", "DullyMart Luxe"],
  'watches-bags-jewellery': ["DullyMart Luxe", "Gucci", "Ray-Ban", "Nike"],
  'sports-outdoor': ["Adidas", "Nike", "DullyMart Standard"],
  'home-lifestyle': ["DullyMart Luxe", "DullyMart Standard"],
  'groceries-pets': ["DullyMart Standard"],
  'mother-baby': ["BabyCare", "Pampers", "Fisher-Price", "DullyMart Standard"],
  'vape': ["Coastal Clouds", "Vaporesso", "Smok"]
};

export default function CategoryClientView({ category, initialProducts }) {
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [appliedMinPrice, setAppliedMinPrice] = useState(null);
  const [appliedMaxPrice, setAppliedMaxPrice] = useState(null);
  const [sortBy, setSortBy] = useState('newest');

  // Context-aware relevant brands list
  const relevantBrands = useMemo(() => {
    if (category.brands && category.brands.length > 0) {
      return category.brands;
    }
    const catSlug = (category.slug || category.parentSlug || '').toLowerCase();
    for (const [key, bList] of Object.entries(CATEGORY_BRAND_MAP)) {
      if (catSlug.includes(key) || key.includes(catSlug)) {
        return bList;
      }
    }
    if (catSlug.includes('men') || catSlug.includes('shirt') || catSlug.includes('suit') || catSlug.includes('pant') || catSlug.includes('wear') || catSlug.includes('dress') || catSlug.includes('fashion')) {
      return ["Nike", "Adidas", "DullyMart Luxe", "Gucci", "Levi's"];
    }
    if (catSlug.includes('phone') || catSlug.includes('laptop') || catSlug.includes('gadget') || catSlug.includes('audio') || catSlug.includes('tech')) {
      return ["Apple", "Samsung", "Sony", "Dell", "Xiaomi"];
    }
    return ["DullyMart Luxe", "Nike", "Adidas", "Gucci", "Apple", "Samsung"];
  }, [category]);

  const toggleBrand = (brand) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const handleApplyPriceFilter = () => {
    setAppliedMinPrice(minPrice !== '' ? Number(minPrice) : null);
    setAppliedMaxPrice(maxPrice !== '' ? Number(maxPrice) : null);
  };

  const handleResetFilters = () => {
    setSelectedBrands([]);
    setMinPrice('');
    setMaxPrice('');
    setAppliedMinPrice(null);
    setAppliedMaxPrice(null);
    setSortBy('newest');
  };

  // Real-time filtering & sorting
  const filteredProducts = useMemo(() => {
    let list = [...initialProducts];

    // Filter by Brand
    if (selectedBrands.length > 0) {
      list = list.filter(p => selectedBrands.includes(p.brand));
    }

    // Filter by Price Range
    if (appliedMinPrice !== null) {
      list = list.filter(p => p.price >= appliedMinPrice);
    }
    if (appliedMaxPrice !== null) {
      list = list.filter(p => p.price <= appliedMaxPrice);
    }

    // Sorting
    if (sortBy === 'price-low') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'bestselling') {
      list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    return list;
  }, [initialProducts, selectedBrands, appliedMinPrice, appliedMaxPrice, sortBy]);

  return (
    <div className={styles.categoryPage}>
      <div className={styles.breadcrumb}>
        <div className="container">
          <Link href="/">Home</Link>
          {category.parentName && (
            <> / <Link href={`/category/${category.parentSlug}`}>{category.parentName}</Link></>
          )}
          <span> / {category.name}</span>
        </div>
      </div>

      <div className="container">
        <div className={styles.layout}>
          {/* Sidebar */}
          <aside className={styles.sidebar}>
            {/* Subcategories */}
            {category.subcategories && category.subcategories.length > 0 && (
              <div className={styles.filterSection}>
                <h3>Subcategories</h3>
                <ul className={styles.subList}>
                  {category.subcategories.map(sub => (
                    <li key={sub.slug} className={styles.subItem}>
                      <Link href={`/category/${category.slug}/${sub.slug}`}>{sub.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Context-Aware Brands Checkbox List */}
            <div className={styles.filterSection}>
              <div className={styles.filterHeader}>
                <h3>Brands</h3>
                {selectedBrands.length > 0 && (
                  <button className={styles.clearBtn} onClick={() => setSelectedBrands([])}>Clear ({selectedBrands.length})</button>
                )}
              </div>
              <ul className={styles.brandFilterList}>
                {relevantBrands.map(brand => {
                  const isChecked = selectedBrands.includes(brand);
                  return (
                    <li key={brand} className={styles.brandFilterItem}>
                      <label className={styles.brandLabel}>
                        <input 
                          type="checkbox" 
                          checked={isChecked}
                          onChange={() => toggleBrand(brand)}
                        />
                        <span className={isChecked ? styles.checkedText : ''}>{brand}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Price Filter */}
            <div className={styles.filterSection}>
              <h3>Price Range (৳)</h3>
              <div className={styles.priceFilter}>
                <input 
                  type="number" 
                  placeholder="Min" 
                  value={minPrice} 
                  onChange={(e) => setMinPrice(e.target.value)}
                />
                <span>-</span>
                <input 
                  type="number" 
                  placeholder="Max" 
                  value={maxPrice} 
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
                <button onClick={handleApplyPriceFilter}>Apply</button>
              </div>
            </div>

            {/* Active Filters Reset */}
            {(selectedBrands.length > 0 || appliedMinPrice !== null || appliedMaxPrice !== null) && (
              <button className={styles.resetAllBtn} onClick={handleResetFilters}>
                Reset All Filters
              </button>
            )}
          </aside>

          {/* Product Listing Main Grid */}
          <main className={styles.mainContent}>
            <div className={styles.header}>
              <div>
                <h1>{category.name}</h1>
                {selectedBrands.length > 0 && (
                  <p className={styles.filterTagline}>Filtered by: {selectedBrands.join(', ')}</p>
                )}
              </div>
              <div className={styles.toolbar}>
                <span>Showing {filteredProducts.length} products</span>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="newest">Sort by: Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="bestselling">Bestselling</option>
                </select>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="product-grid">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className={styles.emptyState}>
                <h3>No products found for selected brand(s)</h3>
                <p>Try unchecking brand filters or broadening your price range.</p>
                <button onClick={handleResetFilters} className={styles.resetBtn}>Clear Filters</button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
