/** Geometry for the retrieval walkthrough. Same passages, moved between five arrangements. */
export type Dot = { x: number; y: number; r: number; tone: 'copper' | 'slate'; ringed: boolean; opacity: number };
type Doc = { x: number; y: number; m: number };
export type Model = { W: number; H: number; q: { x: number; y: number }; docs: Doc[]; semantic: number[]; keyword: number[]; order: number[]; radius: number };

export function buildModel(compact: boolean): Model {
  const W = compact ? 520 : 960, H = compact ? 400 : 330, span = compact ? 290 : 560;
  const q = { x: compact ? 160 : 300, y: H * 0.52 };
  const docs: Doc[] = [];
  for (let i = 1; i <= 54; i++) {
    const x = 16 + ((i * 0.7548776662) % 1) * span, y = 14 + ((i * 0.5698402909) % 1) * (H - 28), m = Math.hypot(x - q.x, y - q.y);
    if (m > 22) docs.push({ x, y, m });
  }
  const near = docs.map((_, i) => i).sort((a, b) => docs[a]!.m - docs[b]!.m);
  const semantic = near.slice(0, 8);
  const keyword = [near[2]!, ...near.slice(20).filter((_, i) => i % 7 === 2).slice(0, 4)];
  const all = [...new Set([...semantic, ...keyword])];
  const order = all.map((d, i): [number, number] => [d, (i * 5 + 3) % all.length]).sort((a, b) => a[1] - b[1]).map((x) => x[0]);
  return { W, H, q, docs, semantic, keyword, order, radius: docs[semantic[7]!]!.m + 9 };
}

const WIDTHS = [1, 0.86, 0.94, 0.72, 0.9];
/** stage: 0 embeddings, 1 hybrid retrieval, 2 reranking, 3 orchestration, 4 grounding */
export function arrange(m: Model, stage: number, compact: boolean) {
  const top = m.order.slice(0, 5), lx = compact ? 340 : 660, px = compact ? 380 : 740, pw = compact ? 130 : 200;
  const rowH = (m.H - 30) / (m.order.length - 1), line = (i: number) => m.H / 2 - 66 + i * 33;
  const dots: Dot[] = m.docs.map((d, i) => {
    const rank = m.order.indexOf(i), sem = m.semantic.includes(i), key = m.keyword.includes(i), hit = sem || key, lit = stage === 1 ? hit : stage >= 2 ? top.includes(i) : false;
    const [x, y] = stage === 2 && rank >= 0 ? [lx, 15 + rank * rowH] : stage === 3 && rank >= 0 && rank < 5 ? [lx, line(rank)] : [d.x, d.y];
    return { x, y, r: lit ? 7 : 4.5, tone: (stage === 1 ? sem : lit) ? 'copper' : 'slate', ringed: stage === 1 && key, opacity: stage === 0 || lit ? 1 : stage === 2 && hit ? 0.8 : 0.32 };
  });
  return {
    dots,
    question: { ...m.q, radius: m.radius, ring: stage === 1, opacity: stage < 3 ? 1 : 0.25 },
    bars: m.order.map((_, r) => ({ x: lx + 18, y: 12 + r * rowH, w: (compact ? 130 : 230) * (1 - r * 0.065), hot: r < 5, visible: stage === 2 })),
    lines: WIDTHS.map((w, i) => ({ x: px, y: line(i) - 2, w: pw * w, visible: stage >= 3, delayMs: stage === 3 ? i * 90 + 150 : 0 })),
    links: top.map((d, i) => {
      const doc = m.docs[d]!, a = stage === 4 ? [doc.x, doc.y] : [lx, line(i)], b = [px - 8, line(i)], x = (a[0]! + b[0]!) / 2;
      return { d: `M${b[0]} ${b[1]}C${x} ${b[1]} ${x} ${a[1]} ${a[0]! + 9} ${a[1]}`, drawn: stage >= 3 };
    }),
  };
}
