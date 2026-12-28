'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

const SNIPPETS = [
    'class ReActAgent:\n  def __init__(self):\n    self.model = Gemini()',
    'import { useFrame } from "@react-three/fiber"',
    'interface SystemDesign {\n  scalable: boolean;\n  resilient: boolean;\n}',
    'function orchestrate(models) {\n  return magic;\n}',
    'docker-compose up --build -d',
    'CREATE INDEX idx_user ON users(email);',
];

interface SnippetData {
    text: string;
    position: THREE.Vector3;
    velocity: THREE.Vector3;
    rotation: THREE.Euler;
    rotationVelocity: THREE.Euler;
}

export function FloatingCodeSnippets() {
    const groupRef = useRef<THREE.Group>(null);

    // Generate random drifting snippets
    const snippets = useMemo<SnippetData[]>(() => {
        return SNIPPETS.map((text) => ({
            text,
            position: new THREE.Vector3(
                (Math.random() - 0.5) * 20,
                (Math.random() - 0.5) * 12,
                (Math.random() - 0.5) * 10 // Wider Z range, some in front of globe
            ),
            velocity: new THREE.Vector3(
                (Math.random() - 0.5) * 0.08,
                (Math.random() - 0.5) * 0.08,
                (Math.random() - 0.5) * 0.02 // Add slight Z drift
            ),
            rotation: new THREE.Euler(0, 0, (Math.random() - 0.5) * 0.5),
            rotationVelocity: new THREE.Euler(
                (Math.random() - 0.5) * 0.01,
                (Math.random() - 0.5) * 0.01,
                (Math.random() - 0.5) * 0.01
            ),
        }));
    }, []);

    useFrame((_, delta) => {
        if (!groupRef.current) return;

        // Drifting motion
        groupRef.current.children.forEach((child, i) => {
            const data = snippets[i];
            child.position.addScaledVector(data.velocity, delta * 10);
            child.rotation.x += data.rotationVelocity.x * delta * 5;
            child.rotation.y += data.rotationVelocity.y * delta * 5;
            child.rotation.z += data.rotationVelocity.z * delta * 5;

            // Wrap around bounds softly
            if (child.position.x > 12) child.position.x = -12;
            if (child.position.x < -12) child.position.x = 12;
            if (child.position.y > 10) child.position.y = -10;
            if (child.position.y < -10) child.position.y = 10;
            if (child.position.z > 5) child.position.z = -8;
            if (child.position.z < -8) child.position.z = 5;
        });
    });

    return (
        <group ref={groupRef}>
            {snippets.map((s) => (
                <Text
                    key={s.text}
                    position={s.position}
                    rotation={s.rotation}
                    fontSize={0.25}
                    color="#00f5ff"
                    fillOpacity={0.35}
                    anchorX="center"
                    anchorY="middle"
                    font="https://fonts.gstatic.com/s/jetbrainsmono/v18/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKxTOlOV.woff"
                    maxWidth={4}
                    lineHeight={1.4}
                >
                    {s.text}
                </Text>
            ))}
        </group>
    );
}
