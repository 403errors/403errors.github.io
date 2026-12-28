'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { certificates } from './certificates.data';

export function CertificatesSection() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

    return (
        <section
            id="certificates"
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
                <span className="section-label">07. // Credentials</span>
                <h2 className="section-title">Certifications & Credentials</h2>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', maxWidth: '560px', margin: '0 auto' }}>
                    &ldquo;That&rsquo;s my secret, Cap: I&rsquo;m always certified.&rdquo;
                </p>
            </motion.div>

            {/* Certificate Cards */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                    gap: '1.25rem',
                    maxWidth: '1100px',
                    margin: '0 auto',
                }}
            >
                {certificates.map((cert, i) => (
                    <motion.a
                        key={cert.id}
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Verify ${cert.title} certificate from ${cert.issuer}`}
                        className="glass-card"
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                        transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                        whileHover={{ y: -5, transition: { duration: 0.2 } }}
                        style={{
                            padding: 'clamp(1.25rem, 5vw, 1.75rem)',
                            textDecoration: 'none',
                            display: 'block',
                            position: 'relative',
                            overflow: 'hidden',
                            cursor: 'pointer',
                        }}
                    >
                        {/* Hover glow */}
                        <div
                            style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'radial-gradient(circle at top right, rgba(0,245,255,0.05) 0%, transparent 60%)',
                                pointerEvents: 'none',
                            }}
                        />

                        {/* Icon + verify badge row */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <span style={{ color: 'var(--color-cyan)', display: 'flex' }} aria-hidden="true">
                                <cert.icon size={28} />
                            </span>
                            <span
                                style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '0.65rem',
                                    fontWeight: 600,
                                    letterSpacing: '0.08em',
                                    textTransform: 'uppercase',
                                    color: 'var(--color-cyan)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.3rem',
                                }}
                            >
                                Verify <ArrowUpRight size={14} style={{ marginLeft: '0.2rem' }} />
                            </span>
                        </div>

                        {/* Title */}
                        <h3
                            style={{
                                fontSize: '1rem',
                                fontWeight: 700,
                                color: 'var(--color-text)',
                                marginBottom: '0.35rem',
                                lineHeight: 1.3,
                            }}
                        >
                            {cert.title}
                        </h3>

                        {/* Issuer */}
                        <p
                            style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.8rem',
                                color: 'var(--color-cyan)',
                                marginBottom: '0.75rem',
                            }}
                        >
                            {cert.issuer}
                        </p>

                        {/* Date + ID row */}
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                            <span className="date-badge">{cert.date}</span>
                            {cert.credentialId && (
                                <span
                                    style={{
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '0.7rem',
                                        color: 'var(--color-text-muted)',
                                        letterSpacing: '0.04em',
                                    }}
                                >
                                    ID: {cert.credentialId}
                                </span>
                            )}
                        </div>
                    </motion.a>
                ))}
            </div>
        </section>
    );
}
