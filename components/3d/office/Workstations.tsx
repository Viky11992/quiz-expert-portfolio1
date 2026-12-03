'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Text } from '@react-three/drei';
import * as THREE from 'three';
import { sound } from '@/lib/audio';

interface WorkstationsProps {
  activeStation: string;
  onSelectStation: (stationId: string) => void;
}

// Shared desk + frame builder
function Desk({
  color,
  isActive,
  accentColor,
}: {
  color: string;
  isActive: boolean;
  accentColor: string;
}) {
  return (
    <>
      <mesh position={[0, 0.72, 0]} receiveShadow castShadow>
        <boxGeometry args={[1.7, 0.06, 0.85]} />
        <meshStandardMaterial color={isActive ? accentColor : color} roughness={0.25} metalness={0.5} />
      </mesh>
      <mesh position={[-0.75, 0.36, 0]} castShadow>
        <boxGeometry args={[0.06, 0.72, 0.75]} />
        <meshStandardMaterial color="#0f172a" metalness={0.8} />
      </mesh>
      <mesh position={[0.75, 0.36, 0]} castShadow>
        <boxGeometry args={[0.06, 0.72, 0.75]} />
        <meshStandardMaterial color="#0f172a" metalness={0.8} />
      </mesh>
    </>
  );
}

// Label billboard helper
function StationLabel({
  position,
  text,
  color,
  activeColor,
  isActive,
  hovered,
}: {
  position: [number, number, number];
  text: string;
  color: string;
  activeColor: string;
  isActive: boolean;
  hovered: boolean;
}) {
  const lit = isActive || hovered;
  return (
    <Billboard position={position}>
      <mesh position={[0, 0, -0.01]}>
        <planeGeometry args={[2.6, 0.52]} />
        <meshBasicMaterial color="#030712" transparent opacity={0.92} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.PlaneGeometry(2.6, 0.52)]} />
        <lineBasicMaterial color={lit ? activeColor : color} />
      </lineSegments>
      <Text
        fontSize={0.19}
        color={lit ? activeColor : '#e2e8f0'}
        anchorX="center"
        anchorY="middle"
      >
        {text}
      </Text>
    </Billboard>
  );
}

export function Workstations({ activeStation, onSelectStation }: WorkstationsProps) {
  return (
    <group>
      <ChatbotWorkstation
        isActive={activeStation === 'custom-chatbots' || activeStation === 'ai-integration'}
        onSelect={() => onSelectStation('custom-chatbots')}
      />
      <AutomationWorkstation
        isActive={activeStation === 'ai-automation'}
        onSelect={() => onSelectStation('ai-automation')}
      />
      <WebDevWorkstation
        isActive={activeStation === 'web-development'}
        onSelect={() => onSelectStation('web-development')}
      />
      <AcademicWorkstation
        isActive={activeStation === 'paper-assignments'}
        onSelect={() => onSelectStation('paper-assignments')}
      />
      <ContentWorkstation
        isActive={activeStation === 'content-writing'}
        onSelect={() => onSelectStation('content-writing')}
      />
    </group>
  );
}

