'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Mesh, Group, FloatType } from 'three';
import * as THREE from 'three';

// Animated Cube Component
function AnimatedCube() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.004;
      meshRef.current.rotation.y += 0.006;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} position={[-3, 0, 0]}>
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial
        color="#00ff88"
        emissive="#00ff88"
        emissiveIntensity={0.3}
        wireframe={false}
      />
    </mesh>
  );
}

// Animated Sphere Component
function AnimatedSphere() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z += 0.005;
      meshRef.current.position.x = Math.cos(state.clock.elapsedTime * 0.3) * 1.5;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 1, 0]}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial
        color="#ff0088"
        emissive="#ff0088"
        emissiveIntensity={0.4}
      />
    </mesh>
  );
}

// Animated Torus Component
function AnimatedTorus() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.003;
      meshRef.current.rotation.y += 0.002;
      meshRef.current.position.y = Math.cos(state.clock.elapsedTime * 0.4) * 0.7;
    }
  });

  return (
    <mesh ref={meshRef} position={[3, 0, 0]}>
      <torusGeometry args={[1, 0.3, 16, 100]} />
      <meshStandardMaterial
        color="#00ccff"
        emissive="#00ccff"
        emissiveIntensity={0.35}
      />
    </mesh>
  );
}

// Particles Component
function Particles() {
  const particlesRef = useRef<THREE.Points>(null);

  useEffect(() => {
    if (particlesRef.current) {
      const geometry = new THREE.BufferGeometry();
      const count = 500;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);

      for (let i = 0; i < count * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 10;
        positions[i + 1] = (Math.random() - 0.5) * 10;
        positions[i + 2] = (Math.random() - 0.5) * 10;

        colors[i] = Math.random();
        colors[i + 1] = Math.random();
        colors[i + 2] = Math.random();
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      particlesRef.current.geometry = geometry;
    }
  }, []);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.x += 0.0001;
      particlesRef.current.rotation.y += 0.0002;
    }
  });

  return (
    <points ref={particlesRef}>
      <pointsMaterial
        size={0.08}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.6}
      />
    </points>
  );
}

// Lighting Component
function Lights() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#00ff88" />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#ff0088" />
      <pointLight position={[0, 0, 10]} intensity={0.8} color="#00ccff" />
    </>
  );
}

// Camera updater
function CameraUpdater() {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.z = 6;
  }, [camera]);

  return null;
}

// Main Three Scene Component
export function ThreeScene() {
  return (
    <div className="w-full h-96 rounded-xl overflow-hidden border border-white/10 glass">
      <Canvas>
        <Lights />
        <CameraUpdater />
        <AnimatedCube />
        <AnimatedSphere />
        <AnimatedTorus />
        <Particles />
      </Canvas>
    </div>
  );
}
