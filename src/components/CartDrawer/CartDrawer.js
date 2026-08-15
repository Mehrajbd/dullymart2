'use client';

import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import styles from './CartDrawer.module.css';

export default function CartDrawer({ isOpen, onClose, cartItems = [] }) {
  const { updateQuantity, removeFromCart } = useCart();
  const router = useRouter();
  
  if (!isOpen) return null;

  const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    onClose();
    router.push('/checkout');
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2>SHOPPING CART</h2>
          <button className={styles.closeBtn} onClick={onClose}>×</button>
        </div>

        <div className={styles.content}>
          {cartItems.length > 0 ? (
            <div className={styles.itemList}>
              {cartItems.map((item, index) => (
                <div key={index} className={styles.item}>
                  <div className={styles.itemImage}>
                    {item.image ? (
                      <img src={item.image} alt={item.name} className={styles.cartItemImg} />
                    ) : (
                      <span>{item.name.charAt(0)}</span>
                    )}
                  </div>
                  <div className={styles.itemDetails}>
                    <h4>{item.name}</h4>
                    <div className={styles.qtyControls}>
                      <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                    </div>
                    <p>{item.price.toLocaleString()} ৳</p>
                  </div>
                  <button className={styles.removeBtn} onClick={() => removeFromCart(item.id)}>×</button>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.emptyCart}>
              <div className={styles.emptyIcon}>🛒</div>
              <p>No products in the cart.</p>
              <button className={styles.returnBtn} onClick={onClose}>RETURN TO SHOP</button>
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.subtotal}>
              <span>Subtotal:</span>
              <span>{total.toLocaleString()} ৳</span>
            </div>
            <div className={styles.actions}>
              <button className={styles.checkoutBtn} onClick={handleCheckout}>CHECKOUT</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
