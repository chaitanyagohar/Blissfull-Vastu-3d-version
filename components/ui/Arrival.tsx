import { headers } from 'next/headers';
import { site } from '@/data/site';
import Mark from '@/components/brand/Mark';
import s from './Arrival.module.css';

// A nonce-authorized bootstrap runs as the page is parsed. With scripts disabled
// the screen stays hidden. It never gates the server-rendered page or the canvas.
const bootstrap = `(() => {
  const screen = document.getElementById('arrival');
  const skip = screen?.querySelector('button');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!skip || reduced.matches || location.hash || scrollY || document.visibilityState === 'hidden') return;
  try {
    const key = 'blissfull:intro';
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, 'seen');
  } catch { return; }

  const events = new AbortController();
  const options = { signal: events.signal, passive: true };
  const dismiss = () => {
    events.abort();
    screen.removeAttribute('data-arrival');
  };
  skip.addEventListener('click', dismiss, options);
  ['keydown', 'wheel', 'touchmove', 'scroll', 'hashchange', 'pagehide'].forEach(name =>
    window.addEventListener(name, dismiss, options)
  );
  reduced.addEventListener('change', dismiss, options);
  const timeout = setTimeout(dismiss, 3100);
  events.signal.addEventListener('abort', () => clearTimeout(timeout));
  screen.dataset.arrival = 'drawing';

  const drawing = new Promise(resolve => setTimeout(resolve, 1250));
  const image = new Promise(resolve => {
    const wait = () => {
      const hero = document.getElementById('courtyard-image');
      if (!hero?.decode) return resolve();
      hero.decode().then(resolve, resolve);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wait, { once: true, signal: events.signal });
    else wait();
  });
  Promise.all([drawing, image]).then(() => {
    if (events.signal.aborted) return;
    screen.dataset.arrival = 'opening';
    setTimeout(dismiss, 550);
  });
})();`;

export default async function Arrival() {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  return (
    <>
      {/* Only the transient data-arrival attribute changes before hydration. */}
      <div id="arrival" className={s.screen} suppressHydrationWarning>
        <div className={s.identity} role="status">
          <span className="sr-only">Loading </span>
          <div className={s.dial} aria-hidden="true">
            <svg viewBox="0 0 164 164" fill="none" stroke="currentColor">
              {Array.from({length: 48}, (_, n) => (
                <path key={n} transform={`rotate(${n * 7.5} 82 82)`} d={n % 6 ? 'M82 5v4' : 'M82 0v10'} />
              ))}
            </svg>
            <Mark className={s.symbol} />
          </div>
          <span className={s.name}>{site.brand}</span>
          <span className={s.signature}>By {site.name}</span>
        </div>
        <button type="button" className={s.skip}>Skip intro <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor"><path d="M3 13 13 3M3 3h10v10" /></svg></button>
      </div>
      <script nonce={nonce} dangerouslySetInnerHTML={{ __html: bootstrap }} />
    </>
  );
}
