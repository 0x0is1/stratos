"use client";
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Float, MeshDistortMaterial, Stars } from '@react-three/drei';
import * as THREE from 'three';

function RadiationLobe({ elementsCount, theta, phi }: { elementsCount: number; theta: number; phi: number }) {
    const meshRef = useRef<THREE.Mesh>(null);
    const sideLobesRef = useRef<THREE.Group>(null);

    // Scaling factor based on active elements
    const scale = elementsCount / 64;

    useFrame((state) => {
        if (meshRef.current) {
            // Rotation based on phi/theta sliders
            // phi is azimuth (rotateY), theta is elevation (rotateX)
            meshRef.current.rotation.y = THREE.MathUtils.degToRad(phi);
            meshRef.current.rotation.x = THREE.MathUtils.degToRad(theta);

            // Subtle pulse
            const pulse = 1 + Math.sin(state.clock.getElapsedTime() * 2) * 0.05;
            meshRef.current.scale.set(scale * 2 * pulse, scale * 5 * pulse, scale * 2 * pulse);
        }
        if (sideLobesRef.current) {
            sideLobesRef.current.rotation.copy(meshRef.current?.rotation || new THREE.Euler());
        }
    });

    return (
        <group>
            {/* Main Lobe */}
            <mesh ref={meshRef}>
                <sphereGeometry args={[1, 64, 64]} />
                <MeshDistortMaterial
                    color="#00FFC2"
                    emissive="#00FFC2"
                    emissiveIntensity={2}
                    distort={0.2}
                    speed={2}
                    transparent
                    opacity={0.6}
                />
            </mesh>

            {/* Sidelobes (visual representation) */}
            <group ref={sideLobesRef}>
                {[-1.5, 1.5].map((x, i) => (
                    <mesh key={i} position={[x, 0, 0]} scale={[0.5 * scale, 1.2 * scale, 0.5 * scale]}>
                        <sphereGeometry args={[1, 32, 32]} />
                        <meshBasicMaterial color="#00FFC2" transparent opacity={0.2} wireframe />
                    </mesh>
                ))}
            </group>

            {/* Grid Helper for tactical feel */}
            <gridHelper args={[20, 20, '#00FFC2', '#1a1a1a']} position={[0, -5, 0]} />
        </group>
    );
}

export default function RadiationPatternScene({ elementsCount, theta, phi }: { elementsCount: number; theta: number; phi: number }) {
    return (
        <div className="w-full h-full bg-[#0a0c0e]">
            <Canvas shadows gl={{ antialias: true }}>
                <PerspectiveCamera makeDefault position={[12, 12, 12]} fov={35} />
                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />

                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1.5} color="#00FFC2" />
                <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#ffffff" />

                <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                    <RadiationLobe elementsCount={elementsCount} theta={theta} phi={phi} />
                </Float>

                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                <fog attach="fog" args={['#0a0c0e', 10, 40]} />
            </Canvas>
        </div>
    );
}
