import { describe, expect, it } from 'vitest';
import { activeSection, scrollProgress } from '@/lib/state/scroll-spy';
import { splitPlaceholders } from '@/lib/text/placeholders';

describe('scroll progress', () => {
  it.each([
    [0, 3000, 1000, 0],
    [-1000, 3000, 1000, 0.5],
    [-2000, 3000, 1000, 1],
    [-9000, 3000, 1000, 1],
  ])('top %i of %i in a %i viewport is %f', (top, height, viewport, expected) => {
    expect(scrollProgress(top, height, viewport)).toBe(expected);
  });

  it('is zero when the page does not scroll', () => {
    expect(scrollProgress(0, 800, 800)).toBe(0);
  });
});

describe('active section', () => {
  const tops = [
    { id: 'about', top: -500 },
    { id: 'work', top: 300 },
    { id: 'contact', top: 900 },
  ];

  it('is the last section that has passed 42% of the viewport', () => {
    expect(activeSection(tops, 1000, 0.3)).toBe('work');
  });

  it('is none at the top of the page', () => {
    expect(activeSection(tops, 1000, 0)).toBe('');
  });

  it('is the last section at the bottom of the page, even if it never reached the line', () => {
    expect(activeSection(tops, 1000, 0.99)).toBe('contact');
  });
});

describe('placeholders in text', () => {
  it('separates bracketed parts from real text', () => {
    expect(splitPlaceholders('[Your title], Sydney [confirm city]')).toEqual([
      { text: '[Your title]', missing: true },
      { text: ', Sydney ', missing: false },
      { text: '[confirm city]', missing: true },
    ]);
  });

  it('leaves plain text whole', () => {
    expect(splitPlaceholders('Technical Lead')).toEqual([{ text: 'Technical Lead', missing: false }]);
  });
});
