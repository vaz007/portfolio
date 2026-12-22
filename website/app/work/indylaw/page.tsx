import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArchitectureDiagram } from '@/components/case-study/architecture-diagram';
import { RankFusion } from '@/components/case-study/rank-fusion';
import { PageBar } from '@/components/shell/page-bar';
import { Placeholder } from '@/components/ui/placeholder';
import { indylaw } from '@/content/home';

export const metadata: Metadata = { title: 'IndyLaw case study · Ankur Vazirani', description: indylaw.statement };

const links = [
  { href: '#problem', label: 'Problem' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#retrieval', label: 'Retrieval' },
  { href: '#tradeoffs', label: 'Trade-offs' },
  { href: '#outcomes', label: 'Outcomes' },
];

const tools = ['Case database', 'Web search', 'Word documents', 'Notes', 'Email', 'Calendar', 'Matter tracker'];
const TOOL_INDENT_PERCENT = 7;

const hardParts = [
  {
    title: 'Fluency against proof',
    body: 'A model will write a confident paragraph with or without evidence. Holding each claim to a retrieved passage makes answers shorter and sometimes means saying nothing was found. For a lawyer, that is the right failure.',
    missing: '[How you check a citation, and what happens when the check fails.]',
  },
  {
    title: 'Speed against depth',
    body: 'Some questions need a quick pointer, others need a memo. The product exposes the choice as three modes, Basic, Standard and Deep, instead of hiding it behind one compromise.',
    missing: '[What changes between modes: models, passes, passages read.]',
  },
  {
    title: 'Judgments aren’t tidy documents',
    body: 'They run long, quote each other and bury the holding. Splitting them carelessly separates a principle from the facts that limit it, and retrieval can’t repair that later.',
    missing: '[Your chunking and metadata approach.]',
  },
  {
    title: 'Scaling with a small team',
    body: 'Ingestion is bursty, questions are interactive, and model calls are slow. Keeping those three workloads apart lets each scale by its own rules.',
    missing: '[Hosting, queueing and caching choices you’re happy to publish.]',
  },
];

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
            <span className="up">IndyLaw</span>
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
              <dt className="text-slate-lit">Period</dt>
              <dd>
                <Placeholder>[start year]</Placeholder> to present
              </dd>
              <dt className="text-slate-lit">See it</dt>
              <dd className="flex flex-wrap gap-x-[22px] gap-y-1.5">
                <a className="ln" href={indylaw.siteUrl}>
                  indylaw.in
                </a>
                <a className="ln" href={indylaw.demoUrl}>
                  Demo film
                </a>
              </dd>
            </dl>
          </div>
          <Image
            src={indylaw.screen.src}
            alt="IndyLaw research desk: an answer on the left, the judgment it cites on the right"
            width={1306}
            height={724}
            sizes="88vw"
            priority
            className="rounded-screen-large relative z-2 mt-16 -mb-55 ml-auto h-auto w-[88%]"
          />
        </section>

        <section id="problem" className="gutter flex flex-wrap gap-x-24 gap-y-16 pt-78 pb-22">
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

        <section className="gutter flex flex-wrap gap-x-24 gap-y-12 bg-white py-20">
          <h2 className={`${heading} flex-[1_1_420px]`}>My role</h2>
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-[22px] text-[19px]">
            <p>
              I’m the technical co-founder. My co-founder leads the legal side, which means every engineering decision
              gets tested against how advocates actually work.
            </p>
            <p>
              <Placeholder>[What you personally designed and built, in two sentences.]</Placeholder>
            </p>
            <p>
              <Placeholder>[What you delegated, and to a team of what shape.]</Placeholder>
            </p>
          </div>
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
                sizes="(min-width: 901px) 65vw, 100vw"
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
                  sizes="(min-width: 901px) 35vw, 100vw"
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
                sizes="(min-width: 640px) 66vw, 100vw"
                className="rounded-screen h-auto w-full"
              />
              <figcaption className="text-paper-dim mt-4">
                Matters. Case numbers, forums and cause lists stay attached to the work.
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="tradeoffs" className="gutter pt-22 pb-20">
          <h2 className={`${bigHeading} mb-11`}>Hard parts, and what they cost</h2>
          {hardParts.map((part) => (
            <div
              key={part.title}
              className="border-rule-ivory first-of-type:border-graphite flex flex-wrap gap-x-16 gap-y-5 border-t py-[34px] last:border-b"
            >
              <h3 className="flex-[1_1_340px] font-serif text-[40px] leading-[1.08]">{part.title}</h3>
              <div className="min-w-0 flex-[1.4_1_460px] max-tablet:basis-full">
                <p className="mb-3.5">{part.body}</p>
                <p>
                  <Placeholder>{part.missing}</Placeholder>
                </p>
              </div>
            </div>
          ))}
        </section>

        <section id="outcomes" className="gutter flex flex-wrap gap-x-24 gap-y-16 bg-white pt-21 pb-22">
          <div className="min-w-0 flex-[1_1_440px] max-tablet:basis-full">
            <h2 className={`${heading} mb-8`}>Where it stands</h2>
            <p className={outcome}>Live at indylaw.in, with a public product walkthrough.</p>
            <p className={outcome}>Case Explorer covers more than 50,000 precedents, as stated on the product site.</p>
            <p className={outcome}>
              <Placeholder>[Validated outcome: metric, method, date.]</Placeholder>
            </p>
          </div>
          <div className="min-w-0 flex-[1_1_440px] max-tablet:basis-full">
            <h2 className={`${heading} mb-8`}>What I learned</h2>
            {[
              '[A technical belief that changed.]',
              '[Something users did that surprised you.]',
              '[What you’d do differently on day one.]',
            ].map((text) => (
              <p key={text} className={outcome}>
                <Placeholder>{text}</Placeholder>
              </p>
            ))}
          </div>
        </section>
      </main>
      <footer className="dk gutter bg-graphite text-ivory pt-21 pb-10">
        <p className="text-paper-dim mb-[18px]">Next project</p>
        <Link
          href="/#flexiloans"
          className="font-display block text-[clamp(48px,7.4vw,106px)] leading-[0.98] font-medium tracking-[-0.055em]"
        >
          Platform engineering at Flexiloans
        </Link>
        <div className="border-rule-dark mt-16 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t pt-[22px] text-[15px]">
          <Link className="ln" href="/">
            Back to the homepage
          </Link>
          <Placeholder>[your email address]</Placeholder>
        </div>
      </footer>
    </>
  );
}
