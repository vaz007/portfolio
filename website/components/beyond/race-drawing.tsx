'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { lapMs, racingLine, speedTable, trackCentre, type Pt } from '@/lib/race';

const SAMPLES = 200;

/** A lap at speeds that follow the corners. Runs once when seen, then on request. */
export function RaceDrawing() {
  const svg = useRef<SVGSVGElement>(null);
  const line = useRef<SVGPathElement>(null);
  const car = useRef<SVGRectElement>(null);
  const trace = useRef<SVGPathElement>(null);
  const frame = useRef(0);
  const [traced, setTraced] = useState('');

  const lap = useCallback(() => {
    const path = line.current;
    if (!path || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const length = path.getTotalLength();
    const points = Array.from({ length: SAMPLES + 1 }, (_, i): Pt => {
      const point = path.getPointAtLength((length * i) / SAMPLES);
      return [point.x, point.y];
    });
    const table = speedTable(points);
    setTraced(table.trace);
    cancelAnimationFrame(frame.current);
    let elapsed = 0;
    let last: number | undefined;
    // Positions are written straight to the elements, so a lap causes no re-renders.
    const step = (now: number) => {
      // A long gap means the tab was hidden; resume where it left off.
      elapsed += Math.min(now - (last ?? now), 50);
      last = now;
      const done = Math.min(1, elapsed / lapMs);
      const found = table.time.findIndex((t) => t >= done);
      const i = found < 1 ? 1 : found;
      const part = (done - table.time[i - 1]!) / (table.time[i]! - table.time[i - 1]! || 1);
      const distance = i - 1 + part;
      const point = path.getPointAtLength((length * distance) / SAMPLES);
      car.current?.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${table.headingAt(i)})`);
      path.setAttribute('stroke-dasharray', `${(length * distance) / SAMPLES} ${length}`);
      trace.current?.setAttribute('stroke-dasharray', `${done} 1`);
      if (done < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    if (!svg.current) return;
    let seen = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry!.isIntersecting) cancelAnimationFrame(frame.current);
        else if (!seen) {
          seen = true;
          lap();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(svg.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [lap]);

  return (
    <div className="relative">
      <svg
        ref={svg}
        role="img"
        aria-label="A racing line through a chicane. The car brakes before each apex and accelerates out, and a trace shows its speed"
        viewBox="0 50 960 440"
        className="bg-ivory block h-auto w-full"
      >
        <g className="fill-none" strokeLinejoin="round">
          <path d={trackCentre} className="stroke-graphite" strokeWidth="122" />
          <path d={trackCentre} stroke="#2a2b2d" strokeWidth="114" />
          <path ref={line} d={racingLine} className="stroke-copper-line" strokeWidth="5" />
          <path ref={trace} d={traced} pathLength={1} className="stroke-copper" strokeWidth="2.5" />
        </g>
        <rect
          ref={car}
          x="-17"
          y="-7"
          width="34"
          height="14"
          rx="5"
          className="fill-ivory"
          transform="translate(330 262) rotate(-58)"
        />
      </svg>
      <button type="button" className="btn motion-reduce:hidden absolute bottom-3 left-3" onClick={lap}>
        Drive it again
      </button>
    </div>
  );
}
