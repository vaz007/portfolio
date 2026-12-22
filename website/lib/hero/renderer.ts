import { blocks, buildDocs, camera, layerGap, links, project, terrain, unproject, type Point, type Tilt } from './projection';

type Curve = [Point, Point, Point, Point];
export type HeroOptions = { accent?: string; neighbours?: number; zoom?: number; /** resolved font-family for layer names */ font?: string };

/**
 * The hero model. Framework-free: owns its loop, its observers and its state.
 * Drawing code is carried over from the approved prototype line for line. Do not restyle it.
 */
export class HeroRenderer {
  private ctx: CanvasRenderingContext2D;
  private docs = buildDocs();
  private accent: string;
  private neighbours: number;
  private zoom: number;
  private font: string;
  private yaw = -0.62;
  private spin = 0;
  private time = 0;
  private a = 1; // infrastructure, 0 to 1
  private b = 1; // systems
  private c = 1; // intelligence
  private q = { x: 0.25, z: 0.1 };
  private target: { x: number; z: number } | null = null;
  private tilt: Tilt = { x: 0, y: 0 };
  private aim: Tilt = { x: 0, y: 0 };
  private lift = 0;
  private drag: number | null = null;
  private seen = true;
  private raf = 0;
  private t0 = -9999;
  private mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  private stop = new AbortController();
  private observers: { disconnect(): void }[] = [];
  reduced = this.mq.matches;
  paused = false;

