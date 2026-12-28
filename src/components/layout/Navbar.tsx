'use client';

import { Menu, X } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { useLenis } from '@/components/ui/LenisProvider';

const NAV_LINKS = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
];

// Only hash links can be observed — exclude external/mailto hrefs
const SECTION_IDS = NAV_LINKS.filter((l) => l.href.startsWith('#')).map((l) => l.href.slice(1));

export function Navbar() {
    const { lenis } = useLenis();
    const [activeSection, setActiveSection] = useState('');
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const navRef = useRef<HTMLElement>(null);

    // Smooth scroll handler
    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        if (href.startsWith('#') && lenis) {
            e.preventDefault();
            lenis.scrollTo(href, {
                duration: 1.5,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            });
            setMenuOpen(false);
        }
    };

    // Shadow / blur on scroll
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Active section via IntersectionObserver
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActiveSection(entry.target.id);
                });
            },
            { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
        );

        SECTION_IDS.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    // Close menu on outside click
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            if (navRef.current && !navRef.current.contains(e.target as Node)) {
                setMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', onClick);
        return () => document.removeEventListener('mousedown', onClick);
    }, []);

    return (
        <header
            ref={navRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 'var(--z-nav)' as React.CSSProperties['zIndex'],
                padding: '0 var(--section-padding-x)',
                height: '64px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transition: 'background 300ms ease, box-shadow 300ms ease',
                background: scrolled
                    ? 'rgba(10, 10, 15, 0.85)'
                    : 'transparent',
                backdropFilter: scrolled ? 'blur(12px)' : 'none',
                WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
                borderBottom: scrolled ? '1px solid var(--color-border)' : 'none',
            }}
        >
            {/* Logo */}
            <Link
                href="/"
                aria-label="devsameer — home"
                onClick={(e) => {
                    if (lenis) {
                        e.preventDefault();
                        lenis.scrollTo(0);
                    }
                }}
                style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    color: 'var(--color-cyan)',
                    textDecoration: 'none',
                    letterSpacing: '-0.02em',
                }}
            >
                {'<devsameer />'}
            </Link>

            {/* Desktop nav */}
            <nav aria-label="Main navigation">
                <ul
                    style={{
                        display: 'flex',
                        gap: '2rem',
                        listStyle: 'none',
                        margin: 0,
                        padding: 0,
                    }}
                    className="nav-desktop"
                >
                    {NAV_LINKS.map(({ label, href }) => {
                        const sectionId = href.slice(1);
                        const isActive = activeSection === sectionId;
                        return (
                            <li key={label}>
                                <a
                                    href={href}
                                    onClick={(e) => handleNavClick(e, href)}
                                    aria-current={isActive ? 'page' : undefined}
                                    style={{
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '0.8rem',
                                        fontWeight: 500,
                                        textDecoration: 'none',
                                        letterSpacing: '0.05em',
                                        textTransform: 'uppercase',
                                        color: isActive ? 'var(--color-cyan)' : 'var(--color-text-muted)',
                                        transition: 'color var(--transition-fast)',
                                        position: 'relative',
                                    }}
                                >
                                    {label}
                                    {isActive && (
                                        <span
                                            style={{
                                                position: 'absolute',
                                                bottom: '-4px',
                                                left: 0,
                                                right: 0,
                                                height: '1px',
                                                background: 'var(--color-cyan)',
                                                boxShadow: '0 0 6px var(--color-cyan)',
                                            }}
                                        />
                                    )}
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Mobile hamburger */}
            <button
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((o) => !o)}
                className="nav-hamburger"
                style={{
                    background: 'none',
                    border: '1px solid var(--color-border)',
                    borderRadius: '4px',
                    padding: '6px 10px',
                    color: 'var(--color-text)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    display: 'none',
                }}
            >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Mobile drawer */}
            {menuOpen && (
                <div
                    style={{
                        position: 'absolute',
                        top: '64px',
                        left: 0,
                        right: 0,
                        background: 'rgba(10, 10, 15, 0.97)',
                        backdropFilter: 'blur(20px)',
                        borderBottom: '1px solid var(--color-border)',
                        padding: '1.5rem var(--section-padding-x)',
                    }}
                >
                    <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {NAV_LINKS.map(({ label, href }) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    onClick={(e) => handleNavClick(e, href)}
                                    aria-current={activeSection === href.slice(1) ? 'page' : undefined}
                                    style={{
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '1rem',
                                        textDecoration: 'none',
                                        color: activeSection === href.slice(1) ? 'var(--color-cyan)' : 'var(--color-text)',
                                    }}
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </header>
    );
}
