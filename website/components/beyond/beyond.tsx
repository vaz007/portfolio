import { beyond } from '@/content/home';
import { ChessBoard } from './chess-board';
import { GoalDrawing } from './goal-drawing';
import { RaceDrawing } from './race-drawing';

const caption = 'mt-4 flex flex-wrap justify-between gap-x-6 gap-y-1';
const captionTitle = 'font-display text-[24px] font-medium';
import { isRelease } from '@/lib/content/release';

export function Beyond() {
  return (
    <section id="beyond" className="gutter rise bg-white pt-21 pb-22">
      <h2 className="font-display text-section mb-6 font-medium">Beyond engineering</h2>
      <p className="mb-11 max-w-200 font-serif text-[clamp(24px,2.4vw,34px)] leading-[1.2]">{beyond.intro}</p>
      <div className="flex flex-wrap items-start gap-x-10 gap-y-12">
        <figure className="min-w-0 flex-[1.5_1_500px] max-tablet:basis-full">
          <GoalDrawing />
          <figcaption className={caption}>
            <b className={captionTitle}>Manchester United</b>
            <span>{beyond.united}</span>
          </figcaption>
        </figure>
        <div className="min-w-0 flex-[1_1_340px] max-tablet:basis-full">
          <h3 className="sr-only">Chess</h3>
          <ChessBoard />
        </div>
      </div>
      <div className="mt-11 flex flex-wrap items-end gap-x-10 gap-y-12">
        {!isRelease(process.env) && (
          <figure className="min-w-0 flex-[1_1_320px] max-tablet:basis-full">
            <div className="bg-slot-white text-slate-deep flex aspect-6/5 w-full items-end p-5 text-[14px]">
              {beyond.travel}
            </div>
            <figcaption className="mt-4">
              <b className={captionTitle}>Travel</b>
            </figcaption>
          </figure>
        )}
        <figure className="min-w-0 flex-[1.9_1_520px] max-tablet:basis-full">
          <RaceDrawing />
          <figcaption className={caption}>
            <b className={captionTitle}>Formula 1</b>
            <span>{beyond.formula}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
