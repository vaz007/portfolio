/** Drafts listed on the notes page, verbatim from the prototype. None is written yet. */
export const drafts = [
  {
    title: 'Running AI in production',
    summary: 'What changes once a model has real users: tracing, evaluation, fallbacks and cost.',
  },
  {
    title: 'Retrieval architecture for language that has to be exact',
    summary: 'Combining keyword and semantic search when a near match can be the wrong law.',
  },
  {
    title: 'Distributed systems, after the diagram',
    summary: 'Queues, caches and events, and the failure modes the boxes and arrows leave out.',
  },
  {
    title: 'Leading engineers while still writing code',
    summary: 'Where hands-on work helps a team, and where it gets in the way.',
  },
  {
    title: 'Lessons from building startups',
    summary: 'Choosing what not to build, and other decisions that don’t show up in a commit log.',
  },
];

export const draftNote = 'Draft [working title, target date]';
export const topics = ['Everything', 'AI and retrieval', 'Distributed systems', 'Leadership and startups'];

export const fusionSample = `def fuse(rankings, k=60):
    scores = {}
    for ranking in rankings:
        for rank, doc in enumerate(ranking, start=1):
            scores[doc] = scores.get(doc, 0) + 1 / (k + rank)
    return sorted(scores, key=scores.get, reverse=True)`;
