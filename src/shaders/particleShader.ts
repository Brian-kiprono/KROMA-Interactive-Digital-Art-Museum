import * as THREE from 'three';

export function createParticleUniverseMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uMode: { value: 0 }, // 0 = Attract, 1 = Repel, 2 = Vortex
      uPointer: { value: new THREE.Vector3(0, 0, 0) },
      uPixelRatio: { value: 1 },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uMode;
      uniform vec3 uPointer;
      uniform float uPixelRatio;

      attribute float aScale;
      attribute float aPhase;

      varying float vAlpha;
      varying float vMix;

      void main() {
        vec3 pos = position;
        float angle = uTime * 0.25 + aPhase * 6.2831;

        if (uMode < 0.5) {
          // Attract: gentle orbital condensation
          float c = cos(uTime * 0.22);
          float s = sin(uTime * 0.22);
          pos.xz = mat2(c, -s, s, c) * pos.xz;
          pos.y += sin(angle) * 0.16;
        } else if (uMode < 1.5) {
          // Repel: radial breathing expansion
          vec3 dir = normalize(pos + vec3(0.0001));
          pos += dir * (0.65 + sin(uTime * 1.4 + aPhase * 6.28) * 0.35);
        } else {
          // Vortex: helical swirl
          float r = length(pos.xz);
          float twist = uTime * 0.65 + (2.4 - r) * 0.7;
          float ct = cos(twist);
          float st = sin(twist);
          pos.xz = mat2(ct, -st, st, ct) * pos.xz;
          pos.y += cos(uTime * 0.9 + r * 2.0) * 0.22;
        }

        // Pointer influence
        float d = distance(pos, uPointer);
        float force = smoothstep(2.2, 0.0, d);
        vec3 pushDir = normalize(pos - uPointer + vec3(0.001));
        pos += pushDir * force * (uMode > 0.5 && uMode < 1.5 ? 0.95 : -0.45);

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = max(1.5, (18.0 * aScale * uPixelRatio) / max(1.0, -mvPosition.z));

        vAlpha = smoothstep(14.0, 2.0, -mvPosition.z) * (0.45 + 0.55 * sin(uTime + aPhase * 6.28));
        vMix = fract(aPhase + force * 0.5);
      }
    `,
    fragmentShader: /* glsl */ `
      varying float vAlpha;
      varying float vMix;

      void main() {
        float dist = length(gl_PointCoord - vec2(0.5));
        if (dist > 0.5) discard;
        float glow = pow(1.0 - dist * 2.0, 2.2);

        vec3 colA = vec3(0.43, 0.57, 1.0);
        vec3 colB = vec3(0.96, 0.94, 0.91);
        vec3 color = mix(colA, colB, vMix);

        gl_FragColor = vec4(color, glow * clamp(vAlpha, 0.15, 0.95));
      }
    `,
  });
}
