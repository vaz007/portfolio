/** A conceptual left-to-right flow in the case study style. Stacks on narrow screens. */
export function FlowDiagram({ label, stages }: { label: string; stages: string[][] }) {
  return (
    <figure className="dk bg-graphite text-ivory mt-8 p-5">
      <figcaption className="text-paper-dim mb-4 font-mono text-[13px]">{label}</figcaption>
      <ol className="max-desktop:flex-col flex items-stretch gap-2">
        {stages.map((stage, index) => (
          <li key={stage.join()} className="max-desktop:flex-col flex min-w-0 flex-1 items-center gap-2">
            {index > 0 && (
              <span aria-hidden="true" className="text-copper-lit max-desktop:rotate-90">
                →
              </span>
            )}
            <ul className="flex w-full min-w-0 flex-col justify-center gap-2 self-stretch">
              {stage.map((part) => (
                <li
                  key={part}
                  className="bg-card border-card-rule font-display rounded-control flex min-h-14 flex-1 items-center justify-center border px-3 py-2 text-center text-[15px] leading-tight font-medium break-words"
                >
                  {part}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </figure>
  );
}
