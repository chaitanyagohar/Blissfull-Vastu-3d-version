/** These values ship to the browser. Never put credentials here. */
export function publicConfig({
  url = '', live = '', whatsapp = '', phone = '', email = '', bookingUrl = '',
  instagram = '', facebook = '', youtube = ''
} = {}) {
  function web(value, label) {
    if (!value) return null;
    const u = new URL(value);
    if (u.protocol !== 'https:' || u.username || u.password || !u.hostname.includes('.') ||
        /(^|\.)(example\.(com|net|org)|localhost|invalid|test)$/i.test(u.hostname)) {
      throw new Error('Use a public HTTPS URL for ' + label);
    }
    return u.href;
  }
  function number(value) {
    if (!value) return null;
    const formatted = value.trim().replace(/[ ()-]/g, '');
    if (!/^\+?[1-9]\d{7,14}$/.test(formatted) || /0{9}$/.test(formatted)) {
      throw new Error('Enter a phone number including country code');
    }
    return '+' + formatted.replace(/^\+/, '');
  }
  if (email && (!/^[\w.+-]+@[\w-]+(?:\.[\w-]+)+$/.test(email) || /@example\.(com|net|org)$/i.test(email))) {
    throw new Error('Invalid public contact email');
  }
  const origin = web(url, 'site');
  if (origin && new URL(origin).origin + '/' !== origin) throw new Error('Site URL must be an origin');
  const contact = {
    phone: number(phone), whatsapp: number(whatsapp),
    email: email || null, bookingUrl: web(bookingUrl, 'booking')
  };
  if (live === 'true' && (!origin || !Object.values(contact).some(Boolean))) {
    throw new Error('Live mode requires NEXT_PUBLIC_SITE_URL and a contact channel');
  }
  const social = [
    { label: 'Instagram', url: web(instagram, 'Instagram') },
    { label: 'Facebook', url: web(facebook, 'Facebook') },
    { label: 'YouTube', url: web(youtube, 'YouTube') }
  ].filter(s => s.url);
  return {
    url: origin ? new URL(origin).origin : 'http://localhost:3000',
    stage: live === 'true' ? 'live' : 'preview', contact, social
  };
}

export const config = publicConfig({
  url: process.env.NEXT_PUBLIC_SITE_URL,
  live: process.env.NEXT_PUBLIC_LIVE,
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP,
  phone: process.env.NEXT_PUBLIC_PHONE,
  email: process.env.NEXT_PUBLIC_EMAIL,
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL,
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM,
  facebook: process.env.NEXT_PUBLIC_FACEBOOK,
  youtube: process.env.NEXT_PUBLIC_YOUTUBE
});
