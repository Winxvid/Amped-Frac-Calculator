import { useEffect, useMemo, useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { BULLETIN_CATALOG, searchCatalog } from './catalog';
import {
  BULLETIN_LEVELS,
  LEVEL_LABELS,
  LEVEL_SHORT,
  LEVEL_STORAGE_KEY,
  isBulletinFilterLevel,
  type BulletinFilterLevel,
  type BulletinSectionId,
  type FieldBulletin,
} from './types';
import { BulletinArticle } from './BulletinArticle';
import './bulletins.css';

const SECTIONS: { id: BulletinSectionId | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'math', label: 'Math' },
  { id: 'sand', label: 'Sand' },
  { id: 'chem', label: 'Chem' },
  { id: 'hydration', label: 'Hydration' },
  { id: 'blender', label: 'Blender' },
  { id: 'lime', label: 'LIME' },
  { id: 'wellbore', label: 'Wellbore' },
  { id: 'hp', label: 'HP' },
  { id: 'hoses', label: 'Hoses' },
  { id: 'field-calc', label: 'Field Calc' },
  { id: 'aux-equip', label: 'Blender Aux' },
  { id: 'hp-pumps', label: 'HP Pumps' },
  { id: 'iron', label: 'Iron' },
  { id: 'frac-fluids', label: 'Frac Fluids' },
  { id: 'n2-foam', label: 'N2 / CO2' },
  { id: 'acid-stim', label: 'Acid' },
  { id: 'proppants', label: 'Proppants' },
  { id: 'running-job', label: 'Running Job' },
  { id: 'frac-diagnostics', label: 'Frac Diagnostics' },
  { id: 'completions', label: 'Completions' },
];

const LEVEL_FILTERS: { id: BulletinFilterLevel; label: string; hint?: string }[] = [
  { id: 'all', label: 'All levels' },
  ...BULLETIN_LEVELS.map((id) => ({ id, label: LEVEL_LABELS[id], hint: LEVEL_SHORT[id] })),
];

function readStoredLevel(): BulletinFilterLevel {
  try {
    const raw = localStorage.getItem(LEVEL_STORAGE_KEY);
    if (raw && isBulletinFilterLevel(raw)) return raw;
  } catch {
    /* ignore */
  }
  return 'all';
}

export function BulletinsPage() {
  const { tab, bulletinId, bulletinReturnTab, openBulletin, closeBulletin } = useNavigation();
  const active = tab === 'bulletins';
  const [query, setQuery] = useState('');
  const [section, setSection] = useState<BulletinSectionId | 'all'>('all');
  const [level, setLevel] = useState<BulletinFilterLevel>(() => readStoredLevel());
  const [articles, setArticles] = useState<FieldBulletin[] | null>(null);

  useEffect(() => {
    if (!active || articles) return;
    let cancelled = false;
    void import('./data').then((mod) => {
      if (!cancelled) setArticles(mod.FIELD_BULLETINS);
    });
    return () => {
      cancelled = true;
    };
  }, [active, articles]);

  const selected = bulletinId && articles ? articles.find((b) => b.id === bulletinId) : undefined;

  const setLevelAndStore = (next: BulletinFilterLevel) => {
    setLevel(next);
    try {
      localStorage.setItem(LEVEL_STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  };

  const hits = useMemo(() => {
    if (articles) {
      const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
      return articles.filter((b) => {
        if (section !== 'all' && b.section !== section) return false;
        if (level !== 'all' && b.level !== level) return false;
        if (tokens.length === 0) return true;
        const hay = [
          b.title,
          b.subtitle,
          b.keywords,
          b.tldr.join(' '),
          b.concepts.join(' '),
          b.examples.map((ex) => `${ex.title} ${ex.scenario} ${ex.answer}`).join(' '),
        ]
          .join(' ')
          .toLowerCase();
        return tokens.every((tok) => hay.includes(tok));
      });
    }
    return searchCatalog(query, section, level);
  }, [articles, query, section, level]);

  return (
    <div className={`section${active ? ' active' : ''}`} id="s-bulletins">
      {bulletinId && !selected ? (
        <div className="tool-empty">Loading bulletin…</div>
      ) : selected ? (
        <BulletinArticle
          bulletin={selected}
          siblings={
            articles
              ? (() => {
                  const sameTopic = articles.filter((b) => b.topic === selected.topic && b.id !== selected.id);
                  if (sameTopic.length > 0) return sameTopic;
                  return (selected.relatedBulletinIds ?? [])
                    .map((id) => articles.find((b) => b.id === id))
                    .filter((b): b is FieldBulletin => Boolean(b));
                })()
              : []
          }
          onBack={() => closeBulletin(bulletinReturnTab ?? 'bulletins')}
          onOpenSibling={(id) => openBulletin(id, bulletinReturnTab ?? undefined)}
        />
      ) : (
        <>
          <div className="mb-4">
            <div className="sec-title">Field Bulletins</div>
            <div className="sec-sub">
              Pocket handbooks for every calculator section, plus three-level training topics
            </div>
          </div>

          <div className="bulletin-page-toolbar">
            <div
              className="bulletin-level-row"
              role="tablist"
              aria-label="Filter bulletins by experience level"
            >
              {LEVEL_FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`bulletin-level-btn${level === item.id ? ' sel' : ''}`}
                  aria-pressed={level === item.id}
                  aria-label={item.hint ? `${item.label}, ${item.hint}` : item.label}
                  onClick={() => setLevelAndStore(item.id)}
                >
                  <span>{item.label}</span>
                  {item.hint ? <span className="bulletin-level-hint">{item.hint}</span> : null}
                </button>
              ))}
            </div>
            <div className="tool-search">
              <input
                type="search"
                className="field tool-search-input"
                value={query}
                placeholder="Search bulletins — rod load, HCl, bucket test, flush…"
                aria-label="Search field bulletins"
                autoComplete="off"
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="bulletin-filter-row" role="tablist" aria-label="Filter bulletins by section">
              {SECTIONS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`bulletin-chip${section === s.id ? ' sel' : ''}`}
                  onClick={() => setSection(s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {hits.length === 0 ? (
            <div className="tool-empty">No bulletins match that search.</div>
          ) : (
            hits.map((item) => (
              <button
                key={item.id}
                type="button"
                className="bulletin-index-card"
                onClick={() => openBulletin(item.id)}
              >
                <span className="bulletin-index-accent" style={{ background: item.accent }} />
                <span className="bulletin-index-body">
                  <span className="bulletin-index-meta">
                    <span className="bulletin-banner-kicker">{item.sectionLabel}</span>
                    <span className={`bulletin-level-badge level-${item.level}`}>
                      {LEVEL_LABELS[item.level]}
                    </span>
                    <span className="bulletin-read-badge">{item.readMinutes} min read</span>
                  </span>
                  <span className="bulletin-index-title">{item.title}</span>
                  <span className="bulletin-index-sub">{item.subtitle}</span>
                </span>
              </button>
            ))
          )}

          <p className="bulletin-disclaimer">
            Educational reference only — always follow your company&apos;s SOPs, supervisor
            instructions, and JSA.
          </p>
        </>
      )}
    </div>
  );
}

export { BULLETIN_CATALOG };
