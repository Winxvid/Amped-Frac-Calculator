import { useEffect, useId, useMemo, useState } from 'react';
import { ToolCard } from '../../components/tools/ToolCard';
import { NumField, ResultTile } from '../../components/ui/NumField';
import { useNavigation } from '../../context/NavigationContext';
import { useNum } from '../../hooks/useNum';
import { DASH, fmtNum } from '../../lib/numeric';
import type { StrapChart } from '../shared/fieldData';
import { CHEM_TOOLS } from './tools';
import {
  allStrapCharts,
  chartSummary,
  findAnyStrapChart,
  loadCustomStrapCharts,
  lookupPull,
  lookupStrapDelta,
  makeCustomChart,
  parseCustomStrapRows,
  pointBarrels,
  pointVolumePct,
  saveCustomStrapCharts,
  sortedStrapPoints,
  type PullUnit,
} from './strapLookup';

type Mode = 'pull' | 'delta';

const EXAMPLE_TANK = 'national-tank-500-bbl';

function formatChartNumber(n: number): string {
  if (Number.isInteger(n)) return String(n);
  return String(Number(n.toFixed(3)));
}

function DualVolume({
  label,
  gallons,
  ready,
  emphasize,
}: {
  label: string;
  gallons: number;
  ready: boolean;
  emphasize?: boolean;
}) {
  return (
    <ResultTile
      label={label}
      value={ready ? `${fmtNum(gallons, 1)} gal` : DASH}
      unit={ready ? `${fmtNum(gallons / 42, 2)} bbl` : 'GAL / BBL'}
      emphasize={emphasize}
    />
  );
}

