import React, { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Center, Environment, Float, Lightformer, OrbitControls, Sparkles, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

export type SpecimenKind = 'dna' | 'bacteria' | 'cell';

class WebGLErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function ProceduralDnaHelix({ pointer }: { pointer: React.MutableRefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null);

  const rungs = useMemo(() => {
    const items: Array<{
      y: number;
      angle: number;
      posA: [number, number, number];
      posB: [number, number, number];
      mid: [number, number, number];
      colorA: string;
      colorB: string;
    }> = [];
    const count = 18;
    const radius = 0.72;
    const heightSpan = 3.2;
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const y = (t - 0.5) * heightSpan;
      const angle = t * Math.PI * 3.1;
      const ax = Math.cos(angle) * radius;
      const az = Math.sin(angle) * radius;
      const bx = -ax;
      const bz = -az;
      items.push({
        y,
        angle,
        posA: [ax, y, az],
        posB: [bx, y, bz],
        mid: [0, y, 0],
        colorA: i % 2 === 0 ? '#E5FF00' : '#EC4899',
        colorB: i % 2 === 0 ? '#22C55E' : '#F97316',
      });
    }
    return items;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.45;
    const targetRotX = pointer.current.y * 0.25 + 0.18;
    const targetRotZ = -pointer.current.x * 0.22 - 0.22;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.06);
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRotZ, 0.06);
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.1) * 0.08;
  });

  return (
    <group ref={groupRef}>
      {rungs.map((r, idx) => (
        <group key={idx}>
          <mesh position={r.posA} castShadow>
            <sphereGeometry args={[0.115, 20, 20]} />
            <meshStandardMaterial color={r.colorA} roughness={0.22} metalness={0.35} emissive={r.colorA} emissiveIntensity={0.14} />
          </mesh>
          <mesh position={r.posB} castShadow>
            <sphereGeometry args={[0.115, 20, 20]} />
            <meshStandardMaterial color={r.colorB} roughness={0.22} metalness={0.35} emissive={r.colorB} emissiveIntensity={0.14} />
          </mesh>
          <mesh position={r.mid} rotation={[0, -r.angle, Math.PI / 2]}>
            <cylinderGeometry args={[0.028, 0.028, 1.38, 12]} />
            <meshStandardMaterial color="#94A3B8" roughness={0.35} metalness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function GlbBioModel({
  url,
  scale,
  pointer,
}: {
  url: string;
  scale: number;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const { scene } = useGLTF(url);
  const groupRef = useRef<THREE.Group>(null);

  const cloned = useMemo(() => {
    const c = scene.clone(true);
    c.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
    return c;
  }, [scene]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.35;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      pointer.current.y * 0.28,
      0.06
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      -pointer.current.x * 0.2,
      0.06
    );
  });

  return (
    <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.35}>
      <group ref={groupRef}>
        <Center>
          <primitive object={cloned} scale={scale} />
        </Center>
      </group>
    </Float>
  );
}

interface BiologicalSceneProps {
  specimen: SpecimenKind;
  isDark: boolean;
  className?: string;
}

export function BiologicalScene({ specimen, isDark, className = '' }: BiologicalSceneProps) {
  const pointer = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointer.current = {
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
      };
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const fallbackUI = (
    <div className="flex h-full w-full items-center justify-center rounded-2xl border border-dashed border-[var(--border-wireframe)] bg-[var(--bg-subtle)] p-6 text-center text-xs text-[var(--text-secondary)]">
      Interactive 3D Biological Specimen
    </div>
  );

  return (
    <div ref={containerRef} className={`relative h-full w-full ${className}`}>
      <WebGLErrorBoundary fallback={fallbackUI}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.2, 4.5], fov: 42 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
          }}
        >
          <ambientLight intensity={isDark ? 0.75 : 0.95} />
          <directionalLight position={[4, 6, 4]} intensity={1.45} castShadow />
          <directionalLight position={[-4, -3, -2]} intensity={0.65} color="#E5FF00" />
          <pointLight position={[2, -2, 3]} intensity={0.55} color="#EC4899" />

          <Sparkles
            count={28}
            scale={4.2}
            size={2.2}
            speed={0.35}
            opacity={0.55}
            color={isDark ? '#E5FF00' : '#F97316'}
          />

          <Suspense fallback={<ProceduralDnaHelix pointer={pointer} />}>
            {specimen === 'dna' && <ProceduralDnaHelix pointer={pointer} />}
            {specimen === 'bacteria' && (
              <GlbBioModel url="/models/bacteria-wall-nih.glb" scale={1.35} pointer={pointer} />
            )}
            {specimen === 'cell' && (
              <GlbBioModel url="/models/animal-cell-nih.glb" scale={1.35} pointer={pointer} />
            )}
            <Environment resolution={128} frames={1}>
              <Lightformer intensity={2} rotation-x={Math.PI / 2} position={[0, 5, -2]} scale={[10, 10, 1]} color="#ffffff" />
              <Lightformer intensity={1.4} rotation-y={Math.PI / 2} position={[-5, 1, 2]} scale={[8, 4, 1]} color="#E5FF00" />
              <Lightformer intensity={1.2} rotation-y={-Math.PI / 2} position={[5, 0, 2]} scale={[8, 4, 1]} color="#EC4899" />
            </Environment>
          </Suspense>

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={false}
            minPolarAngle={Math.PI / 3.5}
            maxPolarAngle={(Math.PI * 2.5) / 3.5}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}

useGLTF.preload('/models/bacteria-wall-nih.glb');
