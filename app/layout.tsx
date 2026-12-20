import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import Link from 'next/link';
import { site, services } from '@/data/site';
import { SEO_TITLE } from '@/lib/seo';
import Header, { Brand } from '@/components/practice/Header';
import './practice.css';

const serif = localFont({
  src: [
    { path: './fonts/instrument-serif-400.woff2', weight: '400' },
    { path: './fonts/instrument-serif-400-italic.woff2', weight: '400', style: 'italic' },
  ],
  variable: '--serif',
  display: 'swap',
});
const sans = localFont({
  src: [
    { path: './fonts/manrope-400.woff2', weight: '400' },
    { path: './fonts/manrope-500.woff2', weight: '500' },
    { path: './fonts/manrope-600.woff2', weight: '600' },
  ],
  variable: '--sans',
  display: 'swap',
});
const script = localFont({ src: './fonts/allison.woff2', variable: '--script', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: SEO_TITLE, template: `%s · ${site.brand}` },
  description: site.description,
  applicationName: site.brand,
  authors: [{ name: site.name }],
  robots: { index: site.stage === 'live', follow: site.stage === 'live' },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: '#fffaf3', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable} ${script.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <footer>
          <div className="wrap">
            <div className="footlinks">
              <Brand />
              <Link href="/about">About {site.firstName}</Link>
              {services.map((s) => (
                <Link key={s.id} href={s.path}>
                  {s.title}
                </Link>
              ))}
              <Link href="/#faq">FAQs</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div className="fine">
              <span>
                © {new Date().getFullYear()} {site.brand}
              </span>
              <span>Delhi NCR · Online</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
