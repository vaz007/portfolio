import { describe, expect, it } from 'vitest';
import { register } from '@/content/register';
import { nodes } from '@/content/architecture';
import { stops } from '@/content/journey';
import { assertReleasable, blocking, type ContentItem } from '@/lib/content/status';

const item = (over: Partial<ContentItem>): ContentItem => ({
  id: 'x',
  label: 'X',
  status: 'ready',
  required: true,
  ...over,
});

/** A square-bracket placeholder inside any string of a record. */
const hasPlaceholder = (record: object): boolean =>
  Object.values(record).some((value) =>
    typeof value === 'string' ? value.includes('[') : !!value && typeof value === 'object' && hasPlaceholder(value),
  );

describe('release gate', () => {
  it('blocks required items that are pending or unverified', () => {
    const items = [item({ id: 'a', status: 'pending' }), item({ id: 'b', status: 'unverified' }), item({ id: 'c' })];
    expect(blocking(items).map((i) => i.id)).toEqual(['a', 'b']);
  });

  it('does not block optional items', () => {
    expect(blocking([item({ status: 'pending', required: false })])).toEqual([]);
  });

  it('names every blocking item in the error', () => {
    const items = [item({ id: 'contact.email', status: 'pending' }), item({ id: 'asset.portrait', status: 'pending' })];
    expect(() => assertReleasable(items)).toThrow(/contact\.email[\s\S]*asset\.portrait/);
  });

  it('passes when everything required is ready', () => {
    expect(() => assertReleasable([item({})])).not.toThrow();
  });
});

describe('content register', () => {
  const byId = new Map(register.map((i) => [i.id, i]));

  it('has unique ids', () => {
    expect(byId.size).toBe(register.length);
  });

  it('tracks every timeline stop, and never marks one ready while it has a placeholder', () => {
    for (const stop of stops) {
      expect(byId.has(`journey.${stop.id}`), stop.id).toBe(true);
      if (hasPlaceholder(stop)) expect(byId.get(`journey.${stop.id}`)?.status, stop.id).not.toBe('ready');
    }
  });

  it('tracks a technology confirmation for every architecture component', () => {
    for (const node of nodes) expect(byId.has(`architecture.${node.id}`), node.id).toBe(true);
  });

  it('tracks facts that carry no visible marker on the page', () => {
    for (const id of ['verify.datafree-location', 'verify.flexiloans-location']) expect(byId.has(id), id).toBe(true);
  });

  // Each of these is visible on a page, so the release build must not pass while it is there.
  it.each(['notes.drafts', 'notes.sample-article', 'site.interactions'])('blocks a release on %s', (id) => {
    expect(blocking(register).map((i) => i.id)).toContain(id);
  });
});
