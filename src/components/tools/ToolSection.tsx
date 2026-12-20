import type { ReactNode } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { useTheme } from '../../context/ThemeContext';
import { useToolUi } from '../../context/ToolUiContext';
import { SectionHeader } from '../ui/SectionHeader';
import { toolsForTab } from '../../features/toolCatalog';
import {
  matchesFilter,
  type ToolCategory,
  type ToolSearchFields,
} from '../../features/shared/toolMeta';
import { ToolToolbar } from './ToolToolbar';
import { BulletinBanner } from '../../features/bulletins/BulletinBanner';

type ToolSectionProps = {
  tab: string;
  title: string;
  subtitle?: string;
  categories: ToolCategory[];
  children: ReactNode;
};

/**
 * Page shell for a calculator section: header, sticky search + category pills,
 * and a flex column so favorite / recent cards can float to the top.
 */
export function ToolSection({
  tab,
  title,
  subtitle,
  categories,
  children,
}: ToolSectionProps) {
  const { tab: activeTab } = useNavigation();
  const { theme } = useTheme();
  const { filterFor, clearFilter } = useToolUi();
  const active = activeTab === tab;
  const filter = filterFor(tab);
  const isAmped = theme.profileId === 'amped';

  const tools = toolsForTab(tab).filter((t) => !t.ampedOnly || isAmped);
  const matchCount = tools.filter((t) =>
    matchesFilter(t, filter.query, filter.category),
  ).length;
  const filtering = filter.query.trim() !== '' || filter.category !== 'all';

  return (
    <div className={`section${active ? ' active' : ''}`} id={`s-${tab}`}>
      <SectionHeader tab={tab} title={title} subtitle={subtitle} />
      <ToolToolbar
        tab={tab}
        categories={categories}
        total={tools.length}
        matches={matchCount}
      />
      <BulletinBanner tab={tab} />
      <div className="tool-list">
        {children}
        {filtering && matchCount === 0 ? (
          <div className="tool-empty">
            No tools match your search.
            <button type="button" className="example-btn" onClick={() => clearFilter(tab)}>
              Clear filters
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

type ToolBlockProps = {
  tab: string;
  category: string;
  /** Words used to match search, e.g. the tool's title + field names. */
  search: string;
  /** Keep the block at the very top of the list (summary banners). */
  pin?: boolean;
  children: ReactNode;
};

/**
 * Non-card content that belongs to a tool group (summary banners, channel
 * grids...). Follows the same search / category filter as ToolCard.
 */
export function ToolBlock({ tab, category, search, pin, children }: ToolBlockProps) {
  const { filterFor } = useToolUi();
  const f = filterFor(tab);
  const fields: ToolSearchFields & { category: string } = {
    title: search,
    subtitle: '',
    keywords: '',
    category,
  };
  if (!matchesFilter(fields, f.query, f.category)) return null;
  return <div className={pin ? 'tool-pin-top' : undefined}>{children}</div>;
}
