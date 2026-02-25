"use client";

import styles from './EcommerceSection.module.css';
import { motion } from 'framer-motion';
import SplashCursor from './SplashCursor';

const EcommerceSection = () => {
    return (
        <section id="kashree" className={styles.section}>
            {/* Background Animation Layer */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
                <SplashCursor />
            </div>

            <div className={styles.container}>
                <div className={styles.content}>
                    {/* Visual Side (Right on desktop, matches standard zig-zag or distinct from Trust text-left) */}
                    <motion.div
                        className={styles.visualContent}
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className={styles.card}>
                            <h3 className={styles.cardTitle}>Client Success: Kashree</h3>
                            <p className={styles.cardText}>
                                &quot;Bharosa transformed our local attire shop into a premium digital brand, handling everything from design to secure payments.&quot;
                            </p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div style={{ width: '40px', height: '40px', background: '#6f0c1c', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>K</div>
                                <div>
                                    <div style={{ color: 'white', fontWeight: '500' }}>Kashree.com</div>
                                    <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>Attire & More</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Text Side */}
                    <div className={styles.textContent}>
                        <motion.h2
                            className={styles.heading}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            Scaling from Shop to <br /> Digital Ecosystem.
                        </motion.h2>

                        <motion.p
                            className={styles.description}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            viewport={{ once: true }}
                        >
                            We specialize in helping business owners transition from social media pages and physical shops to their own fully-featured websites. Bharosa provides the technology, security, and design you need to own your platform.
                        </motion.p>

                        <motion.div
                            className={styles.ctaWrapper}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            viewport={{ once: true }}
                        >
                            <a href="https://kashree.com/" target="_blank" rel="noopener noreferrer" className={styles.ctaButton}>
                                Our Project
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </a>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EcommerceSection;
