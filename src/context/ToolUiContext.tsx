import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { RECENT_TOOLS_KEY } from '../lib/constants';

export type SectionFilter = { query: string; category: string };

const DEFAULT_FILTER: SectionFilter = { query: '', category: 'all' };
const MAX_RECENT = 3;

type ToolUiContextValue = {
  isOpen: (toolId: string) => boolean;
  toggleTool: (toolId: string) => void;
  /** Expand a card, clear that section's search/filter, and remember it as recent. */
  revealTool: (toolId: string, tab: string) => void;
  filterFor: (tab: string) => SectionFilter;
  setQuery: (tab: string, query: string) => void;
  setCategory: (tab: string, category: string) => void;
  clearFilter: (tab: string) => void;
  /** Most recently opened tool ids, newest first (max 3). */
  recent: string[];
};

const ToolUiContext = createContext<ToolUiContextValue | null>(null);

function loadRecent(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_TOOLS_KEY);
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data)
      ? data.filter((x): x is string => typeof x === 'string').slice(0, MAX_RECENT)
      : [];
  } catch {
    return [];
  }
}

export function pushRecent(prev: string[], id: string): string[] {
  return [id, ...prev.filter((x) => x !== id)].slice(0, MAX_RECENT);
}

export function ToolUiProvider({ children }: { children: ReactNode }) {
  // Cards always start collapsed; open state is intentionally not persisted.
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set());
  const [filters, setFilters] = useState<Record<string, SectionFilter>>({});
  const [recent, setRecent] = useState<string[]>(loadRecent);

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_TOOLS_KEY, JSON.stringify(recent));
    } catch {
      /* ignore */
    }
  }, [recent]);

  const isOpen = useCallback((id: string) => openIds.has(id), [openIds]);

  const toggleTool = useCallback(
    (id: string) => {
      const opening = !openIds.has(id);
      setOpenIds((prev) => {
        const next = new Set(prev);
        if (opening) next.add(id);
        else next.delete(id);
        return next;
      });
      if (opening) setRecent((r) => pushRecent(r, id));
    },
    [openIds],
  );

  const clearFilter = useCallback((tab: string) => {
    setFilters((f) => ({ ...f, [tab]: DEFAULT_FILTER }));
  }, []);

  const revealTool = useCallback(
    (id: string, tab: string) => {
      setOpenIds((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
      setRecent((r) => pushRecent(r, id));
      clearFilter(tab);
    },
    [clearFilter],
  );

  const filterFor = useCallback(
    (tab: string) => filters[tab] ?? DEFAULT_FILTER,
    [filters],
  );

  const setQuery = useCallback((tab: string, query: string) => {
    setFilters((f) => ({ ...f, [tab]: { ...(f[tab] ?? DEFAULT_FILTER), query } }));
  }, []);

  const setCategory = useCallback((tab: string, category: string) => {
    setFilters((f) => ({ ...f, [tab]: { ...(f[tab] ?? DEFAULT_FILTER), category } }));
  }, []);

  const value = useMemo(
    () => ({
      isOpen,
      toggleTool,
      revealTool,
      filterFor,
      setQuery,
      setCategory,
      clearFilter,
      recent,
    }),
    [isOpen, toggleTool, revealTool, filterFor, setQuery, setCategory, clearFilter, recent],
  );

  return <ToolUiContext.Provider value={value}>{children}</ToolUiContext.Provider>;
}

export function useToolUi() {
  const ctx = useContext(ToolUiContext);
  if (!ctx) throw new Error('useToolUi must be used within ToolUiProvider');
  return ctx;
}
