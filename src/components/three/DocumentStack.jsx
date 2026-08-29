import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

// Procedural paper document texture generator
function createPaperCanvasTexture(type = 'resume') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 724;
  const ctx = canvas.getContext('2d');

  // Paper background
  ctx.fillStyle = type === 'cover' ? '#FAFAF9' : '#F5F5F3';
  ctx.fillRect(0, 0, 512, 724);

  // Subtle border
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.08)';
  ctx.lineWidth = 4;
  ctx.strokeRect(16, 16, 480, 692);

  // Header band
  ctx.fillStyle = type === 'cover' ? '#D97706' : '#1D1D1F';
  ctx.fillRect(36, 40, 180, 16);
  
  ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
  ctx.fillRect(36, 68, 120, 8);

  // Divider line
  ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
  ctx.fillRect(36, 96, 440, 2);

  // Document title / badge
  if (type === 'resume') {
    ctx.fillStyle = '#0071E3';
    ctx.fillRect(36, 116, 90, 18);
  } else {
    ctx.fillStyle = '#D97706';
    ctx.fillRect(36, 116, 110, 18);
  }

  // Lines of text representing content
  ctx.fillStyle = 'rgba(0, 0, 0, 0.18)';
  let y = 160;
  for (let i = 0; i < 18; i++) {
    const width = 140 + Math.sin(i * 3.7) * 80 + (i % 3 === 0 ? 180 : 220);
    ctx.fillRect(36, y, Math.min(width, 440), 6);
    y += 18;
    if (i === 5 || i === 11) {
      y += 12; // Paragraph gap
      ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
      ctx.fillRect(36, y - 6, 140, 10);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.18)';
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export default function DocumentStack() {
  const groupRef = useRef();
  const ringRef = useRef();
  const particlesRef = useRef();

  const resumeTexture = useMemo(() => createPaperCanvasTexture('resume'), []);
  const coverTexture = useMemo(() => createPaperCanvasTexture('cover'), []);

  // Particle positions
  const particleCount = 28;
  const particlePositions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return pos;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const pointer = state.pointer;

    // Gentle cursor-following parallax
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, pointer.x * 0.18, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -pointer.y * 0.12, 0.05);
    }

    // AI Orbital Ring rotation
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.25;
      ringRef.current.rotation.x = Math.sin(t * 0.2) * 0.2 + 0.4;
    }

    // Particle drift
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={[0.2, 0, 0]}>
      {/* AI Glowing Orbital Ring */}
      <mesh ref={ringRef} position={[0, 0, -0.3]}>
        <torusGeometry args={[2.3, 0.02, 16, 100]} />
        <meshStandardMaterial 
          color="#F59E0B" 
          emissive="#D97706" 
          emissiveIntensity={0.6} 
          roughness={0.2}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Floating Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.06} color="#F59E0B" transparent opacity={0.6} sizeAttenuation />
      </points>

      {/* Back Base Stack (Rotated Paper Layers) */}
      <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.2}>
        {/* Layer 3 — Deepest shadow paper */}
        <mesh position={[-0.4, -0.2, -0.6]} rotation={[0.1, -0.15, -0.2]}>
          <boxGeometry args={[2.2, 3.1, 0.02]} />
          <meshStandardMaterial color="#E4E4E7" roughness={0.7} />
        </mesh>

        {/* Layer 2 — Middle background paper */}
        <mesh position={[-0.2, -0.1, -0.3]} rotation={[0.05, -0.08, -0.08]}>
          <boxGeometry args={[2.2, 3.1, 0.02]} />
          <meshStandardMaterial color="#EEEEF0" roughness={0.6} />
        </mesh>

        {/* Layer 1 — Resume Top Document */}
        <mesh position={[-0.3, 0.1, 0.1]} rotation={[0.02, -0.05, -0.04]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 3.1, 0.03]} />
          <meshStandardMaterial map={resumeTexture} roughness={0.4} metalness={0.05} />
        </mesh>
      </Float>

      {/* Generated Cover Letter Floating Front Sheet */}
      <Float speed={1.8} rotationIntensity={0.15} floatIntensity={0.35}>
        <group position={[0.6, -0.25, 0.6]} rotation={[-0.05, 0.12, 0.06]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[2.1, 2.95, 0.03]} />
            <meshStandardMaterial map={coverTexture} roughness={0.3} metalness={0.05} />
          </mesh>

          {/* Glowing AI Corner Badge on Cover Letter */}
          <mesh position={[0.7, 1.2, 0.025]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.8} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}
