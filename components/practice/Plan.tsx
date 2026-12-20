'use client';

import { useState } from 'react';
import { Label } from './Shared';

const zones = [
  'North-west',
  'North',
  'North-east',
  'West',
  'Centre',
  'East',
  'South-west',
  'South',
  'South-east',
];
const abbreviations = ['NW', 'N', 'NE', 'W', 'Centre', 'E', 'SW', 'S', 'SE'];
export default function Plan() {
  const [direction, setDirection] = useState(0);
  return (
    <section className="process">
      <div className="wrap space split tool">
        <div>
          <Label>Vastu Purusha Mandala</Label>
          <h2>
            The nine <em>zones</em>
          </h2>
          <p>
            Imagine dividing your floor plan into nine equal parts. The central zone is called the
            Brahmasthan. The other eight zones follow the compass directions.
          </p>
          <label htmlFor="north">Where is north on your plan?</label>
          <div className="select">
            <select id="north" value={direction} onChange={(e) => setDirection(Number(e.target.value))}>
              {['Top', 'Right', 'Bottom', 'Left'].map((s, i) => (
                <option key={s} value={i}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="reading" aria-live="polite">
          <div className="square plan">
            {zones.map((_, i) => {
              let index = i;
              for (let n = 0; n < direction; n++) index = (2 - (index % 3)) * 3 + Math.floor(index / 3);
              return (
                <div key={i} className={index === 1 ? 'north' : ''}>
                  <abbr title={zones[index]}>{abbreviations[index]}</abbr>
                </div>
              );
            })}
          </div>
          <p>North is at the {['top', 'right', 'bottom', 'left'][direction]} of the plan.</p>
        </div>
      </div>
    </section>
  );
}
