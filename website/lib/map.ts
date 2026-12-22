import { mapBox } from '@/content/journey';
/** Near camera: scale 4, centred on 146.5E, 34.5S. The camera and the pins must share one transition (0.9s, ease.camera). */
export const cameras = { wide: { x: 0, y: 0, scale: 1 }, near: { x: -303.06, y: -295.24, scale: 4 } } as const; // x, y in % of the map box
export function pinPosition(x: number, y: number, view: keyof typeof cameras): { left: number; top: number } {
  const c = cameras[view];
  return { left: (x * c.scale * 100) / mapBox.w + c.x, top: (y * c.scale * 100) / mapBox.h + c.y };
}
export const routeStroke = { wide: { rest: 1.4, live: 3, dot: 11 }, near: { rest: 0.4, live: 0.8, dot: 3 } } as const;
