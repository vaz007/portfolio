/** Spread onto a link that leaves the site. Framed previews block other sites in the same window. */
export function external(href: string): { target?: '_blank'; rel?: 'noopener noreferrer' } {
  return href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}
