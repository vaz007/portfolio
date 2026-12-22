export type TextPart = { text: string; missing: boolean };

/** Splits copy into real text and [bracketed] parts that still have to be supplied. */
export function splitPlaceholders(text: string): TextPart[] {
  return text
    .split(/(\[[^\]]*\])/)
    .filter(Boolean)
    .map((part) => ({ text: part, missing: part.startsWith('[') && part.endsWith(']') }));
}
