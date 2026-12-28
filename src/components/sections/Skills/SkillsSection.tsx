'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { skillCategories } from './skills.data';
import { BentoCard } from './BentoCard';

export function SkillsSection() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: '0px 0px -5% 0px' });

    return (
        <section
            id="skills"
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
                <span className="section-label">03. // Tech Stack</span>
                <h2 className="section-title">Weapons of Choice</h2>
                <p style={{
                    color: 'var(--color-text-muted)',
                    fontSize: '1.1rem',
                    maxWidth: '500px',
                    margin: '0 auto',
                }}>
                    Hover to arm yourself with knowledge.
                </p>
            </motion.div>

            {/*
              Expanded Bento Grid Layout (7 cards):
              Row 1: [ prompt-eng (wide, 2-col) ] [ frontend ]
              Row 2: [ ai (wide, 2-col)         ] [ backend  ]
              Row 3: [ ai (continued…)           ] [ databases]
              Row 4: [ tools (wide, 2-col)       ] [ cloud    ]
            */}
            <div
                className="bento-grid"
                style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr 1fr',
                    gridTemplateAreas: `
                        "prompt-eng prompt-eng frontend"
                        "ai          ai          backend"
                        "ai          ai          databases"
                        "tools       tools       cloud"
                    `,
                    gap: '1.25rem',
                    width: '100%',
                    maxWidth: '1100px',
                    margin: '0 auto',
                }}
            >
                {skillCategories.map((category, i) => (
                    <motion.div
                        key={category.id}
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                        transition={{
                            duration: 0.6,
                            delay: i * 0.08,
                            ease: [0.16, 1, 0.3, 1] as const,
                        }}
                        style={{
                            gridArea: category.id,
                            minHeight: category.id === 'ai' ? '320px' : '180px',
                        }}
                    >
                        <BentoCard category={category} />
                    </motion.div>
                ))}
            </div>

        </section>
    );
}
