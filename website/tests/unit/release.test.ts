import { describe, expect, it } from 'vitest';

import { register } from '@/content/register';
import { blocking } from '@/lib/content/status';
import { isRelease, resolveSiteUrl } from '@/lib/content/release';

describe('release detection', () => {
  it('treats Vercel production and an enforced gate as a release', () => {
    expect(isRelease({ VERCEL_ENV: 'production' })).toBe(true);
    expect(isRelease({ CONTENT_GATE: 'enforce' })).toBe(true);
    expect(isRelease({ VERCEL_ENV: 'preview' })).toBe(false);
    expect(isRelease({})).toBe(false);
  });
});

describe('site address', () => {
  it('prefers the configured domain and falls back to the Vercel production host', () => {
    const vercel = { VERCEL_PROJECT_PRODUCTION_URL: 'site.vercel.app' };
    expect(resolveSiteUrl({ ...vercel, NEXT_PUBLIC_SITE_URL: 'https://a.dev' })).toBe('https://a.dev');
    expect(resolveSiteUrl(vercel)).toBe('https://site.vercel.app');
    expect(resolveSiteUrl({})).toBeUndefined();
  });
});

describe('content register', () => {
  it('blocks a release only on what the owner still has to check', () => {
    expect(blocking(register).map((item) => item.id)).toEqual(['verify.indylaw-figures']);
  });
});
