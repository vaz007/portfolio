import localFont from 'next/font/local';

/** Self-hosted, SIL Open Font License. Latin subset covers all approved copy (é, æ, ø, ’). Licences are in public/fonts. */
export const spaceGrotesk = localFont({
  variable: '--font-space-grotesk',
  display: 'swap',
  src: [
    { path: './fonts/space-grotesk-latin-400-normal.woff2', weight: '400' },
    { path: './fonts/space-grotesk-latin-500-normal.woff2', weight: '500' },
  ],
});
export const inter = localFont({
  variable: '--font-inter',
  display: 'swap',
  src: [
    { path: './fonts/inter-latin-400-normal.woff2', weight: '400' },
    { path: './fonts/inter-latin-500-normal.woff2', weight: '500' },
  ],
});
export const plexMono = localFont({
  variable: '--font-plex-mono',
  display: 'swap',
  preload: false,
  src: [{ path: './fonts/ibm-plex-mono-latin-400-normal.woff2', weight: '400' }],
});
export const instrumentSerif = localFont({
  variable: '--font-instrument-serif',
  display: 'swap',
  src: [{ path: './fonts/instrument-serif-latin-400-normal.woff2', weight: '400' }],
});
