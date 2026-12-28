'use client';

import { useRef, useEffect } from 'react';

interface Point {
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
}

export function StarFieldCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        // Respect reduced motion
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        const points: Point[] = [];
        const numPoints = 150; // Increased density for better constellation look
        const maxDistance = 120; // Max connect distance

        const resize = () => {
            // Handle high DPI displays for crisp drawing
            const dpr = window.devicePixelRatio || 1;
            const rect = canvas.parentElement?.getBoundingClientRect() || { width: window.innerWidth, height: window.innerHeight };

            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;

            canvas.style.width = `${rect.width}px`;
            canvas.style.height = `${rect.height}px`;

            ctx.scale(dpr, dpr);
        };

        const initPoints = () => {
            points.length = 0;
            const rect = canvas.parentElement?.getBoundingClientRect();
            const w = rect?.width || window.innerWidth;
            const h = rect?.height || window.innerHeight;

            for (let i = 0; i < numPoints; i++) {
                points.push({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    vx: (Math.random() - 0.5) * 0.2, // Very slow drift
                    vy: (Math.random() - 0.5) * 0.2,
                    radius: Math.random() * 1.5 + 0.5,
                });
            }
        };

        const animate = () => {
            const rect = canvas.parentElement?.getBoundingClientRect();
            const w = rect?.width || window.innerWidth;
            const h = rect?.height || window.innerHeight;

            // Clear with slight trailing effect (using semi-transparent clear makes a cool trail, but we'll stick to crisp lines)
            ctx.clearRect(0, 0, w, h);

            // Update and draw points
            ctx.fillStyle = 'rgba(0, 245, 255, 0.5)';

            for (let i = 0; i < numPoints; i++) {
                const p = points[i];

                p.x += p.vx;
                p.y += p.vy;

                // Wrap around bounds softly
                if (p.x < 0) p.x = w;
                if (p.x > w) p.x = 0;
                if (p.y < 0) p.y = h;
                if (p.y > h) p.y = 0;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fill();
            }

            // Draw constellation lines (O(n^2) loop, keep numPoints reasonable)
            for (let i = 0; i < numPoints; i++) {
                for (let j = i + 1; j < numPoints; j++) {
                    const dx = points[i].x - points[j].x;
                    const dy = points[i].y - points[j].y;
                    const distSq = dx * dx + dy * dy;

                    if (distSq < maxDistance * maxDistance) {
                        const dist = Math.sqrt(distSq);
                        // Opacity falls off based on distance
                        const alpha = (1 - dist / maxDistance) * 0.25;

                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(0, 245, 255, ${alpha})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(points[i].x, points[i].y);
                        ctx.lineTo(points[j].x, points[j].y);
                        ctx.stroke();
                    }
                }
            }

            animationFrameId = requestAnimationFrame(animate);
        };

        window.addEventListener('resize', () => {
            // Debounce slightly for performance
            clearTimeout(window.__resizeTimer);
            window.__resizeTimer = setTimeout(() => {
                resize();
                initPoints();
            }, 200);
        });

        resize();
        initPoints();
        animate();

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                pointerEvents: 'none', // Don't block clicks
                zIndex: 0, // Behind cards
                opacity: 0.6,
            }}
            aria-hidden="true"
        />
    );
}

// Global type augmentation to silence TS strictness for the custom resize timer
declare global {
    interface Window {
        __resizeTimer: number | NodeJS.Timeout;
    }
}
