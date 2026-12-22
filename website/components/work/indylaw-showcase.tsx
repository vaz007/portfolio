import Image from 'next/image';
import Link from 'next/link';
import { indylaw } from '@/content/home';

/** Static showcase: the Research screen. Tab switching and the pipeline arrive in Phase 4. */
export function IndyLawShowcase() {
  return (
    <section id="work" className="dk gutter bg-graphite text-ivory py-21">
      <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
        <h2 className="font-display text-wordmark max-tablet:text-[23.6vw] -mb-[0.2em] -ml-[0.05em] overflow-hidden pt-[0.06em] pr-[0.06em] pb-[0.2em] font-medium">
          IndyLaw
        </h2>
        <p className="max-tablet:basis-full flex-[0_1_470px] font-serif text-[32px] leading-[1.18]">
          {indylaw.statement}
        </p>
      </div>

      <div className="mt-14 flex flex-wrap items-stretch gap-x-12 gap-y-10 max-tablet:mt-10 max-tablet:flex-col max-tablet:gap-6">
        <ul aria-label="Product screens" className="flex-[1_1_260px] max-tablet:flex-none">
          {indylaw.tabs.map(([name, description], index) => (
            <li
              key={name}
              className={`border-rule-dark relative border-t py-3.5 last:border-b ${
                index === 0
                  ? 'text-ivory before:bg-copper-line before:absolute before:inset-x-0 before:-top-px before:h-[3px] max-tablet:before:hidden'
                  : 'text-slate-dim'
              }`}
            >
              <span className="font-display block text-[26px] leading-[normal] font-medium">{name}</span>
              <span className="mt-1 block text-[15px] leading-normal">{description}</span>
            </li>
          ))}
        </ul>
        <div className="rounded-screen bg-panel max-tablet:order-first max-tablet:aspect-auto max-tablet:h-[298px] relative aspect-[1306/724] min-w-0 flex-[999_1_640px] max-tablet:flex-none overflow-hidden">
          <Image
            src={indylaw.screen.src}
            alt={indylaw.screen.alt}
            fill
            sizes="(min-width: 1200px) 75vw, 100vw"
            className="object-cover object-left-top"
          />
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-x-12 gap-y-7">
        <p className="text-paper-dim max-w-140">{indylaw.role}</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3.5">
          <Link className="btn btn-solid max-tablet:flex-[1_1_100%] max-tablet:justify-center" href="/work/indylaw">
            Read the case study
          </Link>
          <a className="btn gap-3" href={indylaw.demoUrl}>
            <svg aria-hidden="true" width="12" height="14" viewBox="0 0 12 14">
              <path d="M0 0L12 7L0 14Z" fill="currentColor" />
            </svg>
            Watch the demo
          </a>
          <a className="ln ml-2.5" href={indylaw.siteUrl}>
            Visit indylaw.in
          </a>
        </div>
      </div>
    </section>
  );
}
