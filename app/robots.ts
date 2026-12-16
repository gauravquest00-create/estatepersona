import type { MetadataRoute } from 'next';
import { getSeoConfig } from '@/lib/config';

export default function robots(): MetadataRoute.Robots {
  const seo = getSeoConfig();
  const baseUrl = seo.websiteUrl.replace(/\/$/, '');

  return {
    rules: {
      userAgent: '*',
      allow: seo.robots.index ? '/' : undefined,
      disallow: seo.robots.index ? undefined : '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
