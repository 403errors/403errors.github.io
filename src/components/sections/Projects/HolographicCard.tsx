'use client';

import { useRef, useState, useEffect } from 'react';
import type { Project } from './projects.data';
import { ProjectLiveStats } from './ProjectLiveStats';

/** Maximum 3-D tilt angle (degrees) applied on mouse-move. */
const MAX_TILT_DEG = 12;

export function HolographicCard({ project }: { project: Project }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [rotate, setRotate] = useState({ x: 0, y: 0 });
    const [shimmer, setShimmer] = useState({ x: 50, y: 50 });
    const [isHovered, setIsHovered] = useState(false);

    // Read media-query preferences once after mount (SSR-safe — window is not available server-side)
    const isReducedMotion = useRef(false);
    const isTouch = useRef(false);
    useEffect(() => {
        isReducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        isTouch.current = window.matchMedia('(hover: none)').matches;
    }, []);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (isReducedMotion.current || isTouch.current || !cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();

        // Calculate cursor position relative to card center (-1 to 1)
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        setRotate({
            x: -y * MAX_TILT_DEG, // Invert Y so it tilts "towards" the mouse
            y: x * MAX_TILT_DEG,
        });

        // Calculate shimmer position (0 to 100%)
        setShimmer({
            x: ((e.clientX - rect.left) / rect.width) * 100,
            y: ((e.clientY - rect.top) / rect.height) * 100,
        });
    };

    const handleMouseLeave = () => {
        if (isReducedMotion.current || isTouch.current) return;
        setIsHovered(false);
        // Smoothly return to flat
        setRotate({ x: 0, y: 0 });
        setShimmer({ x: 50, y: 50 });
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => !isReducedMotion.current && !isTouch.current && setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            style={{
                perspective: '1000px', // Crucial for the 3D effect
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <div
                className="glass-card holographic-container"
                style={{
                    padding: '2rem',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                    transition: 'transform 0.1s ease-out, box-shadow 0.3s ease, border-color 0.3s ease',
                    transformStyle: 'preserve-3d',
                    transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
                    boxShadow: isHovered
                        ? '0 20px 40px rgba(0,0,0,0.5), 0 0 20px rgba(0, 245, 255, 0.15)'
                        : '0 10px 30px rgba(0,0,0,0.4)',
                    overflow: 'hidden',
                    cursor: isTouch.current ? 'default' : 'crosshair',
                    borderColor: isHovered ? 'var(--color-cyan)' : undefined,
                }}
            >
                {/* Holographic Shimmer Overlay */}
                {(isHovered || isTouch.current) && (
                    <div
                        style={{
                            position: 'absolute',
                            inset: 0,
                            zIndex: 0,
                            pointerEvents: 'none',
                            mixBlendMode: 'overlay',
                            opacity: isHovered ? 0.6 : 0,
                            transition: 'opacity 0.3s ease',
                            background: `radial-gradient(
                circle at ${shimmer.x}% ${shimmer.y}%, 
                rgba(0, 245, 255, 0.4) 0%, 
                rgba(139, 92, 246, 0.4) 40%, 
                transparent 80%
              )`
                        }}
                    />
                )}

                {/* Card Content (translateZ pushes it off the card background for parallax) */}
                <div
                    style={{
                        position: 'relative',
                        zIndex: 1,
                        transform: isHovered ? 'translateZ(30px)' : 'translateZ(0)',
                        transition: 'transform 0.3s ease',
                        display: 'flex',
                        flexDirection: 'column',
                        height: '100%',
                        flexGrow: 1
                    }}
                >
                    {/* Header: Title and Badge First */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                        <h3
                            style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '1.5rem',
                                fontWeight: 700,
                                color: 'var(--color-text)',
                                margin: 0
                            }}
                        >
                            {project.name}
                        </h3>
                        {/* Badge pill */}
                        {project.badge && (
                            <span
                                style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '0.62rem',
                                    fontWeight: 700,
                                    letterSpacing: '0.08em',
                                    textTransform: 'uppercase',
                                    color: '#ffd700',
                                    background: 'rgba(255, 215, 0, 0.1)',
                                    border: '1px solid rgba(255, 215, 0, 0.3)',
                                    padding: '0.15rem 0.5rem',
                                    borderRadius: '100px',
                                }}
                            >
                                ✦ {project.badge}
                            </span>
                        )}
                    </div>

                    {/* Live Project Telemetry (Stars, Forks, Queries) */}
                    <ProjectLiveStats project={project} />

                    {/* Tech Stack Pills (moved to its own row below title to declutter) */}
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                        {project.stack.slice(0, 4).map(tech => (
                            <span
                                key={tech}
                                style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '0.65rem',
                                    padding: '0.2rem 0.5rem',
                                    background: 'rgba(0, 245, 255, 0.1)',
                                    color: 'var(--color-cyan)',
                                    borderRadius: '4px',
                                    border: '1px solid rgba(0, 245, 255, 0.2)'
                                }}
                            >
                                {tech}
                            </span>
                        ))}
                        {project.stack.length > 4 && (
                            <span style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', alignSelf: 'center' }}>
                                +{project.stack.length - 4}
                            </span>
                        )}
                    </div>

                    {/* Text content wrapped in a container that grows, pushing links to bottom */}
                    <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                        <p
                            style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '1.05rem',
                                color: 'var(--color-cyan)',
                                marginBottom: '1rem',
                                fontWeight: 500
                            }}
                        >
                            {project.oneLiner}
                        </p>

                        <p
                            style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.95rem',
                                color: 'var(--color-text-muted)',
                                lineHeight: 1.6,
                                marginBottom: '2rem',
                            }}
                        >
                            {project.description}
                        </p>
                    </div>

                    {/* Action Links (anchored to bottom safely) */}
                    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary"
                                style={{ padding: '0.5rem 1rem', fontSize: '0.75rem' }}
                            >
                                Live <span aria-hidden="true">→</span>
                            </a>
                        )}
                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-ghost"
                                style={{ padding: '0.5rem 1rem', fontSize: '0.75rem' }}
                            >
                                GitHub
                            </a>
                        )}
                        {project.kaggleUrl && (
                            <a
                                href={project.kaggleUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-ghost"
                                style={{ padding: '0.5rem 1rem', fontSize: '0.75rem', borderColor: '#20beff', color: '#20beff' }}
                            >
                                Kaggle
                            </a>
                        )}
                        {project.paperUrl && (
                            <a
                                href={project.paperUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-ghost"
                                style={{ padding: '0.5rem 1rem', fontSize: '0.75rem', borderColor: '#8b5cf6', color: '#8b5cf6' }}
                            >
                                Article ↗
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
