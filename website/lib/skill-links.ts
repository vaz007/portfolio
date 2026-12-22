export type Box = { left: number; right: number; y: number };
/** Connector between two terms, in px relative to the map container. Terms sit above the lines on a graphite ground. */
export function connector(a: Box, b: Box): string {
  if (Math.abs(b.left - a.left) < 8) return `M${a.left - 6} ${a.y}C${a.left - 26} ${a.y} ${b.left - 26} ${b.y} ${b.left - 6} ${b.y}`;
  const right = b.left > a.left, x1 = right ? a.right + 8 : a.left - 8, x2 = right ? b.left - 8 : b.right + 8, m = (x1 + x2) / 2;
  return `M${x1} ${a.y}C${m} ${a.y} ${m} ${b.y} ${x2} ${b.y}`;
}
/** Measure with offsetLeft/offsetTop, not getBoundingClientRect, so ancestors' transforms cannot skew the result. */
export function measure(el: HTMLElement, root: HTMLElement): Box {
  let x = 0, y = 0;
  for (let e: HTMLElement | null = el; e && e !== root; e = e.offsetParent as HTMLElement | null) { x += e.offsetLeft; y += e.offsetTop; }
  return { left: x, right: x + el.offsetWidth, y: y + el.offsetHeight / 2 };
}
