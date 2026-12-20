import { writeClipboardText } from '../../lib/copyCard';
import { useNavigation } from '../../context/NavigationContext';
import { BULLETIN_DISCLAIMER, type FieldBulletin } from './types';
import { useState } from 'react';

export function BulletinArticle({
  bulletin,
  onBack,
}: {
  bulletin: FieldBulletin;
  onBack: () => void;
}) {
  const { navigate, openFavoriteTool } = useNavigation();
  const [copied, setCopied] = useState(false);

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

  return (
    <article>
      <div className="bulletin-article-top">
        <button type="button" className="bulletin-back-btn" onClick={onBack}>
          ← Back
        </button>
        <span className="bulletin-read-badge">{bulletin.readMinutes} min read</span>
      </div>

      <header
        className="bulletin-hero"
        style={{ borderColor: bulletin.accent, background: bulletin.accentSoft }}
      >
        <span className="bulletin-banner-kicker" style={{ color: bulletin.accent }}>
          {bulletin.sectionLabel} Bulletin
        </span>
        <h2 style={{ color: bulletin.accent }}>{bulletin.title}</h2>
        <p style={{ color: '#1C1C1E' }}>{bulletin.subtitle}</p>
      </header>

      <section className="bulletin-tldr">
        <h3>Quick Summary (TL;DR)</h3>
        <ul>
          {bulletin.tldr.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>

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

      <details className="bulletin-fold" open>
        <summary>Step-by-Step Worked Examples</summary>
        <div className="bulletin-fold-body">
          {bulletin.examples.map((ex) => (
            <div key={ex.id} className="bulletin-example">
              <h4>{ex.title}</h4>
              <p className="bulletin-scenario">
                <strong>Scenario. </strong>
                {ex.scenario}
              </p>
              <div className="bulletin-formula">{ex.formula}</div>
              {ex.steps.map((step) => (
                <div key={step.label} className="bulletin-step">
                  <strong>{step.label}</strong>
                  {step.detail}
                </div>
              ))}
              <div className="bulletin-answer">Final answer: {ex.answer}</div>
            </div>
          ))}
        </div>
      </details>

      <details className="bulletin-fold">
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

      <details className="bulletin-fold">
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
    </article>
  );
}
