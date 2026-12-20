import JsonLd from '@/components/seo/JsonLd';
import { Portrait } from '@/components/practice/Art';
import { Label, Book, Facts, Process } from '@/components/practice/Shared';
import { site } from '@/data/site';
import { pageMeta } from '@/lib/seo';

const path = '/about';
export const metadata = pageMeta({ path, title: `About ${site.name} · ${site.brand}` });

export default function About() {
  return (
    <>
      <JsonLd
        path={path}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path },
        ]}
      />
      <section className="hero about">
        <div className="wrap hero-grid">
          <div className="intro">
            <Label>About the consultant</Label>
            <h1>
              {site.firstName} <em>Purii</em>
            </h1>
            <p className="lead">
              Anshikaa Purii offers Vastu and numerology consultations in Hindi and English.
            </p>
            <p>
              For a Vastu consultation, she studies the directions and layout of your home or workplace. In a
              numerology session, she reads your name and birth date together in the context of a question you
              bring.
            </p>
            <p>
              Meet online or in person, with site visits available across{' '}
              {site.areaServed.slice(0, -1).join(', ')} and Faridabad.
            </p>
            <Book />
          </div>
          <Portrait />
        </div>
      </section>
      <Facts />
      <Process />
    </>
  );
}
