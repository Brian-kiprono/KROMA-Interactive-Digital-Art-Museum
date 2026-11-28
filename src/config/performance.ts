import type { PerformanceQuality } from '../types/museum';

export interface QualityPresetConfig {
  id: PerformanceQuality;
  label: string;
  description: string;
  dprMax: number;
  particleScale: number;
  shadowMapSize: number;
  enableShadows: boolean;
  geometrySegments: number;
}

export const QUALITY_PRESETS: Record<PerformanceQuality, QualityPresetConfig> = {
  high: {
    id: 'high',
    label: 'High',
    description: 'Full shader resolution, high particle density, soft shadows.',
    dprMax: 2,
    particleScale: 1.0,
    shadowMapSize: 1024,
    enableShadows: true,
    geometrySegments: 64,
  },
  balanced: {
    id: 'balanced',
    label: 'Balanced',
    description: 'Calibrated geometry detail and 1.5x pixel cap for smooth 60fps.',
    dprMax: 1.5,
    particleScale: 0.6,
    shadowMapSize: 512,
    enableShadows: true,
    geometrySegments: 48,
  },
  performance: {
    id: 'performance',
    label: 'Performance',
    description: 'Lightweight particles, 1.0x pixel ratio, minimal GPU overhead.',
    dprMax: 1,
    particleScale: 0.35,
    shadowMapSize: 256,
    enableShadows: false,
    geometrySegments: 32,
  },
};

export interface WebGLCapabilityReport {
  supported: boolean;
  isSoftwareGl: boolean;
  rendererName: string;
}

let cachedReport: WebGLCapabilityReport | null = null;

export function detectWebGLCapability(): WebGLCapabilityReport {
  if (cachedReport) return cachedReport;
  if (typeof document === 'undefined') {
    return { supported: true, isSoftwareGl: false, rendererName: 'SSR' };
  }

  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);

    if (!gl) {
      cachedReport = { supported: false, isSoftwareGl: false, rendererName: 'Unavailable' };
      return cachedReport;
    }

    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || 'WebGL');
    gl.getExtension('WEBGL_lose_context')?.loseContext();

    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    cachedReport = {
      supported: true,
      isSoftwareGl,
      rendererName: gpu,
    };
    return cachedReport;
  } catch {
    cachedReport = { supported: false, isSoftwareGl: false, rendererName: 'Error' };
    return cachedReport;
  }
}

export function getInitialQualityProfile(): PerformanceQuality {
  const cap = detectWebGLCapability();
  if (cap.isSoftwareGl) return 'performance';
  if (typeof window !== 'undefined') {
    const cores = navigator.hardwareConcurrency || 4;
    const isNarrow = window.innerWidth < 768;
    if (isNarrow || cores <= 4) return 'balanced';
  }
  return 'high';
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
