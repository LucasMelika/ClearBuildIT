import ReactGA from 'react-ga4';

/**
 * Consent-gated Google Analytics 4.
 * GA only loads after the visitor accepted "analytics" in the cookie banner.
 * Set VITE_GOOGLE_ANALYTICS_ID (G-XXXXXXXXXX) in .env.local before `npm run build`.
 */
const GA_ID = import.meta.env.VITE_GOOGLE_ANALYTICS_ID;
let initialized = false;

export function readConsent() {
  try {
    const raw = localStorage.getItem('cookie-consent');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function initAnalytics() {
  if (initialized || !GA_ID || typeof window === 'undefined') return;
  ReactGA.initialize(GA_ID, { gtagOptions: { anonymize_ip: true } });
  initialized = true;
  trackPageview(window.location.pathname + window.location.search);
}

export function initAnalyticsIfConsented() {
  const consent = readConsent();
  if (consent?.analytics) initAnalytics();
}

/** Called by the cookie banner whenever the visitor saves a choice. */
export function applyConsent(consent) {
  if (consent?.analytics) initAnalytics();
}

export function trackPageview(path) {
  if (!initialized) return;
  ReactGA.send({ hitType: 'pageview', page: path });
}
