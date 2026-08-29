import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function TIEFighter() {
  const tieRef = useRef();

  useFrame((state) => {
    if (tieRef.current) {
      const t = state.clock.getElapsedTime() * 0.12;
      // Fly slowly across the upper background background
      tieRef.current.position.x = ((t * 1.5) % 18) - 9;
      tieRef.current.position.y = 2.2 + Math.sin(t * 2) * 0.15;
      tieRef.current.position.z = -8;
      tieRef.current.rotation.z = Math.sin(t) * 0.05;
      tieRef.current.rotation.y = 0.2;
    }
  });

  return (
    <group ref={tieRef} scale={0.14}>
      {/* Cockpit sphere */}
      <mesh>
        <sphereGeometry args={[0.5, 12, 12]} />
        <meshStandardMaterial color="#26262A" roughness={0.4} />
      </mesh>

      {/* Front viewport window */}
      <mesh position={[0, 0, 0.45]}>
        <circleGeometry args={[0.2, 8]} />
        <meshBasicMaterial color="#5AC8FA" transparent opacity={0.6} />
      </mesh>

      {/* Wing pylons / struts */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.06, 0.06, 1.8, 8]} />
        <meshStandardMaterial color="#36363A" />
      </mesh>

      {/* Left solar wing */}
      <group position={[-0.9, 0, 0]}>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[0.04, 1.6, 1.2]} />
          <meshStandardMaterial color="#161618" roughness={0.8} />
        </mesh>
      </group>

      {/* Right solar wing */}
      <group position={[0.9, 0, 0]}>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[0.04, 1.6, 1.2]} />
          <meshStandardMaterial color="#161618" roughness={0.8} />
        </mesh>
      </group>
    </group>
  );
}
