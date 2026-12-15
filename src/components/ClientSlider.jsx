import { Link } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';

/**
 * Logo marquee of clients Lucas built sites for.
 *
 * Drop real logo files in `src/assets/clients/` named after the `key` below
 * (e.g. `yougo24.svg`) and they replace the text marks automatically.
 * Logos render in one ink colour on identical tiles so the strip reads as one set.
 */
import asnMark from '../assets/asn-beeldmerk.png';

const logoFiles = import.meta.glob('../assets/clients/*.{png,svg,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});
const logoFor = (key) => {
  const hit = Object.entries(logoFiles).find(([path]) => path.split('/').pop().replace(/\.[^.]+$/, '') === key);
  return hit ? hit[1] : null;
};

const CLIENTS = [
  { key: 'autosleutelsnel', name: 'Autosleutel Snel (Nederland)', href: 'https://www.autosleutelsnel.nl', country: 'NL' },
  { key: 'autosleutelsnel', name: 'Autosleutel Snel (België)', href: 'https://www.autosleutelsnel.be', country: 'BE' },
  { key: 'oduree', name: 'Oduree', href: 'https://oduree.nl' },
  { key: 'raffa', name: 'Raffa Personal Training', href: 'https://raffapersonaltraining.nl' },
  { key: 'yougo24', name: 'YouGo24', href: 'https://yougo24.nl' },
  { key: 'aeh', name: 'Auto Elektronica Haaglanden', soon: true },
  { key: 'veluwsekant', name: 'Garage Veluwsekant', soon: true },
];
const CLIENT_COUNT = new Set(CLIENTS.map((c) => c.key)).size;

/** Small country flag for clients with a site per country. */
function Flag({ code }) {
  const stripes = code === 'BE'
    ? { dir: 'v', colors: ['#1A1A1A', '#FDDA24', '#EF3340'] }
    : { dir: 'h', colors: ['#AE1C28', '#FFFFFF', '#21468B'] };
  return (
    <svg className="cb-flag" width="24" height="16" viewBox="0 0 3 2" role="img" aria-label={code === 'BE' ? 'België' : 'Nederland'}>
      {stripes.colors.map((c, i) => stripes.dir === 'v'
        ? <rect key={c} x={i} y="0" width="1" height="2" fill={c} />
        : <rect key={c} x="0" y={(i * 2) / 3} width="3" height={2 / 3} fill={c} />)}
    </svg>
  );
}

/** Raffa Personal Training: winged crest, drawn in ink. */
function RaffaEmblem() {
  const wing = 'M58 33 C47 30 37 30 22 23 C34 24 44 26 52 28.5 C42 24 32 21 17 14 C31 15.5 43 19.5 53 24 C45 18 37 13 28 5 C41 9 52 15.5 58 22 Z';
  return (
    <svg width="62" height="36" viewBox="0 0 120 68" fill="none" aria-hidden="true">
      <path d={wing} fill="currentColor" />
      <path d={wing} fill="currentColor" transform="translate(120 0) scale(-1 1)" />
      <path d="M60 10 L70 14.5 V26 C70 33 65.5 37.5 60 40 C54.5 37.5 50 33 50 26 V14.5 Z" className="cut" stroke="currentColor" strokeWidth="2" />
      <text x="60" y="31" textAnchor="middle" fontFamily="Geist, system-ui, sans-serif" fontWeight="800" fontSize="17" fill="currentColor">R</text>
    </svg>
  );
}

function TextMark({ client }) {
  switch (client.key) {
    case 'autosleutelsnel':
      return (
        <span className="cb-mark cb-mark--ass">
          <img className="cb-mark-img" src={asnMark} alt="" width="52" height="52" />
          <span className="t">AUTOSLEUTEL<br />SNEL</span>
        </span>
      );
    case 'oduree':
      return <span className="cb-mark cb-mark--word">ODUREE</span>;
    case 'raffa':
      return (
        <span className="cb-mark cb-mark--raffa">
          <RaffaEmblem />
          <span className="txt">
            <span className="r1">RAFFA</span>
            <span className="r2">Personal Training</span>
          </span>
        </span>
      );
    case 'yougo24':
      return <span className="cb-mark cb-mark--word">YOUGO<b>24</b></span>;
    case 'aeh':
      return <span className="cb-mark cb-mark--stack">Auto Elektronica<br />Haaglanden</span>;
    case 'veluwsekant':
      return <span className="cb-mark cb-mark--stack">Garage<br />Veluwsekant</span>;
    default:
      return <span className="cb-mark cb-mark--stack">{client.name}</span>;
  }
}

function Tile({ client, T, copy }) {
  const img = logoFor(client.key);
  const inner = img ? <img src={img} alt="" loading="lazy" /> : <TextMark client={client} />;
  const tag = client.soon
    ? <span className="cb-client-soon"><span className="dot" />{T.clients.soonBadge}</span>
    : client.country && <Flag code={client.country} />;
  const content = <>{inner}{tag}</>;

  return client.href
    ? (
      <a className="cb-client" href={client.href} aria-hidden={copy || undefined} tabIndex={copy ? -1 : undefined} target="_blank" rel="noopener noreferrer" aria-label={`${client.name}, ${T.clients.visit}`}>
        {content}
      </a>
    )
    : (
      <span aria-hidden={copy || undefined} className={`cb-client${client.soon ? ' is-soon' : ''}`} aria-label={`${client.name}, ${T.clients.comingSoon}`} role="img">
        {content}
      </span>
    );
}

export default function ClientSlider() {
  const { T } = useI18n();
  const loops = 4; // enough copies to fill wide screens seamlessly
  const track = Array.from({ length: loops }, () => CLIENTS).flat();

  return (
    <>
      <style>{`
        .cb-clients {
          --paper: var(--cb-paper); --ink: var(--cb-ink); --accent: var(--cb-green);
          --rule: rgba(26,24,21,0.14); --muted: rgba(26,24,21,0.58);
          --tile: var(--cb-paper);
          background: var(--cb-paper-2); color: var(--ink);
          font-family: 'Geist', system-ui, sans-serif;
          position: relative; overflow: hidden;
          border-top: 1px solid var(--rule); border-bottom: 1px solid var(--rule);
        }
        .cb-clients-wrap { max-width: 1240px; margin: 0 auto; padding: 40px 32px 44px; position: relative; z-index: 1; }
        @media (max-width: 760px) { .cb-clients-wrap { padding: 32px 22px 36px; } }
        .cb-clients-head {
          display: flex; align-items: center; justify-content: space-between; gap: 24px;
          margin-bottom: 26px;
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 11px; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--muted);
        }
        .cb-clients-head .lbl { display: flex; align-items: center; gap: 14px; white-space: nowrap; }
        .cb-clients-head .cnt { white-space: nowrap; }
        @media (max-width: 560px) { .cb-clients-head .cnt { display: none; } }
        .cb-clients-head .lbl::after { content: ""; width: 48px; height: 1px; background: var(--rule); }
        .cb-clients-head .cnt b { color: var(--accent); font-weight: 500; }
        .cb-clients-more { color: var(--accent); text-decoration: none; border-bottom: 1px solid currentColor; }

        .cb-marquee {
          position: relative;
          mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
        }
        .cb-track {
          display: flex; gap: 16px; width: max-content;
          animation: cb-marquee 44s linear infinite;
        }
        .cb-marquee:hover .cb-track, .cb-marquee:focus-within .cb-track { animation-play-state: paused; }
        @keyframes cb-marquee { from { transform: translateX(0); } to { transform: translateX(-25%); } }

        .cb-client {
          flex: 0 0 auto;
          position: relative;
          height: 104px; width: 260px; padding: 0 20px;
          display: inline-flex; align-items: center; justify-content: center;
          background: var(--tile);
          border: 1px solid var(--rule); border-radius: 20px;
          text-decoration: none; color: var(--ink);
          transition: transform 240ms cubic-bezier(.2,.7,.2,1), box-shadow 240ms ease, border-color 240ms ease;
        }
        a.cb-client:hover { transform: translateY(-3px); border-color: rgba(26,24,21,0.3); box-shadow: 0 18px 30px -20px rgba(26,24,21,0.4); }
        a.cb-client:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
        .cb-client.is-soon { border-style: dashed; border-color: color-mix(in oklab, var(--cb-green) 45%, transparent); }
        .cb-client.is-soon .cb-mark { opacity: 0.6; }
        .cb-client.is-soon img { opacity: 0.9; max-width: 196px; margin-top: 14px; }
        .cb-client img { mix-blend-mode: multiply; max-height: 68px; max-width: 210px; width: auto; height: auto; display: block; }
        .cb-client .cut { fill: var(--tile); }
        .cb-client .cut-stroke { stroke: var(--tile); }

        .cb-flag {
          position: absolute; top: 12px; right: 14px;
          border-radius: 3px; box-shadow: 0 0 0 1px rgba(26,24,21,0.14);
        }
        .cb-client-soon {
          position: absolute; top: 10px; right: 10px;
          display: inline-flex; align-items: center; gap: 6px;
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 10px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase;
          color: var(--cb-paper); background: var(--cb-green);
          padding: 5px 10px 5px 9px; border-radius: 999px;
          box-shadow: 0 6px 14px -8px color-mix(in oklab, var(--cb-green) 80%, transparent);
        }
        .cb-client-soon .dot {
          width: 6px; height: 6px; border-radius: 50%; background: var(--cb-paper);
          animation: cb-soon-pulse 1.8s ease-in-out infinite;
        }
        @keyframes cb-soon-pulse { 0%, 100% { opacity: 1; } 50% { opacity: .35; } }

        .cb-mark { display: inline-flex; align-items: center; gap: 12px; white-space: nowrap; user-select: none; color: var(--ink); }
        .cb-mark--ass { gap: 14px; }
        .cb-client .cb-mark-img { mix-blend-mode: multiply; width: 52px; height: 52px; max-width: none; }
        .cb-mark--ass .t {
          font-weight: 800; font-size: 21px; line-height: 0.98;
          letter-spacing: -0.015em; transform: scaleX(0.92); transform-origin: left center;
        }
        .cb-mark--word { font-weight: 800; font-size: 34px; letter-spacing: 0.005em; }
        .cb-mark--word b { color: var(--accent); font-weight: 800; }
        .cb-mark--raffa { gap: 12px; }
        .cb-mark--raffa .txt { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; }
        .cb-mark--raffa .r1 { font-weight: 700; font-size: 19px; letter-spacing: 0.26em; line-height: 1; }
        .cb-mark--raffa .r2 { color: var(--muted); font-weight: 500; font-size: 9px; letter-spacing: 0.3em; text-transform: uppercase; }
        .cb-mark--stack { font-weight: 700; font-size: 19px; line-height: 1.05; letter-spacing: -0.015em; text-align: center; white-space: normal; }

        @media (prefers-reduced-motion: reduce) {
          .cb-track { animation: none; width: auto; flex-wrap: wrap; justify-content: center; }
          .cb-track .cb-client:nth-child(n+${CLIENTS.length + 1}) { display: none; }
          .cb-marquee { mask-image: none; -webkit-mask-image: none; }
          a.cb-client:hover { transform: none; }
          .cb-client-soon .dot { animation: none; }
        }
      `}</style>

      <section className="cb-clients" aria-label={T.clients.label}>
        <div className="cb-clients-wrap">
          <div className="cb-clients-head">
            <span className="lbl">{T.clients.label}</span>
            <span className="cnt"><b>{CLIENT_COUNT}</b> {T.clients.count} · <Link to="/werk" className="cb-clients-more">{T.clients.viewWork}</Link></span>
          </div>
          <div className="cb-marquee">
            <div className="cb-track">
              {track.map((c, i) => (
                <Tile client={c} T={T} copy={i >= CLIENTS.length} key={`${c.key}-${c.country ?? ''}-${i}`} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
