import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { ChromaticBloom } from '../artworks/ChromaticBloom';
import { LivingCanvas } from '../artworks/LivingCanvas';
import { createRadialFloorTexture } from '../utils/threeSetup';
import type { GallerySceneProps } from './VoidGallery';

export default function ChromaticChamber({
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
        color: '#0c0a16',
        metalness: 0.4,
        roughness: 0.35,
        map: floorTex,
      }),
    [floorTex]
  );
  const ribMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#2d234a',
        metalness: 0.25,
        roughness: 0.2,
        transparent: true,
        opacity: 0.45,
      }),
    []
  );

  useEffect(() => {
    return () => {
      floorTex.dispose();
      floorMat.dispose();
      ribMat.dispose();
    };
  }, [floorTex, floorMat, ribMat]);

  return (
    <>
      <hemisphereLight args={['#a99bff', '#0c0814', 0.7]} />
      <directionalLight position={[5, 8, 5]} intensity={1.55} color="#f5ecf8" castShadow />
      <pointLight position={[-3.5, 4, 2]} intensity={2.0} color="#A68BFF" distance={14} />
      <pointLight position={[3.5, 3.8, 1]} intensity={1.8} color="#6E92FF" distance={14} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} material={floorMat} receiveShadow>
        <planeGeometry args={[48, 48]} />
      </mesh>

      {/* Translucent Chromatic Architectural Ribs */}
      {[-4, -1.5, 1.5, 4].map((z, idx) => (
        <mesh key={idx} position={[0, 3.5, z - 4]} material={ribMat}>
          <torusGeometry args={[6.8, 0.08, 12, 64, Math.PI]} />
        </mesh>
      ))}

      <ChromaticBloom
        position={[-2.7, 1.85, 0.4]}
        quality={quality}
        reducedMotion={reducedMotion}
        isFocused={focusedArtworkSlug === 'chromatic-bloom'}
        interactionTrigger={focusedArtworkSlug === 'chromatic-bloom' ? interactionTrigger : 0}
        onSelect={() => onSelectArtwork('chromatic-bloom')}
      />
      <LivingCanvas
        position={[2.8, 1.9, -0.5]}
        quality={quality}
        reducedMotion={reducedMotion}
        isFocused={focusedArtworkSlug === 'living-canvas'}
        interactionTrigger={focusedArtworkSlug === 'living-canvas' ? interactionTrigger : 0}
        onSelect={() => onSelectArtwork('living-canvas')}
      />
    </>
  );
}
