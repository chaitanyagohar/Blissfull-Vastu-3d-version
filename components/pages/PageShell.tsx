import Link from 'next/link';
import type { ReactNode } from 'react';
import Nav from '@/components/ui/Nav';
import Footer from '@/components/sections/Footer';

export default function PageShell({ crumb, children }: { crumb: string; children: ReactNode }) {
  return (
    <div className="pg" id="top">
      <Nav />
      <nav className="pg-crumbs" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li><li aria-current="page">{crumb}</li></ol></nav>
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
