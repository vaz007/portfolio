'use client';
import { useEffect, useRef, useState } from 'react';
import type { HeroRenderer } from '@/lib/hero/renderer';

/** Hero drawing. Loads after first paint, on idle, so it never delays text. Place it after the statement in the DOM. */
export function HeroModel({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<HeroRenderer | null>(null);
  /** Read when the renderer arrives, so a press made while it was loading is not lost. */
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    let live = true;
    const start = async () => {
      try {
        const { HeroRenderer } = await import('@/lib/hero/renderer');
        const el = canvas.current;
        if (!live || !el) return;
        const mono = getComputedStyle(document.documentElement).getPropertyValue('--font-plex-mono').trim();
        const family = `${mono || 'ui-monospace'}, ui-monospace, monospace`;
        const created = new HeroRenderer(el, el.closest('section') ?? el, { font: family });
        renderer.current = created;
        if (pausedRef.current) created.setPaused(true);
        // Canvas text does not repaint by itself when a web font arrives, and a still drawing has no loop.
        // A font that fails to load only affects the labels, never the drawing.
        await document.fonts.load(`13px ${family}`).catch((error) => console.warn('Hero label font not loaded', error));
        if (live) created.draw();
      } catch (error) {
        console.error('Hero drawing could not start', error);
        renderer.current?.destroy();
        renderer.current = null;
        if (live) setFailed(true);
      }
    };
    const idle = window.requestIdleCallback?.(start, { timeout: 250 }) ?? window.setTimeout(start, 30);
    return () => {
      live = false;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      mq.removeEventListener('change', sync);
      renderer.current?.destroy();
      renderer.current = null;
    };
  }, []);

  const toggle = () => {
    const next = !paused;
    pausedRef.current = next;
    setPaused(next);
    renderer.current?.setPaused(next);
  };

  return (
    <div className={`relative ${className ?? ''}`}>
      {/* If the drawing fails the canvas is hidden; the space stays, so nothing shifts. */}
      <canvas
        ref={canvas}
        hidden={failed}
        tabIndex={0}
        role="img"
        aria-label="Interactive model with three layers: infrastructure at the base, connected systems above it, and intelligence at the top. Moving the pointer finds the nearest data and traces it upward. Left and right arrow keys rotate the model."
        className="block size-full cursor-grab touch-pan-y"
      />
      {failed && (
        <p className="sr-only">
          A model with three layers: infrastructure at the base, connected systems above it, and intelligence at the
          top.
        </p>
      )}
      {!reduced && !failed && (
        <button
          type="button"
          className="absolute right-5 bottom-0 flex min-h-11 cursor-pointer items-center px-3 font-mono text-[13px] motion-reduce:hidden"
          onClick={toggle}
        >
          {paused ? 'Resume motion' : 'Pause motion'}
        </button>
      )}
    </div>
  );
}
