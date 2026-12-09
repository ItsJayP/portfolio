/**
 * Frost Field shaders (GLSL ES 1.0 / WebGL1 for the widest device support).
 *
 * How it works, in four layers:
 *  1. Domain-warped noise: we offset the noise lookup by *another* noise field, which turns
 *     blobby noise into flowing, organic structure.
 *  2. Ridged noise (1 - |noise|)² draws thin bright ridges → reads as ice crystal veins.
 *  3. A trail texture (a 2D canvas the cursor paints into, uploaded every frame) masks the
 *     frost out ("melt") and its gradient bends the noise lookup (fake refraction).
 *  4. A thin heat-coloured rim where melted meets frozen — the one place the accent appears.
 */

export const vertex = /* glsl */ `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

export const fragment = /* glsl */ `
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform float uScroll;   // 0 → 1 as the hero scrolls away
uniform float uIntro;    // 0 → 1 frost grows in from the edges
uniform sampler2D uTrail;
uniform vec3 uInk;
uniform vec3 uFrost;
uniform vec3 uHeat;

varying vec2 vUv;

// --- 2D simplex noise (Ashima Arts / Ian McEwan, MIT) ---
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x  * x0.x   + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float fbm3(vec2 p) {
  float f = 0.0, a = 0.5;
  for (int i = 0; i < 3; i++) { f += a * snoise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return f;
}

float ridged(vec2 p) {
  float f = 0.0, a = 0.55;
  for (int i = 0; i < 4; i++) {
    float n = 1.0 - abs(snoise(p));
    f += a * n * n;
    p = p * 2.07 + vec2(3.1, 1.3);
    a *= 0.5;
  }
  return f;
}

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y; // aspect-correct, centred
  float t = uTime * 0.035;

  // Trail + its gradient (central differences) for refraction.
  float texel = 1.0 / 256.0;
  float trail = texture2D(uTrail, vUv).r;
  float tx = texture2D(uTrail, vUv + vec2(texel * 2.0, 0.0)).r - texture2D(uTrail, vUv - vec2(texel * 2.0, 0.0)).r;
  float ty = texture2D(uTrail, vUv + vec2(0.0, texel * 2.0)).r - texture2D(uTrail, vUv - vec2(0.0, texel * 2.0)).r;
  vec2 refr = vec2(tx, ty) * 0.35;

  // Domain warp.
  vec2 q = vec2(fbm3(p * 1.4 + t), fbm3(p * 1.4 - t + 4.2));
  vec2 wp = p * 2.1 + q * 0.85 + refr;
  float crystal = ridged(wp * 1.35 + vec2(t * 0.6, -t * 0.4));
  float haze = fbm3(wp * 0.55 - t) * 0.5 + 0.5;

  // Frost grows inward from the edges during the intro.
  float edge = length(p * vec2(0.85, 1.15));
  float front = mix(1.5, -0.4, uIntro);
  float grown = smoothstep(front, front + 0.45, edge + (haze - 0.5) * 0.5);
  float density = mix(0.55, 1.0, smoothstep(0.0, 1.0, edge)) * (1.0 + uScroll * 0.9);

  float melt = smoothstep(0.1, 0.55, trail);
  float frost = grown * density * (1.0 - melt);

  vec3 col = uInk;
  col += uFrost * (crystal * 0.12 + haze * 0.035) * frost;
  col += uFrost * smoothstep(0.86, 1.0, crystal) * 0.22 * frost;          // sparkle on vein peaks
  float rim = smoothstep(0.1, 0.25, trail) * (1.0 - smoothstep(0.25, 0.6, trail));
  col += uHeat * rim * 0.5 * grown;                                       // heat at the melt line
  col += uFrost * melt * 0.015;                                           // clear "glass" where melted

  col *= 1.0 - 0.5 * smoothstep(0.55, 1.45, edge);                        // vignette
  col *= 1.0 - uScroll * 0.35;                                            // dim as we leave
  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 255.0;            // dither: kills banding
  gl_FragColor = vec4(col, 1.0);
}
`;
