"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, OrbitControls, Float } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function Model() {
    const gltf = useGLTF("https://dl.dropboxusercontent.com/scl/fi/i0foi1davjyg6o5a20nnt/scene-opt.gltf?rlkey=7hfmo26c4gckvaglhwabdib54&st=un0ydalb");
    const modelRef = useRef<THREE.Group>(null);

    useFrame((state, delta) => {
        if (modelRef.current) {
            modelRef.current.rotation.y += delta * 0.2; // Slow rotation
        }
    });

    return (
        <primitive
            ref={modelRef}
            object={gltf.scene}
            scale={3.5}
            position={[0, 0.8, 0]}
        />
    );
}

export function MolecularScene() {
    return (
        <div className="absolute inset-0 z-0 opacity-80 mix-blend-screen">
            <Canvas
                camera={{ position: [0, 0, 7], fov: 45 }}
                gl={{ antialias: true, alpha: true }}
            >
                <ambientLight intensity={0.3} />
                <pointLight position={[10, 10, 10]} intensity={1.5} color="#06b6d4" />
                <pointLight position={[-10, -10, -10]} intensity={1.5} color="#7c3aed" />
                <spotLight position={[0, 10, 0]} intensity={1} angle={0.5} penumbra={1} color="#ffffff" />

                <Suspense fallback={null}>
                    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
                        <Model />
                    </Float>
                </Suspense>

                <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    autoRotate
                    autoRotateSpeed={0.8}
                />
            </Canvas>
        </div>
    );
}

// Preload the model
useGLTF.preload("https://dl.dropboxusercontent.com/scl/fi/i0foi1davjyg6o5a20nnt/scene-opt.gltf?rlkey=7hfmo26c4gckvaglhwabdib54&st=un0ydalb");
