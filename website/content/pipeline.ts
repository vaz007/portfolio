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
