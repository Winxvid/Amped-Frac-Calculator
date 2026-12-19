import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { useFavorites } from '../../context/FavoritesContext';
import { useNavigation } from '../../context/NavigationContext';
import { useTheme } from '../../context/ThemeContext';
import { useToolUi } from '../../context/ToolUiContext';
import type { ExampleControl } from '../../hooks/useExample';
import { matchesFilter, type ToolMeta } from '../../features/shared/toolMeta';
import { HeartIcon } from '../ui/HeartIcon';
import { SmokyText } from '../ui/SmokyText';
import { collectCalculatorCardText, writeClipboardText } from '../../lib/copyCard';

type ToolCardProps = {
  tool: ToolMeta;
  children: ReactNode;
  badge?: ReactNode;
  formula?: string;
  className?: string;
  /** Adds a subtle "Load example" button and a Sample-data badge. */
  example?: ExampleControl;
};

/**
 * Collapsible calculator card. Collapsed (default): title, one-line subtitle
 * and the favorite heart. Tap the header to expand. Hidden when it does not
 * match the section's search / category filter; favorites and the most
 * recently used tools float to the top via flex `order`.
 */
export function ToolCard({
  tool,
  children,
  badge,
  formula,
  className = '',
  example,
}: ToolCardProps) {
  const { id: toolId, tab, title, subtitle } = tool;
  const { isFavorite, toggleFavorite, favorites } = useFavorites();
  const { tab: activeTab } = useNavigation();
  const { theme, resolvedMode } = useTheme();
  const { isOpen, toggleTool, filterFor, recent } = useToolUi();
  const bodyId = useId();

  const fav = isFavorite(toolId);
  const open = isOpen(toolId);
  const sectionActive = activeTab === tab;
  const filter = filterFor(tab);
  const visible =
    (!tool.ampedOnly || theme.profileId === 'amped') &&
    matchesFilter(tool, filter.query, filter.category);

  const cardRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [copied, setCopied] = useState(false);
  const copiedTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copiedTimer.current != null) window.clearTimeout(copiedTimer.current);
    };
  }, []);

  const copyCard = async () => {
    const el = cardRef.current;
    if (!el) return;
    const ok = await writeClipboardText(collectCalculatorCardText(el));
    if (!ok) return;
    setCopied(true);
    if (copiedTimer.current != null) window.clearTimeout(copiedTimer.current);
    copiedTimer.current = window.setTimeout(() => setCopied(false), 1600);
  };

  // Only run smoke when card is on-screen (keeps 90+ cards performant)
  useEffect(() => {
    if (!sectionActive || !visible) {
      setInView(false);
      return;
    }
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setInView(true);
      },
      { root: null, rootMargin: '40px 0px', threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [sectionActive, visible, title]);

  if (!visible) return null;

  const favIdx = favorites.findIndex((f) => f.id === toolId);
  const recentIdx = recent.indexOf(toolId);
  const order = fav ? -2000 + favIdx : recentIdx >= 0 ? -1000 + recentIdx : 0;

  const smokeKey = inView
    ? `${sectionActive}-${tab}-${title}-${theme.profileId}-${theme.green}-${resolvedMode}`
    : 'idle';

  const onHeaderKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleTool(toolId);
    }
  };

  return (
    <div
      ref={cardRef}
      className={`card tool-card mb-4${open ? ' is-open' : ''} ${className}`.trim()}
      style={{ order }}
      data-tool-id={toolId}
      data-tool-label={title}
      data-tool-tab={tab}
    >
      <div
        className="tool-card-head"
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={() => toggleTool(toolId)}
        onKeyDown={onHeaderKey}
      >
        <span className="tool-chevron" aria-hidden="true">
          ›
        </span>
        <div className="tool-head-text">
          {inView && sectionActive ? (
            <SmokyText
              text={title}
              color="var(--title-color)"
              className="tool-title-text tool-title lbl smoky-tool-title"
              intensity={8}
              duration={1.25}
              delay={0.04}
              animationMode="inPlace"
              motionScale={0.14}
              replayKey={smokeKey}
              as="span"
              style={{
                margin: 0,
                fontFamily: "'Space Grotesk', 'Inter', system-ui, sans-serif",
                fontWeight: 900,
                fontSize: 14,
                letterSpacing: '0.4px',
                lineHeight: 1.3,
                textTransform: 'none',
                flex: '1 1 auto',
                minWidth: 0,
              }}
            />
          ) : (
            <span className="tool-title-text tool-title lbl" style={{ margin: 0 }}>
              {title}
            </span>
          )}
          <div className="tool-subtitle">{subtitle}</div>
        </div>
        <div
          className="tool-title-actions"
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
        >
          {example?.active ? <span className="sample-badge">Sample</span> : null}
          {badge}
          <HeartIcon
            size={22}
            filled={fav}
            title={fav ? 'Remove from favorites' : 'Add to favorites'}
            onClick={() => toggleFavorite(toolId, title, tab)}
            className={`fav-heart${fav ? ' is-fav' : ''}`}
          />
        </div>
      </div>
      {open ? (
        <div className="tool-card-body" id={bodyId}>
          {formula ? <div className="tool-formula">{formula}</div> : null}
          <div className="example-row">
            {example?.active ? (
              <span className="sample-note">
                Sample data — results below are not live job values
              </span>
            ) : null}
            {example ? (
              <button
                type="button"
                className="example-btn"
                onClick={example.active ? example.clear : example.load}
              >
                {example.active ? 'Clear example' : 'Load example'}
              </button>
            ) : null}
            <button
              type="button"
              className="copy-card-btn"
              onClick={() => {
                void copyCard();
              }}
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          {children}
        </div>
      ) : null}
    </div>
  );
}
