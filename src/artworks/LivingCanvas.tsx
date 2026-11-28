import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { createLivingCanvasMaterial } from '../shaders/livingCanvasShader';
import type { InstallationProps } from './LiquidIdentity';
import { audioEngine } from '../utils/audioEngine';

export function LivingCanvas({
  position = [2.8, 1.9, -0.5],
  interactionTrigger = 0,
  reducedMotion = false,
  onSelect,
}: InstallationProps) {
  const [regime, setRegime] = useState(0);
  const [hovered, setHovered] = useState(false);
  const rippleRef = useRef(0);
  const pointerTarget = useRef(new THREE.Vector2(0.5, 0.5));

  const material = useMemo(() => createLivingCanvasMaterial(), []);
  const canvasGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(2.7, 1.9, 48, 32);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      pos.setZ(i, -Math.pow(x * 0.45, 2) * 0.25);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const frameMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#141720',
        metalness: 0.78,
        roughness: 0.25,
      }),
    []
  );

  useEffect(() => {
    if (interactionTrigger > 0) {
      setRegime((r) => (r + 1) % 4);
      rippleRef.current = 1.0;
    }
  }, [interactionTrigger]);

  useEffect(() => {
    return () => {
      material.dispose();
      canvasGeo.dispose();
      frameMat.dispose();
    };
  }, [material, canvasGeo, frameMat]);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = reducedMotion ? 0.3 : state.clock.elapsedTime;
    rippleRef.current = THREE.MathUtils.damp(rippleRef.current, 0, 2.5, dt);

    material.uniforms.uTime.value = t;
    material.uniforms.uRegime.value = regime;
    material.uniforms.uRipple.value = rippleRef.current;
    material.uniforms.uPointer.value.lerp(pointerTarget.current, 0.1);
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    setRegime((r) => (r + 1) % 4);
    rippleRef.current = 1.0;
    audioEngine.playInteractionChime(1.4);
    onSelect?.();
  };

  return (
    <group position={[position[0], 0, position[2]]} rotation={[0, -0.32, 0]}>
      {/* Architectural Stand */}
      <mesh position={[0, 0.45, -0.18]} material={frameMat} castShadow>
        <boxGeometry args={[0.14, 0.9, 0.14]} />
      </mesh>
      <mesh position={[0, 0.06, -0.12]} material={frameMat} receiveShadow>
        <boxGeometry args={[1.8, 0.12, 0.9]} />
      </mesh>

      {/* Curved Living Shader Surface + Outer Rim */}
      <group position={[0, position[1], 0]}>
        <mesh
          geometry={canvasGeo}
          material={material}
          onClick={handleClick}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => setHovered(false)}
          onPointerMove={(e) => {
            if (e.uv) {
              pointerTarget.current.copy(e.uv);
            }
          }}
        />
        <mesh position={[0, -1.0, -0.05]} material={frameMat}>
          <boxGeometry args={[2.8, 0.08, 0.1]} />
        </mesh>
        <mesh position={[0, 1.0, -0.05]} material={frameMat}>
          <boxGeometry args={[2.8, 0.08, 0.1]} />
        </mesh>
      </group>
    </group>
  );
}
