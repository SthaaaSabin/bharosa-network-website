"use client";

import { useState, useEffect } from 'react';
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

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((current) => (current + 1) % expertiseData.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const handleDotClick = (index: number) => {
        setActiveIndex(index);
    };

    const getCardStyle = (index: number) => {
        if (index === activeIndex) return `${styles.card} ${styles.active}`;

        const prevIndex = (activeIndex - 1 + expertiseData.length) % expertiseData.length;
        const nextIndex = (activeIndex + 1) % expertiseData.length;

        if (index === prevIndex) return `${styles.card} ${styles.prev}`;
        if (index === nextIndex) return `${styles.card} ${styles.next}`;

        return `${styles.card} ${styles.hidden}`;
    };

    return (
        <section id="expertise" className={`section ${styles.capability}`}>
            {/* Background Layer that changes color based on active slide */}
            <div
                className={styles.backgroundLayer}
                style={{ backgroundColor: expertiseData[activeIndex].color }}
            />

            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.headline}>Our Expertise</h2>
                    <p className={styles.subheadline}>
                        Delivering outcome-focused solutions across diverse industries.
                    </p>
                </div>

                <div className={styles.carouselWrapper}>
                    {expertiseData.map((item, index) => (
                        <div
                            key={item.id}
                            className={getCardStyle(index)}
                            onClick={() => setActiveIndex(index)}
                        >
                            {item.image ? (
                                <div
                                    className={styles.cardImage}
                                    style={{
                                        backgroundImage: `url(${item.image})`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center'
                                    }}
                                />
                            ) : (
                                <div
                                    className={styles.cardImage}
                                    style={{ backgroundColor: item.color }}
                                />
                            )}
                            <div className={styles.cardOverlay} />

                            <div className={styles.cardContent}>
                                <h3 className={styles.cardTitle}>{item.title}</h3>
                                <p className={styles.cardDesc}>{item.description}</p>
                            </div>
                        </div>
                    ))}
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
