/** A section counts as current once its top passes this share of the viewport. */
const ACTIVE_LINE = 0.42;
/** At the very bottom the last section wins, even if it is too short to reach the line. */
const END_OF_PAGE = 0.985;

export type SectionTop = { id: string; top: number };

export function scrollProgress(top: number, height: number, viewport: number): number {
  const room = height - viewport;
  return room > 4 ? Math.min(1, Math.max(0, -top / room)) : 0;
}

export function activeSection(tops: readonly SectionTop[], viewport: number, progress: number): string {
  if (progress <= 0) return '';
  if (progress > END_OF_PAGE) return tops.at(-1)?.id ?? '';
  return tops.filter((section) => section.top <= viewport * ACTIVE_LINE).at(-1)?.id ?? '';
}
