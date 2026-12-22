import { createShapes } from "@/features/pillars/shapes";

/**
 * Draws the particles with plain WebGL, so no 3D library has to be downloaded.
 * All positions stay on the graphics card; each frame only sends a few numbers.
 */
const vertexShader = `
attribute vec4 a0, a1, a2, a3, a4;
attribute vec4 seed;
uniform float time, progress, reveal, unit;
uniform vec2 offset, size, pointer, tilt;
varying vec3 colour;
varying float alpha;

vec4 shape(float i) {
  if (i < 0.5) return a0;
  if (i < 1.5) return a1;
  if (i < 2.5) return a2;
  if (i < 3.5) return a3;
  return a4;
}
vec3 palette(float t) {
  vec3 green = vec3(0.34, 0.86, 0.22), teal = vec3(0.20, 0.86, 0.80);
  vec3 sky = vec3(0.45, 0.76, 1.0), blue = vec3(0.30, 0.50, 1.0), white = vec3(1.0);
  if (t < 0.25) return mix(green, teal, t * 4.0);
  if (t < 0.5) return mix(teal, sky, t * 4.0 - 1.0);
  if (t < 0.75) return mix(sky, blue, t * 4.0 - 2.0);
  return mix(blue, white, t * 4.0 - 3.0);
}
mat2 spin(float a) { return mat2(cos(a), -sin(a), sin(a), cos(a)); }

void main() {
  float from = min(floor(progress), 3.0);
  float raw = progress - from;
  // Each particle leaves at its own moment, so shapes dissolve instead of sliding.
  float m = smoothstep(seed.x * 0.45, seed.x * 0.45 + 0.55, raw);
  vec4 a = shape(from), b = shape(from + 1.0);
  vec3 p = mix(a.xyz, b.xyz, m);
  float flight = sin(m * 3.14159);

  // In flight the particles swirl around the middle like a small galaxy.
  p.xz *= spin(flight * (1.6 + seed.y * 1.4));
  p += (seed.yzw - 0.5) * flight * 1.5;
  p.y += sin(p.x * 3.0 + time + seed.z * 6.28) * flight * 0.18;

  // Before the scene is reached they are scattered as dust.
  vec3 dust = (seed.yzw - 0.5) * vec3(5.0, 3.2, 3.0);
  p = mix(dust, p, smoothstep(seed.x * 0.5, seed.x * 0.5 + 0.5, reveal));

  p += 0.012 * sin(time * vec3(1.1, 1.3, 0.9) + seed.yzw * 6.28);
  p.xz *= spin(sin(time * 0.22) * 0.5 + tilt.x);
  p.yz *= spin(0.2 + tilt.y);

  float depth = 3.2 / (3.2 - p.z);
  vec2 pixel = p.xy * depth * unit;
  vec2 screen = pixel + offset;

  // The pointer pushes particles aside.
  vec2 away = screen - pointer;
  float push = exp(-dot(away, away) / (unit * unit * 0.06));
  screen += normalize(away + 0.001) * push * unit * 0.2;

  gl_Position = vec4(screen / size * 2.0, 0.0, 1.0);
  float tone = mix(a.w, b.w, m);
  float wave = pow(0.5 + 0.5 * sin(time * 1.8 - p.x * 3.0 - p.y * 2.0 + seed.w * 1.5), 6.0);
  colour = palette(tone) * (0.8 + wave * 0.9) + push * 0.4;
  alpha = (0.5 + 0.5 * seed.w) * clamp(depth - 0.35, 0.25, 1.0) * mix(0.25, 1.0, reveal);
  gl_PointSize = unit * (0.013 + seed.z * 0.014 + wave * 0.008) * depth;
}`;

const fragmentShader = `
precision mediump float;
varying vec3 colour;
varying float alpha;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float glow = smoothstep(1.0, 0.0, d);
  // Alpha 0 with premultiplied colour means light is only ever added, never a dark edge.
  gl_FragColor = vec4(colour * alpha * glow * glow * 1.1, 0.0);
}`;

export type PillarScene = {
  /** 0 = four pillars of light, 1 to 4 = the four themes; values in between are transitions. */
  setProgress: (value: number) => void;
  setPointer: (x: number, y: number) => void;
  clearPointer: () => void;
  start: () => void;
  stop: () => void;
  destroy: () => void;
};

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

/** Returns null when WebGL is not available; the section then shows a plain list. */
export function createPillarScene(canvas: HTMLCanvasElement): PillarScene | null {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false });
  if (!gl) return null;
  const vertex = compile(gl, gl.VERTEX_SHADER, `precision highp float;${vertexShader}`);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentShader);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const count = window.innerWidth < 768 ? 7000 : 15000;
  const seeds = new Float32Array(count * 4).map(() => Math.random());
  [...createShapes(count), seeds].forEach((data, i) => {
    const location = gl.getAttribLocation(program, i < 5 ? `a${i}` : "seed");
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, 4, gl.FLOAT, false, 0, 0);
  });
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const u = {
    time: uniform("time"),
    progress: uniform("progress"),
    reveal: uniform("reveal"),
    unit: uniform("unit"),
    offset: uniform("offset"),
    size: uniform("size"),
    pointer: uniform("pointer"),
    tilt: uniform("tilt"),
  };

  let frame = 0;
  let last = 0;
  let time = 0;
  let target = 0;
  let progress = 0;
  let reveal = 0;
  let pointer: [number, number] | null = null;
  const tilt = [0, 0];
  const far: [number, number] = [1e5, 1e5];

  const draw = (now: number) => {
    const delta = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += delta;
    const ease = 1 - Math.exp(-delta * 5);
    progress += (target - progress) * ease;
    reveal = Math.min(reveal + delta / 1.8, 1);

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(canvas.clientHeight * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    // Wide screens: scene on the right, text on the left. Phones: scene above the text.
    const wide = canvas.clientWidth >= 768;
    const unit = wide
      ? Math.min(height * 0.36, width * 0.19)
      : Math.min(height * 0.2, width * 0.34);
    const goal = pointer
      ? [
          (pointer[0] / canvas.clientWidth - 0.5) * 0.7,
          (pointer[1] / canvas.clientHeight - 0.5) * 0.4,
        ]
      : [0, 0];
    tilt[0] += (goal[0] - tilt[0]) * ease * 0.5;
    tilt[1] += (goal[1] - tilt[1]) * ease * 0.5;
    const spot = pointer
      ? [pointer[0] * ratio - width / 2, height / 2 - pointer[1] * ratio]
      : far;

    gl.uniform1f(u.time, time);
    gl.uniform1f(u.progress, progress);
    gl.uniform1f(u.reveal, reveal);
    gl.uniform1f(u.unit, unit);
    gl.uniform2f(u.offset, wide ? width * 0.23 : 0, wide ? 0 : height * 0.2);
    gl.uniform2f(u.size, width, height);
    gl.uniform2f(u.pointer, spot[0], spot[1]);
    gl.uniform2f(u.tilt, tilt[0], tilt[1]);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, count);
    frame = requestAnimationFrame(draw);
  };

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };
  return {
    setProgress: (value) => {
      target = value;
    },
    setPointer: (x, y) => {
      pointer = [x, y];
    },
    clearPointer: () => {
      pointer = null;
    },
    start: () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    },
    stop,
    destroy: () => {
      stop();
      gl.deleteProgram(program);
    },
  };
}
