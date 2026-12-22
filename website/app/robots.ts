import type { MetadataRoute } from 'next';
import { siteUrl } from '@/content/profile';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(siteUrl && { sitemap: new URL('/sitemap.xml', siteUrl).href }),
  };
}
