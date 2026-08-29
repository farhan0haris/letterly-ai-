import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function createDocTexture(title = 'Document', accentColor = '#D97706') {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, 384, 512);

  ctx.strokeStyle = 'rgba(0, 0, 0, 0.06)';
  ctx.lineWidth = 3;
  ctx.strokeRect(12, 12, 360, 488);

  ctx.fillStyle = accentColor;
  ctx.fillRect(28, 30, 120, 12);

  ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
  let y = 64;
  for (let i = 0; i < 14; i++) {
    const w = 120 + Math.cos(i * 2.1) * 60 + (i % 2 === 0 ? 140 : 180);
    ctx.fillRect(28, y, Math.min(w, 328), 5);
    y += 16;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export default function FloatingDocument({ 
  title = 'Document', 
  accentColor = '#D97706',
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  speed = 1.5
}) {
  const meshRef = useRef();
  const texture = useMemo(() => createDocTexture(title, accentColor), [title, accentColor]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = rotation[1] + Math.sin(state.clock.getElapsedTime() * 0.5) * 0.05;
    }
  });

  return (
    <Float speed={speed} rotationIntensity={0.15} floatIntensity={0.3} position={position}>
      <mesh ref={meshRef} rotation={rotation} scale={scale} castShadow receiveShadow>
        <boxGeometry args={[1.6, 2.2, 0.02]} />
        <meshStandardMaterial map={texture} roughness={0.3} />
      </mesh>
    </Float>
  );
}
