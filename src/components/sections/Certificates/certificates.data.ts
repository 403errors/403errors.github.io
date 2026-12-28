import {
    Settings,
    Cpu,
    BarChart,
    Globe
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface Certificate {
    id: string;
    title: string;
    issuer: string;
    date: string;
    credentialId?: string;
    verifyUrl: string;
    category: 'engineering' | 'ai-ml' | 'data' | 'fullstack';
    icon: LucideIcon;
}

export const certificates: Certificate[] = [
    {
        id: 'hackerrank-swe',
        title: 'Software Engineering Intern',
        issuer: 'HackerRank',
        date: 'Dec 2024',
        credentialId: 'F474BD3F8BD5',
        verifyUrl: 'https://www.hackerrank.com/certificates/f474bd3f8bd5',
        category: 'engineering',
        icon: Settings,
    },
    {
        id: 'udemy-ml',
        title: 'Python for Data Science & Machine Learning',
        issuer: 'Udemy',
        date: 'Aug 2024',
        credentialId: 'UC-85735f2d',
        verifyUrl: 'https://www.udemy.com/certificate/UC-85735f2d-e8ac-41a3-9ce3-c7e26a90f96d/',
        category: 'ai-ml',
        icon: Cpu,
    },
    {
        id: 'google-data',
        title: 'Data Preparation',
        issuer: 'Google (via Coursera)',
        date: 'Jan 2024',
        verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/TG4DJLKM2KB6',
        category: 'data',
        icon: BarChart,
    },
    {
        id: 'udemy-fullstack',
        title: 'Full Stack Development',
        issuer: 'Udemy',
        date: 'Jun 2023',
        credentialId: 'UC-f1c3dc43',
        verifyUrl: 'https://www.udemy.com/certificate/UC-f1c3dc43-9637-45aa-b6de-19a693abdb62/',
        category: 'fullstack',
        icon: Globe,
    },
];
