'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function TimelineSVG({ containerRef }: { containerRef: React.RefObject<HTMLElement | null> }) {
    const pathRef = useRef<SVGPathElement>(null);
    const svgRef = useRef<SVGSVGElement>(null);
    const [height, setHeight] = useState(0);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const updateHeight = () => {
            if (containerRef.current) {
                // Measure the container height to set the SVG size
                const h = containerRef.current.getBoundingClientRect().height;
                setHeight(h);
            }
        };

        // Use ResizeObserver for accurate height tracking as nested content loads/changes
        const observer = new ResizeObserver(() => updateHeight());
        if (containerRef.current) observer.observe(containerRef.current);

        updateHeight();

        return () => observer.disconnect();
    }, [containerRef]);

    useEffect(() => {
        // Respect reduced motion: Just draw the line statically
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        if (!pathRef.current || !svgRef.current || height === 0) return;

        const path = pathRef.current;
        // Calculate exact length of the vertical line
        const length = path.getTotalLength();

        // Prepare path for drawing (hide it initially)
        gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
        });

        // Draw the line as we scroll down the container section
        const ctx = gsap.context(() => {
            // Sync the vertical path drawing
            gsap.to(path, {
                strokeDashoffset: 0,
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 50%',
                    end: 'bottom 50%',
                    scrub: 0.5,
                },
            });

            // Sync the glowing "head" pulse
            gsap.to('#timeline-glow-head', {
                attr: { cy: height },
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 50%',
                    end: 'bottom 50%',
                    scrub: 0.5,
                },
            });
        }, svgRef);

        return () => ctx.revert();
    }, [height, containerRef]);

    return (
        <div
            aria-hidden="true"
            style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: 'var(--timeline-line-left, 50%)',
                transform: 'var(--timeline-line-transform, translateX(-50%))',
                width: '4px',
                zIndex: 0,
                pointerEvents: 'none'
            }}
            className="mobile-timeline-offset" // We shift this left on mobile in CSS
        >
            {/* Background track line (faded) */}
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '2px',
                    background: 'rgba(0, 245, 255, 0.1)',
                }}
            />

            {/* Scroll-drawn bright line */}
            <svg
                ref={svgRef}
                width="4"
                height={height > 0 ? height : '100%'}
                viewBox={`0 0 4 ${height > 0 ? height : 1000}`}
                preserveAspectRatio="none"
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    height: '100%',
                    overflow: 'visible',
                    filter: 'drop-shadow(0 0 8px rgba(0, 245, 255, 0.6))'
                }}
            >
                <path
                    ref={pathRef}
                    d={`M 2 0 L 2 ${height > 0 ? height : 1000}`}
                    fill="none"
                    stroke="var(--color-cyan)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    style={{ opacity: 0.8 }}
                />

                {/* The "Travelling Glow" Head */}
                <circle
                    cx="2"
                    cy="0"
                    r="3"
                    fill="var(--color-cyan)"
                    style={{
                        filter: 'blur(2px) drop-shadow(0 0 8px var(--color-cyan))',
                    }}
                    id="timeline-glow-head"
                />
            </svg>
        </div>
    );
}
