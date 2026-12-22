/** Newest first, as displayed. Source: the owner's brief of December 2026. */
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
  facts: { problem: string; responsibility: string; decisions: string; outcomes: string } | null;
  href?: string;
  note?: string;
};
export const stops: Stop[] = [
  {
    id: 'moneycontrol',
    org: 'Moneycontrol, Network18',
    title: 'Team Lead, Artificial Intelligence / Technical Lead',
    dates: 'Mar 2026 – Present',
    place: 'Mumbai, India',
    camera: 'wide',
    route: 'sydneyMumbai',
    activePins: ['mumbai'],
    facts: {
      problem: 'Make complex financial information easier to discover and understand.',
      responsibility: 'Architecture and hands-on ownership of the AI applications, and leading and mentoring engineers.',
      decisions: 'A model-agnostic agent harness across Qwen, Gemini and GPT, and controlled natural-language access to stock data.',
      outcomes: 'A finance GPT, an AI stock screener and multi-agent research loops.',
    },
    href: '/work/moneycontrol',
  },
  {
    id: 'flexiloans',
    org: 'FlexiLoans',
    title: 'Team Lead, Platform Engineering',
    dates: 'Feb 2023 – Feb 2026',
    place: 'Mumbai, India',
    camera: 'wide',
    route: 'sydneyMumbai',
    activePins: ['mumbai'],
    facts: {
      problem: 'Modernise cloud infrastructure while bringing cost, recovery time and delivery friction down.',
      responsibility: 'Cloud architecture, DevOps, reliability, security, developer experience and cost.',
      decisions: 'EKS in place of ECS, Terraform modules, GitOps with ArgoCD and self-hosted observability.',
      outcomes: 'Startup 40% faster; AWS spend from about $75k to $50k a month.',
    },
    href: '/work/flexiloans',
  },
  {
    id: 'datafree',
    org: 'Datafree',
    title: 'Senior Full Stack Developer',
    dates: 'Nov 2020 – Feb 2023',
    place: 'Sydney, and remote',
    camera: 'wide',
    route: 'mumbaiSydney',
    activePins: ['mumbai', 'sydney'],
    facts: {
      problem: 'Move traffic reliably across distributed networks and see when it fails.',
      responsibility: 'Distributed networking systems, proxy services, serverless APIs and their infrastructure.',
      decisions: 'Apache Traffic Server with custom Lua plugins, HAProxy with Redis, and AWS Lambda services.',
      outcomes: 'A monitoring system covering about 250 IP addresses.',
    },
    href: '/work/datafree',
  },
  {
    id: 'adapt',
    org: 'Adapt Ideations',
    title: 'Full Stack Developer',
    dates: 'Jul 2018 – Nov 2020',
    place: 'Sydney, Australia',
    camera: 'near',
    route: 'canberraSydney',
    activePins: ['sydney'],
    facts: {
      problem: 'Show enterprises where their physical assets are.',
      responsibility: 'Go and React APIs for device data, asset visibility and geofencing.',
      decisions: 'Redis caching in front of device and location data.',
      outcomes: 'API response times about 60% faster.',
    },
    href: '/work/adapt',
  },
  {
    id: 'anu',
    org: 'Australian National University',
    title: 'Master of Computing, Artificial Intelligence',
    dates: '2018 – 2020',
    place: 'Canberra, Australia',
    camera: 'near',
    route: 'mumbaiCanberra',
    activePins: ['canberra'],
    facts: null,
    note: 'Artificial intelligence and computing.',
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
