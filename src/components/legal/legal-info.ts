/**
 * Operator details for the Impressum and the privacy policy. One place, so the
 * two documents can't drift apart (the Impressum used to show a placeholder
 * email while another copy of it had the real one).
 *
 * The address is rendered only inside the footer modals (client-side), so it
 * is reachable from every page as the law requires, but is not part of the
 * static HTML that search engines index.
 */
export const LEGAL_OPERATOR = {
  name: 'Shueny Wang',
  street: 'Talstraße 4',
  postalCode: '88480',
  city: 'Achstetten',
  countryDe: 'Deutschland',
  countryEn: 'Germany',
  email: 'shuenyw@gmail.com',
} as const;

/** Date of the last real revision of the legal texts (not "today"). */
export const LEGAL_UPDATED = { de: 'Dezember 2026', en: 'December 2026' } as const;

export type LegalLang = 'de' | 'en';
