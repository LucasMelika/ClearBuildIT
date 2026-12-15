import { useState, useEffect } from 'react';
import logo from '../assets/logoTrans.png';
import logoMark from '../assets/logoMark.png';
import { Link, useLocation } from 'react-router-dom';
import { useI18n, LangToggle, CONTACT, whatsappLink, mailLink } from '../i18n.jsx';
import { WhatsAppIcon, MailIcon } from './ContactForm.jsx';

export default function Navbar() {
  const { T } = useI18n();
  const primary = T.nav.items;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock page scroll + close on Escape while the drawer is open
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const OFFERTE = { pathname: '/', hash: '#offerte' };

  return (
    <>
      <style>{`
        .cb-nav, .cb-drawer, .cb-drawer-overlay {
          --paper: #F6F2E8;
          --ink: #1A1815;
          --accent: #0B7E40;
          --wa: var(--cb-green);
          --rule: rgba(26,24,21,0.14);
          --muted: rgba(26,24,21,0.78);
          font-family: 'Geist', system-ui, sans-serif;
        }
        .cb-nav {
          position: sticky; top: 0; z-index: 50;
          background: var(--paper);
          border-bottom: 1px solid transparent;
          transition: border-color 220ms ease, background 220ms ease;
        }
        .cb-nav--scrolled {
          background: rgba(246, 242, 232, 0.88);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom-color: var(--rule);
        }
        .cb-nav-inner {
          max-width: 1240px; margin: 0 auto;
          display: grid; grid-template-columns: auto 1fr auto auto;
          align-items: center; gap: 16px;
          padding: 0 32px; height: 120px;
        }
        .cb-nav-brand { display: flex; align-items: center; gap: 12px; text-decoration: none; transition: opacity 180ms ease; }
        .cb-nav-brand:hover { opacity: 0.75; }
        .cb-nav-brand img { height: 96px; width: auto; display: block; }
        .cb-nav-brand .cb-nav-mark { display: none; }
        .cb-nav-brand-tag {
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 11px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--muted); padding-left: 14px; border-left: 1px solid var(--rule); line-height: 1.3;
        }
        .cb-nav-brand-tag span { color: var(--accent); }
        @media (min-width: 641px) and (max-width: 760px) { .cb-nav-brand-tag { display: none; } }

        .cb-nav-links { display: flex; justify-content: center; gap: 4px; font-family: 'Geist Mono', ui-monospace, monospace; }
        @media (max-width: 900px) { .cb-nav-links { display: none; } }
        .cb-nav-link {
          position: relative; padding: 10px 14px;
          font-size: 13px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase;
          color: var(--muted); text-decoration: none; transition: color 180ms ease;
        }
        .cb-nav-link::after {
          content: ""; position: absolute; left: 14px; right: 14px; bottom: 2px; height: 1px; background: var(--accent);
          transform: scaleX(0); transform-origin: left; transition: transform 240ms cubic-bezier(.2,.7,.2,1);
        }
        .cb-nav-link:hover, .cb-nav-link.active { color: var(--ink); }
        .cb-nav-group { position: relative; }
        .cb-nav-sub {
          position: absolute; top: calc(100% + 14px); left: -18px; min-width: 240px;
          display: grid; gap: 2px; padding: 8px;
          background: var(--paper); border: 1px solid var(--rule); border-radius: 16px;
          box-shadow: 0 24px 48px -24px rgba(26,24,21,0.35);
          opacity: 0; visibility: hidden; transform: translateY(-4px);
          transition: opacity 160ms ease, transform 160ms ease, visibility 0s linear 160ms;
        }
        .cb-nav-sub::before { content: ""; position: absolute; left: 0; right: 0; top: -16px; height: 16px; }
        .cb-nav-group:hover .cb-nav-sub, .cb-nav-group:focus-within .cb-nav-sub {
          opacity: 1; visibility: visible; transform: none; transition: opacity 160ms ease, transform 160ms ease;
        }
        .cb-nav-sub a {
          display: block; padding: 10px 12px; border-radius: 10px; text-decoration: none;
          font-family: 'Geist', system-ui, sans-serif; font-size: 14px; letter-spacing: 0; text-transform: none; color: var(--ink);
        }
        .cb-nav-sub a:hover, .cb-nav-sub a.active { background: var(--cb-paper-2); color: var(--accent); }
        .cb-nav-sub a:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }
        @media (prefers-reduced-motion: reduce) { .cb-nav-sub { transition: none; } }

        .cb-nav-link:hover::after, .cb-nav-link.active::after { transform: scaleX(1); }

        .cb-nav-right { display: flex; align-items: center; gap: 10px; justify-self: end; }
        .cb-nav-cta {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 12px 20px;
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 12px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase;
          background: var(--ink); color: var(--paper);
          border: 1px solid var(--ink); border-radius: 999px; text-decoration: none;
          transition: background 200ms ease, border-color 200ms ease, transform 200ms ease;
          white-space: nowrap;
        }
        .cb-nav-cta:hover { background: var(--accent); border-color: var(--accent); transform: translateY(-1px); }
        .cb-nav-cta .dot {
          width: 6px; height: 6px; border-radius: 50%; background: var(--cb-green-soft);
          box-shadow: 0 0 0 3px color-mix(in oklab, var(--cb-green-soft) 25%, transparent); animation: cb-nav-pulse 2s ease-in-out infinite;
        }
        @keyframes cb-nav-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }

        .cb-nav-burger {
          display: none; width: 44px; height: 44px;
          align-items: center; justify-content: center;
          background: transparent; border: 1px solid var(--rule); border-radius: 999px;
          cursor: pointer; transition: border-color 180ms ease;
        }
        .cb-nav-burger:hover { border-color: var(--ink); }
        .cb-nav-burger span { display: block; width: 16px; height: 1.5px; background: var(--ink); position: relative; }
        .cb-nav-burger span::before, .cb-nav-burger span::after {
          content: ""; position: absolute; left: 0; width: 16px; height: 1.5px; background: var(--ink);
        }
        .cb-nav-burger span::before { top: -5px; }
        .cb-nav-burger span::after  { top: 5px; }
        @media (max-width: 900px) { .cb-nav-burger { display: inline-flex; } }

        /* Mobile bar: row 1 logo + tag | burger, row 2 full-width quote button */
        @media (max-width: 640px) {
          .cb-nav-inner {
            height: 72px; padding: 0 18px; gap: 12px;
            grid-template-columns: 1fr auto;
          }
          .cb-nav-brand { grid-column: 1; grid-row: 1; gap: 8px; min-width: 0; }
          .cb-nav-brand .cb-nav-logo { display: block; height: 76px; margin: -20px -10px -20px -14px; }
          .cb-nav-brand .cb-nav-mark { display: none; }
          .cb-nav-brand-tag { display: block; font-size: 9.5px; padding-left: 10px; white-space: nowrap; }
          .cb-nav-right { grid-column: 2; grid-row: 1; }
          .cb-nav-right .cb-lang { display: none; }
          .cb-nav-cta { display: none; }
        }

        /* Drawer */
        .cb-drawer-overlay {
          position: fixed; inset: 0; z-index: 60;
          background: rgba(26,24,21,0.5);
          backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
          animation: cb-fade 220ms ease both;
        }
        @keyframes cb-fade { from { opacity: 0 } to { opacity: 1 } }
        .cb-drawer {
          position: fixed; top: 0; right: 0; bottom: 0;
          width: min(440px, 100vw);
          background: var(--paper); color: var(--ink);
          display: flex; flex-direction: column;
          padding: 20px 24px 28px;
          z-index: 61;
          overflow-y: auto; -webkit-overflow-scrolling: touch;
          box-shadow: -30px 0 60px -30px rgba(26,24,21,0.4);
          animation: cb-slide 280ms cubic-bezier(.2,.7,.2,1) both;
        }
        @keyframes cb-slide { from { transform: translateX(100%) } to { transform: translateX(0) } }
        .cb-drawer::before {
          content: ""; position: absolute; inset: 0; pointer-events: none;
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.1 0 0 0 0 0.09 0 0 0 0 0.08 0 0 0 0.22 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
          opacity: .25; mix-blend-mode: multiply;
        }
        .cb-drawer > * { position: relative; z-index: 1; }
        .cb-drawer-head {
          display: flex; justify-content: space-between; align-items: center;
          height: 56px; margin-bottom: 8px;
        }
        .cb-drawer-head .cb-drawer-label::after { display: none; }
        .cb-drawer-close {
          width: 44px; height: 44px; border-radius: 999px;
          border: 1px solid var(--rule); background: transparent;
          cursor: pointer; font-size: 22px; line-height: 1; color: var(--ink);
          display: inline-flex; align-items: center; justify-content: center;
          transition: border-color 180ms ease;
        }
        .cb-drawer-close:hover { border-color: var(--ink); }

        .cb-drawer-label {
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 10px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase;
          color: rgba(26,24,21,0.55); margin: 22px 0 10px;
          display: flex; align-items: center; gap: 10px;
        }
        .cb-drawer-label::after { content: ""; flex: 1; height: 1px; background: var(--rule); }

        /* Quote block on top: the reason people open the menu */
        .cb-drawer-quote {
          margin-top: 6px;
        }
        .cb-drawer-quote--bottom { margin-top: 26px; }
        .cb-drawer-quote {
          padding: 18px; border-radius: 20px;
          background: var(--ink); color: var(--paper);
          display: grid; gap: 10px;
        }
        .cb-drawer-quote .t {
          font-family: 'Fraunces', 'Times New Roman', serif; font-weight: 400;
          font-variation-settings: "opsz" 144, "SOFT" 50;
          font-size: 24px; line-height: 1.05; letter-spacing: -0.025em;
        }
        .cb-drawer-quote .t em { font-style: italic; font-weight: 300; color: var(--cb-green-soft); font-variation-settings: "opsz" 144, "SOFT" 100; }
        .cb-drawer-quote .row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 4px; }
        .cb-drawer-btn {
          display: inline-flex; align-items: center; justify-content: center; gap: 10px;
          padding: 14px 16px; border-radius: 999px; text-decoration: none;
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase;
          border: 1px solid rgba(246,242,232,0.22); color: var(--paper);
          transition: background 180ms ease, border-color 180ms ease;
        }
        .cb-drawer-btn:hover { border-color: var(--paper); }
        .cb-drawer-btn--primary { background: var(--paper); color: var(--ink); border-color: var(--paper); }
        .cb-drawer-btn--primary:hover { background: var(--accent); border-color: var(--accent); color: var(--paper); }
        .cb-drawer-btn.wa svg { color: var(--cb-green-soft); }

        .cb-drawer-links { list-style: none; padding: 0; margin: 0; }
        .cb-drawer-links li { border-bottom: 1px solid var(--rule); }
        .cb-drawer-links a {
          display: flex; align-items: center; justify-content: space-between;
          padding: 16px 2px;
          font-size: 24px; font-weight: 500; letter-spacing: -0.02em;
          color: var(--ink); text-decoration: none;
          transition: color 180ms ease, padding 240ms ease;
        }
        .cb-drawer-links a:hover, .cb-drawer-links a.active { color: var(--accent); }
        .cb-drawer-links a:hover { padding-left: 10px; }
        .cb-drawer-links .idx {
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 11px; font-weight: 600; letter-spacing: 0.1em; color: rgba(26,24,21,0.5);
        }

        .cb-drawer-meta {
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 12px; letter-spacing: 0.02em; color: rgba(26,24,21,0.6);
          display: grid; gap: 10px;
        }
        .cb-drawer-meta div { display: flex; justify-content: space-between; gap: 12px; }
        .cb-drawer-meta a, .cb-drawer-meta b { color: var(--ink); font-weight: 500; text-decoration: none; }
        .cb-drawer-meta a:hover { color: var(--accent); }
        .cb-drawer-foot { margin-top: auto; padding-top: 22px; display: flex; justify-content: space-between; align-items: center; gap: 12px; }

        @media (prefers-reduced-motion: reduce) {
          .cb-drawer, .cb-drawer-overlay { animation: none; }
          .cb-nav-cta .dot { animation: none; }
          .cb-nav-cta:hover { transform: none; }
        }
      `}</style>

      <header className={`cb-nav ${scrolled ? 'cb-nav--scrolled' : ''}`}>
        <div className="cb-nav-inner">
          <Link to="/" onClick={() => window.scrollTo(0, 0)} className="cb-nav-brand" aria-label="Home">
            <img src={logo} alt="ClearBuildIT" className="cb-nav-logo" />
            <img src={logoMark} alt="ClearBuildIT" className="cb-nav-mark" />
            <span className="cb-nav-brand-tag">
              {T.nav.brandTagL1}<br />
              <span>{T.nav.brandTagL2}</span>
            </span>
          </Link>

          <nav className="cb-nav-links" aria-label="Primary">
            {primary.map((item) => {
              const active = isActive(item.href) || item.children?.some((c) => isActive(c.href));
              const link = (
                <Link to={item.href} className={`cb-nav-link ${active ? 'active' : ''}`} aria-current={pathname === item.href ? 'page' : undefined}>
                  {item.label}
                </Link>
              );
              if (!item.children) return <span key={item.label}>{link}</span>;
              return (
                <div key={item.label} className="cb-nav-group">
                  {link}
                  <div className="cb-nav-sub">
                    {item.children.map((c) => (
                      <Link key={c.href} to={c.href} className={isActive(c.href) ? 'active' : ''}>{c.label}</Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </nav>

          <Link to={OFFERTE} className="cb-nav-cta">
            <span className="dot" />
            <span>{T.nav.cta}</span>
          </Link>

          <div className="cb-nav-right">
            <LangToggle variant="nav" />
            <button
              className="cb-nav-burger"
              aria-label={T.nav.menuOpen}
              aria-expanded={open}
              aria-controls="cb-drawer"
              onClick={() => setOpen(true)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <>
          <div className="cb-drawer-overlay" onClick={() => setOpen(false)} />
          <aside className="cb-drawer" id="cb-drawer" role="dialog" aria-modal="true" aria-label="Menu">
            <div className="cb-drawer-head">
              <span className="cb-drawer-label" style={{ margin: 0 }}>Menu</span>
              <button className="cb-drawer-close" onClick={() => setOpen(false)} aria-label={T.nav.menuClose}>×</button>
            </div>

            <div className="cb-drawer-label">{T.nav.drawer.navigation}</div>
            <ul className="cb-drawer-links">
              {primary.map((item) => (item.children ? item.children : [item]).map((c) => (
                <li key={c.href}>
                  <Link to={c.href} onClick={close} className={isActive(c.href) ? 'active' : ''}>
                    <span>{c.label}</span>
                  </Link>
                </li>
              )))}
            </ul>

            <div className="cb-drawer-label">{T.nav.drawer.contact}</div>
            <div className="cb-drawer-meta">
              <div><span>{T.nav.drawer.email}</span><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div>
              <div><span>{T.nav.drawer.whatsapp}</span><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">{CONTACT.whatsappDisplay}</a></div>
              <div><span>{T.nav.drawer.location}</span><b>{T.nav.drawer.locationValue}</b></div>
              <div><span>{T.nav.drawer.hours}</span><b>{T.nav.drawer.hoursValue}</b></div>
            </div>

            <div className="cb-drawer-quote cb-drawer-quote--bottom">
              <div className="t">{T.nav.drawer.quoteTitlePre}<em>{T.nav.drawer.quoteTitleEm}</em></div>
              <Link to={OFFERTE} onClick={close} className="cb-drawer-btn cb-drawer-btn--primary">
                {T.nav.drawer.cta}
              </Link>
              <div className="row">
                <a href={whatsappLink(T.form.waIntro)} target="_blank" rel="noopener noreferrer" className="cb-drawer-btn wa">
                  <WhatsAppIcon size={15} />{T.nav.drawer.whatsapp}
                </a>
                <a href={mailLink(T.form.mailSubject)} className="cb-drawer-btn">
                  <MailIcon size={15} />{T.nav.drawer.email}
                </a>
              </div>
            </div>

            <div className="cb-drawer-foot">
              <span className="cb-drawer-label" style={{ margin: 0, flex: 1 }}>{T.nav.langLabel}</span>
              <LangToggle variant="drawer" />
            </div>
          </aside>
        </>
      )}
    </>
  );
}
