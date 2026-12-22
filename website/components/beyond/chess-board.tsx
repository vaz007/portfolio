import { puzzles } from '@/content/puzzles';
import { parse, toBoard } from '@/lib/chess/engine';

const glyphs: Record<string, string> = {
  K: '♔',
  Q: '♕',
  R: '♖',
  B: '♗',
  N: '♘',
  P: '♙',
  k: '♚',
  q: '♛',
  r: '♜',
  b: '♝',
  n: '♞',
  p: '♟',
};
/** Forces the text form of a chess symbol rather than an emoji. */
const TEXT_STYLE = '︎';

/** The first puzzle's position. Play arrives in Phase 4. */
export function ChessBoard() {
  const [first] = puzzles;
  const board = toBoard(parse(first!.fen));

  return (
    <div>
      <div
        role="img"
        aria-label={`Chess board for the ${first!.name} puzzle, white to move`}
        className="border-graphite @container grid aspect-square w-full grid-cols-8 grid-rows-8 border"
      >
        {board.map((piece, index) => (
          <span
            key={index}
            className={`flex min-h-0 items-center justify-center font-['DejaVu_Sans','Segoe_UI_Symbol','Apple_Symbols',sans-serif] text-[9cqw] leading-none ${
              ((index >> 3) + (index & 7)) % 2 ? 'bg-board-dark' : 'bg-ivory'
            }`}
          >
            {piece && glyphs[piece] + TEXT_STYLE}
          </span>
        ))}
      </div>
      <ul aria-label="Puzzles" className="font-display mt-2 flex flex-wrap gap-x-[22px] text-[20px] font-medium">
        {puzzles.map((puzzle, index) => (
          <li
            key={puzzle.name}
            className={`flex min-h-11 items-center ${
              index === 0 ? 'decoration-copper underline decoration-2 underline-offset-[7px]' : 'text-slate-ink'
            }`}
          >
            {puzzle.name}
          </li>
        ))}
      </ul>
      <p className="mt-2.5 min-h-12 text-[16px] leading-normal">{first!.ask}</p>
    </div>
  );
}
