'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { stageStepMs, walkthrough } from '@/content/pipeline';
import { arrange, buildModel } from '@/lib/retrieval';

const move = 'transition-all duration-500 ease-settle motion-reduce:transition-none';

/** How one question becomes a cited answer. Positions and scores are illustrative. */
export function Pipeline() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const [compact, setCompact] = useState(false);
  const model = useMemo(() => buildModel(compact), [compact]);
  const view = arrange(model, walkthrough[step]!.stage, compact);

  useEffect(() => {
    if (!root.current) return;
    const observer = new ResizeObserver(([entry]) => setCompact(entry!.contentRect.width < 560));
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  const atEnd = step === walkthrough.length - 1;
  // Derived, so the timer is cleared at the last step and starts afresh on replay.
  const running = playing && !atEnd;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      // Waits, rather than advances, while the tab is in the background.
      if (document.hidden) return;
      setStep((current) => Math.min(current + 1, walkthrough.length - 1));
    }, stageStepMs);
    return () => clearInterval(timer);
  }, [running]);

  const toggle = () => {
    if (atEnd) setStep(0);
    setPlaying(!running);
  };

  return (
    <div ref={root} className="flex size-full flex-col gap-3 overflow-y-auto p-4" data-testid="pipeline">
      <ol className="flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
        {walkthrough.map((item, index) => (
          <li key={item.name}>
            <button
              type="button"
              aria-current={index === step ? 'step' : undefined}
              onClick={() => {
                setStep(index);
                setPlaying(false);
              }}
              className={`min-h-9 cursor-pointer ${index === step ? 'text-copper-lit underline underline-offset-4' : 'text-paper-dim'}`}
            >
              {index + 1}. {item.name}
            </button>
          </li>
        ))}
      </ol>
      <svg aria-hidden="true" viewBox={`0 0 ${model.W} ${model.H}`} className="min-h-40 w-full flex-1">
        <circle
          cx={view.question.x}
          cy={view.question.y}
          r={view.question.radius}
          className={`stroke-copper-line fill-none ${move}`}
          strokeDasharray="4 5"
          opacity={view.question.ring ? 1 : 0}
        />
        {view.links.map((link, index) => (
          <path
            key={index}
            d={link.d}
            pathLength={1}
            className={`stroke-copper-line fill-none ${move}`}
            strokeDasharray="1"
            strokeDashoffset={link.drawn ? 0 : 1}
            opacity={link.drawn ? 1 : 0}
          />
        ))}
        {view.dots.map((dot, index) => (
          <g
            key={index}
            className={move}
            style={{ transform: `translate(${dot.x}px, ${dot.y}px)` }}
            opacity={dot.opacity}
          >
            <circle r={dot.r} className={dot.tone === 'copper' ? 'fill-copper-line' : 'fill-slate-dim'} />
            {dot.ringed && <circle r={dot.r + 4} className="stroke-ivory fill-none" />}
          </g>
        ))}
        {view.bars.map((bar, index) => (
          <rect
            key={index}
            x={bar.x}
            y={bar.y}
            width={bar.w}
            height="6"
            className={`${bar.hot ? 'fill-copper-line' : 'fill-slate-dim'} ${move}`}
            opacity={bar.visible ? 1 : 0}
          />
        ))}
        {view.lines.map((line, index) => (
          <rect
            key={index}
            x={line.x}
            y={line.y}
            width={line.w}
            height="5"
            className={`fill-ivory ${move}`}
            style={{ transitionDelay: `${line.delayMs}ms` }}
            opacity={line.visible ? 0.85 : 0}
          />
        ))}
        <circle
          cx={view.question.x}
          cy={view.question.y}
          r="10"
          className="fill-ivory"
          opacity={view.question.opacity}
        />
      </svg>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="min-w-0 flex-[1_1_260px] text-[15px]" aria-live="polite">
          {walkthrough[step]!.text}
        </p>
        <button type="button" className="btn" onClick={toggle}>
          {running ? 'Pause' : atEnd ? 'Replay' : 'Follow a question'}
        </button>
      </div>
      <p className="text-paper-dim text-[13px]">Illustrative: these positions are not evaluation measurements.</p>
    </div>
  );
}
