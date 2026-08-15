'use client';

import { useState } from 'react';
import styles from './account.module.css';
import Link from 'next/link';
import { useWishlist } from '@/context/WishlistContext';

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { wishlistItems, removeFromWishlist } = useWishlist();

  const user = {
    name: "John Doe",
    email: "john.doe@example.com",
    ordersCount: 12,
    wishlistCount: 8,
    address: "123 Main St, Dhaka, Bangladesh"
  };

  const recentOrders = [
    { id: "#DM4592", date: "May 10, 2026", status: "Processing", total: "4,500 ৳" },
    { id: "#DM4481", date: "Apr 28, 2026", status: "Completed", total: "12,990 ৳" },
    { id: "#DM4320", date: "Apr 15, 2026", status: "Completed", total: "2,150 ৳" }
  ];

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
    )},
    { id: 'orders', label: 'My Orders', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
    )},
    { id: 'track', label: 'Track Order', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/><path d="M9 18h6"/></svg>
    )},
    { id: 'address', label: 'Addresses', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
    )},
    { id: 'wishlist', label: 'Wishlist', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
    )},
    { id: 'profile', label: 'Account Details', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
    )},
  ];

  return (
    <div className={styles.accountPage}>
      <div className="container">
        <div className={styles.layout}>
          {/* Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.userInfo}>
              <div className={styles.avatar}>JD</div>
              <h3>{user.name}</h3>
              <p>{user.email}</p>
            </div>
            
            <nav className={styles.nav}>
              {sidebarItems.map(item => (
                <div 
                  key={item.id} 
                  className={`${styles.navItem} ${activeTab === item.id ? styles.active : ''}`}
                  onClick={() => setActiveTab(item.id)}
                >
                  {item.icon}
                  {item.label}
                </div>
              ))}
              <div className={`${styles.navItem} ${styles.logoutBtn}`}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                Logout
              </div>
            </nav>
          </aside>

          {/* Main Content */}
          <main className={styles.content}>
            {activeTab === 'dashboard' && (
              <div className="animate-fade-in">
                <h2>Hello, {user.name}</h2>
                <p style={{ marginBottom: '30px', color: '#666' }}>
                  From your account dashboard you can view your recent orders, manage your shipping and billing addresses, and edit your password and account details.
                </p>

                <div className={styles.dashboardGrid}>
                  <div className={styles.statCard}>
                    <h4>Total Orders</h4>
                    <p>{user.ordersCount}</p>
                  </div>
                  <div className={styles.statCard}>
                    <h4>Wishlist</h4>
                    <p>{user.wishlistCount}</p>
                  </div>
                  <div className={styles.statCard}>
                    <h4>Member Since</h4>
                    <p>2026</p>
                  </div>
                </div>

                <h3>Recent Orders</h3>
                <div style={{ marginTop: '20px', overflowX: 'auto' }}>
                  <table className={styles.orderTable}>
                    <thead>
                      <tr>
                        <th>Order</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Total</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map(order => (
                        <tr key={order.id}>
                          <td><strong>{order.id}</strong></td>
                          <td>{order.date}</td>
                          <td>
                            <span className={`${styles.status} ${styles[order.status.toLowerCase()]}`}>
                              {order.status}
                            </span>
                          </td>
                          <td>{order.total}</td>
                          <td className={styles.viewOrder}>View Details</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="animate-fade-in">
                <h2>Order History</h2>
                <p>You haven't placed any orders yet.</p>
                <Link href="/shop" className="btn btn-primary" style={{ display: 'inline-block', marginTop: '20px', background: 'var(--primary-color)', color: 'white', padding: '12px 25px', borderRadius: '4px' }}>
                  Go to Shop
                </Link>
              </div>
            )}
            
            {activeTab === 'address' && (
              <div className="animate-fade-in">
                <h2>Shipping Address</h2>
                <p>{user.address}</p>
                <button style={{ marginTop: '20px', textDecoration: 'underline', fontWeight: '700', color: 'var(--accent-color)' }}>
                  Edit Address
                </button>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="animate-fade-in">
                <h2>Profile Details</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '400px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '5px', color: '#666' }}>Full Name</label>
                    <input type="text" defaultValue={user.name} style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid #ddd' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '5px', color: '#666' }}>Email Address</label>
                    <input type="email" defaultValue={user.email} style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid #ddd' }} />
                  </div>
                  <button style={{ background: 'var(--primary-color)', color: 'white', padding: '12px', borderRadius: '4px', fontWeight: '700' }}>
                    SAVE CHANGES
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'track' && (
              <div className="animate-fade-in">
                <h2>Track Your Order</h2>
                <div className={styles.trackingCard}>
                  <div className={styles.trackingHeader}>
                    <div>
                      <p className={styles.trackingLabel}>Order ID</p>
                      <p className={styles.trackingValue}>#DM4592</p>
                    </div>
                    <div>
                      <p className={styles.trackingLabel}>Courier</p>
                      <p className={styles.trackingValue}>Pathao Delivery</p>
                    </div>
                    <div>
                      <p className={styles.trackingLabel}>Est. Delivery</p>
                      <p className={styles.trackingValue}>May 15, 2026</p>
                    </div>
                  </div>

                  <div className={styles.stepper}>
                    <div className={`${styles.step} ${styles.completedStep}`}>
                      <div className={styles.stepCircle}>✓</div>
                      <div className={styles.stepLabel}>Order Placed</div>
                    </div>
                    <div className={`${styles.step} ${styles.completedStep}`}>
                      <div className={styles.stepCircle}>✓</div>
                      <div className={styles.stepLabel}>Processing</div>
                    </div>
                    <div className={`${styles.step} ${styles.activeStep}`}>
                      <div className={styles.stepCircle}>3</div>
                      <div className={styles.stepLabel}>Picked Up</div>
                    </div>
                    <div className={styles.step}>
                      <div className={styles.stepCircle}>4</div>
                      <div className={styles.stepLabel}>In Transit</div>
                    </div>
                    <div className={styles.step}>
                      <div className={styles.stepCircle}>5</div>
                      <div className={styles.stepLabel}>Delivered</div>
                    </div>
                  </div>

                  <div className={styles.trackingDetails}>
                    <h3>Tracking Updates</h3>
                    <div className={styles.timeline}>
                      <div className={styles.timelineItem}>
                        <div className={styles.timelineDate}>May 12, 10:30 AM</div>
                        <div className={styles.timelineContent}>
                          <strong>Picked Up</strong>
                          <p>Parcel has been picked up by Pathao courier.</p>
                        </div>
                      </div>
                      <div className={styles.timelineItem}>
                        <div className={styles.timelineDate}>May 11, 02:15 PM</div>
                        <div className={styles.timelineContent}>
                          <strong>Processing</strong>
                          <p>Order has been confirmed and is being prepared.</p>
                        </div>
                      </div>
                      <div className={styles.timelineItem}>
                        <div className={styles.timelineDate}>May 10, 09:45 PM</div>
                        <div className={styles.timelineContent}>
                          <strong>Order Placed</strong>
                          <p>We have received your order.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div className="animate-fade-in">
                <h2>My Wishlist</h2>
                {wishlistItems.length > 0 ? (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
                    {wishlistItems.map(item => (
                      <div key={item.id} style={{ border: '1px solid #eee', padding: '15px', borderRadius: '8px', textAlign: 'center' }}>
                        <img src={item.image} alt={item.name} style={{ width: '100%', height: '150px', objectFit: 'contain', marginBottom: '10px' }} />
                        <h4 style={{ fontSize: '0.9rem', marginBottom: '5px' }}>{item.name}</h4>
                        <p style={{ fontWeight: '700', marginBottom: '10px' }}>{item.price.toLocaleString()} ৳</p>
                        <button 
                          onClick={() => removeFromWishlist(item.id)}
                          style={{ color: 'var(--error-color)', fontSize: '0.8rem', fontWeight: '600', background: 'none', border: 'none', cursor: 'pointer' }}
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p>Your wishlist is currently empty.</p>
                )}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
