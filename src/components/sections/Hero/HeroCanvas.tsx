'use client';

import { Canvas } from '@react-three/fiber';
import { WireframeGlobe } from './WireframeGlobe';
import { FloatingCodeSnippets } from './FloatingCodeSnippets';

export default function HeroCanvas() {
    return (
        <div
            style={{
                width: '100%',
                height: '100%',
                position: 'absolute',
                inset: 0,
            }}
            aria-hidden="true"
        >
            <Canvas
                camera={{ position: [0, 0, 5], fov: 45 }}
                gl={{ antialias: true, alpha: true }}
                dpr={[1, 2]} // Support retina displays up to 2x
            >
                <ambientLight intensity={0.5} />
                <WireframeGlobe />
                <FloatingCodeSnippets />
            </Canvas>
        </div>
    );
}
