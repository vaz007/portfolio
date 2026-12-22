import { describe, expect, it } from 'vitest';
import golden from './golden.json';
import { stops } from '@/content/journey';
import { passages, rowHeight } from '@/content/ranking';
import { defaultSkill, domains, skills } from '@/content/skills';
import { nodes, pulses, segments } from '@/content/architecture';
import { puzzles } from '@/content/puzzles';
import { arrange, buildModel } from '@/lib/retrieval';
import { fusedPositions } from '@/lib/ranking';
import { cameras, pinPosition } from '@/lib/map';
import { pins } from '@/content/journey';
import { flow, tree } from '@/lib/work-art';
import { speedTable, type Pt } from '@/lib/race';
import { apply, isMate, legalMoves, nameOf, parse, square, toBoard, type Move, type Piece } from '@/lib/chess/engine';
import { blocks, buildDocs, camera, layerGap, project, unproject } from '@/lib/hero/projection';

/** golden.json was exported from the approved prototype. If one of these fails, the port has drifted. */
describe('parity with the approved prototype', () => {
  it('draws the same work art', () => {
    expect(flow()).toEqual({ rest: golden.art.flow, hot: golden.art.flowHot });
    expect(tree()).toEqual({ rest: golden.art.tree, hot: golden.art.treeHot });
  });

  it('projects the hero identically', () => {
    expect(blocks).toHaveLength(golden.hero.blocks);
    expect(buildDocs()[0]).toEqual(golden.hero.doc0);
    for (const c of golden.hero.cases) {
      const k = camera({ width: 778, height: 680, yaw: -0.62, tilt: { x: c.tx, y: c.ty } });
      expect(k.S).toBeCloseTo(c.S, 9);
      ([[-1, -1, -1], [0.3, 0.5, -0.2], [1, 0.95, 1]] as [number, number, number][]).forEach((p, i) => project(k, ...p).forEach((v, n) => expect(v).toBeCloseTo(c.pts[i]![n]!, 9)));
      ([[400, 500], [120, 610]] as [number, number][]).forEach((p, i) => { const u = unproject(k, ...p, layerGap(c.lift)); expect(u.x).toBeCloseTo(c.un[i]!.x, 9); expect(u.z).toBeCloseTo(c.un[i]!.z, 9); });
    }
  });

  it('arranges every retrieval stage identically, wide and compact', () => {
    for (const compact of [false, true]) for (let s = 0; s < 5; s++) {
      const want = golden.pipeline[`${compact ? 'compact' : 'wide'}${s}` as keyof typeof golden.pipeline], got = arrange(buildModel(compact), s, compact);
      expect(got.dots.map((d) => `translate(${d.x.toFixed(1)}px, ${d.y.toFixed(1)}px)`)).toEqual(want.dots.map((d) => d.t));
      expect(got.dots.map((d) => [d.r, d.tone === 'copper' ? '#C98E5D' : '#8A8E93', d.ringed ? '#F1EEE7' : 'none', d.opacity])).toEqual(want.dots.map((d) => [d.r, d.f, d.s, d.o]));
      expect(got.links.map((l) => [l.d, l.drawn ? 0 : 100])).toEqual(want.links.map((l) => [l.d, l.off]));
      expect(got.bars.map((b) => [b.x, b.y, b.w, b.visible ? 1 : 0])).toEqual(want.bars.map((b) => [b.x, b.y, b.w, b.o]));
      expect(got.lines.map((l) => [l.x, l.y, l.w, `${l.delayMs}ms`])).toEqual(want.lines.map((l) => [l.x, l.y, l.w, l.wait]));
    }
  });

  it('fuses rankings identically', () => {
    for (const [mix, y] of Object.entries(golden.fuse)) expect(fusedPositions(passages, Number(mix)).map((p) => `${p * rowHeight}px`)).toEqual(y);
  });

  it('places map pins identically', () => {
    // The golden file is keyed by the prototype's order; the confirmed dates put Datafree above Adapt.
    const prototypeOrder = ['moneycontrol', 'flexiloans', 'adapt', 'datafree', 'anu'];
    stops.forEach((s) => {
      const i = prototypeOrder.indexOf(s.id);
      const want = golden.map[String(i) as keyof typeof golden.map], cam = cameras[s.camera];
      expect(want.cam).toContain(`scale(${cam.scale})`);
      for (const id of ['mumbai', 'sydney', 'canberra'] as const) { const p = pinPosition(pins[id].x, pins[id].y, s.camera); expect([`${p.left.toFixed(2)}%`, `${p.top.toFixed(2)}%`]).toEqual(want[id]); }
    });
  });

  it('derives the same speed table', () => {
    const got = speedTable(golden.race.points as Pt[]);
    got.time.forEach((t, i) => expect(t).toBeCloseTo(golden.race.time[i]!, 9));
  });
});

describe('content integrity', () => {
  it('has 26 skills whose links all resolve', () => {
    const all = domains.flatMap((d) => d.terms);
    expect(all).toHaveLength(26);
    expect(new Set(all).size).toBe(26);
    expect(all).toContain(defaultSkill);
    for (const t of all) { expect(skills[t].why).not.toBe(''); for (const l of skills[t].leansOn) expect(all).toContain(l); }
  });
  it('has 11 nodes and valid pulses', () => {
    expect(nodes).toHaveLength(11);
    for (const ids of Object.values(pulses)) for (const id of ids ?? []) expect(segments.some((s) => s.id === id)).toBe(true);
  });
});

describe('chess', () => {
  it('generates the same legal moves', () => {
    puzzles.forEach((p, i) => expect(legalMoves(toBoard(parse(p.fen)), true).map(([a, b]) => nameOf(a) + nameOf(b)).sort()).toEqual(golden.chess[i]));
  });
  it('mates against every defence, and no other first move is faster', () => {
    const solve = (pieces: Piece[], line: string[], ply: number): void => {
      const key = line[ply], b = toBoard(pieces);
      const mates = legalMoves(b, true).filter((m) => isMate(toBoard(apply(pieces, m)), false));
      const last = ply === line.length - 1;
      if (last) { expect(mates).toHaveLength(1); if (key) expect(mates[0]).toEqual([square(key.slice(0, 2)), square(key.slice(2))]); return; }
      expect(mates).toHaveLength(0);
      const next = apply(pieces, [square(key!.slice(0, 2)), square(key!.slice(2))] as Move), replies = legalMoves(toBoard(next), false);
      expect(replies.length).toBeGreaterThan(0);
      for (const r of replies) solve(apply(next, r), line, ply + 1);
    };
    for (const p of puzzles) solve(parse(p.fen), p.line, 0);
  });
});
