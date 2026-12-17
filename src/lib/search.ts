import type { Link } from "@/data/graph";

export const neighbours = (id: string, links: Link[]): string[] =>
  links.flatMap(([a, b]) => (a === id ? [b] : b === id ? [a] : []));

/** Breadth-first search: the route with the fewest steps, or [] if there is none. */
export function shortestPath(from: string, to: string, links: Link[]): string[] {
  const parent = new Map<string, string | null>([[from, null]]);
  const queue = [from];
  for (let i = 0; i < queue.length; i++) {
    const current = queue[i];
    if (current === to) {
      const path: string[] = [];
      for (let n: string | null = to; n !== null; n = parent.get(n) ?? null) path.unshift(n);
      return path;
    }
    for (const next of neighbours(current, links)) {
      if (!parent.has(next)) {
        parent.set(next, current);
        queue.push(next);
      }
    }
  }
  return [];
}
