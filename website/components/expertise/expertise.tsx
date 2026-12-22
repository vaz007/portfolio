'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { evidence, toolkit } from '@/content/evidence';
import { defaultSkill, domains, skills, type SkillId } from '@/content/skills';
import { connector, measure } from '@/lib/skill-links';

const listOf = (items: readonly string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items.at(-1)}` : (items[0] ?? '');

/** Where each arrow key goes: within a column, or to the same row of the next one. */
function neighbour(term: SkillId, key: string): SkillId | undefined {
  const column = domains.findIndex((d) => d.terms.includes(term));
  const row = domains[column]!.terms.indexOf(term);
  if (key === 'ArrowUp' || key === 'ArrowDown') return domains[column]!.terms[row + (key === 'ArrowUp' ? -1 : 1)];
  if (key === 'ArrowLeft' || key === 'ArrowRight') {
    const next = domains[column + (key === 'ArrowLeft' ? -1 : 1)];
    return next?.terms[Math.min(row, next.terms.length - 1)];
  }
  return undefined;
}

export function Expertise() {
  const [selected, setSelected] = useState<SkillId>(defaultSkill);
  const [paths, setPaths] = useState<{ to: SkillId; d: string }[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const buttons = useRef(new Map<SkillId, HTMLButtonElement>());
  const { leansOn, why } = skills[selected];
  const example = evidence[selected];

  const draw = useCallback(() => {
    const container = root.current;
    const from = buttons.current.get(selected);
    if (!container || !from) return;
    const start = measure(from, container);
    setPaths(
      skills[selected].leansOn.flatMap((to) => {
        const target = buttons.current.get(to);
        return target ? [{ to, d: connector(start, measure(target, container)) }] : [];
      }),
    );
  }, [selected]);

  useEffect(() => {
    if (!root.current) return;
    // Fires once on observe, then whenever the columns reflow.
    const observer = new ResizeObserver(draw);
    observer.observe(root.current);
    return () => observer.disconnect();
  }, [draw]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, term: SkillId) => {
    const next = neighbour(term, event.key);
    if (!next) return;
    event.preventDefault();
    buttons.current.get(next)?.focus();
  };

  const tone = (term: SkillId) =>
    term === selected ? 'text-copper-lit' : leansOn.includes(term) ? 'text-ivory' : 'text-term-dim';

  return (
    <section id="expertise" className="dk gutter rise bg-graphite text-ivory pt-21 pb-22">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
        <h2 className="font-display text-section font-medium">How it connects</h2>
        <p className="text-paper-dim max-tablet:basis-full flex-[0_1_430px]">
          No skill here stands alone. Choose any term to trace what it depends on.
          <span className="max-tablet:hidden"> Arrow keys work too.</span>
        </p>
      </div>
      <div ref={root} className="relative">
        <svg aria-hidden="true" className="max-tablet:hidden pointer-events-none absolute inset-0 size-full">
          {paths.map((path) => (
            <path
              key={`${selected}-${path.to}`}
              data-testid="connector"
              d={path.d}
              pathLength={1}
              className="draw stroke-copper-line fill-none"
              strokeWidth="1.5"
            />
          ))}
        </svg>
        <div className="max-tablet:gap-[26px] grid grid-cols-[repeat(auto-fit,minmax(min(210px,100%),1fr))] gap-x-10 gap-y-12">
          {domains.map((domain) => (
            <div
              key={domain.label}
              className="tablet:pt-(--drop) max-tablet:border-rule-dark max-tablet:border-t max-tablet:pt-3.5"
              style={{ '--drop': `${domain.drop}px` } as React.CSSProperties}
            >
              <h3 className="text-slate-lit max-tablet:mb-1 mb-[18px] font-mono text-[14px] leading-[normal]">
                {domain.label}
              </h3>
              <ul className="tablet:flex-col tablet:flex-nowrap flex flex-wrap items-start gap-x-[18px]">
                {domain.terms.map((term) => (
                  <li key={term}>
                    <button
                      type="button"
                      ref={(element) => {
                        if (element) buttons.current.set(term, element);
                        return () => void buttons.current.delete(term);
                      }}
                      aria-pressed={term === selected}
                      onClick={() => setSelected(term)}
                      onMouseEnter={() => setSelected(term)}
                      onFocus={() => setSelected(term)}
                      onKeyDown={(event) => onKeyDown(event, term)}
                      className={`bg-graphite font-display max-tablet:my-0 max-tablet:ml-0 max-tablet:min-h-11 max-tablet:px-0 relative my-[5px] -ml-2 min-h-9 cursor-pointer px-2 py-[3px] text-left text-[23px] leading-[1.25] font-medium tracking-[-0.015em] transition-colors ${tone(term)}`}
                    >
                      {term}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div
        aria-live="polite"
        className="border-rule-dark max-tablet:bg-graphite max-tablet:sticky max-tablet:bottom-0 max-tablet:pb-3.5 mt-10 flex min-h-23 flex-wrap items-baseline gap-x-16 gap-y-3.5 border-t pt-[22px]"
      >
        <p className="max-tablet:basis-full max-tablet:text-[25px] max-w-190 flex-[1_1_520px] font-serif text-[32px] leading-[1.2]">
          {why}
        </p>
        <p className="text-paper-dim max-w-107.5 flex-[1_1_300px] text-[16px]">
          <span className="text-copper-lit">{selected}</span> leans on {listOf(leansOn)}.{' '}
          {example && (
            <Link className="ln" href={example.href}>
              In practice: {example.text}
            </Link>
          )}
        </p>
      </div>
      <details className="mt-10">
        <summary className="ln inline-block cursor-pointer text-[16px]">The full toolkit</summary>
        <dl className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-x-10 gap-y-6 text-[15px]">
          {toolkit.map((group) => (
            <div key={group.domain}>
              <dt className="text-copper-lit font-medium">{group.domain}</dt>
              <dd className="text-paper-dim mt-1">{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </details>
    </section>
  );
}
