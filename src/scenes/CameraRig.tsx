import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import gsap from 'gsap';
import type { CameraPreset } from '../types/museum';

interface CameraRigProps {
  preset: CameraPreset;
  bounds?: {
    minDistance: number;
    maxDistance: number;
    minPolarAngle: number;
    maxPolarAngle: number;
    minY: number;
  };
  reducedMotion?: boolean;
  isSoftwareGl?: boolean;
  enableZoom?: boolean;
  enableOrbit?: boolean;
}

export function CameraRig({
  preset,
  bounds = {
    minDistance: 3.5,
    maxDistance: 16,
    minPolarAngle: 0.4,
    maxPolarAngle: Math.PI / 2 - 0.06,
    minY: 0.8,
  },
  reducedMotion = false,
  isSoftwareGl = false,
  enableZoom = true,
  enableOrbit = true,
}: CameraRigProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();
  const tweenRef = useRef<gsap.core.Timeline | null>(null);
  const activeTarget = useRef(new THREE.Vector3(...preset.target));

  useEffect(() => {
    tweenRef.current?.kill();

    if (reducedMotion) {
      camera.position.set(...preset.position);
      activeTarget.current.set(...preset.target);
      if (controlsRef.current) {
        controlsRef.current.target.copy(activeTarget.current);
        controlsRef.current.update();
      }
      if (preset.fov && camera instanceof THREE.PerspectiveCamera) {
        camera.fov = preset.fov;
        camera.updateProjectionMatrix();
      }
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'power3.inOut', duration: 1.35 } });
    tl.to(
      camera.position,
      {
        x: preset.position[0],
        y: preset.position[1],
        z: preset.position[2],
      },
      0
    );
    tl.to(
      activeTarget.current,
      {
        x: preset.target[0],
        y: preset.target[1],
        z: preset.target[2],
        onUpdate: () => {
          if (controlsRef.current) {
            controlsRef.current.target.copy(activeTarget.current);
          }
        },
      },
      0
    );

    if (preset.fov && camera instanceof THREE.PerspectiveCamera) {
      tl.to(
        camera,
        {
          fov: preset.fov,
          onUpdate: () => camera.updateProjectionMatrix(),
        },
        0
      );
    }

    tweenRef.current = tl;
    return () => {
      tl.kill();
    };
  }, [preset.position[0], preset.position[1], preset.position[2], preset.target[0], preset.target[1], preset.target[2], preset.fov, camera, reducedMotion]);

  useFrame(() => {
    if (camera.position.y < bounds.minY) {
      camera.position.y = bounds.minY;
    }
    if (controlsRef.current) {
      controlsRef.current.update();
    }
  });

  if (!enableOrbit) {
    return null;
  }

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping={!isSoftwareGl}
      dampingFactor={0.05}
      enablePan={false}
      enableZoom={enableZoom}
      minDistance={bounds.minDistance}
      maxDistance={bounds.maxDistance}
      minPolarAngle={bounds.minPolarAngle}
      maxPolarAngle={bounds.maxPolarAngle}
      onStart={() => {
        tweenRef.current?.kill();
      }}
    />
  );
}
