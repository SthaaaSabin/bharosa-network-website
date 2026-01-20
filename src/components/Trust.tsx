"use client";

import styles from './Trust.module.css';
import { Reveal } from './Reveal';
import SplashCursor from './SplashCursor';
import { motion } from 'framer-motion';

const Trust = () => {
    return (
        <section id="trust" className={styles.trust} style={{ position: 'relative', overflow: 'hidden' }}>
            {/* Background Animation Layer */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
                <SplashCursor />
            </div>

            <div className="container" style={{ position: 'relative', zIndex: 1, pointerEvents: 'none' }}>
                <div className={styles.content} style={{ pointerEvents: 'auto' }}>
                    {/* Left Column: Text */}
                    <div className={styles.textColumn}>
                        <Reveal>
                            <div className={styles.quoteMark}>“</div>
                        </Reveal>
                        <Reveal delay={0.2}>
                            <h2 className={styles.philosophy}>
                                We build the digital foundations that global enterprises rely on.
                            </h2>
                        </Reveal>
                        <Reveal delay={0.3}>
                            <div className={styles.divider}></div>
                        </Reveal>
                        <Reveal delay={0.4}>
                            <p className={styles.values}>
                                SECURITY &nbsp; • &nbsp; RELIABILITY &nbsp; • &nbsp; SCALE
                            </p>
                        </Reveal>
                    </div>

                    {/* Right Column: Abstract Animation */}
                    <div className={styles.animationColumn}>
                        <SolarSystemAnimation />
                    </div>
                </div>
            </div>
        </section>
    );
};

// Data for planets: Distance from center (radius), Size, Speed (duration), Color
const planets = [
    { name: 'Mercury', r: 50, size: 4, duration: 4, color: '#A5A5A5' },
    { name: 'Venus', r: 70, size: 6, duration: 7, color: '#E3BB76' },
    { name: 'Earth', r: 95, size: 7, duration: 10, color: '#3B82F6', hasMoon: true },
    { name: 'Mars', r: 115, size: 5, duration: 13, color: '#EF4444' },
    { name: 'Jupiter', r: 150, size: 14, duration: 25, color: '#D97706' },
    { name: 'Saturn', r: 190, size: 12, duration: 35, color: '#FCD34D', hasRing: true },
    { name: 'Uranus', r: 230, size: 9, duration: 50, color: '#67E8F9' },
    { name: 'Neptune', r: 260, size: 9, duration: 60, color: '#3B82F6' },
];

const SolarSystemAnimation = () => {
    return (
        <div style={{ position: 'relative', width: '600px', height: '600px', display: 'flex', justifyContent: 'center', alignItems: 'center', transform: 'scale(1.2)' }}>

            {/* SUN */}
            <motion.div
                style={{
                    position: 'absolute',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, #F59E0B 20%, rgba(245, 158, 11, 0.2) 100%)',
                    boxShadow: '0 0 40px #F59E0B',
                    zIndex: 20,
                }}
                animate={{ scale: [1, 1.1, 1], opacity: [0.9, 1, 0.9] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* ORBITS & PLANETS */}
            {planets.map((planet, i) => (
                <motion.div
                    key={planet.name}
                    style={{
                        position: 'absolute',
                        width: planet.r * 2,
                        height: planet.r * 2,
                        borderRadius: '50%',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        zIndex: 10 - i, // Inner planets on top? actually matter less for flat 2d
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: planet.duration, repeat: Infinity, ease: "linear" }}
                >
                    {/* The Planet Body */}
                    <div
                        style={{
                            position: 'absolute',
                            top: '50%',
                            right: -planet.size / 2, // Place on the right edge
                            width: planet.size,
                            height: planet.size,
                            borderRadius: '50%',
                            backgroundColor: planet.color,
                            boxShadow: `0 0 ${planet.size}px ${planet.color}`,
                            transform: 'translateY(-50%)'
                        }}
                    >
                        {/* Special Case: SATURN RING */}
                        {planet.hasRing && (
                            <div style={{
                                position: 'absolute', top: '50%', left: '50%', width: '160%', height: '4px',
                                background: 'rgba(252, 211, 77, 0.6)', borderRadius: '50%',
                                transform: 'translate(-50%, -50%) rotate(-20deg)',
                                boxShadow: '0 0 2px rgba(252, 211, 77, 0.4)'
                            }} />
                        )}

                        {/* Special Case: EARTH MOON */}
                        {planet.hasMoon && (
                            <motion.div
                                style={{
                                    position: 'absolute',
                                    top: '50%', left: '50%',
                                    width: 24, // Orbit path size
                                    height: 24,
                                    borderRadius: '50%',
                                    // border: '1px solid rgba(255,255,255,0.1)', // debug orbit line
                                    x: '-50%', y: '-50%'
                                }}
                                animate={{ rotate: 360 }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            >
                                <div style={{
                                    position: 'absolute', top: 0, left: '50%',
                                    width: 3, height: 3, borderRadius: '50%',
                                    backgroundColor: '#fff', opacity: 0.8
                                }} />
                            </motion.div>
                        )}
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

export default Trust;
