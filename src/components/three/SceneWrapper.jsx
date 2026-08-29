import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';

export default function SceneWrapper({ 
  children, 
  className = '', 
  cameraPosition = [0, 0, 6], 
  fov = 45,
  frameloop = 'always',
  style = {}
}) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div className={`scene-canvas-wrapper ${className}`} style={{ width: '100%', height: '100%', position: 'relative', ...style }}>
      <Canvas
        camera={{ position: cameraPosition, fov }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        frameloop={frameloop}
        style={{ pointerEvents: 'auto' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 8, 5]} intensity={0.9} castShadow />
        <directionalLight position={[-5, -2, -3]} intensity={0.3} color="#F59E0B" />
        <pointLight position={[0, 2, 4]} intensity={0.4} color="#0071E3" />
        
        <Suspense fallback={null}>
          {children}
        </Suspense>
      </Canvas>
    </div>
  );
}
