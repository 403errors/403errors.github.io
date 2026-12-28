'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import type { Experience } from './experience.data';

interface TimelineNodeProps {
    experience: Experience;
    index: number;
}

export function TimelineNode({ experience, index }: TimelineNodeProps) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, {
        once: true,
        // Trigger precisely when the element's top reaches the 50% viewport line 
        // (where the vertical line tip is)
        margin: "-50% 0px"
    });

    // Alternate left/right on desktop based on even/odd index
    const isEven = index % 2 === 0;

    return (
        <div
            ref={ref}
            className={`timeline-node-container ${isEven ? 'left' : 'right'}`}
            style={{
                position: 'relative',
                width: '100%',
                marginBottom: '4rem',
                display: 'flex',
                // On mobile we force flex-start, on desktop we alternate
                justifyContent: 'var(--timeline-justify, center)',
            }}
        >
            {/* 
                Horizontal Connector Line
                Spans from center vertical line (50%) to card edge.
            */}
            <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={isInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="timeline-connector"
                style={{
                    position: 'absolute',
                    top: '32px',
                    width: 'var(--timeline-connector-width, 3rem)',
                    transformOrigin: isEven ? 'right' : 'left', // Growth starts from center line
                    left: isEven ? 'auto' : '50%',
                    right: isEven ? '50%' : 'auto',
                    height: '2px',
                    backgroundColor: 'var(--color-cyan)',
                    boxShadow: '0 0 10px var(--color-cyan-dim)',
                    zIndex: 0, // Behind card and line structure
                    // On mobile, the gap and alignment changes (overridden via CSS or handled by flex)
                    display: 'var(--timeline-connector-display, block)'
                }}
                aria-hidden="true"
            />

            {/* The actual content card */}
            <motion.div
                initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                animate={isInView ? {
                    opacity: 1,
                    x: 0,
                    borderColor: 'var(--color-cyan)',
                    boxShadow: '0 0 30px var(--color-cyan-glow)',
                } : {
                    opacity: 0,
                    x: isEven ? -40 : 40,
                    borderColor: 'var(--color-border)',
                    boxShadow: 'none',
                }}
                transition={{
                    duration: 0.8,
                    ease: 'easeOut',
                    borderColor: { duration: 1, delay: 0.5 },
                    boxShadow: { duration: 1, delay: 0.5 }
                }}
                className="glass-card timeline-card"
                style={{
                    padding: '2rem',
                    width: 'var(--timeline-card-width, calc(50% - 3rem))',
                    position: 'relative',
                    zIndex: 1,
                    // Auto margin ensures side positioning in the flex container
                    marginLeft: isEven ? '0' : 'auto',
                    marginRight: isEven ? 'auto' : '0',
                    borderWidth: '1px',
                    borderStyle: 'solid',
                }}
            >
                <span className="date-badge" style={{ marginBottom: '0.75rem' }}>
                    {experience.dateRange}
                </span>

                <h3 style={{ fontSize: '1.4rem', color: 'var(--color-text)', margin: '0 0 0.5rem 0' }}>
                    {experience.role}
                </h3>

                <h4 style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', margin: '0 0 1.5rem 0', fontWeight: 500 }}>
                    {experience.company}
                </h4>

                <ul style={{ paddingLeft: '1.2rem', margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {experience.bullets.map((bullet) => (
                        <li
                            key={bullet.slice(0, 30)}
                            style={{
                                color: 'var(--color-text-muted)',
                                lineHeight: 1.6,
                                fontSize: '0.95rem'
                            }}
                        >
                            {bullet}
                        </li>
                    ))}
                </ul>
            </motion.div>
        </div>
    );
}
