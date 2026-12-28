'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';

interface TopologyNode {
    id: string;
    label: string;
    sublabel: string;
    baseX: number;
    baseY: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
    color: string;
    isCore?: boolean;
}

interface Edge {
    from: number;
    to: number;
}

interface Packet {
    from: number;
    to: number;
    progress: number;
    speed: number;
    color: string;
}

const INITIAL_NODES: TopologyNode[] = [
    { id: 'core', label: 'Reasoning Core', sublabel: 'LLM Orchestration', baseX: 210, baseY: 145, x: 210, y: 145, vx: 0, vy: 0, radius: 20, color: '#00f5ff', isCore: true },
    { id: 'memory', label: 'Vector Memory', sublabel: 'RAG & Embeddings', baseX: 85, baseY: 75, x: 85, y: 75, vx: 0, vy: 0, radius: 14, color: '#8b5cf6' },
    { id: 'tools', label: 'Tool Execution', sublabel: 'MCP & APIs', baseX: 335, baseY: 75, x: 335, y: 75, vx: 0, vy: 0, radius: 14, color: '#00f5ff' },
    { id: 'eval', label: 'Guardrails & Eval', sublabel: 'Validation Loop', baseX: 75, baseY: 220, x: 75, y: 220, vx: 0, vy: 0, radius: 14, color: '#00f5ff' },
    { id: 'pipeline', label: 'Data Pipeline', sublabel: 'Ingestion & ETL', baseX: 345, baseY: 220, x: 345, y: 220, vx: 0, vy: 0, radius: 14, color: '#8b5cf6' },
    { id: 'gateway', label: 'API Gateway', sublabel: 'Low-Latency I/O', baseX: 210, baseY: 265, x: 210, y: 265, vx: 0, vy: 0, radius: 14, color: '#00f5ff' },
];

const EDGES: Edge[] = [
    { from: 0, to: 1 },
    { from: 0, to: 2 },
    { from: 0, to: 3 },
    { from: 0, to: 4 },
    { from: 0, to: 5 },
    { from: 1, to: 3 },
    { from: 2, to: 4 },
    { from: 3, to: 5 },
    { from: 4, to: 5 },
];

const INITIAL_PACKETS: Packet[] = [
    { from: 0, to: 1, progress: 0.1, speed: 0.007, color: '#00f5ff' },
    { from: 1, to: 0, progress: 0.6, speed: 0.006, color: '#8b5cf6' },
    { from: 0, to: 2, progress: 0.3, speed: 0.008, color: '#00f5ff' },
    { from: 2, to: 4, progress: 0.5, speed: 0.007, color: '#8b5cf6' },
    { from: 0, to: 3, progress: 0.7, speed: 0.007, color: '#00f5ff' },
    { from: 4, to: 5, progress: 0.2, speed: 0.008, color: '#00f5ff' },
    { from: 5, to: 0, progress: 0.85, speed: 0.006, color: '#8b5cf6' },
    { from: 3, to: 5, progress: 0.4, speed: 0.007, color: '#00f5ff' },
];

const VIRTUAL_WIDTH = 420;
const VIRTUAL_HEIGHT = 320;