export function TankStrapLookupCard() {
  const { openBulletin } = useNavigation();
  const tankId = useId();
  const pasteId = useId();
  const nameId = useId();

  const [customCharts, setCustomCharts] = useState<StrapChart[]>(() =>
    loadCustomStrapCharts(),
  );
  const charts = useMemo(() => allStrapCharts(customCharts), [customCharts]);
  const [selectedId, setSelectedId] = useState(charts[0]?.id ?? '');
  const chart = findAnyStrapChart(selectedId, customCharts) ?? charts[0];

  const [mode, setMode] = useState<Mode>('pull');
  const [pullUnit, setPullUnit] = useState<PullUnit>('gal');
  const startPull = useNum();
  const pullAmt = useNum();
  const startDelta = useNum();
  const endDelta = useNum();

  const [showChart, setShowChart] = useState(false);
  const [showCustom, setShowCustom] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customPaste, setCustomPaste] = useState('');
  const [customError, setCustomError] = useState<string | null>(null);
  const [saveNote, setSaveNote] = useState<string | null>(null);

  const [exampleOn, setExampleOn] = useState(false);

  useEffect(() => {
    if (!charts.some((c) => c.id === selectedId) && charts[0]) {
      setSelectedId(charts[0].id);
    }
  }, [charts, selectedId]);

  const exampleActive =
    exampleOn &&
    selectedId === EXAMPLE_TANK &&
    mode === 'pull' &&
    pullUnit === 'gal' &&
    startPull.raw === '22' &&
    pullAmt.raw === '500' &&
    startDelta.raw === '47' &&
    endDelta.raw === '45.5';

  const example = {
    active: exampleActive,
    load: () => {
      setSelectedId(EXAMPLE_TANK);
      setMode('pull');
      setPullUnit('gal');
      startPull.setSample('22');
      pullAmt.setSample('500');
      startDelta.setSample('47');
      endDelta.setSample('45.5');
      setExampleOn(true);
    },
    clear: () => {
      startPull.setSample('');
      pullAmt.setSample('');
      startDelta.setSample('');
      endDelta.setSample('');
      setExampleOn(false);
    },
  };

  const pullReady =
    !!chart && startPull.filled && pullAmt.filled && !startPull.error && !pullAmt.error;
  const pull = pullReady
    ? lookupPull({
        chart,
        startStrap: startPull.num,
        pullAmount: pullAmt.num,
        pullUnit,
      })
    : null;

  const deltaReady =
    !!chart &&
    startDelta.filled &&
    endDelta.filled &&
    !startDelta.error &&
    !endDelta.error;
  const delta = deltaReady
    ? lookupStrapDelta({
        chart,
        startStrap: startDelta.num,
        endStrap: endDelta.num,
      })
    : null;

  const switchPullUnit = (next: PullUnit) => {
    if (next === pullUnit) return;
    if (pullAmt.filled && !pullAmt.error) {
      const converted = next === 'bbl' ? pullAmt.num / 42 : pullAmt.num * 42;
      pullAmt.set(String(Number(converted.toFixed(4))));
    }
    setPullUnit(next);
  };

  const persistCustom = (next: StrapChart[]) => {
    setCustomCharts(next);
    const ok = saveCustomStrapCharts(next);
    setSaveNote(ok ? null : 'Could not save custom charts on this device.');
  };

  const addCustom = () => {
    const name = customName.trim();
    if (!name) {
      setCustomError('Give the tank a name.');
      return;
    }
    const parsed = parseCustomStrapRows(customPaste);
    if (!parsed.ok) {
      setCustomError(parsed.error);
      return;
    }
    const created = makeCustomChart(name, parsed.points);
    persistCustom([...customCharts, created]);
    setSelectedId(created.id);
    setCustomName('');
    setCustomPaste('');
    setCustomError(null);
    setShowCustom(false);
  };

  const deleteCustom = (id: string) => {
    persistCustom(customCharts.filter((c) => c.id !== id));
    if (selectedId === id) setSelectedId(STRAP_FALLBACK);
  };

  const rows = chart ? sortedStrapPoints(chart.points) : [];
  const showLiters = !!chart?.capacityLiters || rows.some((r) => r.liters != null);
  const showNotes = rows.some((r) => r.note);
  const showPrintedBbl = rows.some((r) => r.barrels != null);

  return (
    <ToolCard
      tool={CHEM_TOOLS.tankStrapLookup}
      example={example}
      formula="Barrels = gallons ÷ 42 · Between chart marks the strap is a straight line"
    >
      <div className="strap-lookup">
        <div className="mb-3">
          <label className="lbl" htmlFor={tankId}>
            Tank
          </label>
          <select
            id={tankId}
            className="field"
            value={chart?.id ?? ''}
            onChange={(e) => setSelectedId(e.target.value)}
          >
            {charts.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
                {c.custom ? ' (custom)' : ''}
              </option>
            ))}
          </select>
          {chart ? (
            <div className="strap-summary">{chartSummary(chart)}</div>
          ) : null}
        </div>

        <div className="strap-seg" role="tablist" aria-label="Lookup mode">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'pull'}
            className={`strap-seg-btn${mode === 'pull' ? ' is-active' : ''}`}
            onClick={() => setMode('pull')}
          >
            Pull → Ending Strap
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'delta'}
            className={`strap-seg-btn${mode === 'delta' ? ' is-active' : ''}`}
            onClick={() => setMode('delta')}
          >
            Start & End Strap → Volume
          </button>
        </div>

        {mode === 'pull' ? (
          <>
            <div className="grid-2 mb-3">
              <NumField
                label="Starting Strap (IN)"
                field={startPull}
                step="0.1"
                placeholder="e.g. 22 in"
                className=""
              />
              <NumField
                label={`Pull Amount (${pullUnit === 'bbl' ? 'BBL' : 'GAL'})`}
                field={pullAmt}
                step="0.1"
                placeholder={pullUnit === 'bbl' ? 'e.g. 12 bbl' : 'e.g. 500 gal'}
                className=""
              />
            </div>
            <div className="strap-seg strap-seg-units" role="group" aria-label="Pull unit">
              <button
                type="button"
                className={`strap-seg-btn${pullUnit === 'gal' ? ' is-active' : ''}`}
                aria-pressed={pullUnit === 'gal'}
                onClick={() => switchPullUnit('gal')}
              >
                Gallons
              </button>
              <button
                type="button"
                className={`strap-seg-btn${pullUnit === 'bbl' ? ' is-active' : ''}`}
                aria-pressed={pullUnit === 'bbl'}
                onClick={() => switchPullUnit('bbl')}
              >
                Barrels
              </button>
            </div>
            {pull?.warnings.length ? (
              <div className="strap-warn" role="alert">
                {pull.warnings.map((w) => (
                  <div key={w}>{w}</div>
                ))}
              </div>
            ) : null}
            <div className="grid-2 mb-3">
              <ResultTile
                label="Ending Strap"
                value={
                  pull && pull.endingStrap != null ? fmtNum(pull.endingStrap, 2) : DASH
                }
                unit="IN"
                emphasize
                className="tile"
              />
              <DualVolume
                label="Pulled Volume"
                gallons={pull?.pulledGallons ?? 0}
                ready={!!pull}
              />
              <DualVolume
                label="Starting Volume"
                gallons={pull?.startGallons ?? 0}
                ready={!!pull}
              />
              <DualVolume
                label="Remaining Volume"
                gallons={pull?.remainingGallons ?? 0}
                ready={!!pull}
                emphasize
              />
            </div>
          </>
        ) : (
          <>
            <div className="grid-2 mb-3">
              <NumField
                label="Starting Strap (IN)"
                field={startDelta}
                step="0.1"
                placeholder="e.g. 47 in"
                className=""
              />
              <NumField
                label="Ending Strap (IN)"
                field={endDelta}
                step="0.1"
                placeholder="e.g. 45.5 in"
                className=""
              />
            </div>
            {delta?.warnings.length ? (
              <div className="strap-warn" role="alert">
                {delta.warnings.map((w) => (
                  <div key={w}>{w}</div>
                ))}
              </div>
            ) : null}
            <div className="grid-2 mb-3">
              <DualVolume
                label={
                  delta?.direction === 'added'
                    ? 'Volume Added'
                    : delta?.direction === 'none'
                      ? 'Volume Change'
                      : 'Volume Used'
                }
                gallons={delta?.volumeGallons ?? 0}
                ready={!!delta}
                emphasize
              />
              <DualVolume
                label="Start Volume"
                gallons={delta?.startGallons ?? 0}
                ready={!!delta}
              />
              <DualVolume
                label="End Volume"
                gallons={delta?.endGallons ?? 0}
                ready={!!delta}
              />
            </div>
          </>
        )}

        <div className="strap-actions">
          <button
            type="button"
            className="btn strap-btn"
            onClick={() => setShowChart((v) => !v)}
            aria-expanded={showChart}
          >
            {showChart ? 'Hide Full Strap Chart' : 'View Full Strap Chart'}
          </button>
          <button
            type="button"
            className="btn strap-btn"
            onClick={() => setShowCustom((v) => !v)}
            aria-expanded={showCustom}
          >
            {showCustom ? 'Close Custom Chart' : '+ Add Custom Chart'}
          </button>
          <button
            type="button"
            className="btn strap-btn"
            onClick={() => openBulletin('chem', 'chem')}
          >
            Read Chem Bulletin
          </button>
        </div>

        {showChart && chart ? (
          <div className="tbl-wrap strap-table-wrap">
            <table className="tbl strap-table">
              <thead>
                <tr>
                  <th>Inches</th>
                  <th className="tbl-right">Gallons</th>
                  <th className="tbl-right">{showPrintedBbl ? 'Barrels' : 'Barrels (gal÷42)'}</th>
                  {showLiters ? <th className="tbl-right">Liters</th> : null}
                  {showLiters ? <th className="tbl-right">Volume %</th> : null}
                  {showNotes ? <th>Note</th> : null}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => {
                  const pct = pointVolumePct(row, chart.capacityLiters);
                  return (
                    <tr key={row.inches}>
                      <td>{row.inches}</td>
                      <td className="tbl-right">{formatChartNumber(row.gallons)}</td>
                      <td className="tbl-right">{formatChartNumber(pointBarrels(row))}</td>
                      {showLiters ? (
                        <td className="tbl-right">
                          {row.liters != null ? fmtNum(row.liters, 0) : DASH}
                        </td>
                      ) : null}
                      {showLiters ? (
                        <td className="tbl-right">
                          {pct != null ? `${fmtNum(pct, 1)}%` : DASH}
                        </td>
                      ) : null}
                      {showNotes ? <td className="strap-note">{row.note ?? ''}</td> : null}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : null}

        {showCustom ? (
          <div className="strap-drawer">
            <div className="lbl">Add a custom tank chart</div>
            <p className="strap-help">
              Paste inch and gallon rows from a strap sheet. Comma, tab, or space
              separated. Gallons must rise with the strap.
            </p>
            <div className="mb-3">
              <label className="lbl" htmlFor={nameId}>
                Tank name
              </label>
              <input
                id={nameId}
                className="field"
                type="text"
                value={customName}
                placeholder="e.g. Pad frac tank"
                onChange={(e) => setCustomName(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label className="lbl" htmlFor={pasteId}>
                Inch, gallons rows
              </label>
              <textarea
                id={pasteId}
                className="field strap-paste"
                value={customPaste}
                placeholder={'1, 187\n2, 374\n3, 562'}
                onChange={(e) => setCustomPaste(e.target.value)}
              />
            </div>
            {customError ? (
              <div className="field-error mb-3" role="alert">
                {customError}
              </div>
            ) : null}
            {saveNote ? (
              <div className="strap-warn mb-3" role="alert">
                {saveNote}
              </div>
            ) : null}
            <button type="button" className="btn strap-btn-primary" onClick={addCustom}>
              Save custom chart
            </button>
            {customCharts.length > 0 ? (
              <div className="strap-custom-list">
                {customCharts.map((c) => (
                  <div key={c.id} className="strap-custom-row">
                    <span>{c.label}</span>
                    <button
                      type="button"
                      className="btn strap-btn"
                      onClick={() => deleteCustom(c.id)}
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </ToolCard>
  );
}

const STRAP_FALLBACK = 'dast-acid-tank';
