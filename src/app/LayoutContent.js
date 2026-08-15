'use client';

import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import CartDrawer from '@/components/CartDrawer/CartDrawer';
import UserDrawer from '@/components/UserDrawer/UserDrawer';
import { useCart } from '@/context/CartContext';
import { usePathname } from 'next/navigation';

export default function LayoutContent({ children }) {
  const { isDrawerOpen, closeDrawer, cartItems, isUserDrawerOpen, closeUserDrawer } = useCart();
  const pathname = usePathname();
  const isAdminPage = pathname?.startsWith('/admin');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isAdminPage) {
    return (
      <main className="admin-layout-wrapper">
        {children}
      </main>
    );
  }

  return (
    <>
      <Header />
      <main className="main-content">
        {children}
      </main>
      <Footer />
      
      {/* Scroll to Top Arrow */}
      <div 
        className="scroll-top-btn" 
        onClick={scrollToTop} 
        style={{
          position: 'fixed',
          right: '25px',
          bottom: '25px',
          width: '45px',
          height: '45px',
          background: '#fff',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
          cursor: 'pointer',
          zIndex: 998,
          border: '1px solid #eee'
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2"><path d="M18 15l-6-6-6 6"></path></svg>
      </div>

      <UserDrawer 
        isOpen={isUserDrawerOpen} 
        onClose={closeUserDrawer} 
      />

      <CartDrawer 
        isOpen={isDrawerOpen} 
        onClose={closeDrawer} 
        cartItems={cartItems} 
      />
    </>
  );
}
