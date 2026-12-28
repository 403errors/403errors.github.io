'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { educations } from './education.data';

export function EducationSection() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

    return (
        <section
            id="education"
            ref={ref}
            className="section-container"
            style={{
                position: 'relative',
                paddingTop: '6rem',
                paddingBottom: '6rem',
            }}
        >
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                style={{ textAlign: 'center', marginBottom: '4rem' }}
            >
                <span className="section-label">05. // Academic Background</span>
                <h2 className="section-title">Where It All Started</h2>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', maxWidth: '560px', margin: '0 auto' }}>
                    IIT Madras convinced me that fluid dynamics and neural networks are basically the same thing. I stand by that.
                </p>
            </motion.div>

            {/* Cards */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: educations.length === 1 ? '1fr' : 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '1.5rem',
                    maxWidth: educations.length === 1 ? '600px' : '1100px',
                    margin: '0 auto',
                }}
            >
                {educations.map((edu, i) => (
                    <motion.div
                        key={edu.id}
                        className="glass-card"
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                        transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            padding: '2rem',
                            position: 'relative',
                            overflow: 'hidden',
                            transition: 'border-color var(--transition-base), transform var(--transition-base)',
                        }}
                        whileHover={{ y: -4 }}
                    >
                        {/* Top accent line */}
                        <div
                            style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                height: '2px',
                                background: i === 0
                                    ? 'linear-gradient(90deg, var(--color-cyan), var(--color-violet-bright))'
                                    : 'linear-gradient(90deg, var(--color-violet-bright), transparent)',
                            }}
                        />

                        {/* Date badge */}
                        <span className="date-badge" style={{ marginBottom: '1rem', display: 'inline-block' }}>
                            {edu.dateRange}
                        </span>

                        <h3
                            style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '1.2rem',
                                fontWeight: 700,
                                color: 'var(--color-text)',
                                marginBottom: '0.3rem',
                            }}
                        >
                            {edu.institution}
                        </h3>

                        <p
                            style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.8rem',
                                color: 'var(--color-cyan)',
                                marginBottom: '0.25rem',
                                letterSpacing: '0.02em',
                            }}
                        >
                            {edu.degree}
                        </p>

                        <p
                            style={{
                                fontSize: '0.9rem',
                                color: 'var(--color-text-muted)',
                                marginBottom: '1rem',
                            }}
                        >
                            {edu.field}
                        </p>

                        {edu.highlight && (
                            <p
                                style={{
                                    fontSize: '0.85rem',
                                    color: 'var(--color-text-dim)',
                                    fontStyle: 'italic',
                                    lineHeight: 1.5,
                                    borderTop: '1px solid var(--color-border)',
                                    paddingTop: '0.75rem',
                                }}
                            >
                                {edu.highlight}
                            </p>
                        )}
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
