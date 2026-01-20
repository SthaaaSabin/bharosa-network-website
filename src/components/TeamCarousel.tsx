"use client";

import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence, useTransform } from 'framer-motion';
import styles from './TeamCarousel.module.css';

// Duplicate to ensure we have enough items for 6 visible + buffering
// Original: 5 items.
// We need smooth infinite scroll.
// Let's create a deterministic large list or use modulo logic visually.
const ORIGINAL_MEMBERS = [
    {
        id: 1,
        name: "David Chen",
        role: "Chief Technology Officer",
        bio: "Former Architect at Google Cloud. Expert in distributed systems and scalable infrastructure.",
    },
    {
        id: 2,
        name: "Sarah Miller",
        role: "Head of Product",
        bio: "Leading product vision with 15 years of experience in FinTech and Enterprise SaaS.",
    },
    {
        id: 3,
        name: "James Wilson",
        role: "VP of Engineering",
        bio: "Passionate about building high-performance teams and reliable software foundations.",
    },
    {
        id: 4,
        name: "Elena Rodriguez",
        role: "Lead Designer",
        bio: "Crafting intuitive and accessible user experiences for complex enterprise platforms.",
    },
    {
        id: 5,
        name: "Michael Chang",
        role: "Head of Security",
        bio: "Ensuring highest standards of data protection and compliance across all our networks.",
    },
    {
        id: 6,
        name: "Robert Fox",
        role: "VP of Sales",
        bio: "Driving global revenue growth with strategic enterprise partnerships and customer success.",
    }
];

// We need "Exactly 6 in total" visible? Or just availability?
// Use 6 items.
// To support infinite L->R scroll without "snapping", we render 3 sets.
const TEAM_MEMBERS = [...ORIGINAL_MEMBERS];

const ITEM_SPACING = 300;
const TRANSITION_DURATION = 5000; // Slower sliding (5 seconds per item)
const SPEED = ITEM_SPACING / TRANSITION_DURATION; // pixels per ms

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
            // Move Left (Negative)
            const moveAmount = -SPEED * deltaTime;
            const newX = currentX + moveAmount;

            // Infinite Loop Logic for Negative Scroll
            const setWidth = TEAM_MEMBERS.length * ITEM_SPACING;

            if (newX <= -setWidth) {
                x.set(newX + setWidth);
            } else {
                x.set(newX);
            }

            // Index Logic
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

    return (
        <div className={styles.showcaseContainer}>
            <div style={{ position: 'absolute', top: '2rem', zIndex: 20, textAlign: 'center', width: '100%' }}>
                <h2 style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--color-accent)' }}>
                    Our Leadership
                </h2>
                <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Meet the Team
                </p>
            </div>

            {/* Background Layer */}
            <div className={styles.backgroundLayer}>
                {/* Background Name Transition */}
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={activeMember.id}
                        className={styles.bgText}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.8, ease: "easeInOut" }} // Faster fade for name change
                    >
                        {activeMember.name}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Passive Rail */}
            <div className={styles.railContainer}>
                {/* 
                    We render 5 sets to ensure coverage for 1920px screen 
                    if spacing is 300px. 6 visible items = 1800px.
                    Center is 0. Range: -900 to +900.
                    We need items at -3, -2, -1, 0, 1, 2, 3.
                */}
                {[-2, -1, 0, 1, 2].map((setOffset) => (
                    <React.Fragment key={setOffset}>
                        {TEAM_MEMBERS.map((member, index) => {
                            // Virtual Index for positioning
                            // globalIndex = index + setOffset * len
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

            {/* Foreground Center Card */}
            <div className={styles.detailsCard}>
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={activeMember.id} // Re-mount on change
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}
                    >
                        <div className={styles.memberImage}
                            style={{
                                backgroundColor: getAvatar(activeMember.name, activeMember.id),
                                color: '#fff',
                                fontSize: '2.5rem',
                                fontWeight: 'bold',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}
                        >
                            {activeMember.name.charAt(0)}
                        </div>

                        <h3 className={styles.name} style={{ textAlign: 'center' }}>{activeMember.name}</h3>
                        <div className={styles.role}>{activeMember.role}</div>
                        <p className={styles.bio}>{activeMember.bio}</p>

                        {/* No interaction so social links are just visual decor */}
                        <div className={styles.socials} style={{ opacity: 0.4 }}>
                            <span>LINKEDIN</span> • <span>TWITTER</span>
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
                scale: 0.65, // Fixed small size
                opacity: 0.3, // Fixed low opacity
                filter: "grayscale(100%)", // Fixed gray
                zIndex: 1, // Behind main card (10)
                pointerEvents: 'none' // No interaction
            }}
        >
            <div
                className={styles.railImage}
                style={{
                    backgroundColor: getAvatar(member.name, member.id),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: '1.5rem'
                }}
            >
                {member.name.charAt(0)}
            </div>
        </motion.div>
    );
}

// Avatar Helper
const getAvatar = (name: string, seed: number) => {
    const hue = (seed * 137.508) % 360;
    return `hsl(${hue}, 40%, 60%)`; // Muted corporate colors
};

export default TeamCarousel;
