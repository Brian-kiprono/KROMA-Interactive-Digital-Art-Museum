import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import type { InstallationProps } from './LiquidIdentity';
import { audioEngine } from '../utils/audioEngine';

function createHyperbolicRibbonCurve(): THREE.CatmullRomCurve3 {
  const pts: THREE.Vector3[] = [];
  const steps = 64;
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const x = (Math.sin(a) + 2 * Math.sin(2 * a)) * 0.42;
    const y = (Math.cos(a) - 2 * Math.cos(2 * a)) * 0.42;
    const z = -Math.sin(3 * a) * 0.55;
    pts.push(new THREE.Vector3(x, y, z));
  }
  return new THREE.CatmullRomCurve3(pts, true);
}

export function InfiniteForm({
  position = [-2.6, 2.0, 0.5],
  interactionTrigger = 0,
  reducedMotion = false,
  onSelect,
}: InstallationProps) {
  const sculptureRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const [direction, setDirection] = useState(1);
  const [hovered, setHovered] = useState(false);

  const ribbonGeo = useMemo(() => {
    const curve = createHyperbolicRibbonCurve();
    return new THREE.TubeGeometry(curve, 180, 0.145, 24, true);
  }, []);

  const silverMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#e8e4dc',
        metalness: 0.94,
        roughness: 0.14,
        clearcoat: 0.8,
        clearcoatRoughness: 0.12,
      }),
    []
  );

  const darkRingMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1b1f2b',
        metalness: 0.85,
        roughness: 0.25,
      }),
    []
  );

  const plinthMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0e1017',
        metalness: 0.2,
        roughness: 0.72,
      }),
    []
  );

  useEffect(() => {
    if (interactionTrigger > 0) {
      setDirection((d) => -d);
    }
  }, [interactionTrigger]);

  useEffect(() => {
    return () => {
      ribbonGeo.dispose();
      silverMat.dispose();
      darkRingMat.dispose();
      plinthMat.dispose();
    };
  }, [ribbonGeo, silverMat, darkRingMat, plinthMat]);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = reducedMotion ? 0.3 : state.clock.elapsedTime;

    if (sculptureRef.current && !reducedMotion) {
      sculptureRef.current.rotation.y += dt * 0.24 * direction;
      sculptureRef.current.rotation.x = Math.sin(t * 0.3) * 0.18;
      sculptureRef.current.position.y = position[1] + Math.sin(t * 0.7) * 0.06;
    }

    if (ringARef.current && !reducedMotion) {
      ringARef.current.rotation.z += dt * 0.16 * direction;
    }
    if (ringBRef.current && !reducedMotion) {
      ringBRef.current.rotation.x -= dt * 0.2 * direction;
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    setDirection((d) => -d);
    audioEngine.playInteractionChime(0.88);
    onSelect?.();
  };

  return (
    <group position={[position[0], 0, position[2]]}>
      <mesh position={[0, 0.12, 0]} material={plinthMat} receiveShadow>
        <cylinderGeometry args={[1.35, 1.5, 0.24, 48]} />
      </mesh>
      <group ref={sculptureRef} position={[0, position[1], 0]}>
        <mesh
          geometry={ribbonGeo}
          material={silverMat}
          onClick={handleClick}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => setHovered(false)}
          castShadow
        />
        <mesh ref={ringARef} rotation={[Math.PI / 3, 0.2, 0]} material={darkRingMat}>
          <torusGeometry args={[1.65, 0.022, 16, 96]} />
        </mesh>
        <mesh ref={ringBRef} rotation={[-Math.PI / 4, 0.6, 0]} material={silverMat}>
          <torusGeometry args={[1.82, 0.012, 12, 96]} />
        </mesh>
      </group>
    </group>
  );
}
