import { defaultNode, host, labels, nodes, segments, type ArchNode } from '@/content/architecture';
import { Placeholder } from '@/components/ui/placeholder';

const card =
  'font-display flex items-center justify-center rounded-control border px-3 py-2 text-center font-medium leading-[1.2]';
const tone = (node: ArchNode) =>
  node.id === defaultNode ? 'bg-copper border-copper text-on-copper' : 'bg-card border-card-rule text-ivory';

/** Static diagram with the default component explained. Selection and "Follow a question" arrive in Phase 4. */
export function ArchitectureDiagram() {
  const selected = nodes.find((node) => node.id === defaultNode)!;

  const connections = [...new Set(segments.map((segment) => segment.label))];

  return (
    <>
      <ul aria-label="Connections" className="sr-only">
        {connections.map((connection) => (
          <li key={connection}>{connection}</li>
        ))}
      </ul>

      <div className="max-desktop:hidden overflow-x-auto pt-1 pb-3" tabIndex={0} role="group" aria-label="Architecture">
        <div className="relative" style={{ width: host.w, height: host.h }}>
          <div
            className="border-card-rule absolute border border-dashed"
            style={{
              left: host.hybridBand.x,
              top: host.hybridBand.y,
              width: host.hybridBand.w,
              height: host.hybridBand.h,
            }}
          />
          <svg aria-hidden="true" viewBox={`0 0 ${host.w} ${host.h}`} className="absolute inset-0 size-full">
            <defs>
              <marker id="arrow" orient="auto" markerWidth="5" markerHeight="5" refX="2" refY="2" overflow="visible">
                <path d="M0 0L4 2L0 4Z" className="fill-copper-line" />
              </marker>
            </defs>
            {segments.map((segment) => (
              <line
                key={segment.id}
                x1={segment.from[0]}
                y1={segment.from[1]}
                x2={segment.to[0]}
                y2={segment.to[1]}
                className="stroke-copper-line"
                strokeWidth="2"
                strokeLinecap="round"
                markerEnd={segment.head ? 'url(#arrow)' : undefined}
              />
            ))}
          </svg>
          {labels.map((label) => (
            <div
              key={label.text}
              className="text-paper-dim absolute text-[14px] leading-5"
              style={{ left: label.x, top: label.y }}
            >
              {label.text}
            </div>
          ))}
          {nodes.map((node) => (
            <div
              key={node.id}
              className={`${card} ${tone(node)} absolute text-[17px]`}
              style={{ left: node.x, top: node.y, width: node.w, height: host.cardH }}
            >
              {node.cardLabel}
            </div>
          ))}
        </div>
      </div>

      <ol
        aria-label="Components, in order"
        className="desktop:hidden grid grid-cols-[repeat(auto-fit,minmax(min(150px,100%),1fr))] gap-2.5"
      >
        {nodes.map((node) => (
          <li key={node.id} className={`${card} ${tone(node)} min-h-14 text-[16px]`}>
            {node.cardLabel}
          </li>
        ))}
      </ol>

      <div className="border-ivory mt-11 flex flex-wrap gap-x-16 gap-y-8 border-t pt-8">
        <h3 className="font-display flex-[1_1_300px] text-[44px] leading-[1.04] font-medium tracking-[-0.035em]">
          {selected.name}
        </h3>
        <div className="grid min-h-45 min-w-0 flex-[999_1_640px] grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] content-start gap-x-10 gap-y-7">
          {(
            [
              ['What it does', selected.does],
              ['Why it’s there', selected.why],
              ['The trade-off', selected.tradeOff],
            ] as const
          ).map(([title, body]) => (
            <div key={title}>
              <b className="text-copper-lit font-medium">{title}</b>
              <p className="mt-2">{body}</p>
              {title === 'The trade-off' && (
                <p className="mt-3">
                  <Placeholder>{selected.confirm}</Placeholder>
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
