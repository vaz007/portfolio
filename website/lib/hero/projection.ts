/** Axonometric projection for the hero model. World space: x and z in [-1, 1], y up. See docs/06-hero-canvas.md. */
export type Point = [number, number];
export type Tilt = { x: number; y: number };
export type View = { width: number; height: number; yaw: number; tilt: Tilt; zoom?: number };
export type Camera = { W: number; H: number; S: number; cx: number; cy: number; c: number; s: number; sp: number; cp: number; px: number };
export type Block = { x: number; z: number; w: number; h: number; d: number };
export type Doc = { x: number; y: number; z: number };

export function camera({ width: W, height: H, yaw: y, tilt, zoom = 1 }: View): Camera {
  const yaw = y + tilt.x * 0.15;
  const pitch = 0.5236 + tilt.y * 0.07; // 30 degrees at rest
  return { W, H, S: Math.min(W / 3.02, H / 3.62) * zoom, cx: W / 2, cy: H * 0.51, c: Math.cos(yaw), s: Math.sin(yaw), sp: Math.sin(pitch), cp: Math.cos(pitch), px: tilt.x * 0.07 };
}
export function project(k: Camera, x: number, y: number, z: number): Point {
  return [k.cx + (x * k.c - z * k.s + y * k.px) * k.S, k.cy + (x * k.s + z * k.c) * k.S * k.sp - y * k.S * k.cp];
}
/** Half the distance between the bottom and top layers. `lift` is scroll progress, 0 to 1. */
export const layerGap = (lift: number) => 0.95 + 0.42 * lift;

const limit = (v: number) => Math.max(-0.95, Math.min(0.95, v));
/** Screen point back to the bottom plane, clamped inside its edges. */
export function unproject(k: Camera, sx: number, sy: number, gap: number): { x: number; z: number } {
  const y = -gap;
  const X = (sx - k.cx) / k.S - y * k.px;
  const Z = (sy - k.cy + y * k.S * k.cp) / (k.S * k.sp);
  return { x: limit(X * k.c + Z * k.s), z: limit(-X * k.s + Z * k.c) };
}
/** Terrain: four Gaussian hills plus a fine ripple. */
export function terrain(x: number, z: number): number {
  const hill = (a: number, b: number, spread: number, h: number) => h * Math.exp(-((x - a) ** 2 + (z - b) ** 2) / spread);
  return hill(-0.45, 0.35, 0.09, 0.3) + hill(0.5, -0.4, 0.13, 0.24) + hill(0.35, 0.6, 0.05, 0.16) + hill(-0.55, -0.6, 0.06, 0.13) + 0.018 * Math.sin(x * 9 + z * 4);
}
/** 620 data points on the terrain, from the R2 low-discrepancy sequence: even, and identical on every load. */
export function buildDocs(count = 620): Doc[] {
  return Array.from({ length: count }, (_, n) => {
    const i = n + 1;
    const x = ((i * 0.7548776662) % 1) * 2 - 1;
    const z = ((i * 0.5698402909) % 1) * 2 - 1;
    return { x, z, y: terrain(x, z) };
  });
}
/** x, z, half-width, height, half-depth */
export const blocks: Block[] = (
  [
    [-0.72, -0.62, 0.16, 0.12, 0.16], [-0.2, -0.7, 0.12, 0.2, 0.1], [0.42, -0.66, 0.2, 0.09, 0.14],
    [-0.72, 0.02, 0.12, 0.2, 0.16], [0, 0, 0.2, 0.15, 0.2], [0.66, -0.06, 0.14, 0.24, 0.12],
    [-0.42, 0.64, 0.2, 0.09, 0.12], [0.26, 0.66, 0.12, 0.17, 0.14], [0.76, 0.62, 0.11, 0.11, 0.11],
  ] as const
).map(([x, z, w, h, d]) => ({ x, z, w, h, d }));
export const links: [number, number][] = [[0, 1], [1, 4], [2, 5], [2, 4], [3, 4], [4, 5], [3, 6], [4, 7], [7, 8], [0, 3], [5, 8]];
