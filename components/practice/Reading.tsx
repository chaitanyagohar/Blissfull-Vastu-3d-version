'use client';

import { useState, type FormEvent } from 'react';
import { LOSHU, readDate } from '@/lib/numerology';
import { Label } from './Shared';

export default function Reading() {
  const [result, setResult] = useState<ReturnType<typeof readDate>>(null);
  const [error, setError] = useState('');
  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const date = String(new FormData(event.currentTarget).get('dob'));
    const reading = readDate(date);
    if (!reading || new Date(date + 'T00:00') > new Date()) {
      setError('Choose a valid birth date from 1900 to today.');
      return;
    }
    setResult(reading);
    setError('');
  }
  return (
    <section className="process">
      <div className="wrap space split tool">
        <div>
          <Label>Numerology calculator</Label>
          <h2>
            Your <em>Lo Shu grid</em>
          </h2>
          <p>
            Each digit in your date of birth has a place in the square. Repeated digits appear together. Zero
            is left out.
          </p>
          <form onSubmit={calculate} noValidate>
            <label htmlFor="dob">Date of birth</label>
            <div className="date-row">
              <input
                name="dob"
                id="dob"
                type="date"
                min="1900-01-01"
                required
                aria-describedby="notice"
                onChange={() => {
                  setError('');
                  setResult(null);
                }}
              />
              <button className="button">Build my grid</button>
            </div>
            <p id="notice" role="status" className="hint">
              {error || 'Calculated on this device. Your birth date stays private.'}
            </p>
          </form>
        </div>
        <div className="reading" aria-live="polite">
          <div className="square" aria-label={result ? 'Your birth date grid' : 'Lo Shu reference grid'}>
            {LOSHU.map((n) => (
              <div key={n} className={result && !result.counts[n] ? 'absent' : ''} style={result && result.counts[n] > 3 ? { fontSize: '1.25rem' } : undefined}>
                {result ? String(n).repeat(result.counts[n]) || '–' : n}
              </div>
            ))}
          </div>
          {result ? (
            <>
              <p>
                Root number <strong>{result.root}</strong> · Destiny number <strong>{result.destiny}</strong>
              </p>
              <p className="hint">
                Missing digits{' '}
                {LOSHU.filter((n) => !result.counts[n])
                  .sort()
                  .join(', ')}
              </p>
            </>
          ) : (
            <p>Lo Shu reference grid</p>
          )}
        </div>
      </div>
    </section>
  );
}
