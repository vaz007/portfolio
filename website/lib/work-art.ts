/** Abstract drawings for confidential work. viewBox 800 x 440: a gate that turns tangled lines parallel. */
export function flow(): { rest: string; hot: string } {
  const n = 30;
  let rest = '', hot = '';
  for (let i = 0; i < n; i++) {
    const r = (i * 17 + 5) % n, y0 = 24 + r * 13.5, y1 = 62 + i * 10.9, w = (((i * 7) % 5) - 2) * 34;
    const p = `M0 ${y0}C130 ${y0 + w} 210 ${y1 - w * 2.2} 400 ${y1}H800`;
    if (i === 11) hot = p; else rest += p;
  }
  return { rest, hot };
}
/** viewBox 0 30 500 380 on desktop, 0 0 500 440 on mobile: one decision reaching thirty-two leaves. */
export function tree(): { rest: string; hot: string } {
  let rest = '', hot = '';
  const x = [40, 130, 220, 310, 390, 460], turn = [1, -1, -1, 1, -1];
  const go = (l: number, y: number, h: number, on: boolean) => {
    if (l === 5) return;
    for (const s of [-1, 1]) {
      const ny = y + s * h, m = (x[l]! + x[l + 1]!) / 2, live = on && s === turn[l], p = `M${x[l]} ${y}C${m} ${y} ${m} ${ny} ${x[l + 1]} ${ny}`;
      if (live) hot += p; else rest += p;
      go(l + 1, ny, h / 2, live);
    }
  };
  go(0, 220, 84, true);
  return { rest, hot };
}
