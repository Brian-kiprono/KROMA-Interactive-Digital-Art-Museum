import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { createOrganicPulseMaterial } from '../shaders/organicPulseShader';
import { QUALITY_PRESETS } from '../config/performance';
import type { InstallationProps } from './LiquidIdentity';
import { audioEngine } from '../utils/audioEngine';

export function OrganicPulse({
  position = [0, 1.9, 0],
  interactionTrigger = 0,
  quality = 'balanced',
  reducedMotion = false,
  onSelect,
}: InstallationProps) {
  const rootRef = useRef<THREE.Group>(null);
  const ribsRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const pulseRef = useRef(0);

  const segments = QUALITY_PRESETS[quality].geometrySegments;
  const material = useMemo(() => createOrganicPulseMaterial(), []);
  const vesselGeo = useMemo(
    () => new THREE.SphereGeometry(0.95, segments, Math.floor(segments * 0.75)),
    [segments]
  );
  const ribMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#223b37',
        metalness: 0.72,
        roughness: 0.28,
      }),
    []
  );
  const plinthMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0c1614',
        metalness: 0.15,
        roughness: 0.8,
      }),
    []
  );

  useEffect(() => {
    if (interactionTrigger > 0) {
      pulseRef.current = 1.0;
    }
  }, [interactionTrigger]);

  useEffect(() => {
    return () => {
      material.dispose();
      vesselGeo.dispose();
      ribMat.dispose();
      plinthMat.dispose();
    };
  }, [material, vesselGeo, ribMat, plinthMat]);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = reducedMotion ? 0.4 : state.clock.elapsedTime;
    pulseRef.current = THREE.MathUtils.damp(pulseRef.current, 0, 1.9, dt);

    material.uniforms.uTime.value = t;
    material.uniforms.uPulse.value = pulseRef.current;
    material.uniforms.uHover.value = THREE.MathUtils.damp(
      material.uniforms.uHover.value,
      hovered ? 1 : 0,
      5,
      dt
    );

    if (rootRef.current && !reducedMotion) {
      rootRef.current.rotation.y += dt * 0.12;
      rootRef.current.position.y = position[1] + Math.sin(t * 0.75) * 0.07;
    }

    if (ribsRef.current && !reducedMotion) {
      ribsRef.current.rotation.z = Math.sin(t * 0.4) * 0.15;
      ribsRef.current.rotation.x = Math.cos(t * 0.35) * 0.1;
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    pulseRef.current = 1.0;
    audioEngine.playInteractionChime(1.32);
    onSelect?.();
  };

  const ribRotations: Array<[number, number, number]> = [
    [0.3, 0, 0],
    [0.3, Math.PI / 3, 0.4],
    [0.3, (Math.PI * 2) / 3, -0.4],
    [Math.PI / 2, 0.2, 0.2],
  ];

  return (
    <group position={[position[0], 0, position[2]]}>
      <mesh position={[0, 0.12, 0]} material={plinthMat} receiveShadow>
        <cylinderGeometry args={[1.45, 1.65, 0.24, 40]} />
      </mesh>

      <group ref={rootRef} position={[0, position[1], 0]}>
        <mesh
          geometry={vesselGeo}
          material={material}
          scale={[1, 1.24, 1]}
          onClick={handleClick}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => setHovered(false)}
          castShadow
        />
        <group ref={ribsRef}>
          {ribRotations.map((rot, idx) => (
            <mesh key={idx} rotation={rot} material={ribMat}>
              <torusGeometry args={[1.38 + idx * 0.06, 0.018, 12, 72]} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}
