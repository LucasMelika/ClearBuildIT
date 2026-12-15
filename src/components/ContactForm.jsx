import { useState } from 'react';
import { useI18n, CONTACT, whatsappLink, mailLink } from '../i18n.jsx';

export const WhatsAppIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export const MailIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3.5 7l8.5 6 8.5-6" />
  </svg>
);

export default function ContactForm() {
  const { T } = useI18n();

  const [channel, setChannel] = useState('whatsapp');
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    projectType: T.form.projectTypes[0],
    message: '',
  });
  const [error, setError] = useState(null);
  const [opened, setOpened] = useState(null); // 'whatsapp' | 'email' | null
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const buildLines = () => {
    const lines = [
      T.form.waIntro,
      '',
      `${T.form.waName}: ${formData.name.trim()}`,
    ];
    if (formData.company.trim()) lines.push(`${T.form.waCompany}: ${formData.company.trim()}`);
    lines.push(`${T.form.waType}: ${formData.projectType}`);
    lines.push('', formData.message.trim());
    return lines;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);

    if (!formData.name.trim() || !formData.message.trim()) {
      setError(T.form.errorRequired);
      return;
    }

    const lines = buildLines();

    if (channel === 'whatsapp') {
      window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
    } else {
      const subject = `${T.form.mailSubject} · ${formData.name.trim()}${formData.company.trim() ? ` (${formData.company.trim()})` : ''}`;
      window.location.href = mailLink(subject, lines.join('\n'));
    }
    setOpened(channel);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — link still works */
    }
  };

  const isWa = channel === 'whatsapp';

  return (
    <>
      <style>{`
        .cb-form {
          --paper: #F6F2E8;
          --ink: #1A1815;
          --accent: #0B7E40;
          --wa: var(--cb-green);
          --rule: rgba(26,24,21,0.18);
          --muted: rgba(26,24,21,0.78);
          font-family: 'Geist', system-ui, sans-serif;
          color: var(--ink);
        }
        .cb-form-alert {
          display: flex; gap: 12px; align-items: flex-start;
          padding: 14px 16px;
          border: 1px solid var(--rule);
          border-radius: 14px;
          margin-bottom: 20px;
          font-size: 15px; line-height: 1.55;
        }
        .cb-form-alert--err { border-color: rgba(180,40,40,0.4); background: rgba(180,40,40,0.06); }
        .cb-form-alert b { font-weight: 500; display: block; margin-bottom: 2px; letter-spacing: -0.005em; }
        .cb-form-alert p { margin: 0; color: rgba(26,24,21,0.85); }
        .cb-form-alert svg { flex-shrink: 0; margin-top: 2px; }

        .cb-form-success {
          position: relative;
          margin-bottom: 24px;
          padding: 28px 24px 24px 28px;
          border: 1px solid var(--rule);
          border-radius: 18px;
          background: rgba(11,126,64,0.05);
          overflow: hidden;
          animation: cb-success-in 600ms cubic-bezier(.2,.7,.2,1) both;
        }
        @keyframes cb-success-in {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .cb-form-success::before {
          content: ""; position: absolute;
          left: 0; top: 0; height: 100%; width: 3px;
          background: var(--accent);
          transform: scaleY(0); transform-origin: top;
          animation: cb-success-bar 900ms cubic-bezier(.2,.7,.2,1) 200ms forwards;
        }
        @keyframes cb-success-bar { to { transform: scaleY(1); } }
        .cb-form-success-meta {
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 11px; font-weight: 500;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: var(--muted);
          display: flex; align-items: center; gap: 8px;
          margin-bottom: 14px;
        }
        .cb-form-success-meta .pulse {
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 0 3px rgba(11,126,64,0.18);
        }
        .cb-form-success h3 {
          font-family: 'Fraunces', 'Times New Roman', serif;
          font-weight: 400;
          font-variation-settings: "opsz" 144, "SOFT" 50;
          font-size: 30px; line-height: 1.1;
          letter-spacing: -0.025em;
          margin: 0 0 10px;
          color: var(--ink);
        }
        .cb-form-success h3 em {
          font-style: italic; font-weight: 300;
          color: var(--accent);
          font-variation-settings: "opsz" 144, "SOFT" 100;
        }
        .cb-form-success p {
          margin: 0;
          font-size: 15px; line-height: 1.55;
          color: rgba(26,24,21,0.72);
          max-width: 44ch;
        }
        .cb-form-fallback {
          margin-top: 14px;
          font-size: 13px; color: rgba(26,24,21,0.62);
          display: flex; flex-wrap: wrap; align-items: center; gap: 6px;
        }
        .cb-form-fallback a { color: var(--ink); text-decoration: none; border-bottom: 1px solid var(--accent); }
        .cb-form-fallback button {
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 10px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase;
          padding: 4px 9px; border-radius: 999px;
          border: 1px solid var(--rule); background: transparent; color: var(--ink);
          cursor: pointer;
        }
        .cb-form-fallback button:hover { border-color: var(--ink); }

        /* Channel switch */
        .cb-channel {
          display: grid; grid-template-columns: 1fr 1fr; gap: 6px;
          padding: 5px;
          border: 1px solid var(--rule);
          border-radius: 999px;
          margin-bottom: 22px;
          position: relative;
        }
        .cb-channel-label {
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 11px; font-weight: 600;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 8px;
        }
        .cb-channel button {
          display: inline-flex; align-items: center; justify-content: center; gap: 8px;
          padding: 12px 14px;
          border-radius: 999px;
          border: 1px solid transparent;
          background: transparent;
          color: rgba(26,24,21,0.62);
          font-family: 'Geist', sans-serif;
          font-size: 14px; font-weight: 500;
          letter-spacing: -0.005em;
          cursor: pointer;
          transition: background 200ms ease, color 200ms ease, border-color 200ms ease;
        }
        .cb-channel button:hover { color: var(--ink); }
        .cb-channel button[aria-pressed="true"] {
          background: var(--ink); color: var(--paper);
        }
        .cb-channel button[aria-pressed="true"] svg { color: var(--cb-green-soft); }
        .cb-channel button:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

        .cb-form-grid { display: grid; gap: 18px; }
        .cb-field { display: grid; gap: 6px; }
        .cb-field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        @media (max-width: 540px) { .cb-field-row { grid-template-columns: 1fr; } }
        .cb-field label {
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 12px; font-weight: 600;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--muted);
          display: flex; align-items: center; gap: 6px;
        }
        .cb-field label .req {
          color: var(--accent);
          font-family: 'Geist', sans-serif;
          font-size: 13px; letter-spacing: 0;
        }
        .cb-field input,
        .cb-field select,
        .cb-field textarea {
          width: 100%;
          font-family: 'Geist', sans-serif;
          font-size: 16px;
          color: var(--ink);
          background: transparent;
          border: 0;
          border-bottom: 1px solid var(--rule);
          border-radius: 0;
          padding: 10px 0;
          outline: none;
          letter-spacing: -0.005em;
          transition: border-color 200ms ease;
        }
        .cb-field textarea { resize: none; min-height: 110px; }
        .cb-field select {
          appearance: none;
          -webkit-appearance: none;
          -moz-appearance: none;
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%230B7E40' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 9l6 6 6-6'/></svg>");
          background-repeat: no-repeat;
          background-position: right 2px center;
          padding-right: 28px;
          cursor: pointer;
        }
        .cb-field select option {
          background: #F6F2E8;
          color: #1A1815;
          font-family: 'Geist', sans-serif;
        }
        .cb-field input::placeholder,
        .cb-field textarea::placeholder { color: rgba(26,24,21,0.5); }
        .cb-field input:focus,
        .cb-field select:focus,
        .cb-field textarea:focus { border-bottom-color: var(--accent); }

        .cb-form-submit {
          margin-top: 12px;
          display: inline-flex; align-items: center; justify-content: space-between;
          gap: 14px; padding: 18px 28px; width: 100%;
          background: var(--ink); color: var(--paper);
          border: 1px solid var(--ink); border-radius: 999px;
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 13px; font-weight: 600;
          letter-spacing: 0.08em; text-transform: uppercase;
          cursor: pointer;
          transition: background 220ms ease, border-color 220ms ease, transform 220ms ease;
        }
        .cb-form-submit:hover {
          background: var(--accent); border-color: var(--accent);
          transform: translateY(-1px);
        }
        .cb-form-submit:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
        .cb-form-submit svg { flex-shrink: 0; }
        .cb-form-note {
          font-family: 'Geist Mono', ui-monospace, monospace;
          font-size: 11px; letter-spacing: 0.04em;
          color: var(--muted);
          display: flex; align-items: center; gap: 8px;
          margin-top: 4px;
        }
        .cb-form-note .dot {
          width: 5px; height: 5px; border-radius: 50%;
          background: var(--accent); flex-shrink: 0;
        }
        .cb-form-note .dot--wa { background: var(--wa); }
        @media (prefers-reduced-motion: reduce) {
          .cb-form-success, .cb-form-success::before { animation: none; transform: none; opacity: 1; }
          .cb-form-submit:hover { transform: none; }
        }
      `}</style>

      <div className="cb-form">
        {opened && (
          <div className="cb-form-success" role="status">
            <div className="cb-form-success-meta">
              <span className="pulse" />
              {opened === 'whatsapp' ? T.form.successBadgeWhatsapp : T.form.successBadgeEmail}
            </div>
            <h3>{T.form.successTitlePre}<em>{T.form.successTitleEm}</em></h3>
            <p>{opened === 'whatsapp' ? T.form.successTextWhatsapp : T.form.successTextEmail}</p>
            <div className="cb-form-fallback">
              {opened === 'whatsapp' ? (
                <>
                  <span>{T.form.fallbackWhatsappPre}</span>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">{CONTACT.whatsappDisplay}</a>
                </>
              ) : (
                <>
                  <span>{T.form.fallbackPre}</span>
                  <a href={mailLink(T.form.mailSubject)}>{CONTACT.email}</a>
                  <button type="button" onClick={copyEmail}>{copied ? T.form.copied : T.form.copy}</button>
                </>
              )}
            </div>
          </div>
        )}

        {error && (
          <div className="cb-form-alert cb-form-alert--err" role="alert">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#B42828">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <b>{T.form.errorTitle}</b>
              <p>{error}</p>
            </div>
          </div>
        )}

        <form className="cb-form-grid" onSubmit={handleSubmit}>
          <div>
            <div className="cb-channel-label">{T.form.channelLabel}</div>
            <div className="cb-channel" role="group" aria-label={T.form.channelLabel}>
              <button type="button" aria-pressed={isWa} onClick={() => setChannel('whatsapp')}>
                <WhatsAppIcon size={16} />{T.form.channelWhatsapp}
              </button>
              <button type="button" aria-pressed={!isWa} onClick={() => setChannel('email')}>
                <MailIcon size={16} />{T.form.channelEmail}
              </button>
            </div>
          </div>

          <div className="cb-field-row">
            <div className="cb-field">
              <label htmlFor="cb-name">{T.form.name} <span className="req">*</span></label>
              <input
                id="cb-name" type="text" name="name" required autoComplete="name"
                value={formData.name} onChange={handleChange}
                placeholder={T.form.namePlaceholder}
              />
            </div>
            <div className="cb-field">
              <label htmlFor="cb-company">{T.form.company}</label>
              <input
                id="cb-company" type="text" name="company" autoComplete="organization"
                value={formData.company} onChange={handleChange}
                placeholder={T.form.companyPlaceholder}
              />
            </div>
          </div>

          <div className="cb-field">
            <label htmlFor="cb-type">{T.form.projectType}</label>
            <select id="cb-type" name="projectType" value={formData.projectType} onChange={handleChange}>
              {T.form.projectTypes.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>

          <div className="cb-field">
            <label htmlFor="cb-message">{T.form.message} <span className="req">*</span></label>
            <textarea
              id="cb-message" name="message" required rows={4}
              value={formData.message} onChange={handleChange}
              placeholder={T.form.messagePlaceholder}
            />
          </div>

          <button type="submit" className="cb-form-submit">
            <span>{isWa ? T.form.submitWhatsapp : T.form.submitEmail}</span>
            {isWa ? <WhatsAppIcon /> : <MailIcon />}
          </button>

          <div className="cb-form-note">
            <span className={`dot ${isWa ? 'dot--wa' : ''}`} />
            {isWa ? T.form.noteWhatsapp : T.form.noteEmail}
          </div>
        </form>
      </div>
    </>
  );
}
