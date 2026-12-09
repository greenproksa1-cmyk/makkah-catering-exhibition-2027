import type { Locale } from './i18n';
import type { Dictionary } from './types';

/**
 * Event facts for SEO and JSON-LD.
 *
 * The name is read from the dictionary rather than repeated here: it was
 * duplicated once and the two copies drifted apart after a rename.
 */
export function getEventFacts(locale: Locale, dict: Dictionary) {
  const isAr = locale === 'ar';
  return {
    name: isAr ? dict.event.wordmarkAr : dict.event.wordmarkEn,
    alternateName: isAr ? dict.event.wordmarkEn : dict.event.wordmarkAr,
    description: dict.meta.description,
    startDate: '2027-01-10T09:00:00+03:00',
    endDate: '2027-01-10T18:00:00+03:00',
    duration: 'PT9H',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    type: 'https://schema.org/BusinessEvent',
    location: {
      city: 'Makkah',
      region: 'Makkah Province',
      country: 'SA',
      streetAddress: '',
      venue: 'Hilton Makkah Convention Hall',
    },
    organizer: {
      name: 'Green Projects',
      alternateName: 'قرين بروجكتس',
      email: 'contact@gren-pro.com',
      telephone: '+966590401777',
      url: 'https://www.greeen-pro.com',
      address: {
        streetAddress: locale === 'ar'
          ? 'تقاطع طريق الملك فهد مع طريق التحلية'
          : 'King Fahd Road at the Intersection with Tahlia Road',
        addressLocality: 'Riyadh',
        addressRegion: 'Kingdom of Saudi Arabia',
        addressCountry: 'SA',
      },
    },
  };
}

const PRODUCTION_SITE = 'https://expomakkah.com';

function resolveSiteUrl(): string {
  const clean = (value: string) => value.replace(/\/$/, '');
  const isVercelHost = (value: string) => /\.vercel\.app(\/|$)/.test(value);
  const onProduction = process.env.VERCEL_ENV === 'production';

  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
  if (fromEnv && /^https?:\/\//.test(fromEnv) && !(onProduction && isVercelHost(fromEnv))) {
    return clean(fromEnv);
  }
  // Production always uses the real domain, never the *.vercel.app host.
  if (onProduction) return PRODUCTION_SITE;
  if (process.env.VERCEL_URL) return clean(`https://${process.env.VERCEL_URL}`);
  return 'http://localhost:3000';
}

export const siteUrl = resolveSiteUrl();
