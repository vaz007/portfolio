import type { Metadata } from 'next';
import Link from 'next/link';
import { DraftList } from '@/components/notes/draft-list';
import { PageBar } from '@/components/shell/page-bar';
import { profile } from '@/content/profile';

const title = `Engineering notes · ${profile.name}`;
const description = 'Working notes on building AI that has to hold up outside a demo. Drafts in progress.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/notes' },
  openGraph: { title, description, url: '/notes' },
};

const links = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/notes', label: 'Notes', current: true },
];

export default function NotesPage() {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <PageBar label="Main" links={links} />
      <main id="content" tabIndex={-1}>
        <section className="gutter pt-21 pb-25">
          <h1 className="font-display -ml-[0.05em] text-[clamp(64px,12.4vw,178px)] leading-[0.9] font-medium tracking-[-0.06em]">
            <span className="block overflow-hidden pb-[0.16em]">
              <span className="up">Engineering</span>
            </span>{' '}
            <span className="-mt-[0.12em] block overflow-hidden pb-[0.1em] pl-[25%]">
              <span className="up [animation-delay:.09s]">notes</span>
            </span>
          </h1>
          <p className="mt-10 ml-auto w-[min(560px,100%)] font-serif text-[34px] leading-[1.16]">
            Working notes on building AI that has to hold up outside a demo. Nothing is published yet. These are the
            pieces I’m drafting.
          </p>
        </section>
        <section aria-label="Drafts" className="gutter pb-32.5">
          <DraftList />
        </section>
      </main>
      <footer className="dk gutter bg-graphite text-ivory pt-27.5 pb-12">
        <h2 className="font-display max-w-250 text-[clamp(44px,6.4vw,92px)] leading-[0.98] font-medium tracking-[-0.05em]">
          Working on something similar? Compare notes with me.
        </h2>
        <div className="border-rule-dark mt-22 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t pt-[22px] text-[15px]">
          <Link className="ln" href="/">
            Back to the homepage
          </Link>
          <a className="ln break-all" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
      </footer>
    </>
  );
}
