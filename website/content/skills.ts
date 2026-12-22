/** Skills relationship data. Order of `leansOn` is the order connectors are drawn in. */
export type SkillId =
  | 'LLMs'
  | 'RAG'
  | 'Embeddings'
  | 'Reranking'
  | 'Agentic systems'
  | 'Evaluation'
  | 'Event-driven architecture'
  | 'Messaging'
  | 'Caching'
  | 'Databases'
  | 'Search infrastructure'
  | 'Cloud infrastructure'
  | 'Kubernetes'
  | 'CI/CD'
  | 'Observability'
  | 'Node.js'
  | 'TypeScript'
  | 'Python'
  | 'FastAPI'
  | 'PostgreSQL'
  | 'Redis'
  | 'Technical strategy'
  | 'Architecture'
  | 'Engineering ownership'
  | 'Mentoring'
  | 'Product delivery';
export type Domain = {
  label: string;
  /** top offset of the column at desktop widths, px */ drop: number;
  terms: SkillId[];
};
export const defaultSkill: SkillId = 'RAG';
export const domains: Domain[] = [
  {
    label: 'AI systems',
    drop: 0,
    terms: ['LLMs', 'RAG', 'Embeddings', 'Reranking', 'Agentic systems', 'Evaluation'],
  },
  {
    label: 'Distributed systems',
    drop: 56,
    terms: ['Event-driven architecture', 'Messaging', 'Caching', 'Databases', 'Search infrastructure'],
  },
  {
    label: 'Platform engineering',
    drop: 16,
    terms: ['Cloud infrastructure', 'Kubernetes', 'CI/CD', 'Observability'],
  },
  {
    label: 'Software engineering',
    drop: 72,
    terms: ['Node.js', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Redis'],
  },
  {
    label: 'Leadership',
    drop: 28,
    terms: ['Technical strategy', 'Architecture', 'Engineering ownership', 'Mentoring', 'Product delivery'],
  },
];
export const skills: Record<SkillId, { leansOn: SkillId[]; why: string }> = {
  LLMs: {
    leansOn: ['Python', 'FastAPI', 'Observability', 'Architecture'],
    why: 'Models are the easy part to call and the hard part to operate. Tracing and clear boundaries come first.',
  },
  RAG: {
    leansOn: ['Search infrastructure', 'PostgreSQL', 'Embeddings', 'Reranking', 'Evaluation'],
    why: 'Retrieval quality sets the ceiling. Generation can only be as good as what search brings back.',
  },
  Embeddings: {
    leansOn: ['Databases', 'PostgreSQL', 'Reranking', 'Python'],
    why: 'Vectors are data. They need versioning, migrations and backfills like any other.',
  },
  Reranking: {
    leansOn: ['Embeddings', 'Search infrastructure', 'Caching'],
    why: 'Cast a wide net cheaply, then spend compute on the short list.',
  },
  'Agentic systems': {
    leansOn: ['Messaging', 'Event-driven architecture', 'Observability', 'Evaluation'],
    why: 'An agent is a distributed system with an unusual scheduler. It needs the same discipline.',
  },
  Evaluation: {
    leansOn: ['CI/CD', 'Product delivery', 'LLMs', 'RAG'],
    why: 'If a change can’t be measured before release, it is a guess.',
  },
  'Event-driven architecture': {
    leansOn: ['Messaging', 'Node.js', 'Observability', 'Architecture'],
    why: 'Events decouple teams as much as they decouple services.',
  },
  Messaging: {
    leansOn: ['Redis', 'Event-driven architecture', 'Kubernetes'],
    why: 'Queues turn traffic spikes into latency, which is usually the better problem.',
  },
  Caching: {
    leansOn: ['Redis', 'Databases', 'LLMs'],
    why: 'The fastest request is the one that was already answered correctly.',
  },
  Databases: {
    leansOn: ['PostgreSQL', 'Caching', 'Cloud infrastructure'],
    why: 'Most scaling stories are data-modelling stories.',
  },
  'Search infrastructure': {
    leansOn: ['RAG', 'Reranking', 'PostgreSQL', 'Embeddings'],
    why: 'Keyword and semantic search fail differently, which is why they work well together.',
  },
  'Cloud infrastructure': {
    leansOn: ['Kubernetes', 'Databases', 'Technical strategy'],
    why: 'Infrastructure choices are product choices with a longer half-life.',
  },
  Kubernetes: {
    leansOn: ['CI/CD', 'Observability', 'Cloud infrastructure'],
    why: 'Valuable when it gives teams a paved road, costly when it gives them another job.',
  },
  'CI/CD': {
    leansOn: ['Evaluation', 'TypeScript', 'Engineering ownership'],
    why: 'Small, frequent, reversible releases are a leadership decision as much as a tooling one.',
  },
  Observability: {
    leansOn: ['LLMs', 'Event-driven architecture', 'Engineering ownership'],
    why: 'You own what you can see.',
  },
  'Node.js': {
    leansOn: ['TypeScript', 'Event-driven architecture', 'Redis'],
    why: 'A good fit where the work is mostly waiting on something else.',
  },
  TypeScript: {
    leansOn: ['Node.js', 'CI/CD', 'Architecture'],
    why: 'Types are documentation the compiler reads.',
  },
  Python: {
    leansOn: ['FastAPI', 'LLMs', 'Embeddings', 'Evaluation'],
    why: 'Where the AI ecosystem lives, so where the AI services live.',
  },
  FastAPI: {
    leansOn: ['Python', 'LLMs', 'Observability'],
    why: 'A thin, typed edge around model-facing services.',
  },
  PostgreSQL: {
    leansOn: ['Databases', 'Search infrastructure', 'RAG'],
    why: 'One dependable system beats three fashionable ones until proven otherwise.',
  },
  Redis: {
    leansOn: ['Caching', 'Messaging', 'Node.js'],
    why: 'Fast shared state, used deliberately.',
  },
  'Technical strategy': {
    leansOn: ['Architecture', 'Cloud infrastructure', 'Product delivery'],
    why: 'Strategy is mostly deciding what the team will not build.',
  },
  Architecture: {
    leansOn: ['Event-driven architecture', 'Technical strategy', 'LLMs'],
    why: 'Good architecture keeps the expensive decisions reversible.',
  },
  'Engineering ownership': {
    leansOn: ['Observability', 'CI/CD', 'Mentoring'],
    why: 'Teams that run what they build make better design decisions.',
  },
  Mentoring: {
    leansOn: ['Engineering ownership', 'Architecture', 'Product delivery'],
    why: 'The best design review leaves the author stronger than the document.',
  },
  'Product delivery': {
    leansOn: ['Evaluation', 'Technical strategy', 'CI/CD'],
    why: 'Shipping is where every other domain gets tested.',
  },
};