// =========================================================================
// STATION 1 — AI Chatbot Lab  (Front-Right: [3.4, 0, 1.2])
//   Desk objects: dual monitors, floating neural-net orb, keyboard, chat bubbles
// =========================================================================
function ChatbotWorkstation({ isActive, onSelect }: { isActive: boolean; onSelect: () => void }) {
  const [hovered, setHovered] = useState(false);
  const orbRef = useRef<THREE.Mesh>(null);
  const bubble1Ref = useRef<THREE.Mesh>(null);
  const bubble2Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (orbRef.current) {
      orbRef.current.rotation.y += delta * 1.4;
      orbRef.current.rotation.x += delta * 0.6;
      orbRef.current.position.y = 1.42 + Math.sin(t * 2.8) * 0.06;
    }
    if (bubble1Ref.current) {
      bubble1Ref.current.position.y = 1.6 + Math.sin(t * 2 + 0) * 0.06;
      bubble1Ref.current.position.x = 0.6 + Math.sin(t * 1.2) * 0.03;
    }
    if (bubble2Ref.current) {
      bubble2Ref.current.position.y = 1.8 + Math.sin(t * 2 + 1.2) * 0.07;
      bubble2Ref.current.position.x = 0.4 + Math.sin(t * 1.5 + 1) * 0.03;
    }
  });

  const handlers = {
    onClick: (e: any) => { e.stopPropagation(); sound.playClick(); onSelect(); },
    onPointerEnter: (e: any) => { e.stopPropagation(); setHovered(true); sound.playHover(); document.body.style.cursor = 'pointer'; },
    onPointerLeave: (e: any) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = 'auto'; },
  };

  return (
    <group position={[3.4, 0, 1.2]} rotation={[0, -Math.PI / 4, 0]} {...handlers}>
      <Desk color="#1e293b" accentColor="#0c4a6e" isActive={isActive} />

      {/* Dual vertical coding monitors */}
      <group position={[-0.3, 0.75, -0.18]}>
        <mesh position={[0, 0.44, 0]} castShadow>
          <boxGeometry args={[0.42, 0.75, 0.03]} />
          <meshStandardMaterial color="#020617" />
        </mesh>
        {/* Chat UI lines on screen */}
        {[0, 0.12, 0.24, 0.36].map((y, i) => (
          <mesh key={i} position={[i % 2 === 0 ? -0.05 : 0.04, 0.26 + y, 0.022]}>
            <boxGeometry args={[i % 2 === 0 ? 0.22 : 0.18, 0.06, 0.001]} />
            <meshBasicMaterial color={i % 2 === 0 ? '#06b6d4' : '#6366f1'} />
          </mesh>
        ))}
      </group>
      <group position={[0.3, 0.75, -0.18]} rotation={[0, -0.18, 0]}>
        <mesh position={[0, 0.44, 0]} castShadow>
          <boxGeometry args={[0.42, 0.75, 0.03]} />
          <meshStandardMaterial color="#020617" />
        </mesh>
        <mesh position={[0, 0.44, 0.02]}>
          <planeGeometry args={[0.38, 0.7]} />
          <meshBasicMaterial color="#0d1b2a" />
        </mesh>
        {/* Code lines */}
        {[0.1, 0.2, 0.3, 0.42, 0.52, 0.62].map((y, i) => (
          <mesh key={i} position={[-0.06, 0.1 + y, 0.025]}>
            <boxGeometry args={[0.1 + (i % 3) * 0.06, 0.018, 0.001]} />
            <meshBasicMaterial color={['#06b6d4', '#10b981', '#f59e0b'][i % 3]} />
          </mesh>
        ))}
      </group>

      {/* Keyboard */}
      <mesh position={[0, 0.763, 0.18]} castShadow>
        <boxGeometry args={[0.46, 0.022, 0.16]} />
        <meshStandardMaterial color="#0f172a" roughness={0.4} />
      </mesh>

      {/* Floating Neural Orb */}
      <mesh ref={orbRef} position={[0, 1.42, 0.12]}>
        <icosahedronGeometry args={[0.16, 1]} />
        <meshStandardMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={isActive ? 3.5 : 1.8}
          wireframe
        />
      </mesh>
      <pointLight position={[0, 1.42, 0.12]} color="#06b6d4" intensity={isActive ? 2.5 : 1.2} distance={3} />

      {/* Floating chat bubbles */}
      <mesh ref={bubble1Ref} position={[0.6, 1.6, 0.1]}>
        <sphereGeometry args={[0.07, 10, 10]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.5} />
      </mesh>
      <mesh ref={bubble2Ref} position={[0.4, 1.8, 0.1]}>
        <sphereGeometry args={[0.05, 10, 10]} />
        <meshBasicMaterial color="#6366f1" transparent opacity={0.4} />
      </mesh>

      <StationLabel
        position={[0, 2.05, 0]}
        text="AI Chatbots & Integration"
        color="#0284c7"
        activeColor="#38bdf8"
        isActive={isActive}
        hovered={hovered}
      />
    </group>
  );
}

