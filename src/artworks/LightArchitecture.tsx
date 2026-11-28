import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import type { InstallationProps } from './LiquidIdentity';
import { audioEngine } from '../utils/audioEngine';

export function LightArchitecture({
  position = [0, 2.1, 0],
  interactionTrigger = 0,
  reducedMotion = false,
  onSelect,
}: InstallationProps) {
  const outerRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Group>(null);
  const [phaseShift, setPhaseShift] = useState(0);
  const [hovered, setHovered] = useState(false);

  const lineGeo = useMemo(() => {
    const box = new THREE.BoxGeometry(2.1, 2.1, 2.1);
    const edges = new THREE.EdgesGeometry(box);
    box.dispose();
    return edges;
  }, []);

  const lineMat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: '#7CC7FF',
        transparent: true,
        opacity: 0.9,
      }),
    []
  );

  const beamMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#b8e2ff',
        transparent: true,
        opacity: 0.78,
      }),
    []
  );

  const obsidianMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0e1118',
        metalness: 0.85,
        roughness: 0.16,
      }),
    []
  );

  useEffect(() => {
    if (interactionTrigger > 0) {
      setPhaseShift((p) => (p + 1) % 4);
    }
  }, [interactionTrigger]);

  useEffect(() => {
    return () => {
      lineGeo.dispose();
      lineMat.dispose();
      beamMat.dispose();
      obsidianMat.dispose();
    };
  }, [lineGeo, lineMat, beamMat, obsidianMat]);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = reducedMotion ? 0.2 : state.clock.elapsedTime;
    const phaseOffset = phaseShift * (Math.PI / 4);

    if (outerRef.current && !reducedMotion) {
      outerRef.current.rotation.y = THREE.MathUtils.lerp(
        outerRef.current.rotation.y,
        t * 0.15 + phaseOffset,
        0.08
      );
      outerRef.current.rotation.x = Math.sin(t * 0.25) * 0.18;
    }

    if (innerRef.current && !reducedMotion) {
      innerRef.current.rotation.y = -t * 0.26 - phaseOffset;
      innerRef.current.rotation.z = Math.cos(t * 0.35) * 0.22;
    }

    beamMat.opacity = 0.58 + Math.sin(t * 2.1 + phaseShift) * 0.2 + (hovered ? 0.18 : 0);
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    setPhaseShift((p) => (p + 1) % 4);
    audioEngine.playInteractionChime(1.5);
    onSelect?.();
  };

  return (
    <group position={[position[0], 0, position[2]]}>
      <mesh position={[0, 0.1, 0]} material={obsidianMat} receiveShadow>
        <boxGeometry args={[2.5, 0.2, 2.5]} />
      </mesh>

      <group position={[0, position[1], 0]}>
        <group ref={outerRef}>
          <lineSegments geometry={lineGeo} material={lineMat} />
          <lineSegments geometry={lineGeo} material={lineMat} rotation={[0, Math.PI / 4, 0]} scale={0.82} />
          {/* 4 Vertical Light Conduits */}
          {[
            [-1.05, -1.05],
            [1.05, -1.05],
            [-1.05, 1.05],
            [1.05, 1.05],
          ].map(([x, z], idx) => (
            <mesh key={idx} position={[x, 0, z]} material={beamMat}>
              <cylinderGeometry args={[0.016, 0.016, 2.35, 8]} />
            </mesh>
          ))}
        </group>

        <group ref={innerRef}>
          <mesh
            material={obsidianMat}
            onClick={handleClick}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHovered(true);
            }}
            onPointerOut={() => setHovered(false)}
          >
            <octahedronGeometry args={[0.68, 0]} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={beamMat}>
            <torusGeometry args={[0.98, 0.014, 10, 64]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
