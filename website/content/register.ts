import type { ContentItem, ContentStatus } from '../lib/content/status';

/**
 * Everything Ankur has to supply, approve or remove before release.
 * Source: handoff docs/09-missing-content.md and docs/content-record.md. Change a status to `ready` only when he has confirmed it.
 */
const items = (status: ContentStatus, entries: [id: string, label: string][], required = true): ContentItem[] =>
  entries.map(([id, label]) => ({ id, label, status, required }));

export const register: readonly ContentItem[] = [
  ...items('pending', [
    ['asset.portrait', 'Portrait, 4:5, at least 1400x1750'],
    ['asset.travel', 'Travel photograph, 6:5, at least 1600 wide'],
    ['asset.social-image', 'Open Graph image, 1200x630'],
    ['asset.favicon', 'Favicon'],
    ['site.domain', 'Production domain, set as NEXT_PUBLIC_SITE_URL'],
  ]),
  ...items('unverified', [['verify.indylaw-figures', 'IndyLaw historical scale figures: check before release']]),
  // These are left off the page until supplied, so they do not block a release.
  ...items(
    'pending',
    [
      ['asset.resume', 'Public-safe résumé PDF'],
      ['asset.screens', 'IndyLaw screens at double density'],
      ['contact.github', 'GitHub URL'],
      ['work.independent', 'Independent consulting: timeline, publishable details, what was delivered'],
      ['notes.articles', 'Review the article outlines and write them'],
    ],
    false,
  ),
];
