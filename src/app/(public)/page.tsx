import React from 'react';
import styles from './shared.module.css';
import { Brain, ArrowRight, Gamepad, Bot, LineChart, Target } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className={styles.container}>
      <div className={styles.blob1}></div>
      <div className={styles.blob2}></div>
      <div className={styles.blob3}></div>

      <nav className={styles.nav}>
        <div className={styles.logo}>
          <Brain size={20} className={styles.logoIcon} />
          <span>NeuroBuddy AI</span>
        </div>
        <div className={styles.navLinks}>
          <Link href="/login" className={styles.navLink}>Login</Link>
          <Link href="/dashboard" className={`${styles.navLink} ${styles.navLinkActive}`}>Get Started</Link>
        </div>
      </nav>

      <main className={styles.bentoGrid} style={{ marginTop: '40px' }}>
        
        <div className={`${styles.glassCard} ${styles.span3h}`} style={{ textAlign: 'center', gridColumn: 'span 4', alignItems: 'center' }}>
          <p className={styles.metricLabel} style={{ marginBottom: '16px', color: '#00AEEF' }}>AI-POWERED LEARNING FOR EVERY MIND</p>
          <h1 className={styles.title} style={{ fontSize: '3.5rem', marginBottom: '24px' }}>Unlock Every Student’s Potential</h1>
          <p className={styles.subtitle} style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto 32px auto', textAlign: 'center' }}>
            Gamified cognitive assessments, AI-powered tutoring, and personalized learning — designed for students with Autism, ADHD, and Dyslexia.
          </p>
          <Link href="/dashboard" style={{ textDecoration: 'none' }}>
            <button className={styles.ctaButton} style={{ margin: '0 auto' }}>
              Start Your Journey <ArrowRight size={16} />
            </button>
          </Link>
          <p className={styles.subtitleSmall} style={{ marginTop: '16px' }}>
            Free to use · No credit card required · Built for accessibility
          </p>
        </div>

        <div className={`${styles.glassCard}`}>
          <div className={styles.iconWrapperSmall}><Gamepad size={20} /></div>
          <h2 className={styles.cardHeader}>Cognitive Games</h2>
          <p className={styles.subtitleSmall}>Interactive memory and pattern tasks that adapt to learner limits.</p>
        </div>

        <div className={`${styles.glassCard}`}>
          <div className={styles.iconWrapperSmall}><Bot size={20} /></div>
          <h2 className={styles.cardHeader}>AI Tutor</h2>
          <p className={styles.subtitleSmall}>Context-aware assistance providing personalized structured guidance.</p>
        </div>

        <div className={`${styles.glassCard}`}>
          <div className={styles.iconWrapperSmall}><LineChart size={20} /></div>
          <h2 className={styles.cardHeader}>Progress Tracking</h2>
          <p className={styles.subtitleSmall}>View real-time graphs measuring reaction, focus, and cognition.</p>
        </div>

        <div className={`${styles.glassCard}`}>
          <div className={styles.iconWrapperSmall}><Target size={20} /></div>
          <h2 className={styles.cardHeader}>Personalized Paths</h2>
          <p className={styles.subtitleSmall}>Automatic learning path adjustments based on live performance data.</p>
        </div>

      </main>

      <footer style={{ marginTop: 'auto', padding: '24px', textAlign: 'center', zIndex: 2, color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>
        <p>© 2026 NeuroBuddy AI. Supporting neurodiverse learners worldwide.</p>
        <p>Made with Emergent</p>
      </footer>
    </div>
  );
}