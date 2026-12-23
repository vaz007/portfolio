import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ViewTransition } from 'react';
import { external } from '@/lib/content/external';
import { ArchitectureDiagram } from '@/components/case-study/architecture-diagram';
import { RankFusion } from '@/components/case-study/rank-fusion';
import { PageBar } from '@/components/shell/page-bar';
import { indylaw } from '@/content/home';
import { capabilities, responsibilities, scale, stack, tradeoffs } from '@/content/indylaw';
import { profile } from '@/content/profile';

const title = `IndyLaw case study · ${profile.name}`;

export const metadata: Metadata = {
  title,
  description: indylaw.statement,
  alternates: { canonical: '/work/indylaw' },
  openGraph: { title, description: indylaw.statement, url: '/work/indylaw' },
};

const links = [
  { href: '#problem', label: 'Problem' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#retrieval', label: 'Retrieval' },
  { href: '#tradeoffs', label: 'Trade-offs' },
  { href: '#outcomes', label: 'Outcomes' },
];

const tools = ['Case database', 'Web search', 'Word documents', 'Notes', 'Email', 'Calendar', 'Matter tracker'];
const TOOL_INDENT_PERCENT = 7;
/** Screenshots carry small text, which the default quality blurs. */
const SCREEN_QUALITY = 90;

const heading = 'font-display text-subsection font-medium';
const bigHeading = 'font-display text-section font-medium';
const outcome = 'border-rule-white first-of-type:border-graphite border-t py-[18px] text-[19px] last:border-b';

export default function CaseStudyPage() {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <PageBar label="Case study" links={links} dark />
      <main id="content" tabIndex={-1}>
        <section className="dk gutter bg-graphite text-ivory pt-px pb-px">
          <h1 className="font-display mt-11 -ml-[0.06em] overflow-hidden pb-[0.16em] text-[25.4vw] leading-[0.86] font-medium tracking-[-0.07em] whitespace-nowrap">
            <ViewTransition name="indylaw">
              <span className="up">IndyLaw</span>
            </ViewTransition>
          </h1>
          <div className="mt-9 flex flex-wrap justify-between gap-x-20 gap-y-10">
            <p className="max-w-190 flex-[1_1_560px] font-serif text-[clamp(32px,3.5vw,50px)] leading-[1.1] max-tablet:basis-full">
              An AI-native legal operating system, built around one requirement: every answer has to show where it came
              from.
            </p>
            <dl className="grid flex-[0_1_380px] grid-cols-[110px_1fr] content-start gap-x-5 gap-y-2.5 text-[16px]">
              <dt className="text-slate-lit">My role</dt>
              <dd>Technical co-founder</dd>
              <dt className="text-slate-lit">Built for</dt>
              <dd>Indian legal professionals</dd>
              <dt className="text-slate-lit">See it</dt>
              <dd className="flex flex-wrap gap-x-[22px] gap-y-1.5">
                <a className="ln" href={indylaw.siteUrl} {...external(indylaw.siteUrl)}>
                  indylaw.in
                </a>
                <a className="ln" href={indylaw.demoUrl} {...external(indylaw.demoUrl)}>
                  Demo film
                </a>
              </dd>
            </dl>
          </div>
          <Image
            src={indylaw.screen.src}
            alt="IndyLaw research desk: an answer on the left, the judgment it cites on the right"
            width={1213}
            height={657}
            sizes="88vw"
            quality={SCREEN_QUALITY}
            loading="eager"
            fetchPriority="high"
            className="rounded-screen-large relative z-2 mt-16 -mb-55 ml-auto h-auto w-[88%]"
          />
        </section>

        <section id="problem" className="gutter rise flex flex-wrap gap-x-24 gap-y-16 pt-78 pb-22">
          <div className="min-w-0 flex-[1_1_420px] max-tablet:basis-full">
            <h2 className={`${heading} mb-8`}>Seven tools, one argument</h2>
            <p className="mb-5 max-w-130 text-[19px]">
              A single matter lives in seven places. Precedents come from one, notes sit in another, the draft is in
              Word and the hearing date is in a calendar. Lawyers carry context between them by copying it.
            </p>
            <p className="max-w-130 text-[19px]">
              Each copy can lose the link back to the source. IndyLaw keeps research, highlights, arguments, drafts and
              matters in one shared data model, so the link is never broken.
            </p>
          </div>
          <ul className="min-w-0 flex-[1_1_480px] font-serif text-[clamp(32px,3.4vw,48px)] leading-[1.1] max-tablet:basis-full">
            {tools.map((tool, index) => (
              <li
                key={tool}
                className="border-rule-ivory first:border-graphite last:border-b-graphite border-t py-3.5 last:border-b"
                style={{ paddingLeft: `${index * TOOL_INDENT_PERCENT}%` }}
              >
                {tool}
              </li>
            ))}
          </ul>
        </section>

        <section id="role" className="gutter rise flex flex-wrap gap-x-24 gap-y-12 bg-white py-20">
          <h2 className={`${heading} flex-[1_1_420px]`}>My role</h2>
          <div className="min-w-0 flex-[1_1_480px] text-[19px]">
            <p className="mb-5">
              I’m the technical co-founder. My co-founder leads the legal side, which means every engineering decision
              gets tested against how advocates actually work.
            </p>
            <ul>
              {responsibilities.map((item) => (
                <li key={item} className="border-rule-white border-t py-3 text-[17px]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="product" className="gutter rise flex flex-wrap gap-x-24 gap-y-12 py-20">
          <h2 className={`${heading} flex-[1_1_420px]`}>What it does</h2>
          <ul className="min-w-0 flex-[1_1_480px]">
            {capabilities.map((item) => (
              <li key={item} className="border-rule-ivory border-t py-3 text-[19px]">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="architecture" className="dk gutter bg-graphite text-ivory pt-21 pb-18">
          <div className="mb-11 flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
            <h2 className={bigHeading}>From question to citation</h2>
            <p className="text-paper-dim flex-[0_1_300px]">Select any component for the reasoning behind it.</p>
          </div>
          <ArchitectureDiagram />
        </section>

        <section id="retrieval" className="gutter flex flex-wrap items-start gap-x-24 gap-y-16 py-22">
          <div className="min-w-0 flex-[1_1_400px]">
            <h2 className={`${heading} mb-8`}>Two ways to be relevant</h2>
            <p className="mb-5 max-w-120 text-[19px]">
              Legal research needs both. “Section 482” must match exactly, because a neighbouring section is a different
              law. But the best authority may describe the same principle in different words.
            </p>
            <p className="max-w-120 text-[19px]">
              Keyword search handles the first. Embeddings handle the second. Fusing the two rankings, then reranking
              the short list, gives each a say.
            </p>
          </div>
          <RankFusion />
        </section>

        <section aria-label="Product screens" className="dk bg-graphite text-ivory pt-20 pb-21">
          <div className="gutter flex flex-wrap items-end gap-12">
            <figure className="min-w-0 flex-[1.9_1_560px] max-tablet:basis-full">
              <Image
                src="/images/indylaw-canvas.png"
                alt="IndyLaw canvas with three linked notes"
                width={1306}
                height={724}
                sizes="(max-width: 900px) 100vw, 62vw"
                quality={SCREEN_QUALITY}
                className="rounded-screen h-auto w-full"
              />
              <figcaption className="text-paper-dim mt-4">
                Canvas. Evidence, authority and argument, linked before drafting begins.
              </figcaption>
            </figure>
            <figure className="min-w-0 flex-[1_1_340px] max-tablet:basis-full">
              <div className="rounded-screen relative aspect-4/5 overflow-hidden">
                <Image
                  src="/images/indylaw-drafting.png"
                  alt="IndyLaw drafting workspace"
                  fill
                  sizes="(max-width: 900px) 220vw, 75vw"
                  quality={SCREEN_QUALITY}
                  className="object-cover object-[54%_top]"
                />
              </div>
              <figcaption className="text-paper-dim mt-4">Drafting, in the format the court expects.</figcaption>
            </figure>
          </div>
          <div className="gutter mt-12">
            <figure className="max-tablet:w-full ml-auto w-[66%]">
              <Image
                src="/images/indylaw-matters.png"
                alt="IndyLaw projects dashboard"
                width={1306}
                height={724}
                sizes="(max-width: 640px) 100vw, 66vw"
                quality={SCREEN_QUALITY}
                className="rounded-screen h-auto w-full"
              />
              <figcaption className="text-paper-dim mt-4">
                Matters. Case numbers, forums and cause lists stay attached to the work.
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="tradeoffs" className="gutter rise pt-22 pb-20">
          <h2 className={`${bigHeading} mb-11`}>Hard parts, and what they cost</h2>
          {tradeoffs.map((part) => (
            <div
              key={part.title}
              className="border-rule-ivory first-of-type:border-graphite flex flex-wrap gap-x-16 gap-y-5 border-t py-[34px] last:border-b"
            >
              <h3 className="flex-[1_1_340px] font-serif text-[40px] leading-[1.08]">{part.title}</h3>
              <p className="max-tablet:basis-full min-w-0 flex-[1.4_1_460px]">{part.body}</p>
            </div>
          ))}
        </section>

        <section id="stack" className="gutter rise flex flex-wrap gap-x-24 gap-y-12 bg-white py-20">
          <h2 className={`${heading} flex-[1_1_420px]`}>The system, as built</h2>
          <dl className="min-w-0 flex-[1_1_480px]">
            {stack.map(([term, value]) => (
              <div key={term} className="border-rule-white flex flex-wrap gap-x-8 gap-y-1 border-t py-4">
                <dt className="flex-[0_0_150px] font-medium">{term}</dt>
                <dd className="flex-[1_1_300px]">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="scale" className="dk gutter rise bg-graphite text-ivory py-20">
          <h2 className={`${bigHeading} mb-4`}>Scale, at the time</h2>
          <p className="text-paper-dim mb-12 max-w-160">
            A historical snapshot of the system. Documents, chunks, embeddings and verified judgments are counted
            separately.
          </p>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-8">
            {scale.map((figure) => (
              <li key={figure.label} className="border-rule-dark border-t pt-4">
                <b className="font-display text-copper-lit block text-[38px] font-medium">{figure.value}</b>
                <span className="text-paper-dim text-[15px]">{figure.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="outcomes" className="gutter rise flex flex-wrap gap-x-24 gap-y-16 bg-white pt-21 pb-22">
          <div className="max-tablet:basis-full min-w-0 flex-[1_1_440px]">
            <h2 className={`${heading} mb-8`}>Where it stands</h2>
            <p className={outcome}>A public product site at indylaw.in and a recorded product walkthrough.</p>
            <p className={outcome}>Early users reported that research took noticeably less time.</p>
          </div>
          <div className="max-tablet:basis-full min-w-0 flex-[1_1_440px]">
            <h2 className={`${heading} mb-8`}>What I learned</h2>
            <p className={outcome}>Keyword and semantic search fail differently, so legal research needs both.</p>
            <p className={outcome}>A citation is only useful if the reader can open what it points to.</p>
          </div>
        </section>
      </main>
      <footer className="dk gutter bg-graphite text-ivory pt-21 pb-10">
        <p className="text-paper-dim mb-[18px]">Next project</p>
        <Link
          href="/work/flexiloans"
          className="font-display block text-[clamp(48px,7.4vw,106px)] leading-[0.98] font-medium tracking-[-0.055em]"
        >
          Modernising cloud infrastructure at scale
        </Link>
        <div className="border-rule-dark mt-16 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t pt-[22px] text-[15px]">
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
