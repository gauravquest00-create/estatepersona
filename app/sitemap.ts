import type { MetadataRoute } from 'next';
import { getSeoConfig } from '@/lib/config';
import { getAllProperties } from '@/lib/properties';

export default function sitemap(): MetadataRoute.Sitemap {
  const seo = getSeoConfig();
  const baseUrl = seo.websiteUrl.replace(/\/$/, '');
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/about',
    '/properties',
    '/sold-properties',
    '/testimonials',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === '' || route === '/properties' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route === '/properties' ? 0.9 : 0.75,
  }));

  const propertyRoutes: MetadataRoute.Sitemap = getAllProperties().map((property) => ({
    url: `${baseUrl}/properties/${property.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  return [...staticRoutes, ...propertyRoutes];
}
