import Image from 'next/image';
import { WithPlaceholders } from '@/components/ui/placeholder';
import { mapBox, pins, routes, stops, type Stop } from '@/content/journey';
import { pinPosition, routeStroke } from '@/lib/map';

const factLabels = [
  ['problem', 'Problem'],
  ['responsibility', 'Responsibility'],
  ['leadership', 'Leadership'],
  ['impact', 'Technical impact'],
] as const;

/** Native disclosure with a shared name: one role open at a time, with or without JavaScript. */
function Role({ stop, open }: { stop: Stop; open: boolean }) {
  return (
    <details
      name="journey"
      open={open}
      className="role border-rule-white first:border-graphite group border-t last:border-b"
    >
      <summary className="relative flex cursor-pointer list-none flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-[22px] [&::-webkit-details-marker]:hidden">
        <span className="font-display text-slate-quiet group-open:text-graphite max-tablet:text-[26px] text-[30px] leading-[1.2] font-medium tracking-[-0.02em]">
          {stop.org}
        </span>
        <span className="font-mono text-[14px]">
          <WithPlaceholders text={stop.dates} />
        </span>
      </summary>
      <div className="flex flex-col gap-[18px] pb-[30px]">
        <p className="text-[18px]">
          <WithPlaceholders text={stop.title} />
        </p>
        {stop.facts && (
          <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-8 gap-y-5 text-[16px]">
            {factLabels.map(([key, label]) => (
              <div key={key}>
                <dt className="font-medium">{label}</dt>
                <dd>
                  <WithPlaceholders text={stop.facts![key]} />
                </dd>
              </div>
            ))}
          </dl>
        )}
        {stop.note && (
          <p className="text-[16px]">
            <WithPlaceholders text={stop.note} />
          </p>
        )}
      </div>
    </details>
  );
}

/** Wide camera, Mumbai selected. Camera movement and pin selection arrive in Phase 4. */
function JourneyMap() {
  return (
    <div className="bg-graphite text-ivory max-tablet:order-first max-tablet:p-5 min-w-0 flex-[1_1_400px] p-7">
      <div className="relative aspect-[686/588] w-full overflow-hidden">
        <Image src="/images/map-wide.svg" alt="Map of South Asia, South-East Asia and Australia" fill unoptimized />
        <svg aria-hidden="true" viewBox={`0 0 ${mapBox.w} ${mapBox.h}`} className="absolute inset-0 size-full">
          <g className="stroke-copper-line fill-none">
            {Object.entries(routes).map(([id, d]) => (
              <path key={id} d={d} strokeOpacity="0.4" strokeWidth={routeStroke.wide.rest} />
            ))}
            <path d={routes.sydneyMumbai} strokeWidth={routeStroke.wide.live} />
          </g>
        </svg>
        {Object.entries(pins).map(([id, pin]) => {
          const { left, top } = pinPosition(pin.x, pin.y, 'wide');
          const selected = id === 'mumbai';
          return (
            <span
              key={id}
              className="absolute flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
              style={{ left: `${left}%`, top: `${top}%` }}
            >
              <span
                className={`bg-copper-line rounded-full ${selected ? 'size-[18px] ring-8 ring-copper-line/25' : 'size-[7px]'}`}
              />
              {selected && (
                <span className="bg-graphite absolute top-[11px] left-10 px-[5px] font-mono text-[14px] leading-[22px]">
                  {pin.label}
                </span>
              )}
            </span>
          );
        })}
      </div>
      <p className="mt-[22px] font-serif text-[28px] leading-[1.2]">Mumbai, India</p>
      <p className="text-paper-dim mt-1.5 text-[15px]">Choose a role or a point on the map.</p>
    </div>
  );
}

export function Journey() {
  return (
    <section id="journey" className="gutter bg-white pt-21 pb-22">
      <h2 className="font-display text-section mb-11 font-medium">From Canberra to Mumbai</h2>
      <div className="flex flex-wrap items-start gap-x-18 gap-y-14 max-tablet:gap-9">
        <div className="min-w-0 flex-[1.2_1_460px] max-tablet:basis-full">
          {stops.map((stop, index) => (
            <Role key={stop.id} stop={stop} open={index === 0} />
          ))}
        </div>
        <JourneyMap />
      </div>
    </section>
  );
}
