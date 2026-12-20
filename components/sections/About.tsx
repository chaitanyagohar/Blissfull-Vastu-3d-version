import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/data/site';
import Placeholder from '@/components/ui/Placeholder';

export default function About() {
  const p = site.photo;
  const [first, ...rest] = site.name.split(' ');
  return (
    <section id="about" className="block about profile" aria-labelledby="about-title">
      <div className="about-media">
        {p ? (
          <figure>
            <div className="portrait tick"><Image src={p.src} alt={p.alt} fill sizes="(max-width: 900px) 92vw, 38vw" style={{ objectFit: 'cover', objectPosition: p.focus || 'center' }} /></div>
          </figure>
        ) : <Placeholder need="A real portrait of Anshikaa (4:5)." className="photo-ph" />}
      </div>
      <div className="about-copy">
        <p className="label">Meet your consultant</p>
        <h2 className="display name" id="about-title">{first} <em>{rest.join(' ')}</em></h2>
        <p className="label disciplines">{site.disciplines.join(' · ')} · Delhi NCR</p>
        {site.bio?.map((t, i) => <p key={i} className="lede">{t}</p>)}
        <dl className="facts">
          <div><dt className="label">Consultations</dt><dd>{site.modes.join(' · ')}</dd></div>
          <div><dt className="label">Languages</dt><dd>{site.languages.join(' · ')}</dd></div>
          <div><dt className="label">Serving</dt><dd>{site.areaServed.join(' · ')}</dd></div>
        </dl>
        <p className="note"><Link href="/about">Read more about {first} →</Link></p>
      </div>
    </section>
  );
}
