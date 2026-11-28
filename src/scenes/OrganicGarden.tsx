import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { OrganicPulse } from '../artworks/OrganicPulse';
import { QUALITY_PRESETS } from '../config/performance';
import { createRadialFloorTexture } from '../utils/threeSetup';
import type { GallerySceneProps } from './VoidGallery';

export default function OrganicGarden({
  quality,
  reducedMotion = false,
  focusedArtworkSlug,
  interactionTrigger,
  onSelectArtwork,
}: GallerySceneProps) {
  const sporesRef = useRef<THREE.Points>(null);
  const floorTex = useMemo(() => createRadialFloorTexture(), []);
  const sporeCount = Math.round(600 * QUALITY_PRESETS[quality].particleScale);

  const sporeGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(sporeCount * 3);
    for (let i = 0; i < sporeCount; i++) {
      const ang = (i * 2.399) % (Math.PI * 2);
      const rad = 1.6 + ((i * 19) % 100) / 16;
      pos[i * 3] = Math.cos(ang) * rad;
      pos[i * 3 + 1] = 0.25 + ((i * 37) % 100) / 22;
      pos[i * 3 + 2] = Math.sin(ang) * rad;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return geo;
  }, [sporeCount]);

  const floorMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#081210',
        metalness: 0.25,
        roughness: 0.65,
        map: floorTex,
      }),
    [floorTex]
  );

  const stemMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#122622',
        metalness: 0.4,
        roughness: 0.45,
      }),
    []
  );

  useEffect(() => {
    return () => {
      floorTex.dispose();
      sporeGeo.dispose();
      floorMat.dispose();
      stemMat.dispose();
    };
  }, [floorTex, sporeGeo, floorMat, stemMat]);

  useFrame((state) => {
    if (sporesRef.current && !reducedMotion) {
      sporesRef.current.rotation.y = state.clock.elapsedTime * 0.03;
    }
  });

  const stemPositions: Array<[number, number, number]> = [
    [-4.2, 1.8, -2.5],
    [-3.4, 2.2, 2.6],
    [3.9, 2.4, -2.0],
    [4.4, 1.5, 2.4],
    [-1.8, 2.6, -5.2],
    [2.1, 2.8, -5.0],
  ];

  return (
    <>
      <hemisphereLight args={['#6de3c0', '#06100e', 0.65]} />
      <directionalLight position={[4, 9, 4]} intensity={1.4} color="#e5f9f2" castShadow />
      <pointLight position={[0, 4.2, 0]} intensity={1.9} color="#5CE0B8" distance={15} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} material={floorMat} receiveShadow>
        <planeGeometry args={[48, 48]} />
      </mesh>

      {/* Sculptural Botanical Slate Stems */}
      {stemPositions.map(([x, h, z], idx) => (
        <group key={idx} position={[x, 0, z]}>
          <mesh position={[0, h / 2, 0]} material={stemMat} castShadow>
            <cylinderGeometry args={[0.08, 0.2, h, 16]} />
          </mesh>
          <mesh position={[0, h + 0.16, 0]}>
            <sphereGeometry args={[0.14, 16, 16]} />
            <meshBasicMaterial color="#5CE0B8" transparent opacity={0.65} />
          </mesh>
        </group>
      ))}

      <points ref={sporesRef} geometry={sporeGeo}>
        <pointsMaterial color="#8ff0d2" size={0.05} transparent opacity={0.65} sizeAttenuation />
      </points>

      <OrganicPulse
        position={[0, 1.9, 0]}
        quality={quality}
        reducedMotion={reducedMotion}
        isFocused={focusedArtworkSlug === 'organic-pulse'}
        interactionTrigger={interactionTrigger}
        onSelect={() => onSelectArtwork('organic-pulse')}
      />
    </>
  );
}
