export interface Project {
    name: string;
    oneLiner: string;
    description: string;
    stack: string[];
    liveUrl: string;
    githubUrl: string;
    kaggleUrl?: string;
    paperUrl?: string;
    badge?: string; // e.g. "3rd Place", "99.22% Accuracy", "Published"
    githubRepo?: string; // e.g. "403errors/repomind"
    statsEndpoint?: string; // e.g. "/api/stats/repomind"
    initialStats?: {
        stars?: number;
        forks?: number;
        queries?: string;
    };
}

export const projects: Project[] = [
    {
        name: 'RepoMind',
        oneLiner: 'Chat with any GitHub repo. Yes, even the haunted ones no one maintains.',
        description: 'Agentic CAG, not RAG. Full files into long-context window — zero vector fragmentation. Hierarchical pruning across 1,000+ file repos. Gzip KV cache. Security audits, Mermaid architecture maps, developer fingerprinting. Stop reading code. Start talking to it.',
        stack: ['Next.js', 'Gemini Flash', 'Vertex AI', 'TypeScript', 'KV Cache'],
        liveUrl: 'https://repomind.in',
        githubUrl: 'https://github.com/403errors/repomind',
        githubRepo: '403errors/repomind',
        initialStats: {
            stars: 279,
            forks: 41,
            queries: '8,600+',
        },
    },
    {
        name: 'EchoTasks',
        oneLiner: 'Your to-do list, but it listens. Unlike some people.',
        description: 'Voice-first AI task management. Deepgram Nova-3: 95%+ transcription accuracy, <5% WER. Groq qwen3-32b: 98%+ intent recognition. 500ms end-to-end latency. Client-side priority detection. Speaks human.',
        stack: ['Next.js', 'Deepgram Nova-3', 'Groq', 'Framer Motion', 'TypeScript'],
        liveUrl: 'https://echotasks-ai.vercel.app',
        githubUrl: 'https://github.com/403errors/echotasks',
    },
    {
        name: 'RoadSafetyAI',
        oneLiner: 'Saving lives with AI. Usual Tuesday stuff.',
        description: 'Two-stage RAG pipeline: Gemini 2.5 Flash generates 3–5 semantic search queries, then fires them against a Vertex AI Search knowledge base via parallel API calls. Every recommendation is cited to its source document. Evidence-based or bust.',
        stack: ['Next.js', 'Genkit', 'Gemini 2.5 Flash', 'Vertex AI Search', 'Firebase'],
        liveUrl: 'https://studio--studio-7508206524-6fb40.us-central1.hosted.app/',
        githubUrl: 'https://github.com/403errors/roadsafetyai',
    },
    {
        name: 'AI DocParser',
        oneLiner: '99.22% accuracy. The rest is rounding error.',
        description: 'SpaCy NER + fitz PDF extraction. RL-optimized data extraction on dynamic, unstructured documents. RegEx for date and special-field parsing. 99.22% accuracy on key-value extraction from legal PDFs. Terrifyingly precise.',
        stack: ['Python', 'SpaCy', 'Reinforcement Learning', 'fitz', 'Kaggle'],
        liveUrl: '',
        githubUrl: 'https://github.com/403errors/AI-DocParser',
        kaggleUrl: 'https://www.kaggle.com/code/sitama/ai-docparser',
        badge: '99.22% Accuracy',
    },
    {
        name: 'TubeQuery',
        oneLiner: 'Ask YouTube a question. Get an answer that isn\'t a 20-minute video.',
        description: 'yt-dlp audio extraction → OpenAI Whisper transcription → LangChain TextLoader → BART summarization → LLM-powered QA over full transcript. Peer-reviewed and published on ReadyTensor. Accuracy degrades with bad audio. Doesn\'t everyone?',
        stack: ['Python', 'Whisper', 'LangChain', 'BART', 'Kaggle'],
        liveUrl: '',
        githubUrl: 'https://github.com/403errors/TubeQuery',
        kaggleUrl: 'https://www.kaggle.com/code/sitama/tubequery',
        paperUrl: 'https://app.readytensor.ai/publications/sw0uANUAdEXE',
    },
    {
        name: 'CancerCareAI',
        oneLiner: 'Where NLP meets oncology. No pressure.',
        description: 'Multi-stage EHR extraction pipeline: BM25 + Sentence Transformers + CrossEncoder reranking for information retrieval. Qwen2.5-7B-Instruct (4-bit quantized) for structured JSON extraction of diagnoses and medications. Because even cancer notes deserve to be parsed properly.',
        stack: ['Python', 'Qwen2.5-7B', 'BM25', 'Sentence Transformers', 'CrossEncoder'],
        liveUrl: '',
        githubUrl: 'https://github.com/403errors/CancerCareAI',
    },
];
