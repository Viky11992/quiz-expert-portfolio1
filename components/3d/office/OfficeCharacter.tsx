'use client';

import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface OfficeCharacterProps {
  activeStation: string;
}

const STATION_ANGLES: Record<string, number> = {
  overview: 0,
  'custom-chatbots': Math.PI / 3,
  'ai-automation': (2 * Math.PI) / 3,
  'web-development': -Math.PI / 3,
  'paper-assignments': -(2 * Math.PI) / 3,
  'content-writing': Math.PI,
};

// Costume styles for the character - Vibrant & High Contrast for dark backgrounds
const COSTUMES = {
  default: {
    name: 'Cyber Tech',
    torsoColor: '#00d2ff',
    torsoEmissive: '#00f0ff',
    torsoEmissiveIntensity: 0.7,
    headColor: '#fcd34d',
    hairColor: '#38bdf8',
    glassesColor: '#00ffff',
    glassesEmissive: '#00ffff',
    glassesEmissiveIntensity: 1.5,
    armColor: '#0284c7',
    handColor: '#fcd34d',
    legColor: '#f1f5f9',
    chairSeatColor: '#0284c7',
    chairBackColor: '#0284c7',
    chairBaseColor: '#1e293b',
    chairPoleColor: '#38bdf8',
    deskColor: '#1e293b',
    deskLegColor: '#0f172a',
    laptopBaseColor: '#334155',
    laptopScreenColor: '#06b6d4',
    pointLightColor: '#00f0ff',
  },
  hacker: {
    name: 'Neon Hacker',
    torsoColor: '#ff007f',
    torsoEmissive: '#ff00aa',
    torsoEmissiveIntensity: 0.8,
    headColor: '#fcd34d',
    hairColor: '#d946ef',
    glassesColor: '#ff00aa',
    glassesEmissive: '#ff00aa',
    glassesEmissiveIntensity: 1.8,
    armColor: '#f43f5e',
    handColor: '#fcd34d',
    legColor: '#f8fafc',
    chairSeatColor: '#d946ef',
    chairBackColor: '#d946ef',
    chairBaseColor: '#1e1b4b',
    chairPoleColor: '#ff00aa',
    deskColor: '#1e1b4b',
    deskLegColor: '#0f172a',
    laptopBaseColor: '#312e81',
    laptopScreenColor: '#ff00aa',
    pointLightColor: '#ff00aa',
  },
  academic: {
    name: 'Scholar',
    torsoColor: '#fbbf24',
    torsoEmissive: '#f59e0b',
    torsoEmissiveIntensity: 0.7,
    headColor: '#fcd34d',
    hairColor: '#d97706',
    glassesColor: '#fbbf24',
    glassesEmissive: '#fbbf24',
    glassesEmissiveIntensity: 1.5,
    armColor: '#f59e0b',
    handColor: '#fcd34d',
    legColor: '#fef08a',
    chairSeatColor: '#ea580c',
    chairBackColor: '#ea580c',
    chairBaseColor: '#292524',
    chairPoleColor: '#fbbf24',
    deskColor: '#451a03',
    deskLegColor: '#292524',
    laptopBaseColor: '#451a03',
    laptopScreenColor: '#fbbf24',
    pointLightColor: '#fbbf24',
  },
  creative: {
    name: 'Creative Pro',
    torsoColor: '#10b981',
    torsoEmissive: '#34d399',
    torsoEmissiveIntensity: 0.7,
    headColor: '#fcd34d',
    hairColor: '#059669',
    glassesColor: '#34d399',
    glassesEmissive: '#34d399',
    glassesEmissiveIntensity: 1.5,
    armColor: '#059669',
    handColor: '#fcd34d',
    legColor: '#ecfdf5',
    chairSeatColor: '#0d9488',
    chairBackColor: '#0d9488',
    chairBaseColor: '#064e3b',
    chairPoleColor: '#34d399',
    deskColor: '#1e293b',
    deskLegColor: '#0f172a',
    laptopBaseColor: '#1e293b',
    laptopScreenColor: '#34d399',
    pointLightColor: '#34d399',
  },
  gaming: {
    name: 'RGB Gamer',
    torsoColor: '#a855f7',
    torsoEmissive: '#c084fc',
    torsoEmissiveIntensity: 0.8,
    headColor: '#fcd34d',
    hairColor: '#00ffcc',
    glassesColor: '#00ffcc',
    glassesEmissive: '#00ffcc',
    glassesEmissiveIntensity: 2.0,
    armColor: '#8b5cf6',
    handColor: '#fcd34d',
    legColor: '#38bdf8',
    chairSeatColor: '#e11d48',
    chairBackColor: '#00ffcc',
    chairBaseColor: '#3b0764',
    chairPoleColor: '#e11d48',
    deskColor: '#1e1b4b',
    deskLegColor: '#0f172a',
    laptopBaseColor: '#1a1a2e',
    laptopScreenColor: '#00ffcc',
    pointLightColor: '#00ffcc',
  },
};

