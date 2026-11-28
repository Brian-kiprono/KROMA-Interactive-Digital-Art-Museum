import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { LightArchitecture } from '../artworks/LightArchitecture';
import { createRadialFloorTexture } from '../utils/threeSetup';
import type { GallerySceneProps } from './VoidGallery';

export default function LightArchive({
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
        color: '#07090f',
        metalness: 0.72,
        roughness: 0.2,
        map: floorTex,
      }),
    [floorTex]
  );

  const ceilingGridGeo = useMemo(() => {
    const pts: number[] = [];
    for (let i = -8; i <= 8; i += 2) {
      pts.push(i, 6.2, -10, i, 6.2, 6);
    }
    for (let j = -10; j <= 6; j += 2) {
      pts.push(-8, 6.2, j, 8, 6.2, j);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return geo;
  }, []);

  const lineMat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: '#4c88c4',
        transparent: true,
        opacity: 0.35,
      }),
    []
  );

  useEffect(() => {
    return () => {
      floorTex.dispose();
      floorMat.dispose();
      ceilingGridGeo.dispose();
      lineMat.dispose();
    };
  }, [floorTex, floorMat, ceilingGridGeo, lineMat]);

  return (
    <>
      <hemisphereLight args={['#8cc8ff', '#07090e', 0.65]} />
      <directionalLight position={[5, 10, 5]} intensity={1.6} color="#eef6ff" castShadow />
      <pointLight position={[0, 4.8, 0]} intensity={2.1} color="#7CC7FF" distance={16} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} material={floorMat} receiveShadow>
        <planeGeometry args={[48, 48]} />
      </mesh>

      {/* Luminous Overhead Vector Grid */}
      <lineSegments geometry={ceilingGridGeo} material={lineMat} />

      {/* Calibrated Vertical Light Pillars */}
      {[-5.5, 5.5].map((x) =>
        [-4.5, 1.5].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 3.1, z]}>
            <cylinderGeometry args={[0.025, 0.025, 6.2, 8]} />
            <meshBasicMaterial color="#7CC7FF" transparent opacity={0.45} />
          </mesh>
        ))
      )}

      <LightArchitecture
        position={[0, 2.1, 0]}
        quality={quality}
        reducedMotion={reducedMotion}
        isFocused={focusedArtworkSlug === 'light-architecture'}
        interactionTrigger={interactionTrigger}
        onSelect={() => onSelectArtwork('light-architecture')}
      />
    </>
  );
}
