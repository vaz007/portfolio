import { otherWork } from '@/content/home';
import Link from 'next/link';
import { flow, tree } from '@/lib/work-art';

/** Abstract on purpose: employer work is confidential, so these drawings carry no employer detail. */
export function OtherWork() {
  const gate = flow();
  const branches = tree();
  const { flexiloans, moneycontrol } = otherWork;

  return (
    <section aria-label="Other work" className="gutter rise flex flex-wrap items-start gap-x-16 gap-y-18 py-20">
      <article id="flexiloans" className="min-w-0 flex-[1.55_1_480px] scroll-mt-14 max-tablet:basis-full">
        <svg role="img" aria-label={flexiloans.drawing} viewBox="0 0 800 440" className="block h-auto w-full bg-white">
          <path d={gate.rest} className="stroke-graphite fill-none" strokeWidth="1.1" />
          <path d={gate.hot} className="stroke-copper fill-none" strokeWidth="3" />
          <path d="M400 36V404" className="stroke-graphite" strokeWidth="5" />
        </svg>
        <h3 className="font-display text-work-title mt-7 mb-2.5 leading-[1.05] font-medium tracking-[-0.035em]">
          {flexiloans.title}
        </h3>
        <p className="mb-2.5 max-w-140">{flexiloans.meta}</p>
        <p className="max-w-140">{flexiloans.summary}</p>
        <p className="mt-4 flex flex-wrap gap-x-7 gap-y-2">
          <Link className="ln font-medium" href={flexiloans.href}>
            Read the FlexiLoans case study
          </Link>
        </p>
      </article>

      <article className="min-w-0 flex-[1_1_340px] pt-[clamp(0px,7vw,100px)] max-tablet:basis-full max-tablet:pt-0">
        <svg
          role="img"
          aria-label={moneycontrol.drawing}
          viewBox="0 30 500 380"
          className="bg-graphite block h-auto w-full"
        >
          <path d={branches.rest} className="stroke-drawing fill-none" strokeWidth="1.1" />
          <path d={branches.hot} className="stroke-copper-line fill-none" strokeWidth="3" />
        </svg>
        <h3 className="font-display text-work-title-small mt-7 mb-2.5 leading-[1.08] font-medium tracking-[-0.03em]">
          {moneycontrol.title}
        </h3>
        <p className="mb-2.5">{moneycontrol.meta}</p>
        <p>{moneycontrol.summary}</p>
        <p className="mt-4 flex flex-wrap gap-x-7 gap-y-2">
          <Link className="ln font-medium" href={moneycontrol.href}>
            Read the Moneycontrol case study
          </Link>
          <Link className="ln" href="/work">
            Selected engineering work
          </Link>
        </p>
      </article>
    </section>
  );
}
