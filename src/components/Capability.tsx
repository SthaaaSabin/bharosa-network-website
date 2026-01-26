"use client";

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Capability.module.css';

interface ExpertiseItem {
    id: number;
    title: string;
    description: string;
    color: string;
    image?: string;
}

const expertiseData: ExpertiseItem[] = [
    {
        id: 1,
        title: "Mobility Infrastructure",
        description: "Enterprise-grade platforms for ride-hailing, fleet management, and logistics optimization.",
        color: "#FF6B6B",
        image: "/mobility-infrastructure.png"
    },
    {
        id: 2,
        title: "Enterprise ERP",
        description: "Cloud-native resource planning architectures for complex multi-national operations.",
        color: "#4ECDC4",
        image: "/enterprise-erp.png"
    },
    {
        id: 3,
        title: "Digital Commerce",
        description: "High-concurrency marketplace engines supporting millions of daily transactions.",
        color: "#45B7D1",
        image: "/digital-commerce-new.png"
    },
    {
        id: 4,
        title: "Hospitality Ops",
        description: "Integrated POS and kitchen management systems for chain restaurant operations.",
        color: "#FFA07A",
        image: "/hospitality-ops.png"
    },
    {
        id: 5,
        title: "PropTech",
        description: "IoT-enabled facility management and automated tenant experience platforms.",
        color: "#98FB98",
        image: "/proptech.png"
    },
    {
        id: 6,
        title: "Direct to Consumer",
        description: "Headless commerce solutions enabling rapid brand scalability and identity.",
        color: "#DDA0DD",
        image: "/direct-to-consumer.png"
    }
];

const Capability = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isMobile, setIsMobile] = useState(false);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth <= 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const resetTimer = () => {
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = setInterval(() => {
            setActiveIndex((current) => (current + 1) % expertiseData.length);
        }, 5000);
    };

    useEffect(() => {
        resetTimer();
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, []);

    const handleDotClick = (index: number) => {
        setActiveIndex(index);
        resetTimer();
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % expertiseData.length);
        resetTimer();
    };

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + expertiseData.length) % expertiseData.length);
        resetTimer();
    };

    return (
        <section id="expertise" className={styles.capability}>
            {/* Optimized Background Layer */}
            <motion.div
                className={styles.backgroundLayer}
                initial={false}
                animate={{ backgroundColor: expertiseData[activeIndex].color }}
                transition={{ duration: 0.8 }}
            />

            <div className={styles.container}>
                <div className={styles.header}>
                    <motion.h2
                        className={styles.headline}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Our Expertise
                    </motion.h2>
                    <motion.p
                        className={styles.subheadline}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        Delivering outcome-focused solutions across diverse industries.
                    </motion.p>
                </div>

                <div className={styles.carouselWrapper}>
                    <div className={styles.cardsContainer}>
                        <AnimatePresence mode="popLayout" initial={false}>
                            {expertiseData.map((item, index) => {
                                const isCenter = index === activeIndex;
                                const isPrev = index === (activeIndex - 1 + expertiseData.length) % expertiseData.length;
                                const isNext = index === (activeIndex + 1) % expertiseData.length;

                                if (!isCenter && !isPrev && !isNext && !isMobile) return null;
                                if (!isCenter && isMobile) return null;

                                return (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{
                                            opacity: 0,
                                            scale: 0.8,
                                            x: isNext ? 300 : isPrev ? -300 : 0
                                        }}
                                        animate={{
                                            opacity: isCenter ? 1 : 0.4,
                                            scale: isCenter ? 1 : 0.85,
                                            x: isCenter ? 0 : (isPrev ? (isMobile ? -100 : -350) : (isMobile ? 100 : 350)),
                                            zIndex: isCenter ? 10 : 5,
                                            filter: isCenter ? "blur(0px)" : "blur(2px)"
                                        }}
                                        exit={{ opacity: 0, scale: 0.5 }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 260,
                                            damping: 25
                                        }}
                                        className={`${styles.card} ${isCenter ? styles.active : ''}`}
                                        onClick={() => !isCenter && handleDotClick(index)}
                                        drag={isMobile ? "x" : false}
                                        dragConstraints={{ left: 0, right: 0 }}
                                        onDragEnd={(_, info) => {
                                            if (info.offset.x > 50) handlePrev();
                                            else if (info.offset.x < -50) handleNext();
                                        }}
                                    >
                                        <div
                                            className={styles.cardImage}
                                            style={{
                                                backgroundImage: item.image ? `url(${item.image})` : 'none',
                                                backgroundColor: item.image ? 'transparent' : item.color,
                                                backgroundSize: 'cover',
                                                backgroundPosition: 'center'
                                            }}
                                        />
                                        <div className={styles.cardOverlay} />

                                        <div className={styles.cardContent}>
                                            <h3 className={styles.cardTitle}>{item.title}</h3>
                                            <motion.p
                                                className={styles.cardDesc}
                                                animate={{ opacity: isCenter ? 1 : 0 }}
                                            >
                                                {item.description}
                                            </motion.p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </div>
                </div>

                <div className={styles.indicators}>
                    {expertiseData.map((_, index) => (
                        <div
                            key={index}
                            className={`${styles.dot} ${index === activeIndex ? styles.active : ''}`}
                            onClick={() => handleDotClick(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Capability;
