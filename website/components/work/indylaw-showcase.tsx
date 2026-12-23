'use client';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState, ViewTransition, type KeyboardEvent } from 'react';
import { external } from '@/lib/content/external';
import { indylaw } from '@/content/home';

/** Loaded only when its tab is opened. */
const Pipeline = dynamic(() => import('./pipeline').then((module) => module.Pipeline), { ssr: false });

const screens = [
  { src: indylaw.screen.src, alt: indylaw.screen.alt },
  { src: '/images/indylaw-canvas.png', alt: 'IndyLaw canvas with three linked notes' },
  { src: '/images/indylaw-drafting.png', alt: 'IndyLaw drafting workspace' },
  { src: '/images/indylaw-matters.png', alt: 'IndyLaw projects dashboard' },
];
const HOOD = screens.length;

export function IndyLawShowcase() {
  const [tab, setTab] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (index + step + indylaw.tabs.length) % indylaw.tabs.length;
    setTab(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="work" className="dk gutter rise bg-graphite text-ivory py-21">
      <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
        <ViewTransition name="indylaw">
          <h2 className="font-display text-wordmark max-tablet:text-[23.6vw] -mb-[0.2em] -ml-[0.05em] overflow-hidden pt-[0.06em] pr-[0.06em] pb-[0.2em] font-medium">
            IndyLaw
          </h2>
        </ViewTransition>
        <p className="max-tablet:basis-full flex-[0_1_470px] font-serif text-[32px] leading-[1.18]">
          {indylaw.statement}
        </p>
      </div>

      <div className="max-tablet:mt-10 max-tablet:flex-col max-tablet:gap-6 mt-14 flex flex-wrap items-stretch gap-x-12 gap-y-10">
        <div
          role="tablist"
          aria-label="Product screens"
          aria-orientation="vertical"
          className="max-tablet:flex-none flex flex-[1_1_260px] flex-col"
        >
          {indylaw.tabs.map(([name, description], index) => (
            <button
              key={name}
              ref={(element) => void (tabs.current[index] = element)}
              type="button"
              role="tab"
              id={`screen-tab-${index}`}
              aria-selected={index === tab}
              aria-controls="screen-panel"
              tabIndex={index === tab ? 0 : -1}
              onClick={() => setTab(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={`border-rule-dark relative cursor-pointer border-t py-3.5 text-left transition-colors last:border-b ${
                index === tab
                  ? 'text-ivory before:bg-copper-line max-tablet:before:hidden before:absolute before:inset-x-0 before:-top-px before:h-[3px]'
                  : 'text-slate-dim'
              }`}
            >
              <span className="font-display block text-[26px] leading-[normal] font-medium">{name}</span>
              <span className="mt-1 block text-[15px] leading-normal">{description}</span>
            </button>
          ))}
        </div>
        <div
          role="tabpanel"
          id="screen-panel"
          aria-labelledby={`screen-tab-${tab}`}
          className={`rounded-screen bg-panel max-tablet:order-first max-tablet:aspect-auto max-tablet:flex-none relative min-w-0 flex-[999_1_640px] overflow-hidden ${
            tab === HOOD ? 'max-tablet:h-[620px] min-h-130' : 'max-tablet:h-[298px] aspect-[1306/724]'
          }`}
        >
          {tab === HOOD ? (
            <div className="absolute inset-0">
              <Pipeline />
            </div>
          ) : (
            screens.map((screen, index) => (
              <Image
                key={screen.src}
                src={screen.src}
                alt={screen.alt}
                fill
                sizes="(max-width: 640px) 150vw, 70vw"
                quality={90}
                aria-hidden={index !== tab}
                className={`ease-wipe object-cover object-left-top transition-[clip-path] duration-500 motion-reduce:transition-none ${
                  index <= tab ? '[clip-path:inset(0)]' : '[clip-path:inset(0_0_0_100%)]'
                }`}
              />
            ))
          )}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-x-12 gap-y-7">
        <p className="text-paper-dim max-w-140">{indylaw.role}</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3.5">
          <Link className="btn btn-solid max-tablet:flex-[1_1_100%] max-tablet:justify-center" href="/work/indylaw">
            Read the case study
          </Link>
          <a className="btn gap-3" href={indylaw.demoUrl} {...external(indylaw.demoUrl)}>
            <svg aria-hidden="true" width="12" height="14" viewBox="0 0 12 14">
              <path d="M0 0L12 7L0 14Z" fill="currentColor" />
            </svg>
            Watch the demo
          </a>
          <a className="ln ml-2.5" href={indylaw.siteUrl} {...external(indylaw.siteUrl)}>
            Visit indylaw.in
          </a>
        </div>
      </div>
    </section>
  );
}
