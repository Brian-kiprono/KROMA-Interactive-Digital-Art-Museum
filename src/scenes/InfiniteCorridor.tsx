import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { FracturedDimension } from '../artworks/FracturedDimension';
import { createRadialFloorTexture } from '../utils/threeSetup';
import { SCRATCH_EULER, SCRATCH_MAT4, SCRATCH_QUAT, SCRATCH_VEC3_A, SCRATCH_VEC3_B } from '../utils/threeSetup';
import type { GallerySceneProps } from './VoidGallery';

const ARCH_COUNT = 16;

export default function InfiniteCorridor({
  quality,
  reducedMotion = false,
  focusedArtworkSlug,
  interactionTrigger,
  onSelectArtwork,
}: GallerySceneProps) {
  const leftPillarRef = useRef<THREE.InstancedMesh>(null);
  const rightPillarRef = useRef<THREE.InstancedMesh>(null);
  const lintelRef = useRef<THREE.InstancedMesh>(null);

  const floorTex = useMemo(() => createRadialFloorTexture(), []);
  const floorMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0a0a0f',
        metalness: 0.45,
        roughness: 0.35,
        map: floorTex,
      }),
    [floorTex]
  );

  const concreteMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#171922',
        metalness: 0.22,
        roughness: 0.72,
      }),
    []
  );

  const pillarGeo = useMemo(() => new THREE.BoxGeometry(0.55, 6.8, 0.55), []);
  const lintelGeo = useMemo(() => new THREE.BoxGeometry(9.2, 0.45, 0.55), []);

  useEffect(() => {
    SCRATCH_QUAT.setFromEuler(SCRATCH_EULER.set(0, 0, 0));
    SCRATCH_VEC3_B.set(1, 1, 1);

    for (let i = 0; i < ARCH_COUNT; i++) {
      const z = 5 - i * 2.6;
      if (leftPillarRef.current) {
        SCRATCH_VEC3_A.set(-4.3, 3.4, z);
        SCRATCH_MAT4.compose(SCRATCH_VEC3_A, SCRATCH_QUAT, SCRATCH_VEC3_B);
        leftPillarRef.current.setMatrixAt(i, SCRATCH_MAT4);
      }
      if (rightPillarRef.current) {
        SCRATCH_VEC3_A.set(4.3, 3.4, z);
        SCRATCH_MAT4.compose(SCRATCH_VEC3_A, SCRATCH_QUAT, SCRATCH_VEC3_B);
        rightPillarRef.current.setMatrixAt(i, SCRATCH_MAT4);
      }
      if (lintelRef.current) {
        SCRATCH_VEC3_A.set(0, 6.8, z);
        SCRATCH_MAT4.compose(SCRATCH_VEC3_A, SCRATCH_QUAT, SCRATCH_VEC3_B);
        lintelRef.current.setMatrixAt(i, SCRATCH_MAT4);
      }
    }

    if (leftPillarRef.current) {
      leftPillarRef.current.instanceMatrix.needsUpdate = true;
      leftPillarRef.current.computeBoundingSphere();
    }
    if (rightPillarRef.current) {
      rightPillarRef.current.instanceMatrix.needsUpdate = true;
      rightPillarRef.current.computeBoundingSphere();
    }
    if (lintelRef.current) {
      lintelRef.current.instanceMatrix.needsUpdate = true;
      lintelRef.current.computeBoundingSphere();
    }
  }, []);

  useEffect(() => {
    return () => {
      floorTex.dispose();
      floorMat.dispose();
      concreteMat.dispose();
      pillarGeo.dispose();
      lintelGeo.dispose();
    };
  }, [floorTex, floorMat, concreteMat, pillarGeo, lintelGeo]);

  return (
    <>
      <hemisphereLight args={['#c8c4bc', '#09090d', 0.65]} />
      <directionalLight position={[4, 10, 8]} intensity={1.7} color="#f5efe6" castShadow />
      <pointLight position={[0, 4.5, -1.5]} intensity={1.8} color="#E5DFD3" distance={16} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -10]} material={floorMat} receiveShadow>
        <planeGeometry args={[28, 64]} />
      </mesh>

      {/* Instanced 16-Bay Monolithic Colonnade */}
      <instancedMesh ref={leftPillarRef} args={[pillarGeo, concreteMat, ARCH_COUNT]} />
      <instancedMesh ref={rightPillarRef} args={[pillarGeo, concreteMat, ARCH_COUNT]} />
      <instancedMesh ref={lintelRef} args={[lintelGeo, concreteMat, ARCH_COUNT]} />

      <FracturedDimension
        position={[0, 2.0, -1.5]}
        quality={quality}
        reducedMotion={reducedMotion}
        isFocused={focusedArtworkSlug === 'fractured-dimension'}
        interactionTrigger={interactionTrigger}
        onSelect={() => onSelectArtwork('fractured-dimension')}
      />
    </>
  );
}
