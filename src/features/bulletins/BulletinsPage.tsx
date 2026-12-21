import { useEffect, useMemo, useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { BULLETIN_CATALOG, searchCatalog } from './catalog';
import type { BulletinSectionId, FieldBulletin } from './types';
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
];

export function BulletinsPage() {
  const { tab, bulletinId, bulletinReturnTab, openBulletin, closeBulletin } = useNavigation();
  const active = tab === 'bulletins';
  const [query, setQuery] = useState('');
  const [section, setSection] = useState<BulletinSectionId | 'all'>('all');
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

  const hits = useMemo(() => {
    if (articles) {
      const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
      return articles.filter((b) => {
        if (section !== 'all' && b.id !== section) return false;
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
    return searchCatalog(query, section);
  }, [articles, query, section]);

  return (
    <div className={`section${active ? ' active' : ''}`} id="s-bulletins">
      {bulletinId && !selected ? (
        <div className="tool-empty">Loading bulletin…</div>
      ) : selected ? (
        <BulletinArticle
          bulletin={selected}
          onBack={() => closeBulletin(bulletinReturnTab ?? 'bulletins')}
        />
      ) : (
        <>
          <div className="mb-4">
            <div className="sec-title">Field Bulletins</div>
            <div className="sec-sub">Pocket handbooks for every calculator section</div>
          </div>

          <div className="bulletin-page-toolbar">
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
