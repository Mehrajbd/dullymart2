'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import styles from './register.module.css';

export default function RegisterPage() {
  const [formData, setFormData] = useState({ name: '', lastName: '', email: '', password: '', repeatPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  
  const { register } = useAuth();
  const router = useRouter();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.repeatPassword) {
      setError('Passwords do not match');
      return;
    }
    
    const result = register({ ...formData });
    if (result.success) {
      router.push('/login');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className={styles.registerPage}>
      {/* Hero Section */}
      <div className={styles.hero}>
        <div className="container text-center">
          <h1>Create an account</h1>
          <nav className={styles.breadcrumbs}>
            <Link href="/">Home</Link> / <span>Create an account</span>
          </nav>
        </div>
      </div>

      <div className="container">
        <div className={styles.formCard}>
          <div className={styles.cardHeader}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
            <h2>Your information</h2>
          </div>

          {error && <div className={styles.error}>{error}</div>}

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.row}>
              <div className={styles.inputGroup}>
                <label>Your name: <span>*</span></label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>
              <div className={styles.inputGroup}>
                <label>Your last name: <span>*</span></label>
                <input 
                  type="text" 
                  name="lastName" 
                  value={formData.lastName} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label>Email: <span>*</span></label>
              <input 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleInputChange} 
                required 
              />
            </div>

            <div className={styles.row}>
              <div className={styles.inputGroup}>
                <label>Password: <span>*</span></label>
                <div className={styles.passwordWrapper}>
                  <input 
                    type={showPassword ? "text" : "password"} 
                    name="password" 
                    value={formData.password} 
                    onChange={handleInputChange} 
                    required 
                  />
                  <button 
                    type="button" 
                    className={styles.eyeBtn}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? '👁' : '👁‍🗨'}
                  </button>
                </div>
              </div>
              <div className={styles.inputGroup}>
                <label>Repeat Password: <span>*</span></label>
                <div className={styles.passwordWrapper}>
                  <input 
                    type={showConfirmPassword ? "text" : "password"} 
                    name="repeatPassword" 
                    value={formData.repeatPassword} 
                    onChange={handleInputChange} 
                    required 
                  />
                  <button 
                    type="button" 
                    className={styles.eyeBtn}
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? '👁' : '👁‍🗨'}
                  </button>
                </div>
              </div>
            </div>

            <button type="submit" className={styles.submitBtn}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg>
              SAVE INFORMATION
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
