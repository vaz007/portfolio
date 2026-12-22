import { passages, rowHeight } from '@/content/ranking';
import { fusedPositions } from '@/lib/ranking';

const DEFAULT_MIX = 50;

/** Fused order at an even balance. The slider arrives in Phase 4. */
export function RankFusion() {
  const positions = fusedPositions(passages, DEFAULT_MIX);
  const ordered = passages
    .map((passage, index) => ({ passage, position: positions[index]! }))
    .sort((a, b) => a.position - b.position);

  return (
    <div className="min-w-0 flex-[1.25_1_540px] bg-white p-[clamp(20px,2.8vw,40px)] max-tablet:basis-full">
      <p className="mb-5 font-medium">Fused order</p>
      <ol>
        {ordered.map(({ passage }, rank) => (
          <li
            key={passage.name}
            className="border-rule-white flex items-center justify-between gap-6 border-t"
            style={{ height: rowHeight }}
          >
            <span
              className={`font-display text-[21px] leading-tight font-medium ${rank === 0 ? 'text-copper-shade' : ''}`}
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
      <p className="text-slate-case mt-5 text-[15px]">
        An illustration of rank fusion with example ranks. These aren’t product measurements.
      </p>
    </div>
  );
}
