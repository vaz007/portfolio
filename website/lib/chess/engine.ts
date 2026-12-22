/** Minimal legal-move engine for the three puzzles. No castling, en passant or promotion: none can occur in these lines. */
export type Move = [from: number, to: number];
export type Piece = { id: number; p: string; at: number };
/** 64 squares, a8 = 0, h1 = 63. '' is empty, upper case is White. */
export type Board = string[];

export const square = (s: string) => (8 - Number(s[1])) * 8 + s.charCodeAt(0) - 97;
export const nameOf = (i: number) => 'abcdefgh'[i & 7]! + (8 - (i >> 3));

export function parse(fen: string): Piece[] {
  const out: Piece[] = [];
  let i = 0;
  for (const c of fen) { if (c === '/') continue; if (Number(c)) i += Number(c); else out.push({ id: out.length, p: c, at: i++ }); }
  return out;
}
export function toBoard(pieces: Piece[]): Board { const b: Board = Array(64).fill(''); pieces.forEach((x) => { b[x.at] = x.p; }); return b; }

const STRAIGHT: Move[] = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const DIAGONAL: Move[] = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
const KNIGHT: Move[] = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];

function generate(b: Board, white: boolean, attacks = false): Move[] {
  const out: Move[] = [];
  const mine = (p: string | undefined) => !!p && (p === p.toUpperCase()) === white;
  for (let i = 0; i < 64; i++) {
    const p = b[i];
    if (!p || !mine(p)) continue;
    const r = i >> 3, c = i & 7, kind = p.toUpperCase();
    const add = (y: number, x: number): boolean => {
      if (y < 0 || y > 7 || x < 0 || x > 7) return false;
      const j = y * 8 + x;
      if (mine(b[j]) && !attacks) return false;
      out.push([i, j]);
      return !b[j];
    };
    if (kind === 'P') {
      const d = white ? -1 : 1;
      for (const s of [-1, 1]) {
        const x = c + s, y = r + d;
        if (x < 0 || x > 7 || y < 0 || y > 7) continue;
        const t = b[y * 8 + x];
        if (attacks || (t && !mine(t))) out.push([i, y * 8 + x]);
      }
      if (!attacks && b[(r + d) * 8 + c] === '') {
        out.push([i, (r + d) * 8 + c]);
        if (r === (white ? 6 : 1) && b[(r + 2 * d) * 8 + c] === '') out.push([i, (r + 2 * d) * 8 + c]);
      }
    } else if (kind === 'N') KNIGHT.forEach(([y, x]) => add(r + y, c + x));
    else {
      const dirs = [...(kind !== 'B' ? STRAIGHT : []), ...(kind !== 'R' ? DIAGONAL : [])];
      for (const [y, x] of dirs) for (let n = 1; n < 8; n++) if (!add(r + y * n, c + x * n) || kind === 'K') break;
    }
  }
  return out;
}
export function inCheck(b: Board, white: boolean): boolean { const k = b.indexOf(white ? 'K' : 'k'); return generate(b, !white, true).some((m) => m[1] === k); }
export function legalMoves(b: Board, white: boolean): Move[] {
  return generate(b, white).filter(([from, to]) => { const n = [...b]; n[to] = n[from]!; n[from] = ''; return !inCheck(n, white); });
}
export const isMate = (b: Board, white: boolean) => legalMoves(b, white).length === 0 && inCheck(b, white);
export const apply = (pieces: Piece[], [from, to]: Move): Piece[] => pieces.filter((x) => x.at !== to).map((x) => (x.at === from ? { ...x, at: to } : x));