// =========================================================================
// STATION 2 — AI Automation Server Rack  (Back-Right: [3.4, 0, -2.8])
//   Desk objects: server tower, animated pipeline nodes, circuit board, LEDs
// =========================================================================
function AutomationWorkstation({ isActive, onSelect }: { isActive: boolean; onSelect: () => void }) {
  const [hovered, setHovered] = useState(false);
  const pipeRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (pipeRef.current) {
      pipeRef.current.children.forEach((child, i) => {
        const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
        const phase = (t * 2 + i * 0.4) % 2;
        mat.color.setRGB(phase < 1 ? phase : 2 - phase, 0.1, 0.5);
      });
    }
  });

  const handlers = {
    onClick: (e: any) => { e.stopPropagation(); sound.playClick(); onSelect(); },
    onPointerEnter: (e: any) => { e.stopPropagation(); setHovered(true); sound.playHover(); document.body.style.cursor = 'pointer'; },
    onPointerLeave: (e: any) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = 'auto'; },
  };

  return (
    <group position={[3.4, 0, -2.8]} rotation={[0, -Math.PI / 3, 0]} {...handlers}>
      {/* Server Tower */}
      <mesh position={[0, 1.1, 0]} castShadow>
        <boxGeometry args={[0.9, 2.2, 0.7]} />
        <meshStandardMaterial color={isActive ? '#371b58' : '#0f172a'} metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Server rack LED rows */}
      {[0.4, 0.7, 1.0, 1.3, 1.6, 1.9].map((y, idx) => (
        <group key={idx} position={[0, y, 0.36]}>
          <mesh>
            <boxGeometry args={[0.75, 0.14, 0.02]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          {[-0.28, -0.1, 0.1, 0.28].map((x, j) => (
            <mesh key={j} position={[x, 0, 0.016]}>
              <sphereGeometry args={[0.018, 8, 8]} />
              <meshBasicMaterial color={['#10b981', '#ec4899', '#38bdf8', '#f59e0b'][j]} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Animated pipeline nodes (n8n style) */}
      <group ref={pipeRef} position={[0.6, 1.0, 0.1]}>
        {[0, 0.3, 0.6, 0.9, 1.2].map((y, i) => (
          <mesh key={i} position={[0, y, 0]}>
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshBasicMaterial color="#ec4899" />
          </mesh>
        ))}
      </group>

      {/* Circuit board flat on desk side */}
      <mesh position={[-0.5, 0.78, 0.1]} rotation={[-Math.PI / 2, 0, 0.2]}>
        <planeGeometry args={[0.35, 0.25]} />
        <meshStandardMaterial color="#064e3b" roughness={0.4} metalness={0.6} />
      </mesh>
      {/* Circuit traces */}
      {[0, 0.06, 0.12].map((x, i) => (
        <mesh key={i} position={[-0.52 + x * 0.5, 0.782, 0.08]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.004, 0.2]} />
          <meshBasicMaterial color="#10b981" />
        </mesh>
      ))}

      <pointLight position={[0, 1.5, 0.6]} color="#ec4899" intensity={isActive ? 3 : 1.5} distance={4} />

      <StationLabel
        position={[0, 2.65, 0]}
        text="AI Automation & n8n Hub"
        color="#be185d"
        activeColor="#f472b6"
        isActive={isActive}
        hovered={hovered}
      />
    </group>
  );
}

// =========================================================================
// STATION 3 — Full-Stack Web Dev Rig  (Front-Left: [-3.4, 0, 1.2])
//   Desk objects: ultrawide monitor w/ browser chrome, React logo, deploy rocket, keyboard
// =========================================================================
function WebDevWorkstation({ isActive, onSelect }: { isActive: boolean; onSelect: () => void }) {
  const [hovered, setHovered] = useState(false);
  const rocketRef = useRef<THREE.Group>(null);
  const reactRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (rocketRef.current) {
      rocketRef.current.position.y = 1.5 + Math.sin(t * 2.5) * 0.08;
      rocketRef.current.rotation.z = Math.sin(t * 1.5) * 0.08;
    }
    if (reactRef.current) {
      reactRef.current.rotation.y += delta * 1.5;
    }
  });

  const handlers = {
    onClick: (e: any) => { e.stopPropagation(); sound.playClick(); onSelect(); },
    onPointerEnter: (e: any) => { e.stopPropagation(); setHovered(true); sound.playHover(); document.body.style.cursor = 'pointer'; },
    onPointerLeave: (e: any) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = 'auto'; },
  };

  return (
    <group position={[-3.4, 0, 1.2]} rotation={[0, Math.PI / 4, 0]} {...handlers}>
      <Desk color="#1e293b" accentColor="#1e1b4b" isActive={isActive} />

      {/* Ultrawide monitor */}
      <group position={[0, 0.75, -0.18]}>
        <mesh position={[0, 0.15, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.05, 0.3, 16]} />
          <meshStandardMaterial color="#334155" metalness={0.9} />
        </mesh>
        <mesh position={[0, 0.44, 0]} castShadow>
          <boxGeometry args={[1.32, 0.52, 0.04]} />
          <meshStandardMaterial color="#020617" />
        </mesh>

        {/* Browser chrome bar */}
        <mesh position={[0, 0.665, 0.025]}>
          <planeGeometry args={[1.26, 0.07]} />
          <meshBasicMaterial color="#1e293b" />
        </mesh>
        {/* URL bar */}
        <mesh position={[0.08, 0.665, 0.026]}>
          <planeGeometry args={[0.7, 0.04]} />
          <meshBasicMaterial color="#0f172a" />
        </mesh>
        {/* Browser dots */}
        {[-0.56, -0.52, -0.48].map((x, i) => (
          <mesh key={i} position={[x, 0.665, 0.027]}>
            <circleGeometry args={[0.012, 8]} />
            <meshBasicMaterial color={['#ef4444', '#f59e0b', '#10b981'][i]} />
          </mesh>
        ))}

        {/* Page content on screen */}
        <mesh position={[0, 0.38, 0.026]}>
          <planeGeometry args={[1.25, 0.46]} />
          <meshBasicMaterial color="#0d1117" />
        </mesh>
        {/* Nav bar */}
        <mesh position={[0, 0.59, 0.027]}>
          <planeGeometry args={[1.25, 0.06]} />
          <meshBasicMaterial color="#3b82f6" />
        </mesh>
        {/* Content blocks */}
        {[0, 0.1, 0.2].map((y, i) => (
          <mesh key={i} position={[-0.3 + i * 0.3, 0.37, 0.027]}>
            <planeGeometry args={[0.24, 0.26]} />
            <meshBasicMaterial color={['#1e3a5f', '#1a2744', '#14213d'][i]} />
          </mesh>
        ))}
      </group>

      {/* Mechanical keyboard */}
      <mesh position={[0, 0.763, 0.2]} castShadow>
        <boxGeometry args={[0.52, 0.022, 0.18]} />
        <meshStandardMaterial color="#0f172a" roughness={0.3} />
      </mesh>
      <pointLight position={[0, 0.8, 0.2]} color="#3b82f6" intensity={1.0} distance={2} />

      {/* Floating React-logo-style spinning ring */}
      <mesh ref={reactRef} position={[-0.55, 1.5, 0.1]}>
        <torusGeometry args={[0.12, 0.025, 8, 24]} />
        <meshBasicMaterial color="#61dafb" />
      </mesh>

      {/* Deploy rocket */}
      <group ref={rocketRef} position={[0.55, 1.5, 0.1]}>
        {/* Body */}
        <mesh>
          <coneGeometry args={[0.055, 0.2, 8]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.4} />
        </mesh>
        {/* Flame */}
        <mesh position={[0, -0.14, 0]}>
          <coneGeometry args={[0.04, 0.1, 8]} />
          <meshBasicMaterial color="#f97316" />
        </mesh>
        <pointLight position={[0, -0.18, 0]} color="#f97316" intensity={1.5} distance={1.5} />
      </group>

      <pointLight position={[0, 1.5, 0.3]} color="#3b82f6" intensity={isActive ? 2 : 0.8} distance={4} />

      <StationLabel
        position={[0, 1.95, 0]}
        text="Full-Stack Web Dev Rig"
        color="#2563eb"
        activeColor="#93c5fd"
        isActive={isActive}
        hovered={hovered}
      />
    </group>
  );
}

