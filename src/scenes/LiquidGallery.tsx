import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { LiquidIdentity } from '../artworks/LiquidIdentity';
import { createRadialFloorTexture } from '../utils/threeSetup';
import type { GallerySceneProps } from './VoidGallery';

export default function LiquidGallery({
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
        color: '#0a0c12',
        metalness: 0.65,
        roughness: 0.24,
        map: floorTex,
      }),
    [floorTex]
  );
  const columnMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1b202c',
        metalness: 0.78,
        roughness: 0.28,
      }),
    []
  );

  useEffect(() => {
    return () => {
      floorTex.dispose();
      floorMat.dispose();
      columnMat.dispose();
    };
  }, [floorTex, floorMat, columnMat]);

  const colonnadeAngles = Array.from({ length: 10 }, (_, i) => (i / 10) * Math.PI * 2);

  return (
    <>
      <hemisphereLight args={['#a5b8d9', '#090b10', 0.7]} />
      <directionalLight position={[4, 9, 6]} intensity={1.8} color="#f5efe6" castShadow />
      <pointLight position={[0, 5.2, 0]} intensity={2.2} color="#c8d8f0" distance={15} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} material={floorMat} receiveShadow>
        <planeGeometry args={[46, 46]} />
      </mesh>

      {/* Stepped Circular Reflection Basin */}
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.1, 4.6, 64]} />
        <meshStandardMaterial color="#0e1420" metalness={0.85} roughness={0.12} />
      </mesh>

      {/* Circular Brushed Steel Perimeter Colonnade */}
      {colonnadeAngles.map((ang, idx) => (
        <group key={idx} position={[Math.cos(ang) * 7.5, 0, Math.sin(ang) * 7.5]}>
          <mesh position={[0, 3.8, 0]} material={columnMat} castShadow>
            <cylinderGeometry args={[0.24, 0.28, 7.6, 20]} />
          </mesh>
        </group>
      ))}

      <LiquidIdentity
        position={[0, 1.9, 0]}
        quality={quality}
        reducedMotion={reducedMotion}
        isFocused={focusedArtworkSlug === 'liquid-identity'}
        interactionTrigger={interactionTrigger}
        onSelect={() => onSelectArtwork('liquid-identity')}
      />
    </>
  );
}
