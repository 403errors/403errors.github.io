/** Skill tiers displayed in the About / Context section. */
export interface SkillTier {
    id: string;
    tier: string;
    title: string;
    subtitle: string;
    skills: string[];
}

export const SKILL_TIERS: SkillTier[] = [
    {
        id: 'tier-1',
        tier: 'Tier 01',
        title: 'Core Production Stack',
        subtitle: 'Primary languages & frameworks for shipping scalable, end-to-end applications',
        skills: ['Python', 'TypeScript', 'Next.js / React', 'Node.js', 'PostgreSQL / SQL', 'GCP'],
    },
    {
        id: 'tier-2',
        tier: 'Tier 02',
        title: 'AI & Agentic Specialization',
        subtitle: 'Autonomous reasoning, agentic orchestration & applied ML pipelines',
        skills: ['ReAct & Multi-Agent Frameworks', 'LLM Tool Orchestration', 'Deep Learning & NLP', 'Vector DBs & RAG', 'Prompt Engineering'],
    },
    {
        id: 'tier-3',
        tier: 'Tier 03',
        title: 'Systems & Infrastructure',
        subtitle: 'Distributed architectures, cloud services & operational tooling',
        skills: ['System Design', 'Docker', 'Redis', 'Firebase', 'Git & CI/CD Pipelines', 'REST & WebSocket APIs'],
    },
];
