# Security and privacy

Use the [release steps](README.md#configure-a-release) and run the checks before deploying.

- `proxy.ts` generates a fresh nonce for script execution on each page response. Avoid CDN rules that cache or rewrite rendered HTML. Cache immutable Next.js assets separately.
- Production disallows eval, framing, plugins and external script sources under the page policy. Inline styles remain enabled for layout, images and Three.js positioning. Development permits eval and WebSockets for hot reloading.
- `next.config.mjs` applies response headers and restricts image optimization to local assets. Serve production over HTTPS. HSTS lasts one year. The optional compass uses same-origin motion sensors only after the visitor requests it.
- All `NEXT_PUBLIC_*` variables are visible to visitors. Never include credentials. Keep preview access controls at the host if access must be restricted. Robots directives do not restrict access.
- The loading screen uses a fixed, nonce-authorized inline script and stores only a one-word seen flag in session storage. The script has no user-supplied input.
- The date calculator processes the date in browser memory. The contact page only builds an enquiry from service, language and meeting format. The visitor controls copying, opening another app and sending. Check the privacy implications before adding tracking, session recording or third-party forms.
- Run `npm audit`, review lockfile changes, and test the production build. Automated checks do not replace a review of deployment configuration or third-party booking accounts.
