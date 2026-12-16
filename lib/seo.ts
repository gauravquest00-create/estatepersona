import type { Metadata } from 'next';
import { getSeoConfig, getSiteConfig } from '@/lib/config';

interface PageMetaOptions {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
}

export function createPageMetadata(options: PageMetaOptions = {}): Metadata {
  const seo = getSeoConfig();
  const site = getSiteConfig();
  const pageTitle = options.title ? options.title : seo.defaultTitle;
  const pageDescription = options.description || seo.description;
  const canonicalUrl = options.path
    ? `${seo.websiteUrl.replace(/\/$/, '')}${options.path}`
    : seo.websiteUrl;
  const ogImg = options.image || seo.ogImage;

  return {
    title: options.title ? options.title : { default: seo.defaultTitle, template: seo.titleTemplate },
    description: pageDescription,
    keywords: seo.keywords,
    metadataBase: new URL(seo.websiteUrl),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: seo.robots.index,
      follow: seo.robots.follow,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonicalUrl,
      siteName: site.brandName,
      type: 'website',
      images: [
        {
          url: ogImg,
          width: 1400,
          height: 933,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      images: [ogImg],
      creator: seo.twitterHandle,
    },
    icons: {
      icon: site.favicon,
    },
  };
}
