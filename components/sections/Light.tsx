import Img from '@/components/media/Img';

export default function Light() {
  return (
    <section id="light" data-chapter="5" data-theme="dark" className="chapter" aria-labelledby="light-title">
      <div className="stage light-stage">
        <div className="copy light-copy">
          <p className="label">Light</p>
          <h2 id="light-title" className="display h2">The sky’s light, <em>in a real room.</em></h2>
          <p className="lede">Where the morning reaches, where the afternoon falls, what the walls let in. A space is read in light as much as in lines.</p>
        </div>
        <Img id="jaali" className="light-photo" ratio="4 / 5" sizes="(max-width: 820px) 46vw, 22vw" fig />
      </div>
    </section>
  );
}
