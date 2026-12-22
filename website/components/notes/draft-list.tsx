'use client';
import { useState } from 'react';
import { drafts, topics, type Topic } from '@/content/notes';

/** Unwritten pieces, listed honestly: a title and subject each, nothing that reads as published. */
export function DraftList() {
  const [topic, setTopic] = useState<Topic>('Everything');
  const shown = drafts.filter((draft) => topic === 'Everything' || draft.topic === topic);

  return (
    <>
      <div role="group" aria-label="Filter by subject" className="mb-7 flex flex-wrap gap-x-8 gap-y-1">
        {topics.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === topic}
            onClick={() => setTopic(name)}
            className={`min-h-11 cursor-pointer ${name === topic ? 'underline underline-offset-8' : 'text-slate-ink'}`}
          >
            {name}
          </button>
        ))}
      </div>
      {shown.map((draft) => (
        <article
          key={draft.title}
          className="border-rule-ivory first-of-type:border-graphite flex flex-wrap items-baseline gap-x-16 gap-y-3 border-t pt-8 pb-9 last:border-b"
        >
          <h2 className="max-tablet:basis-full min-w-0 flex-[2_1_520px] font-serif text-[clamp(30px,3.2vw,46px)] leading-[1.08] tracking-[-0.01em]">
            {draft.title}
          </h2>
          <p className="text-slate-ink flex-[1_1_200px] font-mono text-[14px]">{draft.topic} · Coming soon</p>
        </article>
      ))}
    </>
  );
}
