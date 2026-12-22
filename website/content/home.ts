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
    'Technical Lead at Moneycontrol. Co-founder of IndyLaw. Building at the intersection of artificial intelligence, distributed systems and product engineering.',
  profilesNote: '[add profile URLs]',
};

export const about = {
  portrait: 'Monochrome portrait of Ankur',
  statement:
    'I lead engineering teams, architect complex systems and build products from scratch. Each discipline makes me better at the others.',
  rows: [
    [
      'Grounded AI',
      'An answer has to be right, and provably so. Retrieval, evaluation and citations hold the model to its evidence.',
    ],
    [
      'Systems under load',
      'Traffic is uneven and downtime is visible. Events, queues, caches and careful data models keep it calm.',
    ],
    ['Platforms', 'Shipping feels risky. Delivery pipelines, infrastructure and observability make change routine.'],
    [
      'Engineering teams',
      'Direction is unclear. Strategy, ownership and mentoring let people decide well on their own.',
    ],
    ['First versions', 'There’s no product yet. Find the smallest thing worth building, then build it.'],
  ],
} as const;

export const indylaw = {
  statement:
    'An AI-native legal operating system for Indian legal professionals: research, case law, drafting and matters in one place.',
  role: 'I’m the technical co-founder. The case study covers the retrieval stack, how models are orchestrated, and how every answer is held to its source.',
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
    title: 'Platform engineering at Flexiloans',
    meta: 'Platform Engineering Lead, May 2023 to February 2026.',
    summary:
      '[Two sentences you’re cleared to share: the platform problem, and what teams could do once it was solved.]',
    drawing: 'Abstract drawing: many tangled lines pass through one gate and continue in parallel',
  },
  moneycontrol: {
    title: 'Engineering leadership at Moneycontrol',
    meta: 'Technical Lead, March 2026 to present.',
    summary: '[Two sentences you’re cleared to share: the team’s remit, and how you lead it.]',
    drawing: 'Abstract drawing: a single line branching into many',
  },
};

export const notesPreview = {
  lead: 'Nothing is published yet. These are the subjects I’m drafting.',
  titles: [
    'Running AI in production',
    'Retrieval architecture',
    'Distributed systems',
    'Technical leadership',
    'Lessons from building startups',
  ],
};

export const beyond = {
  united: 'Barcelona, 26 May 1999, stoppage time.',
  travel: 'A photograph from your travels',
  formula: 'Slow in, fast out. Also good advice for migrations.',
  closing: 'Technology and entrepreneurship, too. For that one, see the rest of the page.',
};

export const contact = {
  heading: 'Tell me what you’re trying to build.',
  channels: [
    { label: 'Email', value: '[your email address]' },
    { label: 'LinkedIn', value: '[profile URL]' },
    { label: 'GitHub', value: '[profile URL]' },
    { label: 'Résumé', value: '[link to PDF]', id: 'resume' },
  ],
  fullName: 'Ankur Vijay Vazirani',
  location: 'Mumbai, India',
};
