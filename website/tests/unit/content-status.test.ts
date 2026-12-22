import { describe, expect, it } from 'vitest';
import { register } from '@/content/register';
import { assertReleasable, blocking, type ContentItem } from '@/lib/content/status';

const item = (over: Partial<ContentItem>): ContentItem => ({
  id: 'x',
  label: 'X',
  status: 'ready',
  required: true,
  ...over,
});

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

  // Visible on the case study, and released only because the owner checked them.
  it('records the historical figures as checked by the owner', () => {
    expect(register.find((i) => i.id === 'verify.indylaw-figures')?.status).toBe('ready');
  });
});
