import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { createChromaticMaterial } from '../shaders/chromaticShader';
import type { InstallationProps } from './LiquidIdentity';
import { audioEngine } from '../utils/audioEngine';

export function ChromaticBloom({
  position = [-2.7, 1.85, 0.4],
  interactionTrigger = 0,
  reducedMotion = false,
  onSelect,
}: InstallationProps) {
  const rootRef = useRef<THREE.Group>(null);
  const petalsRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const bloomRef = useRef(0);
  const pointerVec = useRef(new THREE.Vector2(0, 0));

  const iridMat = useMemo(() => createChromaticMaterial(), []);
  const finMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#b6a8ff',
        metalness: 0.15,
        roughness: 0.08,
        clearcoat: 1.0,
        transparent: true,
        opacity: 0.42,
        side: THREE.DoubleSide,
      }),
    []
  );
  const pedestalMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#12131c',
        metalness: 0.3,
        roughness: 0.65,
      }),
    []
  );

  const knotGeo = useMemo(() => new THREE.TorusKnotGeometry(0.68, 0.19, 140, 24, 2, 3), []);
  const petalGeo = useMemo(() => new THREE.CylinderGeometry(0.06, 0.36, 1.45, 5, 1, true), []);

  useEffect(() => {
    if (interactionTrigger > 0) {
      setExpanded((prev) => !prev);
    }
  }, [interactionTrigger]);

  useEffect(() => {
    return () => {
      iridMat.dispose();
      finMat.dispose();
      pedestalMat.dispose();
      knotGeo.dispose();
      petalGeo.dispose();
    };
  }, [iridMat, finMat, pedestalMat, knotGeo, petalGeo]);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = reducedMotion ? 0.5 : state.clock.elapsedTime;
    const targetBloom = expanded ? 1.0 : hovered ? 0.35 : 0.0;
    bloomRef.current = THREE.MathUtils.damp(bloomRef.current, targetBloom, 3.2, dt);

    iridMat.uniforms.uTime.value = t;
    iridMat.uniforms.uBloom.value = bloomRef.current;
    iridMat.uniforms.uPointer.value.lerp(pointerVec.current, 0.08);

    if (rootRef.current && !reducedMotion) {
      rootRef.current.rotation.y += dt * 0.22;
      rootRef.current.position.y = position[1] + Math.sin(t * 0.9) * 0.08;
    }

    if (petalsRef.current) {
      const s = 1 + bloomRef.current * 0.28;
      petalsRef.current.scale.set(s, 1 + bloomRef.current * 0.12, s);
      if (!reducedMotion) {
        petalsRef.current.rotation.z -= dt * 0.16;
      }
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    setExpanded((prev) => !prev);
    audioEngine.playInteractionChime(1.25);
    onSelect?.();
  };

  const finIndices = [0, 1, 2, 3, 4, 5];

  return (
    <group position={[position[0], 0, position[2]]}>
      {/* Grounded Octagonal Plinth */}
      <mesh position={[0, 0.14, 0]} material={pedestalMat} receiveShadow castShadow>
        <cylinderGeometry args={[1.15, 1.3, 0.28, 8]} />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <ringGeometry args={[0.92, 0.98, 8]} />
        <meshBasicMaterial color="#A68BFF" transparent opacity={0.55} side={THREE.DoubleSide} />
      </mesh>

      <group ref={rootRef} position={[0, position[1], 0]}>
        <mesh
          geometry={knotGeo}
          material={iridMat}
          onClick={handleClick}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => setHovered(false)}
          onPointerMove={(e) => pointerVec.current.set(e.pointer.x, e.pointer.y)}
        />

        <group ref={petalsRef}>
          {finIndices.map((idx) => {
            const angle = (idx / finIndices.length) * Math.PI * 2;
            return (
              <mesh
                key={idx}
                geometry={petalGeo}
                material={finMat}
                position={[Math.cos(angle) * 0.85, 0, Math.sin(angle) * 0.85]}
                rotation={[0.45, -angle, Math.PI / 4]}
              />
            );
          })}
        </group>
      </group>
    </group>
  );
}
