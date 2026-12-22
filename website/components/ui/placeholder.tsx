import { splitPlaceholders } from '@/lib/text/placeholders';

/** Missing content, shown as such. The release gate keeps it out of production. */
export function Placeholder({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={`ph ${className ?? ''}`}>{children}</span>;
}

export function WithPlaceholders({ text }: { text: string }) {
  return splitPlaceholders(text).map((part) =>
    part.missing ? <Placeholder key={part.text}>{part.text}</Placeholder> : part.text,
  );
}
