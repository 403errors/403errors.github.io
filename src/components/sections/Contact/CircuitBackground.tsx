'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function CircuitBackground() {
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        // Respect reduced motion
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced || !svgRef.current) return;

        const ctx = gsap.context(() => {
            // Get all paths with the 'circuit-trace' class
            const traces = gsap.utils.toArray('.circuit-trace') as SVGPathElement[];

            traces.forEach((trace) => {
                // Find exact length of this trace
                const length = trace.getTotalLength();

                // Prepare trace: dash pattern is [length of dash] [gap]
                // We make the dash small (say, 50px) and the gap the rest of the path length so only one "pulse" exists at a time
                gsap.set(trace, {
                    strokeDasharray: `50 ${length}`,
                    strokeDashoffset: length, // start at the very end (hidden)
                    opacity: 0.6,
                });

                // Animate the pulse traveling along the wire
                gsap.to(trace, {
                    strokeDashoffset: -50, // travel past 0 so it sweeps completely off screen
                    duration: gsap.utils.random(4, 7), // random speed per trace
                    ease: 'none',
                    repeat: -1, // infinite loop
                    delay: gsap.utils.random(0, 5), // random stagger start
                });
            });
        }, svgRef);

        return () => ctx.revert();
    }, []);

    return (
        <div
            aria-hidden="true"
            style={{
                position: 'absolute',
                inset: 0,
                overflow: 'hidden',
                pointerEvents: 'none',
                zIndex: 0,
                opacity: 0.4, // Subtle background effect
            }}
        >
            <svg
                ref={svgRef}
                width="100%"
                height="100%"
                preserveAspectRatio="none" // Stretch to fill
                xmlns="http://www.w3.org/2000/svg"
                style={{ filter: 'drop-shadow(0 0 10px rgba(0, 245, 255, 0.4))' }}
            >
                {/* Draw a grid of static faint background traces to give structure before the pulses happen */}
                <g stroke="rgba(255,255,255,0.03)" strokeWidth="1" fill="none">
                    {/* Horizontal Lines */}
                    <line x1="0" y1="20%" x2="100%" y2="20%" />
                    <line x1="0" y1="50%" x2="100%" y2="50%" />
                    <line x1="0" y1="80%" x2="100%" y2="80%" />
                    {/* Vertical Lines */}
                    <line x1="20%" y1="0" x2="20%" y2="100%" />
                    <line x1="50%" y1="0" x2="50%" y2="100%" />
                    <line x1="80%" y1="0" x2="80%" y2="100%" />
                </g>

                {/* 
          Active animated traces that "pulse" light along them. 
          We use path elements with hard angles to look like a PCB.
          Coordinates are percentages mapped via viewBox or absolute pixels if we use a massive viewbox.
          Let's use a 1000x1000 coordinate system that scales.
        */}
            </svg>

            {/* We layer a second strict viewBox SVG for the paths so they keep aspect ratio and don't deform on stretch */}
            <svg
                ref={svgRef}
                viewBox="0 0 1000 1000"
                preserveAspectRatio="xMidYMid slice" // Crop but keep aspect ratio
                style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    filter: 'drop-shadow(0 0 10px rgba(0, 245, 255, 0.6))'
                }}
            >
                <g stroke="var(--color-cyan)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    {/* Top Left Circuit */}
                    <path className="circuit-trace" d="M -100,100 L 200,100 L 250,150 L 250,400 L 300,450" />
                    <path className="circuit-trace" d="M 50,-50 L 50,200 L 150,300 L 150,550" />

                    {/* Bottom Left Circuit */}
                    <path className="circuit-trace" d="M -50,800 L 300,800 L 350,750 L 350,600 L 400,550" />
                    <path className="circuit-trace" d="M 100,1050 L 100,900 L 200,800 L 400,800" />

                    {/* Top Right Circuit */}
                    <path className="circuit-trace" d="M 1100,200 L 800,200 L 750,250 L 750,500 L 700,550" />
                    <path className="circuit-trace" d="M 900,-50 L 900,300 L 800,400 L 600,400" />

                    {/* Bottom Right Circuit */}
                    <path className="circuit-trace" d="M 1050,900 L 700,900 L 650,850 L 650,650 L 600,600" />
                    <path className="circuit-trace" d="M 850,1100 L 850,800 L 750,700 L 550,700" />
                </g>

                {/* Draw little nodes ("solder pads") at the ends of the active traces */}
                <g fill="var(--color-cyan)">
                    <circle cx="300" cy="450" r="4" />
                    <circle cx="150" cy="550" r="4" />
                    <circle cx="400" cy="550" r="4" />
                    <circle cx="400" cy="800" r="4" />
                    <circle cx="700" cy="550" r="4" />
                    <circle cx="600" cy="400" r="4" />
                    <circle cx="600" cy="600" r="4" />
                    <circle cx="550" cy="700" r="4" />
                </g>
            </svg>
        </div>
    );
}