  constructor(private canvas: HTMLCanvasElement, private hero: HTMLElement, options: HeroOptions = {}) {
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D is not available');
    this.ctx = ctx;
    this.accent = options.accent ?? '#A87345';
    this.neighbours = options.neighbours ?? 9;
    this.zoom = options.zoom ?? 1;
    this.font = options.font ?? "'IBM Plex Mono', ui-monospace, monospace";
    const { signal } = this.stop;
    this.mq.addEventListener('change', () => { this.reduced = this.mq.matches; this.run(false); }, { signal });
    hero.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const r = hero.getBoundingClientRect();
      this.aim = { x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 };
    }, { signal });
    canvas.addEventListener('pointermove', (e) => {
      const p = this.at(e);
      if (this.drag != null) { const dx = p[0] - this.drag; this.yaw -= dx * 0.006; this.spin = -dx * 0.0008; this.drag = p[0]; }
      this.target = unproject(this.cam(), p[0], p[1], layerGap(this.lift));
      this.refresh();
    }, { signal });
    canvas.addEventListener('pointerdown', (e) => { this.drag = this.at(e)[0]; canvas.setPointerCapture(e.pointerId); }, { signal });
    canvas.addEventListener('pointerup', () => { this.drag = null; }, { signal });
    const leave = () => { this.drag = null; this.target = null; };
    canvas.addEventListener('pointerleave', leave, { signal });
    canvas.addEventListener('pointercancel', leave, { signal });
    canvas.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowLeft' ? 0.12 : e.key === 'ArrowRight' ? -0.12 : 0;
      if (d) { e.preventDefault(); this.yaw += d; this.refresh(); }
    }, { signal });
    const ro = new ResizeObserver(() => this.draw());
    ro.observe(canvas);
    const io = new IntersectionObserver((entries) => {
      const on = entries[0]?.isIntersecting ?? false;
      if (on && !this.seen) { this.seen = true; this.run(false); }
      this.seen = on;
    });
    io.observe(canvas);
    this.observers.push(ro, io);
    this.run(true);
  }

  setPaused(paused: boolean): void { this.paused = paused; this.run(false); }
  destroy(): void { cancelAnimationFrame(this.raf); this.stop.abort(); this.observers.forEach((o) => o.disconnect()); }

  private at(e: PointerEvent): Point {
    const r = this.canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }
  private cam() { return camera({ width: this.canvas.clientWidth, height: this.canvas.clientHeight, yaw: this.yaw, tilt: this.tilt, zoom: this.zoom }); }
  /** With no loop running, a direct action still redraws. */
  private refresh(): void { if (this.reduced || this.paused) { if (this.target) this.q = { ...this.target }; this.draw(); } }

  private run(entrance: boolean): void {
    cancelAnimationFrame(this.raf);
    if (this.reduced || (this.paused && !entrance)) { this.a = this.b = this.c = 1; this.draw(); return; }
    if (entrance) { this.t0 = performance.now(); this.a = this.b = this.c = 0; }
    let last = performance.now();
    const ease = (v: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, v)), 3);
    const step = (now: number) => {
      if (!this.seen) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now - this.t0;
      this.a = ease(t / 800); this.b = ease((t - 500) / 800); this.c = ease((t - 1000) / 800);
      this.time += dt;
      const r = this.hero.getBoundingClientRect();
      this.lift += (Math.min(1, Math.max(0, -r.top / (r.height * 0.8))) - this.lift) * 0.16;
      this.tilt.x += (this.aim.x - this.tilt.x) * 0.07;
      this.tilt.y += (this.aim.y - this.tilt.y) * 0.07;
      if (this.drag == null) this.yaw += dt * 0.024 + this.spin;
      this.spin *= 0.94;
      const g = this.target ?? { x: 0.62 * Math.sin(this.time * 0.31), z: 0.58 * Math.sin(this.time * 0.43 + 1) };
      this.q.x += (g.x - this.q.x) * 0.09;
      this.q.z += (g.z - this.q.z) * 0.09;
      this.draw();
      this.raf = requestAnimationFrame(step);
    };
    this.raf = requestAnimationFrame(step);
  }

  draw(): void {
    const el = this.canvas;
    if (!el.clientWidth) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1), k = this.cam();
    if (el.width !== Math.round(k.W * dpr) || el.height !== Math.round(k.H * dpr)) { el.width = Math.round(k.W * dpr); el.height = Math.round(k.H * dpr); }
    const g = this.ctx;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, k.W, k.H);
    g.lineCap = 'round'; g.lineJoin = 'round';
    const { accent } = this, { a, b, c } = this, gap = layerGap(this.lift);
    const yK = -gap, yS = yK + (gap + 0.02) * b, yI = yS + gap * c;
    const P = (x: number, y: number, z: number): Point => project(k, x, y, z);
    const path = (pts: Point[], close = false) => { g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); if (close) g.closePath(); };
    const corners: Point[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    const plane = (y: number, fill: string | null, stroke: string, al: number) => { g.globalAlpha = al; path(corners.map((q) => P(q[0], y, q[1])), true); if (fill) { g.fillStyle = fill; g.fill(); } g.strokeStyle = stroke; g.lineWidth = 1; g.stroke(); g.globalAlpha = 1; };
    const bez = (p: Curve, u: number): Point => { const v = 1 - u, m = v * v * v, n = 3 * v * v * u, o = 3 * v * u * u, w = u * u * u; return [m * p[0][0] + n * p[1][0] + o * p[2][0] + w * p[3][0], m * p[0][1] + n * p[1][1] + o * p[2][1] + w * p[3][1]]; };
    const curve = (p: Curve, amt: number) => { g.beginPath(); g.moveTo(p[0][0], p[0][1]); if (amt >= 1) g.bezierCurveTo(p[1][0], p[1][1], p[2][0], p[2][1], p[3][0], p[3][1]); else for (let i = 1; i <= 16; i++) { const q = bez(p, amt * i / 16); g.lineTo(q[0], q[1]); } g.stroke(); };
    const packet = (q: Point, r: number) => { g.fillStyle = accent; g.beginPath(); g.arc(q[0], q[1], r, 0, 7); g.fill(); };
    const moving = !this.reduced;

    // 1. infrastructure: surveyed ground, drawn line by line
    plane(yK, 'rgba(255,255,255,.42)', 'rgba(23,23,23,.55)', a);
    g.lineWidth = 0.8; g.strokeStyle = 'rgba(23,23,23,.26)';
    for (let i = 0; i <= 30; i++) {
      const z = -1 + i / 15, line: Point[] = [], reach = Math.min(1, Math.max(0, a * 1.7 - i * 0.023));
      if (!reach) continue;
      for (let j = 0; j <= Math.round(40 * reach); j++) { const x = -1 + j / 20; line.push(P(x, yK + terrain(x, z), z)); }
      path(line); g.stroke();
    }
    g.fillStyle = 'rgba(23,23,23,' + (0.72 * a) + ')';
    this.docs.forEach((d) => { const p = P(d.x, yK + d.y, d.z); g.fillRect(p[0] - 0.8, p[1] - 0.8, 1.6, 1.6); });

    if (b > 0.01) {
      g.setLineDash([2, 5]); g.strokeStyle = 'rgba(23,23,23,.4)'; g.lineWidth = 1;
      corners.forEach((q) => { path([P(q[0], yK, q[1]), P(q[0], c > 0.01 ? yI : yS, q[1])]); g.stroke(); });
      g.setLineDash([]);
    }

    // copper: the live path, from the nearest data to the systems that serve it
    const near = this.docs.map((d) => ({ d, m: (d.x - this.q.x) ** 2 + (d.z - this.q.z) ** 2 })).sort((m, n) => m.m - n.m).slice(0, this.neighbours).map((n) => n.d);
    const used: Record<number, true> = {}, reach1 = Math.max(0, b * 2 - 1);
    if (reach1 > 0) near.forEach((d, i) => {
      let best = 0, bm = 9;
      blocks.forEach((q, j) => { const m = (q.x - d.x) ** 2 + (q.z - d.z) ** 2; if (m < bm) { bm = m; best = j; } });
      used[best] = true;
      const q = blocks[best]!, s = P(d.x, yK + d.y, d.z), e = P(q.x, yS, q.z), h = s[1] - e[1];
      const cv: Curve = [s, [s[0], s[1] - h * 0.55], [e[0], e[1] + h * 0.45], e];
      g.strokeStyle = accent; g.lineWidth = 1.2; g.globalAlpha = 0.75; curve(cv, reach1); g.globalAlpha = 1;
      packet(s, 3.2);
      if (moving && reach1 >= 1) packet(bez(cv, (this.time * 0.55 + i * 0.137) % 1), 2.2);
    });

    // 2. systems: a massing model that rises from the ground it stands on
    if (b > 0.01) {
      plane(yS, 'rgba(241,238,231,.72)', 'rgba(23,23,23,.6)', b);
      links.forEach((r, i) => {
        const m = blocks[r[0]]!, n = blocks[r[1]]!, hot = used[r[0]] || used[r[1]], pts: [Point, Point, Point] = [P(m.x, yS, m.z), P(n.x, yS, m.z), P(n.x, yS, n.z)];
        const l1 = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]), l2 = Math.hypot(pts[2][0] - pts[1][0], pts[2][1] - pts[1][1]);
        g.lineWidth = 1.4; g.strokeStyle = hot ? accent : 'rgba(23,23,23,.42)';
        if (b < 1) g.setLineDash([(l1 + l2) * b, 9999]);
        path(pts); g.stroke(); g.setLineDash([]);
        if (hot && moving && c >= 1) {
          const u = ((this.time * 0.4 + i * 0.31) % 1) * (l1 + l2), f = u < l1 ? 0 : 1; const w =f ? (u - l1) / (l2 || 1) : u / (l1 || 1);
          const from = pts[f]!, to = pts[f + 1]!;
          packet([from[0] + (to[0] - from[0]) * w, from[1] + (to[1] - from[1]) * w], 2.2);
        }
      });
      const order = blocks.map((q, i) => ({ q, i, k: q.x * k.s + q.z * k.c })).sort((m, n) => m.k - n.k);
      order.forEach(({ q, i }) => {
        const grow = Math.min(1, Math.max(0, b * 1.7 - i * 0.08)); if (!grow) return;
        const hot = used[i], y1 = yS + q.h * grow, C = corners.map((m): Point => [q.x + m[0] * q.w, q.z + m[1] * q.d]);
        for (let j = 0; j < 4; j++) {
          const m = C[j]!, n = C[(j + 1) % 4]!, mx = (m[0] + n[0]) / 2 - q.x, mz = (m[1] + n[1]) / 2 - q.z;
          if (mx * k.s + mz * k.c <= 0) continue;
          path([P(m[0], yS, m[1]), P(n[0], yS, n[1]), P(n[0], y1, n[1]), P(m[0], y1, m[1])], true);
          const side = mx * k.c - mz * k.s > 0;
          g.fillStyle = hot ? (side ? '#8B5D36' : accent) : (side ? '#171717' : '#4A4C4F');
          g.fill(); g.strokeStyle = g.fillStyle; g.lineWidth = 0.6; g.stroke();
        }
        path(C.map((m) => P(m[0], y1, m[1])), true);
        g.fillStyle = hot ? '#E9D9C8' : '#FFFFFF'; g.fill(); g.strokeStyle = 'rgba(23,23,23,.8)'; g.lineWidth = 0.9; g.stroke();
      });
    }

    // 3. intelligence: evidence converges on one point
    if (c > 0.01) {
      const reach2 = Math.max(0, c * 2 - 1), cp = P(0, yI + 0.12, 0);
      if (reach2 > 0) Object.keys(used).map(Number).forEach((i, n) => {
        const q = blocks[i]!, s = P(q.x, yS + q.h, q.z), h = s[1] - cp[1], cv: Curve = [s, [s[0], s[1] - h * 0.6], [cp[0], cp[1] + h * 0.35], cp];
        g.strokeStyle = accent; g.lineWidth = 1.5; curve(cv, reach2);
        if (moving && reach2 >= 1) packet(bez(cv, (this.time * 0.5 + n * 0.37) % 1), 2.6);
      });
      plane(yI, null, 'rgba(23,23,23,.5)', c);
      const ring = (r: number, y: number, col: string, w: number, dash: number[], dir: number) => {
        const pts: Point[] = [], n = Math.round(72 * c), off = dir * this.time * 0.12; if (n < 1) return;
        for (let i = 0; i <= n; i++) { const t = i / 72 * Math.PI * 2 + off; pts.push(P(r * Math.cos(t), y, r * Math.sin(t))); }
        g.setLineDash(dash); g.strokeStyle = col; g.lineWidth = w; path(pts); g.stroke(); g.setLineDash([]);
      };
      ring(0.92, yI, 'rgba(23,23,23,.55)', 1, [], 0);
      ring(0.68, yI + 0.03, 'rgba(23,23,23,.7)', 1, [1, 6], 1);
      ring(0.46, yI + 0.07, 'rgba(23,23,23,.8)', 1.2, [], 0);
      ring(0.24, yI + 0.12, accent, 1.6, [], 0);
      packet(cp, Math.max(6, k.S * 0.045) * c);
    }

    // layer names, annotated as on an architect's drawing
    g.font = (k.W < 760 ? 12 : 13) + `px ${this.font}`;
    g.textAlign = 'left'; g.textBaseline = 'middle';
    const names: [string, number, number][] = [['Intelligence', yI, c], ['Systems', yS, b], ['Infrastructure', yK, a]];
    names.forEach((l) => {
      if (l[2] < 0.02) return;
      const all = corners.map((q) => P(q[0], l[1], q[1])), cs = [...all].sort((m, n) => m[0] - n[0])[0]!;
      const w = g.measureText(l[0]).width, tight = cs[0] - w - 12 < 4;
      const x = Math.max(4, cs[0] - w - 12), y = cs[1] - (tight ? 17 : 0);
      g.globalAlpha = l[2];
      if (tight) { g.fillStyle = '#F1EEE7'; g.fillRect(x - 4, y - 9, w + 9, 18); }
      g.fillStyle = '#171717'; g.fillText(l[0], x, y);
    });
    g.globalAlpha = 1;
  }
}
