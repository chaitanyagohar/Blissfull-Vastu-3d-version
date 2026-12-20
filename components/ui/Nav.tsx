'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { site } from '@/data/site';
import { Sound } from './Hud';
import Mark from '@/components/brand/Mark';
import s from './Nav.module.css';

const links = [
  ['Vastu', '/vastu-consultation'],
  ['Numerology', '/numerology-consultation'],
  ['Navagraha', '/#navagraha'],
  ['Consultations', '/#services'],
  ['About', '/about']
];

export default function Nav() {
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const header = useRef<HTMLElement>(null);
  const home = path === '/';

  useEffect(() => {
    const el = header.current;
    const onScroll = () => el?.classList.toggle(s.raised, window.scrollY > 12);
    const wide = window.matchMedia('(min-width: 1001px)');
    const reset = () => { if (wide.matches) dialog.current?.close(); };
    wide.addEventListener('change', reset);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      wide.removeEventListener('change', reset);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const items = links.map(([label, href]) => {
    const target = home && href.startsWith('/#') ? href.slice(1) : href;
    return <Link key={label} href={target} prefetch={false} aria-current={path === href ? 'page' : undefined}
      onClick={() => dialog.current?.close()}>{label}</Link>;
  });

  return (
    <header ref={header} className={home ? `${s.nav} ${s.home}` : s.nav}>
      <div className={s.row}>
        <Link href={home ? '#top' : '/'} className={s.brand}>
          <Mark className={s.logo} />
          <span>{site.brand}<small>By {site.name}</small></span>
        </Link>
        <nav aria-label="Main" className={s.links}>{items}</nav>
        <div className={s.end}>
          {home && <Sound />}
          <Link className={s.book} href={path === '/contact' ? '#enquiry' : '/contact'}>
            <span>Book<span className={s.long}> a consultation</span></span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M3 13 13 3M3 3h10v10" /></svg>
          </Link>
          <button className={s.menu} aria-label="Open menu" aria-haspopup="dialog" aria-controls="site-menu"
            onClick={() => dialog.current?.showModal()}><i /><i /></button>
        </div>
      </div>
      <dialog className={s.panel} aria-label="Site menu" ref={dialog} id="site-menu">
        <div className={s.head}>
          <span className="label">{site.brand}</span>
          <button aria-label="Close menu" onClick={() => dialog.current?.close()}>×</button>
        </div>
        <nav aria-label="Mobile">
          <Link href="/" onClick={() => dialog.current?.close()}>Home</Link>
          {items}
          <Link href="/contact" onClick={() => dialog.current?.close()}>Contact &amp; booking</Link>
        </nav>
        <p>Delhi NCR &amp; online · Hindi &amp; English</p>
      </dialog>
    </header>
  );
}
