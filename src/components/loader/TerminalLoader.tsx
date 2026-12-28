'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const BOOT_LINES = [
    { text: '> git pull origin main', delay: 0 },
    { text: '> Installing dependencies (and taking a sip)... ', delay: 0.8, hasBar: true },
    { text: '> Warning: Tested and works on my machine.', delay: 1.8 },
    { text: '> Launching interface...', delay: 2.5 },
];

export function TerminalLoader({ onComplete }: { onComplete: () => void }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const linesRef = useRef<(HTMLDivElement | null)[]>([]);
    const tlRef = useRef<gsap.core.Timeline | null>(null);
    const [visibleLines, setVisibleLines] = useState<number[]>([]);
    const [barWidth, setBarWidth] = useState(0);
    const [showCursor, setShowCursor] = useState(false);

    useEffect(() => {

        const tl = gsap.timeline();
        tlRef.current = tl;

        // Reveal lines one by one
        BOOT_LINES.forEach((line, i) => {
            tl.call(
                () => setVisibleLines((prev) => [...prev, i]),
                undefined,
                line.delay
            );

            // Animate progress bar for line 2
            if (line.hasBar) {
                tl.call(
                    () => {
                        gsap.to({ width: 0 }, {
                            width: 100,
                            duration: 0.5,
                            ease: 'none',
                            onUpdate: function () {
                                setBarWidth(Math.round(this.targets()[0].width as number));
                            },
                        });
                    },
                    undefined,
                    line.delay + 0.1
                );
            }
        });

        // Show blinking cursor after last line
        tl.call(() => setShowCursor(true), undefined, 3.2);

        // Exit: fade & scale out
        tl.to(containerRef.current, {
            opacity: 0,
            scale: 0.98,
            duration: 0.5,
            ease: 'power2.inOut',
            delay: 0.6,
            onComplete: () => {
                sessionStorage.setItem('booted', 'true');
                onComplete();
            },
        });

        return () => {
            tl.kill();
        };
    }, [onComplete]);

    const renderBar = (width: number) => {
        const filled = Math.round(width / 10);
        const empty = 10 - filled;
        return (
            <span style={{ color: 'var(--color-cyan)' }}>
                [{'█'.repeat(filled)}
                <span style={{ opacity: 0.25 }}>{'░'.repeat(empty)}</span>]{' '}
                <span style={{ color: 'var(--color-text-muted)' }}>{width}%</span>
            </span>
        );
    };

    return (
        <div
            ref={containerRef}
            aria-live="polite"
            aria-label="Portfolio loading sequence"
            style={{
                position: 'fixed',
                inset: 0,
                background: 'var(--color-bg)',
                zIndex: 99999,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2rem',
            }}
        >
            <div
                style={{
                    width: '100%',
                    maxWidth: '600px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'clamp(0.75rem, 2.5vw, 1rem)',
                    lineHeight: 2,
                }}
            >
                {/* Terminal window chrome */}
                <div
                    style={{
                        background: 'var(--color-surface)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '8px',
                        overflow: 'hidden',
                    }}
                >
                    {/* Title bar */}
                    <div
                        style={{
                            padding: '10px 16px',
                            borderBottom: '1px solid var(--color-border)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                        }}
                    >
                        {['#ff5f57', '#ffbd2e', '#28c840'].map((c, i) => (
                            <div
                                key={i}
                                style={{ width: 12, height: 12, borderRadius: '50%', background: c, opacity: 0.9 }}
                            />
                        ))}
                        <span style={{ marginLeft: 8, opacity: 0.4, fontSize: '0.7rem' }}>
                            devsameer ~ bash
                        </span>
                    </div>

                    {/* Terminal output */}
                    <div style={{ padding: '1.5rem' }}>
                        {BOOT_LINES.map((line, i) => {
                            if (!visibleLines.includes(i)) return null;
                            return (
                                <div
                                    key={i}
                                    ref={(el) => { linesRef.current[i] = el; }}
                                    style={{
                                        color: i === 2 ? '#fbbf24' : 'var(--color-text)',
                                        marginBottom: '0.25rem',
                                    }}
                                >
                                    {line.text}
                                    {line.hasBar && renderBar(barWidth)}
                                </div>
                            );
                        })}

                        {/* Blinking cursor */}
                        {showCursor && (
                            <span
                                className="cursor-blink"
                                style={{ color: 'var(--color-cyan)' }}
                                aria-hidden="true"
                            >
                                █
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
