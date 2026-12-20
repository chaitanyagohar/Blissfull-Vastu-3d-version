import Image from 'next/image';
import { portrait } from '@/data/media';
import { site } from '@/data/site';

const paths = {
  calendar: 'M7 3v4m10-4v4M3 10h18M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2Zm3 10 3 3 5-5',
  pin: 'M12 22S4.5 15 4.5 10a7.5 7.5 0 0 1 15 0C19.5 15 12 22 12 22Zm3-12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z',
  chat: 'M13 16H8l-5 4V6q0-2 2-2h10q2 0 2 2v3M7 8h6M7 12h3m5-1h5q2 0 2 2v9l-4-3h-3q-2 0-2-2v-4q0-2 2-2Z',
  down: 'm6 9 6 6 6-6',
  close: 'M5 5l14 14M5 19 19 5',
  menu: 'M2 8h20M2 16h20',
  star: 'M12 0C13 9 15 11 24 12C15 13 13 15 12 24C11 15 9 13 0 12C9 11 11 9 12 0Z',
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="icon"
      aria-hidden="true"
      fill={name === 'star' ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={name === 'star' ? 0 : 1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function Lotus() {
  return (
    <svg
      className="lotus"
      viewBox="0 0 60 54"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinejoin="round"
    >
      <circle cx="30" cy="8" r="3" fill="currentColor" stroke="none" />
      <path d="M30 46Q14 32 30 14Q46 32 30 46ZM30 46Q12 43 12 16Q22 19 24 25M30 46Q48 43 48 16Q38 19 36 25" />
      <path d="M30 46Q10 49 2 28Q12 28 17 33M30 46Q50 49 58 28Q48 28 43 33M11 48Q22 54 30 46Q38 54 49 48" />
      <path d="M30 42Q24 34 30 26Q36 34 30 42" fill="currentColor" stroke="none" />
    </svg>
  );
}

// One wedge of the halo repeats around the portrait.
export function Halo() {
  return (
    <svg
      aria-hidden="true"
      viewBox="-330 -330 660 660"
      className="halo"
      stroke="currentColor"
      strokeWidth=".85"
      fill="none"
    >
      <defs>
        <g id="petal">
          <path d="M-31-239Q-29-270 0-296Q29-270 31-239M-26-240Q-25-265 0-291Q25-265 26-240" />
          <path d="M0-282Q-37-239 0-226Q37-239 0-282ZM0-273Q-24-242 0-233Q24-242 0-273ZM0-264l4 17-4 8-4-8Z" />
          <path d="M-17-280Q-43-304-27-267M17-280Q43-304 27-267M0-297v-16M-6-302l6-9 6 9-6 4Z" />
          <circle cy="-319" r="1.8" fill="currentColor" />
          <g transform="rotate(7.5)">
            <path d="M0-302Q-7-290-18-287M0-302Q7-290 18-287M0-296v49m-11-15 11 10 11-10" />
            <circle cy="-306" r="2.5" />
          </g>
          <path d="M0-226Q-31-211-29-192Q-17-177 0-164Q17-177 29-192Q31-211 0-226ZM0-218Q-42-194 0-172Q42-194 0-218Z" />
        </g>
      </defs>
      {Array.from({ length: 24 }, (_, i) => (
        <use key={i} href="#petal" transform={`rotate(${15 * i})`} />
      ))}
      {[198, 218, 224, 229, 234, 312].map((r) => (
        <circle key={r} r={r} />
      ))}
      <circle r="231" strokeWidth="3" strokeDasharray="1 4" />
      <circle r="302" strokeDasharray="1 5" strokeWidth="2" />
    </svg>
  );
}

function Blossom({ side }: { side: string }) {
  return (
    <svg
      className={'flower ' + side}
      viewBox="0 0 220 222"
      fill="#fff3df"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <g id={'leaf-' + side}>
          <path d="M0 0C-44-21-19-59-13-76C-9-52 22-32 0 0Z" />
          <path
            d="M0 0Q-11-20-13-67M0-3Q-18-19-15-54M0-5Q-3-27-10-48M-5-6Q-25-29-18-47M2-7Q4-22-5-38"
            fill="none"
            strokeWidth=".6"
          />
        </g>
        <g id={'bloom-' + side}>
          {[-68, 68, -44, 44, -21, 21, 0].map((deg, i) => (
            <use
              key={i}
              href={'#leaf-' + side}
              transform={`rotate(${deg}) scale(${deg < 0 ? -1 : 1},${1 - Math.abs(deg) / 230})`}
            />
          ))}
          <path d="M-39-9Q-21 6 0 0Q22 6 39-9C21-11 12-11 0 0C-12-11-21-11-39-9Z" />
        </g>
      </defs>
      <path
        d="M190 211Q75 204 58 102M145 205Q104 190 111 130M143 202Q83 190 30 180M91 175Q43 149 35 129M80 161Q72 130 80 84"
        fill="none"
        strokeWidth="2"
      />
      <use href={'#leaf-' + side} transform="translate(110 192) rotate(-60) scale(1.1 .92)" />
      <use href={'#leaf-' + side} transform="translate(86 173) rotate(-43) scale(.95)" />
      <use href={'#leaf-' + side} transform="translate(137 202) rotate(47) scale(.96)" />
      <use href={'#leaf-' + side} transform="translate(116 196) rotate(-98) scale(.78)" />
      <use href={'#leaf-' + side} transform="translate(81 156) rotate(18) scale(.84)" />
      <use href={'#bloom-' + side} transform="translate(57 103) rotate(-24) scale(.66)" />
      <use href={'#bloom-' + side} transform="translate(111 154) rotate(14) scale(1.12)" />
    </svg>
  );
}

export function Portrait() {
  return (
    <figure className="portrait">
      <Halo />
      <div className="arch">
        <Image
          priority
          src={portrait.src}
          fill
          sizes="(max-width: 760px) 70vw, (max-width: 1440px) 32vw, 455px"
          style={{ objectFit: 'cover', objectPosition: '50% 45%' }}
          alt={portrait.alt}
        />
        <figcaption>{site.name}</figcaption>
      </div>
      <Blossom side="left" />
      <Blossom side="right" />
      <i>
        <Icon name="star" />
      </i>
      <i>
        <Icon name="star" />
      </i>
      <i>
        <Icon name="star" />
      </i>
    </figure>
  );
}

export function Chart({ vastu }: { vastu: boolean }) {
  return (
    <svg
      viewBox="-150 -150 300 300"
      className="chart"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth=".95"
    >
      {[104, 109, 128, 131].map((r) => (
        <circle key={r} r={r} />
      ))}
      <circle r="119" strokeDasharray="1 4.19" strokeWidth="8" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 45})`} d="M0-102l-5-13 5-25 5 25Z" fill="currentColor" />
      ))}
      {vastu ? (
        <>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
            <g key={d} transform={`rotate(${d})`}>
              <path d={`M0 0L-12 -12 0 -${d % 90 ? 63 : 77} 12 -12Z`} />
              <path d={`M0 0L-12 -12 0 -${d % 90 ? 63 : 77}Z`} fill="currentColor" />
            </g>
          ))}
          <circle r="7" fill="#fff6e8" />
          {['N', 'E', 'S', 'W'].map((dir, i) => (
            <text key={dir} x={[0, 90, 0, -90][i]} y={[-84, 6, 96, 6][i]}>
              {dir}
            </text>
          ))}
        </>
      ) : (
        <>
          <path d="M-65-65H65V65H-65ZM-22-65V65M22-65V65M-65-22H65M-65 22H65" />
          {[4, 9, 2, 3, 5, 7, 8, 1, 6].map((n, i) => (
            <text key={n} fontSize="30" x={(i % 3) * 43 - 43} y={Math.floor(i / 3) * 43 - 33}>
              {n}
            </text>
          ))}
        </>
      )}
    </svg>
  );
}
