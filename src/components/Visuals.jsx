// Hero visuals for the deeper pages. Each one illustrates what its page is about.
// Pure SVG/CSS, colours from the three brand tokens, still under prefers-reduced-motion.

const VS = `
  .vs { position: relative; }
  .vs-card { background: var(--cb-paper); border: 1px solid rgba(26,24,21,0.1); border-radius: 22px; box-shadow: 0 40px 80px -40px rgba(26,24,21,0.45); }
  .vs-float { animation: vs-float 7s cubic-bezier(.45,0,.25,1) infinite alternate; }
  .vs-float-2 { animation: vs-float 8s cubic-bezier(.45,0,.25,1) 1s infinite alternate-reverse; }
  @keyframes vs-float { from { transform: translateY(0); } to { transform: translateY(-10px); } }
  .vs-pop { animation: vs-pop 6s cubic-bezier(.2,.7,.2,1) infinite both; }
  @keyframes vs-pop { 0%, 8% { opacity: 0; transform: translateY(10px) scale(.96); } 16%, 86% { opacity: 1; transform: none; } 96%, 100% { opacity: 0; transform: translateY(-6px); } }
  .vs-grow { transform-origin: bottom; animation: vs-grow 6s cubic-bezier(.2,.7,.2,1) infinite both; }
  @keyframes vs-grow { 0%, 10% { transform: scaleY(.1); } 30%, 86% { transform: scaleY(1); } 100% { transform: scaleY(.1); } }
  .vs-check { animation: vs-check 8s ease infinite both; }
  @keyframes vs-check { 0%, 6% { background: transparent; border-color: rgba(26,24,21,0.25); color: transparent; } 12%, 90% { background: var(--cb-green); border-color: var(--cb-green); color: var(--cb-paper); } 100% { background: transparent; border-color: rgba(26,24,21,0.25); color: transparent; } }
  .vs-typing span { display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: currentColor; margin: 0 2px; animation: vs-dot 1.2s ease-in-out infinite; }
  .vs-typing span:nth-child(2) { animation-delay: .15s; } .vs-typing span:nth-child(3) { animation-delay: .3s; }
  @keyframes vs-dot { 0%, 100% { opacity: .3; transform: translateY(0); } 50% { opacity: 1; transform: translateY(-3px); } }
  @media (prefers-reduced-motion: reduce) {
    .vs-float, .vs-float-2, .vs-pop, .vs-grow, .vs-check, .vs-typing span { animation: none !important; }
    .vs-check { background: var(--cb-green); border-color: var(--cb-green); color: var(--cb-paper); }
  }
`;

