import type { ReactNode } from 'react';
import type { Palette, Project } from '../data/portfolio';

/**
 * Generated "key art" for thumbnails — layered gradients, light falloff and a motif.
 * No stock imagery: every card is art-directed from its palette.
 */
export function PosterBackdrop({ palette, children, className = '' }: { palette: Palette; children?: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-40 blur-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}55, transparent)` }}
      />
      <div aria-hidden className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />
      {children}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
    </div>
  );
}

/** Motif illustrations for each Original, built from the project's own architecture. */
export function ProjectArt({ project, className = '' }: { project: Project; className?: string }) {
  const a = project.palette.accent;
  return (
    <PosterBackdrop palette={project.palette} className={className}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`g-${project.id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={a} stopOpacity="0.55" />
            <stop offset="100%" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="290" cy="120" r="130" fill={`url(#g-${project.id})`} />
        {project.motif === 'leaf' && (
          <g fill="none" stroke={a}>
            {/* botanical leaf + CNN scan frame + wavelet curve */}
            <path d="M292 38 C342 54 358 110 326 156 C306 184 268 190 246 174 C228 144 242 74 292 38 Z" strokeWidth="2" strokeOpacity="0.85" />
            <path d="M292 42 C288 94 272 138 244 188" strokeWidth="1.6" strokeOpacity="0.7" />
            <path d="M286 88 L314 78 M280 116 L318 106 M270 144 L304 138" strokeWidth="1.3" strokeOpacity="0.5" />
            <rect x="218" y="30" width="146" height="162" rx="10" strokeWidth="1.2" strokeDasharray="8 6" strokeOpacity="0.35" />
            <path d="M180 222 Q204 202 224 222 T268 222 T312 222 T356 222" strokeWidth="2" strokeOpacity="0.65" />
            {[224, 268, 312].map((cx) => (
              <circle key={cx} cx={cx} cy="222" r="4" fill={a} fillOpacity="0.85" stroke="none" />
            ))}
          </g>
        )}
        {project.motif === 'route' && (
          <g fill="none" stroke={a}>
            {/* transit route + seat matrix + API flow */}
            <rect x="206" y="48" width="146" height="96" rx="12" strokeWidth="2" strokeOpacity="0.85" />
            {[0, 1].map((r) =>
              [0, 1, 2, 3].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={222 + c * 29}
                  y={66 + r * 30}
                  width="20"
                  height="20"
                  rx="4"
                  strokeWidth="1.5"
                  strokeOpacity={0.35 + ((r + c) % 3) * 0.22}
                  fill={(r === 0 && c === 2) || (r === 1 && c === 1) ? a : 'none'}
                  fillOpacity="0.3"
                />
              )),
            )}
            <g transform="translate(184 196)">
              <circle cx="16" cy="16" r="14" strokeWidth="2" />
              <path d="M30 16 h54" strokeWidth="2" strokeDasharray="6 4" />
              <circle cx="98" cy="16" r="14" strokeWidth="2" strokeOpacity="0.85" />
              <path d="M112 16 h54" strokeWidth="2" />
              <circle cx="180" cy="16" r="10" fill={a} fillOpacity="0.8" />
            </g>
          </g>
        )}
      </svg>
    </PosterBackdrop>
  );
}

/** Small fictional platform mark used in the nav and on cards. */
export function SeriesMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <svg viewBox="0 0 26 32" className="h-[1.1em] w-auto" aria-hidden>
        <path d="M6 5v22M20 5v22M6 16h14" fill="none" stroke="#e5132b" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-sans text-[0.62em] font-bold tracking-[0.36em] text-mist">SERIES</span>
    </span>
  );
}
