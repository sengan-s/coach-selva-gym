import { useMemo } from 'react';
import * as THREE from 'three';

const darkIronMat = new THREE.MeshStandardMaterial({
  color: '#1b1d24',
  metalness: 0.78,
  roughness: 0.36,
});

const chromeSteelMat = new THREE.MeshStandardMaterial({
  color: '#c4c9d4',
  metalness: 0.92,
  roughness: 0.18,
});

const moltenAccentMat = new THREE.MeshStandardMaterial({
  color: '#ff5e1a',
  emissive: '#ff4500',
  emissiveIntensity: 0.55,
  metalness: 0.4,
  roughness: 0.3,
});

const goldAccentMat = new THREE.MeshStandardMaterial({
  color: '#f59e0b',
  emissive: '#b45309',
  emissiveIntensity: 0.35,
  metalness: 0.85,
  roughness: 0.22,
});

const leatherPadMat = new THREE.MeshStandardMaterial({
  color: '#141519',
  metalness: 0.15,
  roughness: 0.72,
});

export function BarbellModel({ scale = 1 }: { scale?: number }) {
  return (
    <group scale={scale}>
      {/* Main Olympic shaft */}
      <mesh material={chromeSteelMat} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.042, 0.042, 3.4, 20]} />
      </mesh>
      {/* Knurled grip bands */}
      <mesh material={darkIronMat} rotation={[0, 0, Math.PI / 2]} position={[-0.45, 0, 0]}>
        <cylinderGeometry args={[0.046, 0.046, 0.55, 16]} />
      </mesh>
      <mesh material={darkIronMat} rotation={[0, 0, Math.PI / 2]} position={[0.45, 0, 0]}>
        <cylinderGeometry args={[0.046, 0.046, 0.55, 16]} />
      </mesh>
      {/* Sleeves */}
      {[-1.35, 1.35].map((x, idx) => (
        <group key={idx} position={[x, 0, 0]}>
          <mesh material={chromeSteelMat} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.068, 0.068, 0.65, 20]} />
          </mesh>
          {/* Inner collar */}
          <mesh material={goldAccentMat} rotation={[0, 0, Math.PI / 2]} position={[x > 0 ? -0.28 : 0.28, 0, 0]}>
            <cylinderGeometry args={[0.095, 0.095, 0.06, 20]} />
          </mesh>
          {/* Heavy outer plate */}
          <mesh material={darkIronMat} rotation={[0, 0, Math.PI / 2]} position={[x > 0 ? -0.14 : 0.14, 0, 0]}>
            <cylinderGeometry args={[0.42, 0.42, 0.09, 28]} />
          </mesh>
          <mesh material={moltenAccentMat} rotation={[0, Math.PI / 2, 0]} position={[x > 0 ? -0.14 : 0.14, 0, 0]}>
            <torusGeometry args={[0.32, 0.015, 10, 28]} />
          </mesh>
          {/* Medium plate */}
          <mesh material={darkIronMat} rotation={[0, 0, Math.PI / 2]} position={[x > 0 ? -0.02 : 0.02, 0, 0]}>
            <cylinderGeometry args={[0.34, 0.34, 0.075, 28]} />
          </mesh>
          {/* Lock collar */}
          <mesh material={moltenAccentMat} rotation={[0, 0, Math.PI / 2]} position={[x > 0 ? 0.1 : -0.1, 0, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 0.05, 18]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function DumbbellModel({ scale = 1 }: { scale?: number }) {
  return (
    <group scale={scale}>
      {/* Contoured chrome handle */}
      <mesh material={chromeSteelMat} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.048, 0.048, 0.92, 18]} />
      </mesh>
      <mesh material={darkIronMat} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.056, 0.056, 0.34, 18]} />
      </mesh>
      {/* Hexagonal heads */}
      {[-0.46, 0.46].map((x, idx) => (
        <group key={idx} position={[x, 0, 0]}>
          <mesh material={darkIronMat} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.28, 0.28, 0.22, 6]} />
          </mesh>
          <mesh material={moltenAccentMat} rotation={[0, 0, Math.PI / 2]} position={[x > 0 ? 0.115 : -0.115, 0, 0]}>
            <cylinderGeometry args={[0.16, 0.16, 0.015, 6]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function WeightPlateModel({ scale = 1 }: { scale?: number }) {
  return (
    <group scale={scale}>
      {/* Main plate body */}
      <mesh material={darkIronMat} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.58, 0.58, 0.09, 32]} />
      </mesh>
      {/* Outer raised rim */}
      <mesh material={darkIronMat}>
        <torusGeometry args={[0.54, 0.055, 14, 32]} />
      </mesh>
      {/* Molten accent ring */}
      <mesh material={moltenAccentMat} position={[0, 0, 0.048]}>
        <torusGeometry args={[0.36, 0.014, 10, 32]} />
      </mesh>
      <mesh material={moltenAccentMat} position={[0, 0, -0.048]}>
        <torusGeometry args={[0.36, 0.014, 10, 32]} />
      </mesh>
      {/* Center steel hub */}
      <mesh material={chromeSteelMat} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.11, 20]} />
      </mesh>
    </group>
  );
}

