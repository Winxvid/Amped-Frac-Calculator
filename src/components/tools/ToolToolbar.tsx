import { useToolUi } from '../../context/ToolUiContext';
import type { ToolCategory } from '../../features/shared/toolMeta';

type ToolToolbarProps = {
  tab: string;
  categories: ToolCategory[];
  total: number;
  matches: number;
};

/** Sticky search box + horizontally scrollable category pills for a section. */
export function ToolToolbar({ tab, categories, total, matches }: ToolToolbarProps) {
  const { filterFor, setQuery, setCategory } = useToolUi();
  const { query, category } = filterFor(tab);
  const pills: ToolCategory[] = [{ id: 'all', label: 'All' }, ...categories];
  const filtering = query.trim() !== '' || category !== 'all';

  return (
    <div className="tool-toolbar">
      <div className="tool-search">
        <input
          type="search"
          className="field tool-search-input"
          value={query}
          placeholder="Search tools — strap, HCl, GPT, PPA…"
          aria-label="Search tools in this section"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          onChange={(e) => setQuery(tab, e.target.value)}
        />
        {query ? (
          <button
            type="button"
            className="tool-search-clear"
            aria-label="Clear search"
            onClick={() => setQuery(tab, '')}
          >
            ✕
          </button>
        ) : null}
      </div>
      <div className="tool-pills" role="group" aria-label="Filter by category">
        {pills.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`tool-pill${category === p.id ? ' is-active' : ''}`}
            aria-pressed={category === p.id}
            onClick={() => setCategory(tab, p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>
      {filtering ? (
        <div className="tool-count">
          {matches} of {total} tools
        </div>
      ) : null}
    </div>
  );
}
