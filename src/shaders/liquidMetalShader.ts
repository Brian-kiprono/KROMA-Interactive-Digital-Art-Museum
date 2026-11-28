import * as THREE from 'three';
import { GLSL_SIMPLEX_NOISE_3D } from './glslNoise';

export function createLiquidMetalMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSurge: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uHover: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uSurge;
      uniform vec2 uPointer;
      uniform float uHover;

      varying vec3 vNormal;
      varying vec3 vWorldPos;
      varying float vDisp;

      ${GLSL_SIMPLEX_NOISE_3D}

      vec3 displacePos(vec3 p) {
        float t = uTime * 0.55;
        float n1 = snoise(p * 1.45 + vec3(t, -t * 0.7, t * 0.4));
        float n2 = snoise(p * 2.9 - vec3(t * 1.1, t * 0.5, -t * 0.8)) * 0.35;
        float pointerWave = sin(p.x * 3.2 + uPointer.x * 3.0 + uTime * 2.0) * 0.08 * (0.35 + uHover * 0.65);
        float surgeWave = sin(length(p.xy) * 6.0 - uTime * 6.0) * 0.16 * uSurge;
        float disp = (n1 * 0.22 + n2 * 0.16 + pointerWave + surgeWave) * (1.0 + uSurge * 0.75);
        return p + normal * disp;
      }

      void main() {
        vec3 displaced = displacePos(position);
        vDisp = length(displaced - position);

        // Approximate displaced normal using tangent perturbations
        vec3 up = abs(normal.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
        vec3 tangent = normalize(cross(up, normal));
        vec3 bitangent = cross(normal, tangent);
        float eps = 0.035;
        vec3 dT = displacePos(position + tangent * eps) - displaced;
        vec3 dB = displacePos(position + bitangent * eps) - displaced;
        vec3 calcNormal = normalize(cross(dT, dB));
        if (dot(calcNormal, normal) < 0.0) calcNormal = -calcNormal;

        vNormal = normalize(normalMatrix * calcNormal);
        vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uSurge;
      uniform float uHover;

      varying vec3 vNormal;
      varying vec3 vWorldPos;
      varying float vDisp;

      void main() {
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        vec3 n = normalize(vNormal);
        float fresnel = pow(1.0 - max(0.0, dot(viewDir, n)), 2.8);

        // Synthetic studio reflection bands (mercury / chrome look)
        vec3 refl = reflect(-viewDir, n);
        float horizonBand = smoothstep(-0.25, 0.45, refl.y);
        float specularBand = pow(max(0.0, dot(refl, normalize(vec3(0.6, 0.85, 0.4)))), 18.0);
        float rimBand = pow(max(0.0, dot(refl, normalize(vec3(-0.7, 0.3, -0.6)))), 10.0);

        vec3 darkMercury = vec3(0.05, 0.06, 0.085);
        vec3 brushedSilver = vec3(0.76, 0.81, 0.90);
        vec3 coolAccent = vec3(0.42, 0.58, 1.0);

        vec3 base = mix(darkMercury, brushedSilver, horizonBand * 0.82);
        base += vec3(0.95, 0.96, 1.0) * specularBand * 0.95;
        base += coolAccent * rimBand * (0.35 + uHover * 0.35 + uSurge * 0.55);
        base += mix(brushedSilver, coolAccent, 0.45) * fresnel * (0.65 + uSurge * 0.5);
        base += coolAccent * vDisp * 0.35;

        gl_FragColor = vec4(base, 1.0);
      }
    `,
  });
}
