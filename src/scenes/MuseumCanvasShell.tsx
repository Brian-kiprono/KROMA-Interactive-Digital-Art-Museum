import { useEffect, useState, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { detectWebGLCapability, QUALITY_PRESETS } from '../config/performance';
import type { PerformanceQuality } from '../types/museum';
import { StudioEnvironment } from './StudioEnvironment';

interface MuseumCanvasShellProps {
  children: ReactNode;
  quality: PerformanceQuality;
  backgroundColor?: string;
  fogColor?: string;
  fogDensity?: number;
  fallbackImage?: string;
  fallbackTitle?: string;
  fallbackDescription?: string;
  className?: string;
  cameraPosition?: [number, number, number];
  cameraFov?: number;
}

export function MuseumCanvasShell({
  children,
  quality,
  backgroundColor = '#07080B',
  fogColor = '#07080B',
  fogDensity = 0.032,
  fallbackImage = '/src/assets/images/museum_atrium_fallback_1795904023823.jpg',
  fallbackTitle = 'Architectural WebGL View',
  fallbackDescription = 'Interactive 3D exhibition rendering is currently unavailable on this device. Editorial museum archives remain fully accessible.',
  className = 'w-full h-full',
  cameraPosition = [0, 3.0, 11.0],
  cameraFov = 46,
}: MuseumCanvasShellProps) {
  const [capability] = useState(() => detectWebGLCapability());
  const [contextLost, setContextLost] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  const preset = QUALITY_PRESETS[quality];
  const dpr: [number, number] = capability.isSoftwareGl ? [1, 1] : [1, preset.dprMax];

  useEffect(() => {
    setContextLost(false);
  }, [retryKey]);

  if (!capability.supported || contextLost) {
    return (
      <div className={`relative overflow-hidden bg-[#07080B] ${className}`}>
        <img
          src={fallbackImage}
          alt={fallbackTitle}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080B] via-[#07080B]/60 to-transparent" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center p-6 text-center">
          <p className="font-mono text-xs tracking-widest text-[#A7ADB8] uppercase">
            {contextLost ? 'WebGL Context Suspended' : '2D Architectural Fallback'}
          </p>
          <h2 className="mt-2 font-serif text-3xl text-[#F4F1EA]">{fallbackTitle}</h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#A7ADB8]">
            {fallbackDescription}
          </p>
          <button
            type="button"
            onClick={() => setRetryKey((k) => k + 1)}
            className="mt-6 border border-[#F4F1EA]/25 bg-[#101218] px-5 py-2.5 text-xs font-medium tracking-wider text-[#F4F1EA] uppercase transition-colors hover:border-[#6E92FF] hover:text-[#6E92FF] whitespace-nowrap shrink-0"
          >
            Restore 3D Viewport
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <Canvas
        key={retryKey}
        dpr={dpr}
        shadows={preset.enableShadows && !capability.isSoftwareGl}
        camera={{ position: cameraPosition, fov: cameraFov, near: 0.1, far: 120 }}
        gl={{
          antialias: !capability.isSoftwareGl,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        onCreated={({ gl }) => {
          gl.outputColorSpace = THREE.SRGBColorSpace;
          const canvas = gl.domElement;
          const handleLost = (e: Event) => {
            e.preventDefault();
            setContextLost(true);
          };
          const handleRestored = () => {
            setContextLost(false);
          };
          canvas.addEventListener('webglcontextlost', handleLost, false);
          canvas.addEventListener('webglcontextrestored', handleRestored, false);
        }}
      >
        <color attach="background" args={[backgroundColor]} />
        <fogExp2 attach="fog" args={[fogColor, fogDensity]} />
        <StudioEnvironment />
        {children}
      </Canvas>
    </div>
  );
}
