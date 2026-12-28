'use client';

import { motion } from 'framer-motion';
import { SKILL_TIERS } from './about.data';
import { itemVarsCompact as itemVars } from '@/lib/motion';

export function TieredSkills() {
    return (
        <div
            style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.5rem',
                width: '100%',
            }}
        >
            {SKILL_TIERS.map((tier) => (
                <motion.div
                    key={tier.id}
                    variants={itemVars}
                    style={{
                        background: 'var(--color-surface)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '12px',
                        padding: '1.75rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1.25rem',
                        position: 'relative',
                        transition: 'border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(0, 245, 255, 0.4)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.3)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--color-border)';
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                    }}
                >
                    <div>
                        <span
                            style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.75rem',
                                color: 'var(--color-cyan)',
                                letterSpacing: '0.08em',
                                textTransform: 'uppercase',
                                display: 'inline-block',
                                marginBottom: '0.35rem',
                            }}
                        >
                            {tier.tier}
                        </span>
                        <h4
                            style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '1.15rem',
                                fontWeight: 600,
                                color: 'var(--color-text)',
                                margin: '0 0 0.4rem 0',
                            }}
                        >
                            {tier.title}
                        </h4>
                        <p
                            style={{
                                fontSize: '0.85rem',
                                color: 'var(--color-text-muted)',
                                lineHeight: 1.5,
                                margin: 0,
                            }}
                        >
                            {tier.subtitle}
                        </p>
                    </div>

                    <div
                        style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '0.5rem',
                            marginTop: 'auto',
                        }}
                    >
                        {tier.skills.map((skill) => (
                            <span
                                key={skill}
                                style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '0.8rem',
                                    padding: '0.35rem 0.75rem',
                                    borderRadius: '6px',
                                    background: 'rgba(0, 245, 255, 0.05)',
                                    border: '1px solid rgba(0, 245, 255, 0.15)',
                                    color: 'var(--color-text)',
                                    display: 'inline-block',
                                    transition: 'border-color 0.2s ease, background 0.2s ease',
                                }}
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
