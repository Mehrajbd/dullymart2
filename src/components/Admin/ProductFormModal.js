'use client';

import { useState, useRef, useEffect } from 'react';
import styles from './ProductFormModal.module.css';
import { categories } from '@/data/categories';

export default function ProductFormModal({ onClose, onSave, initialData = null, readOnly = false }) {
  const fileInputRef = useRef(null);
  const [imagePreview, setImagePreview] = useState(initialData?.image || null);
  const [formData, setFormData] = useState({
    id: initialData?.id || null,
    name: initialData?.name || '',
    description: initialData?.description || initialData?.details?.flavor || '',
    price: initialData?.price || '',
    sku: (initialData?.sku !== undefined && initialData?.sku !== null) ? initialData.sku : '',
    category: initialData?.category || '',
    subcategory: initialData?.subcategory || '',
    nestedCategory: initialData?.nestedCategory || '',
    image: initialData?.image || null,
    colors: initialData?.colors || [],
    sizes: initialData?.sizes || []
  });

  const [availableSubcategories, setAvailableSubcategories] = useState([]);
  const [availableNested, setAvailableNested] = useState([]);

  useEffect(() => {
    if (initialData?.category) {
      const cat = categories.find(c => c.slug === initialData.category);
      if (cat) {
        setAvailableSubcategories(cat.subcategories);
        if (initialData.subcategory) {
          const sub = cat.subcategories.find(s => s.slug === initialData.subcategory);
          if (sub) setAvailableNested(sub.subcategories || []);
        }
      }
    }
  }, [initialData]);

  const handleCategoryChange = (e) => {
    if (readOnly) return;
    const catSlug = e.target.value;
    const cat = categories.find(c => c.slug === catSlug);
    setFormData({ ...formData, category: catSlug, subcategory: '', nestedCategory: '' });
    setAvailableSubcategories(cat?.subcategories || []);
    setAvailableNested([]);
  };

  const handleSubcategoryChange = (e) => {
    if (readOnly) return;
    const subSlug = e.target.value;
    const sub = availableSubcategories.find(s => s.slug === subSlug);
    setFormData({ ...formData, subcategory: subSlug, nestedCategory: '' });
    setAvailableNested(sub?.subcategories || []);
  };

  const handleImageChange = (e) => {
    if (readOnly) return;
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const removeImage = (e) => {
    if (readOnly) return;
    e.stopPropagation();
    setFormData({ ...formData, image: null });
    setImagePreview(null);
  };

  const toggleOption = (list, item) => {
    if (readOnly) return;
    const newList = formData[list].includes(item)
      ? formData[list].filter(i => i !== item)
      : [...formData[list], item];
    setFormData({ ...formData, [list]: newList });
  };

  const colorOptions = ['Classic Black', 'Arctic White', 'Royal Blue', 'Deep Red', 'Steel Gray', 'Rose Gold'];
  const sizeOptions = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '38', '40', '42', '44'];

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>×</button>
        <h2>{readOnly ? 'Product Details' : initialData ? 'Edit Product' : 'Add New Product'}</h2>

        <div className={styles.formGrid}>
          <div className={`${styles.field} ${styles.fullWidth}`}>
            <label>Product Name</label>
            <input 
              readOnly={readOnly}
              type="text" 
              placeholder="Enter product title..." 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className={`${styles.field} ${styles.fullWidth}`}>
            <label>Product Details / Description</label>
            <textarea 
              readOnly={readOnly}
              placeholder="Describe the product features..." 
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className={styles.field}>
            <label>Regular Price (৳)</label>
            <input 
              readOnly={readOnly}
              type="number" 
              placeholder="0.00" 
              value={formData.price}
              onChange={(e) => setFormData({...formData, price: e.target.value})}
            />
          </div>

          <div className={styles.field}>
            <label>SKU Count (Stock)</label>
            <input 
              readOnly={readOnly}
              type="number" 
              placeholder="Quantity" 
              value={formData.sku || 0}
              onChange={(e) => setFormData({...formData, sku: e.target.value})}
            />
          </div>

          <div className={styles.field}>
            <label>Main Category</label>
            <select value={formData.category} onChange={handleCategoryChange} disabled={readOnly}>
              <option value="">Select Category</option>
              {categories.map(cat => (
                <option key={cat.slug} value={cat.slug}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label>Subcategory</label>
            <select 
              value={formData.subcategory} 
              onChange={handleSubcategoryChange}
              disabled={readOnly || !availableSubcategories.length}
            >
              <option value="">Select Subcategory</option>
              {availableSubcategories.map(sub => (
                <option key={sub.slug} value={sub.slug}>{sub.name}</option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label>Nested Subcategory (if any)</label>
            <select 
              value={formData.nestedCategory} 
              onChange={(e) => setFormData({...formData, nestedCategory: e.target.value})}
              disabled={readOnly || !availableNested.length}
            >
              <option value="">Select Nested</option>
              {availableNested.map(n => (
                <option key={n.slug} value={n.slug}>{n.name}</option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label>Product Image</label>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleImageChange} 
              accept="image/*" 
              style={{ display: 'none' }} 
            />
            <div 
              className={styles.imageUpload} 
              onClick={() => !readOnly && fileInputRef.current.click()}
              style={{ padding: imagePreview ? '0' : '20px', cursor: readOnly ? 'default' : 'pointer' }}
            >
              {imagePreview ? (
                <div style={{ position: 'relative', width: '100%', height: '120px' }}>
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '6px' }} 
                  />
                  {!readOnly && (
                    <button 
                      onClick={removeImage}
                      style={{ position: 'absolute', top: '5px', right: '5px', background: 'rgba(0,0,0,0.6)', color: 'white', border: 'none', borderRadius: '50%', width: '24px', height: '24px', cursor: 'pointer' }}
                    >
                      ×
                    </button>
                  )}
                </div>
              ) : (
                <span>{readOnly ? 'No Image Available' : 'Click to Upload or Drag Image'}</span>
              )}
            </div>
          </div>

          <div className={styles.field}>
            <label>Color Options</label>
            <div className={styles.checkboxGrid}>
              {colorOptions.map(color => (
                <label key={color} className={styles.checkboxItem}>
                  <input 
                    disabled={readOnly}
                    type="checkbox" 
                    checked={formData.colors.includes(color)}
                    onChange={() => toggleOption('colors', color)}
                  />
                  <span>{color}</span>
                </label>
              ))}
            </div>
          </div>

          <div className={styles.field}>
            <label>Size / Variant Chart</label>
            <div className={styles.checkboxGrid}>
              {sizeOptions.map(size => (
                <label key={size} className={styles.checkboxItem}>
                  <input 
                    disabled={readOnly}
                    type="checkbox" 
                    checked={formData.sizes.includes(size)}
                    onChange={() => toggleOption('sizes', size)}
                  />
                  <span>{size}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <button className={styles.cancelBtn} onClick={onClose}>{readOnly ? 'Close' : 'Cancel'}</button>
          {!readOnly && (
            <button className={styles.submitBtn} onClick={() => onSave(formData)}>
              {initialData ? 'UPDATE PRODUCT' : 'ADD PRODUCT'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
