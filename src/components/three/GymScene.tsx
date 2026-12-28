import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import {
  BarbellModel,
  BenchModel,
  DumbbellModel,
  DumbbellRackModel,
  KettlebellModel,
  SquatRackModel,
  WeightPlateModel,
} from './GymEquipment';

interface GymSceneProps {
  particleCount: number;
  dpr: [number, number];
  isMobile: boolean;
  prefersReducedMotion: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
}

function seededValue(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function EmberParticles({
  count,
  reducedMotion,
}: {
  count: number;
  reducedMotion: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (seededValue(i * 4 + 1) - 0.5) * 18;
      pos[i * 3 + 1] = (seededValue(i * 4 + 2) - 0.5) * 8;
      pos[i * 3 + 2] = (seededValue(i * 4 + 3) - 0.5) * 26 - 4;
      spd[i] = 0.25 + seededValue(i * 4 + 4) * 0.65;
    }
    return { positions: pos, speeds: spd };
  }, [count]);

  useFrame((_, delta) => {
    if (reducedMotion || !pointsRef.current || count === 0) return;
    const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speeds[i] * delta;
      arr[i * 3] += Math.sin(arr[i * 3 + 1] * 0.8 + i) * 0.004;
      if (arr[i * 3 + 1] > 4.5) {
        arr[i * 3 + 1] = -2.2;
      }
    }
    posAttr.needsUpdate = true;
  });

  if (count === 0) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        color="#ff7a1a"
        transparent
        opacity={0.78}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function GymCameraRig({
  prefersReducedMotion,
  scrollProgressRef,
}: {
  prefersReducedMotion: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const lookTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const scroll = scrollProgressRef.current;
    // Camera moves forward through the 3D gym corridor from z=6.5 down to z=-11.5
    const targetZ = 6.5 - scroll * 18.0;
    const targetX = Math.sin(scroll * Math.PI * 1.6) * 1.4 + (prefersReducedMotion ? 0 : state.pointer.x * 0.45);
    const targetY = 0.65 + Math.cos(scroll * Math.PI * 2) * 0.28 + (prefersReducedMotion ? 0 : state.pointer.y * 0.25);

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, delta * 3.5);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, delta * 3.5);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, delta * 3.5);

    lookTarget.set(
      Math.sin(scroll * Math.PI * 1.6) * 0.4,
      0.2 - scroll * 0.15,
      targetZ - 5.5
    );
    state.camera.lookAt(lookTarget);
  });

  return null;
}

function FullGymEnvironment({
  isMobile,
  prefersReducedMotion,
}: {
  isMobile: boolean;
  prefersReducedMotion: boolean;
}) {
  const laneX = isMobile ? 2.1 : 3.2;

  return (
    <group>
      {/* Gym Rubber Floor & Subtle Grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.65, -5]}>
        <planeGeometry args={[28, 38]} />
        <meshStandardMaterial color="#090a0d" roughness={0.85} metalness={0.2} />
      </mesh>
      <gridHelper args={[32, 32, '#ff5e1a', '#1b1d24']} position={[0, -1.64, -5]} />

      {/* Station 1 (Hero Zone): Squat Rack + Bench */}
      <group position={[-laneX, -1.32, 1.2]} rotation={[0, 0.38, 0]}>
        <SquatRackModel scale={isMobile ? 0.85 : 1.05} />
      </group>
      <group position={[laneX * 0.85, -1.2, 0.4]} rotation={[0, -0.55, 0]}>
        <BenchModel scale={isMobile ? 0.85 : 1.05} />
      </group>

      {/* Station 2 (Mid-Scroll): Dumbbell Rack & Floating Barbell */}
      <group position={[laneX, -1.32, -4.5]} rotation={[0, -0.45, 0]}>
        <DumbbellRackModel scale={isMobile ? 0.85 : 1.05} />
      </group>
      <Float
        speed={prefersReducedMotion ? 0 : 1.3}
        rotationIntensity={prefersReducedMotion ? 0 : 0.25}
        floatIntensity={prefersReducedMotion ? 0 : 0.35}
      >
        <group position={[-laneX * 0.78, 0.5, -5.8]} rotation={[0.18, 0.35, -0.15]}>
          <BarbellModel scale={isMobile ? 0.72 : 0.92} />
        </group>
      </Float>

      {/* Station 3 (Deep Gym): Weight Plates, Kettlebells & Second Rack */}
      <group position={[-laneX * 0.9, -1.25, -9.8]} rotation={[0, 0.4, 0]}>
        <KettlebellModel scale={isMobile ? 0.85 : 1.1} />
      </group>
      <group position={[-laneX * 0.55, -1.25, -10.5]} rotation={[0, 0.2, 0]}>
        <KettlebellModel scale={isMobile ? 0.7 : 0.9} />
      </group>

      <Float
        speed={prefersReducedMotion ? 0 : 1.4}
        rotationIntensity={prefersReducedMotion ? 0 : 0.35}
        floatIntensity={prefersReducedMotion ? 0 : 0.4}
      >
        <group position={[laneX * 0.8, 0.3, -10.8]} rotation={[0.2, -0.5, 0]}>
          <WeightPlateModel scale={isMobile ? 0.85 : 1.15} />
        </group>
      </Float>

      <group position={[0, -1.32, -15.5]} rotation={[0, 0, 0]}>
        <SquatRackModel scale={isMobile ? 0.9 : 1.15} />
      </group>
      <group position={[0, -1.2, -14.0]} rotation={[0, Math.PI / 2, 0]}>
        <BenchModel scale={isMobile ? 0.85 : 1.0} />
      </group>
      <Float
        speed={prefersReducedMotion ? 0 : 1.5}
        rotationIntensity={prefersReducedMotion ? 0 : 0.35}
        floatIntensity={prefersReducedMotion ? 0 : 0.45}
      >
        <group position={[-1.4, 0.4, -13.2]} rotation={[0.25, 0.4, 0.3]}>
          <DumbbellModel scale={0.85} />
        </group>
      </Float>
    </group>
  );
}

export default function GymScene({
  particleCount,
  dpr,
  isMobile,
  prefersReducedMotion,
  scrollProgressRef,
}: GymSceneProps) {
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0.65, 6.5], fov: 50 }}
      gl={{
        antialias: !isMobile,
        powerPreference: 'high-performance',
        alpha: true,
      }}
      style={{ pointerEvents: 'none' }}
    >
      <fog attach="fog" args={['#060608', 4, 18]} />
      <ambientLight intensity={0.38} color="#ffd8b8" />
      <directionalLight position={[4, 6, 4]} intensity={2.2} color="#ff6a1a" />
      <directionalLight position={[-5, 2, -4]} intensity={1.6} color="#ffb800" />
      <pointLight position={[0, 2.5, 2]} intensity={2.0} color="#ff5e1a" distance={14} />
      <pointLight position={[0, 2.5, -8]} intensity={2.4} color="#f59e0b" distance={14} />
      <pointLight position={[0, 2.5, -15]} intensity={2.6} color="#ff5e1a" distance={14} />

      <GymCameraRig
        prefersReducedMotion={prefersReducedMotion}
        scrollProgressRef={scrollProgressRef}
      />

      <FullGymEnvironment
        isMobile={isMobile}
        prefersReducedMotion={prefersReducedMotion}
      />

      <EmberParticles count={particleCount} reducedMotion={prefersReducedMotion} />
    </Canvas>
  );
}
