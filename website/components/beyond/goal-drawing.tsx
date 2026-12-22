'use client';
import { useState } from 'react';

/** [path, duration ms, delay ms] for the corner, the touch and the finish. */
const moves = [
  ['M46 76C130 250 270 262 366 178', 950, 150],
  ['M366 178L462 112', 300, 1100],
  ['M462 112L424 54', 180, 1460],
] as const;

/** Shows the finished move; replaying draws it again. Under reduced motion the drawing stays put. */
export function GoalDrawing() {
  const [run, setRun] = useState(0);

  return (
    <div className="bg-graphite text-ivory relative w-full font-mono text-[13px] leading-[1.2]">
      <svg
        role="img"
        aria-label="Pitch diagram: Beckham's corner from the left, Sheringham's touch, Solskjær's finish at the far post"
        viewBox="0 0 800 530"
        className="block h-auto w-full"
      >
        <g className="stroke-drawing fill-none" strokeWidth="2">
          <path d="M40 530V70H760V530" />
          <path d="M187 70V245H613V70" />
          <path d="M303 70V128H497V70" />
          <path d="M323 245A97 97 0 0 0 477 245" />
          <path d="M40 94A24 24 0 0 0 64 70" />
          <path d="M361 70V46H439V70" className="stroke-ivory" />
        </g>
        {moves.map(([d, duration, delay], index) => (
          <path
            key={`${run}-${index}`}
            d={d}
            pathLength={1}
            className={`fill-none ${index === 2 ? 'stroke-ivory' : 'stroke-copper-line'} ${run ? 'draw' : ''}`}
            strokeWidth={index === 2 ? 4 : 3}
            style={{ animationDuration: `${duration}ms`, animationDelay: `${delay}ms` }}
          />
        ))}
        <g className="fill-ivory">
          <circle cx="46" cy="76" r="10" />
          <circle cx="366" cy="178" r="10" />
          <circle cx="462" cy="112" r="10" />
        </g>
      </svg>
      <span className="absolute top-[4%] left-[5%]">Beckham</span>
      <span className="absolute top-[34.5%] left-[48.5%]">Sheringham</span>
      <span className="absolute top-[18.5%] left-[64%]">Solskjær</span>
      <button
        type="button"
        onClick={() => setRun((n) => n + 1)}
        className="btn motion-reduce:hidden absolute right-[5%] bottom-[5%] font-sans"
      >
        Replay the goal
      </button>
    </div>
  );
}
