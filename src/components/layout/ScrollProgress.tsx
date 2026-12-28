'use client';

import { useEffect, useState } from 'react';

export function ScrollProgress() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const scrolled = window.scrollY;
            const total = document.body.scrollHeight - window.innerHeight;
            if (total > 0) setProgress((scrolled / total) * 100);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div
            role="progressbar"
            aria-label="Page scroll progress"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                height: '2px',
                width: `${progress}%`,
                background: 'linear-gradient(90deg, var(--color-cyan), var(--color-violet-bright))',
                zIndex: 'var(--z-cursor)' as unknown as number,
                pointerEvents: 'none',
                transition: 'width 80ms linear',
                boxShadow: '0 0 8px var(--color-cyan)',
            }}
        />
    );
}
