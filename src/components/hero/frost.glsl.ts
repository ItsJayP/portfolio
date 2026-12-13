/**
 * "Glacier topography" shaders (GLSL ES 1.0 / WebGL1 for the widest device support).
 *
 * The hero is a contour map of a slowly shifting terrain. How it works:
 *  1. Height field: domain-warped fBm noise (noise whose lookup is offset by more noise),
 *     drifting very slowly over time.
 *  2. Isolines: multiply height by N and draw a line wherever it crosses a whole number.
 *     `fwidth()` (screen-space derivative) tells us how fast the value changes per pixel, so
 *     every line is exactly ~1px and antialiased at any resolution. Every 5th line is an
 *     "index contour", drawn heavier — like a real survey map.
 *  3. The cursor is a heat source: a trail texture (a small 2D canvas the pointer paints into)
 *     is added to the height, so contours bend around it and leave a wake that settles back.
 *     Lines near the heat warm to the accent colour — the only place it appears.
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
#extension GL_OES_standard_derivatives : enable
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform float uScroll;   // 0 → 1 as the hero scrolls away
uniform float uIntro;    // 0 → 1 contours draw outward from the centre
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

float fbm(vec2 p) {
  float f = 0.0, a = 0.5;
  for (int i = 0; i < 3; i++) { f += a * snoise(p); p = p * 1.9 + vec2(1.7, 9.2); a *= 0.42; }
  return f;
}

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

// Antialiased line wherever v crosses an integer. Width is in pixels thanks to fwidth().
float isoline(float v, float widthPx) {
  float fw = max(fwidth(v), 1e-4);
  float d = abs(fract(v - 0.5) - 0.5);       // distance to nearest integer, in v-units
  return 1.0 - smoothstep(0.0, fw * widthPx, d);
}

// The trail texture is small (256²) and stretched ~5× across the screen; plain bilinear sampling
// puts kinks in the contours. A 9-tap tent blur makes the heat field smooth enough for clean lines.
float trailAt(vec2 uv) {
  vec2 o = vec2(1.5 / 256.0);
  float c = texture2D(uTrail, uv).r * 4.0;
  c += (texture2D(uTrail, uv + vec2(o.x, 0.0)).r + texture2D(uTrail, uv - vec2(o.x, 0.0)).r
      + texture2D(uTrail, uv + vec2(0.0, o.y)).r + texture2D(uTrail, uv - vec2(0.0, o.y)).r) * 2.0;
  c += texture2D(uTrail, uv + o).r + texture2D(uTrail, uv - o).r
     + texture2D(uTrail, uv + vec2(o.x, -o.y)).r + texture2D(uTrail, uv + vec2(-o.x, o.y)).r;
  return c / 16.0;
}

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y; // aspect-correct, centred
  float t = uTime * 0.018;
  float trail = trailAt(vUv);

  // Terrain height: gently warped fBm, drifting slowly.
  vec2 q = p * 0.62;                         // large, calm landforms
  vec2 warp = vec2(fbm(q + vec2(t, -t * 0.6)), fbm(q + vec2(5.2, 1.3) - t * 0.8));
  float h = fbm(q * 1.1 + warp * 0.32 + vec2(0.0, t * 0.4));
  h += smoothstep(0.0, 1.0, trail) * 0.32;                         // heat raises the terrain → contours bend around the cursor

  // Contours get denser as you scroll away (like zooming out of the map).
  float density = mix(18.0, 28.0, uScroll); // contours per unit of height — raise for more lines
  float v = h * density;
  float minor = isoline(v, 0.75);            // hairline
  float major = isoline(v / 5.0, 1.15);      // every 5th contour, slightly heavier

  // Where lines would crowd into moiré, fade them out.
  minor *= 1.0 - smoothstep(0.35, 0.7, fwidth(v));

  // Intro: contours draw outward from the centre.
  float r = length(p);
  float R = uIntro * 1.9;
  float reveal = 1.0 - smoothstep(R - 0.45, R, r);

  float heat = smoothstep(0.03, 0.35, trail);
  float alpha = minor * 0.065 + major * 0.11;
  alpha *= 1.0 + heat * 4.0;                 // lines glow warmer and brighter near the heat
  alpha *= 1.0 - 0.7 * smoothstep(0.35, 1.25, r); // vignette
  alpha *= (1.0 - uScroll * 0.55) * reveal;

  vec3 col = uInk;
  col += uFrost * 0.012 * smoothstep(-0.35, 0.55, h) * reveal; // faint elevation shading, not flat black
  col = mix(col, mix(uFrost, uHeat, heat), clamp(alpha, 0.0, 1.0));

  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 255.0; // dither: kills banding
  gl_FragColor = vec4(col, 1.0);
}
`;
