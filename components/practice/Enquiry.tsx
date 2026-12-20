'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { site } from '@/data/site';
import { whatsappHref } from '@/lib/links';

export default function Enquiry() {
  const query = useSearchParams();
  const initial = query.get('service') === 'numerology' ? 'Numerology' : 'Vastu';
  return <Message key={initial} initial={initial} />;
}

function Message({ initial }: { initial: string }) {
  const [service, setService] = useState(initial);
  const [mode, setMode] = useState('Online');
  const [language, setLanguage] = useState('English');
  const [note, setNote] = useState('');
  const [status, setStatus] = useState('');
  const message = `Hello ${site.firstName}, I’d like to arrange a ${service} consultation in ${language}. My preferred format is ${mode.toLowerCase()}.${note.trim() ? ' ' + note.trim() : ''} Could you share your availability and fees?`;
  const wa = whatsappHref(message);
  const email = site.contact.email;
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus('Message copied. You can paste it into your conversation with Anshikaa.');
    } catch {
      setStatus('Select the message above and copy it manually.');
    }
  }
  return (
    <div className="enquiry" onChange={() => setStatus('')}>
      <label htmlFor="session">Consultation</label>
      <div className="select">
        <select
          id="session"
          value={service}
          onChange={(e) => {
            setService(e.target.value);
            if (mode === 'Site visit') setMode('Online');
          }}
        >
          <option>Vastu</option>
          <option>Numerology</option>
        </select>
      </div>
      <div className="fields">
        <div>
          <label htmlFor="format">Format</label>
          <div className="select">
            <select id="format" value={mode} onChange={(e) => setMode(e.target.value)}>
              <option>Online</option>
              <option>In person</option>
              {service === 'Vastu' && <option>Site visit</option>}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="lang">Language</label>
          <div className="select">
            <select id="lang" value={language} onChange={(e) => setLanguage(e.target.value)}>
              {site.languages.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
      <label htmlFor="question">Your question (optional)</label>
      <textarea
        id="question"
        rows={2}
        value={note}
        maxLength={400}
        placeholder="What would you like to discuss?"
        onChange={(e) => setNote(e.target.value)}
      />
      <h3>Your message</h3>
      <p className="message">{message}</p>
      <div className="actions">
        {wa && (
          <a className="button" href={wa} target="_blank" rel="noopener noreferrer">
            Open WhatsApp
          </a>
        )}
        {email && (
          <a
            className={wa ? 'text-link' : 'button'}
            href={`mailto:${email}?subject=${service}%20consultation&body=${encodeURIComponent(message)}`}
          >
            Open email
          </a>
        )}
        <button className={wa || email ? 'text-link' : 'button'} onClick={copy}>
          Copy message
        </button>
      </div>
      <p className="hint" role="status">
        {status ||
          (wa || email
            ? 'Review and send your message in the app.'
            : 'Direct booking is unavailable. Copy this draft to share with Anshikaa. No request has been sent.')}
      </p>
    </div>
  );
}
