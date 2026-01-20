"use client";

import styles from './Hero.module.css';

import SplashCursor from './SplashCursor';

const Hero = () => {
    return (
        <section className={styles.hero}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
                <SplashCursor />
            </div>
            <div className={`container ${styles.heroContainer}`} style={{ position: 'relative', zIndex: 1 }}>
                {/* Main Company Info - Centered or Full Width */}
                <div className={styles.contentLeft}>
                    <div className={styles.badge}>Global Technology Infrastructure</div>
                    <h1 className={styles.mainTitle}>
                        Powering the Digital Economy
                    </h1>
                    <p className={styles.subtext}>
                        Bharosa Network architects the platforms that drive mobility, commerce, and enterprise efficiency at scale.
                    </p>
                    <div className={styles.actions}>
                        <a href="#footer" className={styles.primaryBtn}>
                            Partner With Us
                        </a>
                        <a href="#expertise" className={styles.secondaryBtn}>
                            Explore Solutions
                        </a>
                    </div>
                </div>

                {/* AI Chat Button (Positioned Bottom Left) */}
                <button className={styles.aiChatBtn} aria-label="AI Assistant" onClick={() => alert("AI Assistant: How can I help you navigate Bharosa Network?")}>
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="#000">
                        <path d="M20,2H4C2.9,2,2,2.9,2,4v18l4-4h14c1.1,0,2-0.9,2-2V4C22,2.9,21.1,2,20,2z M9,11H7V9h2V11z M13,11h-2V9h2V11z M17,11h-2V9h2V11z" />
                    </svg>
                </button>
            </div>
        </section>
    );
};

export default Hero;
