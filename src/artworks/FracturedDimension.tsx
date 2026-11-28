import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import type { InstallationProps } from './LiquidIdentity';
import { SCRATCH_EULER, SCRATCH_MAT4, SCRATCH_QUAT, SCRATCH_VEC3_A, SCRATCH_VEC3_B } from '../utils/threeSetup';
import { audioEngine } from '../utils/audioEngine';

const INSTANCE_COUNT = 48;

export function FracturedDimension({
  position = [0, 2.0, -1.5],
  interactionTrigger = 0,
  reducedMotion = false,
  onSelect,
}: InstallationProps) {
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const [aligned, setAligned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const alignMix = useRef(0);

  const shardGeo = useMemo(() => new THREE.OctahedronGeometry(0.24, 0), []);
  const shardMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#202430',
        metalness: 0.88,
        roughness: 0.24,
      }),
    []
  );
  const coreMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#6E92FF',
        emissive: '#3554b5',
        emissiveIntensity: 0.55,
        metalness: 0.1,
        roughness: 0.1,
        clearcoat: 1.0,
      }),
    []
  );
  const plinthMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#121318',
        metalness: 0.25,
        roughness: 0.7,
      }),
    []
  );

  // Precompute Fibonacci shell coordinates
  const shellData = useMemo(() => {
    const items: Array<{ radius: number; theta: number; phi: number; scale: number }> = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < INSTANCE_COUNT; i++) {
      const y = 1 - (i / (INSTANCE_COUNT - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      items.push({
        radius: 1.05 + (i % 3) * 0.34,
        theta,
        phi: Math.acos(THREE.MathUtils.clamp(y, -1, 1)),
        scale: 0.65 + (i % 4) * 0.22 + (radiusAtY * 0.05),
      });
    }
    return items;
  }, []);

  useEffect(() => {
    if (instancedRef.current) {
      const color = new THREE.Color();
      for (let i = 0; i < INSTANCE_COUNT; i++) {
        color.setHSL(0.6 + (i % 5) * 0.02, 0.15, i % 3 === 0 ? 0.78 : 0.22);
        instancedRef.current.setColorAt(i, color);
      }
      if (instancedRef.current.instanceColor) {
        instancedRef.current.instanceColor.needsUpdate = true;
      }
      instancedRef.current.computeBoundingSphere();
    }
  }, []);

  useEffect(() => {
    if (interactionTrigger > 0) {
      setAligned((a) => !a);
    }
  }, [interactionTrigger]);

  useEffect(() => {
    return () => {
      shardGeo.dispose();
      shardMat.dispose();
      coreMat.dispose();
      plinthMat.dispose();
    };
  }, [shardGeo, shardMat, coreMat, plinthMat]);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = reducedMotion ? 0.2 : state.clock.elapsedTime;
    alignMix.current = THREE.MathUtils.damp(alignMix.current, aligned ? 1 : 0, 3.8, dt);

    if (coreRef.current && !reducedMotion) {
      coreRef.current.rotation.y += dt * 0.35;
      coreRef.current.rotation.x += dt * 0.18;
    }

    if (instancedRef.current) {
      for (let i = 0; i < INSTANCE_COUNT; i++) {
        const d = shellData[i];
        const orbitAngle = d.theta + t * (0.22 + (i % 3) * 0.07) * (1 - alignMix.current * 0.65);
        const r = THREE.MathUtils.lerp(d.radius, 1.38, alignMix.current);
        const x = r * Math.sin(d.phi) * Math.cos(orbitAngle);
        const y = r * Math.cos(d.phi) * (1 - alignMix.current * 0.15);
        const z = r * Math.sin(d.phi) * Math.sin(orbitAngle);

        SCRATCH_VEC3_A.set(x, y, z);
        SCRATCH_EULER.set(
          t * 0.3 + i * (1 - alignMix.current),
          orbitAngle,
          alignMix.current * Math.PI * 0.25
        );
        SCRATCH_QUAT.setFromEuler(SCRATCH_EULER);
        SCRATCH_VEC3_B.set(d.scale, d.scale * (1.2 + alignMix.current * 0.5), d.scale);

        SCRATCH_MAT4.compose(SCRATCH_VEC3_A, SCRATCH_QUAT, SCRATCH_VEC3_B);
        instancedRef.current.setMatrixAt(i, SCRATCH_MAT4);
      }
      instancedRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    setAligned((a) => !a);
    audioEngine.playInteractionChime(0.95);
    onSelect?.();
  };

  return (
    <group position={[position[0], 0, position[2]]}>
      <mesh position={[0, 0.12, 0]} material={plinthMat} receiveShadow>
        <boxGeometry args={[2.2, 0.24, 2.2]} />
      </mesh>
      <group position={[0, position[1], 0]}>
        <instancedMesh
          ref={instancedRef}
          args={[shardGeo, shardMat, INSTANCE_COUNT]}
          frustumCulled={false}
          onClick={handleClick}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => setHovered(false)}
          castShadow
        />
        <mesh ref={coreRef} material={coreMat} onClick={handleClick}>
          <icosahedronGeometry args={[0.45, 1]} />
        </mesh>
      </group>
    </group>
  );
}
