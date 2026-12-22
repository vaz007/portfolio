'use client';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { puzzles } from '@/content/puzzles';
import { apply, isMate, legalMoves, nameOf, parse, square, toBoard, type Move, type Piece } from '@/lib/chess/engine';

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
const TEXT_STYLE = '\uFE0E';
const names: Record<string, string> = { K: 'king', Q: 'queen', R: 'rook', B: 'bishop', N: 'knight', P: 'pawn' };
const REPLY_DELAY_MS = 650;

type Game = {
  puzzle: number;
  pieces: Piece[];
  ply: number;
  selected: number | null;
  mode: 'play' | 'wait' | 'off' | 'won';
  say: string;
  before?: Piece[];
};

const load = (puzzle: number): Game => ({
  puzzle,
  pieces: parse(puzzles[puzzle]!.fen),
  ply: 0,
  selected: null,
  mode: 'play',
  say: puzzles[puzzle]!.ask,
});

export function ChessBoard() {
  const [game, setGame] = useState(() => load(0));
  const [cursor, setCursor] = useState(60);
  const reply = useRef<ReturnType<typeof setTimeout>>(undefined);
  const squares = useRef<(HTMLButtonElement | null)[]>([]);
  const board = toBoard(game.pieces);
  const moves = game.mode === 'play' ? legalMoves(board, true) : [];
  const targets = moves.filter(([from]) => from === game.selected).map(([, to]) => to);

  useEffect(() => () => clearTimeout(reply.current), []);

  const play = (move: Move) => {
    const puzzle = puzzles[game.puzzle]!;
    const pieces = apply(game.pieces, move);
    const after = toBoard(pieces);
    const base = { ...game, pieces, selected: null, before: game.pieces };
    if (isMate(after, false)) return setGame({ ...base, mode: 'won', say: puzzle.end });
    if (nameOf(move[0]) + nameOf(move[1]) !== puzzle.line[game.ply]) {
      return setGame({
        ...base,
        mode: 'off',
        say: 'A legal move, but Black gets away. Take it back and look for a check.',
      });
    }
    setGame({ ...base, mode: 'wait', say: 'Yes. Black has to answer…' });
    reply.current = setTimeout(() => {
      const replies = legalMoves(after, false);
      const answer = replies[Math.floor(Math.random() * replies.length)]!;
      const left = puzzle.line.length - game.ply - 1;
      setGame({
        ...base,
        pieces: apply(pieces, answer),
        ply: game.ply + 1,
        mode: 'play',
        before: undefined,
        say: left === 1 ? 'Now finish it. Mate in one.' : 'Now mate in two.',
      });
    }, REPLY_DELAY_MS);
  };

  const tap = (index: number) => {
    setCursor(index);
    if (game.mode !== 'play') return;
    if (game.selected !== null && targets.includes(index)) return play([game.selected, index]);
    const piece = board[index];
    if (piece && piece === piece.toUpperCase() && index !== game.selected) {
      const canMove = moves.some(([from]) => from === index);
      return setGame({
        ...game,
        selected: index,
        say: canMove ? 'Choose where it goes.' : 'That piece can’t move. Try another.',
      });
    }
    setGame({ ...game, selected: null });
  };

  const hint = () => {
    const wanted = puzzles[game.puzzle]!.line[game.ply];
    const from = wanted ? square(wanted) : moves.find((move) => isMate(toBoard(apply(game.pieces, move)), false))?.[0];
    if (from !== undefined) {
      setCursor(from);
      setGame({ ...game, selected: from, say: 'Move this one.' });
    }
  };

  const takeBack = () =>
    game.before &&
    setGame({ ...game, pieces: game.before, mode: 'play', say: puzzles[game.puzzle]!.ask, before: undefined });

  const choose = (puzzle: number) => {
    clearTimeout(reply.current);
    setCursor(60);
    setGame(load(puzzle));
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[event.key];
    if (!step) return;
    event.preventDefault();
    const row = Math.min(7, Math.max(0, (cursor >> 3) + step[0]!));
    const column = Math.min(7, Math.max(0, (cursor & 7) + step[1]!));
    setCursor(row * 8 + column);
    squares.current[row * 8 + column]?.focus();
  };

  return (
    <div>
      <div
        role="group"
        aria-label={`Chess board for the ${puzzles[game.puzzle]!.name} puzzle`}
        onKeyDown={onKeyDown}
        className="border-graphite @container grid aspect-square w-full grid-cols-8 grid-rows-8 border"
      >
        {board.map((piece, index) => {
          const target = targets.includes(index);
          const dark = ((index >> 3) + (index & 7)) % 2;
          return (
            <button
              key={index}
              ref={(element) => void (squares.current[index] = element)}
              type="button"
              tabIndex={index === cursor ? 0 : -1}
              aria-label={`${nameOf(index)}, ${
                piece ? `${piece === piece.toUpperCase() ? 'white' : 'black'} ${names[piece.toUpperCase()]}` : 'empty'
              }${target ? ', can move here' : ''}`}
              onClick={() => tap(index)}
              className={`flex min-h-0 cursor-pointer items-center justify-center font-['DejaVu_Sans','Segoe_UI_Symbol','Apple_Symbols',sans-serif] text-[9cqw] leading-none ${
                index === game.selected ? 'bg-board-hot' : dark ? 'bg-board-dark' : 'bg-ivory'
              } ${target ? 'shadow-[inset_0_0_0_3px_var(--color-copper)]' : ''}`}
            >
              {piece && glyphs[piece]! + TEXT_STYLE}
            </button>
          );
        })}
      </div>
      <div className="font-display mt-2 flex flex-wrap items-center gap-x-[22px] text-[20px] font-medium">
        {puzzles.map((puzzle, index) => (
          <button
            key={puzzle.name}
            type="button"
            aria-pressed={index === game.puzzle}
            onClick={() => choose(index)}
            className={`min-h-11 cursor-pointer ${
              index === game.puzzle
                ? 'decoration-copper underline decoration-2 underline-offset-[7px]'
                : 'text-slate-ink'
            }`}
          >
            {puzzle.name}
          </button>
        ))}
        <button
          type="button"
          className="ln ml-auto min-h-11 cursor-pointer font-sans text-[16px]"
          onClick={game.mode === 'play' ? hint : game.mode === 'off' ? takeBack : () => choose(game.puzzle)}
        >
          {game.mode === 'play' ? 'Hint' : game.mode === 'off' ? 'Take it back' : 'Start again'}
        </button>
      </div>
      <p className="mt-2.5 min-h-12 text-[16px] leading-normal" aria-live="polite">
        {game.say}
      </p>
    </div>
  );
}
