import type { MetadataRoute } from 'next';
import { locales } from '@/lib/i18n';
import { siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    entries.push({
      url: `${siteUrl}/${locale}`,
      lastModified,
      changeFrequency: 'weekly',
      priority: locale === 'ar' ? 1 : 0.9,
      alternates: {
        languages: {
          ar: `${siteUrl}/ar`,
          en: `${siteUrl}/en`,
        },
      },
    });

  }

  // The partners page is a real route of its own, not an anchor.
  for (const locale of locales) {
    entries.push({
      url: `${siteUrl}/${locale}/partners`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: {
        languages: {
          ar: `${siteUrl}/ar/partners`,
          en: `${siteUrl}/en/partners`,
        },
      },
    });
  }

  // Sponsorship packages are a dedicated sales page.
  for (const locale of locales) {
    entries.push({
      url: `${siteUrl}/${locale}/sponsorship`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: {
        languages: {
          ar: `${siteUrl}/ar/sponsorship`,
          en: `${siteUrl}/en/sponsorship`,
        },
      },
    });
  }

  return entries;
}