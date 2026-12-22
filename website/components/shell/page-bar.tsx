'use client';
import Link from 'next/link';
import { useMemo } from 'react';
import { useScrollSpy } from '@/lib/hooks/use-scroll-spy';

export type BarLink = { href: string; label: string; current?: boolean };

/** The bar on inner pages: name home, then links that scroll sideways when they do not fit. */
export function PageBar({ label, links, dark }: { label: string; links: readonly BarLink[]; dark?: boolean }) {
  const ids = useMemo(() => links.filter((l) => l.href.startsWith('#')).map((l) => l.href.slice(1)), [links]);
  const { progress, active } = useScrollSpy(ids);

  return (
    <header
      className={`sticky top-0 z-20 ${
        dark
          ? 'dk bg-graphite text-ivory shadow-[0_1px_0_var(--color-rule-dark)]'
          : 'bg-ivory shadow-[0_1px_0_var(--color-rule-ivory)]'
      }`}
    >
      <div className="gutter flex min-h-14 items-center justify-between gap-x-8 text-[15px]">
        <Link href="/" className="nv flex-none">
          Ankur Vazirani
        </Link>
        <nav aria-label={label} className="flex gap-x-7 overflow-x-auto [scrollbar-width:none]">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nv"
              aria-current={link.current ? 'page' : link.href === `#${active}` ? 'location' : undefined}
            >
              {link.label}
            </Link>
          ))}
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