/** Apps and software: a phone app, a dashboard behind it and an AI automation chip. */
export function AppVisual({ lang = 'nl' }) {
  const t = lang === 'en'
    ? { hi: 'Good morning', appts: 'Today', a1: 'Intake call', a2: 'Delivery', a3: 'Review', dash: 'Dashboard', ai: 'Invoice processed by AI', week: 'This week' }
    : { hi: 'Goedemorgen', appts: 'Vandaag', a1: 'Intakegesprek', a2: 'Levering', a3: 'Evaluatie', dash: 'Dashboard', ai: 'Factuur verwerkt door AI', week: 'Deze week' };
  return (
    <div className="vs" style={{ height: 460 }} aria-hidden="true">
      <style>{VS}</style>
      <div className="vs-card vs-float-2" style={{ position: 'absolute', left: 0, top: 40, width: '72%', padding: 24 }}>
        <div style={{ display: 'flex', gap: 6, marginBottom: 18 }}>{[0, 1, 2].map((i) => <span key={i} style={{ width: 9, height: 9, borderRadius: 9, background: 'rgba(26,24,21,0.15)' }} />)}</div>
        <div style={{ fontSize: 13, color: 'rgba(26,24,21,0.6)', marginBottom: 4 }}>{t.dash}</div>
        <div style={{ fontFamily: 'Fraunces, serif', fontSize: 26, marginBottom: 18 }}>{t.week}</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 130 }}>
          {[48, 72, 56, 94, 80, 110, 88].map((h, i) => (
            <div key={i} className="vs-grow" style={{ flex: 1, height: h, borderRadius: 8, background: i === 5 ? 'var(--cb-green)' : 'color-mix(in oklab, var(--cb-green) 22%, var(--cb-paper))', animationDelay: `${i * 0.08}s` }} />
          ))}
        </div>
      </div>
      <div className="vs-float" style={{ position: 'absolute', right: 0, top: 0, width: 210, height: 430, borderRadius: 36, background: 'var(--cb-ink)', padding: 11, boxShadow: '0 40px 80px -30px rgba(26,24,21,0.6)' }}>
        <div style={{ height: '100%', borderRadius: 26, background: 'var(--cb-paper)', padding: '34px 16px 16px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 10, left: '50%', transform: 'translateX(-50%)', width: 64, height: 16, borderRadius: 10, background: 'var(--cb-ink)' }} />
          <div style={{ fontSize: 12, color: 'rgba(26,24,21,0.6)' }}>{t.hi}</div>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: 22, margin: '2px 0 14px' }}>{t.appts}</div>
          {[[t.a1, '09:30'], [t.a2, '13:00'], [t.a3, '16:15']].map(([n, time], i) => (
            <div key={n} className="vs-pop" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 10, borderRadius: 14, background: 'var(--cb-paper-2)', marginBottom: 8, animationDelay: `${i * 0.35}s` }}>
              <span style={{ width: 28, height: 28, borderRadius: 9, background: i === 0 ? 'var(--cb-green)' : 'rgba(26,24,21,0.12)' }} />
              <span style={{ fontSize: 12, fontWeight: 600, flex: 1 }}>{n}</span>
              <span style={{ fontSize: 11, color: 'rgba(26,24,21,0.6)' }}>{time}</span>
            </div>
          ))}
          <div style={{ position: 'absolute', left: 16, right: 16, bottom: 16, height: 40, borderRadius: 20, background: 'var(--cb-green)' }} />
        </div>
      </div>
      <div className="vs-pop" style={{ position: 'absolute', left: '18%', bottom: 18, display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderRadius: 16, background: 'var(--cb-ink)', color: 'var(--cb-paper)', fontSize: 14, fontWeight: 500, boxShadow: '0 20px 40px -20px rgba(26,24,21,0.6)', animationDelay: '1.2s' }}>
        <span style={{ width: 22, height: 22, borderRadius: 7, background: 'var(--cb-green)', display: 'grid', placeItems: 'center', fontSize: 13 }}>✓</span>{t.ai}
      </div>
    </div>
  );
}

