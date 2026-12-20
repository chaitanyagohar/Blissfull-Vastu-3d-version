import ArrowUpRight from '@/components/ui/ArrowUpRight';
import Link from 'next/link';
import PageShell from './PageShell';
import JsonLd from '@/components/seo/JsonLd';
import Img from '@/components/media/Img';
import Plate from '@/components/editorial/Plate';
import { site, type Service } from '@/data/site';
import { bookHref } from '@/lib/links';
import { LOSHU } from '@/lib/numerology';

export default function Consultation({ service, topics }: { service: Service; topics: string[][] }) {
  const vastu = service.id === 'vastu';
  const book = bookHref(service.id);
  return (
    <PageShell crumb={service.title}>
      <JsonLd path={service.path} service={service} crumbs={[{ name: 'Home', path: '/' }, { name: service.title, path: service.path }]} />
      <section className={`pg-hero ${vastu ? 'pg-cream' : 'pg-peach'}`}>
        <div className="pg-wrap pg-split">
          <div>
            <p className="label">Online &amp; Delhi NCR · {site.languages.join(' & ')}</p>
            <h1 className="display pg-h1">{vastu ? 'Vastu' : 'Numerology'} <em>consultation</em></h1>
            <p className="pg-lede">{service.text}</p>
            <div className="pg-actions">
              <Link className="btn btn-solid" href={book}>Book a {vastu ? 'Vastu' : 'numerology'} consultation</Link>
              <Link className="link-btn" href={`/#${service.id}`}>
                {vastu ? 'Explore the nine zones' : 'Try the Lo Shu grid'} →
              </Link>
            </div>
          </div>
          {vastu ? <Plate /> : (
            <div className="pg-loshu" aria-label="The Lo Shu square" role="img">
              {LOSHU.map(n => <span key={n} className="display">{n}</span>)}
            </div>
          )}
        </div>
      </section>
      <section className="pg-sec pg-cream">
        <div className="pg-wrap pg-split pg-topics">
          <div>
            <h2 className="display pg-h2">Inside a <em>session.</em></h2>
            <Img id={service.image} sizes="(max-width: 820px) 90vw, 44vw" />
          </div>
          <ol className="pg-list">
            {topics.map(([title, detail], i) => (
              <li key={title}>
                <span className="label">0{i + 1}</span>
                <div><h3 className="display">{title}</h3><p>{detail}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="pg-sec pg-greige">
        <div className="pg-wrap pg-split pg-facts">
          <div>
            <h2 className="display pg-h2">What to <em>bring.</em></h2>
            <p className="pg-lede">{vastu
              ? 'Have a floor plan handy and mark the main entrance. Think of a room you’d like to use differently or a layout decision you’re weighing.'
              : 'Bring the spelling of the name you use, your date of birth and one question you’d like to explore. You can share these directly during your session.'}</p>
            <Link className="btn btn-solid" href={book}>Ask about fees &amp; availability <ArrowUpRight /></Link>
          </div>
          <dl>
            <div><dt className="label">Formats</dt><dd>{(vastu ? site.modes : site.modes.slice(0, 2)).join(' · ')}</dd></div>
            <div><dt className="label">Languages</dt><dd>{site.languages.join(' · ')}</dd></div>
            <div><dt className="label">Delhi NCR</dt><dd>{site.areaServed.join(' · ')}</dd></div>
          </dl>
        </div>
      </section>
    </PageShell>
  );
}
