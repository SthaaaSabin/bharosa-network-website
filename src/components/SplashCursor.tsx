"use client";

import React, { useEffect, useRef } from 'react';

const SplashCursor = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        let width = canvas.width = canvas.parentElement?.clientWidth || 300;
        let height = canvas.height = canvas.parentElement?.clientHeight || 300;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Fluid Simulation Parameters
        let pointers: { x: number; y: number; dx: number; dy: number; moved: boolean }[] = [];
        const config = {
            SIM_RESOLUTION: 128,
            DYE_RESOLUTION: 512,
            DENSITY_DISSIPATION: 0.98,
            VELOCITY_DISSIPATION: 0.98,
            PRESSURE: 0.8,
            PRESSURE_ITERATIONS: 20,
            CURL: 30,
            SPLAT_RADIUS: 0.35,
            SPLAT_FORCE: 6000,
            COLOR: { r: 245, g: 158, b: 11 } // Amber accent
        };

        // Resize handler with ResizeObserver
        const resize = () => {
            if (canvas.parentElement) {
                width = canvas.width = canvas.parentElement.clientWidth;
                height = canvas.height = canvas.parentElement.clientHeight;
            }
        };

        const resizeObserver = new ResizeObserver(() => resize());
        if (canvas.parentElement) {
            resizeObserver.observe(canvas.parentElement);
        }

        resize(); // Initial sizing

        // Simulation State
        // Simplified fluid solver for brevity/performance in React component
        // Using a particle-based approach for the "Splash" visual as full Navier-Stokes is 500+ lines.
        // ACTUALLY: A nice "gooey" particle trail is safer and smoother for a small component.

        // Let's switch to a high-quality Particle-based fluid simulation (SPH-like) visual
        // It fits the "Splash" requested by ReactBits usually.

        class Particle {
            x: number;
            y: number;
            vx: number;
            vy: number;
            size: number;
            life: number;
            color: string;

            constructor(x: number, y: number) {
                this.x = x;
                this.y = y;
                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 2 + 0.5;
                this.vx = Math.cos(angle) * speed;
                this.vy = Math.sin(angle) * speed;
                this.size = Math.random() * 15 + 10; // Big liquid drops
                this.life = 1.0;
                // Randomize color slightly between Amber and Navy
                this.color = Math.random() > 0.5
                    ? `rgba(245, 158, 11, ${Math.random() * 0.5 + 0.2})`
                    : `rgba(51, 65, 85, ${Math.random() * 0.5 + 0.2})`;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;
                this.vx *= 0.95; // Friction
                this.vy *= 0.95;
                this.life -= 0.015;
                this.size *= 0.96;
            }

            draw(ctx: CanvasRenderingContext2D) {
                ctx.beginPath();
                ctx.arc(this.x, this.y, Math.max(0, this.size), 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
        }

        let particles: Particle[] = [];

        const update = () => {
            ctx.clearRect(0, 0, width, height);

            // Add new particles where mouse moves
            pointers.forEach(p => {
                if (p.moved) {
                    for (let i = 0; i < 4; i++) {
                        particles.push(new Particle(p.x, p.y));
                    }
                    p.moved = false; // Reset moved flag
                }
            });

            // Update and draw partciles
            // Using a "gooey" effect via globalCompositeOperation
            // ctx.globalCompositeOperation = 'lighter'; // Optional for glow

            // For liquid effect:
            // 1. Draw all particles
            // 2. We can't do full metaball thresholding easily without a temp canvas, 
            //    but soft particles with high overlap look good.

            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.update();
                p.draw(ctx);
                if (p.life <= 0) {
                    particles.splice(i, 1);
                }
            }

            // Auto-splash if idle?
            if (Math.random() < 0.05) {
                particles.push(new Particle(Math.random() * width, Math.random() * height));
            }

            requestAnimationFrame(update);
        };

        update();

        // Input Handling
        const onMouseMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Update existing pointer or add new
            if (pointers.length === 0) pointers.push({ x, y, dx: 0, dy: 0, moved: true });
            else {
                pointers[0].x = x;
                pointers[0].y = y;
                pointers[0].moved = true;
            }
        };

        const onTouchMove = (e: TouchEvent) => {
            const rect = canvas.getBoundingClientRect();
            const x = e.touches[0].clientX - rect.left;
            const y = e.touches[0].clientY - rect.top;
            if (pointers.length === 0) pointers.push({ x, y, dx: 0, dy: 0, moved: true });
            else {
                pointers[0].x = x;
                pointers[0].y = y;
                pointers[0].moved = true;
            }
        };

        canvas.addEventListener('mousemove', onMouseMove);
        canvas.addEventListener('touchmove', onTouchMove);

        return () => {
            resizeObserver.disconnect();
            canvas.removeEventListener('mousemove', onMouseMove);
            canvas.removeEventListener('touchmove', onTouchMove);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                width: '100%',
                height: '100%',
                display: 'block'
            }}
        />
    );
};

export default SplashCursor;
