import { Suspense } from 'react';
import { site } from '@/data/site';
import { pageMeta } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';
import { Label } from '@/components/practice/Shared';
import Enquiry from '@/components/practice/Enquiry';

const path = '/contact';
export const metadata = pageMeta({
  path,
  title: 'Contact & consultations · ' + site.brand,
  description:
    'Plan a Vastu or numerology consultation with Anshikaa Purii online or in person in Delhi NCR.',
});
export default function Contact() {
  const { phone, email, bookingUrl } = site.contact;
  return (
    <>
      <JsonLd
        path={path}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path },
        ]}
      />
      <section className="contact">
        <div className="wrap space split">
          <div>
            <Label>Contact</Label>
            <h1>
              Plan your <em>consultation</em>
            </h1>
            <p className="lead">
              Choose a session and prepare a message for Anshikaa. You can discuss availability and fees
              directly with her.
            </p>
            <h3>Delhi NCR &amp; online</h3>
            <p>Site visits for Vastu are available in Delhi, Gurugram, Noida, Ghaziabad and Faridabad.</p>
            {phone && (
              <a className="text-link" href={'tel:' + phone.replace(/\s/g, '')}>
                {phone}
              </a>
            )}
            {email && (
              <a className="text-link" href={'mailto:' + email}>
                {email}
              </a>
            )}
            {bookingUrl && (
              <a className="button" href={bookingUrl}>
                View booking calendar
              </a>
            )}
          </div>
          <Suspense fallback={<p>Loading enquiry options…</p>}>
            <Enquiry />
          </Suspense>
        </div>
      </section>
    </>
  );
}
