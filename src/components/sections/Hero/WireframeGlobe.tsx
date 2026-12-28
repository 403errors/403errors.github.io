'use client';

import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function WireframeGlobe() {
    const meshRef = useRef<THREE.Mesh>(null);
    const geometryRef = useRef<THREE.IcosahedronGeometry>(null);
    const materialRef = useRef<THREE.MeshBasicMaterial>(null);
    const mouse = useRef({ x: 0, y: 0 });

    // Handle mouse move for parallax
    if (typeof window !== 'undefined') {
        window.addEventListener('mousemove', (e) => {
            mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
            mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
        });
    }

    useFrame((state, delta) => {
        if (!meshRef.current) return;

        // Constant slow rotation
        meshRef.current.rotation.y += delta * 0.1;
        meshRef.current.rotation.x += delta * 0.05;

        // Subtle mouse parallax
        const targetRotationX = mouse.current.y * 0.2;
        const targetRotationY = mouse.current.x * 0.2;

        // Lerp to target for smooth feeling
        meshRef.current.rotation.x += (targetRotationX - meshRef.current.rotation.x) * 0.05;
        meshRef.current.rotation.y += (targetRotationY - meshRef.current.rotation.y) * 0.05;
    });

    // Cleanup resources on unmount
    useEffect(() => {
        return () => {
            if (geometryRef.current) geometryRef.current.dispose();
            if (materialRef.current) materialRef.current.dispose();
        };
    }, []);

    return (
        <mesh ref={meshRef}>
            <icosahedronGeometry ref={geometryRef} args={[2, 4]} />
            <meshBasicMaterial
                ref={materialRef}
                color="#00f5ff"
                wireframe={true}
                transparent={true}
                opacity={0.15}
            />
        </mesh>
    );
}
