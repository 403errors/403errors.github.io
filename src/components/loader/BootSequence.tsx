'use client';

import { useEffect, useState } from 'react';
import { TerminalLoader } from './TerminalLoader';

export function BootSequence({ children }: { children: React.ReactNode }) {
    const [isBooted, setIsBooted] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        // Check if already booted in this session
        const booted = sessionStorage.getItem('booted');
        if (booted === 'true') {
            setIsBooted(true);
        }
    }, []);

    // Prevent hydration mismatch by not rendering anything until mounted
    if (!mounted) return null;

    return (
        <>
            {!isBooted && (
                <TerminalLoader onComplete={() => setIsBooted(true)} />
            )}
            <div style={{ opacity: isBooted ? 1 : 0, transition: 'opacity 0.5s ease-in' }}>
                {children}
            </div>
        </>
    );
}
