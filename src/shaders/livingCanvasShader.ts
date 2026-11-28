import * as THREE from 'three';

export function createLivingCanvasMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uRegime: { value: 0 },
      uRipple: { value: 0 },
    },
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormal;
      uniform float uTime;
      uniform float uRipple;

      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec3 pos = position;
        pos.z += sin(uv.x * 6.2831 + uTime * 0.8) * 0.04 + sin(uv.y * 8.0 - uTime * 3.0) * 0.05 * uRipple;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec2 uPointer;
      uniform float uRegime;
      uniform float uRipple;

      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.02;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = vUv;
        float distToPointer = distance(uv, uPointer);
        float pointerInfluence = exp(-distToPointer * 4.5);

        vec2 q = vec2(
          fbm(uv * 3.2 + vec2(uTime * 0.08, 0.0)),
          fbm(uv * 3.2 + vec2(5.2, 1.3 - uTime * 0.06))
        );
        vec2 r = vec2(
          fbm(uv * 3.5 + 3.2 * q + vec2(1.7, 9.2) + pointerInfluence * 0.65),
          fbm(uv * 3.5 + 3.2 * q + vec2(8.3, 2.8) + uTime * 0.05)
        );
        float f = fbm(uv * 2.8 + 2.5 * r);

        // Four curated museum pigment regimes
        vec3 p0A = vec3(0.04, 0.06, 0.14);
        vec3 p0B = vec3(0.43, 0.57, 1.0);
        vec3 p1A = vec3(0.08, 0.04, 0.15);
        vec3 p1B = vec3(0.68, 0.55, 1.0);
        vec3 p2A = vec3(0.11, 0.09, 0.07);
        vec3 p2B = vec3(0.92, 0.85, 0.72);
        vec3 p3A = vec3(0.05, 0.09, 0.10);
        vec3 p3B = vec3(0.45, 0.82, 0.74);

        float idx = mod(uRegime, 4.0);
        vec3 darkTone = p0A;
        vec3 lightTone = p0B;
        if (idx >= 1.0 && idx < 2.0) {
          darkTone = p1A;
          lightTone = p1B;
        } else if (idx >= 2.0 && idx < 3.0) {
          darkTone = p2A;
          lightTone = p2B;
        } else if (idx >= 3.0) {
          darkTone = p3A;
          lightTone = p3B;
        }

        vec3 col = mix(darkTone, lightTone, smoothstep(0.22, 0.86, f));
        col += vec3(0.95, 0.94, 0.90) * pow(f, 3.5) * 0.35;
        col += lightTone * pointerInfluence * (0.28 + uRipple * 0.35);

        // Subtle gallery frame vignette
        float vig = smoothstep(0.0, 0.08, uv.x) * smoothstep(1.0, 0.92, uv.x)
                  * smoothstep(0.0, 0.08, uv.y) * smoothstep(1.0, 0.92, uv.y);
        col *= mix(0.45, 1.0, vig);

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}
