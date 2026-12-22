import { describe, expect, it } from 'vitest';
import { cases, work } from '@/content/cases';
import { evidence } from '@/content/evidence';
import * as home from '@/content/home';
import { withheld } from '../withheld';
import { stops } from '@/content/journey';
import { domains } from '@/content/skills';

const everything = JSON.stringify({ cases, work, evidence, home, stops });
const slugs = cases.map((c) => c.slug);
const hrefExists = (href: string) =>
  href.startsWith('/work/indylaw') || slugs.includes(href.replace('/work/', '').split('#')[0]!);

describe('published content', () => {
  it('uses the confirmed employment dates', () => {
    const dates = Object.fromEntries(stops.map((s) => [s.id, s.dates]));
    expect(dates).toEqual({
      moneycontrol: 'Mar 2026 – Present',
      flexiloans: 'Feb 2023 – Feb 2026',
      datafree: 'Nov 2020 – Feb 2023',
      adapt: 'Jul 2018 – Nov 2020',
      anu: '2018 – 2020',
    });
  });

  it('has no bracketed placeholder left', () => {
    expect(everything).not.toMatch(/\[(?!\s*["{[\]])[A-Za-z]/);
  });

  it('never prints withheld names or a phone number', () => {
    expect(everything).not.toMatch(withheld);
  });

  it('links every work entry to a case study that exists', () => {
    expect(work).toHaveLength(10);
    for (const entry of work) expect(hrefExists(entry.href), entry.href).toBe(true);
  });

  it('gives every visualised skill a concrete example that resolves', () => {
    // No project is recorded for TypeScript, so none is claimed.
    for (const term of domains.flatMap((d) => d.terms).filter((t) => t !== 'TypeScript')) {
      expect(evidence[term]?.text, term).toBeTruthy();
      expect(hrefExists(evidence[term]!.href), term).toBe(true);
    }
  });
});
