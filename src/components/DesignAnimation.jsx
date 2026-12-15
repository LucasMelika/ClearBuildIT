import { useEffect, useRef } from 'react';
import { useI18n } from '../i18n.jsx';

/*
 * One continuous loop: a cursor designs a site in an editor, writes the code, publishes it,
 * types the address and the scene zooms out to the live site on a laptop and a phone.
 * Keyframes are percentages of one loop; times below are seconds, converted by P().
 */
const LOOP = 21;
const P = (sec) => Math.round((sec / LOOP) * 10000) / 100;
const CODE_IN = 8.6; // code panel slides in after the design is done
const SHIFT = 2.6; // everything from "Publiceer" onwards starts this much later than before
const D = (p) => P(p * 0.12); // design timings, written as % of the original 12 s loop
const DS = (p) => P(p * 0.12 + SHIFT); // publish timings, same scale, after the code scene
const F = (p) => P(p * 0.18 + SHIFT); // finale timings, written as % of the former 18 s loop

// Cursor path: [percent, x, y, opacity] in SVG units (tip of the arrow).
const PATH = [
  ...[
    [0, 640, 420],
    [4, 28, 112], [6, 28, 112],
    [8, 100, 66], [13, 1150, 110],
    [16, 28, 168], [18, 28, 168],
    [20, 100, 172], [24, 430, 212], [29, 470, 278],
    [31, 100, 300], [34, 510, 330],
    [36, 100, 362], [39, 270, 410],
    [42, 28, 330], [43, 28, 330],
    [45, 185, 386], [46, 185, 386],
    [48, 28, 224], [49, 28, 224],
    [51, 680, 150], [56, 1150, 450],
    [58, 100, 492], [62, 430, 652],
    [66, 28, 330], [67, 28, 330],
    [69, 300, 262], [70, 300, 262],
  ].map(([p, x, y]) => [D(p), x, y, 1]),
  [P(9.0), 930, 300, 1], [P(9.7), 990, 380, 1], [P(10.4), 1040, 470, 1], [P(10.9), 1040, 470, 1],
  [DS(74), 1110, 24, 1], [DS(76), 1110, 24, 1],
  [F(53.5), 560, 26, 1], [F(54.5), 560, 26, 1],
  [F(58), 650, 26, 1], [F(59), 650, 26, 1],
  [F(62), 780, 300, 1], [F(63.5), 800, 320, 0],
  [98, 640, 420, 0], [100, 640, 420, 1],
];
const CLICKS = [...[5, 17, 20, 42.5, 45.5, 48.5, 66.5, 69.5].map(D), P(9.05), DS(75), F(54), F(58.6)];
// Active tool indicator offset (frame tool = 0, text = 56, image = 112).
const TOOL = [[0, 0], [16.5, 0], [17, 56], [30, 56], [30.5, 0], [48, 0], [48.5, 112], [57, 112], [57.5, 0]].map(([p, y]) => [D(p), y]).concat([[100, 0]]);
// Where the editor window lands inside the laptop screen.
const ZOOM = 'translate(70px,96px) scale(.66)';
const CODE_LINES = [
  [0, 180], [24, 250], [24, 140], [48, 300], [48, 210], [24, 90],
  [0, 120], [24, 260], [48, 190], [48, 280], [24, 150], [0, 70],
];

const kf = (name, stops) => `@keyframes ${name}{${stops.map(([p, css]) => `${p}%{${css}}`).join('')}}`;
// Grows from nothing (transform) between a and b, holds, fades out at the end of the loop.
const draw = (name, a, b, from) => kf(name, [
  [0, `transform:${from};opacity:0`], [a, `transform:${from};opacity:1`],
  [b, 'transform:none;opacity:1'], [93, 'transform:none;opacity:1'],
  [97, 'transform:none;opacity:0'], [100, `transform:${from};opacity:0`],
]);
const fade = (name, a, b, from = 'none') => kf(name, [
  [0, `opacity:0;transform:${from}`], [a, `opacity:0;transform:${from}`],
  [b, 'opacity:1;transform:none'], [93, 'opacity:1;transform:none'], [97, 'opacity:0;transform:none'], [100, `opacity:0;transform:${from}`],
]);
// Visible only between a and b (selection outlines, focus rings).
const windowed = (name, a, b) => kf(name, [[0, 'opacity:0'], [a, 'opacity:0'], [a + 0.6, 'opacity:1'], [b, 'opacity:1'], [b + 1, 'opacity:0'], [100, 'opacity:0']]);
// Visible from the start until a, gone until the loop restarts.
const until = (name, a, b) => kf(name, [[0, 'opacity:1'], [a, 'opacity:1'], [b, 'opacity:0'], [97.5, 'opacity:0'], [100, 'opacity:1']]);

