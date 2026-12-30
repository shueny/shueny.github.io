/**
 * Cookie consent: the single source of truth for whether analytics may run.
 *
 * German law (TDDDG §25) and the GDPR require consent *before* any
 * non-essential cookie or tracker is set or read. So nothing third-party is
 * loaded until the visitor clicks "Accept" (or enables analytics in the
 * settings), and revoking stops it and removes its cookies.
 *
 * Stored in localStorage under `cookieConsent` (the key the banner always used,
 * so earlier choices are honoured). Changes are broadcast as a
 * `cookieconsentchange` window event; the banner listens for
 * `opencookiesettings` so a footer link can reopen it at any time.
 */
export interface ConsentState {
  necessary: true;
  analytics: boolean;
  /** ISO time of the choice, for the record. */
  updatedAt?: string;
}

export const CONSENT_KEY = 'cookieConsent';
export const CONSENT_EVENT = 'cookieconsentchange';
export const OPEN_SETTINGS_EVENT = 'opencookiesettings';

export function readConsent(): ConsentState | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return { necessary: true, analytics: parsed?.analytics === true, updatedAt: parsed?.updatedAt };
  } catch {
    return null;
  }
}

export function saveConsent(analytics: boolean): ConsentState {
  const state: ConsentState = { necessary: true, analytics, updatedAt: new Date().toISOString() };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
  } catch {
    /* storage blocked: the choice still applies to this page view */
  }
  window.dispatchEvent(new CustomEvent<ConsentState>(CONSENT_EVENT, { detail: state }));
  return state;
}

export function openCookieSettings(): void {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}
