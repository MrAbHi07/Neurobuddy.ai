"use client";
import React, { useEffect } from 'react';
import styles from '../../shared.module.css';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Brain, ArrowRight } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();

  useEffect(() => {
    if (localStorage.getItem('neurobuddy_auth')) {
      router.push('/dashboard');
    }
  }, [router]);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('neurobuddy_auth', 'true');
    router.push('/dashboard');
  };

  return (
    <div className={styles.container}>
      <div className={styles.blob2} style={{ left: '10%', top: '20%' }}></div>
      <div className={styles.blob3} style={{ right: '10%', bottom: '20%' }}></div>
      
      <nav className={styles.nav}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <div className={styles.logo}>
            <Brain size={24} className={styles.logoIcon} />
            <span>NeuroBuddy AI</span>
          </div>
        </Link>
      </nav>

      <main style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', padding: '24px' }}>
        <div className={styles.glassCard} style={{ width: '100%', maxWidth: '400px', padding: '40px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h1 className={styles.title} style={{ fontSize: '2rem', marginBottom: '8px' }}>Create Account</h1>
            <p className={styles.subtitleSmall}>Join NeuroBuddy AI today</p>
          </div>

          <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem', marginBottom: '8px' }}>Full Name</label>
              <input 
                type="text" 
                required
                placeholder="John Doe" 
                style={{
                  width: '100%',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '12px',
                  padding: '12px 16px',
                  color: 'white',
                  outline: 'none',
                  fontSize: '1rem',
                  transition: 'border-color 0.2s',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem', marginBottom: '8px' }}>Email Address</label>
              <input 
                type="email" 
                required
                placeholder="john@example.com" 
                style={{
                  width: '100%',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '12px',
                  padding: '12px 16px',
                  color: 'white',
                  outline: 'none',
                  fontSize: '1rem',
                  transition: 'border-color 0.2s',
                  boxSizing: 'border-box'
                }}
              />
            </div>
            
            <div>
              <label style={{ display: 'block', color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem', marginBottom: '8px' }}>Password</label>
              <input 
                type="password" 
                required
                placeholder="••••••••" 
                style={{
                  width: '100%',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '12px',
                  padding: '12px 16px',
                  color: 'white',
                  outline: 'none',
                  fontSize: '1rem',
                  transition: 'border-color 0.2s',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <button type="submit" className={styles.ctaButton} style={{ width: '100%', marginTop: '12px', padding: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              Create Account <ArrowRight size={18} />
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '24px', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
             Already have an account? <Link href="/login" style={{ color: '#00AEEF', textDecoration: 'none', fontWeight: 'bold' }}>Log in</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
