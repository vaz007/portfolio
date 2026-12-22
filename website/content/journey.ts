/** Newest first, as displayed. Anything in [brackets] is a placeholder that Ankur must supply. */
export type RouteId = 'mumbaiCanberra' | 'canberraSydney' | 'sydneyMumbai' | 'mumbaiSydney';
export type PinId = 'mumbai' | 'sydney' | 'canberra';
export type Stop = {
  id: string;
  org: string;
  title: string;
  dates: string;
  place: string;
  camera: 'wide' | 'near';
  route: RouteId;
  activePins: PinId[];
  facts: { problem: string; responsibility: string; leadership: string; impact: string } | null;
  note?: string;
};
export const stops: Stop[] = [
  {
    id: 'moneycontrol',
    org: 'Moneycontrol, Network18',
    title: 'Technical Lead',
    dates: 'Mar 2026 – Present',
    place: 'Mumbai, India',
    camera: 'wide',
    route: 'sydneyMumbai',
    activePins: ['mumbai'],
    facts: {
      problem: '[What the team was asked to fix]',
      responsibility: '[Systems and decisions you own]',
      leadership: '[Team shape, mentoring, rituals]',
      impact: '[What changed, in shareable terms]',
    },
  },
  {
    id: 'flexiloans',
    org: 'Flexiloans',
    title: 'Platform Engineering Lead',
    dates: 'May 2023 – Feb 2026',
    place: 'Mumbai, India',
    camera: 'wide',
    route: 'sydneyMumbai',
    activePins: ['mumbai'],
    facts: {
      problem: '[The platform you inherited]',
      responsibility: '[Cloud, delivery, reliability scope]',
      leadership: '[Who you led, how you grew them]',
      impact: '[What teams could do afterwards]',
    },
  },
  {
    id: 'adapt',
    org: 'Adapt Ideations',
    title: '[Your title], Sydney [confirm city]',
    dates: '[dates]',
    place: 'Sydney, Australia',
    camera: 'near',
    route: 'canberraSydney',
    activePins: ['sydney'],
    facts: {
      problem: '[What the product had to solve]',
      responsibility: '[What you built and ran]',
      leadership: '[Where you took the lead]',
      impact: '[What shipped]',
    },
  },
  {
    id: 'datafree',
    org: 'Datafree',
    title: '[Your title], Australia and remote',
    dates: '[dates]',
    place: 'Sydney, and remote',
    camera: 'wide',
    route: 'mumbaiSydney',
    activePins: ['mumbai', 'sydney'],
    facts: {
      problem: '[What the product had to solve]',
      responsibility: '[What you built and ran]',
      leadership: '[How you worked across time zones]',
      impact: '[What shipped]',
    },
  },
  {
    id: 'anu',
    org: 'Australian National University',
    title: 'Master of Computing, Artificial Intelligence',
    dates: '2019',
    place: 'Canberra, Australia',
    camera: 'near',
    route: 'mumbaiCanberra',
    activePins: ['canberra'],
    facts: null,
    note: '[Thesis, project or the idea from ANU that stayed with you]',
  },
];
/** Equirectangular: x = (lon - 60) * 7, y = (38 - lat) * 7, viewBox 686 x 588. */
export const mapBox = { w: 686, h: 588 };
export const pins: Record<PinId, { x: number; y: number; label: string; opens: string }> = {
  mumbai: { x: 90.2, y: 132.4, label: 'Mumbai', opens: 'moneycontrol' },
  sydney: { x: 638.5, y: 503.1, label: 'Sydney', opens: 'adapt' },
  canberra: { x: 623.9, y: 513, label: 'Canberra', opens: 'anu' },
};
/** Great-circle routes, already projected. */
export const routes: Record<RouteId, string> = {
  mumbaiCanberra:
    'M90.2 132.4L122.7 156.9L154.1 182L184.7 207.6L214.7 233.6L244.3 259.7L274 285.8L303.8 311.9L334.1 337.7L365 363L397 387.9L430.2 411.9L464.9 435L501.4 456.9L539.9 477.4L580.7 496.2L623.9 513',
  canberraSydney: 'M623.9 513Q626.5 503.5 638.5 503.1',
  sydneyMumbai:
    'M638.5 503.1L595 486.9L553.8 468.7L514.7 448.8L477.6 427.5L442.1 405L408 381.5L375.2 357.2L343.2 332.4L311.9 307.2L281 281.8L250.3 256.2L219.5 230.7L188.3 205.4L156.5 180.5L123.9 156.1L90.2 132.4',
  mumbaiSydney:
    'M90.2 132.4L123.9 156.1L156.5 180.5L188.3 205.4L219.5 230.7L250.3 256.2L281 281.8L311.9 307.2L343.2 332.4L375.2 357.2L408 381.5L442.1 405L477.6 427.5L514.7 448.8L553.8 468.7L595 486.9L638.5 503.1',
};
