'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { SystemTopology } from './SystemTopology';
import { TieredSkills } from './TieredSkills';
import { containerVars, itemVarsCompact as itemVars } from '@/lib/motion';

export function AboutSection() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: '0px 0px -5% 0px' });

    return (
        <section
            id="about"
            ref={ref}
            className="section-container"
            style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '4rem',
                position: 'relative',
                zIndex: 2, // Above hero background
                background: 'var(--color-bg)', // Opaque to hide floating hero elements underneath
            }}
        >
            <motion.div
                variants={containerVars}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '5rem',
                    alignItems: 'center',
                }}
            >
                {/* Top Segment: Visual & Bio */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2.5rem',
                    width: '100%',
                    maxWidth: '800px',
                    margin: '0 auto'
                }}>
                    <motion.div variants={itemVars} style={{ textAlign: 'center' }}>
                        <span className="section-label">01. // Context</span>
                        <h2 className="section-title">What I do</h2>
                    </motion.div>

                    <motion.div variants={itemVars} style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
                        <SystemTopology />
                    </motion.div>

                    <motion.div
                        variants={itemVars}
                        style={{
                            color: 'var(--color-text-muted)',
                            lineHeight: 1.8,
                            fontSize: '1.05rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1.25rem',
                        }}
                    >
                        <p>
                            I'm an AI Researcher and Systems Architect fascinated by how intelligent models can be grounded into reliable, real-world software. My work lives at the intersection of applied research and full-stack engineering — taking non-deterministic models and wrapping them in deterministic, scalable infrastructure.
                        </p>
                        <p>
                            I have a deep curiosity for exploring the bleeding edge of AI tech, dissecting new model capabilities, and discovering non-obvious use-cases. I happily spend hours whiteboard-sketching and experimenting with complex system architectures — designing multi-agent workflows, autonomous reasoning loops, and robust pipelines that stand up to production demands.
                        </p>
                        <p>
                            When I step away from code and architecture diagrams, I recharge on the badminton court or on long bike rides exploring new routes. Whether it's on two wheels or in an IDE, I'm driven by momentum, exploration, and building things that last.
                        </p>
                    </motion.div>
                </div>

                {/* Bottom Segment: Tiered Skills */}
                <motion.div variants={containerVars} style={{
                    display: 'flex',
                    flexDirection: 'column',
                    width: '100%',
                    maxWidth: '1000px',
                    margin: '0 auto'
                }}>
                    <motion.h3
                        variants={itemVars}
                        style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '1.25rem',
                            color: 'var(--color-text)',
                            marginBottom: '2rem',
                            borderBottom: '1px solid var(--color-border)',
                            paddingBottom: '0.5rem',
                            textAlign: 'center'
                        }}
                    >
                        The Payload
                    </motion.h3>

                    <TieredSkills />
                </motion.div>
            </motion.div>
        </section>
    );
}