const KEYFRAMES = [
  kf('cba-cursor', PATH.map(([p, x, y, o]) => [p, `transform:translate(${x}px,${y}px);opacity:${o}`])),
  kf('cba-click', [[0, 'opacity:0;transform:scale(.3)'], ...CLICKS.flatMap((c) => [
    [c - 0.1, 'opacity:0;transform:scale(.3)'], [c, 'opacity:.9;transform:scale(.4)'], [c + 1.6, 'opacity:0;transform:scale(1.7)'],
  ]), [100, 'opacity:0;transform:scale(.3)']]),
  kf('cba-tool', TOOL.map(([p, y]) => [p, `transform:translateY(${y}px)`])),
  draw('cba-nav-sel', D(8), D(13), 'scaleX(0)'),
  windowed('cba-nav-sel-o', D(7.5), D(15)),
  fade('cba-nav', D(13), D(15)),
  draw('cba-t1', D(20), D(24), 'scaleX(0)'),
  draw('cba-t2', D(24), D(29), 'scaleX(0)'),
  windowed('cba-title-sel', D(19.5), D(30)),
  fade('cba-t2-green', D(69.5), D(70.5)),
  draw('cba-para', D(31), D(34), 'scaleX(0)'),
  draw('cba-btn', D(36), D(39), 'scale(0)'),
  windowed('cba-btn-sel', D(36), D(47)),
  fade('cba-btn-fill', D(45.5), D(46.5)),
  draw('cba-img', D(51), D(56), 'scale(0)'),
  fade('cba-img-in', D(56), D(58)),
  windowed('cba-img-sel', D(51), D(58.5)),
  draw('cba-card1', D(58), D(62), 'scale(0)'),
  fade('cba-card1-in', D(62), D(63)),
  fade('cba-card2', D(62), D(63.5), 'translateY(14px)'),
  fade('cba-card3', D(63.5), D(65), 'translateY(14px)'),
  windowed('cba-card-sel', D(58), D(63)),
  kf('cba-publish', [[0, 'opacity:1;transform:none'], [DS(74.8), 'opacity:1;transform:none'], [DS(75.3), 'opacity:1;transform:scale(.93)'], [DS(76), 'opacity:1;transform:none'], [DS(77), 'opacity:1'], [DS(78), 'opacity:0'], [97.5, 'opacity:0'], [100, 'opacity:1']]),
  fade('cba-live', DS(77), DS(78), 'scale(.85)'),
  kf('cba-deploy', [[0, 'transform:scaleX(0);opacity:1'], [DS(75), 'transform:scaleX(0);opacity:1'], [DS(78), 'transform:scaleX(1);opacity:1'], [DS(80), 'transform:scaleX(1);opacity:0'], [100, 'transform:scaleX(0);opacity:0']]),
  // Finale: type the address, load the live site, zoom out to laptop and phone.
  until('cba-doc', F(53.8), F(54.3)),
  draw('cba-url', F(54.5), F(58), 'scaleX(0)'),
  windowed('cba-url-focus', F(54), F(59)),
  kf('cba-load', [[0, 'transform:scaleX(0);opacity:1'], [F(58.6), 'transform:scaleX(0);opacity:1'], [F(60.6), 'transform:scaleX(1);opacity:1'], [F(61.6), 'transform:scaleX(1);opacity:0'], [100, 'transform:scaleX(0);opacity:0']]),
  until('cba-chrome', F(59), F(61)),
  kf('cba-zoom', [[0, 'transform:none;opacity:1'], [F(62), 'transform:none;opacity:1'], [F(68), `transform:${ZOOM};opacity:1`], [93, `transform:${ZOOM};opacity:1`], [97, `transform:${ZOOM};opacity:0`], [97.5, 'transform:none;opacity:0'], [100, 'transform:none;opacity:1']]),
  fade('cba-laptop', F(63), F(67), 'scale(1.04)'),
  fade('cba-phone', F(66), F(71), 'translateY(60px)'),
  fade('cba-live-badge', F(69), F(71.5), 'translateY(16px) scale(.9)'),
  // Code scene between design and publish.
  kf('cba-code', [[0, 'opacity:0;transform:translateX(40px)'], [P(CODE_IN), 'opacity:0;transform:translateX(40px)'], [P(9.1), 'opacity:1;transform:none'], [P(10.9), 'opacity:1;transform:none'], [P(11.35), 'opacity:0;transform:translateX(40px)'], [100, 'opacity:0;transform:translateX(40px)']]),
  kf('cba-line', [[0, 'transform:scaleX(0)'], [P(9.1), 'transform:scaleX(0)'], [P(10.5), 'transform:scaleX(1)'], [P(11.35), 'transform:scaleX(1)'], [100, 'transform:scaleX(0)']]),
].join('\n');

