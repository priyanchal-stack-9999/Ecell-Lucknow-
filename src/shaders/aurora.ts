export const auroraVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

/* Hex-signal field — unique E-CELL motif, not generic aurora soup */
export const auroraFragment = /* glsl */ `
precision highp float;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

// Hexagonal distance field
float hexDist(vec2 p) {
  p = abs(p);
  float c = dot(p, normalize(vec2(1.0, 1.73205)));
  c = max(c, p.x);
  return c;
}

vec2 hexCenter(vec2 p) {
  vec2 r = vec2(1.0, 1.73205);
  vec2 h = r * 0.5;
  vec2 a = mod(p, r) - h;
  vec2 b = mod(p - h, r) - h;
  return dot(a, a) < dot(b, b) ? a : b;
}

void main() {
  vec2 uv = vUv;
  vec2 p = (gl_FragCoord.xy - 0.5 * uResolution) / min(uResolution.x, uResolution.y);
  float t = uTime * 0.18;

  // drifting hex lattice
  vec2 hp = p * 4.2 + vec2(t * 0.15, -t * 0.08);
  vec2 hc = hexCenter(hp);
  float hd = hexDist(hc);
  float cell = smoothstep(0.48, 0.42, hd);
  float grid = smoothstep(0.02, 0.0, abs(hd - 0.42));

  float n = noise(p * 2.5 + t * 0.3);
  float heat = smoothstep(0.2, 0.9, n + length(p) * -0.15);

  // Signal Foundry palette
  vec3 ink = vec3(0.047, 0.051, 0.063);
  vec3 panel = vec3(0.094, 0.106, 0.141);
  vec3 signal = vec3(1.0, 0.306, 0.0);
  vec3 foundry = vec3(0.106, 0.302, 1.0);
  vec3 volt = vec3(0.910, 0.773, 0.278);

  vec3 col = mix(ink, panel, 0.55 + 0.45 * cell);

  // diagonal signal beam
  float beam = abs(p.x * 0.7 + p.y * 1.1 - sin(t) * 0.2);
  beam = exp(-beam * 8.0) * (0.35 + 0.25 * sin(t * 2.0));
  col += signal * beam * 0.55;
  col += foundry * exp(-abs(p.x - 0.35 + sin(t * 0.7) * 0.2) * 10.0) * 0.18;

  // hex edges light up near mouse
  vec2 m = (uMouse - 0.5) * vec2(uResolution.x / uResolution.y, 1.0);
  float prox = exp(-length(p - m) * 3.2);
  col += mix(signal, foundry, 0.4) * grid * (0.25 + prox * 1.4);
  col += volt * heat * prox * 0.35;

  // sparse signal sparks
  float spark = pow(noise(uv * uResolution * 0.25 + t), 40.0);
  col += mix(signal, volt, 0.5) * spark * 1.2;

  // vignette
  float vig = smoothstep(1.4, 0.25, length(p * vec2(1.15, 1.0)));
  col *= vig;
  col = col * 0.92 + ink * 0.08;

  gl_FragColor = vec4(col, 1.0);
}
`;
