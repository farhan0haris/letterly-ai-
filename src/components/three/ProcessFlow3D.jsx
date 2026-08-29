import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text } from '@react-three/drei';
import * as THREE from 'three';

const steps = [
  { label: '01. Resume', color: '#0071E3', pos: [-2.7, 0.4, 0] },
  { label: '02. AI Analysis', color: '#F59E0B', pos: [-0.9, -0.4, 0.3] },
  { label: '03. Job Matching', color: '#10B981', pos: [0.9, 0.4, 0.3] },
  { label: '04. Cover Letter', color: '#D97706', pos: [2.7, -0.4, 0] }
];

function LineConnector({ start, end, color }) {
  const points = useMemo(() => {
    return [new THREE.Vector3(...start), new THREE.Vector3(...end)];
  }, [start, end]);

  const lineGeometry = useMemo(() => {
    const geom = new THREE.BufferGeometry().setFromPoints(points);
    return geom;
  }, [points]);

  return (
    <line geometry={lineGeometry}>
      <lineBasicMaterial color={color} linewidth={2} transparent opacity={0.6} />
    </line>
  );
}

export default function ProcessFlow3D() {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Connectors between nodes */}
      <LineConnector start={steps[0].pos} end={steps[1].pos} color="#0071E3" />
      <LineConnector start={steps[1].pos} end={steps[2].pos} color="#F59E0B" />
      <LineConnector start={steps[2].pos} end={steps[3].pos} color="#D97706" />

      {/* Nodes */}
      {steps.map((step, idx) => (
        <Float key={idx} speed={1.5 + idx * 0.2} rotationIntensity={0.1} floatIntensity={0.2} position={step.pos}>
          <group>
            {/* Document card node */}
            <mesh castShadow receiveShadow>
              <boxGeometry args={[1.2, 1.5, 0.04]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
            </mesh>

            {/* Accent tag line */}
            <mesh position={[0, 0.55, 0.025]}>
              <boxGeometry args={[0.9, 0.08, 0.01]} />
              <meshStandardMaterial color={step.color} emissive={step.color} emissiveIntensity={0.3} />
            </mesh>

            {/* Content placeholder lines */}
            <mesh position={[0, 0.2, 0.025]}>
              <boxGeometry args={[0.8, 0.04, 0.01]} />
              <meshStandardMaterial color="#D2D2D7" />
            </mesh>
            <mesh position={[0, 0, 0.025]}>
              <boxGeometry args={[0.7, 0.04, 0.01]} />
              <meshStandardMaterial color="#E5E5EA" />
            </mesh>
            <mesh position={[0, -0.2, 0.025]}>
              <boxGeometry args={[0.75, 0.04, 0.01]} />
              <meshStandardMaterial color="#E5E5EA" />
            </mesh>

            {/* Node label text */}
            <Text
              position={[0, -1.0, 0]}
              fontSize={0.22}
              color="#1D1D1F"
              font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuGKYAZ9hiA.woff"
              anchorX="center"
              anchorY="middle"
            >
              {step.label}
            </Text>
          </group>
        </Float>
      ))}
    </group>
  );
}
