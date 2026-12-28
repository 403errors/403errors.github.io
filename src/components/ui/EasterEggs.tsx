'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function EasterEggs() {
    const [showTerminal, setShowTerminal] = useState(false);

    useEffect(() => {
        let keyBuffer = '';
        const handleKeyDown = (e: KeyboardEvent) => {
            keyBuffer += e.key;
            if (keyBuffer.length > 4) {
                keyBuffer = keyBuffer.slice(-4);
            }
            if (keyBuffer === 'sudo') {
                triggerSudoEgg();
            }
        };

        const triggerSudoEgg = () => {
            document.body.classList.add('body-glitch');
            setShowTerminal(true);

            setTimeout(() => {
                document.body.classList.remove('body-glitch');
                setShowTerminal(false);
            }, 3000);
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
        <AnimatePresence>
            {showTerminal && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        zIndex: 10000,
                        backgroundColor: 'rgba(10, 10, 15, 0.85)',
                        backdropFilter: 'blur(4px)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        pointerEvents: 'none'
                    }}
                >
                    <div style={{
                        border: '1px solid var(--color-cyan)',
                        padding: '2rem',
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--color-cyan)',
                        maxWidth: '90%',
                        backgroundColor: 'var(--color-surface)',
                        boxShadow: '0 0 30px var(--color-cyan-glow)'
                    }}>
                        <p className="cursor-blink">{'>'} Permission granted. You clearly know what you're doing. █</p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export function SectionGlitchObserver() {
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target as HTMLElement;
                    el.classList.add('section--entering');
                    el.addEventListener('animationend', () => {
                        el.classList.remove('section--entering');
                    }, { once: true });
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.1 });

        const sections = document.querySelectorAll('section');
        sections.forEach(s => observer.observe(s));

        return () => observer.disconnect();
    }, []);
    return null;
}
