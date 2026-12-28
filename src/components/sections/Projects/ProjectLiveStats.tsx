'use client';

import React, { useState, useEffect } from 'react';
import { Star, GitFork, Zap } from 'lucide-react';
import type { Project } from './projects.data';

interface StatsState {
    stars?: number;
    forks?: number;
    queries?: string;
}

export function ProjectLiveStats({ project }: { project: Project }) {
    const [stats, setStats] = useState<StatsState>({
        stars: project.initialStats?.stars,
        forks: project.initialStats?.forks,
        queries: project.initialStats?.queries,
    });

    useEffect(() => {
        if (!project.githubRepo) return;

        let isMounted = true;
        fetch(`https://api.github.com/repos/${project.githubRepo}`)
            .then((res) => (res.ok ? res.json() : null))
            .then((data) => {
                if (isMounted && data) {
                    setStats((prev) => ({
                        ...prev,
                        stars: typeof data.stargazers_count === 'number' ? data.stargazers_count : prev.stars,
                        forks: typeof data.forks_count === 'number' ? data.forks_count : prev.forks,
                    }));
                }
            })
            .catch(() => {
                // Keep default/initial stats gracefully
            });

        return () => {
            isMounted = false;
        };
    }, [project.githubRepo]);

    if (!stats.stars && !stats.forks && !stats.queries) return null;

    return (
        <div
            style={{
                display: 'flex',
                gap: '0.5rem',
                alignItems: 'center',
                flexWrap: 'wrap',
                marginBottom: '1rem',
            }}
        >
            {/* GitHub Stars */}
            {typeof stats.stars === 'number' && (
                <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '0.2rem 0.55rem',
                        borderRadius: '6px',
                        background: 'rgba(251, 191, 36, 0.08)',
                        border: '1px solid rgba(251, 191, 36, 0.25)',
                        color: '#fbbf24',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        textDecoration: 'none',
                        transition: 'border-color 0.2s ease, background 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = '#fbbf24';
                        e.currentTarget.style.background = 'rgba(251, 191, 36, 0.15)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(251, 191, 36, 0.25)';
                        e.currentTarget.style.background = 'rgba(251, 191, 36, 0.08)';
                    }}
                >
                    <Star size={11} fill="#fbbf24" strokeWidth={0} />
                    <span>{stats.stars.toLocaleString()}</span>
                </a>
            )}

            {/* GitHub Forks */}
            {typeof stats.forks === 'number' && (
                <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '0.2rem 0.55rem',
                        borderRadius: '6px',
                        background: 'rgba(167, 139, 250, 0.08)',
                        border: '1px solid rgba(167, 139, 250, 0.25)',
                        color: '#a78bfa',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        textDecoration: 'none',
                        transition: 'border-color 0.2s ease, background 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = '#a78bfa';
                        e.currentTarget.style.background = 'rgba(167, 139, 250, 0.15)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(167, 139, 250, 0.25)';
                        e.currentTarget.style.background = 'rgba(167, 139, 250, 0.08)';
                    }}
                >
                    <GitFork size={11} strokeWidth={2.2} />
                    <span>{stats.forks.toLocaleString()}</span>
                </a>
            )}

            {/* In-App Total Queries Processed */}
            {stats.queries && (
                <div
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        padding: '0.2rem 0.55rem',
                        borderRadius: '6px',
                        background: 'rgba(0, 245, 255, 0.08)',
                        border: '1px solid rgba(0, 245, 255, 0.25)',
                        color: 'var(--color-cyan)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                    }}
                >
                    <Zap size={11} fill="var(--color-cyan)" strokeWidth={0} />
                    <span>{stats.queries} queries</span>
                </div>
            )}
        </div>
    );
}
