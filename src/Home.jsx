import { Link } from 'react-router-dom';
import Seo from './components/Seo.jsx';
import { organizationSchema, websiteSchema, personSchema } from './utils/seoSchemas.js';
import ContactForm, { WhatsAppIcon, MailIcon } from './components/ContactForm';
import FAQSection from './components/FAQSection';
import ClientSlider from './components/ClientSlider';
import DesignAnimation from './components/DesignAnimation';
import { ShieldCheckIcon, ClockIcon, CurrencyEuroIcon, UserIcon } from '@heroicons/react/24/outline';

const PROMISE_ICONS = [ShieldCheckIcon, ClockIcon, CurrencyEuroIcon, UserIcon];
import lucasPhoto from './assets/lucas.png';
import { useI18n, CONTACT, whatsappLink, mailLink } from './i18n.jsx';

export default function Home() {
  const { T } = useI18n();

  const waHref = whatsappLink(T.form.waIntro);
  const mailHref = mailLink(T.form.mailSubject);

  return (
    <>
      <Seo
        title="Website laten maken | Maatwerk websites | ClearBuildIT"
        description="ClearBuildIT ontwerpt en bouwt maatwerk websites voor bedrijven in heel Nederland. Snel, goed vindbaar, zonder templates en met een vaste prijs per fase."
        path="/"
        jsonLd={[organizationSchema, websiteSchema, personSchema]}
      />

    <main className="min-h-screen scroll-smooth" style={{ background: '#F6F2E8' }}>
      <style>{`
        /* ─────────────────────────── tokens + shared ─────────────────────────── */
        .cb-hero, .cb-sec {
          --paper: #F6F2E8;
          --ink: #1A1815;
          --accent: #0B7E40;
          --wa: var(--cb-green);
          --rule: rgba(26,24,21,0.14);
          --muted: rgba(26,24,21,0.58);
          font-family: 'Geist', system-ui, sans-serif;
          color: var(--ink);
          position: relative;
          overflow-x: clip;
        }
        .cb-grain::before {
          content: ""; position: absolute; inset: 0; pointer-events: none;
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.1 0 0 0 0 0.09 0 0 0 0 0.08 0 0 0 0.22 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
          opacity: .28; mix-blend-mode: multiply;
        }
        .cb-sec-paper { background: var(--paper); }
        .cb-sec-tint { background: var(--cb-paper-2); }
        .cb-sec-ink { background: var(--ink); color: var(--paper); }
        .cb-sec-ink.cb-grain::before {
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.95 0 0 0 0 0.95 0 0 0 0 0.9 0 0 0 0.05 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
          opacity: .5; mix-blend-mode: screen;
        }
        .cb-wrap { max-width: 1240px; margin: 0 auto; padding: 0 32px; width: 100%; position: relative; z-index: 1; }
        .cb-sec-wrap { max-width: 1240px; margin: 0 auto; padding: 120px 32px; position: relative; z-index: 1; }
        @media (max-width: 760px) { .cb-sec-wrap { padding: 88px 22px; } .cb-wrap { padding: 0 22px; } }

        .cb-mono {
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 11px; font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase;
        }
        .cb-serif {
          font-family: 'Fraunces', 'Times New Roman', serif;
          font-weight: 400;
          font-variation-settings: "opsz" 144, "SOFT" 50;
          letter-spacing: -0.035em;
        }
        .cb-serif em {
          font-style: italic; font-weight: 300; color: var(--accent);
          font-variation-settings: "opsz" 144, "SOFT" 100;
          letter-spacing: -0.02em;
        }

        /* Buttons */
        .cb-btn {
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 12px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase;
          text-decoration: none; cursor: pointer;
          padding: 18px 28px;
          display: inline-flex; align-items: center; gap: 12px;
          border-radius: 999px;
          transition: background 200ms ease, border-color 200ms ease, color 200ms ease, transform 200ms ease;
        }
        .cb-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
        .cb-btn-primary { background: var(--ink); color: var(--paper); border: 1px solid var(--ink); }
        .cb-btn-primary:hover { background: var(--accent); border-color: var(--accent); transform: translateY(-1px); }
        .cb-btn-primary .arr { transition: transform 200ms ease; }
        .cb-btn-primary:hover .arr { transform: translateX(4px); }
        .cb-btn-ghost { color: var(--ink); border: 1px solid var(--rule); background: transparent; padding: 14px 20px; }
        .cb-btn-ghost:hover { border-color: var(--ink); }
        .cb-btn-ghost svg { color: var(--accent); }
        .cb-btn-ghost.wa:hover { border-color: var(--wa); }
        .cb-btn-ghost.wa svg { color: var(--cb-green); }
        .cb-sec-ink .cb-btn-primary { background: var(--paper); color: var(--ink); border-color: var(--paper); }
        .cb-sec-ink .cb-btn-primary:hover { background: var(--accent); border-color: var(--accent); color: var(--paper); }

        /* Section header pattern */
        .cb-sec-head { margin-bottom: 80px; }
        @media (max-width: 900px) { .cb-sec-head { margin-bottom: 56px; } }
        .cb-sec-title {
          font-size: clamp(42px, 6.6vw, 92px);
          line-height: 0.96; margin: 0; max-width: 16ch;
        }
        .cb-sec-ink .cb-sec-title em { color: var(--cb-green-soft); }
        .cb-sec-lede {
          margin-top: 24px;
          font-size: 17px; line-height: 1.6;
          color: rgba(26,24,21,0.72);
          max-width: 46ch; letter-spacing: -0.005em;
        }
        .cb-sec-ink .cb-sec-lede { color: rgba(246,242,232,0.74); }

        /* ─────────────────────────── 01 hero ─────────────────────────── */
        .cb-hero {
          background: var(--paper);
          overflow: hidden;
          padding: 72px 0 0;
        }
        .cb-hero::after {
          content: "";
          position: absolute; right: -220px; top: -120px;
          width: 720px; height: 720px;
          background: radial-gradient(circle, rgba(11,126,64,0.20), transparent 60%);
          pointer-events: none; filter: blur(40px);
        }
        .cb-hero-grid {
          display: grid; grid-template-columns: minmax(0, 0.96fr) minmax(0, 1.24fr);
          grid-template-areas: "top visual" "bottom visual";
          column-gap: 48px; align-items: end;
        }
        .cb-hero-top { grid-area: top; }
        .cb-hero-bottom { grid-area: bottom; align-self: start; }
        .cb-hero-grid > .cb-hero-visual { grid-area: visual; align-self: center; }
        .cb-only-mobile { display: none; }
        @media (max-width: 960px) { .cb-hero-grid { grid-template-columns: 1fr; gap: 48px; } }

        .cb-eyebrow {
          color: var(--muted);
          display: flex; align-items: center; gap: 14px;
          margin-bottom: 40px;
        }
        .cb-eyebrow .dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 0 4px rgba(11,126,64,0.15);
          animation: cb-pulse 2.4s ease-in-out infinite;
        }
        .cb-eyebrow .rule { flex: 0 0 48px; height: 1px; background: var(--rule); }
        @keyframes cb-pulse {
          0%, 100% { box-shadow: 0 0 0 4px rgba(11,126,64,0.15); }
          50% { box-shadow: 0 0 0 8px rgba(11,126,64,0.05); }
        }

        .cb-h1 {
          font-size: clamp(40px, 4.4vw, 60px);
          line-height: 1.04; margin: 0;
          letter-spacing: -0.025em;
          text-wrap: balance;
        }
        .cb-h1 em { display: inline-block; }
        .cb-hero-intro {
          margin: 36px 0 0;
          font-size: 18px; line-height: 1.6;
          color: rgba(26,24,21,0.78);
          max-width: 46ch; letter-spacing: -0.005em;
        }
        .cb-hero-ctas { margin-top: 36px; display: grid; gap: 16px; }
        .cb-hero-direct {
          display: flex; flex-wrap: wrap; align-items: center; gap: 10px;
        }
        .cb-hero-direct .or { color: var(--muted); margin-right: 4px; }
        @media (max-width: 560px) {
          .cb-hero-ctas .cb-btn-primary { width: 100%; justify-content: space-between; }
          .cb-hero-direct { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
          .cb-hero-direct .or { grid-column: 1 / -1; margin: 4px 0 -2px; }
          .cb-hero-direct .cb-btn { justify-content: center; }
        }

        /* Hero visual: the build animation */
        .cb-hero-visual { position: relative; padding-top: 22px; }
        @media (min-width: 1200px) { .cb-hero-visual { margin-right: -64px; } }

        /* Promises strip */
        .cb-promises {
          margin-top: 88px;
          border-top: 1px solid var(--rule);
          display: grid; grid-template-columns: repeat(4, 1fr);
        }
        @media (max-width: 900px) { .cb-promises { grid-template-columns: repeat(2, 1fr); } }
        .cb-promise { padding: 28px 24px 34px 0; position: relative; }
        .cb-promise + .cb-promise { padding-left: 24px; }
        .cb-promise + .cb-promise::before {
          content: ""; position: absolute; left: 0; top: 24px; bottom: 30px; width: 1px; background: var(--rule);
        }
        @media (max-width: 900px) {
          .cb-promise:nth-child(3) { padding-left: 0; }
          .cb-promise:nth-child(3)::before { display: none; }
          .cb-promise:nth-child(-n+2) { border-bottom: 1px solid var(--rule); }
        }
        .cb-promise .k {
          font-family: 'Fraunces', 'Times New Roman', serif;
          font-variation-settings: "opsz" 144, "SOFT" 50;
          font-size: 30px; letter-spacing: -0.025em; line-height: 1;
          color: var(--ink);
        }
        .cb-promise .ic {
          display: inline-flex; align-items: center; justify-content: center;
          width: 40px; height: 40px; border-radius: 12px; margin-bottom: 16px;
          background: color-mix(in oklab, var(--cb-green) 12%, transparent); color: var(--cb-green);
        }
        .cb-promise .ic svg { width: 22px; height: 22px; }
        .cb-promise .v { margin-top: 10px; font-size: 14px; color: rgba(26,24,21,0.68); line-height: 1.5; max-width: 22ch; }

        @keyframes cb-rise {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .cb-rise { animation: cb-rise 900ms cubic-bezier(.2,.7,.2,1) both; }
        .cb-rise-2 { animation-delay: 120ms; }
        .cb-rise-3 { animation-delay: 240ms; }
        .cb-rise-4 { animation-delay: 360ms; }
        .cb-rise-5 { animation-delay: 500ms; }

        /* over mij (kort) */
        .cb-about-copy p {
          font-size: 18px; line-height: 1.7;
          color: rgba(26,24,21,0.8);
          letter-spacing: -0.005em;
          margin: 0 0 22px; max-width: 58ch;
        }
        .cb-about-compact { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: 72px; align-items: center; }
        @media (max-width: 960px) { .cb-about-compact { grid-template-columns: minmax(0, 1fr); gap: 40px; } }
        .cb-about-pic { position: relative; margin: 0; max-width: 440px; }
        .cb-about-pic img { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: center 20%; border-radius: 28px; background: var(--ink); box-shadow: 0 40px 80px -40px rgba(26,24,21,0.55); }
        .cb-about-pic figcaption { position: absolute; left: 16px; right: 16px; bottom: 18px; padding: 16px 20px; border-radius: 18px; background: var(--paper); border: 1px solid var(--rule);
          font-style: italic; font-weight: 400; font-size: 20px; line-height: 1.4; letter-spacing: 0; font-variation-settings: "opsz" 24, "SOFT" 0; color: var(--ink); box-shadow: 0 24px 48px -28px rgba(26,24,21,0.5); }
        /* ─────────────────────────── 03 diensten ─────────────────────────── */
        .cb-serv { border-top: 1px solid var(--rule); }
        .cb-serv-row {
          display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1.7fr) 200px;
          gap: 32px; align-items: center;
          padding: 32px 0;
          border-bottom: 1px solid var(--rule);
          position: relative;
          text-decoration: none; color: inherit;
          transition: padding 280ms cubic-bezier(.2,.7,.2,1);
        }
        @media (max-width: 820px) {
          .cb-serv-row { grid-template-columns: 1fr; gap: 10px; padding: 24px 0; }
        }
        .cb-serv-row::before {
          content: ""; position: absolute; left: -32px; right: -32px; top: 0; bottom: 0;
          background: var(--accent); opacity: 0; transition: opacity 280ms ease; z-index: -1;
        }
        .cb-serv-row:hover, .cb-serv-row:focus-visible { padding-left: 24px; padding-right: 24px; color: var(--paper); outline: none; }
        .cb-serv-row:hover::before, .cb-serv-row:focus-visible::before { opacity: 1; }
        .cb-serv-row:hover .desc { color: rgba(246,242,232,0.92); }
        .cb-serv-row:hover .arr { color: inherit; transform: translateX(6px); }
        .cb-serv-title { font-size: clamp(24px, 3.2vw, 40px); font-weight: 500; letter-spacing: -0.03em; line-height: 1.1; }
        .cb-serv-row .desc { font-size: 15px; line-height: 1.55; color: rgba(26,24,21,0.68); letter-spacing: -0.005em; max-width: 52ch; transition: color 220ms ease; }
        .cb-serv-row .arr {
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted);
          transition: color 240ms ease, transform 240ms ease; display: inline-flex; align-items: center; gap: 8px; white-space: nowrap;
          justify-self: end;
        }
        @media (max-width: 820px) { .cb-serv-row .arr { justify-self: start; } }
        .cb-serv-row .arr .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); }
        .cb-serv-row:hover .arr .dot { background: var(--paper); }

        /* ─────────────────────────── 04 offerte ─────────────────────────── */
        .cb-offerte::after {
          content: ""; position: absolute; left: -240px; bottom: -200px;
          width: 700px; height: 700px;
          background: radial-gradient(circle, rgba(11,126,64,0.32), transparent 60%);
          filter: blur(80px); pointer-events: none;
        }
        .cb-avail {
          display: inline-flex; align-items: center; gap: 10px;
          color: rgba(246,242,232,0.6);
        }
        .cb-avail .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--cb-green-soft); box-shadow: 0 0 0 4px color-mix(in oklab, var(--cb-green-soft) 15%, transparent); animation: cb-pulse 2.4s ease-in-out infinite; }
        .cb-offerte-grid {
          display: grid; grid-template-columns: 1fr 1.15fr; gap: 64px; align-items: start;
        }
        @media (max-width: 960px) { .cb-offerte-grid { grid-template-columns: 1fr; gap: 48px; } }
        .cb-offerte-left { position: sticky; top: 100px; }
        @media (max-width: 960px) { .cb-offerte-left { position: static; } }

        .cb-channels-label { color: rgba(246,242,232,0.55); margin-bottom: 14px; }
        .cb-channels { display: grid; gap: 12px; }
        .cb-channel-card {
          display: grid; grid-template-columns: 48px 1fr auto; gap: 18px; align-items: center;
          padding: 20px 22px;
          border: 1px solid rgba(246,242,232,0.16);
          border-radius: 20px;
          text-decoration: none; color: var(--paper);
          background: rgba(246,242,232,0.03);
          transition: border-color 220ms ease, background 220ms ease, transform 220ms ease;
        }
        .cb-channel-card:hover { border-color: rgba(246,242,232,0.4); background: rgba(246,242,232,0.06); transform: translateY(-2px); }
        .cb-channel-card:focus-visible { outline: 2px solid var(--cb-green-soft); outline-offset: 3px; }
        .cb-channel-card .ic {
          width: 48px; height: 48px; border-radius: 14px;
          display: inline-flex; align-items: center; justify-content: center;
          background: rgba(246,242,232,0.08); color: var(--paper);
        }
        .cb-channel-card.wa .ic { background: color-mix(in oklab, var(--cb-green-soft) 16%, transparent); color: var(--cb-green-soft); }
        .cb-channel-card .t { font-size: 18px; font-weight: 500; letter-spacing: -0.015em; }
        .cb-channel-card .d { font-size: 14px; color: rgba(246,242,232,0.62); line-height: 1.45; margin-top: 4px; }
        .cb-channel-card .val { font-family: 'Geist Mono', ui-monospace, monospace; font-size: 12px; color: rgba(246,242,232,0.55); margin-top: 6px; }
        .cb-channel-card .go {
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--cb-green-soft); white-space: nowrap;
          display: inline-flex; align-items: center; gap: 8px;
        }
        .cb-channel-card .go .arr { transition: transform 200ms ease; }
        .cb-channel-card:hover .go .arr { transform: translateX(4px); }
        @media (max-width: 520px) {
          .cb-channel-card { grid-template-columns: 44px 1fr; }
          .cb-channel-card .go { grid-column: 2; }
        }

        .cb-next { margin-top: 40px; padding-top: 28px; border-top: 1px solid rgba(246,242,232,0.14); }
        .cb-next-label { color: rgba(246,242,232,0.55); margin-bottom: 16px; }
        .cb-next ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; counter-reset: step; }
        .cb-next li {
          display: grid; grid-template-columns: 28px 1fr; gap: 14px; align-items: baseline;
          font-size: 15px; color: rgba(246,242,232,0.8); line-height: 1.5;
        }
        .cb-next li::before {
          counter-increment: step; content: counter(step, decimal-leading-zero);
          font-family: 'Geist Mono', ui-monospace, monospace; font-size: 11px; color: var(--cb-green-soft); letter-spacing: 0.1em;
        }
        .cb-offerte-meta {
          margin-top: 32px; padding-top: 24px; border-top: 1px solid rgba(246,242,232,0.14);
          display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px 24px;
        }
        @media (max-width: 520px) { .cb-offerte-meta { grid-template-columns: 1fr; } }
        .cb-offerte-meta .k { color: rgba(246,242,232,0.45); margin-bottom: 3px; }
        .cb-offerte-meta .v { font-size: 14px; color: rgba(246,242,232,0.85); }

        .cb-offerte-form {
          background: var(--paper); color: var(--ink);
          border-radius: 28px; padding: 32px;
          box-shadow: 0 40px 80px -40px rgba(0,0,0,0.6);
        }
        @media (max-width: 520px) { .cb-offerte-form { padding: 24px 20px; border-radius: 22px; } }
        .cb-offerte-form .cb-form-label {
          color: var(--muted); margin-bottom: 24px;
          display: flex; align-items: center; gap: 10px;
        }
        .cb-offerte-form .cb-form-label::after { content: ""; flex: 1; height: 1px; background: var(--rule); }

        /* ─────────────────────────── 05 proces ─────────────────────────── */
        .cb-proc-grid { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--rule); }
        @media (max-width: 900px) { .cb-proc-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 560px) { .cb-proc-grid { grid-template-columns: 1fr; } }
        .cb-proc-step { padding: 40px 48px 48px 0; position: relative; }
        @media (max-width: 900px) { .cb-proc-step:nth-child(-n+2) { border-bottom: 1px solid var(--rule); } }
        @media (max-width: 560px) {
          .cb-proc-step { border-bottom: 1px solid var(--rule); }
          .cb-proc-step:last-child { border-bottom: none; }
        }
        .cb-proc-step::before { content: ""; position: absolute; top: -4px; left: 0; width: 8px; height: 8px; border-radius: 50%; background: var(--accent); }
        .cb-proc-num {
          font-weight: 400; font-size: 72px; line-height: 1; letter-spacing: -0.06em;
          color: rgba(26,24,21,0.05); -webkit-text-stroke: 1px rgba(26,24,21,0.28);
          margin-bottom: 56px; font-variant-numeric: tabular-nums;
        }
        .cb-proc-title { font-size: 22px; font-weight: 500; letter-spacing: -0.02em; margin: 0 0 14px; color: var(--ink); }
        .cb-proc-desc { font-size: 14px; line-height: 1.55; color: rgba(26,24,21,0.68); letter-spacing: -0.005em; max-width: 28ch; }
        .cb-proc-foot {
          margin-top: 80px; padding-top: 32px; border-top: 1px solid var(--rule);
          display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap;
        }
        .cb-proc-foot-text { color: var(--muted); line-height: 1.8; }
        .cb-more-row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }

        /* ─────────── telefoon: kop, visual, korte tekst; details op de vervolgpagina's ─────────── */
        @media (max-width: 760px) {
          .cb-hero { padding-top: 40px; }
          .cb-hero-grid { grid-template-columns: minmax(0, 1fr); grid-template-areas: "top" "visual" "bottom"; row-gap: 0; }
          .cb-eyebrow { margin-bottom: 18px; }
          .cb-h1 { font-size: 40px; }
          .cb-hero-grid > .cb-hero-visual { margin: 24px -22px 0; padding-top: 0; }
          .cb-only-desktop { display: none; }
          .cb-only-mobile { display: inline; }
          .cb-hero-intro { margin-top: 24px; font-size: 17px; }
          .cb-hero-ctas { margin-top: 24px; }
          .cb-hero-direct .or { display: none; }
          .cb-hero-ctas .cb-btn-primary { font-size: 11px; letter-spacing: 0.05em; padding: 18px 20px; white-space: nowrap; }
          .cb-promises { margin-top: 36px; }
          .cb-promise { padding: 16px 10px 16px 0; display: flex; align-items: center; gap: 12px; }
          .cb-promise + .cb-promise::before { top: 14px; bottom: 14px; }
          .cb-promise .ic { width: 36px; height: 36px; border-radius: 10px; margin: 0; flex: none; }
          .cb-promise .ic svg { width: 20px; height: 20px; }
          .cb-promise .k { font-size: 20px; }
          .cb-promise .v { display: none; }

          .cb-sec-wrap { padding: 64px 22px; }
          .cb-sec-head { margin-bottom: 28px; }
          .cb-sec-title { font-size: 36px; }
          .cb-sec-lede { font-size: 16px; margin-top: 14px; }

          .cb-serv-row { grid-template-columns: minmax(0, 1fr) auto; padding: 22px 0; align-items: center; }
          .cb-serv-row .desc { display: none; }
          .cb-serv-row .arr { justify-self: end; }
          .cb-serv-title { font-size: 24px; }

          .cb-about-compact { gap: 28px; }
          .cb-about-pic { max-width: none; }
          .cb-about-copy p:first-child { display: none; }

          .cb-proc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .cb-proc-step { padding: 22px 12px 22px 0; border-bottom: 1px solid var(--rule); }
          .cb-proc-step:last-child { border-bottom: 1px solid var(--rule); }
          .cb-proc-num { font-size: 40px; margin-bottom: 10px; }
          .cb-proc-title { font-size: 17px; margin: 0; }
          .cb-proc-desc, .cb-proc-foot-text { display: none; }
          .cb-proc-foot { margin-top: 28px; padding-top: 0; border-top: 0; }

          .cb-offerte-form, .cb-next, .cb-offerte-meta, .cb-channels-label { display: none; }
          .cb-channel-card .d { display: none !important; }
          #diensten .cb-sec-lede, #proces .cb-sec-lede { display: none; }

          /* de animatie op een eigen vlak, zodat hij loskomt van de achtergrond */
          .cb-hero-grid > .cb-hero-visual {
            padding: 22px 14px 26px;
            background: linear-gradient(180deg, color-mix(in oklab, var(--cb-green) 10%, transparent), color-mix(in oklab, var(--cb-green) 20%, transparent));
            border-top: 1px solid color-mix(in oklab, var(--cb-green) 22%, transparent);
            border-bottom: 1px solid color-mix(in oklab, var(--cb-green) 22%, transparent);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cb-rise { animation: none; }
          .cb-eyebrow .dot, .cb-avail .dot { animation: none; }
          .cb-btn-primary:hover, .cb-channel-card:hover { transform: none; }
        }
      `}</style>

      {/* Hero */}
      <section id="hero" className="cb-hero cb-grain">
        <div className="cb-wrap">
          <div className="cb-hero-grid">
            <div className="cb-hero-top">
              <div className="cb-eyebrow cb-mono cb-rise">
                <span className="dot" /><span>{T.hero.eyebrow}</span><span className="rule" />
              </div>
              <h1 className="cb-h1 cb-serif cb-rise cb-rise-2">
                {T.hero.titleLine1}<br />
                <em>{T.hero.titleLine2}</em>
              </h1>
            </div>

            <div className="cb-hero-visual cb-rise cb-rise-3">
              <DesignAnimation />
            </div>

            <div className="cb-hero-bottom">
              <p className="cb-hero-intro cb-rise cb-rise-3">
                <span className="cb-only-desktop">{T.hero.intro}</span>
                <span className="cb-only-mobile">{T.hero.introShort}</span>
              </p>

              <div className="cb-hero-ctas cb-rise cb-rise-4">
                <div>
                  <a href="#offerte" className="cb-btn cb-btn-primary">
                    {T.hero.ctaPrimary}<span className="arr">→</span>
                  </a>
                </div>
                <div className="cb-hero-direct">
                  <span className="cb-mono or">{T.hero.orLabel}</span>
                  <a href={waHref} target="_blank" rel="noopener noreferrer" className="cb-btn cb-btn-ghost wa">
                    <WhatsAppIcon size={16} />{T.hero.ctaWhatsapp}
                  </a>
                  <a href={mailHref} className="cb-btn cb-btn-ghost">
                    <MailIcon size={16} />{T.hero.ctaMail}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="cb-promises cb-rise cb-rise-5">
            {T.hero.promises.map((p, i) => {
              const PIcon = PROMISE_ICONS[i];
              return (
              <div className="cb-promise" key={p.k}>
                {PIcon && <span className="ic"><PIcon aria-hidden="true" /></span>}
                <div className="k">{p.k}</div>
                <div className="v">{p.v}</div>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Klanten · logo slider */}
      <ClientSlider />

      {/* Diensten */}
      <section id="diensten" className="cb-sec cb-sec-paper cb-grain scroll-mt-16 md:scroll-mt-20">
        <div className="cb-sec-wrap">
          <div className="cb-sec-head">
            <div>
              <h2 className="cb-sec-title cb-serif">
                {T.services.titleLine1}<br />
                <em>{T.services.titleLine2}</em>
              </h2>
              <p className="cb-sec-lede">{T.services.lede}</p>
            </div>
          </div>

          <div className="cb-serv">
            {T.services.items.map((s, i) => (
              <Link to={s.href} className="cb-serv-row" key={s.title}>
                <span className="cb-serv-title">{s.title}</span>
                <span className="desc">{s.desc}</span>
                <span className="arr"><span className="dot" />{s.cta}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Over mij, kort: het hele verhaal staat op /over-mij */}
      <section id="over" className="cb-sec cb-sec-tint cb-grain scroll-mt-16 md:scroll-mt-20">
        <div className="cb-sec-wrap">
          <div className="cb-about-compact">
            <figure className="cb-about-pic">
              <img src={lucasPhoto} alt={T.hero.card.name} loading="lazy" width="480" height="640" />
              <figcaption className="cb-serif">“{T.about.quote}”</figcaption>
            </figure>
            <div>
              <h2 className="cb-sec-title cb-serif">
                {T.about.titleLine1}<br />
                <em>{T.about.titleLine2}</em>
              </h2>
              <p className="cb-sec-lede">{T.about.lede}</p>
              <div className="cb-about-copy" style={{ marginTop: 28 }}>
                <p>{T.about.p1}</p>
                <p>{T.about.p3}</p>
              </div>
              <div className="cb-more-row" style={{ marginTop: 8 }}>
                <Link to="/over-mij" className="cb-btn cb-btn-ghost">{T.about.more}</Link>
                <a href="#offerte" className="cb-btn cb-btn-primary">{T.about.cta}<span className="arr">→</span></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Werkwijze */}
      <section id="proces" className="cb-sec cb-sec-paper cb-grain scroll-mt-16 md:scroll-mt-20">
        <div className="cb-sec-wrap">
          <div className="cb-sec-head">
            <div>
              <h2 className="cb-sec-title cb-serif">
                {T.process.titleLine1}<br />
                <em>{T.process.titleLine2}</em>
              </h2>
              <p className="cb-sec-lede">{T.process.lede}</p>
            </div>
          </div>

          <div className="cb-proc-grid">
            {T.process.steps.map((step) => (
              <div className="cb-proc-step" key={step.num}>
                <div className="cb-proc-num">{step.num}</div>
                <h3 className="cb-proc-title">{step.title}</h3>
                <p className="cb-proc-desc">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="cb-proc-foot">
            <div className="cb-proc-foot-text cb-mono">
              {T.process.footTextL1}<br />
              {T.process.footTextL2}
            </div>
            <div className="cb-more-row">
              <Link to="/werkwijze" className="cb-btn cb-btn-ghost">{T.process.more}</Link>
              <a href="#offerte" className="cb-btn cb-btn-primary">
                {T.process.footCta}<span className="arr">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Offerte */}
      <span id="contact" aria-hidden="true" />
      <section id="offerte" className="cb-sec cb-sec-ink cb-grain cb-offerte scroll-mt-16 md:scroll-mt-20" style={{ overflow: 'hidden' }}>
        <div className="cb-sec-wrap">
          <div className="cb-sec-head">
            <div>
              <div className="cb-avail cb-mono"><span className="dot" />{T.offerte.availability}</div>
              <h2 className="cb-sec-title cb-serif" style={{ marginTop: 18 }}>
                {T.offerte.titleLine1}<br />
                <em>{T.offerte.titleLine2}</em>
              </h2>
              <p className="cb-sec-lede">{T.offerte.lede}</p>
            </div>
          </div>

          <div className="cb-offerte-grid">
            <div className="cb-offerte-left">
              <div className="cb-channels-label cb-mono">{T.offerte.channelsLabel}</div>
              <div className="cb-channels">
                {T.offerte.channels.map((c) => {
                  const isWa = c.key === 'whatsapp';
                  return (
                    <a
                      key={c.key}
                      href={isWa ? waHref : mailHref}
                      target={isWa ? '_blank' : undefined}
                      rel={isWa ? 'noopener noreferrer' : undefined}
                      className={`cb-channel-card ${isWa ? 'wa' : ''}`}
                    >
                      <span className="ic">{isWa ? <WhatsAppIcon size={22} /> : <MailIcon size={22} />}</span>
                      <span>
                        <span className="t" style={{ display: 'block' }}>{c.title}</span>
                        <span className="d" style={{ display: 'block' }}>{c.desc}</span>
                        <span className="val" style={{ display: 'block' }}>{isWa ? CONTACT.whatsappDisplay : CONTACT.email}</span>
                      </span>
                      <span className="go">{c.cta}<span className="arr">→</span></span>
                    </a>
                  );
                })}
              </div>

              <div className="cb-next">
                <div className="cb-next-label cb-mono">{T.offerte.stepsLabel}</div>
                <ol>{T.offerte.steps.map((s) => <li key={s}>{s}</li>)}</ol>
              </div>

              <div className="cb-offerte-meta">
                <div><div className="k cb-mono">{T.offerte.meta.response}</div><div className="v">{T.offerte.meta.responseValue}</div></div>
                <div><div className="k cb-mono">{T.offerte.meta.hours}</div><div className="v">{T.offerte.meta.hoursValue}</div></div>
                <div><div className="k cb-mono">{T.offerte.meta.kvk}</div><div className="v">{T.offerte.meta.kvkValue}</div></div>
              </div>
            </div>

            <div className="cb-offerte-form">
              <div className="cb-form-label cb-mono">
                <span>{T.offerte.formLabel}</span>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Vragen: de belangrijkste, de rest op /veelgestelde-vragen */}
      <section id="faq" className="scroll-mt-16 md:scroll-mt-20">
        <FAQSection limit={4} />
      </section>
    </main>
    </>
  );
}
