import Link from 'next/link';
import { Placeholder } from '@/components/ui/placeholder';
import { notesPreview } from '@/content/home';

export function NotesPreview() {
  return (
    <section id="notes" className="gutter flex flex-wrap gap-x-20 gap-y-12 pt-21 pb-22">
      <div className="flex flex-[1_1_340px] flex-col items-start gap-[22px]">
        <h2 className="font-display text-subsection font-medium">Engineering notes</h2>
        <p className="max-w-90">{notesPreview.lead}</p>
        <Link className="ln font-medium" href="/notes">
          See the drafts
        </Link>
      </div>
      <ul className="min-w-0 flex-[1.7_1_520px] font-serif text-[clamp(30px,2.8vw,40px)] leading-[1.12] max-tablet:basis-full">
        {notesPreview.titles.map((title) => (
          <li
            key={title}
            className="border-rule-ivory first:border-graphite flex items-baseline justify-between gap-6 border-t py-[13px] last:border-b"
          >
            <span>{title}</span>
            <Placeholder className="text-[14px]">Draft</Placeholder>
          </li>
        ))}
      </ul>
    </section>
  );
}
