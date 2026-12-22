/** Speed along the racing line. Corners set a limit, braking and traction decide how soon the car reaches it. */
export const racingLine = 'M-40 460C170 462 262 376 330 262S470 172 560 172C656 172 690 290 806 292S930 270 1010 222';
export const trackCentre = 'M-40 420C180 420 270 400 340 300S430 130 560 130S690 330 800 330S920 260 1010 200';
export const lapMs = 3400;
export type Pt = [number, number];
export function speedTable(p: Pt[]) {
  const N = p.length - 1, at = (i: number) => p[Math.min(N, Math.max(0, i))]!;
  const heading = (i: number) => Math.atan2(at(i + 2)[1] - at(i - 2)[1], at(i + 2)[0] - at(i - 2)[0]);
  const raw = p.map((_, i) => Math.abs(heading(Math.min(N, i + 3)) - heading(Math.max(0, i - 3))));
  const v = raw.map((_, i) => {
    let s = 0, w = 0;
    for (let j = -13; j <= 13; j++) { const g = 14 - Math.abs(j); s += raw[Math.min(N - 4, Math.max(4, i + j))]! * g; w += g; }
    return Math.min(1, 0.22 / Math.sqrt(s / w + 0.02));
  });
  for (let i = N - 1; i >= 0; i--) v[i] = Math.min(v[i]!, v[i + 1]! + 0.022); // braking
  for (let i = 1; i <= N; i++) v[i] = Math.min(v[i]!, v[i - 1]! + 0.011); // traction
  const t = [0];
  for (let i = 1; i <= N; i++) t.push(t[i - 1]! + 1 / (v[i]! + v[i - 1]!));
  const total = t[N]!, lo = Math.min(...v), hi = Math.max(...v);
  return {
    speed: v,
    time: t.map((x) => x / total),
    trace: 'M' + v.map((x, i) => `${(430 + (490 * i) / N).toFixed(1)} ${(466 - (46 * (x - lo)) / (hi - lo || 1)).toFixed(1)}`).join('L'),
    headingAt: (i: number) => (heading(i) * 180) / Math.PI,
  };
}
