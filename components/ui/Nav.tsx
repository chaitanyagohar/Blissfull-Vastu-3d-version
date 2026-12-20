'use client';

import Link from 'next/link';
import { useEffect, useRef, type MouseEvent } from 'react';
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
    // A small dead zone prevents repeated transitions when scrolling near the top.
    const onScroll = () => {
      if (window.scrollY > 36) el?.classList.add(s.raised);
      else if (window.scrollY < 12) el?.classList.remove(s.raised);
    };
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

  const close = () => dialog.current?.close();

  function follow(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const link = event.currentTarget;
    close();
    if (!home || !link.hash || link.pathname !== path) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'start' });
    // Resume keyboard navigation at the destination, including after the dialog closes.
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }

  const items = links.map(([label, href]) => {
    const target = home && href.startsWith('/#') ? href.slice(1) : href;
    return <Link key={label} href={target} prefetch={false} aria-current={path === href ? 'page' : undefined}
      onClick={follow}>{label}</Link>;
  });

  return (
    <header ref={header} className={home ? `${s.nav} ${s.home}` : s.nav}>
      <div className={s.row}>
        <Link href={home ? '#top' : '/'} className={s.brand} onClick={follow}>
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
      <dialog className={s.panel} aria-label="Site menu" ref={dialog} id="site-menu"
        onClick={e => { if (e.target === e.currentTarget && e.clientY > e.currentTarget.getBoundingClientRect().bottom) close(); }}>
        <div className={s.head}>
          <span className={s.brand}><Mark className={s.logo} />{site.brand}</span>
          <button aria-label="Close menu" onClick={close}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M3 3l18 18M21 3 3 21" /></svg>
          </button>
        </div>
        <nav aria-label="Mobile">
          <Link href={home ? '#top' : '/'} onClick={follow}>Home</Link>
          {items}
          <Link href="/contact" onClick={close}>Contact &amp; booking</Link>
        </nav>
        <p>Delhi NCR &amp; online · Hindi &amp; English</p>
      </dialog>
    </header>
  );
}
