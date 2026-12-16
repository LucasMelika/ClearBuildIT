import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';
import { applyConsent } from '../utils/analytics.js';

function Switch({ checked, onChange, disabled, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      className={`cb-ck-switch ${checked ? 'is-on' : ''}`}
      onClick={() => !disabled && onChange(!checked)}
    >
      <span className="knob" />
    </button>
  );
}

export default function CookieBanner() {
  const { T } = useI18n();
  const [hasConsented, setHasConsented] = useState(true);
  const [showDetailed, setShowDetailed] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);
  const [preferences, setPreferences] = useState(false);

  useEffect(() => {
    // The prerender step loads pages with ?prerender; the banner must not end up in the static HTML.
    if (new URLSearchParams(window.location.search).has('prerender')) return;
    const stored = localStorage.getItem('cookie-consent');
    if (!stored) setHasConsented(false);
  }, []);

  if (hasConsented) return null;

  const save = (consent) => {
    localStorage.setItem('cookie-consent', JSON.stringify({ ...consent, timestamp: Date.now() }));
    applyConsent(consent);
    setHasConsented(true);
    setShowDetailed(false);
  };
  const handleCustom = () => save({ analytics, marketing, preferences });
  const handleRejectAll = () => save({ analytics: false, marketing: false, preferences: false });
  const handleAcceptAll = () => save({ analytics: true, marketing: true, preferences: true });

  const categories = [
    { key: 'essential', title: T.cookies.essential, desc: T.cookies.essentialDesc, checked: true, locked: true },
    { key: 'analytics', title: T.cookies.analytics, desc: T.cookies.analyticsDesc, checked: analytics, set: setAnalytics },
    { key: 'marketing', title: T.cookies.marketing, desc: T.cookies.marketingDesc, checked: marketing, set: setMarketing },
    { key: 'preferences', title: T.cookies.preferences, desc: T.cookies.preferencesDesc, checked: preferences, set: setPreferences },
  ];

  return (
    <>
      <style>{`
        .cb-ck {
          --paper: #F6F2E8; --ink: #1A1815; --accent: #0B7E40;
          --rule: rgba(26,24,21,0.14); --muted: rgba(26,24,21,0.58);
          position: fixed; left: 20px; bottom: 20px; z-index: 46;
          width: min(460px, calc(100vw - 40px));
          background: var(--paper); color: var(--ink);
          border: 1px solid var(--rule); border-radius: 24px;
          box-shadow: 0 30px 60px -30px rgba(26,24,21,0.55);
          font-family: 'Geist', system-ui, sans-serif;
          overflow: hidden;
          animation: cb-ck-in 520ms cubic-bezier(.2,.7,.2,1) both;
        }
        @keyframes cb-ck-in { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        .cb-ck::before {
          content: ""; position: absolute; inset: 0; pointer-events: none;
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.1 0 0 0 0 0.09 0 0 0 0 0.08 0 0 0 0.22 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
          opacity: .25; mix-blend-mode: multiply;
        }
        .cb-ck > * { position: relative; z-index: 1; }
        .cb-ck-inner { padding: 22px 24px 24px; }
        @media (max-width: 560px) {
          .cb-ck { left: 12px; bottom: 12px; width: calc(100vw - 24px); border-radius: 20px; }
          .cb-ck-inner { padding: 18px 18px 20px; }
        }

        .cb-ck-eyebrow {
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 10px; font-weight: 500; letter-spacing: 0.2em; text-transform: uppercase;
          color: var(--muted);
          display: flex; align-items: center; gap: 10px; margin-bottom: 12px;
        }
        .cb-ck-eyebrow .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 3px rgba(11,126,64,0.15); }
        .cb-ck-eyebrow .rule { flex: 1; height: 1px; background: var(--rule); }
        .cb-ck-eyebrow button {
          background: transparent; border: 1px solid var(--rule); border-radius: 999px;
          width: 26px; height: 26px; cursor: pointer; color: var(--ink);
          display: inline-flex; align-items: center; justify-content: center; font-size: 15px; line-height: 1;
        }
        .cb-ck-eyebrow button:hover { border-color: var(--ink); }

        .cb-ck-title {
          font-family: 'Fraunces', 'Times New Roman', serif;
          font-weight: 400; font-variation-settings: "opsz" 144, "SOFT" 50;
          font-size: 26px; line-height: 1.05; letter-spacing: -0.025em;
          margin: 0 0 10px;
        }
        .cb-ck-title em { font-style: italic; font-weight: 300; color: var(--accent); font-variation-settings: "opsz" 144, "SOFT" 100; }
        .cb-ck-desc { margin: 0; font-size: 14px; line-height: 1.55; color: rgba(26,24,21,0.72); letter-spacing: -0.005em; }
        .cb-ck-desc a { color: var(--ink); text-decoration: none; border-bottom: 1px solid var(--accent); }
        .cb-ck-desc a:hover { color: var(--accent); }

        .cb-ck-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; align-items: center; }
        .cb-ck-btn {
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase;
          padding: 12px 18px; border-radius: 999px; cursor: pointer;
          border: 1px solid var(--rule); background: transparent; color: var(--ink);
          transition: background 180ms ease, border-color 180ms ease, color 180ms ease;
        }
        .cb-ck-btn:hover { border-color: var(--ink); }
        .cb-ck-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
        .cb-ck-btn--primary { background: var(--ink); color: var(--paper); border-color: var(--ink); margin-left: auto; }
        .cb-ck-btn--primary:hover { background: var(--accent); border-color: var(--accent); }
        .cb-ck-btn--link { border: 0; padding: 12px 6px; color: var(--muted); }
        .cb-ck-btn--link:hover { color: var(--ink); }
        @media (max-width: 560px) {
          .cb-ck-actions { display: grid; grid-template-columns: 1fr 1fr; }
          .cb-ck-actions { grid-template-columns: auto auto minmax(0, 1fr); gap: 6px; margin-top: 14px; }
          .cb-ck-btn--primary { margin-left: 0; }
          .cb-ck-btn { text-align: center; padding: 11px 12px; font-size: 10px; letter-spacing: 0.06em; }
          .cb-ck-btn--link { padding: 11px 4px; }
          .cb-ck-eyebrow:not(:has(button)) { display: none; }
          .cb-ck-title { font-size: 21px; margin-bottom: 6px; }
          .cb-ck-desc { font-size: 13px; line-height: 1.5; }
        }

        .cb-ck-list { list-style: none; margin: 14px 0 0; padding: 0; border-top: 1px solid var(--rule); }
        .cb-ck-row {
          display: grid; grid-template-columns: 1fr auto; gap: 16px; align-items: center;
          padding: 12px 0; border-bottom: 1px solid var(--rule);
        }
        .cb-ck-row .t { font-size: 14px; font-weight: 500; letter-spacing: -0.005em; }
        .cb-ck-row .d { font-size: 12px; color: var(--muted); margin-top: 2px; line-height: 1.45; }
        .cb-ck-row .lock {
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 9px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--accent);
        }
        .cb-ck-switch {
          width: 40px; height: 22px; border-radius: 999px; padding: 0;
          border: 1px solid var(--rule); background: rgba(26,24,21,0.08);
          position: relative; cursor: pointer; transition: background 200ms ease, border-color 200ms ease;
        }
        .cb-ck-switch .knob {
          position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%;
          background: var(--paper); box-shadow: 0 1px 2px rgba(26,24,21,0.3);
          transition: transform 220ms cubic-bezier(.2,.7,.2,1);
        }
        .cb-ck-switch.is-on { background: var(--accent); border-color: var(--accent); }
        .cb-ck-switch.is-on .knob { transform: translateX(18px); }
        .cb-ck-switch:disabled { cursor: not-allowed; opacity: 0.7; }
        .cb-ck-switch:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
        .cb-ck-links {
          margin-top: 12px; display: flex; gap: 14px;
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase;
        }
        .cb-ck-links a { color: var(--muted); text-decoration: none; border-bottom: 1px solid transparent; }
        .cb-ck-links a:hover { color: var(--ink); border-color: var(--accent); }
        @media (prefers-reduced-motion: reduce) { .cb-ck { animation: none; } .cb-ck-switch .knob { transition: none; } }
      `}</style>

      <aside className="cb-ck" role="dialog" aria-label={T.cookies.eyebrow} aria-live="polite">
        <div className="cb-ck-inner">
          <div className="cb-ck-eyebrow">
            <span className="dot" /><span>{T.cookies.eyebrow}</span><span className="rule" />
            {showDetailed && (
              <button type="button" onClick={() => setShowDetailed(false)} aria-label={T.cookies.back}>×</button>
            )}
          </div>

          {!showDetailed ? (
            <>
              <h3 className="cb-ck-title">{T.cookies.titlePre}<em>{T.cookies.titleEm}</em></h3>
              <p className="cb-ck-desc">
                {T.cookies.desc}{' '}
                <Link to="/cookie-beleid">{T.cookies.cookieLink}</Link>.
              </p>
              <div className="cb-ck-actions">
                <button type="button" className="cb-ck-btn" onClick={handleRejectAll}>{T.cookies.rejectAll}</button>
                <button type="button" className="cb-ck-btn cb-ck-btn--link" onClick={() => setShowDetailed(true)}>{T.cookies.adjust}</button>
                <button type="button" className="cb-ck-btn cb-ck-btn--primary" onClick={handleAcceptAll}>{T.cookies.acceptAll}</button>
              </div>
            </>
          ) : (
            <>
              <h3 className="cb-ck-title">{T.cookies.detailedTitle}</h3>
              <p className="cb-ck-desc">{T.cookies.detailedDesc}</p>
              <ul className="cb-ck-list">
                {categories.map((c) => (
                  <li className="cb-ck-row" key={c.key}>
                    <div>
                      <div className="t">{c.title}</div>
                      <div className="d">{c.desc}</div>
                    </div>
                    {c.locked
                      ? <span className="lock">{T.cookies.alwaysOn}</span>
                      : <Switch checked={c.checked} onChange={c.set} label={c.title} />}
                  </li>
                ))}
              </ul>
              <div className="cb-ck-links">
                <Link to="/privacybeleid">{T.cookies.privacyLink}</Link>
                <Link to="/cookie-beleid">{T.cookies.cookieLink}</Link>
              </div>
              <div className="cb-ck-actions">
                <button type="button" className="cb-ck-btn" onClick={handleRejectAll}>{T.cookies.rejectAll2}</button>
                <button type="button" className="cb-ck-btn cb-ck-btn--primary" onClick={handleCustom}>{T.cookies.save}</button>
              </div>
            </>
          )}
        </div>
      </aside>
    </>
  );
}
