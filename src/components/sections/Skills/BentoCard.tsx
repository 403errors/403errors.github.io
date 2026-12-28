'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { SkillCategory } from './skills.data';

/** AI card stats — defined at module scope to avoid recreation on every render. */
const AI_STATS = [
    { value: '500ms', label: 'Voice-to-AI latency (EchoTasks)' },
    { value: '95%+', label: 'Transcription accuracy' },
    { value: '3', label: 'AI products shipped to prod' },
] as const;

export function BentoCard({ category }: { category: SkillCategory }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [spotlight, setSpotlight] = useState({ x: -200, y: -200 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        setSpotlight({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    const isFeatured = category.id === 'ai';

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
                setIsHovered(false);
                setSpotlight({ x: -200, y: -200 });
            }}
            style={{
                position: 'relative',
                overflow: 'hidden',
                borderRadius: '16px',
                border: `1px solid ${isHovered ? `${category.accentColor}66` : 'var(--color-border)'}`,
                background: 'rgba(12, 12, 18, 0.7)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.25rem',
                transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                boxShadow: isHovered
                    ? `0 8px 40px rgba(0,0,0,0.4), inset 0 0 0 1px ${category.accentColor}33`
                    : '0 4px 20px rgba(0,0,0,0.3)',
                cursor: 'default',
                height: '100%',
            }}
        >
            {/* --- Spotlight Layer --- */}
            {/* This radial gradient follows your cursor inside the card */}
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    inset: 0,
                    pointerEvents: 'none',
                    opacity: isHovered ? 1 : 0,
                    transition: 'opacity 0.4s ease',
                    background: `radial-gradient(400px circle at ${spotlight.x}px ${spotlight.y}px, ${category.accentColor}18 0%, transparent 70%)`,
                    zIndex: 0,
                }}
            />

            {/* --- Noise texture overlay for depth --- */}
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
                    opacity: 0.03,
                    zIndex: 0,
                    pointerEvents: 'none',
                }}
            />

            {/* --- Card Content --- */}
            <div style={{ position: 'relative', zIndex: 1 }}>
                {/* Header Row */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <div>
                        <h3 style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
                            fontWeight: 700,
                            color: 'var(--color-text)',
                            margin: 0,
                        }}>
                            {category.name}
                        </h3>
                        <p style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.85rem',
                            color: 'var(--color-text-muted)',
                            margin: '0.25rem 0 0 0',
                            lineHeight: 1.4,
                        }}>
                            {category.blurb}
                        </p>
                    </div>

                    {/* Icon accent */}
                    <motion.div
                        animate={isHovered ? { scale: 1.2, rotate: -5, opacity: 1 } : { scale: 1, rotate: 0, opacity: 0.8 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                        style={{
                            color: category.accentColor,
                            flexShrink: 0,
                            marginLeft: '1rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <category.icon size={44} />
                    </motion.div>
                </div>

                {/* Accent line */}
                <motion.div
                    animate={{ width: isHovered ? '100%' : '30%' }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    style={{
                        height: '2px',
                        background: `linear-gradient(to right, ${category.accentColor}, transparent)`,
                        borderRadius: '1px',
                        marginBottom: '1.25rem',
                    }}
                />
            </div>

            {/* Featured Stats Block — Only for the AI card to fill the large featured space */}
            {isFeatured && (
                <div
                    style={{
                        position: 'relative',
                        zIndex: 1,
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '1rem',
                        padding: '1.25rem',
                        background: `rgba(0, 245, 255, 0.04)`,
                        borderRadius: '12px',
                        border: `1px solid rgba(0, 245, 255, 0.1)`,
                    }}
                >
                    {AI_STATS.map(stat => (
                        <div key={stat.value} style={{ textAlign: 'center' }}>
                            <div
                                style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)',
                                    fontWeight: 700,
                                    color: 'var(--color-cyan)',
                                    marginBottom: '0.3rem',
                                }}
                            >
                                {stat.value}
                            </div>
                            <div
                                style={{
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '0.7rem',
                                    color: 'var(--color-text-muted)',
                                    lineHeight: 1.3,
                                }}
                            >
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Skill Pills */}
            <div
                role="list"
                aria-label={`${category.name} skills`}
                style={{
                    position: 'relative',
                    zIndex: 1,
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                }}>
                {category.skills.map((skill, i) => (
                    <motion.span
                        key={skill}
                        role="listitem"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isHovered
                            ? { opacity: 1, scale: 1 }
                            : { opacity: 0.7, scale: 0.95 }
                        }
                        transition={{ duration: 0.25, delay: isHovered ? i * 0.04 : 0 }}
                        style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.75rem',
                            padding: '0.3rem 0.7rem',
                            borderRadius: '100px',
                            background: isHovered ? `${category.accentColor}22` : 'rgba(255,255,255,0.04)',
                            border: `1px solid ${isHovered ? `${category.accentColor}55` : 'var(--color-border)'}`,
                            color: isHovered ? category.accentColor : 'var(--color-text-muted)',
                            transition: 'background 0.3s, border-color 0.3s, color 0.3s',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {skill}
                    </motion.span>
                ))}
            </div>
        </div>
    );
}
