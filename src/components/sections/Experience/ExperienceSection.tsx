'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { experiences } from './experience.data';
import { TimelineSVG } from './TimelineSVG';
import { TimelineNode } from './TimelineNode';

export function ExperienceSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(sectionRef, { once: true, margin: '-10% 0px' });

    return (
        <section
            id="experience"
            className="section-container"
            style={{
                position: 'relative',
                minHeight: '100vh',
                paddingTop: '8rem',
                paddingBottom: '8rem',
            }}
        >
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                style={{ textAlign: 'center', marginBottom: '6rem' }}
            >
                <span className="section-label">04. // The Paper Trail</span>
                <h2 className="section-title">Professional History</h2>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
                    Track record of applied AI research, multi-agent systems, and production engineering.
                </p>
            </motion.div>

            {/* The container that holds the line and nodes. We pass its ref to TimelineSVG to read height. */}
            <div
                ref={sectionRef}
                className="timeline-wrapper"
                style={{
                    position: 'relative',
                    maxWidth: '1000px',
                    margin: '0 auto',
                    // Minimum height guarantees the SVG has room to draw even if sparsely populated
                    minHeight: '400px'
                }}
            >
                <TimelineSVG containerRef={sectionRef} />

                <div style={{ position: 'relative', zIndex: 1, paddingTop: '2rem' }}>
                    {experiences.map((exp, i) => (
                        <TimelineNode key={exp.id} experience={exp} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
