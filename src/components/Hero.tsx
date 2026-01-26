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

            </div>
        </section>
    );
};

export default Hero;
