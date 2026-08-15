'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from '../admin.module.css';
import ProductFormModal from '@/components/Admin/ProductFormModal';
import DeleteConfirmModal from '@/components/Admin/DeleteConfirmModal';
import Toast from '@/components/Admin/Toast';
import SalaryManagement from '@/components/Admin/SalaryManagement';
import DashboardOverview from '@/components/Admin/DashboardOverview';
import { fetchProducts, createProduct, updateProduct, deleteProduct } from '@/lib/api';

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [role, setRole] = useState('admin');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [manageProducts, setManageProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isViewOnly, setIsViewOnly] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isAdminLoggedIn');
    const storedRole = localStorage.getItem('adminRole');
    if (!isLoggedIn) {
      router.push('/admin');
    } else {
      setRole(storedRole || 'admin');
    }
  }, [router]);

  // Load products dynamically on mount
  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await fetchProducts();
        const items = Array.isArray(data) ? data : (data.results || []);
        // Map any legacy camelCase fields if necessary, but keep it standard
        setManageProducts(items);
      } catch (err) {
        console.error('Error loading products from DB:', err);
      }
    }
    loadProducts();
  }, []);

  const stats = [
    { label: 'Total Revenue', value: '450,230 ৳', trend: '+12.5%', isUp: true },
    { label: 'Active Orders', value: '142', trend: '+5.2%', isUp: true },
    { label: 'Pending Pickups', value: '18', trend: '-2.1%', isUp: false },
    { label: 'COD Remittance', value: '85,400 ৳', trend: 'Stable', isUp: true },
  ];

  const pendingOrders = [
    { id: '#DM4592', customer: 'John Doe', city: 'Dhaka', method: 'COD', courier: 'Pathao', status: 'Pending Confirmation', amount: '4,500 ৳' },
    { id: '#DM4593', customer: 'Sarah Ali', city: 'Chittagong', method: 'COD', courier: 'RedX', status: 'Processing', amount: '2,100 ৳' },
    { id: '#DM4594', customer: 'Kamal Hasan', city: 'Sylhet', method: 'Prepaid', courier: 'Steadfast', status: 'Confirmed', amount: '8,900 ৳' },
  ];

  const courierStatus = [
    { courier: 'Pathao', api: 'Connected', orders: 45, lag: '0.2s' },
    { courier: 'Steadfast', api: 'Connected', orders: 28, lag: '0.5s' },
    { courier: 'RedX', api: 'Connected', orders: 12, lag: '0.1s' },
  ];

  // Handlers
  const openAddModal = () => {
    setSelectedProduct(null);
    setIsViewOnly(false);
    setIsAddModalOpen(true);
  };

  const openEditModal = (product) => {
    setSelectedProduct(product);
    setIsViewOnly(false);
    setIsAddModalOpen(true);
  };

  const openQuickView = (product) => {
    setSelectedProduct(product);
    setIsViewOnly(true);
    setIsAddModalOpen(true);
  };

  const handleDeleteProduct = (product) => {
    setProductToDelete(product);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (productToDelete) {
      try {
        await deleteProduct(productToDelete.id);
        setManageProducts(prev => prev.filter(p => p.id !== productToDelete.id));
        setToast({ message: 'Product deleted successfully!', type: 'success' });
      } catch (error) {
        console.error('Delete error:', error);
        setToast({ message: 'Failed to delete product', type: 'error' });
      } finally {
        setIsDeleteModalOpen(false);
        setProductToDelete(null);
      }
    }
  };

  const handleSaveProduct = async (data) => {
    try {
      const fd = new FormData();
      fd.append('name', data.name);
      fd.append('price', data.price);
      fd.append('sku', data.sku || '');
      fd.append('description', data.description || '');

      // Resolve the leaf category slug (select nested, then subcategory, then main category)
      const leafCategory = data.nestedCategory || data.subcategory || data.category;
      fd.append('category', leafCategory || '');

      fd.append('brand', data.brand || 'DullyMart Standard');
      fd.append('in_stock', 'true');

      if (data.image) {
        if (data.image instanceof File) {
          fd.append('image_file', data.image);
        } else {
          fd.append('image', data.image);
        }
      }

      if (selectedProduct) {
        // Update product
        const updated = await updateProduct(selectedProduct.id, fd);
        setManageProducts(prev => prev.map(p => p.id === selectedProduct.id ? updated : p));
        setToast({ message: `Product "${data.name}" updated successfully!`, type: 'success' });
      } else {
        // Create product
        const created = await createProduct(fd);
        setManageProducts([created, ...manageProducts]);
        setToast({ message: `Product "${data.name}" added successfully!`, type: 'success' });
      }
      setIsAddModalOpen(false);
    } catch (error) {
      console.error('Save product error:', error);
      setToast({ message: `Failed to save product: ${error.message || error}`, type: 'error' });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isAdminLoggedIn');
    localStorage.removeItem('adminRole');
    router.push('/admin');
  };

  return (
    <div className={styles.dashboard}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <h2>DullyMart <span>ADMIN</span></h2>
        </div>
        <nav className={styles.sidebarNav}>
          <div className={`${styles.navItem} ${activeTab === 'dashboard' ? styles.activeNav : ''}`} onClick={() => setActiveTab('dashboard')}>
            <span>Dashboard</span>
          </div>

          <div className={styles.navGroupLabel}>PRODUCTS MANAGEMENT</div>
          <div className={`${styles.navSubItem} ${activeTab === 'products' ? styles.activeNav : ''}`} onClick={() => setActiveTab('products')}>
            <span>All Products</span>
          </div>
          {role === 'admin' && (
            <>
              <div className={`${styles.navSubItem} ${activeTab === 'manage-products' ? styles.activeNav : ''}`} onClick={() => setActiveTab('manage-products')}>
                <span>Add Product</span>
              </div>
              <div className={`${styles.navSubItem} ${activeTab === 'categories' ? styles.activeNav : ''}`} onClick={() => setActiveTab('categories')}>
                <span>Manage Categories</span>
              </div>
              <div className={`${styles.navSubItem} ${activeTab === 'details' ? styles.activeNav : ''}`} onClick={() => setActiveTab('details')}>
                <span>Product Details Spec</span>
              </div>
            </>
          )}

          <div className={styles.navGroupLabel}>OPERATIONS</div>
          <div className={`${styles.navItem} ${activeTab === 'orders' ? styles.activeNav : ''}`} onClick={() => setActiveTab('orders')}>
            <span>Orders Management</span>
          </div>
          <div className={`${styles.navItem} ${activeTab === 'track-order' ? styles.activeNav : ''}`} onClick={() => setActiveTab('track-order')}>
            <span>Track Customer Order</span>
          </div>
          <div className={`${styles.navItem} ${activeTab === 'couriers' ? styles.activeNav : ''}`} onClick={() => setActiveTab('couriers')}>
            <span>Courier Connect</span>
          </div>
          <div className={`${styles.navItem} ${activeTab === 'erp' ? styles.activeNav : ''}`} onClick={() => setActiveTab('erp')}>
            <span>ERP & Remittance</span>
          </div>

          {role === 'superadmin' && (
            <>
              <div className={styles.navGroupLabel}>OWNER CONTROLS</div>
              <div className={`${styles.navItem} ${activeTab === 'salary' ? styles.activeNav : ''}`} onClick={() => setActiveTab('salary')}>
                <span>Salary Management</span>
              </div>
              <div className={`${styles.navItem} ${activeTab === 'insights' ? styles.activeNav : ''}`} onClick={() => setActiveTab('insights')}>
                <span>Owner Insights</span>
              </div>
            </>
          )}

          <div style={{ marginTop: 'auto' }} className={styles.navItem} onClick={handleLogout}>
            <span>Log Out</span>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className={styles.main}>
        <header className={styles.topHeader}>
          <h3>{activeTab.replace('-', ' ').toUpperCase()}</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <span>{role === 'superadmin' ? 'Shop Owner' : 'Staff Admin'}</span>
            <div style={{ width: '35px', height: '35px', background: role === 'superadmin' ? '#f1c40f' : '#3498db', borderRadius: '50%', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
              {role === 'superadmin' ? 'O' : 'A'}
            </div>
          </div>
        </header>

        <div className={styles.content}>
          {activeTab === 'dashboard' && (
            <DashboardOverview onNavigateTab={(tab) => setActiveTab(tab)} role={role} />
          )}

          {activeTab === 'orders' && (
            <div className="animate-fade-in">
              <div className={styles.statsGrid}>
                {stats.map((s, i) => (
                  <div key={i} className={styles.statCard}>
                    <h4>{s.label}</h4>
                    <p className={styles.statValue}>{s.value}</p>
                    <div className={`${styles.trend} ${s.isUp ? styles.up : styles.down}`}>
                      {s.isUp ? '↑' : '↓'} {s.trend} from last week
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.tableCard}>
                <div className={styles.cardHeader}>
                  <h3>Order Queue</h3>
                  <button className={styles.btnPrimarySm}>Bulk Export</button>
                </div>
                <table className={styles.adminTable}>
                  <thead>
                    <tr>
                      <th>Order ID</th><th>Customer</th><th>City</th><th>Method</th><th>Courier</th><th>Status</th><th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendingOrders.map(order => (
                      <tr key={order.id}>
                        <td><strong>{order.id}</strong></td>
                        <td>{order.customer}</td><td>{order.city}</td><td>{order.method}</td><td>{order.courier}</td>
                        <td><span className={styles.statusBadge} style={{ background: '#fff7e6', color: '#e47911' }}>{order.status}</span></td>
                        <td><button className={styles.btnSm} style={{ marginRight: '5px' }}>Confirm</button><button className={styles.btnSm}>Edit</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="animate-fade-in">
              <div className={styles.cardHeader} style={{ padding: '0 0 20px 0' }}>
                <h2 style={{ color: '#ffffff', fontWeight: '800' }}>Product Inventory (View Only)</h2>
              </div>

              <div className={styles.tableCard}>
                <table className={styles.adminTable}>
                  <thead>
                    <tr>
                      <th>Image</th><th>Product Name</th><th>Category</th><th>Price</th><th>SKU Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {manageProducts.map(p => (
                      <tr key={p.id || p.slug}>
                        <td><img src={p.image} style={{ borderRadius: '4px', width: '40px', height: '40px', objectFit: 'cover' }} alt={p.name} /></td>
                        <td>{p.name}</td><td>{p.category}</td><td>{p.price} ৳</td><td><strong>{p.sku ? (String(p.sku).toLowerCase().includes('units') ? p.sku : `${p.sku} Units`) : '0 Units'}</strong></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'manage-products' && (
            <div className="animate-fade-in">
              <div className={styles.cardHeader} style={{ padding: '0 0 20px 0' }}>
                <h2 style={{ color: '#ffffff', fontWeight: '800' }}>Product Management Hub</h2>
                <button className={styles.btnPrimarySm} onClick={openAddModal}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                  ADD NEW PRODUCT
                </button>
              </div>

              <div className={styles.tableCard}>
                <table className={styles.adminTable}>
                  <thead>
                    <tr>
                      <th>Image</th><th>Product Name</th><th>Price</th><th>Stock</th><th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {manageProducts.map(p => (
                      <tr key={p.id || p.slug}>
                        <td><img src={p.image} style={{ borderRadius: '8px', width: '40px', height: '40px', objectFit: 'cover' }} alt="" /></td>
                        <td>{p.name}</td><td>{p.price} ৳</td><td><strong>{p.sku ? (String(p.sku).toLowerCase().includes('units') ? p.sku : `${p.sku} Units`) : '0 Units'}</strong></td>
                        <td>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button onClick={() => openQuickView(p)} className={`${styles.btnSm} ${styles.btnView}`} title="Quick View">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                            </button>
                            <button onClick={() => openEditModal(p)} className={`${styles.btnSm} ${styles.btnEdit}`} title="Edit">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                            </button>
                            <button onClick={() => handleDeleteProduct(p)} className={`${styles.btnSm} ${styles.btnDelete}`} title="Delete">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'categories' && (
            <div className="animate-fade-in">
              <h2>Category Management</h2>
              <div className={styles.tableCard}>
                <div className={styles.cardHeader}>
                  <h3>Active Departments</h3>
                  <button className={styles.btnPrimarySm}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                    NEW CATEGORY
                  </button>
                </div>
                <table className={styles.adminTable}>
                  <thead>
                    <tr><th>Category Name</th><th>Sub-items</th><th>Visibility</th><th>Action</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Vape & E-Cigarettes</td><td>24 Products</td><td>Published</td><td><button className={styles.btnSm}>Manage</button></td></tr>
                    <tr><td>Electronics</td><td>56 Products</td><td>Published</td><td><button className={styles.btnSm}>Manage</button></td></tr>
                    <tr><td>Men's Fashion</td><td>112 Products</td><td>Hidden</td><td><button className={styles.btnSm}>Manage</button></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'details' && (
            <div className="animate-fade-in">
              <h2>Product Specifications & Details</h2>
              <div className={styles.tableCard} style={{ padding: '30px' }}>
                <p style={{ color: '#666', marginBottom: '20px' }}>Global configuration for product detail labels, size charts, and specification groups.</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
                    <h4 style={{ marginBottom: '10px' }}>Size Charts</h4>
                    <p style={{ fontSize: '0.85rem' }}>Standard shirt sizing, Shoe size (EU/US), Pant waist variants.</p>
                    <button className={styles.btnSm} style={{ marginTop: '10px' }}>Define Specs</button>
                  </div>
                  <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
                    <h4 style={{ marginBottom: '10px' }}>Attribute Groups</h4>
                    <p style={{ fontSize: '0.85rem' }}>Electronic specs (CPU, RAM), Vape specs (PG/VG, Coil Ohm).</p>
                    <button className={styles.btnSm} style={{ marginTop: '10px' }}>Manage Attributes</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'track-order' && (
            <div className="animate-fade-in">
              <h2>Order Recovery & Real-time Tracking</h2>
              <div className={styles.tableCard} style={{ padding: '30px' }}>
                <div style={{ display: 'flex', gap: '15px', marginBottom: '30px' }}>
                  <input type="text" placeholder="Enter Order ID or Tracking Number..." style={{ flex: 1, padding: '12px 20px', borderRadius: '8px', border: '1px solid #ddd' }} />
                  <button className={styles.btnPrimarySm} style={{ padding: '0 30px' }}>TRACK STATUS</button>
                </div>

                <div style={{ padding: '20px', background: '#fff9e6', borderRadius: '8px', border: '1px solid #ffe58f' }}>
                  <h4 style={{ color: '#856404', marginBottom: '10px' }}>Active Shipment Status (Pathao API Sync)</h4>
                  <ul style={{ listStyle: 'none', margin: 0, padding: 0, fontSize: '0.9rem' }}>
                    <li style={{ padding: '8px 0', borderBottom: '1px solid rgba(0,0,0,0.05)' }}><strong>Order #DM4592:</strong> Out for Delivery (Rider: Karim Uddin)</li>
                    <li style={{ padding: '8px 0', borderBottom: '1px solid rgba(0,0,0,0.05)' }}><strong>Order #DM4593:</strong> Parcel Picked Up from WH-1</li>
                    <li style={{ padding: '8px 0' }}><strong>Order #DM4594:</strong> Awaiting Pickup</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'couriers' && (
            <div className="animate-fade-in">
              <h2>Courier API Integrations</h2>
              <div className={styles.tableCard}>
                <table className={styles.adminTable}>
                  <thead>
                    <tr><th>Service Name</th><th>API Status</th><th>Orders Synced</th><th>Sync Actions</th></tr>
                  </thead>
                  <tbody>
                    {courierStatus.map(c => (
                      <tr key={c.courier}>
                        <td><strong>{c.courier}</strong></td>
                        <td><span style={{ color: '#28a745', fontWeight: '700' }}>● {c.api}</span></td>
                        <td>{c.orders}</td><td><button className={styles.btnSm}>Force Sync</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'erp' && (
            <div className="animate-fade-in">
              <h2>ERP COD Remittance</h2>
              <div className={styles.statsGrid} style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                <div className={styles.statCard}>
                  <h4>Unreconciled COD</h4><p className={styles.statValue}>12,450 ৳</p>
                  <button className={styles.btnPrimarySm} style={{ marginTop: '15px' }}>Start Reconciliation</button>
                </div>
                <div className={styles.statCard}>
                  <h4>Remitted This Month</h4><p className={styles.statValue}>145,900 ৳</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'insights' && role === 'superadmin' && (
            <div className="animate-fade-in">
              <h2>Owner Business Insights</h2>
              <div className={styles.statsGrid}>
                <div className={styles.statCard} style={{ borderLeft: '4px solid #28a745' }}>
                  <h4>Total Earnings (Year)</h4><p className={styles.statValue}>2,450,900 ৳</p>
                </div>
                <div className={styles.statCard} style={{ borderLeft: '4px solid #007bff' }}>
                  <h4>Net Profit</h4><p className={styles.statValue}>850,200 ৳</p>
                </div>
                <div className={styles.statCard} style={{ borderLeft: '4px solid #dc3545' }}>
                  <h4>Operational Loss</h4><p className={styles.statValue}>42,150 ৳</p>
                </div>
                <div className={styles.statCard} style={{ borderLeft: '4px solid #f39c12' }}>
                  <h4>Daily Avg Sales</h4><p className={styles.statValue}>22,400 ৳</p>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginTop: '30px' }}>
                <div className={styles.tableCard}>
                  <div className={styles.cardHeader}><h3>Daily Sales</h3></div>
                  <table className={styles.adminTable}>
                    <thead><tr><th>Date</th><th>Orders</th><th>Revenue</th></tr></thead>
                    <tbody>
                      <tr><td>May 12, 2026</td><td>24</td><td>45,000 ৳</td></tr>
                      <tr><td>May 11, 2026</td><td>18</td><td>32,100 ৳</td></tr>
                    </tbody>
                  </table>
                </div>
                <div className={styles.tableCard}>
                  <div className={styles.cardHeader}><h3>Top Categories</h3></div>
                  <table className={styles.adminTable}>
                    <thead><tr><th>Category</th><th>Items Sold</th><th>Growth</th></tr></thead>
                    <tbody>
                      <tr><td>Electronics</td><td>452</td><td>+22%</td></tr>
                      <tr><td>Fashion</td><td>381</td><td>+15%</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'salary' && (
            role === 'superadmin' ? (
              <SalaryManagement />
            ) : (
              <div style={{ padding: '60px 20px', textAlign: 'center', color: '#ff6b81', background: '#18181b', borderRadius: '16px', border: '1px solid #27272a', margin: '20px 0' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '800', margin: '0 0 10px 0' }}>🔒 Access Denied</h2>
                <p style={{ color: '#a1a1aa', margin: 0 }}>Salary Management & Payroll Control is restricted strictly to Shop Owner (Superadmin).</p>
              </div>
            )
          )}
        </div>
      </main>

      {isAddModalOpen && (
        <ProductFormModal
          onClose={() => setIsAddModalOpen(false)}
          onSave={handleSaveProduct}
          initialData={selectedProduct}
          readOnly={isViewOnly}
        />
      )}

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onConfirm={confirmDelete}
        onCancel={() => setIsDeleteModalOpen(false)}
        productName={productToDelete?.name}
      />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
