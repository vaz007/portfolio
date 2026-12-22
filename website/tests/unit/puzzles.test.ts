import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { puzzles } from '@/content/puzzles';
import { apply, isMate, legalMoves, nameOf, parse, square, toBoard, type Move, type Piece } from '@/lib/chess/engine';

const toFen = (pieces: Piece[], white: boolean): string => {
  const board = toBoard(pieces);
  const rows = Array.from({ length: 8 }, (_, r) =>
    board
      .slice(r * 8, r * 8 + 8)
      .map((p) => p || '1')
      .join('')
      .replace(/1+/g, (run) => String(run.length)),
  );
  return `${rows.join('/')} ${white ? 'w' : 'b'} - - 0 1`;
};

/** chess.js is an independent referee: same legal moves and same mates at every position of every solution. */
const referee = (pieces: Piece[], white: boolean): Chess => {
  const chess = new Chess(toFen(pieces, white));
  const theirs = chess.moves({ verbose: true }).map((m) => m.from + m.to);
  const ours = legalMoves(toBoard(pieces), white).map(([from, to]) => nameOf(from) + nameOf(to));
  expect(ours.sort()).toEqual(theirs.sort());
  expect(isMate(toBoard(pieces), white)).toBe(chess.isCheckmate());
  return chess;
};

const walk = (pieces: Piece[], line: string[], ply: number): number => {
  referee(pieces, true);
  const wanted = line[ply]!;
  const move: Move | undefined = wanted
    ? [square(wanted.slice(0, 2)), square(wanted.slice(2))]
    : legalMoves(toBoard(pieces), true).find((m) => isMate(toBoard(apply(pieces, m)), false));
  expect(move, `no solution at ply ${ply}`).toBeDefined();
  expect(legalMoves(toBoard(pieces), true), `illegal solution move at ply ${ply}`).toContainEqual(move);
  const next = apply(pieces, move!);
  const after = referee(next, false);
  if (ply === line.length - 1) {
    expect(after.isCheckmate()).toBe(true);
    return 1;
  }
  const replies = legalMoves(toBoard(next), false);
  expect(replies.length).toBeGreaterThan(0);
  return replies.reduce((total, reply) => total + walk(apply(next, reply), line, ply + 1), 0);
};

describe('chess puzzles, checked against chess.js', () => {
  it.each(puzzles)('$name ends in mate against every defence', (puzzle) => {
    expect(walk(parse(puzzle.fen), puzzle.line, 0)).toBeGreaterThan(0);
  });
});
