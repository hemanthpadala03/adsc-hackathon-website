import { createShapes } from "@/features/pillars/shapes";

/**
 * Draws the particles on a normal 2D canvas. It needs no graphics card features (WebGL),
 * so it looks the same on every computer and phone.
 */
export type PillarScene = {
  /** 0 = four pillars of light, 1 to 4 = the four themes; values in between are transitions. */
  setProgress: (value: number) => void;
  setPointer: (x: number, y: number) => void;
  clearPointer: () => void;
  start: () => void;
  stop: () => void;
};

const COLOURS = 24;
const SPRITE = 32;
const palette = [
  [96, 232, 90],
  [51, 219, 204],
  [115, 194, 255],
  [77, 128, 255],
  [255, 255, 255],
];

/** One row of small glowing dots, from green to white. Copying them is much faster than drawing. */
function createSprites(): HTMLCanvasElement {
  const sprites = document.createElement("canvas");
  sprites.width = SPRITE * COLOURS;
  sprites.height = SPRITE;
  const context = sprites.getContext("2d");
  if (!context) return sprites;
  for (let i = 0; i < COLOURS; i++) {
    const t = (i / (COLOURS - 1)) * (palette.length - 1);
    const from = Math.min(Math.floor(t), palette.length - 2);
    const rgb = palette[from]
      .map((value, c) =>
        Math.round(value + (palette[from + 1][c] - value) * (t - from)),
      )
      .join(",");
    const x = i * SPRITE + SPRITE / 2;
    const glow = context.createRadialGradient(
      x,
      SPRITE / 2,
      0,
      x,
      SPRITE / 2,
      SPRITE / 2,
    );
    glow.addColorStop(0, `rgba(255,255,255,1)`);
    glow.addColorStop(0.18, `rgba(${rgb},1)`);
    glow.addColorStop(0.45, `rgba(${rgb},0.35)`);
    glow.addColorStop(1, `rgba(${rgb},0)`);
    context.fillStyle = glow;
    context.fillRect(i * SPRITE, 0, SPRITE, SPRITE);
  }
  return sprites;
}

function smooth(from: number, to: number, value: number) {
  const t = Math.min(Math.max((value - from) / (to - from), 0), 1);
  return t * t * (3 - 2 * t);
}

