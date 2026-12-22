import type { ContentItem, ContentStatus } from '../lib/content/status';

/**
 * Everything Ankur has to supply, approve or remove before release.
 * Source: handoff docs/09-missing-content.md. Change a status to `ready` only when he has confirmed it.
 */
const items = (status: ContentStatus, entries: [id: string, label: string][], required = true): ContentItem[] =>
  entries.map(([id, label]) => ({ id, label, status, required }));

export const register: readonly ContentItem[] = [
  ...items('pending', [
    ['asset.portrait', 'Portrait, 4:5, at least 1400x1750'],
    ['asset.travel', 'Travel photograph, 6:5, at least 1600 wide'],
    ['asset.resume', 'Résumé PDF'],
    ['asset.screens', 'IndyLaw screens at double density'],
    ['asset.social-image', 'Open Graph image, 1200x630'],
    ['asset.favicon', 'Favicon'],
    ['site.domain', 'Production domain'],
    ['contact.email', 'Email address'],
    ['contact.linkedin', 'LinkedIn URL'],
    ['contact.github', 'GitHub URL'],
    ['work.flexiloans', 'Two cleared sentences on Flexiloans'],
    ['work.moneycontrol', 'Two cleared sentences on Moneycontrol'],
    ['journey.moneycontrol', 'Moneycontrol role: problem, responsibility, leadership, impact'],
    ['journey.flexiloans', 'Flexiloans role: problem, responsibility, leadership, impact'],
    ['journey.adapt', 'Adapt Ideations: title, dates, city and four facts'],
    ['journey.datafree', 'Datafree: title, dates and four facts'],
    ['journey.anu', 'ANU thesis or project note'],
    ['case-study.start-year', 'IndyLaw start year'],
    ['case-study.role', 'What you built, and what you delegated'],
    ['case-study.trade-offs', 'Four trade-off details'],
    ['case-study.outcome', 'Validated outcome and lessons'],
    ['architecture.ask', 'Workspace: front-end stack'],
    ['architecture.orch', 'Orchestration framework and model routing'],
    ['architecture.key', 'Keyword search engine and analyser'],
    ['architecture.sem', 'Vector store and index type'],
    ['architecture.rank', 'Reranking model and list size'],
    ['architecture.llm', 'Language models in use'],
    ['architecture.cite', 'Citation verification and fallback'],
    ['architecture.ing', 'Ingestion sources, schedule and parsing'],
    ['architecture.emb', 'Embedding model and dimensions'],
    ['architecture.idx', 'Index storage design'],
    ['architecture.inf', 'Cloud, queues, caching, observability'],
    ['notes.drafts', 'Working title and target date for each draft, or remove the markers'],
    ['notes.sample-article', 'Write the sample article on /notes, or remove it'],
    ['site.interactions', 'Phase 4: page copy invites interactions that are not built yet'],
  ]),
  ...items('unverified', [
    ['verify.indylaw-title', '"Technical co-founder" (indylaw.in says Founder and CEO)'],
    ['verify.indylaw-precedents', '"More than 50,000 precedents"'],
    ['verify.indylaw-cofounder', '"My co-founder leads the legal side"'],
    ['verify.indylaw-media', 'Reuse of the IndyLaw demo link and screens'],
    ['verify.adapt-location', 'Adapt Ideations in Sydney'],
    ['verify.datafree-location', 'Datafree in Sydney, and the Mumbai to Sydney route'],
    ['verify.flexiloans-location', 'Flexiloans in Mumbai'],
    ['verify.role-order', 'Order of the early roles'],
    ['verify.first-person-copy', 'First-person copy, including 26 skill sentences'],
    ['verify.permissions', 'Employer confidentiality and name use'],
  ]),
  // Notes can wait: the approved copy already says nothing is published.
  ...items('pending', [['notes.articles', 'Five engineering notes']], false),
];
