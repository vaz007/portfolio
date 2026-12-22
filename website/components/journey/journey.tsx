'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { mapBox, pins, routes, stops, type PinId, type Stop } from '@/content/journey';
import { cameras, pinPosition, routeStroke } from '@/lib/map';

const factLabels = [
  ['problem', 'Problem'],
  ['responsibility', 'My responsibility'],
  ['decisions', 'Architecture decisions'],
  ['outcomes', 'Outcomes'],
] as const;

/** Native disclosure with a shared name: one role open at a time, with or without JavaScript. */
function Role({ stop, open, onOpen }: { stop: Stop; open: boolean; onOpen: (id: string) => void }) {
  return (
    <details
      id={`role-${stop.id}`}
      name="journey"
      open={open}
      onToggle={(event) => event.currentTarget.open && onOpen(stop.id)}
      className="role border-rule-white first:border-graphite group border-t last:border-b"
    >
      <summary className="relative flex cursor-pointer list-none flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-[22px] [&::-webkit-details-marker]:hidden">
        <span className="font-display text-slate-quiet group-open:text-graphite max-tablet:text-[26px] text-[30px] leading-[1.2] font-medium tracking-[-0.02em]">
          {stop.org}
        </span>
        <span className="font-mono text-[14px]">{stop.dates}</span>
      </summary>
      <div className="flex flex-col gap-[18px] pb-[30px]">
        <p className="text-[18px]">
          {stop.title}. {stop.place}.
        </p>
        {stop.facts && (
          <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-8 gap-y-5 text-[16px]">
            {factLabels.map(([key, label]) => (
              <div key={key}>
                <dt className="font-medium">{label}</dt>
                <dd>{stop.facts![key]}</dd>
              </div>
            ))}
          </dl>
        )}
        {stop.note && <p className="text-[16px]">{stop.note}</p>}
        {stop.href && (
          <Link className="ln self-start text-[16px] font-medium" href={stop.href}>
            Read the {stop.org.split(',')[0]} case study
          </Link>
        )}
      </div>
    </details>
  );
}

const CAMERA = 'duration-900 ease-camera motion-reduce:transition-none';

function JourneyMap({ stop, onPick }: { stop: Stop; onPick: (id: string) => void }) {
  const camera = cameras[stop.camera];
  const near = stop.camera === 'near';
  const stroke = routeStroke[stop.camera];

  return (
    <div className="bg-graphite text-ivory max-tablet:order-first max-tablet:p-5 min-w-0 flex-[1_1_400px] p-7">
      <div className="relative aspect-[686/588] w-full overflow-hidden">
        <div
          data-testid="camera"
          data-view={stop.camera}
          className={`absolute inset-0 origin-top-left transition-transform ${CAMERA}`}
          style={{ transform: `translate(${camera.x}%, ${camera.y}%) scale(${camera.scale})` }}
        >
          <Image
            src="/images/map-wide.svg"
            alt="Map of South Asia, South-East Asia and Australia"
            fill
            unoptimized
            className={`transition-opacity ${CAMERA} ${near ? 'opacity-0' : 'opacity-100'}`}
          />
          <Image
            src="/images/map-detail.svg"
            alt=""
            fill
            unoptimized
            className={`transition-opacity ${CAMERA} ${near ? 'opacity-100' : 'opacity-0'}`}
          />
          <svg aria-hidden="true" viewBox={`0 0 ${mapBox.w} ${mapBox.h}`} className="absolute inset-0 size-full">
            <g className="stroke-copper-line fill-none">
              {Object.entries(routes).map(([id, d]) => (
                <path key={id} d={d} strokeOpacity="0.4" strokeWidth={stroke.rest} />
              ))}
              <path key={stop.route} d={routes[stop.route]} strokeWidth={stroke.live} pathLength={1} className="draw" />
            </g>
          </svg>
        </div>
        {(Object.keys(pins) as PinId[]).map((id) => {
          const pin = pins[id];
          const { left, top } = pinPosition(pin.x, pin.y, stop.camera);
          const selected = stop.activePins.includes(id);
          // Canberra sits on top of Sydney in the wide view, too close to be a separate target.
          const Tag = id === 'canberra' && !near ? 'span' : 'button';
          return (
            <Tag
              key={id}
              {...(Tag === 'button' && {
                type: 'button' as const,
                'aria-label': `Show ${pin.label}`,
                'aria-pressed': selected,
                onClick: () => onPick(pin.opens),
              })}
              className={`absolute flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-[left,top] ${Tag === 'button' ? 'cursor-pointer' : 'pointer-events-none'} ${CAMERA}`}
              style={{ left: `${left}%`, top: `${top}%` }}
            >
              <span
                className={`bg-copper-line rounded-full ${selected ? 'ring-copper-line/25 size-[18px] ring-8' : 'size-[7px]'}`}
              />
              {selected && (
                <span className="bg-graphite absolute top-[11px] left-10 px-[5px] font-mono text-[14px] leading-[22px]">
                  {pin.label}
                </span>
              )}
            </Tag>
          );
        })}
      </div>
      <p className="mt-[22px] font-serif text-[28px] leading-[1.2]" aria-live="polite">
        {stop.place}
      </p>
      <p className="text-paper-dim mt-1.5 text-[15px]">Choose a role or a point on the map.</p>
    </div>
  );
}

export function Journey() {
  const [activeId, setActiveId] = useState(stops[0]!.id);
  const active = stops.find((stop) => stop.id === activeId) ?? stops[0]!;

  return (
    <section id="journey" className="gutter rise bg-white pt-21 pb-22">
      <h2 className="font-display text-section mb-11 font-medium">From Canberra to Mumbai</h2>
      <div className="max-tablet:gap-9 flex flex-wrap items-start gap-x-18 gap-y-14">
        <div className="max-tablet:basis-full min-w-0 flex-[1.2_1_460px]">
          {stops.map((stop) => (
            <Role key={stop.id} stop={stop} open={stop.id === activeId} onOpen={setActiveId} />
          ))}
        </div>
        <JourneyMap stop={active} onPick={setActiveId} />
      </div>
    </section>
  );
}