export function KettlebellModel({ scale = 1 }: { scale?: number }) {
  const handleGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.22, 0.22, 0),
      new THREE.Vector3(-0.24, 0.52, 0),
      new THREE.Vector3(0, 0.62, 0),
      new THREE.Vector3(0.24, 0.52, 0),
      new THREE.Vector3(0.22, 0.22, 0),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.052, 12, false);
  }, []);

  return (
    <group scale={scale}>
      {/* Body */}
      <mesh material={darkIronMat} position={[0, -0.02, 0]}>
        <sphereGeometry args={[0.36, 24, 24]} />
      </mesh>
      {/* Flat base */}
      <mesh material={darkIronMat} position={[0, -0.32, 0]}>
        <cylinderGeometry args={[0.24, 0.26, 0.08, 20]} />
      </mesh>
      {/* Gold band */}
      <mesh material={goldAccentMat} position={[0, 0.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.32, 0.012, 10, 28]} />
      </mesh>
      {/* Curved handle */}
      <mesh geometry={handleGeo} material={chromeSteelMat} />
    </group>
  );
}

export function BenchModel({ scale = 1 }: { scale?: number }) {
  return (
    <group scale={scale}>
      {/* Seat pad */}
      <mesh material={leatherPadMat} position={[-0.48, 0.12, 0]}>
        <boxGeometry args={[0.42, 0.1, 0.34]} />
      </mesh>
      {/* Backrest pad (angled) */}
      <mesh material={leatherPadMat} position={[0.25, 0.28, 0]} rotation={[0, 0, 0.34]}>
        <boxGeometry args={[0.92, 0.1, 0.34]} />
      </mesh>
      {/* Molten trim */}
      <mesh material={moltenAccentMat} position={[0.25, 0.22, 0]} rotation={[0, 0, 0.34]}>
        <boxGeometry args={[0.9, 0.02, 0.35]} />
      </mesh>
      {/* Main spine */}
      <mesh material={chromeSteelMat} position={[-0.08, -0.1, 0]}>
        <boxGeometry args={[1.15, 0.07, 0.08]} />
      </mesh>
      {/* Front & Rear legs */}
      <mesh material={darkIronMat} position={[-0.55, -0.26, 0]}>
        <boxGeometry args={[0.08, 0.32, 0.48]} />
      </mesh>
      <mesh material={darkIronMat} position={[0.42, -0.26, 0]}>
        <boxGeometry args={[0.08, 0.32, 0.56]} />
      </mesh>
    </group>
  );
}

export function SquatRackModel({ scale = 1 }: { scale?: number }) {
  const uprightPositions: [number, number][] = [
    [-0.75, -0.55],
    [0.75, -0.55],
    [-0.75, 0.55],
    [0.75, 0.55],
  ];

  return (
    <group scale={scale}>
      {/* 4 vertical steel uprights */}
      {uprightPositions.map(([x, z], idx) => (
        <mesh key={idx} material={darkIronMat} position={[x, 0.9, z]}>
          <boxGeometry args={[0.09, 2.5, 0.09]} />
        </mesh>
      ))}
      {/* Base side rails */}
      {[-0.75, 0.75].map((x, idx) => (
        <mesh key={`base-${idx}`} material={darkIronMat} position={[x, -0.32, 0]}>
          <boxGeometry args={[0.1, 0.08, 1.3]} />
        </mesh>
      ))}
      {/* Top side crossbeams */}
      {[-0.75, 0.75].map((x, idx) => (
        <mesh key={`top-${idx}`} material={darkIronMat} position={[x, 2.1, 0]}>
          <boxGeometry args={[0.09, 0.09, 1.2]} />
        </mesh>
      ))}
      {/* Pull-up bar */}
      <mesh material={chromeSteelMat} rotation={[0, 0, Math.PI / 2]} position={[0, 2.08, 0.55]}>
        <cylinderGeometry args={[0.032, 0.032, 1.5, 16]} />
      </mesh>
      {/* Rear top crossbar with molten accent */}
      <mesh material={moltenAccentMat} position={[0, 2.08, -0.55]}>
        <boxGeometry args={[1.5, 0.07, 0.07]} />
      </mesh>
      {/* Safety spotter arms */}
      {[-0.75, 0.75].map((x, idx) => (
        <mesh key={`spot-${idx}`} material={goldAccentMat} position={[x, 0.45, 0]}>
          <boxGeometry args={[0.07, 0.06, 1.05]} />
        </mesh>
      ))}
      {/* Racked barbell */}
      <group position={[0, 1.15, 0.52]}>
        <BarbellModel scale={0.72} />
      </group>
    </group>
  );
}

export function DumbbellRackModel({ scale = 1 }: { scale?: number }) {
  return (
    <group scale={scale}>
      {/* Frame uprights */}
      {[-0.9, 0.9].map((x, idx) => (
        <mesh key={idx} material={darkIronMat} position={[x, 0.35, 0]}>
          <boxGeometry args={[0.08, 0.95, 0.5]} />
        </mesh>
      ))}
      {/* Two tiers */}
      {[0.15, 0.55].map((y, tierIdx) => (
        <group key={tierIdx} position={[0, y, 0]}>
          <mesh material={darkIronMat}>
            <boxGeometry args={[1.85, 0.05, 0.36]} />
          </mesh>
          {[-0.6, 0, 0.6].map((dx, dIdx) => (
            <group key={dIdx} position={[dx, 0.14, 0]} rotation={[0, Math.PI / 2, 0]}>
              <DumbbellModel scale={0.42 - tierIdx * 0.06} />
            </group>
          ))}
        </group>
      ))}
    </group>
  );
}
