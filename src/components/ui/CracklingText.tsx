'use client';

import React, { useRef, useEffect } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface CracklingTextProps extends HTMLMotionProps<"h1"> {
    text: string;
}

interface Point {
    x: number;
    y: number;
}

interface Arc {
    points: Point[];
    life: number;
    maxLife: number;
    startIdx: number;
    endIdx: number;
}

export function CracklingText({ text, className, style, ...props }: CracklingTextProps) {
    const containerRef = useRef<HTMLHeadingElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        const canvas = canvasRef.current;
        if (!container || !canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let arcs: Arc[] = [];
        let nextSpawnTime = 0;
        let spans: HTMLElement[] = [];
        let isActive = true;

        const updateSize = () => {
            const rect = container.getBoundingClientRect();
            // Account for device pixel ratio for sharp rendering
            const dpr = window.devicePixelRatio || 1;
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            ctx.scale(dpr, dpr);
            // Fix CSS size
            canvas.style.width = `${rect.width}px`;
            canvas.style.height = `${rect.height}px`;

            spans = Array.from(container.querySelectorAll('.crackling-char')) as HTMLElement[];
        };

        window.addEventListener('resize', updateSize);
        // Small delay to ensure layout shifts are complete
        const timeoutId = setTimeout(updateSize, 100);
        updateSize();

        const spawnArc = () => {
            if (spans.length < 2) return;

            // Pick two random characters
            const startIdx = Math.floor(Math.random() * spans.length);
            let endIdx = Math.floor(Math.random() * spans.length);

            // Prefer nearby/adjacent characters for a more organic feel sometimes
            if (Math.random() > 0.5) {
                endIdx = Math.min(spans.length - 1, Math.max(0, startIdx + (Math.floor(Math.random() * 5) - 2)));
            }

            while (startIdx === endIdx || spans[startIdx].innerText.trim() === '' || spans[endIdx].innerText.trim() === '') {
                // Ensure they aren't the same and not spaces
                endIdx = Math.floor(Math.random() * spans.length);
                // Break condition if infinite loop
                if (Math.random() < 0.05) break;
            }
            if (startIdx === endIdx) return;

            const startSpan = spans[startIdx];
            const endSpan = spans[endIdx];

            const containerRect = container.getBoundingClientRect();
            const startRect = startSpan.getBoundingClientRect();
            const endRect = endSpan.getBoundingClientRect();

            // Calculate center points relative to container
            const startPt = {
                x: startRect.left - containerRect.left + startRect.width / 2,
                y: startRect.top - containerRect.top + startRect.height / 2,
            };
            const endPt = {
                x: endRect.left - containerRect.left + endRect.width / 2,
                y: endRect.top - containerRect.top + endRect.height / 2,
            };

            // Generate lightning points via random midpoint displacement
            let segments = 8; // Adjust for more/less jaggedness
            let displacement = 15;

            let points = [startPt, endPt];
            // Split line 3 times: 2^3 = 8 segments
            for (let i = 0; i < 3; i++) {
                let newPoints: Point[] = [];
                for (let j = 0; j < points.length - 1; j++) {
                    const p1 = points[j];
                    const p2 = points[j + 1];
                    const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
                    const dx = p2.x - p1.x;
                    const dy = p2.y - p1.y;
                    const length = Math.sqrt(dx * dx + dy * dy);
                    if (length > 0) {
                        const nx = -dy / length;
                        const ny = dx / length;
                        const offset = (Math.random() - 0.5) * displacement;
                        mid.x += nx * offset;
                        mid.y += ny * offset;
                    }
                    newPoints.push(p1, mid);
                }
                newPoints.push(points[points.length - 1]);
                points = newPoints;
                displacement *= 0.6; // less displacement for smaller segments
            }

            // Life in frames (2-4 frames)
            const life = Math.floor(Math.random() * 3) + 2;
            arcs.push({ points, life, maxLife: life, startIdx, endIdx });

            // Trigger glow on spans
            startSpan.classList.add('char-glow');
            endSpan.classList.add('char-glow');
            setTimeout(() => {
                if (!isActive) return;
                startSpan.classList.remove('char-glow');
                endSpan.classList.remove('char-glow');
            }, 100);
        };

        const drawLoop = (currentTime: number) => {
            if (!isActive) return;

            if (currentTime >= nextSpawnTime) {
                spawnArc();
                // Randomly spawn every 150-400ms
                nextSpawnTime = currentTime + 150 + Math.random() * 250;
            }

            const canvasWidth = canvas.clientWidth;
            const canvasHeight = canvas.clientHeight;
            ctx.clearRect(0, 0, canvasWidth, canvasHeight);

            // Draw arcs
            arcs.forEach(arc => {
                const alpha = arc.life / arc.maxLife;

                ctx.beginPath();
                ctx.moveTo(arc.points[0].x, arc.points[0].y);
                for (let i = 1; i < arc.points.length; i++) {
                    ctx.lineTo(arc.points[i].x, arc.points[i].y);
                }

                ctx.save();

                // Outer blue glow
                ctx.shadowColor = '#a0d8ff';
                ctx.shadowBlur = 12;
                ctx.strokeStyle = `rgba(160, 216, 255, ${alpha})`;
                ctx.lineWidth = 2.5;
                ctx.lineCap = 'round';
                ctx.lineJoin = 'miter';
                ctx.stroke();

                // Inner white core
                ctx.shadowBlur = 4;
                ctx.shadowColor = '#ffffff';
                ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
                ctx.lineWidth = 1;
                ctx.stroke();

                ctx.restore();
            });

            // Update life and filter dead arcs
            arcs = arcs.filter(arc => {
                arc.life--;
                return arc.life > 0;
            });

            animationFrameId = requestAnimationFrame(drawLoop);
        };

        animationFrameId = requestAnimationFrame(drawLoop);

        return () => {
            isActive = false;
            clearTimeout(timeoutId);
            window.removeEventListener('resize', updateSize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    const words = text.split(' ');

    return (
        <motion.h1
            ref={containerRef}
            className={className}
            style={{ ...style, position: 'relative' }}
            {...props}
        >
            <canvas
                ref={canvasRef}
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    pointerEvents: 'none',
                    zIndex: 10,
                }}
            />
            <span style={{ position: 'relative', zIndex: 1, display: 'inline-block' }}>
                {words.map((word, wordIdx) => (
                    <span key={wordIdx} style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
                        {word.split('').map((char, charIdx) => (
                            <span
                                key={charIdx}
                                className="crackling-char"
                                style={{
                                    display: 'inline-block',
                                    transition: 'text-shadow 0.05s ease-out, color 0.05s ease-out'
                                }}
                            >
                                {char}
                            </span>
                        ))}
                        {wordIdx < words.length - 1 && (
                            <span className="crackling-char" style={{ display: 'inline-block', width: '0.3em' }}>&nbsp;</span>
                        )}
                    </span>
                ))}
            </span>
        </motion.h1>
    );
}
