'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { site } from '@/data/site';
import { Icon, Lotus } from './Art';

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label={site.brand + ' home'}>
      <Lotus />
      {site.brand}
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState('');
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () => {
      setOpen(false);
      setHash(location.hash);
    };
    update();
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && toggle.current?.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    addEventListener('hashchange', update);
    addEventListener('keydown', escape);
    return () => {
      removeEventListener('hashchange', update);
      removeEventListener('keydown', escape);
    };
  }, [pathname]);
  const current = pathname.includes('consultation')
    ? '/#services'
    : pathname === '/'
      ? '/' + hash
      : pathname.replace(/\/$/, '');
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div
        className="wrap bar"
        onClick={(e) => {
          if ((e.target as Element).closest('a')) setOpen(false);
        }}
      >
        <Brand />
        <button
          className="toggle"
          aria-expanded={open}
          aria-controls="primary"
          aria-label={open ? 'Close menu' : 'Open menu'}
          ref={toggle}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <nav id="primary" aria-label="Main" className={open ? 'expanded' : ''}>
          {[
            ['Home', '/'],
            ['About', '/about'],
            ['Services', '/#services'],
            ['FAQs', '/#faq'],
            ['Contact', '/contact'],
          ].map(([name, url]) => (
            <Link
              key={url}
              href={url}
              onClick={() => setHash(url.includes('#') ? url.slice(1) : '')}
              aria-current={current === url ? 'location' : undefined}
            >
              {name}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="button header-cta">
          <Icon name="calendar" />
          <span>{site.canBook ? 'Book' : 'Plan'} a consultation</span>
          <b>{site.canBook ? 'Book now' : 'Enquire'}</b>
        </Link>
      </div>
    </header>
  );
}
