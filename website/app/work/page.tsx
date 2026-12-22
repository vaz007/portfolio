import type { Metadata } from 'next';
import Link from 'next/link';
import { PageBar } from '@/components/shell/page-bar';
import { work } from '@/content/cases';
import { profile } from '@/content/profile';

export const metadata: Metadata = {
  title: `Selected engineering work · ${profile.name}`,
  description: 'Platform, AI, networking and IoT engineering projects, each linked to its case study.',
  alternates: { canonical: '/work' },
};

const links = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work', current: true },
  { href: '/notes', label: 'Notes' },
];

export default function WorkPage() {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <PageBar label="Main" links={links} />
      <main id="content" tabIndex={-1} className="gutter pt-21 pb-32">
        <h1 className="font-display text-section mb-14 font-medium">Selected engineering work</h1>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-x-10">
          {work.map((entry) => (
            <li key={entry.title} className="border-rule-ivory border-t">
              <Link href={entry.href} className="block h-full py-7">
                <span className="text-copper-ink font-mono text-[13px]">
                  {entry.org}
                  {entry.ongoing && ' · ongoing'}
                </span>
                <h2 className="font-display mt-2 text-[26px] leading-[1.15] font-medium">{entry.title}</h2>
                <p className="mt-2 text-[16px]">{entry.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-12">
          <Link className="ln" href="/">
            Back to the homepage
          </Link>
        </p>
      </main>
    </>
  );
}
