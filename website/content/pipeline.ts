/** Retrieval walkthrough stages, in order. */
export const stages: { name: string; text: string }[] = [
  {
    name: 'Embeddings',
    text: 'The question and every passage become points. Distance stands for difference in meaning.',
  },
  {
    name: 'Hybrid retrieval',
    text: 'Take the nearest points in copper, then add the exact keyword matches, ringed, that meaning alone would miss.',
  },
  {
    name: 'Reranking',
    text: 'Read every candidate against the question and put the most useful first. Only a few go forward.',
  },
  {
    name: 'LLM orchestration',
    text: 'Plan the answer, hand the model its evidence, and keep limits on time and cost.',
  },
  {
    name: 'Citation grounding',
    text: 'Tie each statement back to the passage that supports it. One with nothing behind it should not survive.',
  },
];
export const stageStepMs = 1900;

/** The nine steps of a question, each shown by one of the five arrangements in `stages`. */
export const walkthrough: { name: string; text: string; stage: number }[] = [
  { name: 'Question', text: 'A lawyer asks a legal research question.', stage: 0 },
  { name: 'Interpretation', text: 'The question is interpreted and the relevant context selected.', stage: 0 },
  { name: 'Dense retrieval', text: 'Embeddings find passages close in meaning, shown in copper.', stage: 1 },
  { name: 'Lexical retrieval', text: 'PostgreSQL full-text search adds exact matches, shown ringed.', stage: 1 },
  { name: 'Metadata filtering', text: 'Source metadata narrows what is allowed to count.', stage: 1 },
  { name: 'Rank fusion', text: 'Reciprocal rank fusion merges the two orderings.', stage: 2 },
  { name: 'Reranking', text: 'A reranker reads each candidate against the question. Only a few go forward.', stage: 2 },
  { name: 'Grounded synthesis', text: 'A language model writes from the selected passages.', stage: 3 },
  { name: 'Citations', text: 'Paragraph-level citations point back to each source, to be checked by the reader.', stage: 4 },
];
