"use client";

import { motion } from 'framer-motion';
import styles from './Hero.module.css';
import SplashCursor from './SplashCursor';

interface HeroProps {
    data?: {
        badge: string;
        title: string;
        subtitle: string;
    };
}

const Hero = ({ data }: HeroProps) => {
    const badge = data?.badge || "Global Technology Infrastructure";
    const title = data?.title || "Powering the Digital Economy";
    const subtitle = data?.subtitle || "Bharosa Network architects the platforms that drive mobility, commerce, and enterprise efficiency at scale.";

    // Split title into words for individual animation if desired, or just animate the whole thing
    const words = title.split(" ");

    return (
        <section className={styles.hero}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
                <SplashCursor />
            </div>
            <div className={`container ${styles.heroContainer}`} style={{ position: 'relative', zIndex: 1 }}>
                {/* Main Company Info - Centered or Full Width */}
                <div className={styles.contentLeft}>
                    <motion.div
                        className={styles.badge}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        {badge}
                    </motion.div>

                    <motion.h1
                        className={styles.mainTitle}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        whileHover={{
                            scale: 1.02,
                            filter: "brightness(1.2)",
                            transition: { duration: 0.3 }
                        }}
                    >
                        {words.map((word, i) => (
                            <motion.span
                                key={i}
                                style={{ display: 'inline-block', marginRight: '0.2em' }}
                                whileHover={{
                                    y: -10,
                                    color: "#F59E0B",
                                    transition: { type: "spring", stiffness: 300 }
                                }}
                            >
                                {word}
                            </motion.span>
                        ))}
                    </motion.h1>

                    <motion.p
                        className={styles.subtext}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                    >
                        {subtitle}
                    </motion.p>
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
