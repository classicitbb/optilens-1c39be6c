import { fuzzyFieldsMatch } from "./fuzzyMatch";

/**
 * Wildcard-aware string matching for search fields.
 * Supports `%` as a wildcard that matches any sequence of characters.
 * If no `%` is present, falls back to standard substring matching (includes).
 *
 * Examples:
 *   wildcardMatch("hello world", "hel%rld")  → true
 *   wildcardMatch("hello world", "%world")   → true
 *   wildcardMatch("hello world", "hello")    → true  (no wildcard = includes)
 */
export function wildcardMatch(text: string, pattern: string): boolean {
  if (!pattern.includes("%")) {
    return text.includes(pattern);
  }
  // Match segments in order with a greedy left-to-right scan. No regex, so a
  // query full of `%` can never trigger catastrophic backtracking.
  const haystack = text.toLowerCase();
  const segments = pattern.toLowerCase().split("%");
  // Unanchored, like the regex it replaces.
  let pos = 0;
  for (const segment of segments) {
    if (!segment) continue;
    const found = haystack.indexOf(segment, pos);
    if (found === -1) return false;
    pos = found + segment.length;
  }
  return true;
}

/**
 * Helper: test if ANY of the given fields match the query.
 * If the query contains `%`, uses wildcard matching.
 * Otherwise uses fuzzy matching (Fuse.js) with substring fallback.
 * All comparisons are case-insensitive.
 */
export function fieldsMatch(query: string, ...fields: (string | undefined | null)[]): boolean {
  const q = query.toLowerCase();
  // Explicit wildcard → use wildcard matcher
  if (q.includes("%")) {
    return fields.some((f) => f != null && wildcardMatch(f.toLowerCase(), q));
  }
  // Substring match first (fast path)
  if (fields.some((f) => f != null && f.toLowerCase().includes(q))) {
    return true;
  }
  // Fuzzy fallback
  return fuzzyFieldsMatch(q, ...fields);
}
