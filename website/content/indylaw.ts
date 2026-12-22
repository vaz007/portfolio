/** IndyLaw case study. Architecture and figures describe the historical system, not necessarily what runs today. */
export const responsibilities = [
  'Designed and implemented the technical architecture.',
  'Built the ingestion, parsing, chunking and embedding pipelines.',
  'Built retrieval, ranking and language model orchestration.',
  'Designed the supporting databases and infrastructure.',
  'Integrated the research and drafting workflows.',
  'Shaped the product with my legally trained co-founder and early users.',
];

export const capabilities = [
  'AI-assisted case-law research with Basic, Standard and Deep modes',
  'Semantic, lexical, phrase, Boolean and proximity search',
  'Citation-grounded answers and context-aware research sessions',
  'Legal drafting with document and matter workspaces',
  'Case tracking with CNR integration, court order summaries, calendar and deadlines',
];

export const stack = [
  ['Application', 'FastAPI and PostgreSQL 16'],
  ['Retrieval', 'pgvector with HNSW, tsvector full-text search, reciprocal rank fusion'],
  ['Models', 'Qwen 0.6B embeddings at 1024 dimensions, BAAI BGE reranker'],
  ['Infrastructure', 'Google Cloud, MinIO object storage, GPU inference on NVIDIA L4'],
] as const;

/** Historical snapshot, awaiting the owner's check (register: verify.indylaw-figures). Each counts a different thing. */
export const scale = [
  { value: '8.48 million', label: 'document chunks' },
  { value: '8.11 million', label: 'of those chunks embedded, about 371,000 still pending when measured' },
  { value: '34,238', label: 'verified Supreme Court PDFs' },
  { value: '~1.8 million', label: 'documents in the High Court corpus, not all of it indexed or embedded' },
  { value: '7,281', label: 'RBI documents' },
  { value: '839', label: 'Bare Act documents' },
  { value: '~27 GB', label: 'HNSW index over 1024-dimensional vectors' },
];

export const tradeoffs = [
  {
    title: 'Meaning against exact terms',
    body: 'Embeddings find the same principle in different words, but a neighbouring section number is a different law. Lexical search stays alongside dense retrieval for that reason.',
  },
  {
    title: 'Fluency against proof',
    body: 'A model will write a confident paragraph with or without evidence. Paragraph-level citations and source verification reduce unsupported claims. They do not guarantee an answer is right, so the reader can open the source.',
  },
  {
    title: 'Recall against latency',
    body: 'Searching an HNSW graph more widely finds more of the true neighbours and costs time and memory. Reranking then spends compute only on the short list.',
  },
  {
    title: 'Judgments aren’t tidy documents',
    body: 'They run long, quote each other and bury the holding. Every chunk has to carry its source metadata, or a principle gets separated from the facts that limit it.',
  },
  {
    title: 'Quality against cost, with a small team',
    body: 'Embedding millions of chunks and serving models on GPUs costs money. Research modes let a quick question stay cheap and a hard one take more passes.',
  },
];
