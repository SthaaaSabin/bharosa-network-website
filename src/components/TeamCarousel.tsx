"use client";

import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence, useTransform } from 'framer-motion';
import styles from './TeamCarousel.module.css';

const ORIGINAL_MEMBERS = [
    {
        id: 1,
        name: "Sabin Shrestha",
        role: "Junior Frontend Developer",
        bio: "Built and designed the company’s website frontend, focusing on clean UI, responsiveness, and modern web standards. A fast learner with strong attention to design and detail.",
        image: "/team-sabin.jpg"
    },
    {
        id: 2,
        name: "Rojan Dhungel",
        role: "Senior Frontend Developer",
        bio: "Leads frontend development across multiple projects, delivering scalable, high-performance, and user-focused web experiences.",
        image: "/team-rojan.jpg"
    },
    {
        id: 3,
        name: "Sahan Sharma",
        role: "Backend Developer",
        bio: "Develops and maintains secure, scalable backend systems, ensuring performance, reliability, and smooth data handling.",
        image: "/team-sahan.png"
    },
    {
        id: 4,
        name: "Samrat Bohora",
        role: "Flutter & Dart Developer",
        bio: "Builds cross-platform mobile applications using Flutter and Dart, focusing on performance, usability, and modern app design.",
        image: "/team-samrat.jpg"
    },
    {
        id: 5,
        name: "Ishan Bhusal",
        role: "Senior Backend Developer",
        bio: "Architects core backend systems, oversees security, and ensures the stability and reliability of major company projects.",
        image: "/team-ishan.jpg"
    }
];

const TEAM_MEMBERS = [...ORIGINAL_MEMBERS];

const ITEM_SPACING = 300;
const TRANSITION_DURATION = 5000;
const SPEED = ITEM_SPACING / TRANSITION_DURATION;

const TeamCarousel = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const x = useMotionValue(0);

    useEffect(() => {
        let lastTime = performance.now();
        let animationFrameId: number;

        const loop = (time: number) => {
            const deltaTime = time - lastTime;
            lastTime = time;

            const currentX = x.get();
            const moveAmount = -SPEED * deltaTime;
            const newX = currentX + moveAmount;

            const setWidth = TEAM_MEMBERS.length * ITEM_SPACING;

            if (newX <= -setWidth) {
                x.set(newX + setWidth);
            } else {
                x.set(newX);
            }

            const rawIndex = Math.round(-newX / ITEM_SPACING);
            let normalizedIndex = rawIndex % TEAM_MEMBERS.length;
            if (normalizedIndex < 0) normalizedIndex += TEAM_MEMBERS.length;

            setActiveIndex((prev) => {
                if (prev !== normalizedIndex) return normalizedIndex;
                return prev;
            });

            animationFrameId = requestAnimationFrame(loop);
        };

        animationFrameId = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(animationFrameId);
    }, [x]);

    const activeMember = TEAM_MEMBERS[activeIndex];

    if (!activeMember) return null;

    return (
        <div className={styles.showcaseContainer}>
            <div style={{ position: 'absolute', top: '2rem', zIndex: 20, textAlign: 'center', width: '100%' }}>
                <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0, letterSpacing: '-0.02em' }}>
                    Meet the Team
                </h2>
            </div>

            <div className={styles.backgroundLayer}>
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={activeMember.id}
                        className={styles.bgText}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                    >
                        {activeMember.name}
                    </motion.div>
                </AnimatePresence>
            </div>

            <div className={styles.railContainer}>
                {[-2, -1, 0, 1, 2].map((setOffset) => (
                    <React.Fragment key={setOffset}>
                        {TEAM_MEMBERS.map((member, index) => {
                            const globalIndex = index + (setOffset * TEAM_MEMBERS.length);
                            const itemPos = globalIndex * ITEM_SPACING;

                            return (
                                <RailItem
                                    key={`${setOffset}-${member.id}`}
                                    member={member}
                                    baseX={itemPos}
                                    parentX={x}
                                />
                            );
                        })}
                    </React.Fragment>
                ))}
            </div>

            <div className={styles.detailsCard}>
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={activeMember.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}
                    >
                        <div className={styles.memberImage}
                            style={{
                                backgroundColor: activeMember.image ? 'transparent' : getAvatar(activeMember.name, activeMember.id),
                                color: '#fff',
                                fontSize: '2.5rem',
                                fontWeight: 'bold',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundImage: activeMember.image ? `url(${activeMember.image})` : 'none',
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            }}
                        >
                            {!activeMember.image && activeMember.name.charAt(0)}
                        </div>

                        <h3 className={styles.name} style={{ textAlign: 'center' }}>{activeMember.name}</h3>
                        <div className={styles.role}>{activeMember.role}</div>
                        <p className={styles.bio}>{activeMember.bio}</p>

                        <div className={styles.socials} style={{ opacity: 0.6, display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                            </svg>
                            <span>GITHUB</span>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};

const RailItem = ({ member, baseX, parentX }: any) => {
    const itemScreenX = useTransform(parentX, (v: number) => baseX + v);

    return (
        <motion.div
            className={styles.railItem}
            style={{
                x: itemScreenX,
                scale: 0.65,
                opacity: 0.3,
                filter: "grayscale(100%)",
                zIndex: 1,
                pointerEvents: 'none'
            }}
        >
            <div
                className={styles.railImage}
                style={{
                    backgroundColor: member.image ? 'transparent' : getAvatar(member.name, member.id),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: '1.5rem',
                    backgroundImage: member.image ? `url(${member.image})` : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
            >
                {!member.image && member.name.charAt(0)}
            </div>
        </motion.div>
    );
}

const getAvatar = (name: string, seed: number) => {
    const hue = (seed * 137.508) % 360;
    return `hsl(${hue}, 40%, 60%)`;
};

export default TeamCarousel;