// =========================================================================
// STATION 4 — Academic & Paper Wing  (Back-Left: [-3.4, 0, -2.8])
//   Desk objects: stacked books, manuscript, pen, banker lamp, degree scroll
// =========================================================================
function AcademicWorkstation({ isActive, onSelect }: { isActive: boolean; onSelect: () => void }) {
  const [hovered, setHovered] = useState(false);
  const penRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (penRef.current) {
      penRef.current.rotation.z = -0.3 + Math.sin(t * 2.5) * 0.15;
      penRef.current.position.y = 0.82 + Math.sin(t * 2.5) * 0.012;
    }
  });

  const handlers = {
    onClick: (e: any) => { e.stopPropagation(); sound.playClick(); onSelect(); },
    onPointerEnter: (e: any) => { e.stopPropagation(); setHovered(true); sound.playHover(); document.body.style.cursor = 'pointer'; },
    onPointerLeave: (e: any) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = 'auto'; },
  };

  return (
    <group position={[-3.4, 0, -2.8]} rotation={[0, Math.PI / 3, 0]} {...handlers}>
      {/* Walnut wooden desk */}
      <mesh position={[0, 0.72, 0]} receiveShadow castShadow>
        <boxGeometry args={[1.7, 0.06, 0.85]} />
        <meshStandardMaterial color={isActive ? '#78350f' : '#451a03'} roughness={0.3} metalness={0.1} />
      </mesh>
      <mesh position={[-0.6, 0.36, 0]} castShadow>
        <boxGeometry args={[0.35, 0.72, 0.75]} />
        <meshStandardMaterial color="#2d1305" />
      </mesh>
      <mesh position={[0.6, 0.36, 0]} castShadow>
        <boxGeometry args={[0.35, 0.72, 0.75]} />
        <meshStandardMaterial color="#2d1305" />
      </mesh>

      {/* Stacked textbooks */}
      {[
        { y: 0.78, h: 0.09, rot: 0, color: '#064e3b', w: 0.32, d: 0.24 },
        { y: 0.87, h: 0.07, rot: 0.1, color: '#1e3a8a', w: 0.30, d: 0.22 },
        { y: 0.95, h: 0.06, rot: -0.12, color: '#7c2d12', w: 0.28, d: 0.20 },
        { y: 1.02, h: 0.05, rot: 0.06, color: '#365314', w: 0.26, d: 0.19 },
      ].map((b, i) => (
        <mesh key={i} position={[-0.38, b.y, 0.0]} rotation={[0, b.rot, 0]} castShadow>
          <boxGeometry args={[b.w, b.h, b.d]} />
          <meshStandardMaterial color={b.color} roughness={0.7} />
        </mesh>
      ))}

      {/* Open manuscript (white paper) */}
      <mesh position={[0.08, 0.758, 0.06]} rotation={[-Math.PI / 2, 0, 0.04]} castShadow>
        <planeGeometry args={[0.38, 0.28]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.9} />
      </mesh>
      {/* Text lines on paper */}
      {[0, 0.045, 0.09, 0.135].map((y, i) => (
        <mesh key={i} position={[0.08 + (i % 2 === 0 ? -0.03 : 0.03), 0.761, 0.06 - 0.05 + y]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.26, 0.012]} />
          <meshBasicMaterial color="#94a3b8" transparent opacity={0.6} />
        </mesh>
      ))}

      {/* APA citation badge */}
      <mesh position={[0.3, 0.76, -0.22]} rotation={[-Math.PI / 2, 0, -0.1]}>
        <planeGeometry args={[0.18, 0.12]} />
        <meshStandardMaterial color="#1e3a8a" roughness={0.4} />
      </mesh>

      {/* Animated writing pen */}
      <mesh ref={penRef} position={[0.08, 0.82, 0.1]} rotation={[0, 0, -0.3]}>
        <cylinderGeometry args={[0.008, 0.005, 0.22, 8]} />
        <meshStandardMaterial color="#d4a017" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Banker lamp */}
      <group position={[0.56, 0.75, -0.22]}>
        <mesh>
          <cylinderGeometry args={[0.07, 0.07, 0.03, 16]} />
          <meshStandardMaterial color="#d97706" metalness={0.8} />
        </mesh>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.44, 12]} />
          <meshStandardMaterial color="#d97706" metalness={0.8} />
        </mesh>
        <mesh position={[0, 0.42, 0.07]} rotation={[0.4, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.18, 16]} />
          <meshStandardMaterial color="#047857" roughness={0.2} metalness={0.4} />
        </mesh>
        <pointLight position={[0, 0.38, 0.1]} color="#f59e0b" intensity={isActive ? 4 : 2.5} distance={4.5} />
      </group>

      <StationLabel
        position={[0, 1.95, 0]}
        text="Academic & Paper Wing"
        color="#d97706"
        activeColor="#fde68a"
        isActive={isActive}
        hovered={hovered}
      />
    </group>
  );
}

