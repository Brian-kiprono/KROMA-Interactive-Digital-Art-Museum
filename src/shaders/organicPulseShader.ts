import * as THREE from 'three';
import { GLSL_SIMPLEX_NOISE_3D } from './glslNoise';

export function createOrganicPulseMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uHover: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uPulse;
      uniform float uHover;

      varying vec3 vNormal;
      varying vec3 vWorldPos;
      varying float vBreath;

      ${GLSL_SIMPLEX_NOISE_3D}

      void main() {
        float breath = sin(uTime * 1.2 + position.y * 2.2) * 0.08;
        float organic = snoise(position * 1.65 + vec3(0.0, uTime * 0.32, 0.0)) * 0.22;
        float pulseWave = sin(position.y * 5.0 - uTime * 5.5) * 0.12 * uPulse;
        float disp = breath + organic + pulseWave;

        vBreath = disp;
        vec3 pos = position + normal * disp;
        vNormal = normalize(normalMatrix * normal);
        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uPulse;
      uniform float uHover;

      varying vec3 vNormal;
      varying vec3 vWorldPos;
      varying float vBreath;

      void main() {
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        vec3 n = normalize(vNormal);
        float fresnel = pow(1.0 - max(0.0, dot(viewDir, n)), 2.4);

        vec3 deepMoss = vec3(0.04, 0.11, 0.10);
        vec3 seafoam = vec3(0.36, 0.88, 0.72);
        vec3 warmCore = vec3(0.82, 0.94, 0.88);

        float ridge = smoothstep(-0.1, 0.28, vBreath);
        vec3 color = mix(deepMoss, seafoam, ridge * 0.55 + fresnel * 0.75);
        color += warmCore * pow(fresnel, 3.0) * (0.45 + uHover * 0.3 + uPulse * 0.75);

        gl_FragColor = vec4(color, 1.0);
      }
    `,
  });
}
