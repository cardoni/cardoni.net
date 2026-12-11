import Image from 'next/image';

function Signal({ front = false }: { front?: boolean }) {
  const count = front ? 34 : 64;
  const id = front ? 'near' : 'far';

  return (
    <svg
      className={`signal signal-${id}`}
      viewBox="0 0 900 520" fill="none" preserveAspectRatio="none" aria-hidden="true"
    >
      <defs>
        <linearGradient id={id}>
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset=".29" stopColor="currentColor" />
          <stop offset=".65" stopColor="currentColor" stopOpacity={front ? 0.22 : 1} />
          <stop offset=".88" stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".3" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${id})`}>
        {Array.from({ length: count }, (_, i) => {
          const t = i / count;
          // Spread the control points so the paths fold into two ribbons.
          const path = front
            ? `M0 ${330 + t * 105} C250 ${515 - t * 280} 310 ${330 + t * 122} 495 ${433 + t * 30} S735 ${220 + t * 245} 900 ${407 - t * 120}`
            : `M0 ${445 - t * 180} C165 ${485 + t * 34} 227 ${95 + t * 343} 361 ${228 + t * 158} S587 ${555 - t * 130} 716 ${272 - t * 150} S890 ${55 + t * 345} 980 ${168 + t * 250}`;
          return <path key={i} d={path} strokeWidth={i % 12 ? 0.85 : 1.25}
            opacity={i % 12 ? 0.58 : 0.95} strokeDasharray={i % 4 ? '1 3' : undefined} />;
        })}
      </g>
    </svg>
  );
}

export default function Portrait() {
  return (
    <figure className="portrait">
      <div className="portrait-grid" aria-hidden="true" />
      <Signal />
      <Image
        className="headshot"
        src="/images/greg-cardoni.jpg"
        alt="Greg Cardoni"
        width={460}
        height={460}
        unoptimized
        preload
      />
      <Signal front />
      <figcaption>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"
          stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.75" />
        </svg>
        Los Angeles, CA
      </figcaption>
    </figure>
  );
}
