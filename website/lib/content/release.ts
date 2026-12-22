type Env = Readonly<Record<string, string | undefined>>;

/** A build that will be public: unfinished content must not show and the content gate applies. */
export function isRelease(env: Env): boolean {
  return env.VERCEL_ENV === 'production' || env.CONTENT_GATE === 'enforce';
}

/** The canonical address. A custom domain wins; Vercel supplies its own host otherwise. */
export function resolveSiteUrl(env: Env): string | undefined {
  if (env.NEXT_PUBLIC_SITE_URL) return env.NEXT_PUBLIC_SITE_URL;
  const host = env.VERCEL_PROJECT_PRODUCTION_URL;
  return host ? `https://${host}` : undefined;
}