const ANIMS = {
  cursor: 'cba-cursor', click: 'cba-click', tool: 'cba-tool',
  navSel: 'cba-nav-sel', navSelO: 'cba-nav-sel-o', nav: 'cba-nav',
  t1: 'cba-t1', t2: 'cba-t2', titleSel: 'cba-title-sel', t2Green: 'cba-t2-green',
  para: 'cba-para', btn: 'cba-btn', btnSel: 'cba-btn-sel', btnFill: 'cba-btn-fill',
  img: 'cba-img', imgIn: 'cba-img-in', imgSel: 'cba-img-sel',
  card1: 'cba-card1', card1In: 'cba-card1-in', card2: 'cba-card2', card3: 'cba-card3', cardSel: 'cba-card-sel',
  publish: 'cba-publish', live: 'cba-live', deploy: 'cba-deploy',
  doc: 'cba-doc', url: 'cba-url', urlFocus: 'cba-url-focus', load: 'cba-load', chrome: 'cba-chrome',
  zoom: 'cba-zoom', laptop: 'cba-laptop', phone: 'cba-phone', liveBadge: 'cba-live-badge',
  code: 'cba-code', line: 'cba-line',
};
const a = (key, extra = '') => ({ animationName: ANIMS[key], ...(extra && { animationTimingFunction: extra }) });

function Sel({ x, y, w, h, anim }) {
  const hs = [[x, y], [x + w, y], [x, y + h], [x + w, y + h]];
  return (
    <g className="cba-el cba-hide-still" style={a(anim)}>
      <rect x={x} y={y} width={w} height={h} fill="none" stroke="var(--cb-green)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      {hs.map(([hx, hy]) => <rect key={`${hx}-${hy}`} x={hx - 4} y={hy - 4} width="8" height="8" fill="var(--cb-paper)" stroke="var(--cb-green)" strokeWidth="1.5" />)}
    </g>
  );
}

