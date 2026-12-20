'use client';
import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { setWorld } from '@/lib/world';
import { LOSHU, readDate } from '@/lib/numerology';
import { bookHref } from '@/lib/links';
import { grahaOfNumber } from '@/data/navagraha';

type Result = NonNullable<ReturnType<typeof readDate>>;

export default function Numerology() {
  const [cur, setCur] = useState(5);
  const [dob, setDob] = useState('');
  const [res, setRes] = useState<Result | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    setWorld({ dob: res, hoverNumber: cur });
    return () => setWorld({ dob: null, hoverNumber: 0 });
  }, [cur, res]);

  function submit(e: FormEvent) {
    e.preventDefault();
    const result = readDate(dob);
    if (!result) {
      setError('Enter a valid birth date between 1 January 1900 and today.');
      return;
    }
    setError('');
    setRes(result);
    setCur(result.root);
    setDob('');
  }
  const graha = grahaOfNumber(cur);
  return (
    <section id="numerology" data-chapter="3" className="chapter" aria-labelledby="num-title">
      <div className="stage">
        <div className="split-copy">
          <p className="label">02 · Numerology</p>
          <h2 id="num-title" className="display h2">Your numbers <em>at a glance.</em></h2>
          <p className="lede">Every row, column and diagonal in the Lo Shu square adds up to 15. Choose a number or see how often each appears in your birth date.</p>
          <div className="number-panel">
            <div className="lo-grid" role="group" aria-label="Lo Shu square">
              {LOSHU.map(n => (
                <button key={n} aria-pressed={cur === n} onClick={() => setCur(n)}
                  aria-label={res ? `${n}, count ${res.counts[n]}` : String(n)}>
                  {n}{res && <small>×{res.counts[n]}</small>}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              <p className="display">{cur} · {graha.sk}</p>
              <p>{graha.en} · {graha.colourName}</p>
              {res && <p>Appears {res.counts[cur]} {res.counts[cur] === 1 ? 'time' : 'times'}</p>}
            </div>
          </div>
          {!res ? (
            <form className="dob" onSubmit={submit} noValidate>
              <label htmlFor="dob" className="label">Your date of birth</label>
              <div className="dob-row">
                <input id="dob" type="date" value={dob} min="1900-01-01" required
                  onChange={e => { setDob(e.target.value); setError(''); }}
                  autoComplete="off" aria-invalid={!!error} aria-describedby="dob-note" />
                <button type="submit" className="link-btn">Build my grid →</button>
              </div>
              <p id="dob-note" className="dob-note" role="status">{error || 'Your birth date stays on this device.'}</p>
            </form>
          ) : (
            <div className="dob-result" role="status">
              <p>Root number <strong>{res.root} · {grahaOfNumber(res.root).sk}</strong></p>
              <p>Destiny number <strong>{res.destiny} · {grahaOfNumber(res.destiny).sk}</strong></p>
              <div className="dob-actions">
                <Link href={bookHref('numerology')} className="link-btn">Discuss my reading →</Link>
                <button className="link-btn" onClick={() => { setRes(null); setCur(5); }}>Clear</button>
              </div>
            </div>
          )}
          <p className="note"><Link href="/numerology-consultation">About numerology consultations →</Link></p>
        </div>
      </div>
    </section>
  );
}
