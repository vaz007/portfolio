import type { MetadataRoute } from 'next';
import { cases } from '@/content/cases';
import { siteUrl } from '@/content/profile';

/** Empty until NEXT_PUBLIC_SITE_URL is set: a sitemap needs absolute addresses. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  const paths = ['', '/work', '/work/indylaw', ...cases.map((c) => `/work/${c.slug}`), '/notes'];
  return paths.map((path) => ({ url: new URL(path || '/', siteUrl).href }));
}
