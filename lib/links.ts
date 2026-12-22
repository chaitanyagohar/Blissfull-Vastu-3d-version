import { site, type ServiceId } from '@/data/site';

export function whatsappHref(message = 'Hello Anshikaa, I’d like to ask about a consultation.', number = site.contact.whatsapp) {
  return number ? `https://wa.me/${number.slice(1)}?text=${encodeURIComponent(message)}` : null;
}
export function emailHref(message: string, email = site.contact.email) {
  return email ? `mailto:${email}?subject=Consultation%20request&body=${encodeURIComponent(message)}` : null;
}
export function bookHref(service?: ServiceId) {
  return service ? `/contact?service=${service}` : '/contact';
}
export const extProps = (h: string) => (/^https?:/.test(h) ? { target: '_blank', rel: 'noopener noreferrer' } : {});
