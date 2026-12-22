/**
 * Point clouds for the pillar scene. Every shape has the same number of points, so each
 * particle has a place in every shape and can travel from one to the next.
 * A point is x, y, z (about -1 to 1) plus a colour position from 0 to 1:
 * 0 green, 0.25 teal, 0.5 light blue, 0.75 electric blue, 1 white.
 */
type Point = [x: number, y: number, z: number, colour: number];
type Random = () => number;

/** Small seeded generator, so the shapes look the same on every visit. */
function createRandom(seed: number): Random {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const TAU = Math.PI * 2;

function onSphere(random: Random, radius: number): [number, number, number] {
  const z = random() * 2 - 1;
  const angle = random() * TAU;
  const r = Math.sqrt(1 - z * z) * radius;
  return [Math.cos(angle) * r, Math.sin(angle) * r, z * radius];
}

/** The opening shape: four twisting pillars of light, one colour for each theme. */
function lightPillars(random: Random): Point {
  const pillar = Math.floor(random() * 4);
  const corner = (pillar / 4) * TAU + Math.PI / 4;
  const y = random() * 2 - 1;
  // A square outline that turns as it rises. Most points sit on the edges.
  const side = Math.floor(random() * 4);
  const along = random() < 0.45 ? 1 : random() * 2 - 1;
  const half = 0.13 * (1 - 0.35 * (y * 0.5 + 0.5));
  const turn = y * 1.9 + (side * TAU) / 4 + pillar * 0.4;
  const x = Math.cos(turn) * half - Math.sin(turn) * along * half;
  const z = Math.sin(turn) * half + Math.cos(turn) * along * half;
  return [
    Math.cos(corner) * 0.62 + x,
    y * [0.95, 0.75, 1, 0.82][pillar],
    Math.sin(corner) * 0.62 + z,
    [0.05, 0.28, 0.72, 0.95][pillar],
  ];
}

/** Sustainability: a tree with roots. */
function createTree(random: Random) {
  type Branch = { from: number[]; to: number[]; width: number };
  const branches: Branch[] = [];
  const grow = (
    from: number[],
    yaw: number,
    lean: number,
    length: number,
    level: number,
  ) => {
    const to = [
      from[0] + Math.sin(lean) * Math.cos(yaw) * length,
      from[1] + Math.cos(lean) * length,
      from[2] + Math.sin(lean) * Math.sin(yaw) * length,
    ];
    branches.push({ from, to, width: 0.055 * Math.pow(0.6, level) });
    if (level === 3) return;
    const count = level === 0 ? 5 : 3;
    for (let i = 0; i < count; i++) {
      grow(
        to,
        yaw + (i / count) * TAU + random() * 0.7,
        0.2 + random() * 0.85 + level * 0.08,
        length * (0.62 + random() * 0.12),
        level + 1,
      );
    }
  };
  grow([0, -0.72, 0], 0, 0.02, 0.55, 0);
  const crown = [
    [0, 0.62, 0, 0.36],
    ...Array.from({ length: 6 }, (_, i) => {
      const angle = (i / 6) * TAU;
      return [
        Math.cos(angle) * 0.46,
        0.28 + (i % 2) * 0.14,
        Math.sin(angle) * 0.46,
        0.29,
      ];
    }),
  ];
  const roots = Array.from({ length: 9 }, (_, i) => (i / 9) * TAU + random() * 0.4);

  return (): Point => {
    const part = random();
    if (part < 0.62) {
      // Leaves cover the outside of a few overlapping clouds, so the crown stays airy.
      const [cx, cy, cz, radius] = crown[Math.floor(random() * crown.length)];
      const [x, y, z] = onSphere(random, radius * (0.82 + random() * 0.22));
      return [cx + x, cy + y * 0.85, cz + z, random() * 0.12];
    }
    if (part < 0.9) {
      // The first branches get more points because they are thicker.
      const branch = branches[Math.floor(Math.pow(random(), 2.6) * branches.length)];
      const t = random();
      const [x, y, z] = onSphere(random, branch.width);
      return [
        branch.from[0] + (branch.to[0] - branch.from[0]) * t + x,
        branch.from[1] + (branch.to[1] - branch.from[1]) * t + y,
        branch.from[2] + (branch.to[2] - branch.from[2]) * t + z,
        0.3,
      ];
    }
    const t = random();
    const angle = roots[Math.floor(random() * roots.length)] + Math.sin(t * 5) * 0.2;
    return [
      Math.cos(angle) * t * 0.62,
      -0.72 - t * 0.2,
      Math.sin(angle) * t * 0.62,
      0.4,
    ];
  };
}

/** Emerging technologies: a neural network with signals on its connections. */
function createNetwork(random: Random) {
  const layers = [4, 6, 6, 3].map((count, layer) =>
    Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * TAU + layer * 0.5;
      const radius = count > 4 ? 0.72 : 0.5;
      return [-1.05 + layer * 0.7, Math.sin(angle) * radius, Math.cos(angle) * radius];
    }),
  );
  const nodes = layers.flat();
  const links = layers
    .slice(0, -1)
    .flatMap((layer, i) => layer.flatMap((a) => layers[i + 1].map((b) => [a, b])));

  return (): Point => {
    if (random() < 0.45) {
      const node = nodes[Math.floor(random() * nodes.length)];
      const [x, y, z] = onSphere(random, 0.095);
      return [node[0] + x, node[1] + y, node[2] + z, 0.62 + random() * 0.38];
    }
    const [a, b] = links[Math.floor(random() * links.length)];
    const t = random();
    return [
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t,
      a[2] + (b[2] - a[2]) * t,
      0.5 + t * 0.25,
    ];
  };
}

