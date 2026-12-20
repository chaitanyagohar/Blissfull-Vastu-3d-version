'use client';

import ArrowUpRight from '@/components/ui/ArrowUpRight';
import { useState } from 'react';
import { site, type ServiceId } from '@/data/site';
import { emailHref, extProps, whatsappHref } from '@/lib/links';
import s from './Enquiry.module.css';

function Choice({ label, options, value, onChange }: {
  label: string; options: string[]; value: string; onChange: (value: string) => void;
}) {
  return (
    <fieldset>
      <legend>{label}</legend>
      <div className={s.options}>
        {options.map(option => (
          <label key={option}>
            <input type="radio" name={label} checked={value === option} value={option}
              onChange={() => onChange(option)} />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Enquiry({ initial }: { initial: ServiceId }) {
  const [type, setType] = useState(initial === 'numerology' ? 'Numerology' : 'Vastu');
  const [mode, setMode] = useState('Online');
  const [language, setLanguage] = useState('Hindi');
  const [notice, setNotice] = useState('');
  const message = `Hello ${site.firstName}, I’d like to arrange a ${type} consultation in ${language}. My preference is ${mode.toLowerCase()}. Could you share your fees and next available dates?`;
  const c = site.contact;
  const wa = whatsappHref(message);
  const email = emailHref(message);

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setNotice('Message copied. Paste it into your conversation with Anshikaa.');
    } catch {
      setNotice('Select the message above to copy it manually.');
    }
  }

  return (
    <div id="enquiry" className={s.sheet} onChange={() => setNotice('')}>
      <Choice label="Consultation" options={['Vastu', 'Numerology']} value={type}
        onChange={v => { setType(v); if (v === 'Numerology' && mode === 'A site visit in Delhi NCR') setMode('Online'); }} />
      <Choice label="How would you like to meet?" options={type === 'Vastu' ? ['Online', 'In person', 'A site visit in Delhi NCR'] : ['Online', 'In person']} value={mode} onChange={setMode} />
      <Choice label="Language" options={site.languages} value={language} onChange={setLanguage} />
      <div className={s.draft}>
        <h2 className="label">Your message</h2>
        <p aria-live="polite">{message}</p>
        <button type="button" className={s.copy} onClick={copy}>Copy message</button>
        <p role="status">{notice}</p>
      </div>
      <div className={s.actions}>
        {wa && <a href={wa} {...extProps(wa)} className="btn btn-solid">Open WhatsApp <ArrowUpRight /></a>}
        {email && <a href={email} className="btn btn-line">Open email <ArrowUpRight /></a>}
        {c.bookingUrl && <a href={c.bookingUrl} {...extProps(c.bookingUrl)} className="btn btn-solid">View calendar <ArrowUpRight /></a>}
        {c.phone && <a href={`tel:${c.phone}`} className="btn btn-line">Call {c.phone}</a>}
      </div>
      <p className={s.hint}>
        {wa || email ? 'Review and send the message in your chosen app. Your session is confirmed only when you agree on a time with Anshikaa.'
          : c.bookingUrl || c.phone ? 'Have your preferences ready when you book. Copying this message does not reserve a time.'
          : 'Bookings aren’t open yet. You can copy your enquiry for later. Nothing has been sent.'}
      </p>
    </div>
  );
}