export default function DesignAnimation() {
  const { T } = useI18n();
  const B = T.banner;
  const ref = useRef(null);

  // Pause the loop while it is off screen.
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => {
      el.dataset.playing = entry.isIntersecting ? '1' : '0';
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const tl = (from) => ({ transformBox: 'fill-box', transformOrigin: from });

  return (
    <div className="cb-anim" ref={ref} data-playing="1">
      <style>{`
        .cb-anim { position: relative; }
        .cb-anim-frame {
          border-radius: 20px;
          box-shadow: 0 40px 80px -40px rgba(26,24,21,0.55), 0 0 0 1px rgba(26,24,21,0.08);
          animation: cba-float 8s cubic-bezier(.45,0,.25,1) infinite alternate, cba-shadow ${LOOP}s linear infinite;
        }
        @keyframes cba-float { from { transform: translateY(0); } to { transform: translateY(-8px); } }
        @keyframes cba-shadow {
          0%, ${F(62)}% { box-shadow: 0 40px 80px -40px rgba(26,24,21,0.55), 0 0 0 1px rgba(26,24,21,0.08); }
          ${F(66)}%, 97.5% { box-shadow: 0 40px 80px -40px rgba(26,24,21,0), 0 0 0 1px rgba(26,24,21,0); }
          100% { box-shadow: 0 40px 80px -40px rgba(26,24,21,0.55), 0 0 0 1px rgba(26,24,21,0.08); }
        }
        .cb-anim .cba-pulse { animation: cba-pulse 1.6s ease-out infinite; transform-box: fill-box; transform-origin: center; }
        @keyframes cba-pulse { from { opacity: .7; transform: scale(1); } to { opacity: 0; transform: scale(2.6); } }
        .cb-anim-svg { display: block; width: 100%; height: auto; border-radius: 20px; }
        .cb-anim-svg text { font-family: 'Geist', system-ui, sans-serif; }
        .cb-anim-svg .serif { font-family: 'Fraunces', 'Times New Roman', serif; }
        .cb-anim .cba-el {
          animation-duration: ${LOOP}s;
          animation-iteration-count: infinite;
          animation-timing-function: cubic-bezier(.45,0,.25,1);
          animation-fill-mode: both;
        }
        .cb-anim[data-playing="0"] .cba-el, .cb-anim[data-playing="0"] .cb-anim-frame { animation-play-state: paused; }
        ${KEYFRAMES}
        @media (prefers-reduced-motion: reduce) {
          .cb-anim .cba-el, .cb-anim-frame, .cb-anim .cba-pulse { animation: none !important; }
          .cb-anim-frame { box-shadow: none; }
          .cb-anim .cba-hide-still { opacity: 0; }
          .cb-anim .cba-zoom-still { transform: ${ZOOM}; }
        }
      `}</style>

      <div className="cb-anim-frame">
        <svg className="cb-anim-svg" viewBox="0 0 1200 700" role="img" aria-label={B.note}>
          <defs>
            <pattern id="cba-dots" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="var(--cb-ink)" fillOpacity="0.12" />
            </pattern>
            <clipPath id="cba-clip"><rect width="1200" height="700" rx="20" /></clipPath>
            {/* typing reveals: the clip grows, the letters keep their shape */}
            <clipPath id="cba-type1"><rect className="cba-el" x="96" y="160" width="420" height="68" style={{ ...a('t1', 'steps(11, end)'), ...tl('left center') }} /></clipPath>
            <clipPath id="cba-type2"><rect className="cba-el" x="96" y="226" width="420" height="72" style={{ ...a('t2', 'steps(13, end)'), ...tl('left center') }} /></clipPath>
            <clipPath id="cba-type3"><rect className="cba-el" x="492" y="12" width="150" height="24" style={{ ...a('url', 'steps(14, end)'), ...tl('left center') }} /></clipPath>
          </defs>
          <g clipPath="url(#cba-clip)">
            <g className="cba-el" style={{ ...a('laptop'), ...tl('center') }}>
              <rect x="56" y="82" width="820" height="490" rx="22" fill="var(--cb-ink)" />
              <circle cx="466" cy="89" r="2.5" fill="var(--cb-paper)" fillOpacity="0.25" />
              <path d="M14 572 H918 L896 602 Q894 606 888 606 H44 Q38 606 36 602 Z" fill="var(--cb-ink)" fillOpacity="0.88" />
              <rect x="420" y="572" width="92" height="7" rx="3.5" fill="var(--cb-paper)" fillOpacity="0.16" />
            </g>

            <g className="cba-el cba-zoom-still" style={{ ...a('zoom'), transformBox: 'view-box', transformOrigin: '0 0' }}>
            {/* window */}
            <rect width="1200" height="700" rx="20" fill="var(--cb-paper)" />
            <rect className="cba-el cba-hide-still" x="56" y="48" width="1144" height="652" fill="url(#cba-dots)" style={a('chrome')} />

            {/* top bar */}
            <line x1="0" y1="48" x2="1200" y2="48" stroke="var(--cb-ink)" strokeOpacity="0.1" />
            {[24, 44, 64].map((cx) => <circle key={cx} cx={cx} cy="24" r="5.5" fill="var(--cb-ink)" fillOpacity="0.16" />)}
            <rect x="470" y="11" width="260" height="26" rx="13" fill="var(--cb-ink)" fillOpacity="0.06" />
            <rect className="cba-el cba-hide-still" x="469" y="10" width="262" height="28" rx="14" fill="none" stroke="var(--cb-green)" strokeWidth="2" style={a('urlFocus')} />
            <text className="cba-el cba-hide-still" x="600" y="29" textAnchor="middle" fontSize="13" fill="var(--cb-ink)" fillOpacity="0.55" style={a('doc')}>{B.demoDoc}</text>
            <g clipPath="url(#cba-type3)">
              <path d="M496 21 a4 4 0 0 1 8 0 v2 h1.5 v7 h-11 v-7 h1.5 z" fill="none" stroke="var(--cb-green)" strokeWidth="1.4" />
              <text x="512" y="29" fontSize="13" fill="var(--cb-ink)">{B.demoUrl}</text>
            </g>
            <g className="cba-el cba-hide-still" style={{ ...a('publish'), ...tl('center') }}>
              <rect x="1050" y="11" width="120" height="26" rx="13" fill="var(--cb-ink)" />
              <text x="1110" y="29" textAnchor="middle" fontSize="13" fontWeight="500" fill="var(--cb-paper)">{B.publish}</text>
            </g>
            <g className="cba-el" style={{ ...a('live'), ...tl('center') }}>
              <rect x="1050" y="11" width="120" height="26" rx="13" fill="var(--cb-green)" />
              <circle cx="1080" cy="24" r="4" fill="var(--cb-paper)" />
              <text x="1092" y="29" fontSize="13" fontWeight="500" fill="var(--cb-paper)">{B.live}</text>
            </g>
            <rect className="cba-el cba-hide-still" x="56" y="46" width="1144" height="3" fill="var(--cb-green)" style={{ ...a('deploy'), ...tl('left center') }} />
            <rect className="cba-el cba-hide-still" x="0" y="46" width="1200" height="3" fill="var(--cb-green)" style={{ ...a('load'), ...tl('left center') }} />

            {/* toolbar */}
            <g className="cba-el cba-hide-still" style={a('chrome')}>
            <rect x="0" y="48" width="56" height="652" fill="var(--cb-ink)" fillOpacity="0.04" />
            <line x1="56" y1="48" x2="56" y2="700" stroke="var(--cb-ink)" strokeOpacity="0.1" />
            <rect className="cba-el" x="10" y="94" width="36" height="36" rx="9" fill="var(--cb-ink)" fillOpacity="0.1" style={a('tool')} />
            <rect x="19" y="103" width="18" height="18" rx="3" fill="none" stroke="var(--cb-ink)" strokeWidth="1.6" />
            <text x="28" y="175" textAnchor="middle" fontSize="20" fontWeight="600" fill="var(--cb-ink)">T</text>
            <rect x="18" y="215" width="20" height="17" rx="3" fill="none" stroke="var(--cb-ink)" strokeWidth="1.6" />
            <path d="M20 230 L26 223 L30 227 L33 224 L36 230 Z" fill="var(--cb-ink)" />
            <line x1="16" y1="272" x2="40" y2="272" stroke="var(--cb-ink)" strokeOpacity="0.15" />
            <circle cx="28" cy="300" r="10" fill="var(--cb-ink)" />
            <circle cx="28" cy="330" r="10" fill="var(--cb-green)" />
            <circle cx="28" cy="360" r="10" fill="var(--cb-paper)" stroke="var(--cb-ink)" strokeOpacity="0.25" />
            </g>

            {/* nav */}
            <g className="cba-el cba-hide-still" style={{ ...a('navSel'), ...tl('left center') }}>
              <g className="cba-el" style={a('navSelO')}>
                <rect x="100" y="66" width="1050" height="44" fill="var(--cb-green)" fillOpacity="0.06" stroke="var(--cb-green)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              </g>
            </g>
            <g className="cba-el" style={a('nav')}>
              <rect x="108" y="75" width="26" height="26" rx="7" fill="var(--cb-green)" />
              <text x="144" y="94" fontSize="17" fontWeight="600" fill="var(--cb-ink)">Bedrijf</text>
              {[['Diensten', 760], ['Over', 846], ['Contact', 904]].map(([t, x]) => (
                <text key={t} x={x} y="93" fontSize="14" fill="var(--cb-ink)" fillOpacity="0.6">{t}</text>
              ))}
              <rect x="1030" y="71" width="110" height="34" rx="17" fill="var(--cb-ink)" />
              <text x="1085" y="93" textAnchor="middle" fontSize="13" fontWeight="500" fill="var(--cb-paper)">{B.demoCta}</text>
            </g>

            {/* title, typed */}
            <g clipPath="url(#cba-type1)">
              <text className="serif" x="98" y="214" fontSize="60" letterSpacing="-2" fill="var(--cb-ink)">{B.demoTitle1}</text>
            </g>
            <g clipPath="url(#cba-type2)">
              <text className="serif" x="98" y="280" fontSize="60" letterSpacing="-1.5" fontStyle="italic" fill="var(--cb-ink)">{B.demoTitle2}</text>
            </g>
            <g className="cba-el" style={a('t2Green')}>
              <text className="serif" x="98" y="280" fontSize="60" letterSpacing="-1.5" fontStyle="italic" fill="var(--cb-green)">{B.demoTitle2}</text>
            </g>
            <Sel x={92} y={160} w={430} h={136} anim="titleSel" />

            {/* paragraph */}
            <g className="cba-el" style={{ ...a('para'), ...tl('left center') }}>
              <rect x="100" y="304" width="410" height="9" rx="4.5" fill="var(--cb-ink)" fillOpacity="0.18" />
              <rect x="100" y="323" width="330" height="9" rx="4.5" fill="var(--cb-ink)" fillOpacity="0.18" />
            </g>

            {/* button */}
            <g className="cba-el cba-hide-still" style={{ ...a('btn'), ...tl('left top') }}>
              <rect x="100" y="362" width="170" height="48" rx="24" fill="var(--cb-ink)" fillOpacity="0.06" stroke="var(--cb-ink)" strokeOpacity="0.3" strokeDasharray="5 4" vectorEffect="non-scaling-stroke" />
            </g>
            <g className="cba-el" style={a('btnFill')}>
              <rect x="100" y="362" width="170" height="48" rx="24" fill="var(--cb-green)" />
              <text x="185" y="391" textAnchor="middle" fontSize="14" fontWeight="500" fill="var(--cb-paper)">{B.demoCta}</text>
            </g>
            <Sel x={100} y={362} w={170} h={48} anim="btnSel" />

            {/* image */}
            <g className="cba-el" style={{ ...a('img'), ...tl('left top') }}>
              <rect x="680" y="150" width="470" height="300" rx="16" fill="var(--cb-ink)" />
            </g>
            <g className="cba-el" style={a('imgIn')}>
              <circle cx="1040" cy="240" r="60" fill="var(--cb-green-soft)" fillOpacity="0.9" />
              <path d="M680 404 L810 306 L910 372 L990 324 L1150 432 V434 Q1150 450 1134 450 H696 Q680 450 680 434 Z" fill="var(--cb-paper)" fillOpacity="0.12" />
            </g>
            <Sel x={680} y={150} w={470} h={300} anim="imgSel" />

            {/* cards */}
            <g className="cba-el" style={{ ...a('card1'), ...tl('left top') }}>
              <rect x="100" y="492" width="330" height="160" rx="14" fill="var(--cb-ink)" fillOpacity="0.06" />
            </g>
            {[[100, 'card1In'], [450, 'card2'], [800, 'card3']].map(([x, anim]) => (
              <g key={x} className="cba-el" style={a(anim)}>
                {x !== 100 && <rect x={x} y="492" width="330" height="160" rx="14" fill="var(--cb-ink)" fillOpacity="0.06" />}
                <rect x={x + 24} y="516" width="34" height="34" rx="9" fill="var(--cb-green)" />
                <rect x={x + 24} y="572" width="190" height="12" rx="6" fill="var(--cb-ink)" fillOpacity="0.7" />
                <rect x={x + 24} y="596" width="250" height="8" rx="4" fill="var(--cb-ink)" fillOpacity="0.18" />
                <rect x={x + 24} y="614" width="210" height="8" rx="4" fill="var(--cb-ink)" fillOpacity="0.18" />
              </g>
            ))}
            <Sel x={100} y={492} w={330} h={160} anim="cardSel" />

            {/* code: the design turned into code */}
            <g className="cba-el cba-hide-still" style={a('code')}>
              <rect x="690" y="110" width="470" height="540" rx="16" fill="var(--cb-ink)" />
              <circle cx="716" cy="136" r="4.5" fill="var(--cb-paper)" fillOpacity="0.25" />
              <circle cx="732" cy="136" r="4.5" fill="var(--cb-paper)" fillOpacity="0.25" />
              <text x="756" y="141" fontSize="13" fill="var(--cb-paper)" fillOpacity="0.55">Home.jsx</text>
              {CODE_LINES.map(([indent, w], i) => (
                <g key={i}>
                  <text x="716" y={190 + i * 36} fontSize="11" fill="var(--cb-paper)" fillOpacity="0.25">{String(i + 1).padStart(2, '0')}</text>
                  <rect
                    className="cba-el"
                    x={750 + indent} y={181 + i * 36} width={w} height="11" rx="5.5"
                    fill={i % 3 === 1 ? 'var(--cb-green-soft)' : 'var(--cb-paper)'}
                    fillOpacity={i % 3 === 1 ? 0.9 : 0.32}
                    style={{ ...a('line', 'steps(8, end)'), transformBox: 'fill-box', transformOrigin: 'left center', animationDelay: `${i * 0.11}s` }}
                  />
                </g>
              ))}
            </g>
            </g>

            {/* phone: the same site, mobile */}
            <g className="cba-el" style={a('phone')}>
              <rect x="924" y="150" width="212" height="432" rx="34" fill="var(--cb-ink)" />
              <rect x="936" y="162" width="188" height="408" rx="24" fill="var(--cb-paper)" />
              <rect x="1002" y="170" width="56" height="12" rx="6" fill="var(--cb-ink)" />
              <rect x="952" y="196" width="18" height="18" rx="5" fill="var(--cb-green)" />
              <text x="976" y="210" fontSize="11" fontWeight="600" fill="var(--cb-ink)">Bedrijf</text>
              <rect x="1090" y="199" width="18" height="2" rx="1" fill="var(--cb-ink)" />
              <rect x="1090" y="205" width="18" height="2" rx="1" fill="var(--cb-ink)" />
              <rect x="1090" y="211" width="18" height="2" rx="1" fill="var(--cb-ink)" />
              <text className="serif" x="952" y="258" fontSize="26" letterSpacing="-0.8" fill="var(--cb-ink)">{B.demoTitle1}</text>
              <text className="serif" x="952" y="288" fontSize="26" letterSpacing="-0.6" fontStyle="italic" fill="var(--cb-green)">{B.demoTitle2}</text>
              <rect x="952" y="302" width="150" height="6" rx="3" fill="var(--cb-ink)" fillOpacity="0.18" />
              <rect x="952" y="314" width="118" height="6" rx="3" fill="var(--cb-ink)" fillOpacity="0.18" />
              <rect x="952" y="334" width="92" height="30" rx="15" fill="var(--cb-green)" />
              <text x="998" y="353" textAnchor="middle" fontSize="11" fontWeight="500" fill="var(--cb-paper)">{B.demoCta}</text>
              <rect x="952" y="380" width="156" height="104" rx="12" fill="var(--cb-ink)" />
              <circle cx="1078" cy="412" r="20" fill="var(--cb-green-soft)" fillOpacity="0.9" />
              <path d="M952 466 L996 432 L1030 456 L1056 440 L1108 474 V472 Q1108 484 1096 484 H964 Q952 484 952 472 Z" fill="var(--cb-paper)" fillOpacity="0.12" />
              <rect x="952" y="498" width="156" height="58" rx="10" fill="var(--cb-ink)" fillOpacity="0.06" />
              <rect x="964" y="510" width="20" height="20" rx="6" fill="var(--cb-green)" />
              <rect x="994" y="514" width="90" height="7" rx="3.5" fill="var(--cb-ink)" fillOpacity="0.6" />
              <rect x="994" y="528" width="70" height="5" rx="2.5" fill="var(--cb-ink)" fillOpacity="0.18" />
            </g>

            {/* live badge over the finished scene */}
            <g className="cba-el" style={{ ...a('liveBadge'), ...tl('center') }}>
              <rect x="291" y="18" width="350" height="50" rx="25" fill="var(--cb-green)" />
              <circle className="cba-pulse" cx="322" cy="43" r="7" fill="var(--cb-paper)" />
              <circle cx="322" cy="43" r="7" fill="var(--cb-paper)" />
              <text x="342" y="51" fontSize="22" fill="var(--cb-paper)">
                <tspan fontWeight="600">{B.liveOn}</tspan>
                <tspan dx="8" fillOpacity="0.85">{B.demoUrl}</tspan>
              </text>
            </g>

            {/* cursor */}
            <g className="cba-el cba-hide-still" style={a('cursor')}>
              <circle className="cba-el" r="16" fill="none" stroke="var(--cb-green)" strokeWidth="2.5" style={{ ...a('click'), transformBox: 'fill-box', transformOrigin: 'center' }} />
              <path d="M0 0 L0 23 L6.2 17.2 L10.6 27 L14.4 25.4 L10 15.8 L17.6 15.8 Z" fill="var(--cb-ink)" stroke="var(--cb-paper)" strokeWidth="1.6" strokeLinejoin="round" />
              <rect x="18" y="26" width="56" height="22" rx="11" fill="var(--cb-green)" />
              <text x="46" y="41" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--cb-paper)">Lucas</text>
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
