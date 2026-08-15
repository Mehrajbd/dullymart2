import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { AuthProvider } from '@/context/AuthContext';
import LayoutContent from './LayoutContent';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'DullyMart | Your Online Shopping In BD',
  description: 'Shop the latest products at DullyMart. High quality, best prices, and same-day delivery.',
  keywords: ' DullyMart, online shopping',
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <LayoutContent>
                {children}
              </LayoutContent>
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
