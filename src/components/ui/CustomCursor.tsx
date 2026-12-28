'use client';

import { useEffect, useRef, useState } from 'react';

interface Particle {
    x: number;
    y: number;
    alpha: number;
    radius: number;
}

/** Maximum number of trail particles kept in the ring buffer. */
const MAX_PARTICLES = 28;

/** Cyan accent colour — mirrors --color-cyan but usable in canvas fillStyle/strokeStyle. */
const CURSOR_CYAN = '#00f5ff';

export function CustomCursor() {
    const [isTouchDevice, setIsTouchDevice] = useState(false);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setIsTouchDevice(window.matchMedia('(pointer: coarse)').matches);
        }
    }, []);

    const canvasRef = useRef<HTMLCanvasElement>(null);
    const mouse = useRef({ x: -200, y: -200 });
    const particles = useRef<Particle[]>([]);
    const frameRef = useRef<number>(0);
    const isHoveringInteractive = useRef(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Size canvas to viewport (accounting for DPR)
        const dpr = window.devicePixelRatio || 1;

        function resize() {
            if (!canvas) return;
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            canvas.style.width = window.innerWidth + 'px';
            canvas.style.height = window.innerHeight + 'px';
            ctx!.scale(dpr, dpr);
        }

        resize();
        window.addEventListener('resize', resize);

        // Track mouse
        const onMouseMove = (e: MouseEvent) => {
            mouse.current.x = e.clientX;
            mouse.current.y = e.clientY;

            // Add particle at current position
            particles.current.push({
                x: e.clientX,
                y: e.clientY,
                alpha: 0.7,
                radius: 3,
            });

            // Keep max N particles (ring buffer)
            if (particles.current.length > MAX_PARTICLES) {
                particles.current.shift();
            }
        };

        // Detect interactive elements
        const onMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            isHoveringInteractive.current =
                target.closest('a, button, [role="button"], input, textarea, select') !== null;
        };

        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseover', onMouseOver);

        // Draw loop
        function draw() {
            if (!ctx || !canvas) return;

            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

            // Draw trail particles
            particles.current.forEach((p, i) => {
                const progress = i / particles.current.length;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius * progress, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(0, 245, 255, ${p.alpha * progress * 0.5})`; // CURSOR_CYAN with alpha
                ctx.fill();

                // Fade out over time
                p.alpha *= 0.9;
                p.radius *= 0.97;
            });

            // Remove dead particles
            particles.current = particles.current.filter((p) => p.alpha > 0.01);

            // Draw main cursor dot
            const cx = mouse.current.x;
            const cy = mouse.current.y;

            if (isHoveringInteractive.current) {
                // Ring on interactive elements
                ctx.beginPath();
                ctx.arc(cx, cy, 16, 0, Math.PI * 2);
                ctx.strokeStyle = `${CURSOR_CYAN}cc`; // 80% opacity
                ctx.lineWidth = 1.5;
                ctx.stroke();
            } else {
                // Glowing dot
                // Outer glow
                const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, 12);
                gradient.addColorStop(0, `${CURSOR_CYAN}66`); // 40% opacity
                gradient.addColorStop(1, `${CURSOR_CYAN}00`); // transparent
                ctx.beginPath();
                ctx.arc(cx, cy, 12, 0, Math.PI * 2);
                ctx.fillStyle = gradient;
                ctx.fill();

                // Core dot
                ctx.beginPath();
                ctx.arc(cx, cy, 4, 0, Math.PI * 2);
                ctx.fillStyle = CURSOR_CYAN;
                ctx.fill();
            }

            frameRef.current = requestAnimationFrame(draw);
        }

        draw();

        return () => {
            cancelAnimationFrame(frameRef.current);
            window.removeEventListener('resize', resize);
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseover', onMouseOver);
        };
    }, []);

    return isTouchDevice ? null : (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                pointerEvents: 'none',
                zIndex: 'var(--z-cursor)' as React.CSSProperties['zIndex'],
            }}
            aria-hidden="true"
        />
    );
}
