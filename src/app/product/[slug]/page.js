'use client';

import { useState, useEffect, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import ProductCard from '@/components/ProductCard/ProductCard';
import ProductImageZoom from '@/components/ProductImageZoom/ProductImageZoom';
import styles from './product.module.css';
import { fetchProductBySlug } from '@/lib/api';

export default function ProductDetail() {
  const params = useParams();
  const slug = params.slug;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState(null);
  const [activeTab, setActiveTab] = useState('explanation');

  useEffect(() => {
    async function loadProduct() {
      if (!slug) return;
      try {
        const normSlug = decodeURIComponent(slug).toLowerCase().trim();
        const dbProduct = await fetchProductBySlug(normSlug);
        if (dbProduct) {
          setProduct(dbProduct);
          return;
        }
        
        // Match static dataset
        let staticProduct = products.find(p => p.slug === normSlug || p.slug.toLowerCase() === normSlug || String(p.id) === normSlug);
        
        // Secondary fuzzy match
        if (!staticProduct) {
          staticProduct = products.find(p => {
            const pSlug = (p.slug || '').toLowerCase();
            return normSlug.includes(pSlug) || pSlug.includes(normSlug);
          });
        }

        // Universal Fallback: If still not found, construct a working product object
        if (!staticProduct) {
          const formattedName = normSlug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
          staticProduct = {
            id: Date.now(),
            name: formattedName,
            slug: normSlug,
            brand: 'DullyMart Luxe',
            price: 4500,
            category: 'mens-boys-fashion',
            subcategory: 'shoes-sneakers',
            image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
            inStock: true,
            sku: 50,
            rating: 4.8,
            description: `High performance authentic ${formattedName} crafted by DullyMart Luxe.`
          };
        }

        setProduct(staticProduct);
      } catch (err) {
        console.error('Error loading product details:', err);
        setProduct(products[0]);
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [slug]);
  const variantSpecs = useMemo(() => {
    if (!product) return { label: "Select Option", options: ["Standard"] };
    const name = (product.name || '').toLowerCase();
    const cat = (product.category_slug || product.category || '').toLowerCase();
    const sub = (product.subcategory || '').toLowerCase();

    // 1. Shoes & Footwear
    if (name.includes('shoe') || name.includes('sneaker') || name.includes('sandal') || name.includes('boot') || name.includes('ultraboost') || name.includes('air max') || sub.includes('shoes')) {
      const isWomen = cat.includes('women') || name.includes('women');
      return {
        label: isWomen ? "Select Shoe Size (EU Women)" : "Select Shoe Size (EU Men)",
        options: isWomen ? ["36", "37", "38", "39", "40"] : ["39", "40", "41", "42", "43", "44"]
      };
    }

    // 2. Eyewear & Sunglasses
    if (name.includes('sunglasses') || name.includes('aviator') || name.includes('eyewear') || cat.includes('sunglasses')) {
      return {
        label: "Select Frame Size",
        options: ["Standard (58mm)", "Large (62mm)"]
      };
    }

    // 3. Fashion & Apparel (Dresses, Sarees, Kurtas, Suits, Shirts, T-Shirts, Tracksuits, Hoodies)
    if (cat.includes('fashion') || cat.includes('wear') || name.includes('dress') || name.includes('shirt') || name.includes('suit') || name.includes('kurta') || name.includes('saree') || name.includes('tracksuit') || name.includes('hoodie') || name.includes('t-shirt') || name.includes('oxford')) {
      if (name.includes('saree')) {
        return {
          label: "Saree Blouse Size",
          options: ["Free Size (Unstitched)", "Stitched (M)", "Stitched (L)", "Stitched (XL)"]
        };
      }
      return {
        label: "Select Size",
        options: ["S", "M", "L", "XL", "XXL"]
      };
    }

    // 4. Electronics & Tech
    if (cat.includes('electronics') || cat.includes('device') || name.includes('phone') || name.includes('laptop') || name.includes('macbook') || name.includes('iphone') || name.includes('galaxy') || name.includes('ipad')) {
      return {
        label: "Select Storage Variant",
        options: ["128GB", "256GB", "512GB", "1TB"]
      };
    }

    // 5. Beauty & Fragrances
    if (cat.includes('beauty') || cat.includes('health') || name.includes('serum') || name.includes('cream') || name.includes('perfume') || name.includes('lotion')) {
      return {
        label: "Select Volume",
        options: ["50 ml", "100 ml", "200 ml"]
      };
    }

    // 6. Vape / E-Cigarettes
    if (cat.includes('vape') || name.includes('vape') || name.includes('pod') || name.includes('e-liquid') || name.includes('salt')) {
      return {
        label: "Nicotine Strength",
        options: ["20mg", "35mg", "50mg"]
      };
    }

    return {
      label: "Select Option",
      options: ["Standard Pack", "Premium Pack"]
    };
  }, [product]);

  const currentOption = selectedOption || (variantSpecs.options ? variantSpecs.options[0] : 'Standard');

  if (loading) {
    return <div className="container" style={{ padding: '100px 0', textAlign: 'center', fontSize: '1.2rem', color: '#666' }}>Loading product details...</div>;
  }

  if (!product) {
    return <div className="container" style={{ padding: '100px 0', textAlign: 'center', fontSize: '1.2rem', color: '#ff4d4f' }}>Product not found</div>;
  }

  const isLiked = isInWishlist(product.id);
  const relatedProducts = products.filter(p => (p.category === (product.category_slug || product.category)) && p.id !== product.id).slice(0, 5);

  return (
    <div className={styles.productPage}>
      {/* WhatsApp Floating Icon */}
      <div className={styles.whatsappFloat}>
        <svg viewBox="0 0 24 24" width="30" height="30"><path fill="#fff" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"></path></svg>
      </div>

      <div className="container">
        {/* Breadcrumbs */}
        <nav className={styles.breadcrumbs}>
          <Link href="/">Home</Link> / <Link href={`/category/${product.category}`}>{product.category}</Link> / <span>{product.name}</span>
        </nav>

        <div className={styles.productMain}>
          {/* Left Column: Image Gallery with Interactive Mouse Follow Zoom */}
          <div className={styles.gallerySection}>
            {product.isNew && <span className={styles.newBadge}>NEW</span>}
            <ProductImageZoom src={product.image} alt={product.name} />
          </div>

          {/* Right Column: Information */}
          <div className={styles.infoSection}>
            <div className={styles.headerTop}>
              <div className={styles.brandLogoSmall}>
                <span>{product.brand}</span>
              </div>
              <div className={styles.navArrows}>
                <span>&lt;</span>
                <span>▦</span>
                <span>&gt;</span>
              </div>
            </div>

            <h1 className={styles.title}>{product.name}</h1>
            
            <div className={styles.priceRow}>
              <span className={styles.price}>{product.price.toLocaleString()} ৳</span>
            </div>

            <p className={styles.shortDescription}>
              {product.description || `High performance authentic ${product.name} crafted by ${product.brand}.`}
            </p>

            <div className={styles.optionsSection}>
              <span className={styles.optionLabel}>{variantSpecs.label}:</span>
              <div className={styles.optionButtons}>
                {variantSpecs.options.map(opt => (
                  <button 
                    key={opt}
                    className={currentOption === opt ? styles.activeOption : ''}
                    onClick={() => setSelectedOption(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.purchaseActions}>
              <div className={styles.quantity}>
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <input type="number" value={quantity} readOnly />
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
              <button 
                className={styles.addBtn}
                onClick={() => addToCart({ ...product, selectedSize: currentOption }, quantity)}
              >
                ADD TO CART
              </button>
              <button 
                className={styles.buyBtn}
                onClick={() => { addToCart({ ...product, selectedSize: currentOption }, quantity); }}
              >
                BUY
              </button>
            </div>

            <button 
              className={`${styles.wishlistBtn} ${isLiked ? styles.activeWish : ''}`}
              onClick={() => toggleWishlist(product)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill={isLiked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
              <span>Add to Favorites</span>
            </button>

            <div className={styles.contactActions}>
              <button className={styles.secondaryBtn}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                Write your comment
              </button>
              <button className={styles.secondaryBtn}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"></path></svg>
                Ask a question
              </button>
            </div>

            <div className={styles.metaInfo}>
              <div>SKU: <span>{product.sku ? (String(product.sku).toLowerCase().includes('units') ? product.sku : `${product.sku} Units`) : 'N/A'}</span></div>
              <div className={styles.shareRow}>
                <span>Paylaş:</span>
                <div className={styles.socialIcons}>
                  <span className={styles.fb}>f</span>
                  <span className={styles.tw}>t</span>
                  <span className={styles.wa}>w</span>
                  <span className={styles.tg}>tg</span>
                </div>
              </div>
            </div>

            <div className={styles.trustBadges}>
              <div className={styles.badge}>
                <div className={styles.badgeIcon}>🚚</div>
                <div>
                  <strong>Fast Shipping:</strong>
                  <p>Orders placed before 2 PM are shipped the same day!</p>
                </div>
              </div>
              <div className={styles.badge}>
                <div className={styles.badgeIcon}>🏅</div>
                <div>
                  <strong>Original Product</strong>
                  <p>!100% Original products with barcodes!</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className={styles.tabsContainer}>
          <div className={styles.tabList}>
            <button className={activeTab === 'explanation' ? styles.activeTab : ''} onClick={() => setActiveTab('explanation')}>Explanation</button>
            <button className={activeTab === 'details' ? styles.activeTab : ''} onClick={() => setActiveTab('details')}>Product Details</button>
            <button className={activeTab === 'return' ? styles.activeTab : ''} onClick={() => setActiveTab('return')}>Return/Exchange</button>
          </div>
          <div className={styles.tabPanel}>
            {activeTab === 'explanation' && (
              <div className={styles.explanationContent}>
                <p>Savor the bold and creamy flavors of {product.name}. The smooth notes of tobacco blend with the sweet aromas of vanilla to deliver the delightful experience you're looking for. Enjoy a rich feeling of satisfaction with every puff of this e-liquid.</p>
                <div className={styles.specList}>
                  <p>Aroma &gt; The soft notes of tobacco blend with the sweet aromas of vanilla.</p>
                  <ul>
                    <li>30 mL Chubby Unicorn Bottle</li>
                    <li>Child-Safe Cover</li>
                    <li>50% PG / 50% VG</li>
                    <li>Salt Nicotine Formulation</li>
                    <li>Designed for ultra-low wattage and pod-based systems.</li>
                    <li>Made in the USA</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className={styles.relatedSection}>
          <div className={styles.sectionHeader}>
            <h3>Products in the Same Category</h3>
          </div>
          <div className={styles.relatedGrid}>
            {relatedProducts.map(rp => (
              <ProductCard key={rp.id} product={rp} />
            ))}
          </div>
        </div>

        {/* Reviews Section */}
        <div className={styles.reviewsSection}>
          <h3 className={styles.reviewsTitle}>PRODUCT REVIEWS / Q&A</h3>
          <div className={styles.reviewsSummary}>
            <div className={styles.scoreBox}>
              <span className={styles.avgLabel}>Average score</span>
              <span className={styles.scoreValue}>0.0</span>
              <div className={styles.stars}>☆☆☆☆☆</div>
              <span className={styles.reviewCount}>0 Reviews</span>
            </div>
            <div className={styles.scoreBars}>
              {[5, 4, 3, 2, 1].map(num => (
                <div key={num} className={styles.barRow}>
                  <span>{num} ★</span>
                  <div className={styles.barBg}><div className={styles.barFill} style={{width: '0%'}}></div></div>
                  <span>0</span>
                </div>
              ))}
            </div>
            <div className={styles.reviewActions}>
              <button className={styles.reviewMainBtn}>Write your comment</button>
              <button className={styles.reviewMainBtn}>Ask a question</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
