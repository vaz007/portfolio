import { useEffect, useRef, useState } from 'react';
import { activeSection, scrollProgress } from '@/lib/state/scroll-spy';

/** Past this scroll distance the homepage tagline gives way to the name. */
const PAST_TOP_AT = 180;

/**
 * Tracks the current section and fills a progress element while scrolling.
 * `ids` must be a stable array, or the listeners are re-attached on every render.
 */
export function useScrollSpy(ids: readonly string[]) {
  const progress = useRef<HTMLDivElement>(null);
  const [past, setPast] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    let frame = 0;
    // Progress is written straight to the element so scrolling does not re-render.
    const update = () => {
      frame = 0;
      const top = -window.scrollY;
      const done = scrollProgress(top, document.documentElement.scrollHeight, window.innerHeight);
      if (progress.current) progress.current.style.transform = `scaleX(${done})`;
      const tops = ids.flatMap((id) => {
        const section = document.getElementById(id);
        return section ? [{ id, top: section.getBoundingClientRect().top }] : [];
      });
      setActive(activeSection(tops, window.innerHeight, done));
      setPast(-top > PAST_TOP_AT);
    };
    const queue = () => {
      frame ||= requestAnimationFrame(update);
    };
    queue();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [ids]);

  return { progress, active, past };
}
