import * as THREE from 'three';
import { GLSL_COSINE_PALETTE, GLSL_SIMPLEX_NOISE_3D } from './glslNoise';

export function createChromaticMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uBloom: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    },
    transparent: true,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uBloom;

      varying vec3 vNormal;
      varying vec3 vWorldPos;
      varying vec2 vUv;

      ${GLSL_SIMPLEX_NOISE_3D}

      void main() {
        vUv = uv;
        float wave = snoise(position * 1.3 + vec3(uTime * 0.35)) * (0.06 + uBloom * 0.14);
        vec3 pos = position + normal * wave;
        vNormal = normalize(normalMatrix * normal);
        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uBloom;
      uniform vec2 uPointer;

      varying vec3 vNormal;
      varying vec3 vWorldPos;
      varying vec2 vUv;

      ${GLSL_COSINE_PALETTE}

      void main() {
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        vec3 n = normalize(vNormal);
        float ndotv = abs(dot(viewDir, n));
        float fresnel = pow(1.0 - ndotv, 2.2);

        float phase = ndotv * 1.4 + uTime * 0.12 + uPointer.x * 0.35 + uBloom * 0.5;
        vec3 irid = cosinePalette(
          phase,
          vec3(0.45, 0.42, 0.58),
          vec3(0.35, 0.38, 0.42),
          vec3(1.0, 1.0, 1.0),
          vec3(0.55, 0.65, 0.85)
        );

        vec3 core = vec3(0.08, 0.09, 0.16);
        vec3 color = mix(core, irid, 0.35 + fresnel * 0.85);
        color += vec3(0.65, 0.55, 1.0) * pow(fresnel, 2.0) * (0.5 + uBloom * 0.5);

        float alpha = clamp(0.48 + fresnel * 0.5, 0.0, 0.96);
        gl_FragColor = vec4(color, alpha);
      }
    `,
  });
}
