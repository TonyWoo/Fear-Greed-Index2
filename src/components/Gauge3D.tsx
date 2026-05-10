import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { SENTIMENT_COLORS, SENTIMENT_BG, SENTIMENT_TEXT } from '../types';

interface Gauge3DProps {
  value: number;
  classification: string;
}

const SEGMENTS = [
  { start: 0, end: 24, color: '#ea3943' },
  { start: 25, end: 49, color: '#f7931a' },
  { start: 50, end: 50, color: '#f9d423' },
  { start: 51, end: 74, color: '#93c54b' },
  { start: 75, end: 100, color: '#3cb878' },
];

const R = 2.8;
const THICK = 0.2;
const S = Math.PI;
const E = 2 * Math.PI;
const N = 64;
const NL = R - 0.3;

function v2a(v: number) { return S + (v / 100) * (E - S); }

function ArcRing({ startV, endV, color, active }: { startV: number; endV: number; color: string; active: boolean }) {
  const a1 = v2a(startV);
  const a2 = v2a(endV);

  return (
    <mesh>
      <ringGeometry args={[R - THICK / 2, R + THICK / 2, N, 1, a1, a2 - a1]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={active ? 0.5 : 0.05}
        roughness={0.25}
        metalness={0.15}
        transparent
        opacity={active ? 1 : 0.35}
      />
    </mesh>
  );
}

function Ndl({ targetAngle }: { targetAngle: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (ref.current) ref.current.rotation.z = THREE.MathUtils.lerp(ref.current.rotation.z, targetAngle, 0.07);
  });
  return (
    <group ref={ref}>
      <mesh position={[0, NL / 2, 0.01]}>
        <boxGeometry args={[0.05, NL, 0.03]} />
        <meshStandardMaterial color="#dc2626" roughness={0.2} metalness={0.4} />
      </mesh>
      <mesh position={[0, NL, 0.01]}>
        <coneGeometry args={[0.035, 0.2, 8]} />
        <meshStandardMaterial color="#ef4444" roughness={0.1} emissive="#dc2626" emissiveIntensity={0.4} />
      </mesh>
    </group>
  );
}

function HUB() {
  return (
    <group>
      <mesh>
        <torusGeometry args={[0.2, 0.05, 16, 32]} />
        <meshStandardMaterial color="#1f2937" roughness={0.2} metalness={0.8} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.13, 32, 32]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.1} metalness={0.3} />
      </mesh>
    </group>
  );
}

function TICKS() {
  return (
    <group>
      {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((v) => {
        const a = v2a(v);
        const o = R + THICK / 2 + 0.04;
        const i = R + THICK / 2 - 0.16;
        const mx = Math.cos(a) * ((o + i) / 2);
        const my = Math.sin(a) * ((o + i) / 2);
        const w = v % 25 === 0 ? 0.04 : 0.02;
        return (
          <mesh key={v} position={[mx, my, 0.015]} rotation={[0, 0, a]}>
            <boxGeometry args={[w, o - i, 0.015]} />
            <meshStandardMaterial color="#fff" roughness={0.3} emissive="#fff" emissiveIntensity={0.4} />
          </mesh>
        );
      })}
    </group>
  );
}

export default function Gauge3D({ value, classification }: Gauge3DProps) {
  const na = v2a(value);
  const active = SEGMENTS.find(s => value >= s.start && value <= s.end);
  const color = SENTIMENT_COLORS[classification] || '#888';
  const bgClass = SENTIMENT_BG[classification] || 'bg-gray-50 border-gray-200';
  const textClass = SENTIMENT_TEXT[classification] || 'text-gray-700';

  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-md mx-auto" style={{ height: 340 }}>
        <Canvas
          camera={{ position: [0, -1.2, 7], fov: 36 }}
          gl={{ antialias: true }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.5} />
          <directionalLight position={[4, 5, 6]} intensity={0.7} />
          <pointLight position={[0, 0, 2.5]} intensity={0.4} />

          <group position={[0, 0.15, 0]}>
            {/* Track bg */}
            <mesh>
              <ringGeometry args={[R - THICK / 2, R + THICK / 2, N, 1, S, Math.PI]} />
              <meshStandardMaterial color="#1e293b" roughness={0.6} transparent opacity={0.25} />
            </mesh>

            {SEGMENTS.map((seg) => (
              <ArcRing key={seg.color} startV={seg.start} endV={seg.end}
                color={seg.color} active={active?.color === seg.color} />
            ))}

            <TICKS />
            <Ndl targetAngle={na} />
            <HUB />
          </group>

          {/* Value via HTML overlay */}
          <Html position={[0, -1.8, 1]} center transform={false} style={{ pointerEvents: 'none' }}>
            <div className="text-center">
              <div className="text-5xl font-extrabold text-gray-900 drop-shadow-sm"
                style={{ textShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
                {value}
              </div>
              <div className={`inline-block mt-1.5 px-5 py-1.5 rounded-xl border-2 ${bgClass} shadow-sm`}>
                <span className={`text-lg font-bold ${textClass}`}>{classification}</span>
              </div>
            </div>
          </Html>
        </Canvas>
      </div>
    </div>
  );
}
