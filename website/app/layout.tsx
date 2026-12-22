import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { inter, instrumentSerif, plexMono, spaceGrotesk } from './fonts';
import { MotionProvider } from '@/components/motion-provider';
import { profile, siteUrl } from '@/content/profile';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl ?? 'http://localhost:3000'),
  title: profile.seo.title,
  description: profile.seo.description,
  openGraph: {
    title: profile.seo.title,
    description: profile.seo.description,
    siteName: profile.name,
    type: 'website',
    locale: 'en_IN',
  },
  twitter: { card: 'summary', title: profile.seo.title, description: profile.seo.description },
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