// =========================================================================
// STATION 5 — Content Writing & Quiz Hub  (Back-Center: [0, 0, -3.8])
//   Moved slightly forward so it's visible. Objects: big board, quiz cards, quill, trophy
// =========================================================================
function ContentWorkstation({ isActive, onSelect }: { isActive: boolean; onSelect: () => void }) {
  const [hovered, setHovered] = useState(false);
  const trophyRef = useRef<THREE.Group>(null);
  const cardRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (trophyRef.current) {
      trophyRef.current.rotation.y += delta * 0.8;
      trophyRef.current.position.y = 0.86 + Math.sin(t * 2) * 0.03;
    }
    if (cardRef.current) {
      cardRef.current.rotation.z = Math.sin(t * 1.5) * 0.06;
    }
  });

  const handlers = {
    onClick: (e: any) => { e.stopPropagation(); sound.playClick(); onSelect(); },
    onPointerEnter: (e: any) => { e.stopPropagation(); setHovered(true); sound.playHover(); document.body.style.cursor = 'pointer'; },
    onPointerLeave: (e: any) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = 'auto'; },
  };

  return (
    <group position={[0, 0, -3.8]} {...handlers}>
      {/* Big interactive quiz scoreboard on wall */}
      <mesh position={[0, 2.9, -1.55]} castShadow>
        <boxGeometry args={[2.6, 1.5, 0.06]} />
        <meshStandardMaterial color="#020617" roughness={0.2} />
      </mesh>
      {/* Green board surface */}
      <mesh position={[0, 2.9, -1.52]}>
        <planeGeometry args={[2.5, 1.38]} />
        <meshBasicMaterial color={isActive ? '#065f46' : '#042f26'} />
      </mesh>

      {/* Quiz Q&A lines on board */}
      {['Q1  What is RAG?', 'Q2  Define Next.js SSR', 'Q3  APA 7th citation?'].map((line, i) => (
        <group key={i} position={[-0.9, 3.2 - i * 0.3, -1.51]}>
          <mesh>
            <planeGeometry args={[1.8, 0.07]} />
            <meshBasicMaterial color="#10b981" transparent opacity={0.25} />
          </mesh>
        </group>
      ))}
      {/* Score badges */}
      {['100%', '98%', '95%'].map((score, i) => (
        <mesh key={i} position={[1.0, 3.2 - i * 0.3, -1.51]}>
          <planeGeometry args={[0.26, 0.1]} />
          <meshBasicMaterial color={i === 0 ? '#10b981' : i === 1 ? '#06b6d4' : '#f59e0b'} />
        </mesh>
      ))}

      <pointLight position={[0, 2.9, -1.1]} color="#10b981" intensity={isActive ? 3 : 1.5} distance={4} />

      {/* Writing desk table */}
      <mesh position={[0, 0.72, -0.55]} receiveShadow castShadow>
        <boxGeometry args={[1.6, 0.06, 0.82]} />
        <meshStandardMaterial color={isActive ? '#064e3b' : '#1e293b'} roughness={0.3} />
      </mesh>
      <mesh position={[-0.68, 0.36, -0.55]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.72, 12]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
      <mesh position={[0.68, 0.36, -0.55]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.72, 12]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>

      {/* Quiz cards on desk */}
      {[[-0.3, 0], [0, 0.04], [0.3, -0.02]].map(([x, rz], i) => (
        <mesh key={i} position={[x, 0.76, -0.55]} rotation={[-Math.PI / 2, 0, rz]}>
          <planeGeometry args={[0.2, 0.14]} />
          <meshStandardMaterial color={['#fef9c3', '#dbeafe', '#dcfce7'][i]} roughness={0.9} />
        </mesh>
      ))}

      {/* Animated quiz answer card */}
      <mesh ref={cardRef} position={[0, 0.77, -0.42]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.26, 0.18]} />
        <meshStandardMaterial color="#f0fdf4" roughness={0.9} />
      </mesh>

      {/* Spinning trophy */}
      <group ref={trophyRef} position={[0.6, 0.78, -0.55]}>
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.07, 0.04, 0.16, 12]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, 0.2, 0]}>
          <sphereGeometry args={[0.07, 10, 10]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.8} roughness={0.15} emissive="#f59e0b" emissiveIntensity={0.3} />
        </mesh>
        <pointLight position={[0, 0.25, 0]} color="#f59e0b" intensity={1.0} distance={1.5} />
      </group>

      {/* SEO/Content tablet */}
      <mesh position={[-0.5, 0.762, -0.55]} rotation={[-Math.PI / 2, 0, -0.1]} castShadow>
        <planeGeometry args={[0.28, 0.2]} />
        <meshBasicMaterial color="#10b981" />
      </mesh>

      <StationLabel
        position={[0, 4.1, -1.55]}
        text="Content Writing & Quizzes"
        color="#059669"
        activeColor="#a7f3d0"
        isActive={isActive}
        hovered={hovered}
      />
    </group>
  );
}
