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

/**
 * Chef registration for the Saudi Menu Workshop lives on the same registration
 * site, under its own path, so it can never be confused with visitor sign-up.
 */
export const CHEF_REGISTER_PATH = "/chefs/register";

export function chefRegisterUrl(locale: Locale): string {
  return `${VISITOR_REGISTER_ORIGIN}/${locale === 'en' ? 'en' : 'ar'}${CHEF_REGISTER_PATH}`;
}
