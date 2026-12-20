import { headers } from 'next/headers';
import { site } from '@/data/site';
import { jsonLd } from '@/lib/seo';
import type { Service } from '@/data/site';

export default async function JsonLd({ path, crumbs, service }: { path: string; crumbs?: { name: string; path: string }[]; service?: Service }) {
  if (site.stage !== 'live') return null;
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  const json = JSON.stringify(jsonLd(path, crumbs, service)).replace(/</g, '\\u003c');
  return <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
