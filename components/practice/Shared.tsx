import Link from 'next/link';
import { site } from '@/data/site';
import { Icon } from './Art';

export function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <span>
        <Icon name="star" />
      </span>
      {children}
    </p>
  );
}

export function Book({ service }: { service?: string }) {
  return (
    <Link className="button" href={service ? '/contact?service=' + service : '/contact'}>
      <Icon name="calendar" />
      {site.canBook ? 'Book' : 'Plan'} a consultation
    </Link>
  );
}

export function Facts() {
  return (
    <div className="facts">
      <div className="wrap">
        <div>
          <Icon name="pin" />
          Delhi NCR
        </div>
        <div>
          <Icon name="globe" />
          Online &amp; in person
        </div>
        <div>
          <Icon name="chat" />
          {site.languages.join(' & ')}
        </div>
      </div>
    </div>
  );
}

export function Process() {
  return (
    <section className="process space">
      <div className="wrap split">
        <div>
          <Label>The process</Label>
          <h2>
            What to <em>expect</em>
          </h2>
          <Book />
        </div>
        <ol className="rows">
          <li>
            <h3>Share your question</h3>
            <p>Bring a floor plan for Vastu, or your name and date of birth for numerology.</p>
          </li>
          <li>
            <h3>Meet with {site.firstName}</h3>
            <p>Talk through your questions online or in person, in Hindi or English.</p>
          </li>
          <li>
            <h3>Discuss practical steps</h3>
            <p>Consider how the reading applies to your space or the decision you’re making.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