/** Real-world impact: a city, with ripples spreading out from it. */
function createCity(random: Random) {
  const buildings: { x: number; z: number; half: number; height: number }[] = [];
  for (let i = -3; i <= 3; i++) {
    for (let j = -3; j <= 3; j++) {
      const distance = Math.hypot(i, j);
      if (distance > 3.3) continue;
      buildings.push({
        x: i * 0.2,
        z: j * 0.2,
        half: 0.055 + random() * 0.025,
        height: 0.14 + Math.exp(-distance * 0.55) * (0.75 + random() * 0.6),
      });
    }
  }
  const total = buildings.reduce((sum, b) => sum + b.height + 0.1, 0);

  return (): Point => {
    if (random() < 0.26) {
      const ring = Math.floor(random() * 5);
      const radius = 0.8 + ring * 0.1;
      const angle = random() * TAU;
      return [
        Math.cos(angle) * radius,
        -0.48,
        Math.sin(angle) * radius,
        0.25 + ring * 0.06,
      ];
    }
    let pick = random() * total;
    const b =
      buildings.find((item) => (pick -= item.height + 0.1) <= 0) ?? buildings[0];
    const side = Math.floor(random() * 5);
    // Rows and columns of windows.
    const along = (Math.floor(random() * 5) / 2 - 1) * b.half;
    const y = side === 4 ? b.height : Math.floor(random() * (b.height / 0.045)) * 0.045;
    const x = side === 4 || side < 2 ? along : side === 2 ? b.half : -b.half;
    const z =
      side === 4
        ? (random() * 2 - 1) * b.half
        : side < 2
          ? side
            ? b.half
            : -b.half
          : along;
    return [b.x + x, -0.48 + y, b.z + z, random() < 0.2 ? 1 : 0.42 + (y / 1.3) * 0.3];
  };
}

/** Interdisciplinary collaboration: four rings, one colour each, linked in a loop. */
function rings(random: Random): Point {
  const ring = Math.floor(random() * 4);
  const turn = (ring / 4) * TAU + Math.PI / 4;
  const a = random() * TAU;
  const b = random() * TAU;
  const tube = 0.075;
  const r = 0.5 + Math.cos(b) * tube;
  // Neighbouring rings are tilted in opposite directions, so they pass through each other.
  const tilt = ring % 2 ? 0.75 : -0.75;
  const u = Math.cos(a) * r;
  const v = Math.sin(a) * r;
  const w = Math.sin(b) * tube;
  const along = v * Math.cos(tilt) - w * Math.sin(tilt);
  const depth = v * Math.sin(tilt) + w * Math.cos(tilt);
  const x = 0.47 + u;
  return [
    Math.cos(turn) * x - Math.sin(turn) * along,
    Math.sin(turn) * x + Math.cos(turn) * along,
    depth,
    [0.05, 0.28, 0.72, 1][ring],
  ];
}

/** One Float32Array (x, y, z, colour per point) for each scene, in order. */
export function createShapes(count: number): Float32Array<ArrayBuffer>[] {
  const random = createRandom(7);
  const generators = [
    () => lightPillars(random),
    createTree(random),
    createNetwork(random),
    createCity(random),
    () => rings(random),
  ];
  return generators.map((next) => {
    const data = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) data.set(next(), i * 4);
    return data;
  });
}
