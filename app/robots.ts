import type { MetadataRoute } from 'next';
import { site } from '@/data/site';
export default function robots(): MetadataRoute.Robots {
  if (site.stage !== 'live') return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${site.url}/sitemap.xml` };
}

export const dynamic = 'force-static';
