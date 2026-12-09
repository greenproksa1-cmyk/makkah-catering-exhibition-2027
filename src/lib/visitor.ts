import type { Locale } from './i18n';

/**
 * Visitor registration lives on its own site (register.expomakkah.com).
 * This site only links to it. Exhibitor / sponsor inquiries stay on the
 * internal #register form.
 */
export const VISITOR_REGISTER_ORIGIN = 'https://register.expomakkah.com';

export function visitorRegisterUrl(locale: Locale): string {
  return `${VISITOR_REGISTER_ORIGIN}/${locale === 'en' ? 'en' : 'ar'}`;
}