/** Web design and branding: a design-system board with colours, type and components. */
export function BrandVisual({ lang = 'nl' }) {
  const t = lang === 'en' ? { colours: 'Colours', type: 'Typography', comp: 'Components', btn: 'Request a quote', ghost: 'Read more' } : { colours: 'Kleuren', type: 'Typografie', comp: 'Onderdelen', btn: 'Offerte aanvragen', ghost: 'Lees meer' };
  const sw = [['#F6F2E8', 'Papier'], ['#1A1815', 'Inkt'], ['#0B7E40', 'Groen']];
  return (
    <div className="vs vs-card vs-float" style={{ padding: 28, display: 'grid', gap: 22 }} aria-hidden="true">
      <style>{VS}</style>
      <div>
        <div style={{ fontSize: 13, color: 'rgba(26,24,21,0.6)', marginBottom: 10 }}>{t.colours}</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {sw.map(([c, n], i) => (
            <div key={c} className="vs-pop" style={{ animationDelay: `${i * 0.3}s` }}>
              <div style={{ height: 70, borderRadius: 14, background: c, border: '1px solid rgba(26,24,21,0.12)' }} />
              <div style={{ fontSize: 12, marginTop: 6, fontWeight: 600 }}>{n}</div>
              <div style={{ fontSize: 11, color: 'rgba(26,24,21,0.55)', fontFamily: 'Geist Mono, monospace' }}>{c}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="vs-pop" style={{ padding: 18, borderRadius: 14, background: 'var(--cb-paper-2)', animationDelay: '1s' }}>
          <div style={{ fontSize: 12, color: 'rgba(26,24,21,0.6)' }}>{t.type}</div>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: 54, lineHeight: 1, letterSpacing: '-0.03em', marginTop: 6 }}>Aa <em style={{ color: 'var(--cb-green)', fontWeight: 300 }}>Aa</em></div>
          <div style={{ fontSize: 11, color: 'rgba(26,24,21,0.55)', marginTop: 6 }}>Fraunces / Geist</div>
        </div>
        <div className="vs-pop" style={{ padding: 18, borderRadius: 14, background: 'var(--cb-paper-2)', display: 'grid', gap: 10, alignContent: 'start', animationDelay: '1.3s' }}>
          <div style={{ fontSize: 12, color: 'rgba(26,24,21,0.6)' }}>{t.comp}</div>
          <span style={{ padding: '10px 14px', borderRadius: 999, background: 'var(--cb-ink)', color: 'var(--cb-paper)', fontSize: 12, fontWeight: 500, textAlign: 'center' }}>{t.btn}</span>
          <span style={{ padding: '9px 14px', borderRadius: 999, border: '1px solid rgba(26,24,21,0.25)', fontSize: 12, textAlign: 'center' }}>{t.ghost}</span>
        </div>
      </div>
    </div>
  );
}

/** Process: four phases ticking off in a loop. */
export function ProcessVisual({ steps }) {
  return (
    <div className="vs vs-card vs-float" style={{ padding: 28 }} aria-hidden="true">
      <style>{VS}</style>
      <div style={{ display: 'grid', gap: 12 }}>
        {steps.map((s, i) => (
          <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 18px', borderRadius: 16, background: 'var(--cb-paper-2)' }}>
            <span className="vs-check" style={{ width: 26, height: 26, borderRadius: 999, border: '2px solid', display: 'grid', placeItems: 'center', fontSize: 14, fontWeight: 700, animationDelay: `${i * 1.4}s`, flex: 'none' }}>✓</span>
            <span style={{ fontWeight: 600, fontSize: 16 }}>{s}</span>
            <span style={{ marginLeft: 'auto', height: 8, width: `${40 + i * 12}%`, maxWidth: 140, borderRadius: 8, background: 'rgba(26,24,21,0.08)' }} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** FAQ: a question bubble and an answer being typed. */
export function ChatVisual({ q, a }) {
  return (
    <div className="vs" style={{ display: 'grid', gap: 14 }} aria-hidden="true">
      <style>{VS}</style>
      <div className="vs-card vs-pop" style={{ justifySelf: 'end', maxWidth: '78%', padding: '16px 20px', borderRadius: '22px 22px 6px 22px', background: 'var(--cb-ink)', color: 'var(--cb-paper)', fontSize: 16 }}>{q}</div>
      <div className="vs-card vs-pop" style={{ justifySelf: 'start', maxWidth: '84%', padding: '16px 20px', borderRadius: '22px 22px 22px 6px', fontSize: 16, lineHeight: 1.55, animationDelay: '.8s' }}>{a}</div>
      <div className="vs-card" style={{ justifySelf: 'start', padding: '14px 18px', borderRadius: 18, color: 'var(--cb-green)' }}>
        <span className="vs-typing"><span /><span /><span /></span>
      </div>
    </div>
  );
}

/** Work: a loose stack of client logo tiles. */
export function LogoStack({ logos }) {
  const pos = [[0, 30, -4], [46, 0, 3], [8, 150, 2], [52, 130, -3], [2, 270, -2], [48, 260, 4]];
  return (
    <div className="vs" style={{ height: 400 }} aria-hidden="true">
      <style>{VS}</style>
      {logos.slice(0, 6).map((l, i) => (
        <div key={l.name} style={{ position: 'absolute', left: `${pos[i][0]}%`, top: pos[i][1], width: '50%', transform: `rotate(${pos[i][2]}deg)` }}>
        <div className={`vs-card ${i % 2 ? 'vs-float-2' : 'vs-float'}`} style={{ height: 104, display: 'grid', placeItems: 'center', padding: '0 20px', background: i === 1 ? 'var(--cb-paper-2)' : 'var(--cb-paper)' }}>
          {l.word
            ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontWeight: 800, fontSize: 15 }}><img src={l.src} alt="" style={{ height: 38, mixBlendMode: 'multiply' }} />{l.word}</span>
            : l.src ? <img src={l.src} alt="" style={{ maxHeight: l.tall ? 80 : 52, maxWidth: '100%', mixBlendMode: 'multiply' }} /> : <span style={{ fontWeight: 800, fontSize: 22 }}>{l.name.toUpperCase()}</span>}
        </div>
        </div>
      ))}
    </div>
  );
}
