import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FlowDiagram } from '@/components/case-study/flow-diagram';
import { PageBar } from '@/components/shell/page-bar';
import { cases } from '@/content/cases';
import { profile } from '@/content/profile';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => cases.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = cases.find((c) => c.slug === slug);
  if (!study) return {};
  const title = `${study.title} · ${profile.name}`;
  return {
    title,
    description: study.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { title, description: study.summary, url: `/work/${slug}` },
  };
}

const links = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/notes', label: 'Notes' },
];

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const index = cases.findIndex((c) => c.slug === slug);
  const study = cases[index];
  if (!study) notFound();
  const next = cases[(index + 1) % cases.length]!;

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <PageBar label="Main" links={links} dark />
      <main id="content" tabIndex={-1}>
        <section className="dk gutter bg-graphite text-ivory pt-16 pb-20">
          <p className="text-copper-lit font-mono text-[14px]">{study.org}</p>
          <h1 className="font-display text-section mt-4 max-w-250 font-medium">{study.title}</h1>
          <div className="mt-9 flex flex-wrap justify-between gap-x-20 gap-y-8">
            <p className="max-tablet:basis-full max-w-190 flex-[1_1_480px] font-serif text-[clamp(26px,2.8vw,40px)] leading-[1.15]">
              {study.summary}
            </p>
            <dl className="grid flex-[0_1_380px] grid-cols-[90px_1fr] content-start gap-x-5 gap-y-2.5 text-[16px]">
              <dt className="text-slate-lit">Role</dt>
              <dd>{study.role}</dd>
              <dt className="text-slate-lit">Period</dt>
              <dd>{study.period}</dd>
              <dt className="text-slate-lit">Where</dt>
              <dd>{study.place}</dd>
            </dl>
          </div>
          {study.metrics && (
            <ul className="border-rule-dark mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-8 border-t pt-8">
              {study.metrics.map((metric) => (
                <li key={metric.label}>
                  <b className="font-display text-copper-lit block text-[34px] font-medium">{metric.value}</b>
                  <span className="text-paper-dim text-[15px]">{metric.label}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {study.sections.map((section, i) => (
          <section
            key={section.id}
            id={section.id}
            className={`gutter rise flex flex-wrap gap-x-24 gap-y-8 py-20 ${i % 2 ? 'bg-white' : ''}`}
          >
            <h2 className="font-display text-subsection max-tablet:basis-full min-w-0 flex-[1_1_340px] font-medium">
              {section.title}
            </h2>
            <div className="max-tablet:basis-full min-w-0 flex-[1.6_1_480px] text-[19px]">
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mb-5">
                  {paragraph}
                </p>
              ))}
              {section.points && (
                <ul>
                  {section.points.map((point) => (
                    <li key={point} className="border-rule-ivory border-t py-3 text-[17px]">
                      {point}
                    </li>
                  ))}
                </ul>
              )}
              {section.diagram && <FlowDiagram {...section.diagram} />}
            </div>
          </section>
        ))}
      </main>
      <footer className="dk gutter bg-graphite text-ivory pt-21 pb-10">
        {study.footnote && <p className="text-paper-dim mb-10 text-[15px]">{study.footnote}</p>}
        <p className="text-paper-dim mb-[18px]">Next project</p>
        <Link
          href={`/work/${next.slug}`}
          className="font-display block text-[clamp(36px,6vw,86px)] leading-[0.98] font-medium tracking-[-0.05em]"
        >
          {next.title}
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
