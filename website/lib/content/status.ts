/** `unverified` is wording on the page that reads as fact but has not been confirmed. */
export type ContentStatus = 'ready' | 'pending' | 'unverified';

export type ContentItem = {
  id: string;
  label: string;
  status: ContentStatus;
  /** Optional items can be left out of the release. */
  required: boolean;
};

export function blocking(items: readonly ContentItem[]): ContentItem[] {
  return items.filter((item) => item.required && item.status !== 'ready');
}

export function assertReleasable(items: readonly ContentItem[]): void {
  const open = blocking(items);
  if (open.length === 0) return;
  const list = open.map((item) => `  ${item.id} (${item.status}): ${item.label}`).join('\n');
  throw new Error(`Release blocked: ${open.length} content items are not ready.\n${list}`);
}
