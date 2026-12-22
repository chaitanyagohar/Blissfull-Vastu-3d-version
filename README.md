# Blissfull Vastu

The Next.js App Router site for Anshikaa Purii’s Vastu and numerology practice combines a photographic opening with the cream and terracotta consultation pages. A nine-square introduction opens onto a sunlit courtyard. The second panel leads to the Lo Shu grid. Each consultation has a direct enquiry link. Dedicated service pages, a practitioner profile and a contact page work independently of WebGL.

## Loading screen

[Arrival.tsx](components/ui/Arrival.tsx) draws the practice mark on a fresh homepage visit, in parallel with the normal page load. It waits for the opening image to decode and a 1.25-second drawing sequence. The screen opens in two panels, with a 3.1-second timeout and a CSS fallback. Visitors can skip with the button, a key or a scroll gesture.

A tab-scoped `blissfull:intro` flag prevents repeats. To review it again, use a fresh private browsing session at the root URL without a fragment. Reduced motion, blocked storage, disabled scripts and direct section links bypass the introduction. The hero is server-rendered. No 3D bundle is required for the loader or gallery.

The fixed navigation starts transparent over the photography. Scrolling reveals the ivory header. The mobile menu uses native dialog focus handling and respects reduced motion.

## Local development

Use Node.js 22.13 or later, npm and the checked-in lockfile.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The default preview works without contact values. Visitors can draft a message, but the page never reports a booking or submission.

## Configure a release

1. Start with [.env.example](.env.example). Use public contact details only. Set the final HTTPS origin in `NEXT_PUBLIC_SITE_URL`, without a path. Use a country code for phone numbers.
2. Provide one or more approved channels in `NEXT_PUBLIC_WHATSAPP`, `NEXT_PUBLIC_EMAIL`, `NEXT_PUBLIC_PHONE` or `NEXT_PUBLIC_BOOKING_URL`. Social profiles are optional. Check the resulting links in preview.
3. Complete [the launch checklist](CLIENT-INPUT.md). Set `NEXT_PUBLIC_LIVE=true` only in the production environment. Rebuild after any configuration change. A live build requires a domain and a contact channel.
4. Deploy as a Next.js server behind HTTPS. Page HTML requires a fresh script nonce. Keep preview environments on `NEXT_PUBLIC_LIVE=false` so they request no indexing, disallow crawling and publish an empty sitemap.

Visitors select a session, format and language at `/contact`. Email and WhatsApp links open a draft in the visitor’s app. Phone and calendar links hand off directly. The website does not store enquiries, take payments or reserve appointments.

## Checks

Run from the project root. The browser suite starts a production server on 127.0.0.1 port 3198. Use the same public environment for building and testing. You can set `CHROMIUM_PATH` to a local Chromium executable instead of installing one.

```sh
npm run lint
npm run typecheck
npm test
npm audit
npm run build
npx playwright install chromium
npm run test:browser
```

The suite covers navigation, the enquiry flow, date handling, privacy, response headers, stage-specific metadata, responsive widths and automated accessibility checks. Also test keyboard and screen-reader use, touch, sensors, low-power devices and delivery to the approved channels before launch.

## Editing the site

- Change services, profile, locations, languages and process in [data/site.ts](data/site.ts). The testimonial section stays hidden until approved quotes are entered.
- Edit the service outlines in [app/(info)](app/%28info%29). Both pages use [Consultation.tsx](components/pages/Consultation.tsx).
- Review the number associations in [data/navagraha.ts](data/navagraha.ts) and the date rules in [lib/numerology.ts](lib/numerology.ts).
- See [MEDIA-BRIEF.md](MEDIA-BRIEF.md) for photography, audio and texture attribution.
- The home scene follows native scrolling via [Story.tsx](components/providers/Story.tsx). Keep chapter numbers in sync with [lib/story.ts](lib/story.ts), the chapter rail and the camera poses. The renderer loads as the interactive chapters approach. Reduced-motion, data-saving and unsupported devices keep the HTML controls.
