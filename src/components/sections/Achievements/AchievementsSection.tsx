'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { achievements, type Achievement } from './achievements.data';

const categoryColor: Record<Achievement['category'], string> = {
    competition: '#ffd700',
    platform: '#00f5ff',
};

const categoryLabel: Record<Achievement['category'], string> = {
    competition: 'Competition',
    platform: 'Platform',
};

export function AchievementsSection() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

    return (
        <section
            id="achievements"
            ref={ref}
            className="section-container"
            style={{
                position: 'relative',
                paddingTop: '6rem',
                paddingBottom: '6rem',
            }}
        >
            {/* Section Header */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                style={{ textAlign: 'center', marginBottom: '4rem' }}
            >
                <span className="section-label">06. // The Scoreboard</span>
                <h2 className="section-title">Receipts</h2>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', maxWidth: '560px', margin: '0 auto' }}>
                    Proof that the experiments didn't just run — they placed.
                </p>
            </motion.div>

            {/* Achievement Cards Grid */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                    gap: '1.25rem',
                    maxWidth: '1100px',
                    margin: '0 auto',
                }}
            >
                {achievements.map((item, i) => {
                    const color = categoryColor[item.category];
                    return (
                        <motion.div
                            key={item.id}
                            className="glass-card"
                            initial={{ opacity: 0, scale: 0.92 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
                            transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                            whileHover={{ y: -5, transition: { duration: 0.2 } }}
                            style={{
                                padding: 'clamp(1.25rem, 5vw, 1.75rem)',
                                position: 'relative',
                                overflow: 'hidden',
                                cursor: 'default',
                            }}
                        >
                            {/* Glow backdrop */}
                            <div
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: `radial-gradient(circle at top left, ${color}08 0%, transparent 60%)`,
                                    pointerEvents: 'none',
                                }}
                            />

                            {/* Category pill + icon row */}
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                                <span
                                    style={{
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '0.65rem',
                                        fontWeight: 600,
                                        letterSpacing: '0.1em',
                                        textTransform: 'uppercase',
                                        color,
                                        background: `${color}15`,
                                        border: `1px solid ${color}30`,
                                        padding: '0.2rem 0.6rem',
                                        borderRadius: '100px',
                                    }}
                                >
                                    {categoryLabel[item.category]}
                                </span>
                                <span style={{ color, display: 'flex' }} aria-hidden="true">
                                    <item.icon size={24} />
                                </span>
                            </div>

                            {/* Big metric */}
                            {item.metric && (
                                <div
                                    style={{
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: 'clamp(2rem, 4vw, 2.75rem)',
                                        fontWeight: 700,
                                        color,
                                        lineHeight: 1,
                                        marginBottom: '0.5rem',
                                        filter: `drop-shadow(0 0 12px ${color}60)`,
                                    }}
                                >
                                    {item.metric}
                                </div>
                            )}

                            {/* Title */}
                            <h3
                                style={{
                                    fontSize: '1rem',
                                    fontWeight: 700,
                                    color: 'var(--color-text)',
                                    marginBottom: '0.5rem',
                                }}
                            >
                                {item.title}
                            </h3>

                            {/* Subtitle */}
                            <p
                                style={{
                                    fontSize: '0.825rem',
                                    color: 'var(--color-text-muted)',
                                    lineHeight: 1.5,
                                }}
                            >
                                {item.subtitle}
                            </p>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}
