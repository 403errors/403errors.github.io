'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { StarFieldCanvas } from './StarFieldCanvas';
import { HolographicCard } from './HolographicCard';
import { projects } from './projects.data';
import { containerVars, itemVars } from '@/lib/motion';

export function ProjectsSection() {
    const ref = useRef<HTMLElement>(null);
    // Trigger animation once when scrolled 15% into view
    const isInView = useInView(ref, { once: true, margin: '-15% 0px' });
    const [isMobile, setIsMobile] = useState(false);
    const [showAllProjects, setShowAllProjects] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const displayedProjects = isMobile && !showAllProjects ? projects.slice(0, 3) : projects;

    return (
        <section
            id="projects"
            ref={ref}
            className="section-container"
            style={{
                position: 'relative',
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
            }}
        >
            {/* Background Layer Grid & Stars */}
            <StarFieldCanvas />

            {/* Content Layer */}
            <motion.div
                variants={containerVars}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                style={{
                    position: 'relative',
                    zIndex: 1,
                    width: '100%',
                }}
            >
                <motion.div variants={itemVars} style={{ marginBottom: '4rem', textAlign: 'center' }}>
                    <span className="section-label">02. // Deployments</span>
                    <h2 className="section-title">The Artifacts</h2>
                    <p
                        style={{
                            color: 'var(--color-text-muted)',
                            maxWidth: '600px',
                            margin: '0 auto',
                            fontSize: '1.1rem'
                        }}
                    >
                        {`These aren't side projects. These are side ventures that just happen to run in production.`}
                    </p>
                </motion.div>

                {/* Project Grid */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                        gap: '2.5rem',
                        width: '100%',
                    }}
                >
                    {displayedProjects.map((project, idx) => {
                        const isRevealed = isMobile && idx >= 3;
                        return (
                            <motion.div
                                key={project.name}
                                variants={itemVars}
                                initial={isRevealed ? "hidden" : undefined}
                                animate={isRevealed ? "visible" : undefined}
                                style={{ height: '100%' }}
                            >
                                <HolographicCard project={project} />
                            </motion.div>
                        );
                    })}
                </div>

                {isMobile && !showAllProjects && projects.length > 3 && (
                    <motion.div variants={itemVars} style={{ textAlign: 'center', marginTop: '3rem' }}>
                        <button
                            onClick={() => setShowAllProjects(true)}
                            style={{
                                background: 'transparent',
                                border: '1px solid var(--color-cyan)',
                                color: 'var(--color-cyan)',
                                padding: '0.75rem 2rem',
                                borderRadius: '8px',
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.9rem',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                textTransform: 'uppercase',
                                letterSpacing: '1px'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.background = 'rgba(0, 245, 255, 0.1)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.background = 'transparent';
                            }}
                        >
                            Show More
                        </button>
                    </motion.div>
                )}
            </motion.div>
        </section>
    );
}
