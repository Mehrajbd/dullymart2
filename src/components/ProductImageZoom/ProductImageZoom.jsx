'use client';

import { useState, useRef } from 'react';
import styles from './ProductImageZoom.module.css';

export default function ProductImageZoom({ src, alt, fallbackSrc }) {
  const [imgSrc, setImgSrc] = useState(src || fallbackSrc || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600");
  const [isHovered, setIsHovered] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y))
    });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  return (
    <div 
      ref={containerRef}
      className={styles.zoomContainer}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <img
        src={imgSrc}
        alt={alt || "Product detail image"}
        className={`${styles.zoomImage} ${isHovered ? styles.zoomed : ''}`}
        style={{
          transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`
        }}
        onError={(e) => {
          const fallback = fallbackSrc || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600";
          if (e.currentTarget.src !== fallback) {
            e.currentTarget.src = fallback;
            setImgSrc(fallback);
          }
        }}
      />
      <div className={`${styles.zoomHint} ${isHovered ? styles.hintHidden : ''}`}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
        Hover to Zoom (2.4x)
      </div>
    </div>
  );
}
