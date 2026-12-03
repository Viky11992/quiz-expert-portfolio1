'use client';

import { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera, OrbitControls } from '@react-three/drei';
import { OfficeRoom } from './OfficeRoom';
import { OfficeCharacter } from './OfficeCharacter';
import { Workstations } from './Workstations';
import { OfficeCameraDirector } from './OfficeCameraDirector';

interface OfficeSceneProps {
  activeStation: string;
  onSelectStation: (stationId: string) => void;
}

export function OfficeScene({ activeStation, onSelectStation }: OfficeSceneProps) {
  const controlsRef = useRef<any>(null);

  return (
    <div className="relative w-full h-full">
      <Canvas
        className="w-full h-full"
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
        shadows
      >
        <PerspectiveCamera makeDefault position={[0, 5.2, 8.2]} fov={45} />

        <Suspense fallback={null}>
          {/* Architectural Office Environment */}
          <OfficeRoom />

          {/* Central 3D Expert Avatar in Ergonomic Swivel Chair */}
          <OfficeCharacter activeStation={activeStation} />

          {/* 5 Dedicated Service Desks */}
          <Workstations
            activeStation={activeStation}
            onSelectStation={onSelectStation}
          />

          {/* Smooth Cinematic Camera Director */}
          <OfficeCameraDirector activeStation={activeStation} />
        </Suspense>

        {/* Orbit Controls allowed only when in overview mode */}
        <OrbitControls
          ref={controlsRef}
          enablePan={false}
          enableZoom={activeStation === 'overview'}
          minDistance={5}
          maxDistance={12}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2 - 0.05} // Keep above floor
          dampingFactor={0.05}
          rotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
