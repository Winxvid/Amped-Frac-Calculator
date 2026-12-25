import { writeClipboardText } from '../../lib/copyCard';
import { useNavigation } from '../../context/NavigationContext';
import {
  BULLETIN_DISCLAIMER,
  BULLETIN_LEVELS,
  LEVEL_LABELS,
  type BulletinId,
  type FieldBulletin,
} from './types';
import { useState } from 'react';
import type { BulletinBlock } from './types';
import { BulletinFigure } from './charts/BulletinFigure';

function BlockView({ block, figureNumber }: { block: BulletinBlock; figureNumber?: number }) {
  if (block.type === 'p') return <p className="bulletin-scenario">{block.text}</p>;
  if (block.type === 'figure') return <BulletinFigure id={block.figure} number={figureNumber} />;
  if (block.type === 'formula') {
    return (
      <div className="manual-formula">
        <code>{block.expression}</code>
        <dl>
          {block.variables.map((variable) => (
            <div key={variable.symbol}>
              <dt>{variable.symbol}</dt>
              <dd>{variable.meaning}</dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }
  if (block.type === 'list') {
    return (
      <ul className="bulletin-concepts manual-list">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  if (block.type === 'callout') {
    return (
      <div className={`bulletin-callout ${block.tone}`}>
        <strong>{block.title}</strong>
        {block.body}
      </div>
    );
  }
  return (
    <div className="bulletin-table-block">
      <div className="bulletin-table-caption">{block.table.caption}</div>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead>
            <tr>
              {block.table.headers.map((header) => (
                <th key={header}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.table.rows.map((row) => (
              <tr key={row.join('|')}>
                {row.map((cell, index) => (
                  <td key={`${row[0]}-${index}`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function crossLevelLabel(from: FieldBulletin['level'], to: FieldBulletin['level']): string {
  const fromIdx = BULLETIN_LEVELS.indexOf(from);
  const toIdx = BULLETIN_LEVELS.indexOf(to);
  if (toIdx > fromIdx) return `Step up to ${LEVEL_LABELS[to]}`;
  return `Drop back to ${LEVEL_LABELS[to]}`;
}

export function BulletinArticle({
  bulletin,
  siblings,
  onBack,
  onOpenSibling,
}: {
  bulletin: FieldBulletin;
  siblings: FieldBulletin[];
  onBack: () => void;
  onOpenSibling: (id: BulletinId) => void;
}) {
  const { navigate, openFavoriteTool } = useNavigation();
  const [copied, setCopied] = useState(false);
  const orderedSiblings = [...siblings].sort(
    (a, b) => BULLETIN_LEVELS.indexOf(a.level) - BULLETIN_LEVELS.indexOf(b.level),
  );

  const copySummary = async () => {
    const text = [
      bulletin.title,
      '',
      'Quick summary',
      ...bulletin.tldr.map((line) => `• ${line}`),
      '',
      BULLETIN_DISCLAIMER,
    ].join('\n');
    const ok = await writeClipboardText(text);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const contents = [
    { id: 'bulletin-tldr', label: 'Quick summary' },
    { id: 'bulletin-safety', label: 'Safety' },
    ...(bulletin.sections ?? []).map((section) => ({ id: section.id, label: section.heading })),
    { id: 'bulletin-examples', label: 'Worked examples' },
    { id: 'bulletin-trouble', label: 'Troubleshooting' },
    ...(bulletin.selfCheck?.length ? [{ id: 'bulletin-self-check', label: 'Self-check' }] : []),
  ];

  const manual = bulletin.presentation === 'manual';
  const figureNumbers = new Map<string, number>();
  let figureCount = 0;
  bulletin.sections?.forEach((section) => {
    section.blocks.forEach((block, index) => {
      if (block.type !== 'figure') return;
      figureCount += 1;
      figureNumbers.set(`${section.id}-${index}`, figureCount);
    });
  });

  return (
    <article id="bulletin-top" className={manual ? 'bulletin-manual' : undefined}>
      <div className="bulletin-article-top">
        <button type="button" className="bulletin-back-btn" onClick={onBack}>
          ← Back
        </button>
        {manual ? null : (
          <>
            <span className={`bulletin-level-badge level-${bulletin.level}`}>
              {LEVEL_LABELS[bulletin.level]}
            </span>
            <span className="bulletin-read-badge">{bulletin.readMinutes} min read</span>
          </>
        )}
      </div>

      {manual ? (
        <header className="manual-header">
          <p className="manual-kicker">{bulletin.sectionLabel} field manual</p>
          <p className="manual-meta">
            <span className={`bulletin-level-badge level-${bulletin.level}`}>
              {LEVEL_LABELS[bulletin.level]}
            </span>
            <span className="bulletin-read-badge">{bulletin.readMinutes} min read</span>
          </p>
          <h2>{bulletin.title}</h2>
          <p className="manual-deck">{bulletin.subtitle}</p>
          {bulletin.outcomes?.length ? (
            <ul className="manual-outcomes">
              {bulletin.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          ) : null}
        </header>
      ) : (
        <header
          className="bulletin-hero"
          style={{
            borderColor: bulletin.accent,
            ['--bulletin-accent' as string]: bulletin.accent,
            ['--bulletin-accent-soft' as string]: bulletin.accentSoft,
          }}
        >
          <span className="bulletin-banner-kicker">{bulletin.sectionLabel} Bulletin</span>
          <h2>{bulletin.title}</h2>
          <p>{bulletin.subtitle}</p>
        </header>
      )}

      {manual && bulletin.safety[0] ? (
        <div className={`bulletin-callout ${bulletin.safety[0].tone} manual-critical`}>
          <strong>{bulletin.safety[0].title}</strong>
          {bulletin.safety[0].body}
        </div>
      ) : null}

      <section className="bulletin-tldr" id="bulletin-tldr">
        <h3>{manual ? 'What to take from this manual' : 'Quick Summary (TL;DR)'}</h3>
        <ul>
          {bulletin.tldr.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>

      {manual ? null : (
      <details className="bulletin-fold" open id="bulletin-safety">
        <summary>Safety &amp; Common Mistakes</summary>
        <div className="bulletin-fold-body">
          {bulletin.safety.map((note) => (
            <div key={note.title} className={`bulletin-callout ${note.tone}`}>
              <strong>{note.title}</strong>
              {note.body}
            </div>
          ))}
        </div>
      </details>
      )}

      <nav className="bulletin-contents" aria-label="Bulletin contents">
        <div className="bulletin-contents-title">Contents</div>
        <div className="bulletin-contents-row">
          {contents.map((item) => (
            <button key={item.id} type="button" className="bulletin-contents-btn" onClick={() => jump(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {orderedSiblings.length > 0 ? (
        <div className="bulletin-cross-level">
          <div className="bulletin-cross-level-title">
            {siblings.some((sib) => sib.topic === bulletin.topic)
              ? 'Same topic, other levels'
              : 'Related bulletins'}
          </div>
          <div className="bulletin-cross-level-row">
            {orderedSiblings.map((sib) => (
              <button
                key={sib.id}
                type="button"
                className="bulletin-cross-level-btn"
                onClick={() => onOpenSibling(sib.id)}
              >
                <span className="bulletin-cross-level-kicker">
                  {sib.topic === bulletin.topic
                    ? crossLevelLabel(bulletin.level, sib.level)
                    : sib.sectionLabel}
                </span>
                <span className="bulletin-cross-level-name">{sib.title}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {bulletin.sections?.map((section, sectionIndex) =>
        manual ? (
          <section key={section.id} className="manual-section" id={section.id}>
            <h3>
              {sectionIndex + 1}. {section.heading}
            </h3>
            {section.blocks.map((block, index) => (
              <BlockView
                key={`${section.id}-${index}`}
                block={block}
                figureNumber={figureNumbers.get(`${section.id}-${index}`)}
              />
            ))}
          </section>
        ) : (
          <details key={section.id} className="bulletin-fold" open id={section.id}>
            <summary>{section.heading}</summary>
            <div className="bulletin-fold-body">
              {section.blocks.map((block, index) => (
                <BlockView
                  key={`${section.id}-${index}`}
                  block={block}
                  figureNumber={figureNumbers.get(`${section.id}-${index}`)}
                />
              ))}
            </div>
          </details>
        ),
      )}

      {manual ? null : (
      <details className="bulletin-fold" open>
        <summary>How It Works &amp; Key Concepts</summary>
        <div className="bulletin-fold-body">
          <ul className="bulletin-concepts">
            {bulletin.concepts.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          {bulletin.referenceTables?.map((table) => (
            <div key={table.caption} className="bulletin-table-block">
              <div className="bulletin-table-caption">{table.caption}</div>
              <div className="tbl-wrap">
                <table className="tbl">
                  <thead>
                    <tr>
                      {table.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {table.rows.map((row) => (
                      <tr key={row.join('|')}>
                        {row.map((cell, i) => (
                          <td key={`${row[0]}-${i}`}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </details>
      )}

      <details className="bulletin-fold" open id="bulletin-examples">
        <summary>{manual ? 'Worked problems' : 'Step-by-Step Worked Examples'}</summary>
        <div className="bulletin-fold-body">
          {bulletin.examples.map((ex) => (
            <div key={ex.id} className={manual ? 'bulletin-example manual-problem' : 'bulletin-example'}>
              <h4>{ex.title}</h4>
              {manual ? (
                <>
                  <p className="manual-problem-label">Given</p>
                  <p className="bulletin-scenario">{ex.scenario}</p>
                  <p className="manual-problem-label">Find</p>
                  <p className="bulletin-scenario">{ex.title}</p>
                  <p className="manual-problem-label">Solution</p>
                </>
              ) : (
                <p className="bulletin-scenario">
                  <strong>Scenario. </strong>
                  {ex.scenario}
                </p>
              )}
              <div className="bulletin-formula">{ex.formula}</div>
              {ex.steps.map((step) => (
                <div key={step.label} className="bulletin-step">
                  <strong>{step.label}</strong>
                  {step.detail}
                </div>
              ))}
              <div className="bulletin-answer">{manual ? `Answer: ${ex.answer}` : `Final answer: ${ex.answer}`}</div>
            </div>
          ))}
        </div>
      </details>

      {manual ? (
        <section className="manual-section" id="bulletin-safety">
          <h3>Safety notes for this level</h3>
          {bulletin.safety.map((note) => (
            <div key={note.title} className={`bulletin-callout ${note.tone}`}>
              <strong>{note.title}</strong>
              {note.body}
            </div>
          ))}
        </section>
      ) : null}

      <details className="bulletin-fold" id="bulletin-trouble">
        <summary>Deck Troubleshooting</summary>
        <div className="bulletin-fold-body">
          <div className="bulletin-trouble">
            {bulletin.troubleshooting.map((row) => (
              <div key={row.see} className="bulletin-trouble-card">
                <div>
                  <span className="bulletin-trouble-lbl">What you see</span>
                  {row.see}
                </div>
                <div>
                  <span className="bulletin-trouble-lbl">Likely cause</span>
                  {row.cause}
                </div>
                <div>
                  <span className="bulletin-trouble-lbl">What to do</span>
                  {row.action}
                </div>
              </div>
            ))}
          </div>
        </div>
      </details>

      {bulletin.selfCheck?.length ? (
        <details className="bulletin-fold" id="bulletin-self-check">
          <summary>Self-check</summary>
          <div className="bulletin-fold-body">
            {bulletin.selfCheck.map((item) => (
              <details key={item.question} className="bulletin-self-check">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </details>
      ) : null}

      <div className="bulletin-actions">
        {bulletin.calculatorLinks.map((link) => (
          <button
            key={`${link.tab}-${link.label}`}
            type="button"
            className="btn btn-brand"
            onClick={() => {
              if (link.toolId) openFavoriteTool(link.toolId, link.tab);
              else navigate(link.tab);
            }}
          >
            {link.label}
          </button>
        ))}
        <button type="button" className="btn btn-ghost" onClick={() => void copySummary()}>
          {copied ? 'Copied' : 'Copy Summary'}
        </button>
      </div>

      <p className="bulletin-disclaimer">{BULLETIN_DISCLAIMER}</p>
      <button type="button" className="bulletin-top-btn" onClick={() => jump('bulletin-top')}>
        Back to top
      </button>
    </article>
  );
}
