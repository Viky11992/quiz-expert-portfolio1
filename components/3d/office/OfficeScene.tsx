'use client';

import { Suspense, useRef, type ComponentRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera, OrbitControls } from '@react-three/drei';
import { OfficeRoom } from './OfficeRoom';
import { OfficeCharacter } from './OfficeCharacter';
import { Workstations } from './Workstations';
import { OfficeCameraDirector } from './OfficeCameraDirector';
import { useViewport } from '@/lib/useViewport';

interface OfficeSceneProps {
  activeStation: string;
  onSelectStation: (stationId: string) => void;
}

export function OfficeScene({ activeStation, onSelectStation }: OfficeSceneProps) {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const { aspect, isMobile, isTouch } = useViewport();

  const responsiveFov =
    aspect < 0.75 ? 56 : aspect < 1.1 ? 50 : aspect > 2.1 ? 41 : 45;

  return (
    <div className="relative w-full h-full touch-pan-y">
      <Canvas
        className="w-full h-full"
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        shadows={!isMobile}
      >
        <PerspectiveCamera makeDefault position={[0, 5.2, 8.2]} fov={responsiveFov} />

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

        {/* Orbit Controls allowed only in overview mode; zoom disabled on touch to preserve page scroll */}
        <OrbitControls
          ref={controlsRef}
          enablePan={false}
          enableRotate={activeStation === 'overview'}
          enableZoom={!isTouch && activeStation === 'overview'}
          minDistance={5}
          maxDistance={14}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2 - 0.05} // Keep above floor
          dampingFactor={0.05}
          rotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
