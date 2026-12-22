import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const css = readFileSync(resolve(process.cwd(), 'app/globals.css'), 'utf8');
const token = (name: string): string | undefined => css.match(new RegExp(`--${name}:\\s*([^;]+);`))?.[1]?.trim();

const luminance = (hex: string): number => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string): number => {
  const [lo, hi] = [luminance(token(a)!), luminance(token(b)!)].sort((x, y) => x - y) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
};

describe('design tokens', () => {
  it.each([
    ['color-on-copper', 'color-copper'],
    ['color-copper-ink', 'color-ivory'],
    ['color-copper-ink', 'color-white'],
    ['color-slate-ink', 'color-ivory'],
    ['color-slate-quiet', 'color-white'],
    ['color-copper-lit', 'color-graphite'],
    ['color-term-dim', 'color-graphite'],
    ['color-slate-case', 'color-white'],
    ['color-slate-deep', 'color-ivory'],
  ])('%s on %s meets 4.5:1', (text, ground) => {
    expect(contrast(text, ground)).toBeGreaterThanOrEqual(4.5);
  });

  it.each([
    ['color-slate-case', '#55595e'],
    ['color-slate-deep', '#4b4e52'],
    ['color-copper-shade', '#8b5d36'],
    ['ease-route', 'cubic-bezier(0.5, 0, 0.2, 1)'],
    ['ease-packet', 'cubic-bezier(0.4, 0, 0.3, 1)'],
    ['text-wordmark', 'clamp(5.25rem, 15vw, 13.5rem)'],
    ['text-contact', 'clamp(3.25rem, 7.2vw, 6.5rem)'],
    ['text-work-title', 'clamp(2.125rem, 3.6vw, 3.25rem)'],
    ['text-work-title-small', 'clamp(1.875rem, 2.8vw, 2.5rem)'],
    ['time-pin', '350ms'],
    ['time-screen', '550ms'],
    ['time-passage', '600ms'],
  ])('defines %s as %s', (name, value) => {
    expect(token(name)).toBe(value);
  });
});
