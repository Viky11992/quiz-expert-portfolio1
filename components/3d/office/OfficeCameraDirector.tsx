'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface OfficeCameraDirectorProps {
  activeStation: string;
}

interface CameraTarget {
  pos: [number, number, number];
  look: [number, number, number];
}

const CAMERA_PRESETS: Record<string, CameraTarget> = {
  overview: {
    pos: [0, 5.2, 8.2],
    look: [0, 1.1, 0],
  },
  'custom-chatbots': {
    pos: [2.4, 2.2, 3.2],
    look: [3.4, 1.1, 1.2],
  },
  'ai-integration': {
    pos: [2.4, 2.2, 3.2],
    look: [3.4, 1.1, 1.2],
  },
  'ai-automation': {
    pos: [2.4, 2.3, -1.1],
    look: [3.4, 1.3, -2.8],
  },
  'web-development': {
    pos: [-2.4, 2.2, 3.2],
    look: [-3.4, 1.1, 1.2],
  },
  'paper-assignments': {
    pos: [-2.4, 2.3, -1.1],
    look: [-3.4, 1.2, -2.8],
  },
  'content-writing': {
    pos: [0, 3.2, 0.2],
    look: [0, 2.4, -3.8],
  },
};

const WORLD_UP = new THREE.Vector3(0, 1, 0);

/**
 * Adjusts camera FOV, distance, and drawer-aware framing across mobile,
 * tablet, desktop, and ultra-wide aspect ratios without fighting OrbitControls.
 */
export function OfficeCameraDirector({ activeStation }: OfficeCameraDirectorProps) {
  const { camera, size } = useThree();
  const currentLookAt = useRef(new THREE.Vector3(0, 1.1, 0));
  const isTransitioningToOverview = useRef(false);
  const prevStation = useRef(activeStation);

  const aspect = size.width / Math.max(size.height, 1);
  const isMobileLayout = size.width < 768;

  // Trigger a one-time smooth transition back when returning to overview
  useEffect(() => {
    if (prevStation.current !== activeStation) {
      isTransitioningToOverview.current = activeStation === 'overview';
      prevStation.current = activeStation;
    }
  }, [activeStation]);

  useFrame((_, delta) => {
    const preset = CAMERA_PRESETS[activeStation] || CAMERA_PRESETS.overview;
    const targetPos = new THREE.Vector3(...preset.pos);
    const targetLook = new THREE.Vector3(...preset.look);

    if (activeStation === 'overview') {
      // Scale overview distance for narrow/portrait screens so outer desks stay framed
      if (aspect < 1.35) {
        const pullBack = Math.min(1.65, Math.max(1, 1.38 / aspect));
        targetPos.y *= 1 + (pullBack - 1) * 0.45;
        targetPos.z *= pullBack;
      }

      // Yield to OrbitControls once the reset transition settles
      if (!isTransitioningToOverview.current) return;

      camera.position.lerp(targetPos, Math.min(1, delta * 3.2));
      currentLookAt.current.lerp(targetLook, Math.min(1, delta * 3.5));
      camera.lookAt(currentLookAt.current);

      if (camera.position.distanceTo(targetPos) < 0.08) {
        isTransitioningToOverview.current = false;
      }
      return;
    }

    // Active station: frame workstation cleanly around the StationDrawer
    const viewDir = new THREE.Vector3().subVectors(targetLook, targetPos).normalize();
    const rightVec = new THREE.Vector3().crossVectors(viewDir, WORLD_UP).normalize();

    if (isMobileLayout) {
      // Bottom sheet occupies lower ~54% of mobile screen; keep desk in upper half
      targetPos.addScaledVector(viewDir, -0.7);
      targetPos.y += 0.25;
      targetLook.y -= 0.45;
    } else {
      // Right-hand drawer occupies ~440px on desktop; shift lookAt right to frame desk left
      const rightShift = size.width < 1024 ? 0.55 : 0.45;
      targetLook.addScaledVector(rightVec, rightShift);
    }

    camera.position.lerp(targetPos, Math.min(1, delta * 3.2));
    currentLookAt.current.lerp(targetLook, Math.min(1, delta * 3.6));
    camera.lookAt(currentLookAt.current);
  });

  return null;
}
