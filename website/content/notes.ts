/** Planned pieces. None is written yet; outlines are kept privately in docs/article-outlines.md. */
export const topics = ['Everything', 'AI and retrieval', 'Distributed systems', 'Leadership and startups'] as const;
export type Topic = (typeof topics)[number];

export const drafts: { title: string; topic: Topic }[] = [
  { title: 'Building a Legal RAG System Across Millions of Document Chunks', topic: 'AI and retrieval' },
  { title: 'When Vector Search Is Not Enough: Hybrid Retrieval and Reranking', topic: 'AI and retrieval' },
  { title: 'From ECS to EKS: Lessons from Migrating 108+ Services', topic: 'Distributed systems' },
  { title: 'Reducing AWS Infrastructure Costs by 33%', topic: 'Distributed systems' },
  { title: 'Engineering a Reverse Proxy with Apache Traffic Server and Lua', topic: 'Distributed systems' },
  { title: 'Transactional Outbox: Designing Reliable Event-Driven Systems', topic: 'Distributed systems' },
  { title: 'Building Model-Agnostic Agent Harnesses', topic: 'AI and retrieval' },
  { title: 'Natural Language to SQL: Safety, Validation and Structured Outputs', topic: 'AI and retrieval' },
  { title: 'Designing Multi-Region Disaster Recovery on AWS', topic: 'Distributed systems' },
  { title: 'From Engineer to Technical Founder: Lessons from Building IndyLaw', topic: 'Leadership and startups' },
];
