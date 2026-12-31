/**
 * C-Suite roles: one source for the /c-suite tabs, the /c-suite/<role> routes,
 * their <title>/OG metadata and the booking form's Role pre-fill.
 * Tab order: CRO first (owns lost specs), then CEO, CFO, CIO, CMO.
 */

export type CsuiteRoleId = 'cro' | 'ceo' | 'cfo' | 'cio' | 'cmo';

export type CsuiteRole = {
  id: CsuiteRoleId;
  label: string;
  /** Value of the booking form's Role select. */
  bookingRole: string;
  /** The one sharp line at the top of the tab (also the page title / OG text). */
  line: string;
  /** 2–3 short bullets that support the line. No unproven numbers. */
  bullets: string[];
  image: string;
  imageAlt: string;
  ogImage: string;
};

const OG_BASE = 'https://viscommerce.com/og';

export const CSUITE_ROLES: CsuiteRole[] = [
  {
    id: 'cro',
    label: 'CRO',
    bookingRole: 'CRO / VP Sales',
    line: 'Hold the spec: give the owner a reason to refuse the swap.',
    bullets: [
      'Show the owner their own space lit with your fixture, before value engineering starts.',
      'Photometry calculated from your IES data with Radiance, and checkable in AGi32.',
      'One shared 3D view for the designer, the contractor and the owner.',
    ],
    image: '/images/c-suite/cro.webp',
    imageAlt: 'Hotel lobby lit by linear pendants over the reception desk',
    ogImage: `${OG_BASE}/og-cro.png`,
  },
  {
    id: 'ceo',
    label: 'CEO',
    bookingRole: 'CEO',
    line: 'Be the brand the owner has already seen lit.',
    bullets: [
      'Your fixtures appear in the owner’s real room, not on a cut sheet.',
      'Compete on how the space looks and performs, not on price.',
      'Start with a no-charge Proof, then a 3-month Pilot on 25 of your SKUs.',
    ],
    image: '/images/c-suite/ceo.webp',
    imageAlt: 'New-build kitchen and great room at dusk, lit by glass pendants and downlights',
    ogImage: `${OG_BASE}/og-ceo.png`,
  },
  {
    id: 'cfo',
    label: 'CFO',
    bookingRole: 'CFO',
    line: 'A $15,000 Pilot, its fee fully credited to roll-out.',
    bullets: [
      'KPIs and an executive sponsor agreed before kickoff.',
      'A fixed pilot fee, credited in full to roll-out when you sign within 90 days of the readout.',
      'Fewer physical samples and mock-ups to make and ship.',
    ],
    image: '/images/c-suite/cfo.webp',
    imageAlt: 'Lounge lit at 4000K office daylight',
    ogImage: `${OG_BASE}/og-cfo.png`,
  },
  {
    id: 'cio',
    label: 'CIO',
    bookingRole: 'CIO / IT',
    line: 'SSO, your data stays yours, IFC export, NDA first.',
    bullets: [
      'Single sign-on and roles for your team.',
      'You own your digital twins, with IFC export.',
      'A mutual NDA from day one, before any file changes hands.',
    ],
    image: '/images/c-suite/cio.webp',
    imageAlt: 'Lounge lit with accent spots and low dusk light at 2000K',
    ogImage: `${OG_BASE}/og-cio.png`,
  },
  {
    id: 'cmo',
    label: 'CMO',
    bookingRole: 'CMO / Marketing',
    line: 'One digital twin for web, reps, specs and launches.',
    bullets: [
      'Build each fixture’s twin once, from your IES data and product files.',
      'Use the same twin on your website, in rep meetings and in spec packages.',
      'Photoreal images and walkthroughs for launches, from that same twin.',
    ],
    image: '/images/c-suite/cmo.webp',
    imageAlt: 'Lounge in warm 2700K light with wood and brass details',
    ogImage: `${OG_BASE}/og-cmo.png`,
  },
];

export const CSUITE_ROLE_IDS = CSUITE_ROLES.map((r) => r.id);

/** "/c-suite/cfo" → "cfo"; anything else → null. */
export function roleFromPath(pathname: string): CsuiteRoleId | null {
  const m = pathname.match(/^\/c-suite\/(cro|ceo|cfo|cio|cmo)\/?$/i);
  return m ? (m[1].toLowerCase() as CsuiteRoleId) : null;
}

/** "?role=cfo" value → the booking form's Role option (or '' if unknown). */
export function bookingRoleFromParam(param: string | null): string {
  const role = CSUITE_ROLES.find((r) => r.id === (param || '').toLowerCase());
  return role ? role.bookingRole : '';
}
