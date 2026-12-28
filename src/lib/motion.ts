import type { Variants } from 'framer-motion';

/**
 * Shared Framer Motion variants used across section entry animations.
 * Import these instead of re-defining identical objects per component.
 */

/** Fade + stagger container: children animate in sequence. */
export const containerVars: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2,
        },
    },
};

/**
 * Fade + slide-up item: used as a child of a containerVars parent.
 * Uses a spring-like custom ease for a premium feel.
 */
export const itemVars: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
};

/**
 * Tighter item variant for denser layouts (e.g. skill bars, compact lists).
 * Slightly faster and shorter travel distance than itemVars.
 */
export const itemVarsCompact: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: 'easeOut' as const },
    },
};
