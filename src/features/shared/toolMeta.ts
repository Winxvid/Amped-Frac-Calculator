/**
 * Tool metadata shared by calculator pages, section search/filter and the
 * Home global search. Pure data + helpers (no React) so it is easy to test.
 */

export type ToolCategory = { id: string; label: string };

export type ToolMeta = {
  /** Stable id: `${tab}__${slug(title)}` — also the favorites key. Do not change for existing tools. */
  id: string;
  tab: string;
  title: string;
  /** Short one-line description shown under the title when collapsed. */
  subtitle: string;
  /** Category pill id (see the section's categories). */
  category: string;
  /** Extra search words: field names, acronyms, units (e.g. "strap tote HCl GPT"). */
  keywords: string;
  /** Only offered to the Amped Energy Solutions profile. */
  ampedOnly?: boolean;
};

export type ToolDef = Omit<ToolMeta, 'id' | 'tab'>;

export function slugToolId(tab: string, label: string) {
  const s = String(label || '')
    .toLowerCase()
    .replace(/&amp;/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `${tab}__${s || 'tool'}`;
}

/** Build a typed lookup of tool metadata for one section. */
export function defineTools<K extends string>(
  tab: string,
  defs: Record<K, ToolDef>,
): Record<K, ToolMeta> {
  const out = {} as Record<K, ToolMeta>;
  (Object.keys(defs) as K[]).forEach((key) => {
    const d = defs[key];
    out[key] = { ...d, tab, id: slugToolId(tab, d.title) };
  });
  return out;
}

export type ToolSearchFields = Pick<ToolMeta, 'title' | 'subtitle' | 'keywords'>;

function haystack(t: ToolSearchFields) {
  return `${t.title} ${t.subtitle} ${t.keywords}`.toLowerCase();
}

/** Every whitespace-separated token must appear in title/subtitle/keywords. */
export function matchesQuery(t: ToolSearchFields, query: string): boolean {
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return true;
  const h = haystack(t);
  return tokens.every((tok) => h.includes(tok));
}

export function matchesFilter(
  t: ToolSearchFields & { category: string },
  query: string,
  category: string,
): boolean {
  if (category && category !== 'all' && t.category !== category) return false;
  return matchesQuery(t, query);
}

/** Lower is better: title prefix < title contains < subtitle/keywords. */
export function searchScore(t: ToolSearchFields, query: string): number {
  const q = query.trim().toLowerCase();
  if (!q) return 0;
  const title = t.title.toLowerCase();
  if (title.startsWith(q)) return 0;
  if (title.includes(q)) return 1;
  return 2;
}
