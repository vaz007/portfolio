import { defaultSkill, domains, skills, type SkillId } from '@/content/skills';

const listOf = (items: readonly string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items.at(-1)}` : (items[0] ?? '');

/** Static view of the default term. Selection and connectors arrive in Phase 4. */
export function Expertise() {
  const { leansOn, why } = skills[defaultSkill];
  const tone = (term: SkillId) =>
    term === defaultSkill ? 'text-copper-lit' : leansOn.includes(term) ? 'text-ivory' : 'text-term-dim';

  return (
    <section id="expertise" className="dk gutter bg-graphite text-ivory pt-21 pb-22">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
        <h2 className="font-display text-section font-medium">How it connects</h2>
        <p className="text-paper-dim flex-[0_1_430px] max-tablet:basis-full">
          No skill here stands alone. Choose any term to trace what it depends on.
          <span className="max-tablet:hidden"> Arrow keys work too.</span>
        </p>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(210px,100%),1fr))] gap-x-10 gap-y-12 max-tablet:gap-[26px]">
        {domains.map((domain) => (
          <div
            key={domain.label}
            className="tablet:pt-(--drop) max-tablet:border-rule-dark max-tablet:border-t max-tablet:pt-3.5"
            style={{ '--drop': `${domain.drop}px` } as React.CSSProperties}
          >
            <h3 className="text-slate-lit mb-[18px] font-mono text-[14px] leading-[normal] max-tablet:mb-1">
              {domain.label}
            </h3>
            <ul className="tablet:flex-col tablet:flex-nowrap flex flex-wrap items-start gap-x-[18px]">
              {domain.terms.map((term) => (
                <li
                  key={term}
                  className={`font-display my-[5px] -ml-2 min-h-9 px-2 py-[3px] max-tablet:ml-0 max-tablet:px-0 max-tablet:my-0 max-tablet:flex max-tablet:min-h-11 max-tablet:items-center text-[23px] leading-[1.25] font-medium tracking-[-0.015em] ${tone(term)}`}
                >
                  {term}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-rule-dark max-tablet:bg-graphite max-tablet:sticky max-tablet:bottom-0 max-tablet:pb-3.5 mt-10 flex min-h-23 flex-wrap items-baseline gap-x-16 gap-y-3.5 border-t pt-[22px]">
        <p className="max-w-190 flex-[1_1_520px] font-serif text-[32px] leading-[1.2] max-tablet:basis-full max-tablet:text-[25px]">
          {why}
        </p>
        <p className="text-paper-dim max-w-107.5 flex-[1_1_300px] text-[16px]">
          <span className="text-copper-lit">{defaultSkill}</span> leans on {listOf(leansOn)}.
        </p>
      </div>
    </section>
  );
}
