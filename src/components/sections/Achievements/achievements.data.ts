import {
    Star,
    Puzzle,
    Database,
    Trophy,
    BarChart3
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface Achievement {
    id: string;
    title: string;
    subtitle: string;
    metric?: string;   // The big number/stat to show prominently
    category: 'competition' | 'platform';
    icon: LucideIcon;      // Lucide icon component
}

export const achievements: Achievement[] = [
    {
        id: 'hackerrank-python',
        title: 'HackerRank Python',
        subtitle: 'Top-tier certification for Python problem solving.',
        metric: '5★',
        category: 'platform',
        icon: Star,
    },
    {
        id: 'hackerrank-ps',
        title: 'HackerRank Problem Solving',
        subtitle: 'Algorithmic thinking. The fun kind of suffering.',
        metric: '5★',
        category: 'platform',
        icon: Puzzle,
    },
    {
        id: 'hackerrank-sql',
        title: 'HackerRank SQL',
        subtitle: 'JOINs, subqueries, and the occasional existential crisis.',
        metric: '4★',
        category: 'platform',
        icon: Database,
    },
    {
        id: 'oceana',
        title: 'ML for Marine Autonomy',
        subtitle: 'OCEANA Competition · IIT Madras — CNN Autoencoder for underwater image transmission, 85%+ accuracy.',
        metric: '3rd Place',
        category: 'competition',
        icon: Trophy,
    },
    {
        id: 'pravartak',
        title: 'Pravartak Datathon',
        subtitle: 'Research Park, IIT Madras — Achieved 92% MSE reduction in a live data challenge.',
        metric: '4th Place',
        category: 'competition',
        icon: BarChart3,
    },
];
