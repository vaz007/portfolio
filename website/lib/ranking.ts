import { rrfK } from '@/content/ranking';
/** Weighted reciprocal rank fusion. mix: 0 = all keyword, 100 = all semantic. Returns each passage's position. */
export function fusedPositions(passages: { keyword: number; semantic: number }[], mix: number): number[] {
  const w = mix / 100;
  const order = passages
    .map((p, n) => ({ n, s: (1 - w) / (rrfK + p.keyword) + w / (rrfK + p.semantic) }))
    .sort((a, b) => b.s - a.s || a.n - b.n)
    .map((x) => x.n);
  return passages.map((_, n) => order.indexOf(n));
}
