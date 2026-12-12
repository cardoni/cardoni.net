import type { CaseStudy } from '@/data/portfolio';

interface SystemSchematicProps {
  kind: CaseStudy['schematic'];
  className?: string;
}

export default function SystemSchematic({ kind, className = '' }: SystemSchematicProps) {
  return (
    <svg
      viewBox="0 0 240 168"
      fill="none"
      className={`system-schematic ${className}`.trim()}
      aria-hidden="true"
    >
      {/* Shared architectural drafting grid */}
      <g stroke="currentColor" strokeOpacity="0.16" strokeWidth="0.75">
        <line x1="24" y1="0" x2="24" y2="168" />
        <line x1="72" y1="0" x2="72" y2="168" />
        <line x1="120" y1="0" x2="120" y2="168" />
        <line x1="168" y1="0" x2="168" y2="168" />
        <line x1="216" y1="0" x2="216" y2="168" />
        <line x1="0" y1="28" x2="240" y2="28" />
        <line x1="0" y1="84" x2="240" y2="84" />
        <line x1="0" y1="140" x2="240" y2="140" />
      </g>

      {kind === 'floor-cluster' && (
        <g stroke="currentColor">
          {/* Perspective floor plane */}
          <polygon points="38,132 74,46 194,46 218,132" strokeOpacity="0.45" strokeWidth="1" />
          {/* Camera frustum origin */}
          <circle cx="42" cy="30" r="3.5" fill="currentColor" fillOpacity="0.85" />
          <line x1="42" y1="30" x2="74" y2="46" strokeDasharray="3 3" strokeOpacity="0.45" />
          <line x1="42" y1="30" x2="38" y2="132" strokeDasharray="3 3" strokeOpacity="0.45" />
          {/* Exclusion polygon (couch/bed) */}
          <rect x="142" y="54" width="44" height="22" strokeDasharray="2 2" strokeOpacity="0.5" strokeWidth="1" />
          {/* Floor-anchored spatial cluster target */}
          <rect x="92" y="70" width="46" height="44" strokeWidth="1.25" strokeOpacity="0.85" />
          <circle cx="115" cy="92" r="14" strokeDasharray="3 2" strokeOpacity="0.65" strokeWidth="1" />
          <circle cx="115" cy="92" r="3" fill="currentColor" />
          {/* Crosshair ticks */}
          <line x1="115" y1="62" x2="115" y2="70" strokeWidth="1" />
          <line x1="115" y1="114" x2="115" y2="122" strokeWidth="1" />
          <line x1="84" y1="92" x2="92" y2="92" strokeWidth="1" />
          <line x1="138" y1="92" x2="146" y2="92" strokeWidth="1" />
        </g>
      )}

      {kind === 'serverless-mesh' && (
        <g stroke="currentColor">
          <rect x="26" y="66" width="38" height="36" strokeWidth="1.1" strokeOpacity="0.7" />
          <line x1="64" y1="84" x2="94" y2="84" strokeWidth="1" strokeOpacity="0.6" />
          <line x1="94" y1="42" x2="94" y2="126" strokeWidth="1" strokeOpacity="0.5" />
          {[42, 84, 126].map((y) => (
            <g key={y}>
              <line x1="94" y1={y} x2="126" y2={y} strokeWidth="1" strokeOpacity="0.6" />
              <rect x="126" y={y - 12} width="32" height="24" strokeWidth="1.15" strokeOpacity="0.85" />
              <line x1="158" y1={y} x2="188" y2={84} strokeDasharray="3 2" strokeOpacity="0.45" />
            </g>
          ))}
          <circle cx="196" cy="84" r="16" strokeWidth="1.2" strokeOpacity="0.8" />
          <circle cx="196" cy="84" r="3" fill="currentColor" />
        </g>
      )}

      {kind === 'event-reconciler' && (
        <g stroke="currentColor">
          {/* Dual stream inputs */}
          <line x1="28" y1="52" x2="112" y2="52" strokeWidth="1.1" strokeOpacity="0.75" />
          <line x1="28" y1="116" x2="112" y2="116" strokeDasharray="4 3" strokeWidth="1.1" strokeOpacity="0.6" />
          <circle cx="28" cy="52" r="3" fill="currentColor" />
          <circle cx="28" cy="116" r="3" fill="currentColor" fillOpacity="0.5" />
          {/* Reconciliation node */}
          <polygon points="112,38 148,84 112,130" strokeWidth="1.2" strokeOpacity="0.85" />
          <line x1="148" y1="84" x2="184" y2="84" strokeWidth="1.2" />
          {/* Digest output sheet */}
          <rect x="184" y="58" width="32" height="52" strokeWidth="1.2" strokeOpacity="0.85" />
          <line x1="191" y1="72" x2="209" y2="72" strokeOpacity="0.65" />
          <line x1="191" y1="84" x2="209" y2="84" strokeOpacity="0.65" />
          <line x1="191" y1="96" x2="203" y2="96" strokeOpacity="0.45" />
        </g>
      )}

      {kind === 'cashflow-pipeline' && (
        <g stroke="currentColor">
          {/* Stream bars */}
          <rect x="28" y="42" width="44" height="84" strokeWidth="1" strokeOpacity="0.55" />
          <line x1="36" y1="62" x2="64" y2="62" strokeOpacity="0.7" />
          <line x1="36" y1="80" x2="58" y2="80" strokeOpacity="0.5" />
          <line x1="36" y1="98" x2="64" y2="98" strokeOpacity="0.7" />
          <line x1="72" y1="84" x2="104" y2="84" strokeWidth="1.1" />
          {/* Redshift / R compute nodes */}
          <ellipse cx="128" cy="60" rx="22" ry="10" strokeWidth="1.1" strokeOpacity="0.85" />
          <path d="M106 60v44c0 5.5 9.8 10 22 10s22-4.5 22-10V60" strokeWidth="1.1" strokeOpacity="0.85" />
          <line x1="150" y1="84" x2="184" y2="84" strokeWidth="1.1" />
          <circle cx="198" cy="84" r="14" strokeWidth="1.2" strokeOpacity="0.85" />
          <path d="M192 84l4 4 8-9" strokeWidth="1.25" />
        </g>
      )}

      {kind === 'private-network' && (
        <g stroke="currentColor">
          {/* Outer encrypted boundary */}
          <rect x="44" y="34" width="152" height="100" strokeDasharray="4 3" strokeWidth="1.15" strokeOpacity="0.75" />
          {/* Inner cluster nodes */}
          <rect x="64" y="54" width="32" height="24" strokeWidth="1.15" />
          <rect x="144" y="54" width="32" height="24" strokeWidth="1.15" />
          <rect x="104" y="96" width="32" height="24" strokeWidth="1.15" />
          <line x1="96" y1="66" x2="144" y2="66" strokeWidth="1" strokeOpacity="0.7" />
          <line x1="80" y1="78" x2="112" y2="96" strokeWidth="1" strokeOpacity="0.7" />
          <line x1="160" y1="78" x2="128" y2="96" strokeWidth="1" strokeOpacity="0.7" />
          {/* External SDK entry */}
          <circle cx="22" cy="84" r="4" fill="currentColor" />
          <line x1="26" y1="84" x2="44" y2="84" strokeWidth="1.2" />
        </g>
      )}
    </svg>
  );
}
