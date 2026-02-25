"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import styles from './Header.module.css';

const Header = () => {
    const pathname = usePathname();
    const [isVisible, setIsVisible] = useState(true);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // Show if scrolling up OR at the very top (buffer of 10px)
            if (currentScrollY < lastScrollY.current || currentScrollY < 10) {
                setIsVisible(true);
            }
            // Hide if scrolling down AND past the top buffer
            else if (currentScrollY > lastScrollY.current && currentScrollY > 10) {
                setIsVisible(false);
            }

            lastScrollY.current = currentScrollY;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`${styles.header} ${!isVisible ? styles.hidden : ''}`}>
            <div className={`container ${styles.headerContainer}`}>
                <Link href="/" className={styles.logo}>
                    <Image
                        src="/bharosa-logo-v2.png"
                        alt="Bharosa Network"
                        width={60}
                        height={60}
                        className={styles.logoImage}
                        priority
                    />
                </Link>

                <nav className={styles.nav}>
                    <Link href="/products" className={styles.navLink}>Products</Link>
                    <Link href="/team" className={styles.navLink}>Team</Link>
                    <Link href="/contact" className={styles.navLink}>Contact</Link>
                </nav>

                <Link href="/contact" className="btn btn-primary">
                    Contact Us
                </Link>
            </div>
        </header>
    );
};

export default Header;
