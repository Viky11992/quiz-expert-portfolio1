'use client';

import * as THREE from 'three';

export function OfficeRoom() {
  return (
    <group position={[0, 0, 0]}>
      {/* Polished Modern Wood / Slate Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.01, 0]}
        receiveShadow
      >
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial
          color="#0b0f19"
          roughness={0.4}
          metalness={0.2}
        />
      </mesh>

      {/* Subtle Floor Ambient Grid Lines */}
      <gridHelper
        args={[18, 18, '#1e293b', '#0f172a']}
        position={[0, 0.005, 0]}
      />

      {/* Back Architectural Wall with Acoustic Wood Slat Effect */}
      <mesh position={[0, 4, -6]} receiveShadow>
        <planeGeometry args={[20, 8]} />
        <meshStandardMaterial
          color="#070a13"
          roughness={0.8}
        />
      </mesh>

      {/* Modern Horizontal LED Light Strip on Back Wall */}
      <mesh position={[0, 6.2, -5.95]}>
        <boxGeometry args={[18, 0.08, 0.05]} />
        <meshBasicMaterial color="#06b6d4" />
      </mesh>
      <pointLight position={[0, 6.2, -5.7]} color="#06b6d4" intensity={2} distance={8} />

      {/* Left Wall with Warm Accent Light */}
      <mesh position={[-8, 4, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[16, 8]} />
        <meshStandardMaterial color="#080c16" roughness={0.8} />
      </mesh>

      {/* Right Wall */}
      <mesh position={[8, 4, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[16, 8]} />
        <meshStandardMaterial color="#080c16" roughness={0.8} />
      </mesh>

      {/* Agency Wall Signage: "QUIZ EXPERT - DIGITAL AGENCY" */}
      <group position={[0, 5, -5.94]}>
        <mesh>
          <planeGeometry args={[6.5, 1.0]} />
          <meshBasicMaterial color="#030712" />
        </mesh>
        <lineSegments>
          <edgesGeometry args={[new THREE.PlaneGeometry(6.5, 1.0)]} />
          <lineBasicMaterial color="#38bdf8" transparent opacity={0.6} />
        </lineSegments>
      </group>

      {/* Soft Ambient Studio Lighting */}
      <ambientLight intensity={0.65} color="#e2e8f0" />
      
      {/* Key Warm Directional Light (Sun/Ceiling Spotlight) */}
      <directionalLight
        position={[6, 9, 6]}
        intensity={1.2}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* Cyan & Violet Fill Lights for Cyberpunk Tech Accent */}
      <pointLight position={[-4, 4, 2]} color="#6366f1" intensity={1.5} distance={10} />
      <pointLight position={[4, 4, 2]} color="#06b6d4" intensity={1.5} distance={10} />
    </group>
  );
}
