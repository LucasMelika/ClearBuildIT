import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  BoltIcon, CalendarIcon, CheckBadgeIcon, ClockIcon, CodeBracketIcon, CpuChipIcon, CurrencyEuroIcon,
  DevicePhoneMobileIcon, KeyIcon, MagnifyingGlassIcon, MapPinIcon, PencilSquareIcon, RocketLaunchIcon,
  ServerIcon, ShieldCheckIcon, SparklesIcon, SwatchIcon, WindowIcon,
} from '@heroicons/react/24/outline';

// Content files name icons by string so copy stays plain data.
export const ICONS = {
  bolt: BoltIcon, calendar: CalendarIcon, badge: CheckBadgeIcon, clock: ClockIcon, code: CodeBracketIcon,
  chip: CpuChipIcon, euro: CurrencyEuroIcon, phone: DevicePhoneMobileIcon, key: KeyIcon, search: MagnifyingGlassIcon,
  pin: MapPinIcon, pencil: PencilSquareIcon, rocket: RocketLaunchIcon, server: ServerIcon, shield: ShieldCheckIcon,
  sparkles: SparklesIcon, swatch: SwatchIcon, window: WindowIcon,
};
const Icon = ({ name, className }) => {
  const C = ICONS[name];
  return C ? <C className={className} aria-hidden="true" /> : null;
};

