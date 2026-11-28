import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { createLiquidMetalMaterial } from '../shaders/liquidMetalShader';
import { QUALITY_PRESETS } from '../config/performance';
import type { PerformanceQuality } from '../types/museum';
import { audioEngine } from '../utils/audioEngine';

export interface InstallationProps {
  position?: [number, number, number];
  isFocused?: boolean;
  interactionTrigger?: number;
  quality?: PerformanceQuality;
  reducedMotion?: boolean;
  onSelect?: () => void;
}

export function LiquidIdentity({
  position = [0, 1.9, 0],
  interactionTrigger = 0,
  quality = 'balanced',
  reducedMotion = false,
  onSelect,
}: InstallationProps) {
  const groupRef = useRef<THREE.Group>(null);
  const dropletsRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const surgeRef = useRef(0);
  const pointerTarget = useRef(new THREE.Vector2(0, 0));

  const segments = QUALITY_PRESETS[quality].geometrySegments;
  const material = useMemo(() => createLiquidMetalMaterial(), []);

  const coreGeo = useMemo(() => new THREE.IcosahedronGeometry(1.15, Math.min(5, Math.max(3, Math.floor(segments / 10)))), [segments]);
  const dropletGeo = useMemo(() => new THREE.SphereGeometry(0.11, 20, 20), []);
  const ringMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#8e9bb0',
        metalness: 0.92,
        roughness: 0.16,
      }),
    []
  );
  const basaltMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#11141c',
        metalness: 0.18,
        roughness: 0.72,
      }),
    []
  );

  useEffect(() => {
    if (interactionTrigger > 0) {
      surgeRef.current = 1.0;
    }
  }, [interactionTrigger]);

  useEffect(() => {
    return () => {
      material.dispose();
      coreGeo.dispose();
      dropletGeo.dispose();
      ringMat.dispose();
      basaltMat.dispose();
    };
  }, [material, coreGeo, dropletGeo, ringMat, basaltMat]);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = reducedMotion ? 0.4 : state.clock.elapsedTime;
    surgeRef.current = THREE.MathUtils.damp(surgeRef.current, 0, 2.2, dt);

    material.uniforms.uTime.value = t;
    material.uniforms.uSurge.value = surgeRef.current;
    material.uniforms.uHover.value = THREE.MathUtils.damp(
      material.uniforms.uHover.value,
      hovered ? 1 : 0,
      5,
      dt
    );
    material.uniforms.uPointer.value.lerp(pointerTarget.current, 0.08);

    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y += dt * (0.14 + surgeRef.current * 0.45);
      groupRef.current.position.y = position[1] + Math.sin(t * 0.8) * 0.06;
    }

    if (dropletsRef.current && !reducedMotion) {
      dropletsRef.current.rotation.y -= dt * 0.35;
      dropletsRef.current.rotation.z = Math.sin(t * 0.45) * 0.12;
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    surgeRef.current = 1.0;
    audioEngine.playInteractionChime(1.0);
    onSelect?.();
  };

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (e.uv) {
      pointerTarget.current.set(e.uv.x * 2 - 1, e.uv.y * 2 - 1);
    } else {
      pointerTarget.current.set(e.pointer.x, e.pointer.y);
    }
  };

  const dropletAngles = [0, 1.05, 2.1, 3.15, 4.2, 5.25];

  return (
    <group position={[position[0], 0, position[2]]}>
      {/* Grounded 3-tier Basalt & Titanium Plinth */}
      <mesh position={[0, 0.12, 0]} material={basaltMat} receiveShadow castShadow>
        <cylinderGeometry args={[1.65, 1.8, 0.24, 48]} />
      </mesh>
      <mesh position={[0, 0.28, 0]} material={ringMat}>
        <torusGeometry args={[1.45, 0.025, 16, 64]} />
      </mesh>
      <mesh position={[0, 0.3, 0]} material={basaltMat} receiveShadow>
        <cylinderGeometry args={[1.15, 1.35, 0.16, 48]} />
      </mesh>

      {/* Floating Ferrofluid Core & Orbital Mercury Droplets */}
      <group ref={groupRef} position={[0, position[1], 0]}>
        <mesh
          geometry={coreGeo}
          material={material}
          onClick={handleClick}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => setHovered(false)}
          onPointerMove={handlePointerMove}
          castShadow
        />

        <group ref={dropletsRef}>
          {dropletAngles.map((angle, idx) => {
            const radius = 1.55 + (idx % 2) * 0.22;
            const yOffset = ((idx % 3) - 1) * 0.38;
            return (
              <mesh
                key={angle}
                geometry={dropletGeo}
                material={ringMat}
                position={[Math.cos(angle) * radius, yOffset, Math.sin(angle) * radius]}
                scale={0.75 + (idx % 3) * 0.28}
              />
            );
          })}
        </group>

        {/* Precision Titanium Gimbal Ring */}
        <mesh rotation={[Math.PI / 2.6, 0.3, 0]} material={ringMat}>
          <torusGeometry args={[1.82, 0.014, 12, 96]} />
        </mesh>
      </group>
    </group>
  );
}
