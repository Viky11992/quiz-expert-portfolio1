'use client';

import { useRef } from 'react';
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
    look: [0, 1.1, 0]
  },
  'custom-chatbots': {
    pos: [2.4, 2.2, 3.2],
    look: [3.4, 1.1, 1.2]
  },
  'ai-integration': {
    pos: [2.4, 2.2, 3.2],
    look: [3.4, 1.1, 1.2]
  },
  'ai-automation': {
    pos: [2.4, 2.3, -1.1],
    look: [3.4, 1.3, -2.8]
  },
  'web-development': {
    pos: [-2.4, 2.2, 3.2],
    look: [-3.4, 1.1, 1.2]
  },
  'paper-assignments': {
    pos: [-2.4, 2.3, -1.1],
    look: [-3.4, 1.2, -2.8]
  },
  'content-writing': {
    pos: [0, 3.2, 0.2],
    look: [0, 2.4, -3.8]
  }
};

export function OfficeCameraDirector({ activeStation }: OfficeCameraDirectorProps) {
  const { camera } = useThree();
  const currentLookAt = useRef(new THREE.Vector3(0, 1.1, 0));

  useFrame((_, delta) => {
    const target = CAMERA_PRESETS[activeStation] || CAMERA_PRESETS.overview;
    const targetPos = new THREE.Vector3(...target.pos);
    const targetLook = new THREE.Vector3(...target.look);

    // Smoothly interpolate camera position
    camera.position.lerp(targetPos, delta * 3.0);

    // Smoothly interpolate lookAt target
    currentLookAt.current.lerp(targetLook, delta * 3.5);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}
