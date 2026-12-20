import JsonLd from '@/components/seo/JsonLd';
import { services } from '@/data/site';
import { Chart } from './Art';
import { Facts, Book, Label } from './Shared';

type Props = { id: 'vastu' | 'numerology'; topics: string[][]; children: React.ReactNode };
export default function ServicePage({ id, topics, children }: Props) {
  const service = services.find((s) => s.id === id)!;
  const vastu = id === 'vastu';
  return (
    <>
      <JsonLd
        path={service.path}
        service={service}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: service.title, path: service.path },
        ]}
      />
      <section className={'service-hero ' + id}>
        <div className="wrap space">
          <div>
            <Label>With Anshikaa Purii</Label>
            <h1>
              {vastu ? 'Vastu' : 'Numerology'}
              <br />
              <em>consultation</em>
            </h1>
            <p className="lead">
              {vastu
                ? 'Walk through your floor plan with Anshikaa. Explore how your entryway, rooms and the centre of your home or workplace relate to one another.'
                : 'Explore your name and birth date with Anshikaa, and talk through what the numbers suggest about a decision you’re facing.'}
            </p>
            <Book service={id} />
          </div>
          <Chart vastu={vastu} />
        </div>
      </section>
      <Facts />
      <section className="wrap space split">
        <div>
          <Label>During your session</Label>
          <h2>
            What we’ll <em>cover</em>
          </h2>
          <p className="lead">
            {vastu
              ? 'Bring your floor plan. You can also request a site visit in Delhi, Gurugram, Noida, Ghaziabad or Faridabad.'
              : 'Bring your name and date of birth. You can also try the Lo Shu calculator below before your session.'}
          </p>
        </div>
        <ol className="rows">
          {topics.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      {children}
      <div className="wrap space center">
        <h2>
          Meet <em>Anshikaa</em>
        </h2>
        <Book service={id} />
      </div>
    </>
  );
}
