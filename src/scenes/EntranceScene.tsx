import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { InfiniteForm } from '../artworks/InfiniteForm';
import type { PerformanceQuality } from '../types/museum';
import { QUALITY_PRESETS } from '../config/performance';
import { createRadialFloorTexture } from '../utils/threeSetup';

interface EntranceSceneProps {
  quality: PerformanceQuality;
  reducedMotion?: boolean;
  onSelectHero?: () => void;
}

export default function EntranceScene({
  quality,
  reducedMotion = false,
  onSelectHero,
}: EntranceSceneProps) {
  const { camera, pointer } = useThree();
  const motesRef = useRef<THREE.Points>(null);

  const floorTex = useMemo(() => createRadialFloorTexture(), []);
  const moteCount = Math.round(450 * QUALITY_PRESETS[quality].particleScale);

  const moteGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      pos[i * 3] = (((i * 73) % 100) / 100 - 0.5) * 18;
      pos[i * 3 + 1] = (((i * 41) % 100) / 100) * 8 + 0.3;
      pos[i * 3 + 2] = (((i * 29) % 100) / 100 - 0.5) * 16 - 2;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return geo;
  }, [moteCount]);

  const stoneMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0b0d14',
        metalness: 0.35,
        roughness: 0.45,
        map: floorTex,
      }),
    [floorTex]
  );

  const pillarMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#12151f',
        metalness: 0.5,
        roughness: 0.55,
      }),
    []
  );

  useEffect(() => {
    return () => {
      floorTex.dispose();
      moteGeo.dispose();
      stoneMat.dispose();
      pillarMat.dispose();
    };
  }, [floorTex, moteGeo, stoneMat, pillarMat]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    const targetX = pointer.x * 0.85;
    const targetY = 2.4 + pointer.y * 0.35;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, Math.min(delta * 2.5, 0.08));
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, Math.min(delta * 2.5, 0.08));
    camera.lookAt(0, 1.85, 0);

    if (motesRef.current) {
      motesRef.current.rotation.y = t * 0.018;
    }
  });

  const pillarXs = [-5.4, -3.2, 3.2, 5.4];

  return (
    <>
      <hemisphereLight args={['#7d96c9', '#0b0c10', 0.65]} />
      <directionalLight position={[5, 9, 6]} intensity={1.7} color="#f7efe3" castShadow />
      <pointLight position={[-4, 4, -2]} intensity={1.4} color="#6E92FF" distance={18} />
      <pointLight position={[4, 3.5, -3]} intensity={1.1} color="#A68BFF" distance={16} />

      {/* Grounded Architectural Atrium Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} material={stoneMat} receiveShadow>
        <planeGeometry args={[48, 48]} />
      </mesh>

      {/* Framing Monolith Colonnade */}
      {pillarXs.map((px, idx) => (
        <group key={idx} position={[px, 0, -4.5 - (idx % 2) * 1.8]}>
          <mesh position={[0, 4.2, 0]} material={pillarMat} castShadow receiveShadow>
            <boxGeometry args={[0.72, 8.4, 0.72]} />
          </mesh>
          <mesh position={[0, 4.2, 0.37]}>
            <planeGeometry args={[0.04, 7.6]} />
            <meshBasicMaterial color="#6E92FF" transparent opacity={0.45} />
          </mesh>
        </group>
      ))}

      {/* Back Architectural Aperture Portal */}
      <mesh position={[0, 4.4, -10.5]} material={pillarMat}>
        <boxGeometry args={[18, 9, 0.4]} />
      </mesh>
      <mesh position={[0, 3.8, -10.2]}>
        <planeGeometry args={[2.8, 7.2]} />
        <meshBasicMaterial color="#6E92FF" transparent opacity={0.14} />
      </mesh>

      {/* Hero Centerpiece Sculpture */}
      <InfiniteForm
        position={[0, 2.05, 0]}
        quality={quality}
        reducedMotion={reducedMotion}
        onSelect={onSelectHero}
      />

      {/* Atmospheric Particles */}
      <points ref={motesRef} geometry={moteGeo}>
        <pointsMaterial color="#b7c6eb" size={0.045} transparent opacity={0.55} sizeAttenuation />
      </points>
    </>
  );
}
