/**
 * Simple fuzzy match scorer — returns 0 if no match, higher = better.
 * Matches characters in order across the label (subsequence match).
 */
export function fuzzyScore(query: string, target: string): number {
  const q = query.toLowerCase().trim();
  const t = target.toLowerCase();

  if (!q) return 1;
  if (t.includes(q)) return 100 + (100 - t.indexOf(q));

  let score = 0;
  let queryIndex = 0;
  let consecutive = 0;

  for (let i = 0; i < t.length && queryIndex < q.length; i++) {
    if (t[i] === q[queryIndex]) {
      score += 1 + consecutive;
      consecutive += 1;
      queryIndex += 1;
    } else {
      consecutive = 0;
    }
  }

  return queryIndex === q.length ? score : 0;
}

/** Filter and sort items by fuzzy relevance */
export function filterCommandItems<T extends { label: string; keywords?: string[] }>(
  items: T[],
  query: string,
): T[] {
  const q = query.trim();
  if (!q) return items;

  return items
    .map((item) => {
      const labelScore = fuzzyScore(q, item.label);
      const keywordScore = Math.max(0, ...(item.keywords ?? []).map((kw) => fuzzyScore(q, kw)));
      return { item, score: Math.max(labelScore, keywordScore) };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ item }) => item);
}
