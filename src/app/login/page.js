'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './login.module.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(email, password);
    if (success) {
      router.push('/checkout');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className={styles.loginPage}>
      <div className={styles.hero}>
        <div className="container text-center">
          <h1>Customer Login</h1>
          <nav className={styles.breadcrumbs}>
            <Link href="/">Home</Link> / <span>Login</span>
          </nav>
        </div>
      </div>

      <div className="container">
        <div className={styles.loginContainer}>
          <div className={styles.loginCard}>
            <h2>Registered Customers</h2>
            <p>If you have an account, sign in with your email address.</p>
            
            {error && <div className={styles.error}>{error}</div>}

            <form className={styles.form} onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
              <div className={styles.inputGroup}>
                <label>Email <span>*</span></label>
                <input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                />
              </div>
              <div className={styles.inputGroup}>
                <label>Password <span>*</span></label>
                <input 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  required 
                />
              </div>
              
              <div className={styles.actions}>
                <button type="submit" className={styles.loginBtn}>LOG IN</button>
                <a href="#" className={styles.forgot}>Forgot Your Password?</a>
              </div>
            </form>
          </div>

          <div className={styles.newCustomerCard}>
            <h2>New Customers</h2>
            <p>Creating an account has many benefits: check out faster, keep more than one address, track orders and more.</p>
            <Link href="/register" className={styles.registerBtn}>CREATE AN ACCOUNT</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
