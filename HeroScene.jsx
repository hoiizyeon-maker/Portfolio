import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { button, useControls } from 'leva'; // Optional, but good for debug if needed. We won't use it now.

function Crystal() {
    const meshRef = useRef();
    const wireframeRef = useRef();
    const lightRef = useRef();

    // Random glitch effect state
    const [glitchActive, setGlitchActive] = useState(false);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();

        // Rotate the crystal
        if (meshRef.current) {
            meshRef.current.rotation.x = Math.sin(t * 0.2) * 0.5;
            meshRef.current.rotation.y = Math.cos(t * 0.3) * 0.5;
        }

        if (wireframeRef.current) {
            wireframeRef.current.rotation.x = Math.sin(t * 0.2) * 0.5;
            wireframeRef.current.rotation.y = Math.cos(t * 0.3) * 0.5;

            // Breathing effect for wireframe
            const scale = 1.1 + Math.sin(t * 2) * 0.05;
            wireframeRef.current.scale.set(scale, scale, scale);
        }

        // Light follows mouse
        // state.pointer is x,y in [-1, 1]
        if (lightRef.current) {
            // Convert normalized pointer to world coordinates at z=2 (roughly in front of object)
            // Simple approximation:
            const x = (state.pointer.x * state.viewport.width) / 2;
            const y = (state.pointer.y * state.viewport.height) / 2;

            // Smooth lerp
            lightRef.current.position.lerp(new THREE.Vector3(x, y, 2), 0.1);
        }

        // Random glitch trigger logic (simulated by rapid scale change or visibility toggle)
        if (Math.random() > 0.98) {
            setGlitchActive(true);
            setTimeout(() => setGlitchActive(false), 100);
        }
    });

    return (
        <group>
            {/* Volumetric-ish Light */}
            <pointLight
                ref={lightRef}
                position={[0, 0, 2]}
                intensity={20}
                distance={10}
                color="#39FF14"
                decay={2}
            />

            {/* The Core Object */}
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                {/* Solid Core */}
                <mesh ref={meshRef}>
                    <icosahedronGeometry args={[1.5, 0]} />
                    <meshStandardMaterial
                        color="#111111"
                        roughness={0.1}
                        metalness={0.8}
                        emissive={glitchActive ? "#F700FF" : "#000000"}
                        emissiveIntensity={glitchActive ? 2 : 0}
                        flatShading={true}
                    />
                </mesh>

                {/* Wireframe Shell */}
                <mesh ref={wireframeRef} scale={1.1}>
                    <icosahedronGeometry args={[1.5, 0]} />
                    <meshBasicMaterial
                        color="#39FF14"
                        wireframe={true}
                        transparent={true}
                        opacity={0.3}
                    />
                </mesh>
            </Float>

            {/* Background Particles/Stars */}
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        </group>
    );
}

export default function HeroScene() {
    return (
        <>
            <PerspectiveCamera makeDefault position={[0, 0, 5]} />
            <ambientLight intensity={0.2} />
            <Crystal />
        </>
    );
}
