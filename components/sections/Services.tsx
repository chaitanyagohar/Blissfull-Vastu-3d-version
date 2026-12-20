import Link from 'next/link';
import { services } from '@/data/site';
import { bookHref } from '@/lib/links';
import Button from '@/components/ui/Button';
import Img from '@/components/media/Img';

export default function Services() {
  return (
    <section id="services" className="block" aria-labelledby="services-title">
      <div className="block-head"><p className="label">Consultations</p><h2 className="display h2" id="services-title">Two ways to <em>begin.</em></h2></div>
      <div className="tiles">
        {services.map((s) => (
          <article key={s.id} className="tile-card">
            <Img id={s.image} className="tile-img" sizes="(max-width: 820px) 92vw, 45vw" />
            <div className="tile-body">
              <div className="tile-top label">{s.index} · {s.id === 'vastu' ? 'For your space' : 'For your name & birth date'}</div>
              <h3 className="display">{s.id === 'vastu' ? 'Vastu' : 'Numerology'}</h3>
              <p>{s.text}</p>
              <div className="tile-actions">
                <Button href={bookHref(s.id)} variant="solid">Enquire<span className="sr-only"> about {s.id}</span></Button>
                <Link className="link-btn" href={s.path}>Explore {s.id === "vastu" ? "Vastu" : "numerology"}</Link>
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
