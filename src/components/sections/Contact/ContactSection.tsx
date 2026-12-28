'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CircuitBackground } from './CircuitBackground';
import { ContactForm } from './ContactForm';

export function ContactSection() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-20% 0px' });

    return (
        <section
            id="contact"
            ref={ref}
            className="section-container"
            style={{
                position: 'relative',
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                paddingTop: '6rem',
                paddingBottom: '6rem',
                overflow: 'hidden', // Contain the SVG background traces
            }}
        >
            {/* Background Layer: Animated SVG Circuit Board */}
            <CircuitBackground />

            {/* Content Layer */}
            <div
                style={{
                    position: 'relative',
                    zIndex: 1,
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                }}
            >
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    style={{ textAlign: 'center', marginBottom: '4rem' }}
                >
                    <span className="section-label">08. // Contact</span>
                    <h2 className="section-title">Initiate Handshake</h2>
                    <p style={{
                        color: 'var(--color-text-muted)',
                        fontSize: '1.1rem',
                        maxWidth: '600px',
                        margin: '0 auto',
                        lineHeight: 1.6
                    }}>
                        I respond to emails faster than most developers push to production.<br />
                        Let's build something that doesn't embarrass either of us.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    style={{ width: '100%' }}
                >
                    <ContactForm />
                </motion.div>
            </div>
        </section>
    );
}
