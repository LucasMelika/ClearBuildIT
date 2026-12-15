import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useI18n, whatsappLink, mailLink } from '../i18n.jsx';
import { WhatsAppIcon, MailIcon } from './ContactForm.jsx';

/**
 * Floating "vrijblijvende offerte" pill.
 * Shows after the hero scrolls out; hides while the quote section itself is on screen.
 */
export default function OfferteFab() {
  const { T } = useI18n();
  const { pathname } = useLocation();
  const [pastHero, setPastHero] = useState(false);
  const [quoteVisible, setQuoteVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 560);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const target = document.getElementById('offerte');
    if (!target) { setQuoteVisible(false); return undefined; }
    const io = new IntersectionObserver(
      (entries) => setQuoteVisible(entries[0].isIntersecting),
      { threshold: 0.15 }
    );
    io.observe(target);
    return () => io.disconnect();
  }, [pathname]);

  const show = pathname === '/' && pastHero && !quoteVisible;

  return (
    <>
      <style>{`
        .cb-fab {
          position: fixed; right: 20px; bottom: 20px; z-index: 45;
          display: flex; align-items: center; gap: 6px;
          padding: 6px 6px 6px 18px;
          border-radius: 999px;
          background: #1A1815; color: #F6F2E8;
          border: 1px solid rgba(246,242,232,0.12);
          box-shadow: 0 18px 40px -16px rgba(26,24,21,0.55);
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 11px; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase;
          transform: translateY(24px); opacity: 0;
          pointer-events: none;
          transition: transform 320ms cubic-bezier(.2,.7,.2,1), opacity 260ms ease;
        }
        .cb-fab.is-on { transform: translateY(0); opacity: 1; pointer-events: auto; }
        .cb-fab-label { padding-right: 10px; white-space: nowrap; }
        .cb-fab-label::before {
          content: ""; display: inline-block; vertical-align: middle;
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--cb-green-soft); margin-right: 10px;
          box-shadow: 0 0 0 3px color-mix(in oklab, var(--cb-green-soft) 20%, transparent);
        }
        .cb-fab-label { color: inherit; text-decoration: none; }
        .cb-fab-label:hover { color: var(--cb-green-soft); }
        .cb-fab-label:focus-visible { outline: 2px solid var(--cb-green-soft); outline-offset: 2px; border-radius: 999px; }
        .cb-fab-ic {
          width: 42px; height: 42px; border-radius: 999px;
          display: inline-flex; align-items: center; justify-content: center;
          color: #F6F2E8; text-decoration: none;
          border: 1px solid rgba(246,242,232,0.16);
          transition: background 180ms ease, border-color 180ms ease, transform 180ms ease;
        }
        .cb-fab-ic:hover { background: #0B7E40; border-color: #0B7E40; transform: translateY(-1px); }
        .cb-fab-ic:focus-visible { outline: 2px solid var(--cb-green-soft); outline-offset: 2px; }
        .cb-fab-ic.wa:hover { background: var(--cb-green); border-color: var(--cb-green); color: var(--cb-paper); }
        @media (max-width: 640px) {
          .cb-fab { right: 14px; bottom: 14px; padding: 6px; }
          .cb-fab-label { display: none; }
          .cb-fab-ic { width: 48px; height: 48px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .cb-fab { transition: opacity 200ms ease; transform: none; }
          .cb-fab-ic:hover { transform: none; }
        }
      `}</style>
      <div className={`cb-fab ${show ? 'is-on' : ''}`} aria-hidden={!show}>
        <Link to={{ pathname: '/', hash: '#offerte' }} className="cb-fab-label" tabIndex={show ? 0 : -1}>
          {T.fab.label}
        </Link>
        <a
          href={whatsappLink(T.form.waIntro)}
          target="_blank" rel="noopener noreferrer"
          className="cb-fab-ic wa" aria-label={T.fab.whatsapp} title={T.fab.whatsapp}
          tabIndex={show ? 0 : -1}
        >
          <WhatsAppIcon size={18} />
        </a>
        <a
          href={mailLink(T.form.mailSubject)}
          className="cb-fab-ic" aria-label={T.fab.email} title={T.fab.email}
          tabIndex={show ? 0 : -1}
        >
          <MailIcon size={18} />
        </a>
      </div>
    </>
  );
}
