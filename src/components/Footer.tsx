'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import styles from './Footer.module.css';
import SplashCursor from './SplashCursor';

const Footer = () => {
    const pathname = usePathname();
    const isHome = pathname === '/';

    // Helper to generate correct hash links
    const getLink = (hash: string) => isHome ? hash : `/${hash}`;

    return (
        <footer id="footer" className={styles.footer} style={{ position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
                <SplashCursor />
            </div>
            <div className="container" style={{ position: 'relative', zIndex: 1, pointerEvents: 'none' }}>
                <div style={{ pointerEvents: 'auto' }}>
                    <div className={styles.top}>
                        {/* Column 1: Brand & Positioning */}
                        <div className={styles.column} style={{ flex: '1.5' }}>
                            <Image
                                src="/bharosa-logo-v2.png"
                                alt="Bharosa Network"
                                width={80}
                                height={80}
                                className={styles.logoImage}
                                style={{ marginBottom: '1rem' }}
                            />
                            <p className={styles.positioning}>
                                Enterprise-grade digital infrastructure for a connected world.
                            </p>
                            <div className={styles.socials} style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
                                <a href="#" aria-label="X (Twitter)" style={{ opacity: 0.7 }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                                </a>
                                <a href="#" aria-label="Instagram" style={{ opacity: 0.7 }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                                </a>
                                <a href="#" aria-label="Facebook" style={{ opacity: 0.7 }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                                </a>
                            </div>
                        </div>

                        {/* Column 2: Platforms */}
                        <div className={styles.column}>
                            <h4 className={styles.columnTitle}>Platforms</h4>
                            <ul className={styles.linkList}>
                                <li><Link href="/products/1">E-sawari</Link></li>
                                <li><Link href="/products/2">Utpadak</Link></li>
                                <li><Link href="/products/3">Gharsacho</Link></li>

                                <li><Link href="/products/5">Reban Nepal</Link></li>
                                <li><Link href="/products/6">Moletole</Link></li>
                                <li><Link href="/products/7">Hamro Food</Link></li>
                            </ul>
                        </div>

                        {/* Column 3: Company */}
                        <div className={styles.column}>
                            <h4 className={styles.columnTitle}>Company</h4>
                            <ul className={styles.linkList}>
                                <li><Link href={getLink('#trust')}>About</Link></li>
                                <li><Link href={getLink('#expertise')}>Expertise</Link></li>
                                <li><Link href={getLink('#team')}>Team</Link></li>
                                <li><Link href={getLink('#footer')}>Contact</Link></li>
                            </ul>
                        </div>

                        {/* Column 4: Contact */}
                        <div className={styles.column}>
                            <h4 className={styles.columnTitle}>Contact</h4>
                            <p className={styles.contactItem}><a href="mailto:bharosanet@gmail.com" target="_blank" rel="noopener noreferrer">bharosanet@gmail.com</a></p>
                            <p className={styles.contactItem} style={{ marginTop: '0.5rem', opacity: 0.6 }}>Jwagal, Kathmandu, Nepal</p>
                            <a href="mailto:bharosanet@gmail.com" className={styles.inquiryLink} target="_blank" rel="noopener noreferrer">Partner with us →</a>
                        </div>
                    </div>

                    <div className={styles.bottom}>
                        <div className={styles.copyright}>
                            &copy; {new Date().getFullYear()} Bharosa Network Pvt Ltd. All rights reserved.
                        </div>
                        <div className={styles.legal}>
                            <a href="#">Privacy Policy</a>
                            <span className={styles.separator}>•</span>
                            <a href="#">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
