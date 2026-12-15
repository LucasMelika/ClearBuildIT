import React from 'react';
import ReactDOM from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import * as Sentry from "@sentry/react";
import { BrowserTracing } from "@sentry/tracing";
import { initAnalyticsIfConsented } from './utils/analytics.js';
import App from './App.jsx';
import './styles/index.css';

// Initialize Sentry
if (import.meta.env.VITE_SENTRY_DSN) {
  Sentry.init({
    dsn: import.meta.env.VITE_SENTRY_DSN,
    integrations: [
      new BrowserTracing({
        routingInstrumentation: Sentry.reactRouterV6Instrumentation(
          window.history
        ),
      }),
      new Sentry.Replay(),
    ],
    tracesSampleRate: 1.0,
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0,
    environment: import.meta.env.MODE,
  });
}

// Google Analytics: only after the visitor accepted analytics cookies
initAnalyticsIfConsented();

// Prerendered pages ship their own head tags. Helmet adds its own copies on mount and does not
// adopt existing ones, so remove the static SEO tags first to keep exactly one of each.
document.querySelectorAll([
  'head > title',
  'head > meta[name="description"]',
  'head > meta[name="robots"]',
  'head > link[rel="canonical"]',
  'head > meta[property^="og:"]',
  'head > meta[name^="twitter:"]',
  'head > script[type="application/ld+json"]',
].join(',')).forEach((el) => el.remove());

// Scroll-in effects only apply once JS runs; prerender strips this attribute again.
document.documentElement.setAttribute('data-js', '');

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <HelmetProvider>
      <Sentry.ErrorBoundary fallback={<div>An error occurred while rendering this page.</div>} showDialog>
        <App />
      </Sentry.ErrorBoundary>
    </HelmetProvider>
  </React.StrictMode>
);
