import Image from 'next/image';

export default function Light() {
  return (
    <section id="light" data-chapter="5" data-theme="dark" className="chapter" aria-labelledby="light-title">
      <div className="stage light-stage">
        <div className="copy light-copy">
          <p className="label">04 · Light</p>
          <h2 id="light-title" className="display h2">Follow the <em>morning light.</em></h2>
          <p className="lede">Where does the sunlight first touch your floor? Notice which corner warms up first, and where you prefer to sit as the light moves across the room.</p>
        </div>
        <figure className="light-photo">
          <div className="img-frame" style={{ aspectRatio: '4 / 5' }}>
            <Image src="/media/study.webp" alt="Light filtering through carved stone latticework onto a brass sphere" fill
              sizes="(max-width: 820px) 100vw, 70vw" style={{ objectFit:'cover', objectPosition: '87% center' }} />
          </div>
          <figcaption className="label img-cap">Light through a jaali screen</figcaption>
        </figure>
      </div>
    </section>
  );
}
