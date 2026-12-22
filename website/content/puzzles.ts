/** Three validated puzzles. `line` is White's only winning move at each turn ('' = any mating move). */
export type Puzzle = { name: string; fen: string; line: string[]; ask: string; end: string };
export const puzzles: Puzzle[] = [
  {
    name: 'Morphy',
    fen: '1n2kb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2KR4',
    line: ['d1d8'],
    ask: 'Paris, 1858. White to play and mate in one.',
    end: 'Rd8, mate. Morphy’s Opera Game.',
  },
  {
    name: 'Légal',
    fen: 'rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R',
    line: ['c4f7', 'c3d5'],
    ask: 'Black has just taken the queen. White mates in two.',
    end: 'Nd5, mate. Légal’s pattern: three minor pieces beat a queen.',
  },
  {
    name: 'Réti',
    fen: 'rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR',
    line: ['d3d8', 'd2g5', ''],
    ask: 'Réti against Tartakower, Vienna, 1910. White mates in three.',
    end: 'Mate. A queen given away for a double check.',
  },
];
