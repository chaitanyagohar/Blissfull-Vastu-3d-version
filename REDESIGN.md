# Blissfull Vastu

The redesigned pages use the existing Next.js App Router project. Run `npm ci --ignore-scripts`, then `npm run dev`. Use `npm run build` for the production build. Set `STATIC_EXPORT=true` in your build environment to serve the generated `out/` directory on a static host. The private preview uses this mode.

## Before launch

Add verified public details to your host's environment or a local `.env.local` file. Rebuild after changing them. Never put secrets in these variables.

| Variable | Purpose |
| --- | --- |
| NEXT_PUBLIC_WHATSAPP | International WhatsApp number including country code |
| NEXT_PUBLIC_EMAIL | Public consultation address |
| NEXT_PUBLIC_PHONE | Optional public phone number |
| NEXT_PUBLIC_BOOKING_URL | Optional HTTPS scheduling page |
| NEXT_PUBLIC_SITE_URL | Final HTTPS origin |
| NEXT_PUBLIC_LIVE | Set to true only once the domain and client details are verified |

Without a destination, the contact page prepares a message for copying. It never records a booking or saves form data. With WhatsApp or email configured, visitors can open a draft and send it themselves. An external booking URL appears separately.

The homepage, about, Vastu, numerology and contact pages share the components in `components/practice` and the stylesheet in `app/practice.css`. Only the original Anshikaa.jpeg portrait appears. The botanical motifs, lotus and diagrams are inline SVG. The name treatment uses Allison under the SIL Open Font License in app/fonts. Older three.js components and assets remain in the repository for reference and are not mounted.

For a static export, configure security headers on the hosting platform. The Next server header rules in next.config.mjs apply only in server mode. Review the framework version before public deployment.
