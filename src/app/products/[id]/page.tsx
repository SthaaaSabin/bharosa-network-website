'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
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
    const touchStartRef = useRef<number>(0);
    const deltaAccumulatorRef = useRef<number>(0);
    const lastScrollTimeRef = useRef<number>(0);
    const showcaseRef = useRef<HTMLDivElement>(null);

    const activeProduct = products[activeIndex];

    // Auto-rotation
    useEffect(() => {
        if (!isAutoPlaying) return;
        const interval = setInterval(() => {
            setActiveIndex((current) => (current + 1) % products.length);
        }, 10000);
        return () => clearInterval(interval);
    }, [isAutoPlaying]);

    const handleDotClick = (index: number) => {
        setActiveIndex(index);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 20000);
    };

    const handleNext = () => {
        setSlideDirection('up');
        setTimeout(() => {
            setActiveIndex((current) => (current + 1) % products.length);
            setSlideDirection(null);
        }, 50);

        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 20000);
    };

    const handlePrev = () => {
        setSlideDirection('down');
        setTimeout(() => {
            setActiveIndex((current) => (current - 1 + products.length) % products.length);
            setSlideDirection(null);
        }, 50);

        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 20000);
    };

    const handleScroll = (e: React.WheelEvent) => {
        e.preventDefault();
        e.stopPropagation();

        const now = Date.now();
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
                setTimeout(() => {
                    setActiveIndex((current) => (current + 1) % products.length);
                    setSlideDirection(null);
                }, 20);
            } else {
                // Scroll Up -> Prev Product (Looping)
                setSlideDirection('down');
                setTimeout(() => {
                    setActiveIndex((current) => (current - 1 + products.length) % products.length);
                    setSlideDirection(null);
                }, 20);
            }

            deltaAccumulatorRef.current = 0;
            setIsAutoPlaying(false);

            scrollTimeoutRef.current = setTimeout(() => {
                setIsAutoPlaying(true);
            }, 20000);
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
                setTimeout(() => {
                    setActiveIndex((current) => (current + 1) % products.length);
                    setSlideDirection(null);
                }, 50);
            } else {
                // Swipe Down -> Prev
                setSlideDirection('down');
                setTimeout(() => {
                    setActiveIndex((current) => (current - 1 + products.length) % products.length);
                    setSlideDirection(null);
                }, 50);
            }
            setIsAutoPlaying(false);
            setTimeout(() => setIsAutoPlaying(true), 20000);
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
                                    <img
                                        src={activeProduct.logo}
                                        alt={`${activeProduct.name} Logo`}
                                        className={styles.logoImage}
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
                                        {activeProduct.techStack.map((tech, idx) => (
                                            <span key={idx} className={styles.techBadge}>
                                                {tech}
                                            </span>
                                        ))}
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
