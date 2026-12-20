import PageShell from '@/components/pages/PageShell';
import Enquiry from '@/components/pages/Enquiry';
import JsonLd from '@/components/seo/JsonLd';
import { site } from '@/data/site';
import { pageMeta } from '@/lib/seo';

const path = '/contact';
export const metadata = pageMeta({ path, title: `Contact & Booking · ${site.brand}`,
  description: 'Plan a Vastu or numerology consultation with Anshikaa Purii online or in person in Delhi NCR.' });

export default async function ContactPage({ searchParams }: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const initial = (await searchParams).service === 'numerology' ? 'numerology' : 'vastu';
  const c = site.contact;
  return (
    <PageShell crumb="Contact">
      <JsonLd path={path} crumbs={[{ name: 'Home', path: '/' }, { name: 'Contact', path }]} />
      <section className="pg-hero pg-enquiry">
        <div className="pg-wrap pg-split">
          <div>
            <p className="label">Consultations with {site.name}</p>
            <h1 className="display pg-h1">Plan your <em>consultation.</em></h1>
            <p className="pg-lede">Choose how you’d like to meet and prepare a message to ask about fees and availability. You can share your floor plan or birth details directly with Anshikaa later.</p>
            <address className="pg-contact">
              <dl className="pg-dl">
                {c.phone && <div><dt className="label">Phone</dt><dd><a href={`tel:${c.phone}`}>{c.phone}</a></dd></div>}
                {c.email && <div><dt className="label">Email</dt><dd><a href={`mailto:${c.email}`}>{c.email}</a></dd></div>}
                <div><dt className="label">Languages</dt><dd>{site.languages.join(' · ')}</dd></div>
                <div><dt className="label">Delhi NCR</dt><dd>{site.areaServed.join(', ')}</dd></div>
              </dl>
            </address>
          </div>
          <Enquiry key={initial} initial={initial} />
        </div>
      </section>
    </PageShell>
  );
}