/** Adds `is-in` once the element scrolls into view; CSS turns that into the entrance effect. */
export function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) { el.classList.add('is-in'); return undefined; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('is-in'); io.disconnect(); }
    }, { rootMargin: '0px 0px -12% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

const Title = ({ title, titleEm, as: H = 'h2', className = 'bk-title' }) => (
  <H className={className}>{title}{titleEm && <> <em>{titleEm}</em></>}</H>
);

const CtaLink = ({ to, children, variant = 'primary' }) => {
  const cls = `bk-btn bk-btn-${variant}`;
  return to.startsWith('http') || to.startsWith('mailto:')
    ? <a className={cls} href={to} target={to.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{children}</a>
    : <Link className={cls} to={to.startsWith('/#') ? { pathname: '/', hash: to.slice(1) } : to}>{children}</Link>;
};

export function BlockStyles() {
  return (
    <style>{`
      .bk { --ink: var(--cb-ink); --paper: var(--cb-paper); --green: var(--cb-green); --muted: rgba(26,24,21,0.62); --rule: rgba(26,24,21,0.12);
        font-family: 'Geist', system-ui, sans-serif; color: var(--ink); }
      .bk-wrap { max-width: 1240px; margin: 0 auto; padding: 0 32px; }
      @media (max-width: 760px) { .bk-wrap { padding: 0 20px; } }
      .bk-sec { padding: 104px 0; }
      .bk-sec + .bk-sec { padding-top: 24px; }
      @media (max-width: 760px) { .bk-sec { padding: 72px 0; } }
      .bk-title { font-family: 'Fraunces', 'Times New Roman', serif; font-weight: 400; font-variation-settings: "opsz" 144, "SOFT" 50;
        font-size: clamp(34px, 4.2vw, 56px); line-height: 1.02; letter-spacing: -0.03em; margin: 0; max-width: 20ch; }
      .bk-title em { font-style: italic; font-weight: 300; color: var(--green); }
      .bk-lede { margin: 18px 0 0; font-size: 18px; line-height: 1.6; color: var(--muted); max-width: 56ch; }
      .bk-head { margin-bottom: 48px; }

      /* entrance effect: only when JS has marked the page */
      html[data-js] .rv { opacity: 0; transform: translateY(18px); transition: opacity 700ms cubic-bezier(.2,.7,.2,1), transform 700ms cubic-bezier(.2,.7,.2,1); }
      html[data-js] .rv.is-in { opacity: 1; transform: none; }
      html[data-js] .rv .rv-item { opacity: 0; transform: translateY(12px); transition: opacity 600ms ease, transform 600ms ease; transition-delay: calc(var(--i, 0) * 90ms + 150ms); }
      html[data-js] .rv.is-in .rv-item { opacity: 1; transform: none; }

      /* buttons */
      .bk-btn { display: inline-flex; align-items: center; gap: 10px; padding: 16px 24px; border-radius: 999px; font-weight: 500; font-size: 15px; text-decoration: none; transition: transform 200ms ease, background 200ms ease, border-color 200ms ease; }
      .bk-btn:focus-visible { outline: 2px solid var(--green); outline-offset: 3px; }
      .bk-btn-primary { background: var(--ink); color: var(--paper); }
      .bk-btn-primary:hover { background: var(--green); transform: translateY(-1px); }
      .bk-btn-ghost { border: 1px solid rgba(26,24,21,0.2); color: var(--ink); }
      .bk-btn-ghost:hover { border-color: var(--ink); }
      .bk-dark .bk-btn-primary, .bk-cta .bk-btn-primary { background: var(--green); }
      .bk-dark .bk-btn-ghost, .bk-cta .bk-btn-ghost { border-color: rgba(246,242,232,0.3); color: var(--paper); }

      /* hero */
      .bk-hero { padding: 140px 0 72px; position: relative; overflow: hidden; }
      .bk-hero::after { content: ""; position: absolute; right: -240px; top: -160px; width: 760px; height: 760px; background: radial-gradient(circle, rgba(11,126,64,0.16), transparent 62%); filter: blur(30px); pointer-events: none; }
      .bk-hero .bk-wrap { display: grid; grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.2fr); grid-template-areas: "top visual" "bottom visual"; column-gap: 56px; align-items: end; position: relative; z-index: 1; }
      .bk-hero-top { grid-area: top; }
      .bk-hero-bottom { grid-area: bottom; align-self: start; }
      .bk-hero-visual { grid-area: visual; align-self: center; }
      @media (max-width: 960px) { .bk-hero { padding: 120px 0 56px; } .bk-hero .bk-wrap { grid-template-columns: minmax(0, 1fr); grid-template-areas: "top" "visual" "bottom"; } .bk-hero-visual { margin: 28px 0 8px; } }
      .bk-crumbs { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; margin: 0 0 22px; padding: 0; font-size: 13px; color: var(--muted); }
      .bk-crumbs li + li::before { content: "/"; margin-right: 8px; opacity: .5; }
      .bk-crumbs a { color: inherit; text-decoration: none; }
      .bk-crumbs a:hover { color: var(--green); }
      .bk-badge { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 999px; background: color-mix(in oklab, var(--cb-green) 12%, var(--cb-paper)); color: var(--green); font-size: 13px; font-weight: 500; margin-bottom: 20px; }
      .bk-badge::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: var(--green); }
      .bk-h1 { font-family: 'Fraunces', 'Times New Roman', serif; font-weight: 400; font-variation-settings: "opsz" 144, "SOFT" 50; font-size: clamp(40px, 4.4vw, 62px); line-height: 1; letter-spacing: -0.035em; margin: 0; }
      .bk-h1 em { display: block; font-style: italic; font-weight: 300; color: var(--green); }
      .bk-hero .bk-lede { font-size: 19px; }
      .bk-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; }
      .bk-facts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin-top: 36px; padding-top: 22px; border-top: 1px solid var(--rule); list-style: none; padding-left: 0; }
      @media (max-width: 560px) { .bk-facts { grid-template-columns: minmax(0, 1fr); } }
      .bk-facts li { display: flex; gap: 10px; align-items: flex-start; font-size: 14px; line-height: 1.4; font-weight: 500; }
      .bk-facts svg { width: 20px; height: 20px; color: var(--green); flex: none; }

      /* features grid */
      .bk-feat { display: grid; grid-template-columns: repeat(var(--cols, 3), minmax(0, 1fr)); border-top: 1px solid var(--rule); list-style: none; margin: 0; padding: 0; }
      @media (max-width: 900px) { .bk-feat { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      @media (max-width: 560px) { .bk-feat { grid-template-columns: minmax(0, 1fr); } }
      .bk-feat li { padding: 32px 28px 32px 0; border-bottom: 1px solid var(--rule); }
      .bk-feat-ic { width: 44px; height: 44px; border-radius: 12px; display: grid; place-items: center; background: color-mix(in oklab, var(--cb-green) 10%, var(--cb-paper)); color: var(--green); margin-bottom: 18px; }
      .bk-feat-ic svg { width: 22px; height: 22px; }
      .bk-feat h3, .bk-dark h3 { font-size: 19px; font-weight: 600; letter-spacing: -0.01em; margin: 0 0 8px; }
      .bk-feat p { margin: 0; font-size: 15px; line-height: 1.6; color: var(--muted); }

      /* dark panel */
      .bk-dark { background: var(--ink); color: var(--paper); border-radius: 28px; padding: 64px; position: relative; overflow: hidden; }
      .bk-dark::after { content: ""; position: absolute; left: -180px; bottom: -260px; width: 620px; height: 620px; background: radial-gradient(circle, rgba(11,126,64,0.35), transparent 60%); filter: blur(60px); pointer-events: none; }
      @media (max-width: 760px) { .bk-dark { padding: 40px 24px; border-radius: 22px; } }
      .bk-dark > * { position: relative; z-index: 1; }
      .bk-dark .bk-title em { color: var(--cb-green-soft); }
      .bk-dark .bk-lede { color: rgba(246,242,232,0.72); }
      .bk-dark-cols { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px; margin-top: 44px; list-style: none; padding: 0; }
      @media (max-width: 900px) { .bk-dark-cols { grid-template-columns: minmax(0, 1fr); } }
      .bk-dark-cols > li + li, .bk-dark-cols > div + div { border-left: 1px solid rgba(246,242,232,0.12); padding-left: 32px; }
      .bk-dark-cols.is-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      @media (max-width: 900px) { .bk-dark-cols.is-2 { grid-template-columns: minmax(0, 1fr); } }
      @media (max-width: 900px) { .bk-dark-cols > li + li, .bk-dark-cols > div + div { border-left: 0 !important; padding-left: 0 !important; } }
      .bk-dark-cols svg { width: 24px; height: 24px; color: var(--cb-green-soft); margin-bottom: 14px; }
      .bk-dark-cols p { margin: 0; font-size: 15px; line-height: 1.6; color: rgba(246,242,232,0.7); }

      /* split */
      .bk-split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 64px; align-items: center; }
      .bk-split.is-reverse > :first-child { order: 2; }
      @media (max-width: 900px) { .bk-split { grid-template-columns: minmax(0, 1fr); gap: 36px; } .bk-split.is-reverse > :first-child { order: 0; } }
      .bk-split p.bk-body { font-size: 17px; line-height: 1.7; color: rgba(26,24,21,0.8); margin: 18px 0 0; max-width: 58ch; }

      /* logos wall */
      .bk-logos { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; list-style: none; margin: 0; padding: 0; }
      .bk-logos li { height: 96px; border-radius: 18px; background: var(--cb-paper-2); border: 1px solid var(--rule); display: grid; place-items: center; padding: 0 20px; }
      .bk-logos img { max-height: 46px; max-width: 100%; mix-blend-mode: multiply; }
      .bk-logos img.tall { max-height: 72px; }
      .bk-logos .w { font-weight: 800; font-size: 24px; letter-spacing: 0.01em; }
      .bk-logos .mw { display: inline-flex; align-items: center; gap: 12px; font-weight: 800; font-size: 17px; line-height: 1; letter-spacing: -0.01em; }
      .bk-logos .mw img { max-height: 44px; }

      /* steps */
      .bk-steps { position: relative; display: grid; grid-template-columns: repeat(var(--n, 4), minmax(0, 1fr)); gap: 28px; list-style: none; margin: 0; padding: 36px 0 0; }
      @media (max-width: 900px) { .bk-steps { grid-template-columns: minmax(0, 1fr); padding: 0 0 0 30px; } }
      .bk-steps::before { content: ""; position: absolute; left: 0; right: 0; top: 7px; height: 2px; background: var(--rule); }
      .bk-steps::after { content: ""; position: absolute; left: 0; right: 0; top: 7px; height: 2px; background: var(--green); transform-origin: left; transform: scaleX(1); }
      html[data-js] .rv .bk-steps::after { transform: scaleX(0); transition: transform 1600ms cubic-bezier(.45,0,.25,1) 200ms; }
      html[data-js] .rv.is-in .bk-steps::after { transform: scaleX(1); }
      @media (max-width: 900px) {
        .bk-steps::before, .bk-steps::after { left: 7px; right: auto; top: 0; bottom: 0; width: 2px; height: auto; transform-origin: top; }
        html[data-js] .rv .bk-steps::after { transform: scaleY(0); }
        html[data-js] .rv.is-in .bk-steps::after { transform: scaleY(1); }
      }
      .bk-steps li { position: relative; }
      .bk-steps li::before { content: ""; position: absolute; top: -36px; left: 0; width: 16px; height: 16px; border-radius: 50%; background: var(--paper); border: 2px solid var(--green); box-sizing: border-box; }
      @media (max-width: 900px) { .bk-steps li::before { top: 4px; left: -30px; } }
      .bk-steps h3 { font-size: 19px; font-weight: 600; margin: 0 0 8px; letter-spacing: -0.01em; }
      .bk-steps p { margin: 0; font-size: 15px; line-height: 1.6; color: var(--muted); }

      /* timeline bars */
      .bk-bars { list-style: none; margin: 0; padding: 28px; display: grid; gap: 22px; background: var(--cb-paper-2); border: 1px solid var(--rule); border-radius: 24px; }
      .bk-bar-top { display: flex; justify-content: space-between; gap: 16px; font-size: 15px; margin-bottom: 10px; }
      .bk-bar-top b { font-weight: 600; }
      .bk-bar-top span { color: var(--muted); white-space: nowrap; }
      .bk-bar-track { position: relative; height: 12px; border-radius: 999px; background: rgba(26,24,21,0.06); }
      .bk-bar-fill { position: absolute; top: 0; bottom: 0; border-radius: 999px; background: var(--green); left: var(--from); width: var(--w); transform-origin: left; }
      html[data-js] .rv .bk-bar-fill { transform: scaleX(0); transition: transform 1100ms cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 180ms + 200ms); }
      html[data-js] .rv.is-in .bk-bar-fill { transform: scaleX(1); }
      .bk-bar-axis { display: flex; justify-content: space-between; font-size: 12px; color: var(--muted); margin-top: 4px; }

      /* statement */
      .bk-statement { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 48px; align-items: end; }
      @media (max-width: 900px) { .bk-statement { grid-template-columns: minmax(0, 1fr); } }
      .bk-statement .bk-big { font-family: 'Fraunces', serif; font-weight: 400; font-size: clamp(56px, 8vw, 112px); line-height: .9; letter-spacing: -0.045em; margin: 0; }
      .bk-big em { font-style: italic; font-weight: 300; color: var(--cb-green-soft); }
      .bk-statement p { margin: 0 0 24px; font-size: 17px; line-height: 1.65; color: rgba(246,242,232,0.75); max-width: 50ch; }

      /* chips */
      .bk-chips { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; margin: 0; padding: 0; }
      .bk-chips a { display: inline-block; padding: 9px 14px; border-radius: 999px; border: 1px solid var(--rule); background: var(--paper); color: var(--ink); text-decoration: none; font-size: 14px; transition: border-color 160ms ease, color 160ms ease; }
      .bk-chips a:hover { border-color: var(--green); color: var(--green); }
      .bk-chips a:focus-visible { outline: 2px solid var(--green); outline-offset: 2px; }
      .bk-prov { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 28px 36px; }
      @media (max-width: 900px) { .bk-prov { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      @media (max-width: 520px) { .bk-prov { grid-template-columns: minmax(0, 1fr); } }
      .bk-prov h3 { font-size: 13px; font-weight: 600; color: var(--muted); margin: 0 0 10px; }

      /* faq */
      .bk-faq { border-top: 1px solid var(--rule); }
      .bk-faq details { border-bottom: 1px solid var(--rule); }
      .bk-faq summary { cursor: pointer; list-style: none; padding: 22px 0; font-size: 19px; font-weight: 500; display: flex; justify-content: space-between; gap: 16px; }
      .bk-faq summary::-webkit-details-marker { display: none; }
      .bk-faq summary::after { content: "+"; color: var(--green); font-size: 24px; line-height: 1; transition: transform 200ms ease; }
      .bk-faq details[open] summary::after { transform: rotate(45deg); }
      .bk-faq summary:focus-visible { outline: 2px solid var(--green); outline-offset: 4px; }
      .bk-faq p { margin: 0 0 22px; font-size: 16px; line-height: 1.65; color: var(--muted); max-width: 70ch; }

      /* related + cta */
      .bk-related { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; list-style: none; margin: 0; padding: 0; }
      @media (max-width: 760px) { .bk-related { grid-template-columns: minmax(0, 1fr); } }
      .bk-related a { display: flex; justify-content: space-between; align-items: center; padding: 24px; border-radius: 18px; background: var(--cb-paper-2); border: 1px solid var(--rule); color: var(--ink); text-decoration: none; font-family: 'Fraunces', serif; font-size: 22px; transition: border-color 200ms ease, transform 200ms ease; }
      .bk-related a::after { content: "→"; font-family: 'Geist', sans-serif; color: var(--green); }
      .bk-related a:hover { border-color: var(--green); transform: translateY(-2px); }
      .bk-related a:focus-visible { outline: 2px solid var(--green); outline-offset: 3px; }
      .bk-cta { background: var(--ink); color: var(--paper); border-radius: 28px; padding: 64px; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 32px; align-items: center; position: relative; overflow: hidden; }
      .bk-cta::after { content: ""; position: absolute; right: -200px; top: -240px; width: 600px; height: 600px; background: radial-gradient(circle, rgba(11,126,64,0.35), transparent 60%); filter: blur(60px); pointer-events: none; }
      .bk-cta > * { position: relative; z-index: 1; }
      @media (max-width: 900px) { .bk-cta { grid-template-columns: minmax(0, 1fr); padding: 40px 24px; border-radius: 22px; } }
      .bk-cta .bk-lede { color: rgba(246,242,232,0.72); }
      .bk-cta .bk-title em { color: var(--cb-green-soft); }

      /* telefoon: minder witruimte, kortere blokken, visuals schermbreed */
      @media (max-width: 760px) {
        .bk-hero { padding: 96px 0 40px; }
        .bk-h1 { font-size: 38px; }
        .bk-hero .bk-lede { font-size: 17px; margin-top: 4px; }
        .bk-hero-visual {
          margin: 24px -20px 8px; padding: 22px 14px 26px;
          background: linear-gradient(180deg, color-mix(in oklab, var(--cb-green) 10%, transparent), color-mix(in oklab, var(--cb-green) 20%, transparent));
          border-top: 1px solid color-mix(in oklab, var(--cb-green) 22%, transparent);
          border-bottom: 1px solid color-mix(in oklab, var(--cb-green) 22%, transparent);
        }
        .bk-actions { margin-top: 22px; }
        .bk-btn { padding: 14px 20px; }
        .bk-facts { margin-top: 24px; gap: 10px; }
        .bk-sec { padding: 56px 0; }
        .bk-sec + .bk-sec { padding-top: 8px; }
        .bk-head { margin-bottom: 28px; }
        .bk-title { font-size: 32px; }
        .bk-lede { font-size: 16px; margin-top: 12px; }
        .bk-feat { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; column-gap: 16px; }
        .bk-feat li { padding: 22px 0; }
        .bk-feat-ic { width: 38px; height: 38px; margin-bottom: 12px; }
        .bk-feat h3 { font-size: 16px; }
        .bk-feat p { display: none; }
        .bk-feat li { padding: 20px 0; }
        .bk-dark { padding: 32px 22px; }
        .bk-dark-cols { margin-top: 28px; gap: 22px; }
        .bk-dark-cols p { font-size: 14px; }
        .bk-steps { gap: 20px; }
        .bk-steps p { font-size: 14px; }
        .bk-split p.bk-body { font-size: 16px; }
        .bk-statement p { font-size: 16px; }
        .bk-related { display: none; }
        .bk-sec nav[aria-label] > p.bk-lede { display: none; }
        .bk-cta { padding: 32px 22px; }
        .bk-faq summary { font-size: 17px; padding: 18px 0; }
      }

      @media (prefers-reduced-motion: reduce) {
        html[data-js] .rv, html[data-js] .rv .rv-item, html[data-js] .rv .bk-bar-fill, html[data-js] .rv .bk-steps::after { opacity: 1 !important; transform: none !important; transition: none !important; }
        .bk-btn-primary:hover, .bk-related a:hover { transform: none; }
      }
    `}</style>
  );
}

export function BlockHero({ crumbs, badge, title, titleEm, lede, primary, secondary, facts = [], visual }) {
  return (
    <section className="bk-hero">
      <div className="bk-wrap">
        <div className="bk-hero-top">
          {crumbs && (
            <nav aria-label="Breadcrumb">
              <ol className="bk-crumbs">
                {crumbs.map((c, i) => <li key={c.path}>{i < crumbs.length - 1 ? <Link to={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}</li>)}
              </ol>
            </nav>
          )}
          {badge && <div className="bk-badge">{badge}</div>}
          <h1 className="bk-h1">{title}{titleEm && <em>{titleEm}</em>}</h1>
        </div>
        {visual && <div className="bk-hero-visual">{visual}</div>}
        <div className="bk-hero-bottom">
          {lede && <p className="bk-lede">{lede}</p>}
          <div className="bk-actions">
            {primary && <CtaLink to={primary.to}>{primary.label}</CtaLink>}
            {secondary && <CtaLink to={secondary.to} variant="ghost">{secondary.label}</CtaLink>}
          </div>
          {facts.length > 0 && (
            <ul className="bk-facts">{facts.map((f) => <li key={f.label}><Icon name={f.icon} />{f.label}</li>)}</ul>
          )}
        </div>
      </div>
    </section>
  );
}

export function BlockFeatures({ title, titleEm, lede, items }) {
  const ref = useReveal();
  return (
    <section className="bk-sec">
      <div className="bk-wrap rv" ref={ref}>
        <div className="bk-head"><Title title={title} titleEm={titleEm} />{lede && <p className="bk-lede">{lede}</p>}</div>
        <ul className="bk-feat" style={{ '--cols': items.length === 4 ? 2 : 3 }}>
          {items.map((it, i) => (
            <li key={it.title} className="rv-item" style={{ '--i': i }}>
              <div className="bk-feat-ic"><Icon name={it.icon} /></div>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function BlockDark({ title, titleEm, lede, cols = [], children }) {
  const ref = useReveal();
  return (
    <section className="bk-sec">
      <div className="bk-wrap">
        <div className="bk-dark rv" ref={ref}>
          <Title title={title} titleEm={titleEm} />
          {lede && <p className="bk-lede">{lede}</p>}
          {cols.length > 0 && (
            <ul className="bk-dark-cols">
              {cols.map((c, i) => <li key={c.title} className="rv-item" style={{ '--i': i }}><Icon name={c.icon} /><h3>{c.title}</h3><p>{c.text}</p></li>)}
            </ul>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}

export function BlockSplit({ title, titleEm, lede, body = [], visual, reverse = false, children, id }) {
  const ref = useReveal();
  return (
    <section className="bk-sec" id={id}>
      <div className={`bk-wrap bk-split rv${reverse ? ' is-reverse' : ''}`} ref={ref}>
        <div>
          <Title title={title} titleEm={titleEm} />
          {lede && <p className="bk-lede">{lede}</p>}
          {body.map((p) => <p key={p} className="bk-body">{p}</p>)}
          {children}
        </div>
        <div className="rv-item">{visual}</div>
      </div>
    </section>
  );
}

export function BlockSteps({ title, titleEm, lede, steps }) {
  const ref = useReveal();
  return (
    <section className="bk-sec">
      <div className="bk-wrap rv" ref={ref}>
        <div className="bk-head"><Title title={title} titleEm={titleEm} />{lede && <p className="bk-lede">{lede}</p>}</div>
        <ol className="bk-steps" style={{ '--n': steps.length }}>
          {steps.map((s, i) => <li key={s.title} className="rv-item" style={{ '--i': i + 1 }}><h3>{s.title}</h3><p>{s.text}</p></li>)}
        </ol>
      </div>
    </section>
  );
}

/** Horizontal bars on a week axis; each bar spans from..to weeks. */
export function Bars({ bars, max, axisLabel }) {
  return (
    <div>
      <ul className="bk-bars">
        {bars.map((b, i) => (
          <li key={b.label}>
            <div className="bk-bar-top"><b>{b.label}</b><span>{b.value}</span></div>
            <div className="bk-bar-track" role="img" aria-label={`${b.label}: ${b.value}`}>
              <div className="bk-bar-fill" style={{ '--from': `${(b.from / max) * 100}%`, '--w': `${((b.to - b.from) / max) * 100}%`, '--i': i }} />
            </div>
          </li>
        ))}
        <li aria-hidden="true"><div className="bk-bar-axis"><span>0</span><span>{axisLabel}</span></div></li>
      </ul>
    </div>
  );
}

export function LogoWall({ logos }) {
  return (
    <ul className="bk-logos">
      {logos.map((l) => (
        <li key={l.name}>
          {l.word
            ? <span className="mw"><img src={l.src} alt="" loading="lazy" />{l.word}</span>
            : l.src ? <img src={l.src} alt={l.name} loading="lazy" className={l.tall ? 'tall' : undefined} /> : <span className="w">{l.name.toUpperCase()}</span>}
        </li>
      ))}
    </ul>
  );
}

export function BlockStatement({ big, bigEm, title, text, actions = [] }) {
  const ref = useReveal();
  return (
    <section className="bk-sec">
      <div className="bk-wrap">
        <div className="bk-dark rv" ref={ref}>
          <div className="bk-statement">
            <div>
              <h2 className="bk-title" style={{ marginBottom: 20, fontSize: 'clamp(22px, 2vw, 26px)', fontFamily: 'Geist, sans-serif', fontWeight: 600, letterSpacing: '-0.01em' }}>{title}</h2>
              <p className="bk-big rv-item">{big}{bigEm && <> <em>{bigEm}</em></>}</p>
            </div>
            <div>
              <p>{text}</p>
              <div className="bk-actions" style={{ marginTop: 0 }}>
                {actions.map((a, i) => <CtaLink key={a.to} to={a.to} variant={i ? 'ghost' : 'primary'}>{a.label}</CtaLink>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BlockFaq({ title, items }) {
  const ref = useReveal();
  return (
    <section className="bk-sec">
      <div className="bk-wrap bk-split rv" ref={ref} style={{ alignItems: 'start' }}>
        <Title title={title} />
        <div className="bk-faq">
          {items.map((f) => <details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}
        </div>
      </div>
    </section>
  );
}

export function BlockClosing({ relatedTitle, related = [], ctaTitle, ctaTitleEm, ctaText, actions }) {
  const ref = useReveal();
  return (
    <section className="bk-sec" style={{ paddingBottom: 120 }}>
      <div className="bk-wrap rv" ref={ref}>
        {related.length > 0 && (
          <nav aria-label={relatedTitle} style={{ marginBottom: 40 }}>
            <p className="bk-lede" style={{ margin: '0 0 14px', fontSize: 14 }}>{relatedTitle}</p>
            <ul className="bk-related">{related.map((r) => <li key={r.to}><Link to={r.to}>{r.label}</Link></li>)}</ul>
          </nav>
        )}
        <div className="bk-cta">
          <div><Title title={ctaTitle} titleEm={ctaTitleEm} /><p className="bk-lede">{ctaText}</p></div>
          <div className="bk-actions" style={{ marginTop: 0 }}>
            {actions.map((a, i) => <CtaLink key={a.to} to={a.to} variant={i ? 'ghost' : 'primary'}>{a.label}</CtaLink>)}
          </div>
        </div>
      </div>
    </section>
  );
}

const CLOSING = {
  nl: { relatedTitle: 'Verder lezen', ctaTitle: 'Benieuwd wat', ctaTitleEm: 'het kost?', ctaText: 'Vertel kort wat je nodig hebt. Je krijgt binnen 24 uur een eerlijke reactie met een vaste prijs per fase. Geen verplichtingen.', wa: 'Via WhatsApp', mail: 'Via e-mail', waIntro: 'Beste Lucas, ik wil graag een vrijblijvende offerte aanvragen.', mailSubject: 'Offerteaanvraag', home: 'Home', quote: 'Vraag een offerte aan' },
  en: { relatedTitle: 'Read more', ctaTitle: 'Curious what', ctaTitleEm: 'it costs?', ctaText: 'Tell me briefly what you need. You get an honest reply with a fixed price per phase within 24 hours. No obligations.', wa: 'Via WhatsApp', mail: 'Via email', waIntro: 'Hi Lucas, I would like to request a free quote.', mailSubject: 'Quote request', home: 'Home', quote: 'Request a quote' },
};
export const closingCopy = (lang) => CLOSING[lang] ?? CLOSING.nl;

/** Standard closing: related links plus the quote panel with WhatsApp and email. */
export function StandardClosing({ lang, related, whatsappLink, mailLink }) {
  const c = closingCopy(lang);
  return (
    <BlockClosing
      relatedTitle={c.relatedTitle}
      related={related}
      ctaTitle={c.ctaTitle}
      ctaTitleEm={c.ctaTitleEm}
      ctaText={c.ctaText}
      actions={[{ label: c.wa, to: whatsappLink(c.waIntro) }, { label: c.mail, to: mailLink(c.mailSubject) }]}
    />
  );
}
