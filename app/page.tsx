import Link from 'next/link';
import JsonLd from '@/components/seo/JsonLd';
import { pageMeta } from '@/lib/seo';
import { site, services } from '@/data/site';
import { Portrait, Icon, Chart } from '@/components/practice/Art';
import { Label, Book, Facts, Process } from '@/components/practice/Shared';

export const metadata = pageMeta({ path: '/' });
const questions = [
  [
    'Which consultation should I choose?',
    'Choose Vastu if your question is about the layout of a home or workplace. Choose numerology to explore the numbers in your name and date of birth.',
  ],
  [
    'Can I have a consultation online?',
    'Yes. Both consultations are available online and in person, in Hindi or English.',
  ],
  [
    'Where are site visits available?',
    'Anshikaa visits homes and workplaces across Delhi NCR, including Delhi, Gurugram, Noida, Ghaziabad and Faridabad.',
  ],
  [
    'What should I prepare before we meet?',
    'For Vastu, have your floor plan ready and note which direction is north if you know it. For numerology, bring your name and date of birth. Think about the questions you want to discuss.',
  ],
];

export default function Home() {
  return (
    <>
      <JsonLd path="/" />
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="intro">
            <Label>With {site.name}</Label>
            <h1>
              Vastu <span>&amp;</span>
              <br />
              <em>Numerology</em>
            </h1>
            <p className="lead">
              Personal guidance for your home, workplace and life decisions through traditional Vastu and
              numerology.
            </p>
            <div className="actions">
              <Book />
              <a className="text-link" href="#services">
                Explore services <Icon name="down" />
              </a>
            </div>
          </div>
          <Portrait />
        </div>
      </section>
      <Facts />
      <section id="services" className="wrap space">
        <div className="center">
          <Label>Services</Label>
          <h2>
            Choose your <em>consultation</em>
          </h2>
        </div>
        <div className="services">
          {services.map((s) => (
            <Link href={s.path} className={'service ' + s.id} key={s.id}>
              <Chart vastu={s.id === 'vastu'} />
              <div>
                <h3>{s.id === 'vastu' ? 'Vastu' : 'Numerology'}</h3>
                <p>
                  {s.id === 'vastu'
                    ? 'Read the directions, rooms and centre of your floor plan to understand how you use your space.'
                    : 'Explore the numbers in your name and date of birth, from your root number to your Lo Shu grid.'}
                </p>
                <span className="text-link">Explore {s.id === 'vastu' ? 'Vastu' : 'numerology'}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Process />
      <section id="faq" className="wrap space split">
        <div>
          <Label>FAQs</Label>
          <h2>
            Common <em>questions</em>
          </h2>
        </div>
        <div>
          {questions.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
