import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { inter, instrumentSerif, plexMono, spaceGrotesk } from './fonts';
import { MotionProvider } from '@/components/motion-provider';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ankur Vazirani',
  description: 'Technical Lead at Moneycontrol. Co-founder of IndyLaw. Building at the intersection of artificial intelligence, distributed systems and product engineering.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${plexMono.variable} ${instrumentSerif.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
