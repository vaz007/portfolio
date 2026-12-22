/** The approved motion scale. Seconds, for Motion for React. CSS equivalents live in app/globals.css. */
export const time = { micro: 0.2, pin: 0.35, component: 0.5, screen: 0.55, passage: 0.6, section: 0.9 } as const;
export const ease = {
  reveal: [0.16, 1, 0.3, 1],
  settle: [0.2, 0.7, 0.1, 1],
  wipe: [0.65, 0, 0.2, 1],
  camera: [0.6, 0, 0.15, 1],
  draw: [0.3, 0.1, 0.2, 1],
  route: [0.5, 0, 0.2, 1],
  packet: [0.4, 0, 0.3, 1],
} as const;
/** Masthead letters: parent clips overflow, each letter rises. 35ms apart, counted across both words. */
export const letter = {
  hidden: { y: '108%', rotate: 4 },
  shown: (i: number) => ({ y: 0, rotate: 0, transition: { duration: 0.8, delay: i * 0.035, ease: ease.reveal } }),
};
