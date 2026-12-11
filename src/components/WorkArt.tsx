import type { Project } from '@/data/work';

function Vision() {
  return (
    <>
      <path d="M115 53V30h23m124 0h23v23m0 74v23h-23m-124 0h-23v-23" strokeWidth="1.4" />
      <path d="M0 90h400M200 0v180" strokeDasharray="2 5" opacity=".5" />
      <g transform="translate(200 90)">
        <circle r="74" strokeDasharray="1 4" />
        <circle r="65" opacity=".35" />
        <circle r="53" strokeWidth="2.5" strokeDasharray="1 3" />
        {Array.from({ length: 60 }, (_, i) => (
          <ellipse key={i} cx="32" rx="16" ry="5" transform={`rotate(${i * 6})`} opacity=".76" />
        ))}
        <circle r="16" strokeWidth="1.5" />
        <circle r="7" className="beacon" fill="currentColor" />
        <path d="M-111 0C-34 -76 34 -76 111 0C34 76 -34 76 -111 0Z" strokeWidth="1.4" />
        {[0, 90, 180, 270].map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path d="M-5 -65h10m-5-5v10" />
            <path d="M-40 -51A65 65 0 0 1 -12 -64" opacity=".8" strokeWidth="2" />
          </g>
        ))}
      </g>
    </>
  );
}

function Layers() {
  return (
    <>
      <g strokeLinejoin="round">
        <path d="M0 20l400 140M0 160 400 20M40 0l320 180M40 180 360 0" strokeDasharray="2 4" opacity=".6" />
        {[124, 90, 56].map((y) => (
          <g key={y} transform={`translate(200 ${y})`}>
            <path d="M-79 0v7L0 46 79 7V0" fill="var(--plate)" />
            <path d="M-79 0 0 -39 79 0 0 39Z" fill="var(--plate)" strokeWidth="1.4" />
            <path d="M-69 0 0 -34 69 0 0 34Z" opacity=".6" />
            {[-1, 1].map((sign) => (
              <g key={sign} transform={`scale(${sign} 1)`}>
                {Array.from({ length: 9 }, (_, i) => (
                  <path key={i} d={`M${-63 + i * 7} ${-3.5 - i * 3.5}l69 34`} opacity=".25" />
                ))}
                <path d="M79 0h44l30 -13h50M79 0h44l30 13h50" opacity=".65" />
                <circle cx="123" r="2.5" className="beacon" fill="currentColor" />
              </g>
            ))}
          </g>
        ))}
        <path d="m174 56 26-13 26 13-26 13z" fill="currentColor" className="beacon" />
      </g>
    </>
  );
}

function Transactions() {
  return (
    <>
      <path d="M0 142h400M0 42h400M0 92h400" opacity=".4" strokeDasharray="2 4" />
      {Array.from({ length: 67 }, (_, i) => {
        const x = i * 6;
        const level = 99 + Math.sin(i / 3.1) * 16 + Math.cos(i / 5) * 16 - i * 0.57;
        const top = Math.round(level - 6 - 28 * Math.sin(i * 4) ** 2);
        return (
          <g key={i}>
            <path d={`M${x} 144V${top}`} strokeWidth="2.5" strokeDasharray="2 3" opacity=".46" />
            <path d={`M${x} ${top}v${i % 4 + 4}`} strokeWidth="2" />
          </g>
        );
      })}
      <path d="M0 125C50 125 60 66 96 66S144 110 178 110 228 40 258 40 286 76 318 76 370 19 400 19" strokeWidth="1.7" />
      {[[96, 66], [178, 110], [258, 40], [318, 76]].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="10" opacity=".5" />
          <circle cx={x} cy={y} r="3.5" className="beacon" fill="currentColor" />
        </g>
      ))}
    </>
  );
}

const illustrations = { hearthguard: Vision, hixme: Layers, float: Transactions };

export default function WorkArt({ slug }: { slug: Project['slug'] }) {
  const Illustration = illustrations[slug];
  return (
    <div className={`work-art ${slug}`} aria-hidden="true">
      <svg viewBox="0 0 400 180" fill="none" stroke="currentColor">
        <Illustration />
      </svg>
    </div>
  );
}
