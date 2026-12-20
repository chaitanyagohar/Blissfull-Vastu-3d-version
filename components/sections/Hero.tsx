'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { bookHref } from '@/lib/links';
import s from './Hero.module.css';

const slides = [
  {
    id: 'vastu', title: 'Vastu', image: '/media/courtyard.webp',
    line: 'A home in', accent: 'harmony.',
    copy: 'Explore how light, direction and the layout of your home shape daily life with Anshikaa Purii.'
  },
  {
    id: 'numerology', title: 'Numerology', image: '/media/study.webp',
    line: 'Your name', accent: 'in numbers.',
    copy: 'See how Anshikaa Purii reads the numbers in your name and birth date.'
  }
] as const;

function Arrow({ angle = 0 }: { angle?: number }) {
  return <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor"
    strokeWidth="1.3" style={{ transform: `rotate(${angle}deg)` }} aria-hidden="true">
    <path d="M1 10H18M11 3l7 7-7 7" />
  </svg>;
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [opened, setOpened] = useState(false);
  const slide = slides[index];
  function change(step: number) {
    setOpened(true);
    setIndex(i => (i + step + slides.length) % slides.length);
  }
  return (
    <section id="top" data-chapter="0" className={s.hero} aria-labelledby="hero-title">
      <div className={s.art} aria-hidden="true">
        <Image id="courtyard-image" src={slides[0].image} alt="" fill preload sizes="100vw" />
        {opened && <Image src={slides[1].image} alt="" fill loading="eager" sizes="100vw" className={index ? s.active : s.inactive} />}
      </div>
      <div className={s.wrap}>
        <div className={s.content}>
          <p className={s.kicker}><i aria-hidden="true" /> Vastu &amp; Numerology</p>
          <div key={slide.id} className={s.story}>
            <h1 className="display" id="hero-title">{slide.line}<br /><em>{slide.accent}</em></h1>
            <p className={s.description}>{slide.copy}</p>
          </div>
          <div className={s.actions}>
            <Link href={bookHref(slide.id)} className={s.primary}>Book a consultation <Arrow angle={-45} /></Link>
            <a className={s.experience} href={index ? '#numerology' : '#philosophy'}>
              <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
                <path d="M12 1.7 22 7v10l-10 5.3L2 17V7ZM2 7l10 5.3L22 7M12 12.3v10M7 4.3l10 5.4" />
              </svg>
              {index ? 'Try the grid' : <><span className={s.three}>Explore in 3D</span><span className={s.flat}>Explore grid</span></>}
            </a>
          </div>
        </div>
        <div className={s.baseline}>
          <a href="#services" className={s.discover}><Arrow angle={90} />Explore services</a>
          <div className={s.controls} role="group" aria-label="Explore the practice">
            <span className={s.caption} aria-live="polite" aria-atomic="true">
              <span>{slide.title}</span> 0{index + 1}
              <i aria-hidden="true"><b style={{ transform: `translateX(${index * 100}%)` }} /></i>
              <span>0{slides.length}</span>
            </span>
            <button aria-label="Previous image" onClick={() => change(-1)}><Arrow angle={180} /></button>
            <button aria-label="Next image" onClick={() => change(1)}><Arrow /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
