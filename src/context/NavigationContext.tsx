import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { APP_STATE_KEY, isCalcTabId, isTabId, type TabId } from '../lib/constants';
import type { BulletinSectionId } from '../features/bulletins/types';
import { useToolUi } from './ToolUiContext';

type NavigationContextValue = {
  tab: TabId;
  menuOpen: boolean;
  settingsOpen: boolean;
  bulletinId: BulletinSectionId | null;
  bulletinReturnTab: TabId | null;
  navigate: (tab: TabId) => void;
  openBulletin: (id: BulletinSectionId, returnTab?: TabId) => void;
  closeBulletin: (fallback?: TabId) => void;
  openMenu: () => void;
  closeMenu: () => void;
  openSettings: () => void;
  closeSettings: () => void;
  openFavoriteTool: (toolId: string, tab: string) => void;
};

const NavigationContext = createContext<NavigationContextValue | null>(null);

function loadInitialTab(): TabId {
  try {
    const raw = localStorage.getItem(APP_STATE_KEY);
    if (!raw) return 'dashboard';
    const data = JSON.parse(raw);
    if (data?.tab && typeof data.tab === 'string' && isTabId(data.tab)) return data.tab;
  } catch {
    /* ignore */
  }
  return 'dashboard';
}

function applySectionVisibility(tab: TabId) {
  document.querySelectorAll('.section').forEach((s) => s.classList.remove('active'));
  const el = document.getElementById(`s-${tab}`);
  if (el) el.classList.add('active');
  window.scrollTo(0, 0);
}

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [tab, setTab] = useState<TabId>(() => loadInitialTab());
  const [menuOpen, setMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [bulletinId, setBulletinId] = useState<BulletinSectionId | null>(null);
  const [bulletinReturnTab, setBulletinReturnTab] = useState<TabId | null>(null);
  const { revealTool } = useToolUi();

  const persistTab = (next: TabId) => {
    try {
      const raw = localStorage.getItem(APP_STATE_KEY);
      const data = raw ? JSON.parse(raw) : {};
      data.tab = next;
      localStorage.setItem(APP_STATE_KEY, JSON.stringify(data));
    } catch {
      /* ignore */
    }
  };

  const navigate = useCallback((next: TabId) => {
    setTab(next);
    setMenuOpen(false);
    setBulletinId(null);
    setBulletinReturnTab(null);
    applySectionVisibility(next);
    persistTab(next);
  }, []);

  const openBulletin = useCallback((id: BulletinSectionId, returnTab?: TabId) => {
    setBulletinId(id);
    setBulletinReturnTab(returnTab ?? null);
    setTab('bulletins');
    setMenuOpen(false);
    applySectionVisibility('bulletins');
    persistTab('bulletins');
  }, []);

  const closeBulletin = useCallback(
    (fallback: TabId = 'bulletins') => {
      if (fallback !== 'bulletins' && isTabId(fallback)) {
        setBulletinId(null);
        setBulletinReturnTab(null);
        setTab(fallback);
        applySectionVisibility(fallback);
        persistTab(fallback);
        return;
      }
      setBulletinId(null);
      setBulletinReturnTab(null);
      setTab('bulletins');
      applySectionVisibility('bulletins');
      persistTab('bulletins');
    },
    [],
  );

  // Re-apply visibility after calculator host mounts
  useEffect(() => {
    applySectionVisibility(tab);
  }, [tab]);

  const openMenu = useCallback(() => {
    setSettingsOpen(false);
    setMenuOpen(true);
  }, []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const openSettings = useCallback(() => {
    setMenuOpen(false);
    setSettingsOpen(true);
  }, []);
  const closeSettings = useCallback(() => setSettingsOpen(false), []);

  const openFavoriteTool = useCallback(
    (toolId: string, toolTab: string) => {
      navigate(isCalcTabId(toolTab) || isTabId(toolTab) ? (toolTab as TabId) : 'dashboard');
      revealTool(toolId, toolTab);
      requestAnimationFrame(() => {
        setTimeout(() => {
          const safe =
            typeof CSS !== 'undefined' && CSS.escape
              ? CSS.escape(toolId)
              : toolId.replace(/"/g, '\\"');
          const el = document.querySelector(
            `.card[data-tool-id="${safe}"], .card-sm[data-tool-id="${safe}"]`,
          ) as HTMLElement | null;
          if (!el) return;
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          el.classList.add('tool-highlight');
          setTimeout(() => el.classList.remove('tool-highlight'), 1600);
        }, 80);
      });
    },
    [navigate, revealTool],
  );

  const value = useMemo(
    () => ({
      tab,
      menuOpen,
      settingsOpen,
      bulletinId,
      bulletinReturnTab,
      navigate,
      openBulletin,
      closeBulletin,
      openMenu,
      closeMenu,
      openSettings,
      closeSettings,
      openFavoriteTool,
    }),
    [
      tab,
      menuOpen,
      settingsOpen,
      bulletinId,
      bulletinReturnTab,
      navigate,
      openBulletin,
      closeBulletin,
      openMenu,
      closeMenu,
      openSettings,
      closeSettings,
      openFavoriteTool,
    ],
  );

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const ctx = useContext(NavigationContext);
  if (!ctx) throw new Error('useNavigation must be used within NavigationProvider');
  return ctx;
}