type CostumeKey = keyof typeof COSTUMES;
const COSTUME_KEYS: CostumeKey[] = ['default', 'hacker', 'academic', 'creative', 'gaming'];

export function OfficeCharacter({ activeStation }: OfficeCharacterProps) {
  const chairGroupRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Mesh>(null);
  const glassesRef = useRef<THREE.Mesh>(null);
  const leftLegRef = useRef<THREE.Mesh>(null);
  const rightLegRef = useRef<THREE.Mesh>(null);
  const deskRef = useRef<THREE.Mesh>(null);
  const deskLeg1Ref = useRef<THREE.Mesh>(null);
  const deskLeg2Ref = useRef<THREE.Mesh>(null);
  const laptopBaseRef = useRef<THREE.Mesh>(null);
  const laptopScreenRef = useRef<THREE.Mesh>(null);
  const chairSeatRef = useRef<THREE.Mesh>(null);
  const chairBackRef = useRef<THREE.Mesh>(null);
  const chairBaseRef = useRef<THREE.Mesh>(null);
  const chairPoleRef = useRef<THREE.Mesh>(null);
  const pointLightRef = useRef<THREE.PointLight>(null);

  const [currentCostumeIndex, setCurrentCostumeIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Auto-cycle costumes every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentCostumeIndex((prev) => (prev + 1) % COSTUME_KEYS.length);
        setIsTransitioning(false);
      }, 500);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const currentCostume = COSTUMES[COSTUME_KEYS[currentCostumeIndex]];
  const nextCostume = COSTUMES[COSTUME_KEYS[(currentCostumeIndex + 1) % COSTUME_KEYS.length]];

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const targetAngle = STATION_ANGLES[activeStation] ?? 0;
    const isOverview = activeStation === 'overview';
    const danceBeat = t * 7;

    // Smooth chair swivel, with a gentle groove while the office is in overview.
    if (chairGroupRef.current) {
      chairGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        chairGroupRef.current.rotation.y,
        targetAngle + (isOverview ? Math.sin(t * 2.4) * 0.14 : 0),
        delta * 3.5
      );
    }

    if (!isOverview) {
      if (torsoRef.current) {
        torsoRef.current.position.y = THREE.MathUtils.lerp(torsoRef.current.position.y, 0.95, delta * 4);
        torsoRef.current.rotation.x = THREE.MathUtils.lerp(torsoRef.current.rotation.x, 0, delta * 4);
        torsoRef.current.rotation.y = THREE.MathUtils.lerp(torsoRef.current.rotation.y, 0, delta * 4);
        torsoRef.current.rotation.z = THREE.MathUtils.lerp(torsoRef.current.rotation.z, 0, delta * 4);
      }
      if (leftLegRef.current) {
        leftLegRef.current.rotation.z = THREE.MathUtils.lerp(leftLegRef.current.rotation.z, 0, delta * 4);
      }
      if (rightLegRef.current) {
        rightLegRef.current.rotation.z = THREE.MathUtils.lerp(rightLegRef.current.rotation.z, 0, delta * 4);
      }
    }

    // Glasses glow pulse with costume color
    if (glassesRef.current) {
      const mat = glassesRef.current.material as THREE.MeshBasicMaterial;
      const pulse = 0.7 + Math.sin(t * 3) * 0.3;
      const color = new THREE.Color(currentCostume.glassesColor);
      mat.color.setRGB(color.r * pulse, color.g * pulse, color.b * pulse);
    }

    // Point light pulse with costume color
    if (pointLightRef.current) {
      const color = new THREE.Color(currentCostume.pointLightColor);
      const pulse = 0.7 + Math.sin(t * 2.5) * 0.3;
      pointLightRef.current.intensity = pulse * 1.2;
      pointLightRef.current.color.setRGB(color.r, color.g, color.b);
    }

    // Animate costume materials if transitioning
    const transitionProgress = isTransitioning ? Math.sin(t * 10) * 0.5 + 0.5 : 0;

    if (torsoRef.current) {
      const mat = torsoRef.current.material as THREE.MeshStandardMaterial;
      const currentColor = new THREE.Color(currentCostume.torsoColor);
      const nextColor = new THREE.Color(nextCostume.torsoColor);
      const lerpedColor = currentColor.clone().lerp(nextColor, transitionProgress);
      mat.color.copy(lerpedColor);

      const currentEmissive = new THREE.Color(currentCostume.torsoEmissive);
      const nextEmissive = new THREE.Color(nextCostume.torsoEmissive);
      const lerpedEmissive = currentEmissive.clone().lerp(nextEmissive, transitionProgress);
      mat.emissive.copy(lerpedEmissive);
      mat.emissiveIntensity = THREE.MathUtils.lerp(
        currentCostume.torsoEmissiveIntensity,
        nextCostume.torsoEmissiveIntensity,
        transitionProgress
      );
    }

    if (headRef.current) {
      const headMesh = headRef.current.children[0] as THREE.Mesh;
      if (headMesh) {
        const mat = headMesh.material as THREE.MeshStandardMaterial;
        const currentColor = new THREE.Color(currentCostume.headColor);
        const nextColor = new THREE.Color(nextCostume.headColor);
        mat.color.copy(currentColor.clone().lerp(nextColor, transitionProgress));
      }
      // Hair
      const hairMesh = headRef.current.children[1] as THREE.Mesh;
      if (hairMesh) {
        const mat = hairMesh.material as THREE.MeshStandardMaterial;
        const currentColor = new THREE.Color(currentCostume.hairColor);
        const nextColor = new THREE.Color(nextCostume.hairColor);
        mat.color.copy(currentColor.clone().lerp(nextColor, transitionProgress));
      }
    }

    // Update arms and hands
    if (leftArmRef.current) {
      const armMesh = leftArmRef.current.children[0] as THREE.Mesh;
      const handMesh = leftArmRef.current.children[1] as THREE.Mesh;
      if (armMesh) {
        const mat = armMesh.material as THREE.MeshStandardMaterial;
        const currentColor = new THREE.Color(currentCostume.armColor);
        const nextColor = new THREE.Color(nextCostume.armColor);
        mat.color.copy(currentColor.clone().lerp(nextColor, transitionProgress));
      }
      if (handMesh) {
        const mat = handMesh.material as THREE.MeshStandardMaterial;
        const currentColor = new THREE.Color(currentCostume.handColor);
        const nextColor = new THREE.Color(nextCostume.handColor);
        mat.color.copy(currentColor.clone().lerp(nextColor, transitionProgress));
      }
    }
    if (rightArmRef.current) {
      const armMesh = rightArmRef.current.children[0] as THREE.Mesh;
      const handMesh = rightArmRef.current.children[1] as THREE.Mesh;
      if (armMesh) {
        const mat = armMesh.material as THREE.MeshStandardMaterial;
        const currentColor = new THREE.Color(currentCostume.armColor);
        const nextColor = new THREE.Color(nextCostume.armColor);
        mat.color.copy(currentColor.clone().lerp(nextColor, transitionProgress));
      }
      if (handMesh) {
        const mat = handMesh.material as THREE.MeshStandardMaterial;
        const currentColor = new THREE.Color(currentCostume.handColor);
        const nextColor = new THREE.Color(nextCostume.handColor);
        mat.color.copy(currentColor.clone().lerp(nextColor, transitionProgress));
      }
    }

    // Update legs
    if (leftLegRef.current) {
      const mat = leftLegRef.current.material as THREE.MeshStandardMaterial;
      const currentColor = new THREE.Color(currentCostume.legColor);
      const nextColor = new THREE.Color(nextCostume.legColor);
      mat.color.copy(currentColor.clone().lerp(nextColor, transitionProgress));
    }
    if (rightLegRef.current) {
      const mat = rightLegRef.current.material as THREE.MeshStandardMaterial;
      const currentColor = new THREE.Color(currentCostume.legColor);
      const nextColor = new THREE.Color(nextCostume.legColor);
      mat.color.copy(currentColor.clone().lerp(nextColor, transitionProgress));
    }

    // Update chair
    if (chairSeatRef.current) {
      const mat = chairSeatRef.current.material as THREE.MeshStandardMaterial;
      const currentColor = new THREE.Color(currentCostume.chairSeatColor);
      const nextColor = new THREE.Color(nextCostume.chairSeatColor);
      mat.color.copy(currentColor.clone().lerp(nextColor, transitionProgress));
    }
    if (chairBackRef.current) {
      const mat = chairBackRef.current.material as THREE.MeshStandardMaterial;
      const currentColor = new THREE.Color(currentCostume.chairBackColor);
      const nextColor = new THREE.Color(nextCostume.chairBackColor);
      mat.color.copy(currentColor.clone().lerp(nextColor, transitionProgress));
    }
    if (chairBaseRef.current) {
      const mat = chairBaseRef.current.material as THREE.MeshStandardMaterial;
      const currentColor = new THREE.Color(currentCostume.chairBaseColor);
      const nextColor = new THREE.Color(nextCostume.chairBaseColor);
      mat.color.copy(currentColor.clone().lerp(nextColor, transitionProgress));
    }
    if (chairPoleRef.current) {
      const mat = chairPoleRef.current.material as THREE.MeshStandardMaterial;
      const currentColor = new THREE.Color(currentCostume.chairPoleColor);
      const nextColor = new THREE.Color(nextCostume.chairPoleColor);
      mat.color.copy(currentColor.clone().lerp(nextColor, transitionProgress));
    }

    // Update desk
    if (deskRef.current) {
      const mat = deskRef.current.material as THREE.MeshStandardMaterial;
      const currentColor = new THREE.Color(currentCostume.deskColor);
      const nextColor = new THREE.Color(nextCostume.deskColor);
      mat.color.copy(currentColor.clone().lerp(nextColor, transitionProgress));
    }
    if (deskLeg1Ref.current) {
      const mat = deskLeg1Ref.current.material as THREE.MeshStandardMaterial;
      const currentColor = new THREE.Color(currentCostume.deskLegColor);
      const nextColor = new THREE.Color(nextCostume.deskLegColor);
      mat.color.copy(currentColor.clone().lerp(nextColor, transitionProgress));
    }
    if (deskLeg2Ref.current) {
      const mat = deskLeg2Ref.current.material as THREE.MeshStandardMaterial;
      const currentColor = new THREE.Color(currentCostume.deskLegColor);
      const nextColor = new THREE.Color(nextCostume.deskLegColor);
      mat.color.copy(currentColor.clone().lerp(nextColor, transitionProgress));
    }

    // Update laptop
    if (laptopBaseRef.current) {
      const mat = laptopBaseRef.current.material as THREE.MeshStandardMaterial;
      const currentColor = new THREE.Color(currentCostume.laptopBaseColor);
      const nextColor = new THREE.Color(nextCostume.laptopBaseColor);
      mat.color.copy(currentColor.clone().lerp(nextColor, transitionProgress));
    }
    if (laptopScreenRef.current) {
      const mat = laptopScreenRef.current.material as THREE.MeshBasicMaterial;
      const currentColor = new THREE.Color(currentCostume.laptopScreenColor);
      const nextColor = new THREE.Color(nextCostume.laptopScreenColor);
      mat.color.copy(currentColor.clone().lerp(nextColor, transitionProgress));
    }

    if (activeStation === 'overview') {
      // ── OVERVIEW: a cheerful seated dance ──
      if (headRef.current) {
        headRef.current.position.y = 1.65 + Math.sin(danceBeat * 2) * 0.035;
        headRef.current.rotation.y = Math.sin(t * 3.5) * 0.24;
        headRef.current.rotation.x = Math.sin(danceBeat) * 0.06;
        headRef.current.rotation.z = Math.sin(danceBeat) * 0.07;
      }
      if (torsoRef.current) {
        torsoRef.current.position.y = 0.95 + Math.abs(Math.sin(danceBeat)) * 0.025;
        torsoRef.current.rotation.y = Math.sin(t * 3.5) * 0.14;
        torsoRef.current.rotation.z = Math.cos(danceBeat) * 0.06;
      }
      // Alternate arm pumps to give the avatar a visible dance rhythm.
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = -Math.PI / 2.4 + Math.sin(danceBeat) * 0.42;
        rightArmRef.current.rotation.z = -0.2 + Math.cos(danceBeat) * 0.28;
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = -Math.PI / 2.4 + Math.sin(danceBeat + Math.PI) * 0.42;
        leftArmRef.current.rotation.z = 0.2 + Math.cos(danceBeat + Math.PI) * 0.28;
      }
      if (leftLegRef.current) {
        leftLegRef.current.rotation.z = Math.sin(danceBeat) * 0.12;
      }
      if (rightLegRef.current) {
        rightLegRef.current.rotation.z = Math.sin(danceBeat + Math.PI) * 0.12;
      }

    } else if (activeStation === 'custom-chatbots' || activeStation === 'ai-integration') {
      // ── AI DESK: fast typing + head nod ──
      if (headRef.current) {
        headRef.current.position.y = 1.65 + Math.sin(t * 2) * 0.012;
        headRef.current.rotation.x = -0.12 + Math.sin(t * 1.4) * 0.04;
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, delta * 3);
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = -Math.PI / 2.5 + Math.sin(t * 9) * 0.06;
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.1, delta * 4);
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = -Math.PI / 2.5 + Math.cos(t * 9) * 0.06;
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.1, delta * 4);
      }

    } else if (activeStation === 'ai-automation') {
      // ── AUTOMATION: thinking pose, slow head tilt ──
      if (headRef.current) {
        headRef.current.position.y = 1.65 + Math.sin(t * 1.5) * 0.015;
        headRef.current.rotation.z = Math.sin(t * 0.8) * 0.1; // tilt
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, delta * 2);
      }
      // Right hand on chin (thinking)
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -Math.PI / 1.6, delta * 3);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, 0.5, delta * 3);
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -Math.PI / 2.8, delta * 3);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.15, delta * 3);
      }

    } else if (activeStation === 'web-development') {
      // ── WEB DEV: excited typing, head bobbing ──
      if (headRef.current) {
        headRef.current.position.y = 1.65 + Math.abs(Math.sin(t * 4)) * 0.02;
        headRef.current.rotation.x = -0.08;
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, delta * 3);
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = -Math.PI / 2.4 + Math.sin(t * 11) * 0.08;
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.12, delta * 5);
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = -Math.PI / 2.4 + Math.cos(t * 11) * 0.08;
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.12, delta * 5);
      }

    } else if (activeStation === 'paper-assignments') {
      // ── ACADEMIC: slow scholarly writing ──
      if (headRef.current) {
        headRef.current.position.y = 1.65 + Math.sin(t * 1.0) * 0.01;
        headRef.current.rotation.x = -0.22; // Looking down at paper
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, delta * 2);
      }
      if (rightArmRef.current) {
        // Writing motion — slow arc
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -Math.PI / 2.2, delta * 2);
        rightArmRef.current.rotation.z = Math.sin(t * 2) * 0.18;
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -Math.PI / 2.8, delta * 2);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.2, delta * 2);
      }

    } else if (activeStation === 'content-writing') {
      // ── CONTENT: enthusiastic pointing at board ──
      if (headRef.current) {
        headRef.current.position.y = 1.65 + Math.sin(t * 2.2) * 0.014;
        headRef.current.rotation.x = -0.15;
        headRef.current.rotation.y = Math.sin(t * 0.9) * 0.12;
      }
      if (rightArmRef.current) {
        // Point forward/up at board
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -Math.PI / 1.5, delta * 3);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.3, delta * 3);
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -Math.PI / 2.6, delta * 3);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.2, delta * 3);
      }
    }
  });

  const costume = COSTUMES[COSTUME_KEYS[currentCostumeIndex]];

  return (
    <group position={[0, 0, 0]}>
      {/* Central Command Desk */}
      <mesh ref={deskRef} position={[0, 0.72, 0.4]} receiveShadow castShadow>
        <boxGeometry args={[1.8, 0.06, 0.8]} />
        <meshStandardMaterial color={costume.deskColor} roughness={0.3} metalness={0.6} />
      </mesh>
      <mesh ref={deskLeg1Ref} position={[-0.8, 0.36, 0.4]} castShadow>
        <boxGeometry args={[0.06, 0.72, 0.7]} />
        <meshStandardMaterial color={costume.deskLegColor} metalness={0.8} />
      </mesh>
      <mesh ref={deskLeg2Ref} position={[0.8, 0.36, 0.4]} castShadow>
        <boxGeometry args={[0.06, 0.72, 0.7]} />
        <meshStandardMaterial color={costume.deskLegColor} metalness={0.8} />
      </mesh>

      {/* Command Laptop */}
      <group position={[0, 0.76, 0.4]}>
        <mesh ref={laptopBaseRef} castShadow>
          <boxGeometry args={[0.42, 0.015, 0.28]} />
          <meshStandardMaterial color={costume.laptopBaseColor} metalness={0.8} />
        </mesh>
        <mesh position={[0, 0.15, -0.13]} rotation={[-0.2, 0, 0]}>
          <boxGeometry args={[0.42, 0.26, 0.015]} />
          <meshStandardMaterial color={costume.laptopBaseColor} metalness={0.5} />
        </mesh>
        <mesh ref={laptopScreenRef} position={[0, 0.15, -0.12]} rotation={[-0.2, 0, 0]}>
          <planeGeometry args={[0.39, 0.23]} />
          <meshBasicMaterial color={costume.laptopScreenColor} />
        </mesh>
      </group>

      {/* Ergonomic Swivel Chair + Character */}
      <group ref={chairGroupRef} position={[0, 0, -0.2]}>
        {/* Chair Base */}
        <mesh ref={chairBaseRef} position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.04, 16]} />
          <meshStandardMaterial color={costume.chairBaseColor} metalness={0.9} />
        </mesh>
        <mesh ref={chairPoleRef} position={[0, 0.26, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.32, 16]} />
          <meshStandardMaterial color={costume.chairPoleColor} metalness={0.9} />
        </mesh>
        <mesh ref={chairSeatRef} position={[0, 0.44, 0]} castShadow>
          <boxGeometry args={[0.55, 0.08, 0.52]} />
          <meshStandardMaterial color={costume.chairSeatColor} roughness={0.4} />
        </mesh>
        <mesh ref={chairBackRef} position={[0, 0.88, -0.24]} rotation={[0.08, 0, 0]} castShadow>
          <boxGeometry args={[0.5, 0.75, 0.08]} />
          <meshStandardMaterial color={costume.chairBackColor} roughness={0.4} />
        </mesh>

        {/* Torso with emissive glow for visibility on black background */}
        <mesh ref={torsoRef} position={[0, 0.95, 0]} castShadow>
          <boxGeometry args={[0.42, 0.55, 0.28]} />
          <meshStandardMaterial
            color={costume.torsoColor}
            roughness={0.6}
            emissive={costume.torsoEmissive}
            emissiveIntensity={costume.torsoEmissiveIntensity}
          />
        </mesh>

        {/* Head group */}
        <group ref={headRef} position={[0, 1.45, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.16, 24, 24]} />
            <meshStandardMaterial color={costume.headColor} roughness={0.6} />
          </mesh>
          {/* Hair */}
          <mesh position={[0, 0.08, -0.04]}>
            <sphereGeometry args={[0.165, 16, 16]} />
            <meshStandardMaterial color={costume.hairColor} roughness={0.9} />
          </mesh>
          {/* Eyes */}
          <mesh position={[-0.055, 0.0, 0.14]}>
            <sphereGeometry args={[0.025, 10, 10]} />
            <meshBasicMaterial color="#0f172a" />
          </mesh>
          <mesh position={[0.055, 0.0, 0.14]}>
            <sphereGeometry args={[0.025, 10, 10]} />
            <meshBasicMaterial color="#0f172a" />
          </mesh>
          {/* Cyber Glasses - emissive for visibility */}
          <mesh ref={glassesRef} position={[0, 0.02, 0.145]}>
            <boxGeometry args={[0.26, 0.055, 0.04]} />
            <meshBasicMaterial color={costume.glassesColor} />
          </mesh>
          <pointLight ref={pointLightRef} position={[0, 0.02, 0.22]} color={costume.pointLightColor} intensity={1.2} distance={1.5} />
          {/* Smile */}
          <mesh position={[0, -0.055, 0.145]} rotation={[0, 0, 0]}>
            <boxGeometry args={[0.08, 0.018, 0.02]} />
            <meshBasicMaterial color="#0f172a" />
          </mesh>
        </group>

        {/* Left Arm */}
        <group ref={leftArmRef} position={[-0.26, 1.15, 0]}>
          <mesh position={[0, -0.2, 0.1]} rotation={[-Math.PI / 3, 0, 0]} castShadow>
            <cylinderGeometry args={[0.05, 0.045, 0.38, 12]} />
            <meshStandardMaterial color={costume.armColor} />
          </mesh>
          <mesh position={[0, -0.36, 0.24]}>
            <sphereGeometry args={[0.05, 12, 12]} />
            <meshStandardMaterial color={costume.handColor} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group ref={rightArmRef} position={[0.26, 1.15, 0]}>
          <mesh position={[0, -0.2, 0.1]} rotation={[-Math.PI / 3, 0, 0]} castShadow>
            <cylinderGeometry args={[0.05, 0.045, 0.38, 12]} />
            <meshStandardMaterial color={costume.armColor} />
          </mesh>
          <mesh position={[0, -0.36, 0.24]}>
            <sphereGeometry args={[0.05, 12, 12]} />
            <meshStandardMaterial color={costume.handColor} />
          </mesh>
        </group>

        {/* Legs */}
        <mesh ref={leftLegRef} position={[-0.14, 0.44, 0.2]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.055, 0.42, 12]} />
          <meshStandardMaterial color={costume.legColor} />
        </mesh>
        <mesh ref={rightLegRef} position={[0.14, 0.44, 0.2]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.055, 0.42, 12]} />
          <meshStandardMaterial color={costume.legColor} />
        </mesh>
      </group>
    </group>
  );
}