import type { Accent } from "@/data/types";
import { ACCENTS } from "@/lib/taxonomy";
import { cn } from "@/lib/utils";

/**
 * Placeholder artistique « plaque de musée » pour une voiture, généré en SVG :
 * dégradé d'accent, guilloché, projecteur chaud, silhouette de classique,
 * vignettage et filets. À remplacer par une vraie photographie d'archive.
 */
export function CarPlate({
  accent,
  uid,
  className,
  showSilhouette = true,
}: {
  accent: Accent;
  uid: string;
  className?: string;
  showSilhouette?: boolean;
}) {
  const { color, soft } = ACCENTS[accent];
  const gId = `grad-${uid}`;
  const bId = `body-${uid}`;
  const sId = `spot-${uid}`;

  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-ink", className)} aria-hidden>
      {/* Dégradé de fond + projecteur chaud */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(110% 80% at 50% 78%, ${soft}55 0%, transparent 60%), linear-gradient(165deg, ${color}26 0%, #16130f 62%)`,
        }}
      />
      {/* Guilloché discret */}
      <div className="guilloche absolute inset-0 opacity-70" />

      {/* Silhouette */}
      {showSilhouette && (
        <svg
          viewBox="0 0 480 210"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id={bId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.95" />
              <stop offset="100%" stopColor={soft} stopOpacity="0.7" />
            </linearGradient>
            <radialGradient id={sId} cx="50%" cy="95%" r="60%">
              <stop offset="0%" stopColor={color} stopOpacity="0.5" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* halo au sol */}
          <ellipse cx="240" cy="176" rx="200" ry="20" fill={`url(#${sId})`} />

          {/* carrosserie */}
          <path
            d="M36 160 C38 150 44 141 62 139 C76 137 86 132 98 124 C114 112 130 108 152 108 L236 104 C251 103 257 92 273 84 C289 76 321 74 339 90 C353 102 373 108 405 116 C427 121 437 140 433 153 C431 159 426 161 419 161 L50 161 C42 161 36 161 36 160 Z"
            fill={`url(#${bId})`}
          />
          {/* ligne de chrome */}
          <path
            d="M44 150 L420 150"
            stroke={color}
            strokeOpacity="0.5"
            strokeWidth="1.5"
          />
          {/* phare */}
          <circle cx="70" cy="132" r="6" fill={color} fillOpacity="0.85" />

          {/* roues */}
          <g>
            <circle cx="138" cy="160" r="30" fill="#100d0a" />
            <circle cx="138" cy="160" r="30" fill="none" stroke={color} strokeOpacity="0.55" strokeWidth="2" />
            <circle cx="138" cy="160" r="10" fill="none" stroke={color} strokeOpacity="0.7" strokeWidth="2" />
            <circle cx="358" cy="160" r="30" fill="#100d0a" />
            <circle cx="358" cy="160" r="30" fill="none" stroke={color} strokeOpacity="0.55" strokeWidth="2" />
            <circle cx="358" cy="160" r="10" fill="none" stroke={color} strokeOpacity="0.7" strokeWidth="2" />
          </g>
        </svg>
      )}

      {/* Vignettage */}
      <div className="vignette absolute inset-0" />

      {/* Filets de cadre */}
      <div className="pointer-events-none absolute inset-3 border border-brass/15" />
      <div className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-brass/50" />
      <div className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-brass/50" />
      <div className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-brass/50" />
      <div className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-brass/50" />
    </div>
  );
}
