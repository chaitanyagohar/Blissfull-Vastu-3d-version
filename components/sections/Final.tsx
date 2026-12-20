import Image from 'next/image';
import { slot } from '@/data/media';
import { whatsappHref } from '@/lib/links';
import Button from '@/components/ui/Button';
import s from './Final.module.css';

export default function Final() {
  const wa = whatsappHref();
  return (
    <section id="contact" data-chapter="7" data-theme="dark" className={s.final} aria-labelledby="final-title">
      <Image src={slot('cta').file} alt="" fill sizes="100vw" style={{ objectFit: 'cover' }} />
      <div className={s.content}>
        <p className="label">Online · Delhi NCR</p>
        <h2 id="final-title" className="display">What would you like <em>to explore?</em></h2>
        <div className={s.actions}>
          <Button href="/contact" variant="solid">Book a consultation</Button>
          {wa && <Button href={wa}>WhatsApp</Button>}
        </div>
      </div>
    </section>
  );
}
