import { BLENDER_TOOLS } from './blender/tools';
import { CHEM_TOOLS } from './chem/tools';
import { HP_TOOLS } from './hp/tools';
import { HYDRATION_TOOLS } from './hydration/tools';
import { LIME_TOOLS } from './lime/tools';
import { MATH_TOOLS } from './math/tools';
import { SAND_TOOLS } from './sand/tools';
import { WELLBORE_TOOLS } from './wellbore/tools';
import { matchesQuery, searchScore, type ToolMeta } from './shared/toolMeta';

/** Every calculator, in section order. Drives Home search and section empty states. */
export const ALL_TOOLS: ToolMeta[] = [
  ...Object.values<ToolMeta>(MATH_TOOLS),
  ...Object.values<ToolMeta>(SAND_TOOLS),
  ...Object.values<ToolMeta>(CHEM_TOOLS),
  ...Object.values<ToolMeta>(HYDRATION_TOOLS),
  ...Object.values<ToolMeta>(BLENDER_TOOLS),
  ...Object.values<ToolMeta>(LIME_TOOLS),
  ...Object.values<ToolMeta>(WELLBORE_TOOLS),
  ...Object.values<ToolMeta>(HP_TOOLS),
];

export function toolsForTab(tab: string): ToolMeta[] {
  return ALL_TOOLS.filter((t) => t.tab === tab);
}

export function findTool(id: string): ToolMeta | undefined {
  return ALL_TOOLS.find((t) => t.id === id);
}

/** Global search across all sections. Amped-only tools are hidden for other profiles. */
export function searchTools(
  query: string,
  opts: { isAmped: boolean; limit?: number } = { isAmped: false },
): ToolMeta[] {
  if (!query.trim()) return [];
  return ALL_TOOLS.filter(
    (t) => (!t.ampedOnly || opts.isAmped) && matchesQuery(t, query),
  )
    .map((t, i) => ({ t, i, s: searchScore(t, query) }))
    .sort((a, b) => a.s - b.s || a.i - b.i)
    .slice(0, opts.limit ?? 20)
    .map((x) => x.t);
}
