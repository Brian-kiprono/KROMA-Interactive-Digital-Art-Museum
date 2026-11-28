import type { PerformanceQuality } from '../types/museum';
import { LiquidIdentity } from './LiquidIdentity';
import { ChromaticBloom } from './ChromaticBloom';
import { ParticleUniverse } from './ParticleUniverse';
import { FracturedDimension } from './FracturedDimension';
import { OrganicPulse } from './OrganicPulse';
import { LightArchitecture } from './LightArchitecture';
import { InfiniteForm } from './InfiniteForm';
import { LivingCanvas } from './LivingCanvas';

interface ArtworkRendererProps {
  slug: string;
  position?: [number, number, number];
  isFocused?: boolean;
  interactionTrigger?: number;
  quality?: PerformanceQuality;
  reducedMotion?: boolean;
  onSelect?: () => void;
}

export function ArtworkRenderer({
  slug,
  position,
  isFocused,
  interactionTrigger,
  quality = 'balanced',
  reducedMotion = false,
  onSelect,
}: ArtworkRendererProps) {
  switch (slug) {
    case 'liquid-identity':
      return (
        <LiquidIdentity
          position={position}
          isFocused={isFocused}
          interactionTrigger={interactionTrigger}
          quality={quality}
          reducedMotion={reducedMotion}
          onSelect={onSelect}
        />
      );
    case 'chromatic-bloom':
      return (
        <ChromaticBloom
          position={position}
          isFocused={isFocused}
          interactionTrigger={interactionTrigger}
          quality={quality}
          reducedMotion={reducedMotion}
          onSelect={onSelect}
        />
      );
    case 'particle-universe':
      return (
        <ParticleUniverse
          position={position}
          isFocused={isFocused}
          interactionTrigger={interactionTrigger}
          quality={quality}
          reducedMotion={reducedMotion}
          onSelect={onSelect}
        />
      );
    case 'fractured-dimension':
      return (
        <FracturedDimension
          position={position}
          isFocused={isFocused}
          interactionTrigger={interactionTrigger}
          quality={quality}
          reducedMotion={reducedMotion}
          onSelect={onSelect}
        />
      );
    case 'organic-pulse':
      return (
        <OrganicPulse
          position={position}
          isFocused={isFocused}
          interactionTrigger={interactionTrigger}
          quality={quality}
          reducedMotion={reducedMotion}
          onSelect={onSelect}
        />
      );
    case 'light-architecture':
      return (
        <LightArchitecture
          position={position}
          isFocused={isFocused}
          interactionTrigger={interactionTrigger}
          quality={quality}
          reducedMotion={reducedMotion}
          onSelect={onSelect}
        />
      );
    case 'infinite-form':
      return (
        <InfiniteForm
          position={position}
          isFocused={isFocused}
          interactionTrigger={interactionTrigger}
          quality={quality}
          reducedMotion={reducedMotion}
          onSelect={onSelect}
        />
      );
    case 'living-canvas':
      return (
        <LivingCanvas
          position={position}
          isFocused={isFocused}
          interactionTrigger={interactionTrigger}
          quality={quality}
          reducedMotion={reducedMotion}
          onSelect={onSelect}
        />
      );
    default:
      return null;
  }
}
