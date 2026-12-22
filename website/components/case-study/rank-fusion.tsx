'use client';
import { useState } from 'react';
import { passages, rowHeight } from '@/content/ranking';
import { fusedPositions } from '@/lib/ranking';

export function RankFusion() {
  const [mix, setMix] = useState(50);
  const positions = fusedPositions(passages, mix);

  return (
    <div className="max-tablet:basis-full min-w-0 flex-[1.25_1_540px] bg-white p-[clamp(20px,2.8vw,40px)]">
      <label htmlFor="mix" className="mb-3 block font-medium">
        Balance the two rankings
      </label>
      <input
        id="mix"
        type="range"
        min="0"
        max="100"
        step="5"
        value={mix}
        onChange={(event) => setMix(Number(event.target.value))}
        className="accent-copper h-11 w-full max-w-120"
      />
      <div className="mb-6 flex max-w-120 justify-between text-[15px]">
        <span>All keyword</span>
        <span>All semantic</span>
      </div>
      <p className="mb-5 font-medium">Fused order</p>
      <ol data-testid="fused" className="relative" style={{ height: passages.length * rowHeight }}>
        {passages.map((passage, index) => (
          <li
            key={passage.name}
            data-rank={positions[index]}
            className="border-rule-white ease-reveal absolute inset-x-0 top-0 flex items-center justify-between gap-6 border-t bg-white transition-transform duration-600 motion-reduce:transition-none"
            style={{ height: rowHeight, transform: `translateY(${positions[index]! * rowHeight}px)` }}
          >
            <span
              className={`font-display text-[21px] leading-tight font-medium ${positions[index] === 0 ? 'text-copper-shade' : ''}`}
            >
              {passage.name}
            </span>
            <span className="text-slate-case flex-none text-right font-mono text-[13px] leading-normal">
              keyword {passage.keyword}
              <br />
              semantic {passage.semantic}
            </span>
          </li>
        ))}
      </ol>
      <p className="sr-only" aria-live="polite">
        First: {passages[positions.indexOf(0)]!.name}
      </p>
      <p className="text-slate-case mt-5 text-[15px]">
        An illustration of rank fusion with example ranks. These aren’t product measurements.
      </p>
    </div>
  );
}