export function SystemTopology() {
    const svgRef = useRef<SVGSVGElement>(null);
    const [renderTick, setRenderTick] = useState(0);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

    // Persistent Physics State
    const nodesRef = useRef<TopologyNode[]>(INITIAL_NODES.map((n) => ({ ...n })));
    const packetsRef = useRef<Packet[]>(INITIAL_PACKETS.map((p) => ({ ...p })));
    const draggedIndexRef = useRef<number | null>(null);
    const dragOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
    const pointerRef = useRef<{ x: number; y: number; active: boolean }>({ x: -1000, y: -1000, active: false });

    // Helper to get virtual coordinates inside SVG
    const getSvgPointer = useCallback((e: React.PointerEvent<any> | PointerEvent) => {
        const svg = svgRef.current;
        if (!svg) return { x: -1000, y: -1000 };
        const rect = svg.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return { x: -1000, y: -1000 };
        return {
            x: (e.clientX - rect.left) * (VIRTUAL_WIDTH / rect.width),
            y: (e.clientY - rect.top) * (VIRTUAL_HEIGHT / rect.height),
        };
    }, []);

    // Pointer Event Handlers
    const handlePointerDown = (index: number, e: React.PointerEvent) => {
        e.stopPropagation();
        const p = getSvgPointer(e);
        const node = nodesRef.current[index];
        draggedIndexRef.current = index;
        dragOffsetRef.current = { x: node.x - p.x, y: node.y - p.y };
        setDraggedIndex(index);

        if (svgRef.current) {
            try {
                svgRef.current.setPointerCapture(e.pointerId);
            } catch {
                // ignore
            }
        }
    };

    const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
        const p = getSvgPointer(e);
        pointerRef.current = { x: p.x, y: p.y, active: true };

        const dragged = draggedIndexRef.current;
        if (dragged !== null) {
            const node = nodesRef.current[dragged];
            const nextX = p.x + dragOffsetRef.current.x;
            const nextY = p.y + dragOffsetRef.current.y;
            node.vx = nextX - node.x;
            node.vy = nextY - node.y;
            node.x = nextX;
            node.y = nextY;
        } else {
            // Check hovered node
            let found: number | null = null;
            for (let i = 0; i < nodesRef.current.length; i++) {
                const node = nodesRef.current[i];
                const dx = p.x - node.x;
                const dy = p.y - node.y;
                if (Math.sqrt(dx * dx + dy * dy) < node.radius + 14) {
                    found = i;
                    break;
                }
            }
            if (found !== hoveredIndex) {
                setHoveredIndex(found);
            }
        }
    };

    const handleSvgPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
        if (draggedIndexRef.current !== null) {
            draggedIndexRef.current = null;
            setDraggedIndex(null);
            if (svgRef.current) {
                try {
                    svgRef.current.releasePointerCapture(e.pointerId);
                } catch {
                    // ignore
                }
            }
        }
    };

    const handleSvgPointerLeave = () => {
        pointerRef.current.active = false;
        if (draggedIndexRef.current === null) {
            setHoveredIndex(null);
        }
    };

    // Continuous Physics Loop
    useEffect(() => {
        let animationFrameId: number;
        let time = 0;

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const physicsTick = () => {
            time += 0.02;
            const nodes = nodesRef.current;
            const packets = packetsRef.current;
            const dragged = draggedIndexRef.current;

            // 1. Spring Physics Integration
            if (!prefersReduced) {
                const kAnchor = 0.12;  // Restoring anchor stiffness
                const kEdge = 0.04;    // Elastic neighbor coupling
                const damping = 0.80;  // Velocity damping

                nodes.forEach((node, i) => {
                    if (dragged === i) return;

                    // Subtle breathing around equilibrium
                    const breathX = Math.sin(time + i * 1.5) * 2;
                    const breathY = Math.cos(time + i * 1.2) * 2;
                    const targetX = node.baseX + breathX;
                    const targetY = node.baseY + breathY;

                    // Anchor spring force towards equilibrium
                    let fx = (targetX - node.x) * kAnchor;
                    let fy = (targetY - node.y) * kAnchor;

                    // Stable Laplacian spring coupling between connected nodes
                    EDGES.forEach((edge) => {
                        let otherIdx = -1;
                        if (edge.from === i) otherIdx = edge.to;
                        else if (edge.to === i) otherIdx = edge.from;

                        if (otherIdx !== -1) {
                            const other = nodes[otherIdx];
                            const displacementDiffX = (other.x - other.baseX) - (node.x - node.baseX);
                            const displacementDiffY = (other.y - other.baseY) - (node.y - node.baseY);
                            fx += displacementDiffX * kEdge;
                            fy += displacementDiffY * kEdge;
                        }
                    });

                    // Cursor magnetic pull when hovering nearby
                    if (pointerRef.current.active && dragged === null) {
                        const dx = pointerRef.current.x - node.x;
                        const dy = pointerRef.current.y - node.y;
                        const dist = Math.sqrt(dx * dx + dy * dy);
                        if (dist < 60 && dist > 1) {
                            const pull = (60 - dist) / 60;
                            fx += (dx / dist) * pull * 0.6;
                            fy += (dy / dist) * pull * 0.6;
                        }
                    }

                    // Apply damped integration with safety clamps
                    node.vx = Math.max(-15, Math.min(15, (node.vx + fx) * damping));
                    node.vy = Math.max(-15, Math.min(15, (node.vy + fy) * damping));
                    node.x = Math.max(30, Math.min(VIRTUAL_WIDTH - 30, node.x + node.vx));
                    node.y = Math.max(30, Math.min(VIRTUAL_HEIGHT - 30, node.y + node.vy));
                });

                // 2. Advance Packets
                packets.forEach((p) => {
                    p.progress += p.speed;
                    if (p.progress >= 1) p.progress = 0;
                });
            }

            // Trigger reactive SVG re-render
            setRenderTick((t) => (t + 1) % 100000);
            animationFrameId = requestAnimationFrame(physicsTick);
        };

        animationFrameId = requestAnimationFrame(physicsTick);

        return () => {
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    const nodes = nodesRef.current;
    const packets = packetsRef.current;
    const activeNode = hoveredIndex !== null ? nodes[hoveredIndex] : draggedIndex !== null ? nodes[draggedIndex] : null;

    return (
        <div
            style={{
                width: '100%',
                maxWidth: '440px',
                margin: '0 auto',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                position: 'relative',
                userSelect: 'none',
                WebkitUserSelect: 'none',
            }}
        >
            {/* Ambient backdrop glow */}
            <div
                style={{
                    position: 'absolute',
                    top: '15%',
                    left: '15%',
                    right: '15%',
                    bottom: '15%',
                    background: 'radial-gradient(circle, rgba(0,245,255,0.15) 0%, rgba(139,92,246,0.08) 60%, transparent 85%)',
                    filter: 'blur(45px)',
                    pointerEvents: 'none',
                    zIndex: 0,
                }}
            />

            {/* Interactive Vector SVG Topology */}
            <svg
                ref={svgRef}
                viewBox={`0 0 ${VIRTUAL_WIDTH} ${VIRTUAL_HEIGHT}`}
                onPointerMove={handleSvgPointerMove}
                onPointerUp={handleSvgPointerUp}
                onPointerLeave={handleSvgPointerLeave}
                style={{
                    width: '100%',
                    height: 'auto',
                    overflow: 'visible',
                    position: 'relative',
                    zIndex: 1,
                    cursor: draggedIndex !== null ? 'grabbing' : hoveredIndex !== null ? 'grab' : 'crosshair',
                    touchAction: 'none',
                    filter: 'drop-shadow(0 0 16px rgba(0, 245, 255, 0.15))',
                }}
                role="img"
                aria-label="Interactive Multi-Agent System Architecture Topology"
            >
                <defs>
                    {/* Node Glow Filters */}
                    <filter id="glow-cyan" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="6" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                    <filter id="glow-violet" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="6" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                    <filter id="packet-glow" x="-100%" y="-100%" width="300%" height="300%">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* 1. Connection Edges */}
                {EDGES.map((edge, i) => {
                    const n1 = nodes[edge.from];
                    const n2 = nodes[edge.to];
                    const isConnected =
                        (hoveredIndex !== null && (hoveredIndex === edge.from || hoveredIndex === edge.to)) ||
                        (draggedIndex !== null && (draggedIndex === edge.from || draggedIndex === edge.to));

                    return (
                        <line
                            key={`edge-${i}`}
                            x1={n1.x}
                            y1={n1.y}
                            x2={n2.x}
                            y2={n2.y}
                            stroke={isConnected ? 'rgba(0, 245, 255, 0.7)' : 'rgba(0, 245, 255, 0.15)'}
                            strokeWidth={isConnected ? 2.2 : 1.2}
                            strokeLinecap="round"
                        />
                    );
                })}

                {/* 2. Flowing Data Packets */}
                {packets.map((p, i) => {
                    const n1 = nodes[p.from];
                    const n2 = nodes[p.to];
                    const px = n1.x + (n2.x - n1.x) * p.progress;
                    const py = n1.y + (n2.y - n1.y) * p.progress;

                    return (
                        <g key={`packet-${i}`}>
                            {/* Outer Glow */}
                            <circle
                                cx={px}
                                cy={py}
                                r={3.5}
                                fill={p.color}
                                filter="url(#packet-glow)"
                                opacity={0.9}
                            />
                            {/* White Photon Core */}
                            <circle
                                cx={px}
                                cy={py}
                                r={1.5}
                                fill="#ffffff"
                            />
                        </g>
                    );
                })}

                {/* 3. System Nodes */}
                {nodes.map((node, i) => {
                    const isHovered = hoveredIndex === i;
                    const isDragged = draggedIndex === i;
                    const radius = isDragged ? node.radius + 4 : isHovered ? node.radius + 2 : node.radius;

                    return (
                        <g
                            key={node.id}
                            onPointerDown={(e) => handlePointerDown(i, e)}
                            style={{ cursor: isDragged ? 'grabbing' : 'grab' }}
                        >
                            {/* Core Energy Ring */}
                            {node.isCore && (
                                <circle
                                    cx={node.x}
                                    cy={node.y}
                                    r={radius + 8}
                                    fill="none"
                                    stroke="rgba(0, 245, 255, 0.3)"
                                    strokeWidth={1.5}
                                    strokeDasharray="4 3"
                                />
                            )}

                            {/* Outer Glow Ring */}
                            <circle
                                cx={node.x}
                                cy={node.y}
                                r={radius + (isDragged ? 4 : 2)}
                                fill="none"
                                stroke={isDragged || isHovered ? node.color : 'rgba(255, 255, 255, 0.2)'}
                                strokeWidth={isDragged ? 2.5 : isHovered ? 2 : 1.2}
                            />

                            {/* Node Body */}
                            <circle
                                cx={node.x}
                                cy={node.y}
                                r={radius}
                                fill={isDragged ? '#0f2337' : isHovered ? '#0a192d' : '#0a0a16'}
                                stroke={node.color}
                                strokeWidth={1}
                                filter={node.color === '#00f5ff' ? 'url(#glow-cyan)' : 'url(#glow-violet)'}
                            />

                            {/* Center Dot */}
                            <circle
                                cx={node.x}
                                cy={node.y}
                                r={node.isCore ? 5 : 3}
                                fill={node.color}
                            />

                            {/* Node Monospace Label */}
                            <text
                                x={node.x}
                                y={node.y + radius + 14}
                                textAnchor="middle"
                                fill={isDragged || isHovered ? '#00f5ff' : '#94a3b8'}
                                style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: node.isCore ? '10px' : '8.5px',
                                    fontWeight: node.isCore ? 600 : 500,
                                    pointerEvents: 'none',
                                    letterSpacing: '0.02em',
                                }}
                            >
                                {node.label}
                            </text>
                        </g>
                    );
                })}
            </svg>

            {/* Cybernetic HUD Status Readout - Fixed height flex container prevents layout shift */}
            <div
                style={{
                    marginTop: '0.5rem',
                    height: '38px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'clamp(0.68rem, 2vw, 0.75rem)',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    textAlign: 'center',
                    zIndex: 1,
                    width: '100%',
                    padding: '0 0.5rem',
                    overflow: 'hidden',
                }}
            >
                {activeNode ? (
                    <span style={{ color: 'var(--color-cyan)', lineHeight: 1.3 }}>
                        [SYS.NODE // {activeNode.label.toUpperCase()} &bull; {activeNode.sublabel.toUpperCase()}]
                    </span>
                ) : (
                    <span style={{ opacity: 0.6, color: 'var(--color-text-muted)', lineHeight: 1.3 }}>
                        [SYS.TOPOLOGY // DRAGGABLE MULTI-AGENT ARCHITECTURE]
                    </span>
                )}
            </div>
        </div>
    );
}
