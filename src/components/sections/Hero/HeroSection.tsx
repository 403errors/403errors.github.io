'use client';

import dynamic from 'next/dynamic';
import { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { containerVars, itemVars } from '@/lib/motion';

import { useLenis } from '@/components/ui/LenisProvider';

import { CracklingText } from '@/components/ui/CracklingText';

// Lazy load heavy R3F Canvas components
const HeroCanvas = dynamic(
    () => import('./HeroCanvas'),
    { ssr: false, loading: () => <div className="hero-canvas-placeholder" /> }
);

/** Roles that cycle in the typewriter subtitle */
const ROLES = [
    'Full-Stack AI Engineer.',
    'AI Researcher & Systems Architect.',
    'IIT Madras Alumnus.',
];

const TYPE_SPEED = 65;    // ms per character
const DELETE_SPEED = 35;  // ms per character
const PAUSE_AFTER = 2000; // ms to hold full text

export function HeroSection() {
    const { lenis } = useLenis();
    const containerRef = useRef<HTMLElement>(null);
    const [isReducedMotion, setIsReducedMotion] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    // Typewriter state
    const [displayText, setDisplayText] = useState('');
    const [roleIndex, setRoleIndex] = useState(0);
    const [phase, setPhase] = useState<'typing' | 'pausing' | 'deleting'>('typing');

    // Typewriter engine
    const tick = useCallback(() => {
        const current = ROLES[roleIndex];
        if (phase === 'typing') {
            if (displayText.length < current.length) {
                setDisplayText(current.slice(0, displayText.length + 1));
            } else {
                setPhase('pausing');
            }
        } else if (phase === 'pausing') {
            setPhase('deleting');
        } else {
            if (displayText.length > 0) {
                setDisplayText(displayText.slice(0, -1));
            } else {
                setRoleIndex((roleIndex + 1) % ROLES.length);
                setPhase('typing');
            }
        }
    }, [displayText, roleIndex, phase]);

    useEffect(() => {
        if (isReducedMotion) {
            setDisplayText(ROLES[0]);
            return;
        }
        const delay = phase === 'typing' ? TYPE_SPEED : phase === 'pausing' ? PAUSE_AFTER : DELETE_SPEED;
        const timer = setTimeout(tick, delay);
        return () => clearTimeout(timer);
    }, [tick, phase, isReducedMotion]);

    // Mobile detection
    useEffect(() => {
        setIsReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Smooth scroll handler
    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        if (href.startsWith('#') && lenis) {
            e.preventDefault();
            lenis.scrollTo(href, {
                duration: 1.5,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            });
        }
    };

    // Parallax scroll effect for the text content
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start'],
    });

    const textY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
    const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    return (
        <section
            id="home"
            ref={containerRef}
            style={{
                position: 'relative',
                height: '100vh',
                minHeight: '600px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 var(--section-padding-x)',
                overflow: 'hidden',
            }}
        >
            {/* 3D Background / Fallback */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 0,
                    pointerEvents: 'none',
                }}
            >
                {(!isReducedMotion && !isMobile) ? (
                    <HeroCanvas />
                ) : (
                    <div className="mobile-hero-fallback" />
                )}
            </div>

            {/* Radial gradient mask for text readability */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'radial-gradient(circle at center, rgba(10,10,15,0.3) 0%, var(--color-bg) 80%)',
                    zIndex: 1,
                    pointerEvents: 'none',
                }}
            />

            {/* Main Content */}
            <motion.div
                style={{
                    position: 'relative',
                    zIndex: 2,
                    maxWidth: '800px',
                    textAlign: 'center',
                    y: textY,
                    opacity: textOpacity,
                }}
                variants={containerVars}
                initial="hidden"
                animate="visible"
            >
                <CracklingText
                    variants={itemVars}
                    className="crackling-text-container"
                    text="Sameer Verma"
                    style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: 'clamp(3rem, 8vw, 5rem)',
                        fontWeight: 700,
                        letterSpacing: '-0.04em',
                        margin: '0 0 1rem 0',
                        lineHeight: 1.1,
                        color: 'var(--color-text)',
                    }}
                />

                <motion.h2
                    variants={itemVars}
                    style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 'clamp(1.1rem, 3vw, 1.5rem)',
                        fontWeight: 500,
                        color: 'var(--color-cyan)',
                        margin: '0 0 1.5rem 0',
                        letterSpacing: '-0.01em',
                        minHeight: '2em',
                    }}
                    aria-label={`Role: ${displayText}`}
                >
                    {displayText}
                    <span className="cursor-blink" style={{ color: 'var(--color-cyan)', marginLeft: '2px' }}>|</span>
                </motion.h2>

                <motion.p
                    variants={itemVars}
                    style={{
                        fontSize: 'clamp(1rem, 2vw, 1.125rem)',
                        color: 'var(--color-text-muted)',
                        lineHeight: 1.7,
                        margin: '0 auto 2.5rem auto',
                        maxWidth: '680px',
                    }}
                >
                    Moving beyond proofs-of-concept to build deterministic, high-throughput AI software. Specialized in autonomous agent orchestration, fine-tuning, and modern full-stack development.
                </motion.p>

                <motion.div
                    variants={itemVars}
                    style={{
                        display: 'flex',
                        gap: '1rem',
                        justifyContent: 'center',
                        flexWrap: 'wrap',
                    }}
                >
                    <a
                        href="#projects"
                        className="btn-primary"
                        onClick={(e) => scrollToSection(e, '#projects')}
                    >
                        Explore Work <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
                    </a>
                    <a
                        href="#contact"
                        className="btn-ghost"
                        onClick={(e) => scrollToSection(e, '#contact')}
                    >
                        Contact Me
                    </a>
                </motion.div>
            </motion.div>
        </section>

    );
}
