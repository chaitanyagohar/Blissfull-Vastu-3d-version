import ArrowUpRight from '@/components/ui/ArrowUpRight';
import Link from 'next/link';
import { services } from '@/data/site';
import { bookHref } from '@/lib/links';
import Img from '@/components/media/Img';

export default function Services() {
  return (
    <section id="services" className="block" aria-labelledby="services-title">
      <div className="block-head">
        <h2 className="display h2" id="services-title">Choose your <em>consultation.</em></h2>
        <p className="label"><span>Delhi NCR &amp; online</span><br /><span>Hindi &amp; English</span></p>
      </div>
      <div className="tiles">
        {services.map((s) => (
          <article key={s.id} className="tile-card">
            <Img id={s.image} className="tile-img" sizes="(max-width: 820px) 92vw, 41vw" />
            <div className="tile-body">
              <div className="tile-top label">{s.index} · {s.id === 'vastu' ? 'For your space' : 'For your name & birth date'}</div>
              <h3 className="display">{s.id === 'vastu' ? 'Vastu' : 'Numerology'}</h3>
              <p>{s.text}</p>
              <div className="tile-actions">
                <Link className="btn btn-solid" href={s.path}>Explore {s.id === 'vastu' ? 'Vastu' : 'numerology'} →</Link>
                <Link href={bookHref(s.id)} className="link-btn">Enquire<span className="sr-only"> about {s.id}</span> <ArrowUpRight /></Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="service-links">
        <a className="link-btn" href="#philosophy">Try the interactive grid ↓</a>
        <a className="link-btn" href="#approach">How consultations work ↓</a>
      </div>
    </section>
  );
}
