/**
 * The three "what you have today" tiles. Drawn as vectors (not AI images) so
 * every number and line is tidy. Shown greyscale and faded in the section.
 */

const INK = '#5B6475';
const LINE = '#C9CED8';
const PAPER = '#FFFFFF';

/* Illuminance (fc) at grid points over the kitchen plan: highest under the island. */
const FC_GRID = [
  [12, 18, 21, 18, 12],
  [16, 27, 34, 27, 16],
  [16, 27, 34, 27, 16],
  [12, 18, 21, 18, 12],
];

/** C1 — photometric calculation: plan view with heatmap, isolux lines and fc values. */
export const CalcTile = () => (
  <svg viewBox="0 0 240 170" role="img" aria-label="Plan view of a kitchen with an illuminance heatmap and foot-candle values">
    <defs>
      <radialGradient id="yt-heat" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#3A4152" stopOpacity="0.55" />
        <stop offset="55%" stopColor="#7A8294" stopOpacity="0.25" />
        <stop offset="100%" stopColor="#B7BDC8" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="240" height="170" rx="10" fill={PAPER} />
    {/* walls */}
    <rect x="14" y="14" width="212" height="142" fill="none" stroke={INK} strokeWidth="2" />
    {/* heat pools */}
    <ellipse cx="120" cy="85" rx="96" ry="64" fill="url(#yt-heat)" />
    {/* isolux contours */}
    {[28, 46, 64].map((r) => (
      <ellipse key={r} cx="120" cy="85" rx={r * 1.45} ry={r} fill="none" stroke={INK} strokeWidth="0.75" strokeDasharray="3 3" opacity="0.7" />
    ))}
    {/* island */}
    <rect x="88" y="70" width="64" height="30" rx="3" fill="none" stroke={INK} strokeWidth="1.25" />
    {/* fc values */}
    {FC_GRID.map((row, r) =>
      row.map((v, c) => (
        <text
          key={`${r}-${c}`}
          x={40 + c * 40}
          y={38 + r * 34}
          fontSize="9"
          fontWeight="600"
          textAnchor="middle"
          fill={INK}
          fontFamily="var(--font-sans)"
        >
          {v}
        </text>
      ))
    )}
    <text x="222" y="166" fontSize="7" textAnchor="end" fill={INK} fontFamily="var(--font-sans)">
      fc
    </text>
  </svg>
);

/** C2 — cut sheet for a generic 4in LED downlight: silhouette, dimensions, polar curve. */
export const CutSheetTile = () => (
  <svg viewBox="0 0 150 200" role="img" aria-label="Spec sheet for a generic 4 inch LED downlight with a dimension drawing and a polar candela curve">
    <rect width="150" height="200" rx="8" fill={PAPER} />
    {/* title lines */}
    <rect x="14" y="14" width="72" height="7" rx="2" fill={INK} opacity="0.8" />
    <rect x="14" y="26" width="48" height="4" rx="2" fill={LINE} />
    {/* product side profile */}
    <path d="M30 50 h40 v8 h-6 l-4 22 h-20 l-4 -22 h-6 z" fill="none" stroke={INK} strokeWidth="1.25" />
    {/* dimension line */}
    <line x1="30" y1="92" x2="70" y2="92" stroke={INK} strokeWidth="0.75" />
    <line x1="30" y1="89" x2="30" y2="95" stroke={INK} strokeWidth="0.75" />
    <line x1="70" y1="89" x2="70" y2="95" stroke={INK} strokeWidth="0.75" />
    <text x="50" y="103" fontSize="7" textAnchor="middle" fill={INK} fontFamily="var(--font-sans)">
      4.0 in
    </text>
    {/* polar candela grid + lobe */}
    <g transform="translate(112 72)">
      {[10, 18, 26].map((r) => (
        <path key={r} d={`M ${-r} 0 A ${r} ${r} 0 0 0 ${r} 0`} fill="none" stroke={LINE} strokeWidth="0.75" />
      ))}
      <line x1="0" y1="0" x2="0" y2="28" stroke={LINE} strokeWidth="0.75" />
      <path d="M0 0 C 14 6, 12 24, 0 26 C -12 24, -14 6, 0 0 Z" fill={INK} fillOpacity="0.15" stroke={INK} strokeWidth="1" />
    </g>
    {/* body text lines */}
    {[118, 128, 138, 148, 158, 168, 178].map((y, i) => (
      <rect key={y} x="14" y={y} width={i % 3 === 2 ? 80 : 122} height="4" rx="2" fill={LINE} />
    ))}
  </svg>
);

/** C3 — one flat daytime render of an empty room, "one project at a time". */
export const RenderTile = () => (
  <svg viewBox="0 0 220 160" role="img" aria-label="A single flat render of an empty room, saved as v3_final_FINAL.jpg">
    <rect width="220" height="160" rx="8" fill={PAPER} />
    <g transform="translate(8 8)">
      {/* back wall, ceiling, floor in perspective */}
      <rect width="204" height="118" rx="4" fill="#E6E9EF" />
      <polygon points="0,0 204,0 160,30 44,30" fill="#F2F4F7" />
      <polygon points="0,118 204,118 160,86 44,86" fill="#D5DAE2" />
      <rect x="44" y="30" width="116" height="56" fill="#EDEFF3" />
      {/* window */}
      <rect x="112" y="40" width="34" height="36" fill={PAPER} stroke={LINE} strokeWidth="1" />
      <line x1="129" y1="40" x2="129" y2="76" stroke={LINE} strokeWidth="1" />
      {/* a single flat ceiling light */}
      <ellipse cx="102" cy="16" rx="10" ry="2.5" fill={PAPER} stroke={LINE} strokeWidth="1" />
    </g>
    <text x="14" y="148" fontSize="8.5" fontWeight="500" fill={INK} fontFamily="var(--font-sans)">
      v3_final_FINAL.jpg
    </text>
  </svg>
);
