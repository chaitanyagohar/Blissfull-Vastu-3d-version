'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/data/site';
import { slot } from '@/data/media';
import s from './Hero.module.css';

const slides = [
  { title: 'Vastu', src: slot('interior').file, href: '/vastu-consultation', focus: '43% 50%' },
  { title: 'Numerology', src: slot('numbers').file, href: '/numerology-consultation', focus: 'center' },
  { title: 'Meet Anshikaa', src: site.photo.src, href: '/about', focus: site.photo.focus }
];

function Dial() {
  return (
    <svg viewBox="-300 -300 600 600" aria-hidden="true" className={s.dial}>
      <g stroke="currentColor" fill="none">
        <circle r="274" opacity=".45" strokeWidth=".8" />
        <circle r="235" strokeWidth="1.2" />
        <circle r="225" opacity=".6" strokeWidth=".8" />
        <g className={s.ticks}>
          {Array.from({ length: 120 }, (_, i) => <path key={i} transform={`rotate(${i * 3})`}
            d={i % 5 ? 'M0 -235v5' : 'M0 -235v10'} strokeWidth={i % 5 ? 1 : 2} />)}
        </g>
      </g>
      {['N','NE','E','SE','S','SW','W','NW'].map((dir, i) => (
        <g key={dir} transform={`rotate(${i * 45})`}>
          <path d="M0 -280 4 -274 0 -268 -4 -274Z" fill="currentColor" />
          <text transform={`translate(0 -254) rotate(${-i * 45})`} fontSize={i % 2 ? 13 : 18}
            textAnchor="middle" dominantBaseline="central" fill="currentColor">{dir}</text>
        </g>
      ))}
      <path d="M0 -296 6 -280 0 -283 -6 -280Z" fill="currentColor" />
      <g className={s.orbit}><circle cx="274" cy="0" r="9" fill="currentColor" />
        <circle cx="274" cy="0" r="14" fill="none" stroke="currentColor" opacity=".5" /></g>
    </svg>
  );
}

function Arrow({ angle = 0 }: { angle?: number }) {
  return <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor"
    strokeWidth="1.4" style={{ transform: `rotate(${angle}deg)` }} aria-hidden="true">
    <path d="M2 10H18M11 3l7 7-7 7" />
  </svg>;
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  return (
    <section id="top" data-chapter="0" className={s.hero} aria-labelledby="hero-title">
      <div className={s.layout}>
        <div className={s.copy}>
          <p className={s.eyebrow}>
            <svg width="37" height="24" viewBox="0 0 37 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M0 19H37M11 22H26M8 19a10.5 10.5 0 0 1 21 0" />
              {Array.from({length: 9}, (_,i) => <path key={i} transform={`rotate(${i*20-80} 18.5 19)`} d="M18.5 6V1" />)}
            </svg>
            Vastu &amp; Numerology
          </p>
          <h1 className="display" id="hero-title">Space has<br />a <em>language.</em></h1>
          <p className={s.lede}>Explore the layout of your home or the numbers in your name with <strong>{site.name}</strong>, online or in person across Delhi NCR.</p>
          <div className={s.actions}>
            <Link className="btn btn-solid" href="/contact">Book a consultation <Arrow angle={-45} /></Link>
            <a className={s.explore} href="#services">Explore services <Arrow angle={90} /></a>
          </div>
        </div>
        <div className={s.showcase} role="group" aria-label="Explore the practice">
          <div className={s.art}>
            <Dial />
            <Link href={slide.href} className={s.window} aria-label={slide.title}>
              <Image key={slide.src} src={slide.src} alt="" fill preload={index === 0}
                sizes="(max-width: 820px) 96vw, (max-width: 1500px) 56vw, 920px"
                style={{ objectFit: 'cover', objectPosition: slide.focus }} />
            </Link>
          </div>
          <div className={s.controls}>
            <button aria-label="Previous image" onClick={() => setIndex((index + slides.length - 1) % slides.length)}><Arrow angle={180} /></button>
            <span aria-live="polite" aria-atomic="true">0{index + 1} <i /> {slide.title}</span>
            <button aria-label="Next image" onClick={() => setIndex((index + 1) % slides.length)}><Arrow /></button>
          </div>
        </div>
      </div>
      <div className={s.bottom}>
        <a href="#philosophy"><Arrow angle={90} /> Explore the nine squares</a>
        <span>Hindi &amp; English</span>
      </div>
    </section>
  );
}
