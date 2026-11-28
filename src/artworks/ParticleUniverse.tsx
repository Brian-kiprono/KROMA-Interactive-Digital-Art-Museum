import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { createParticleUniverseMaterial } from '../shaders/particleShader';
import { QUALITY_PRESETS } from '../config/performance';
import type { InstallationProps } from './LiquidIdentity';
import { audioEngine } from '../utils/audioEngine';

export function ParticleUniverse({
  position = [3.2, 2.1, -1.6],
  interactionTrigger = 0,
  quality = 'balanced',
  reducedMotion = false,
  onSelect,
}: InstallationProps) {
  const { gl } = useThree();
  const pointsRef = useRef<THREE.Points>(null);
  const [modeIndex, setModeIndex] = useState(0); // 0 Attract, 1 Repel, 2 Vortex
  const [hovered, setHovered] = useState(false);
  const pointerWorld = useRef(new THREE.Vector3(0, 0, 0));

  const count = Math.round(3200 * QUALITY_PRESETS[quality].particleScale);

  const { geometry, material } = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const u = (i * 0.61803398875) % 1;
      const v = ((i * 0.38196601125) + Math.sin(i * 0.17) * 0.15) % 1;
      const theta = u * Math.PI * 2 * 7.0;
      const phi = Math.acos(2 * Math.abs(v) - 1);
      const r = 0.45 + Math.pow((i % 97) / 97, 0.55) * 1.45;

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.72;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      scales[i] = 0.6 + ((i * 13) % 10) * 0.12;
      phases[i] = (i % 100) / 100;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const mat = createParticleUniverseMaterial();
    return { geometry: geo, material: mat };
  }, [count]);

  const plinthMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0e111a',
        metalness: 0.35,
        roughness: 0.6,
      }),
    []
  );

  useEffect(() => {
    if (interactionTrigger > 0) {
      setModeIndex((m) => (m + 1) % 3);
    }
  }, [interactionTrigger]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
      plinthMat.dispose();
    };
  }, [geometry, material, plinthMat]);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useFrame((state, delta) => {
    const t = reducedMotion ? 0.2 : state.clock.elapsedTime;
    material.uniforms.uTime.value = t;
    material.uniforms.uMode.value = modeIndex;
    material.uniforms.uPixelRatio.value = gl.getPixelRatio();
    material.uniforms.uPointer.value.lerp(pointerWorld.current, Math.min(delta * 6, 0.18));
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    setModeIndex((m) => (m + 1) % 3);
    audioEngine.playInteractionChime(1.12);
    onSelect?.();
  };

  return (
    <group position={[position[0], 0, position[2]]}>
      {/* Ground Emitter Disc */}
      <mesh position={[0, 0.08, 0]} material={plinthMat} receiveShadow>
        <cylinderGeometry args={[1.6, 1.75, 0.16, 48]} />
      </mesh>
      <mesh position={[0, 0.17, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.25, 1.3, 64]} />
        <meshBasicMaterial color="#6E92FF" transparent opacity={0.45} />
      </mesh>

      {/* Particle Cloud + Invisible Raycast Sphere */}
      <group position={[0, position[1], 0]}>
        <points ref={pointsRef} geometry={geometry} material={material} frustumCulled={false} />
        <mesh
          onClick={handleClick}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => {
            setHovered(false);
            pointerWorld.current.set(0, 0, 0);
          }}
          onPointerMove={(e) => {
            pointerWorld.current.set(
              e.point.x - position[0],
              e.point.y - position[1],
              e.point.z - position[2]
            );
          }}
        >
          <sphereGeometry args={[1.75, 16, 16]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      </group>
    </group>
  );
}
