import {
    Brain,
    Cpu,
    Zap,
    Wrench,
    Database,
    Cloud,
    Hammer
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type BentoSize = 'tall' | 'wide' | 'small' | 'featured';

export interface SkillCategory {
    id: string;
    name: string;
    icon: LucideIcon;            // Lucide icon component
    accentColor: string;      // CSS hex color for glow + pill accent
    colSpan: number;          // CSS grid column span (1 or 2)
    rowSpan: number;          // CSS grid row span (1 or 2)
    blurb: string;            // Short witty description of this skill area
    skills: string[];         // The actual tech list shown as pills
}

export const skillCategories: SkillCategory[] = [
    {
        id: 'prompt-eng',
        name: 'Prompt Engineering',
        icon: Brain,
        accentColor: '#ff7f50',
        colSpan: 2,
        rowSpan: 1,
        blurb: "I don't just talk to models. I negotiate with them.",
        skills: ['XML Prompting', 'Chain-of-Thought', 'ReAct', 'Few-Shot', 'Post-extraction Formulas', 'Agentic Loops', 'Tool Calling'],
    },
    {
        id: 'ai',
        name: 'AI & Agents',
        icon: Cpu,
        accentColor: '#00f5ff',
        colSpan: 2,
        rowSpan: 2,
        blurb: "I don't use AI tools. I conduct them.",
        skills: ['Gemini Flash', 'ReAct Agents', 'Genkit', 'Deepgram Nova-3', 'Vertex AI', 'RAG Systems', 'LangChain', 'Groq', 'Whisper', 'BART', 'Qwen-7B'],
    },
    {
        id: 'frontend',
        name: 'Frontend',
        icon: Zap,
        accentColor: '#8b5cf6',
        colSpan: 1,
        rowSpan: 1,
        blurb: 'State management nightmares, sold separately.',
        skills: ['React 18', 'Next.js 14', 'TypeScript', 'Framer Motion', 'Tailwind CSS v4', 'jQuery'],
    },
    {
        id: 'backend',
        name: 'Backend',
        icon: Wrench,
        accentColor: '#ff3366',
        colSpan: 1,
        rowSpan: 1,
        blurb: 'Ships things, breaks things, fixes them before the demo.',
        skills: ['Python', 'Node.js', 'Express', 'Flask', 'FastAPI', 'REST APIs'],
    },
    {
        id: 'databases',
        name: 'Databases',
        icon: Database,
        accentColor: '#f59e0b',
        colSpan: 1,
        rowSpan: 1,
        blurb: 'Because data has to live somewhere. Preferably not in a CSV.',
        skills: ['PostgreSQL', 'MongoDB', 'Redis', 'Firestore', 'Vector DBs'],
    },
    {
        id: 'cloud',
        name: 'Cloud & Infra',
        icon: Cloud,
        accentColor: '#00fa9a',
        colSpan: 1,
        rowSpan: 1,
        blurb: "Google's cloud. Sameer's playground.",
        skills: ['GCP', 'Firebase', 'Vercel', 'Docker', 'AWS', 'Render'],
    },
    {
        id: 'tools',
        name: 'Tools',
        icon: Hammer,
        accentColor: '#ffb347',
        colSpan: 2,
        rowSpan: 1,
        blurb: 'The difference between a craftsman and a hacker.',
        skills: ['Git / GitHub', 'Postman', 'Bash', 'NPM', 'Chrome DevTools', 'Google AI Studio', 'Firebase Studio', 'Gemini CLI'],
    },
];