/** Returns null when the browser has no canvas; the section then shows a plain list. */
export function createPillarScene(canvas: HTMLCanvasElement): PillarScene | null {
  const context = canvas.getContext("2d");
  if (!context) return null;

  const count = window.innerWidth < 768 ? 2600 : 5200;
  const shapes = createShapes(count);
  const seeds = new Float32Array(count * 4).map(() => Math.random());
  const sprites = createSprites();

  let frame = 0;
  let last = 0;
  let time = 0;
  let target = 0;
  let progress = 0;
  let reveal = 0;
  let pointer: { x: number; y: number } | null = null;
  let tiltX = 0;
  let tiltY = 0;

  const draw = (now: number) => {
    const delta = Math.min(Math.max((now - last) / 1000, 0), 0.05);
    last = now;
    time += delta;
    const ease = 1 - Math.exp(-delta * 5);
    progress += (target - progress) * ease;
    reveal = Math.min(reveal + delta / 1.6, 1);

    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const pixelWidth = Math.round(width * ratio);
    const pixelHeight = Math.round(height * ratio);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.globalCompositeOperation = "source-over";
    context.clearRect(0, 0, width, height);
    // Overlapping dots add up to brighter light.
    context.globalCompositeOperation = "lighter";

    // Wide screens: scene on the right, text on the left. Phones: scene above the text.
    const wide = width >= 700;
    const unit = wide
      ? Math.min(height * 0.36, width * 0.2)
      : Math.min(height * 0.2, width * 0.34);
    const centreX = wide ? width * 0.73 : width / 2;
    const centreY = wide ? height / 2 : height * 0.3;
    tiltX += ((pointer ? (pointer.x / width - 0.5) * 0.7 : 0) - tiltX) * ease * 0.5;
    tiltY += ((pointer ? (pointer.y / height - 0.5) * 0.4 : 0) - tiltY) * ease * 0.5;
    const yaw = Math.sin(time * 0.3) * 0.55 + tiltX;
    const pitch = 0.2 + tiltY;
    const cosYaw = Math.cos(yaw);
    const sinYaw = Math.sin(yaw);
    const cosPitch = Math.cos(pitch);
    const sinPitch = Math.sin(pitch);

    const from = Math.min(Math.floor(progress), shapes.length - 2);
    const raw = progress - from;
    const a = shapes[from];
    const b = shapes[from + 1];
    const reach = unit * unit * 0.06;

    for (let i = 0; i < count * 4; i += 4) {
      const s0 = seeds[i];
      const s1 = seeds[i + 1] - 0.5;
      const s2 = seeds[i + 2] - 0.5;
      const s3 = seeds[i + 3] - 0.5;
      // Each particle leaves at its own moment, so shapes dissolve instead of sliding.
      const m = smooth(s0 * 0.45, s0 * 0.45 + 0.55, raw);
      let x = a[i] + (b[i] - a[i]) * m;
      let y = a[i + 1] + (b[i + 1] - a[i + 1]) * m;
      let z = a[i + 2] + (b[i + 2] - a[i + 2]) * m;
      const tone = a[i + 3] + (b[i + 3] - a[i + 3]) * m;

      if (m > 0 && m < 1) {
        // In flight the particles swirl around the middle like a small galaxy.
        const flight = Math.sin(m * Math.PI);
        const turn = flight * (2.3 + s1 * 1.4);
        const swirl = x * Math.cos(turn) - z * Math.sin(turn);
        z = x * Math.sin(turn) + z * Math.cos(turn) + s3 * flight * 1.5;
        x = swirl + s1 * flight * 1.5;
        y += s2 * flight * 1.5;
      }
      if (reveal < 1) {
        // At first they are scattered as dust.
        const r = smooth(s0 * 0.5, s0 * 0.5 + 0.5, reveal);
        x = s1 * 5 + (x - s1 * 5) * r;
        y = s2 * 3.2 + (y - s2 * 3.2) * r;
        z = s3 * 3 + (z - s3 * 3) * r;
      }
      x += Math.sin(time * 1.1 + s1 * 6.3) * 0.012;
      y += Math.sin(time * 1.3 + s2 * 6.3) * 0.012;

      const wave = Math.max(Math.sin(time * 1.8 - x * 3 - y * 2 + s3 * 1.5), 0) ** 4;
      const turnedX = x * cosYaw - z * sinYaw;
      const turnedZ = x * sinYaw + z * cosYaw;
      const turnedY = y * cosPitch - turnedZ * sinPitch;
      const depth = 3.2 / (3.2 - (y * sinPitch + turnedZ * cosPitch));
      if (depth <= 0) continue;
      let screenX = centreX + turnedX * depth * unit;
      let screenY = centreY - turnedY * depth * unit;
      let light = 0;
      if (pointer) {
        // The pointer pushes particles aside.
        const dx = screenX - pointer.x;
        const dy = screenY - pointer.y;
        const distance = dx * dx + dy * dy;
        if (distance < reach * 5) {
          light = Math.exp(-distance / reach);
          const push = (light * unit * 0.2) / (Math.sqrt(distance) + 0.01);
          screenX += dx * push;
          screenY += dy * push;
        }
      }
      const size = unit * (0.03 + seeds[i + 2] * 0.024 + wave * 0.018) * depth;
      const colour = Math.min(
        Math.max(Math.round(tone * (COLOURS - 1)), 0),
        COLOURS - 1,
      );
      context.globalAlpha = Math.min(
        (0.42 + seeds[i + 3] * 0.35 + wave * 0.35 + light * 0.4) *
          Math.min(Math.max(depth - 0.3, 0.3), 1),
        1,
      );
      context.drawImage(
        sprites,
        colour * SPRITE,
        0,
        SPRITE,
        SPRITE,
        screenX - size / 2,
        screenY - size / 2,
        size,
        size,
      );
    }
    context.globalAlpha = 1;
  };

  const loop = (now: number) => {
    draw(now);
    frame = requestAnimationFrame(loop);
  };
  return {
    setProgress: (value) => {
      target = value;
    },
    setPointer: (x, y) => {
      pointer = { x, y };
    },
    clearPointer: () => {
      pointer = null;
    },
    start: () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    },
    stop: () => {
      cancelAnimationFrame(frame);
      frame = 0;
    },
  };
}
