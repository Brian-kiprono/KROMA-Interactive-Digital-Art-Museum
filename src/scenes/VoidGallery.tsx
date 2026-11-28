import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { InfiniteForm } from '../artworks/InfiniteForm';
import { ParticleUniverse } from '../artworks/ParticleUniverse';
import { createRadialFloorTexture } from '../utils/threeSetup';
import type { PerformanceQuality } from '../types/museum';

export interface GallerySceneProps {
  quality: PerformanceQuality;
  reducedMotion?: boolean;
  focusedArtworkSlug: string | null;
  interactionTrigger: number;
  onSelectArtwork: (slug: string) => void;
}

export default function VoidGallery({
  quality,
  reducedMotion = false,
  focusedArtworkSlug,
  interactionTrigger,
  onSelectArtwork,
}: GallerySceneProps) {
  const floorTex = useMemo(() => createRadialFloorTexture(), []);
  const floorMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#08090f',
        metalness: 0.45,
        roughness: 0.35,
        map: floorTex,
      }),
    [floorTex]
  );
  const wallMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0d1018',
        metalness: 0.3,
        roughness: 0.65,
      }),
    []
  );

  useEffect(() => {
    return () => {
      floorTex.dispose();
      floorMat.dispose();
      wallMat.dispose();
    };
  }, [floorTex, floorMat, wallMat]);

  return (
    <>
      <hemisphereLight args={['#8aa4d6', '#06070a', 0.6]} />
      <directionalLight position={[6, 10, 5]} intensity={1.65} color="#f5ede0" castShadow />
      <pointLight position={[-3.2, 4.5, 1.5]} intensity={1.8} color="#6E92FF" distance={16} />
      <pointLight position={[3.5, 3.8, -1.5]} intensity={1.5} color="#A68BFF" distance={14} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} material={floorMat} receiveShadow>
        <planeGeometry args={[52, 52]} />
      </mesh>

      {/* Architectural Dark Slabs & Light Slits */}
      {[-7.5, 7.5].map((x, i) => (
        <group key={i} position={[x, 4.5, -3]}>
          <mesh material={wallMat}>
            <boxGeometry args={[0.5, 9, 18]} />
          </mesh>
          <mesh position={[x > 0 ? -0.27 : 0.27, 0, -2]}>
            <planeGeometry args={[0.06, 7.8]} />
            <meshBasicMaterial color="#6E92FF" transparent opacity={0.5} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 4.8, -9.5]} material={wallMat}>
        <boxGeometry args={[18, 9.6, 0.5]} />
      </mesh>

      <InfiniteForm
        position={[-2.6, 2.0, 0.5]}
        quality={quality}
        reducedMotion={reducedMotion}
        isFocused={focusedArtworkSlug === 'infinite-form'}
        interactionTrigger={focusedArtworkSlug === 'infinite-form' ? interactionTrigger : 0}
        onSelect={() => onSelectArtwork('infinite-form')}
      />
      <ParticleUniverse
        position={[3.2, 2.1, -1.6]}
        quality={quality}
        reducedMotion={reducedMotion}
        isFocused={focusedArtworkSlug === 'particle-universe'}
        interactionTrigger={focusedArtworkSlug === 'particle-universe' ? interactionTrigger : 0}
        onSelect={() => onSelectArtwork('particle-universe')}
      />
    </>
  );
}
