/** Case study architecture diagram. Coordinates are px inside a 1344 x 504 host. Cards are 72 high. */
export type NodeId = 'ask' | 'orch' | 'key' | 'sem' | 'rank' | 'llm' | 'cite' | 'ing' | 'emb' | 'idx' | 'inf';
export type ArchNode = {
  id: NodeId;
  name: string;
  cardLabel: string;
  x: number;
  y: number;
  w: number;
  does: string;
  why: string;
  tradeOff: string;
  /** unverified: show as a placeholder until Ankur confirms */ confirm: string;
};
export type Segment = {
  id: number;
  from: [number, number];
  to: [number, number];
  head: boolean;
  label: string;
};
export const host = { w: 1344, h: 504, cardH: 72, hybridBand: { x: 448, y: 64, w: 216, h: 284 } };
export const labels = [
  { text: 'Hybrid retrieval', x: 464, y: 74 },
  { text: 'The answer returns with its sources attached', x: 730, y: 34 },
  { text: 'Running ahead of any question', x: 0, y: 394 },
];
export const nodes: ArchNode[] = [
  {
    id: 'ask',
    name: 'Workspace',
    cardLabel: 'Workspace',
    x: 0,
    y: 176,
    w: 184,
    does: 'Where the lawyer asks, reads, highlights and drafts. An answer opens beside the judgment it relies on.',
    why: 'Research is only useful if it survives the trip into an argument, so reading and drafting share one data model.',
    tradeOff:
      'A broad surface to build and keep coherent, in exchange for never losing context between tools.',
    confirm: '[Confirm: front-end stack]',
  },
  {
    id: 'orch',
    name: 'LLM orchestration',
    cardLabel: 'LLM orchestration',
    x: 232,
    y: 176,
    w: 184,
    does: 'Reads the question, decides how much work it deserves, and runs the steps in order with limits on time and cost.',
    why: 'One large prompt is hard to debug. Separate steps can be traced, tested and replaced one at a time.',
    tradeOff: 'More moving parts and a little more latency than a single call.',
    confirm: '[Confirm: framework or custom, and model routing]',
  },
  {
    id: 'key',
    name: 'Keyword search',
    cardLabel: 'Keyword search',
    x: 464,
    y: 104,
    w: 184,
    does: 'Finds exact language: section numbers, party names, citations, terms of art.',
    why: 'In law, near enough is often a different provision. Exact matching protects against that.',
    tradeOff: 'Misses authorities that make the same point in other words.',
    confirm: '[Confirm: search engine and analyser]',
  },
  {
    id: 'sem',
    name: 'Semantic search',
    cardLabel: 'Semantic search',
    x: 464,
    y: 248,
    w: 184,
    does: 'Finds passages close in meaning, even when they share no words with the question.',
    why: 'Facts and principles are phrased differently across courts and decades.',
    tradeOff: 'Can return something plausible but legally off-point, which is why it never works alone here.',
    confirm: '[Confirm: vector store and index type]',
  },
  {
    id: 'rank',
    name: 'Reranking',
    cardLabel: 'Reranking',
    x: 696,
    y: 176,
    w: 184,
    does: 'Reads the question against each shortlisted passage and reorders them.',
    why: 'Retrieval is tuned to miss nothing. Reranking is tuned to put the right thing first.',
    tradeOff: 'Slower per passage, so it only sees a short list.',
    confirm: '[Confirm: reranking model and list size]',
  },
  {
    id: 'llm',
    name: 'Language model',
    cardLabel: 'Language model',
    x: 928,
    y: 176,
    w: 184,
    does: 'Writes the synthesis from the passages it is given, in the structure a legal reader expects.',
    why: 'Models are strong at organising evidence and unreliable as a source of it. The design uses them only for the first.',
    tradeOff:
      'Dependence on model providers, managed by keeping prompts and evaluation independent of any one of them.',
    confirm: '[Confirm: models in use]',
  },
  {
    id: 'cite',
    name: 'Citation grounding',
    cardLabel: 'Citation grounding',
    x: 1160,
    y: 176,
    w: 184,
    does: 'Ties the statements in an answer to retrieved passages and shows the judgment alongside.',
    why: 'An advocate signs what goes to court. If a claim can’t be checked in a click, it can’t be used.',
    tradeOff: 'Some answers get shorter, and some questions get “not found”.',
    confirm: '[Confirm: verification method and fallback]',
  },
  {
    id: 'ing',
    name: 'Ingestion',
    cardLabel: 'Ingestion',
    x: 0,
    y: 428,
    w: 184,
    does: 'Brings in judgments and circulars from courts, tribunals and regulators, then cleans and structures them.',
    why: 'Court documents vary in layout and quality. Everything downstream inherits whatever goes wrong here.',
    tradeOff: 'Unseen work that has to be done first and maintained forever.',
    confirm: '[Confirm: sources, schedule and parsing approach]',
  },
  {
    id: 'emb',
    name: 'Embeddings',
    cardLabel: 'Embeddings',
    x: 232,
    y: 428,
    w: 184,
    does: 'Turns each passage into a vector that captures what it is about.',
    why: 'It is what lets a plain-language question reach a judgment written in formal prose.',
    tradeOff:
      'Changing the model means re-embedding the whole corpus, so it is a decision to version carefully.',
    confirm: '[Confirm: embedding model and dimensions]',
  },
  {
    id: 'idx',
    name: 'Index',
    cardLabel: 'Index',
    x: 464,
    y: 428,
    w: 184,
    does: 'Holds text, vectors and metadata such as court, bench and date.',
    why: 'Keeping them together means both kinds of search filter the same way and agree on what exists.',
    tradeOff: 'Text and vectors have different storage needs, so sizing takes more care.',
    confirm: '[Confirm: storage design]',
  },
  {
    id: 'inf',
    name: 'Infrastructure',
    cardLabel: 'Infrastructure for all of the above',
    x: 696,
    y: 428,
    w: 648,
    does: 'Runs ingestion, interactive queries and model calls as separate workloads, with tracing across all three.',
    why: 'Bulk ingestion should never slow down a lawyer waiting for an answer.',
    tradeOff: 'More to operate than a single service, justified once the workloads start competing.',
    confirm: '[Confirm: cloud, queues, caching, observability]',
  },
];
export const segments: Segment[] = [
  {
    id: 1,
    from: [184, 212],
    to: [231, 212],
    head: true,
    label: 'Workspace to LLM orchestration',
  },
  {
    id: 2,
    from: [416, 212],
    to: [447, 212],
    head: true,
    label: 'LLM orchestration to hybrid retrieval',
  },
  {
    id: 3,
    from: [664, 212],
    to: [695, 212],
    head: true,
    label: 'Hybrid retrieval to Reranking',
  },
  {
    id: 4,
    from: [880, 212],
    to: [927, 212],
    head: true,
    label: 'Reranking to Language model',
  },
  {
    id: 5,
    from: [1112, 212],
    to: [1159, 212],
    head: true,
    label: 'Language model to Citation grounding',
  },
  {
    id: 6,
    from: [1252, 176],
    to: [1252, 20],
    head: false,
    label: '',
  },
  {
    id: 7,
    from: [1252, 20],
    to: [92, 20],
    head: false,
    label: '',
  },
  {
    id: 8,
    from: [92, 20],
    to: [92, 175],
    head: true,
    label: 'Citation grounding back to Workspace, with sources',
  },
  {
    id: 9,
    from: [184, 464],
    to: [231, 464],
    head: true,
    label: 'Ingestion to Embeddings',
  },
  {
    id: 10,
    from: [416, 464],
    to: [463, 464],
    head: true,
    label: 'Embeddings to Index',
  },
  {
    id: 11,
    from: [556, 428],
    to: [556, 349],
    head: true,
    label: 'Index up to hybrid retrieval',
  },
];
/** Segments that pulse when a node becomes active. */
export const pulses: Partial<Record<NodeId, number[]>> = {
  orch: [1],
  key: [2, 11],
  sem: [2, 11],
  rank: [3],
  llm: [4],
  cite: [5],
  ask: [6, 7, 8],
  emb: [9],
  idx: [10],
};
/** "Follow a question": 1500ms per step. The first step does not pulse. */
export const questionPath: NodeId[][] = [
  ['ask'],
  ['orch'],
  ['key', 'sem'],
  ['rank'],
  ['llm'],
  ['cite'],
  ['ask'],
];
export const questionStepMs = 1500;
export const defaultNode: NodeId = 'cite';
