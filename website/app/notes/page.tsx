import type { Metadata } from 'next';
import Link from 'next/link';
import { PageBar } from '@/components/shell/page-bar';
import { Placeholder, WithPlaceholders } from '@/components/ui/placeholder';
import { draftNote, drafts, fusionSample, topics } from '@/content/notes';

export const metadata: Metadata = {
  title: 'Engineering notes · Ankur Vazirani',
  description: 'Working notes on building AI that has to hold up outside a demo.',
};

const links = [
  { href: '/', label: 'Home' },
  { href: '/work/indylaw', label: 'IndyLaw' },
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
            Working notes on building AI that has to hold up outside a demo. Nothing is published yet. Everything below
            is a draft.
          </p>
        </section>

        <section aria-label="Drafts" className="gutter pb-32.5">
          {/* Filtering arrives in Phase 4; until then the subjects are listed, not offered as controls. */}
          <ul aria-label="Subjects" className="mb-7 flex flex-wrap gap-x-8 gap-y-1">
            {topics.map((topic, index) => (
              <li
                key={topic}
                className={`flex min-h-11 items-center ${index === 0 ? 'underline underline-offset-8' : 'text-slate-ink'}`}
              >
                {topic}
              </li>
            ))}
          </ul>
          {drafts.map((draft) => (
            <article
              key={draft.title}
              className="border-rule-ivory first-of-type:border-graphite flex flex-wrap gap-x-16 gap-y-5 border-t pt-[38px] pb-[42px] last:border-b"
            >
              <h2 className="min-w-0 flex-[1.5_1_520px] font-serif text-[clamp(38px,4.2vw,60px)] leading-[1.04] tracking-[-0.01em] max-tablet:basis-full">
                {draft.title}
              </h2>
              <div className="min-w-0 flex-[1_1_340px] max-tablet:basis-full">
                <p className="mb-3">{draft.summary}</p>
                <WithPlaceholders text={draftNote} />
              </div>
            </article>
          ))}
        </section>

        <section aria-label="Article layout sample" className="gutter bg-white pt-27.5 pb-32.5">
          <p className="mb-6">
            <Placeholder>Article layout, sample content</Placeholder>
          </p>
          <p className="font-display max-w-275 text-[clamp(44px,6vw,86px)] leading-none font-medium tracking-[-0.05em]">
            Retrieval architecture for language that has to be exact
          </p>
          <div className="mt-18 flex flex-wrap items-start gap-x-18 gap-y-12">
            <aside className="flex flex-[1_1_220px] flex-col items-start gap-2.5 text-[15px]">
              <Placeholder>[publish date]</Placeholder>
              <Placeholder>[reading time]</Placeholder>
              <Link className="ln mt-3" href="/work/indylaw">
                Related: IndyLaw case study
              </Link>
            </aside>
            <div className="max-w-170 min-w-0 flex-[3_1_560px] text-[20px] leading-[1.62] max-tablet:basis-full">
              <p className="mb-8 font-serif text-[36px] leading-[1.16]">
                <Placeholder className="text-[20px]">
                  [Opening: the query that returned a convincing, wrong answer.]
                </Placeholder>
              </p>
              <p className="mb-7">
                <Placeholder>
                  [Set up the problem in one paragraph. Say what exactness means in this domain, and what it costs to
                  miss.]
                </Placeholder>
              </p>
              <h3 className="font-display mt-12 mb-4 text-[30px] leading-[1.15] font-medium tracking-[-0.02em]">
                Fusing two rankings
              </h3>
              <p className="mb-6">
                Reciprocal rank fusion needs only positions, so scores from two very different systems never have to be
                compared.
              </p>
              <pre
                tabIndex={0}
                className="bg-graphite text-ivory mb-7 overflow-x-auto p-7 font-mono text-[15px] leading-[1.7]"
              >
                {fusionSample}
              </pre>
              <p>
                <Placeholder>[What this got right, where it fell short, and what you added next.]</Placeholder>
              </p>
            </div>
            <aside className="border-copper flex-[1_1_200px] border-t pt-3.5 text-[15px] leading-[1.55]">
              Margin notes carry definitions and caveats, so the main text can keep moving.
            </aside>
          </div>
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
          <Placeholder>[your email address]</Placeholder>
        </div>
      </footer>
    </>
  );
}
