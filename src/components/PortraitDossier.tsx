import Image from 'next/image';

interface PortraitDossierProps {
  variant?: 'hero' | 'compact';
  figureLabel?: string;
  priority?: boolean;
}

export default function PortraitDossier({
  variant = 'hero',
  figureLabel = 'FIG. 01 // DOSSIER',
  priority = false,
}: PortraitDossierProps) {
  if (variant === 'compact') {
    return (
      <figure className="dossier-compact">
        <div className="dossier-compact-photo">
          <Image
            src="/images/greg-cardoni.jpg"
            alt="Monochrome portrait of Greg Cardoni"
            width={160}
            height={160}
            sizes="72px"
            priority={priority}
          />
        </div>
        <figcaption className="dossier-compact-meta">
          <span className="dossier-compact-name">Greg Cardoni</span>
          <span className="dossier-compact-role">VP, Lead Software Engineer · Los Angeles, CA</span>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="portrait-dossier">
      <span className="crop-mark crop-tl" aria-hidden="true" />
      <span className="crop-mark crop-tr" aria-hidden="true" />
      <span className="crop-mark crop-bl" aria-hidden="true" />
      <span className="crop-mark crop-br" aria-hidden="true" />

      <div className="portrait-dossier-sheet">
        <div className="portrait-dossier-head">
          <span>{figureLabel}</span>
          <span>34.17° N · 118.84° W</span>
        </div>

        <div className="portrait-dossier-frame">
          <Image
            src="/images/greg-cardoni.jpg"
            alt="Monochrome portrait of Greg Cardoni"
            width={640}
            height={640}
            sizes="(max-width: 900px) 92vw, 38vw"
            priority={priority}
          />
        </div>

        <figcaption className="portrait-dossier-plate">
          <span>U.S. BANK · VP, LEAD SOFTWARE ENGINEER / CLOUD OPS</span>
          <span>AWS &amp; AZURE PAAS · APPLIED AI · LOS ANGELES, CA</span>
        </figcaption>
      </div>
    </figure>
  );
}
