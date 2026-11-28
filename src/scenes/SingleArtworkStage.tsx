import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { ArtworkRenderer } from '../artworks/ArtworkRenderer';
import { CameraRig } from './CameraRig';
import { createRadialFloorTexture } from '../utils/threeSetup';
import type { PerformanceQuality } from '../types/museum';

interface SingleArtworkStageProps {
  artworkSlug: string;
  accentHex: string;
  quality: PerformanceQuality;
  reducedMotion?: boolean;
  isSoftwareGl?: boolean;
  interactionTrigger: number;
  onInteract?: () => void;
}

export default function SingleArtworkStage({
  artworkSlug,
  accentHex,
  quality,
  reducedMotion = false,
  isSoftwareGl = false,
  interactionTrigger,
  onInteract,
}: SingleArtworkStageProps) {
  const floorTex = useMemo(() => createRadialFloorTexture(), []);
  const floorMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#090b12',
        metalness: 0.45,
        roughness: 0.35,
        map: floorTex,
      }),
    [floorTex]
  );

  useEffect(() => {
    return () => {
      floorTex.dispose();
      floorMat.dispose();
    };
  }, [floorTex, floorMat]);

  return (
    <>
      <hemisphereLight args={['#a4b7dc', '#07080d', 0.7]} />
      <directionalLight position={[5, 8, 5]} intensity={1.75} color="#f7f1e6" castShadow />
      <pointLight position={[-3.5, 4, 2.5]} intensity={1.6} color={accentHex} distance={14} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} material={floorMat} receiveShadow>
        <planeGeometry args={[28, 28]} />
      </mesh>

      <ArtworkRenderer
        slug={artworkSlug}
        position={[0, 1.9, 0]}
        isFocused
        quality={quality}
        reducedMotion={reducedMotion}
        interactionTrigger={interactionTrigger}
        onSelect={onInteract}
      />

      <CameraRig
        preset={{ position: [0, 2.35, 5.4], target: [0, 1.85, 0], fov: 44 }}
        bounds={{
          minDistance: 3.1,
          maxDistance: 9.5,
          minPolarAngle: 0.35,
          maxPolarAngle: Math.PI / 2 - 0.08,
          minY: 0.8,
        }}
        reducedMotion={reducedMotion}
        isSoftwareGl={isSoftwareGl}
      />
    </>
  );
}
