export interface Experience {
    id: string;
    role: string;
    company: string;
    dateRange: string;
    bullets: string[];
}

export const experiences: Experience[] = [
    {
        id: 'wipro',
        role: 'AI Researcher',
        company: 'Wipro',
        dateRange: 'March 2026 – Present',
        bullets: [
            'Collaborated with senior architects to design and deploy an enterprise-grade multi-agent AI system, implementing autonomous reasoning loops, auditability layers, and production workflows using Python and LangGraph on Azure.',
            'Researched and engineered advanced RAG and GraphRAG pipelines, integrating structured knowledge graphs with vector retrieval to ground complex contextual reasoning across enterprise datasets.',
            'Built comprehensive benchmarking and evaluation frameworks to rigorously assess frontier LLMs and open-source models across task accuracy, latency, and safety constraints.',
            'Investigated emerging frontier AI techniques and translated academic literature on agentic loops and reasoning into scalable, optimized production pipelines.',
        ],
    },
    {
        id: 'klarity',
        role: 'Prompt Engineer (GenAI Automation)',
        company: 'Klarity.ai (YC Company)',
        dateRange: 'March 2025 – October 2025',
        bullets: [
            'Engineered XML and structured prompt architectures for automated document extraction pipelines, serving tier-1 enterprise clients including Google and OpenAI.',
            'Built an automated document QA Chrome Extension that reduced manual review cycles by 83% across operational teams.',
            'Developed the DocPrompt FixTool — an internal AI workbench for prompt iteration, error analysis, and evaluation using Gemini.',
            'Authored post-extraction validation formulas and deterministic rulesets that converted raw generative outputs into auditable, high-accuracy structured data.',
        ],
    },
];
