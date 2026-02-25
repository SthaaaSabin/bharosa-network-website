'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { products } from '../../../data/products';
import styles from './product.module.css';
import Header from '@/components/Header';

// SVG 
const ChevronUp = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m18 15-6-6-6 6" />
    </svg>
);

const ChevronDown = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m6 9 6 6 6-6" />
    </svg>
);

export default function ProductShowcase() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const [slideDirection, setSlideDirection] = useState<'up' | 'down' | null>(null);
    const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const autoPlayTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const slideDirectionTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const touchStartRef = useRef<number>(0);
    const deltaAccumulatorRef = useRef<number>(0);
    const lastScrollTimeRef = useRef<number>(0);
    const showcaseRef = useRef<HTMLDivElement>(null);

    const activeProduct = products[activeIndex];

    // Auto-rotation and general cleanup
    useEffect(() => {
        if (isAutoPlaying) {
            const interval = setInterval(() => {
                setActiveIndex((current) => (current + 1) % products.length);
            }, 10000);
            return () => clearInterval(interval);
        }
    }, [isAutoPlaying]);

    useEffect(() => {
        const scrollTimeout = scrollTimeoutRef.current;
        const autoPlayTimeout = autoPlayTimeoutRef.current;
        const slideDirectionTimeout = slideDirectionTimeoutRef.current;
        return () => {
            if (scrollTimeout) clearTimeout(scrollTimeout);
            if (autoPlayTimeout) clearTimeout(autoPlayTimeout);
            if (slideDirectionTimeout) clearTimeout(slideDirectionTimeout);
        };
    }, []);

    const resetAutoPlay = () => {
        setIsAutoPlaying(false);
        if (autoPlayTimeoutRef.current) clearTimeout(autoPlayTimeoutRef.current);
        autoPlayTimeoutRef.current = setTimeout(() => setIsAutoPlaying(true), 20000);
    };

    const handleDotClick = (index: number) => {
        setActiveIndex(index);
        resetAutoPlay();
    };

    const handleNext = () => {
        setSlideDirection('up');
        if (slideDirectionTimeoutRef.current) clearTimeout(slideDirectionTimeoutRef.current);
        slideDirectionTimeoutRef.current = setTimeout(() => {
            setActiveIndex((current) => (current + 1) % products.length);
            setSlideDirection(null);
        }, 50);

        resetAutoPlay();
    };

    const handlePrev = () => {
        setSlideDirection('down');
        if (slideDirectionTimeoutRef.current) clearTimeout(slideDirectionTimeoutRef.current);
        slideDirectionTimeoutRef.current = setTimeout(() => {
            setActiveIndex((current) => (current - 1 + products.length) % products.length);
            setSlideDirection(null);
        }, 50);

        resetAutoPlay();
    };

    const handleScroll = (e: React.WheelEvent) => {
        e.preventDefault();
        e.stopPropagation();

        const now = e.timeStamp;
        const timeSinceLastScroll = now - lastScrollTimeRef.current;

        if (timeSinceLastScroll > 200) {
            deltaAccumulatorRef.current = 0;
        }

        lastScrollTimeRef.current = now;
        deltaAccumulatorRef.current += e.deltaY;

        const threshold = 30;

        if (Math.abs(deltaAccumulatorRef.current) > threshold) {
            if (scrollTimeoutRef.current) {
                clearTimeout(scrollTimeoutRef.current);
            }

            if (deltaAccumulatorRef.current > 0) {
                // Scroll Down -> Next Product (Looping)
                setSlideDirection('up');
                if (slideDirectionTimeoutRef.current) clearTimeout(slideDirectionTimeoutRef.current);
                slideDirectionTimeoutRef.current = setTimeout(() => {
                    setActiveIndex((current) => (current + 1) % products.length);
                    setSlideDirection(null);
                }, 20);
            } else {
                // Scroll Up -> Prev Product (Looping)
                setSlideDirection('down');
                if (slideDirectionTimeoutRef.current) clearTimeout(slideDirectionTimeoutRef.current);
                slideDirectionTimeoutRef.current = setTimeout(() => {
                    setActiveIndex((current) => (current - 1 + products.length) % products.length);
                    setSlideDirection(null);
                }, 20);
            }

            deltaAccumulatorRef.current = 0;
            resetAutoPlay();
        }
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartRef.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        const touchEnd = e.changedTouches[0].clientY;
        const diff = touchStartRef.current - touchEnd;
        const threshold = 50;

        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                // Swipe Up -> Next
                setSlideDirection('up');
                if (slideDirectionTimeoutRef.current) clearTimeout(slideDirectionTimeoutRef.current);
                slideDirectionTimeoutRef.current = setTimeout(() => {
                    setActiveIndex((current) => (current + 1) % products.length);
                    setSlideDirection(null);
                }, 50);
            } else {
                // Swipe Down -> Prev
                setSlideDirection('down');
                if (slideDirectionTimeoutRef.current) clearTimeout(slideDirectionTimeoutRef.current);
                slideDirectionTimeoutRef.current = setTimeout(() => {
                    setActiveIndex((current) => (current - 1 + products.length) % products.length);
                    setSlideDirection(null);
                }, 50);
            }
            resetAutoPlay();
        }
    };

    // Guard Clause to prevent crash
    if (!activeProduct) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50">
                <Header />
                <div className="text-gray-500">Loading Product...</div>
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Header />

            <main
                className={`${styles.showcaseMain} ${styles.productTheme} flex-grow relative`}
                style={{
                    '--theme-color': activeProduct.themeColor || '#333'
                } as React.CSSProperties}
            >
                {/* Back Link */}
                <Link href="/#work" className={styles.backLink}>
                    ← Back
                </Link>

                {/* Main Showcase Container */}
                <div
                    className={styles.showcaseContainer}
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                    ref={showcaseRef}
                >
                    {/* Left: Logo Section */}
                    <div className={styles.logoSection}>
                        <div
                            className={styles.logoContainer}
                            key={activeIndex}
                            style={{
                                transform: slideDirection === 'up' ? 'translateY(-30px)' : slideDirection === 'down' ? 'translateY(30px)' : 'translateY(0)',
                                opacity: slideDirection ? 0.3 : 1
                            }}
                        >
                            <div
                                className={styles.logoCircle}
                                onClick={() => activeProduct.website && window.open(activeProduct.website, '_blank')}
                                style={{
                                    flexDirection: 'column',
                                    gap: '1rem',
                                    cursor: activeProduct.website ? 'pointer' : 'default',
                                    backgroundColor: activeProduct.themeColor || 'rgba(255, 255, 255, 0.9)',
                                    boxShadow: activeProduct.themeColor ? `0 15px 40px ${activeProduct.themeColor}40` : undefined
                                }}
                            >
                                {activeProduct.logo ? (
                                    <Image
                                        src={activeProduct.logo}
                                        alt={`${activeProduct.name} Logo`}
                                        className={styles.logoImage}
                                        width={160}
                                        height={160}
                                        priority
                                    />
                                ) : (
                                    <span
                                        className={styles.logoText}
                                        style={{ color: activeProduct.themeColor ? '#ffffff' : undefined }}
                                    >
                                        {activeProduct.name}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Center: Navigation Dots with Buttons */}
                    <div className={styles.navigationDots}>
                        {/* Prev Button (Up Arrow) */}
                        <button
                            className={styles.navButton}
                            onClick={handlePrev}
                            aria-label="Previous Product"
                        >
                            <ChevronUp />
                        </button>

                        {products.map((product, index) => (
                            <button
                                key={product.id}
                                className={`${styles.dot} ${index === activeIndex ? styles.dotActive : ''}`}
                                onClick={() => handleDotClick(index)}
                                aria-label={`View ${product.name}`}
                            />
                        ))}

                        {/* Next Button (Down Arrow) */}
                        <button
                            className={styles.navButton}
                            onClick={handleNext}
                            aria-label="Next Product"
                        >
                            <ChevronDown />
                        </button>
                    </div>

                    {/* Right: Details Section */}
                    <div className={styles.detailsSection} onWheel={handleScroll}>
                        <div
                            className={styles.detailsContent}
                            key={activeIndex}
                            style={{
                                transform: slideDirection === 'up' ? 'translateY(-30px)' : slideDirection === 'down' ? 'translateY(30px)' : 'translateY(0)',
                                opacity: slideDirection ? 0.3 : 1
                            }}
                        >
                            <span className={styles.categoryLabel}>{activeProduct.category}</span>
                            <h1 className={styles.productTitle}>{activeProduct.name}</h1>
                            <p className={styles.productDescription}>{activeProduct.description}</p>



                            {/* Project Overview */}
                            {activeProduct.challenge && (
                                <div className={styles.projectSection}>
                                    <h3 className={styles.sectionHeading}>About the Project</h3>
                                    <p className={styles.sectionText}>{activeProduct.challenge}</p>
                                </div>
                            )}

                            {/* Meta Info */}
                            {activeProduct.client && (
                                <div className={styles.metaInfo}>
                                    <div className={styles.metaItem}>
                                        <span className={styles.metaLabel}>OWNED BY</span>
                                        <span className={styles.metaValue}>{activeProduct.client}</span>
                                    </div>
                                    <div className={styles.metaItem}>
                                        <span className={styles.metaLabel}>Timeline</span>
                                        <span className={styles.metaValue}>{activeProduct.timeline}</span>
                                    </div>
                                    {activeProduct.role && (
                                        <div className={styles.metaItem}>
                                            <span className={styles.metaLabel}>Services</span>
                                            <span className={styles.metaValue}>{activeProduct.role}</span>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Tech Stack */}
                            {activeProduct.techStack && (
                                <div className={styles.techSection}>
                                    <h3 className={styles.sectionHeading}>Technologies</h3>
                                    <div className={styles.techStackCompact}>
                                        {activeProduct.techStack.map((tech, idx) => {
                                            const techKey = tech.toLowerCase().replace('.', '').replace(' ', '');
                                            return (
                                                <span key={idx} className={styles.techBadge}>
                                                    <TechIcon name={techKey} />
                                                    {tech}
                                                </span>
                                            )
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Progress Indicator */}
                <div className={styles.progressBar}>
                    <div
                        className={styles.progressFill}
                        style={{
                            animation: isAutoPlaying ? 'progress 10s linear infinite' : 'none',
                            animationPlayState: isAutoPlaying ? 'running' : 'paused'
                        }}
                    />
                </div>
            </main>
        </div>
    );
}

// Tech Icons Component
const TechIcon = ({ name }: { name: string }) => {
    // Map of tech names to simple icons (simplified SVGs)
    const icons: Record<string, React.ReactNode> = {
        react: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="2" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
        ),
        nodejs: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zM12 22V12M12 12L3 7M12 12l9-5" />
            </svg>
        ),
        nextjs: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM13 2v7h7" />
            </svg>
        ),
        postgresql: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" />
            </svg>
        ),
        mongodb: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v18M12 3L7 8M12 3l5 5" />
            </svg>
        ),
        reactnative: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2" /><path d="M12 18h.01" />
            </svg>
        ),
        flutter: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m13 10-6 7h10l-6 7" /><path d="m17 10-6-7H1l6 7" />
            </svg>
        ),
        aws: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
        ),
        khalti: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" />
            </svg>
        ),
        cloudinary: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.5 19a5.5 5.5 0 0 0-5.5-5.5 5.5 5.5 0 0 0-5.5 5.5" /><path d="M12 13.5V2" />
            </svg>
        ),
        socketio: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><path d="M12 8l4 4-4 4" />
            </svg>
        ),
        redis: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" />
            </svg>
        ),
        stripe: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
        )
    };

    return icons[name] || (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" />
        </svg>
    );
};
