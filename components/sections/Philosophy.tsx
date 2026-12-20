import VastuCompass from '@/components/editorial/VastuCompass';

export default function Philosophy() {
  return (
    <section id="philosophy" data-chapter="1" className="chapter" aria-labelledby="idea-title">
      <div className="stage">
        <div className="split-copy">
          <p className="label">The nine squares</p>
          <h2 id="idea-title" className="display h2">One grid, <em>two readings.</em></h2>
          <p className="lede">Start with a square and divide it into nine. In Vastu, each part marks a place in your home. In numerology, each holds a number.</p>
          <div className="jump-links">
            <a href="#vastu">Explore the directions ↓</a>
            <a href="#numerology">Find your numbers ↓</a>
          </div>
        </div>
        <div className="static-dial" aria-hidden="true"><VastuCompass /></div>
      </div>
    </section>
  );
}
