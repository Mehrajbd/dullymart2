'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './admin.module.css';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'owner@dullymart.com' && password === 'owner123') {
      localStorage.setItem('isAdminLoggedIn', 'true');
      localStorage.setItem('adminRole', 'superadmin');
      router.push('/admin/dashboard');
    } else if (email === 'admin@dullymart.com' && password === 'admin123') {
      localStorage.setItem('isAdminLoggedIn', 'true');
      localStorage.setItem('adminRole', 'admin');
      router.push('/admin/dashboard');
    } else {
      alert('Invalid admin credentials.');
    }
  };

  return (
    <div className={styles.adminLogin}>
      <div className={styles.loginCard}>
        <h1>DullyMart Admin</h1>
        <form onSubmit={handleLogin}>
          <div className={styles.inputGroup}>
            <label>Admin Email</label>
            <input 
              type="email" 
              placeholder="admin@dullymart.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          <div className={styles.inputGroup}>
            <label>Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>
          <button type="submit" className={styles.loginBtn}>LOGIN TO PANEL</button>
        </form>
      </div>
    </div>
  );
}
