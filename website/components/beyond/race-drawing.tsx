import { racingLine, trackCentre } from '@/lib/race';

/** The track and line. The lap and speed trace arrive in Phase 4. */
export function RaceDrawing() {
  return (
    <svg
      role="img"
      aria-label="A racing line through a chicane. The car brakes before each apex and accelerates out"
      viewBox="0 50 960 440"
      className="bg-ivory block h-auto w-full"
    >
      <g className="fill-none" strokeLinejoin="round">
        <path d={trackCentre} className="stroke-graphite" strokeWidth="122" />
        <path d={trackCentre} stroke="#2a2b2d" strokeWidth="114" />
        <path d={racingLine} className="stroke-copper-line" strokeWidth="5" />
      </g>
      <rect
        x="-17"
        y="-7"
        width="34"
        height="14"
        rx="5"
        className="fill-ivory"
        transform="translate(330 262) rotate(-58)"
      />
    </svg>
  );
}
