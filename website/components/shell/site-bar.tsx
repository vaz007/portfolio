'use client';
import { useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { useScrollSpy } from '@/lib/hooks/use-scroll-spy';

export type SectionLink = { id: string; label: string };

const subscribeToNothing = () => () => {};

export function SiteBar({ links }: { links: readonly SectionLink[] }) {
  const menu = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  // Without JavaScript nothing keeps aria-expanded true, so leave the state to the native popover until hydration.
  const hydrated = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );
  const ids = useMemo(() => links.map((link) => link.id), [links]);
  const { progress, active, past } = useScrollSpy(ids);

  const current = links.find((link) => link.id === active)?.label;

  return (
    <header className="bg-ivory shadow-[0_1px_0_var(--color-rule-ivory)] sticky top-0 z-20">
      <div className="gutter flex min-h-14 items-center justify-between gap-x-8 text-[15px]">
        <a
          href="#top"
          className="tablet:max-desktop:hidden grid h-6 flex-none overflow-hidden *:col-start-1 *:row-start-1 *:transition-transform *:duration-500 *:ease-settle"
        >
          <span aria-hidden={past} className={past ? '-translate-y-[110%]' : ''}>
            AI engineering leader, Mumbai
          </span>
          <span aria-hidden={!past} className={`font-medium ${past ? '' : 'translate-y-[110%]'}`}>
            Ankur Vazirani
          </span>
          <span className="sr-only">, back to top</span>
        </a>

        <nav aria-label="Main" className="max-tablet:hidden flex gap-x-7 overflow-x-auto [scrollbar-width:none]">
          {links.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className="nv" aria-current={active === id ? 'location' : undefined}>
              {label}
            </a>
          ))}
        </nav>

        {/* A native popover: it opens without JavaScript, and handles Escape and focus return itself. */}
        <button
          type="button"
          popoverTarget="site-menu"
          aria-expanded={hydrated ? open : undefined}
          className="tablet:hidden flex min-h-11 min-w-11 cursor-pointer items-center justify-end gap-2.5 font-medium"
        >
          {current && !open && <span className="text-copper-ink font-normal">{current}</span>}
          {open ? 'Close' : 'Menu'}
        </button>
        <nav
          ref={menu}
          id="site-menu"
          popover="auto"
          aria-label="Main"
          onToggle={(event) => setOpen(event.newState === 'open')}
          className="menu dk bg-graphite text-ivory font-display tablet:hidden text-[34px] leading-none font-medium tracking-[-0.035em]"
        >
          <div className="flex flex-col px-5 pt-5 pb-7">
            {links.map(({ id, label }) => (
              <a key={id} href={`#${id}`} onClick={() => menu.current?.hidePopover()} className="py-[11px]">
                {label}
              </a>
            ))}
          </div>
        </nav>
      </div>
      <div
        ref={progress}
        data-testid="progress"
        aria-hidden="true"
        className="bg-copper absolute inset-x-0 -bottom-px h-0.5 origin-left [transform:scaleX(0)]"
      />
    </header>
  );
}
