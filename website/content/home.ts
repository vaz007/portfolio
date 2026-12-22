/** Homepage copy, verbatim from the approved prototype. Bracketed text is still to be supplied. */
export const sectionLinks = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'journey', label: 'Journey' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'notes', label: 'Notes' },
  { id: 'beyond', label: 'Beyond' },
  { id: 'contact', label: 'Contact' },
];

export const hero = {
  statement: 'I build intelligent systems that solve real-world problems.',
  intro:
    'I’m an AI engineering leader and technical founder with over eight years of experience building intelligent products, distributed systems and cloud platforms across India and Australia. Team Lead, AI at Moneycontrol; co-founder of IndyLaw.',
};

export const about = {
  portrait: { src: '/images/portrait.jpg', alt: 'Portrait of Ankur Vazirani' },
  statement: 'I’m an engineer who works where intelligence, infrastructure and product meet.',
  story: [
    'My career began in Australia, building enterprise IoT applications and distributed networking systems. I moved into platform engineering, leading large cloud migrations, reducing infrastructure costs and building reliable foundations for engineering teams.',
    'Today I focus on production AI: agentic architectures and the work of taking AI from experiment to dependable product. I lead teams, architect systems and stay hands-on with the code.',
  ],
  rows: [
    [
      'Grounded AI',
      'At IndyLaw, hybrid retrieval, reranking and paragraph-level citations tie legal answers back to their sources.',
    ],
    [
      'Systems under load',
      'Proxy infrastructure, Redis caching and serverless ingestion, from about 250 monitored addresses to IoT device data.',
    ],
    [
      'Platforms',
      'At FlexiLoans, 108+ services moved to EKS and monthly AWS spend fell from about $75,000 to $50,000.',
    ],
    ['Engineering teams', 'Leading platform and AI engineers while keeping hands-on technical ownership.'],
    [
      'Zero-to-one',
      'Co-founded IndyLaw and built it from infrastructure and retrieval to product decisions and user feedback.',
    ],
  ],
} as const;

export const indylaw = {
  statement:
    'An AI-native legal operating system for Indian legal professionals: research, case law, drafting and matters in one place.',
  role: 'I’m the technical co-founder. The case study covers the retrieval stack, how models are orchestrated, and how answers are tied to their sources.',
  demoUrl: 'https://youtu.be/6g-iFT5LQXA',
  siteUrl: 'https://www.indylaw.in/',
  screen: {
    src: '/images/indylaw-research.png',
    alt: 'IndyLaw research desk showing an answer beside the cited judgment',
  },
  tabs: [
    ['Research', 'Answers set beside the judgment they rest on.'],
    ['Canvas', 'Arguments, authorities and evidence, mapped.'],
    ['Drafting', 'Court-ready formats with a clause copilot.'],
    ['Matters', 'Every case, forum and cause list in one view.'],
    ['Under the hood', 'How one question becomes a cited answer.'],
  ],
} as const;

export const otherWork = {
  flexiloans: {
    title: 'Platform engineering at FlexiLoans',
    meta: 'Team Lead, Platform Engineering. February 2023 to February 2026.',
    summary: 'I moved 108+ services from ECS to EKS and helped take monthly AWS spend from about $75,000 to $50,000.',
    href: '/work/flexiloans',
    drawing: 'Abstract drawing: many tangled lines pass through one gate and continue in parallel',
  },
  moneycontrol: {
    title: 'AI engineering at Moneycontrol',
    meta: 'Team Lead, Artificial Intelligence. March 2026 to present.',
    summary: 'A model-agnostic agent harness, a finance GPT and an AI stock screener, built with a team I lead.',
    href: '/work/moneycontrol',
    drawing: 'Abstract drawing: a single line branching into many',
  },
};

export const notesPreview = {
  lead: 'Nothing is published yet. These are the subjects I’m drafting.',
  titles: [
    'Legal RAG across millions of chunks',
    'When vector search is not enough',
    'From ECS to EKS',
    'Model-agnostic agent harnesses',
    'From engineer to technical founder',
  ],
};

export const beyond = {
  intro:
    'Outside engineering, I follow Manchester United, enjoy chess and Formula 1, and am endlessly curious about how the world works, from technology and entrepreneurship to global markets and geopolitics.',
  united: 'Barcelona, 26 May 1999, stoppage time.',
  travel: 'Travel photograph to come',
  formula: 'Slow in, fast out. Also good advice for migrations.',
};

export const contact = {
  heading: 'Tell me what you’re trying to build.',
  message:
    'I’m always interested in thoughtful conversations about AI, engineering leadership, distributed systems and ambitious products.',
};
