import { useState } from 'react';
import { F } from '../../lib/formulas';
import {
  DASH,
  allFilled,
  parseNum,
  safeDiv,
  showWhen,
  type NumOpts,
} from '../../lib/numeric';
import { ToolCard } from '../../components/tools/ToolCard';
import { ToolSection } from '../../components/tools/ToolSection';
import { NumField, ResultTile } from '../../components/ui/NumField';
import { numFromRaw, useNum, type NumInput } from '../../hooks/useNum';
import { useStageField } from '../../hooks/useStageField';
import { useExample, type ExampleControl } from '../../hooks/useExample';
import { TUBULAR_DATA } from '../shared/fieldData';
import { WELLBORE_CATEGORIES, WELLBORE_TOOLS } from './tools';

const TAB = 'wellbore';

type WellCapSection = {
  id: number;
  topMd: string;
  bottomMd: string;
  depth: string;
  tubular: string; // '' = not chosen, 'custom', or a TUBULAR_DATA type
  idIn: string;
  odIn: string;
  gal: string;
  bbl: string;
  /** Capacity field the user typed in (the other one shows a rounded derived value). */
  manual: 'gal' | 'bbl' | null;
};

let nextSecId = 1;

function emptySection(): WellCapSection {
  return {
    id: nextSecId++,
    topMd: '',
    bottomMd: '',
    depth: '',
    tubular: '',
    idIn: '',
    odIn: '',
    gal: '',
    bbl: '',
    manual: null,
  };
}

function capsFromId(idRaw: string): Pick<WellCapSection, 'gal' | 'bbl'> {
  const n = parseNum(idRaw);
  if (n === null || n < 0) return { gal: '', bbl: '' };
  if (n === 0) return { gal: '0', bbl: '0' };
  const bblPerFt = (n * n) / 1029.44;
  return { bbl: String(bblPerFt), gal: String(bblPerFt * 42) };
}

function withDepth(r: WellCapSection): WellCapSection {
  // An empty top MD means surface (0), as before.
  const t = parseNum(r.topMd) ?? 0;
  const b = parseNum(r.bottomMd);
  return { ...r, depth: b !== null ? String(b - t) : '' };
}

function shownCap(raw: string, isManual: boolean) {
  if (isManual || raw === '') return raw;
  const n = parseNum(raw);
  return n === null ? raw : String(Number(n.toFixed(4)));
}

/** NumInput over plain row state (rows are not shared / linked). */
function rowInput(raw: string, set: (v: string) => void, opts?: NumOpts): NumInput {
  return { raw, set, setSample: set, clear: () => set(''), ...numFromRaw(raw, opts) };
}

const c = (ready: boolean, n: number) => (ready && Number.isFinite(n) ? F.c(n) : DASH);

export function WellborePage() {
  // Tubular capacity
  const tubOd = useNum();
  const tubId = useNum();
  const tubLen = useNum();

  // EMW
  const emwStp = useNum();
  const emwTvd = useNum();
  const emwDens = useNum();
  const emwTarget = useNum();

  // Flush / top of sand
  const flPerf = useNum();
  const flCap = useNum();
  const flPumped = useNum();
  const flSand = useNum();
  const flBulk = useNum();

  // Perf drop
  const pfRate = useStageField('slurryRate');
  const pfDens = useNum();
  const pfN = useNum();
  const pfDiam = useNum();
  const pfCd = useNum();
  const pfMeas = useNum();

  // STP predictor
  const stpBhp = useNum();
  const stpDens = useNum();
  const stpTvd = useNum();
  const stpPipe = useNum();
  const stpPerf = useNum();

  // Well params
  const wbTvd = useNum();
  const wbPerf = useNum();
  const wbDens = useNum('', { fallback: 8.33 });
  const wbId = useNum();
  const [wbTubular, setWbTubular] = useState('');
  const wbTreat = useStageField('treatingPressure');
  const wbFrict = useNum();

  // Friction
  const frRate = useStageField('slurryRate');
  const frDens = useNum();
  const frDepth = useNum();
  const frId = useNum();
  const frFPipe = useNum();
  const frFPerf = useNum();
  const frMeasPipe = useNum();

  // Well control
  const wcForm = useNum();
  const wcTvd = useNum();
  const wcGrad = useNum();

  // Multi-section
  const [sections, setSections] = useState<WellCapSection[]>([]);
  const overflush = useNum();

  // Frac gradient
  const fgIsip = useNum();
  const fgTvd = useNum();
  const fgDens = useNum();
  const fgClosure = useNum();

  // Prop left
  const plSlurry = useNum();
  const plConc = useStageField('ppa');
  const plSg = useStageField('propSg');

  // ── Examples ──
  const sampleTubular = TUBULAR_DATA[7] || TUBULAR_DATA[0];
  const exTub = useExample([[tubOd, '5.5'], [tubId, '4.778'], [tubLen, '10500']]);
  const exEmw = useExample([[emwStp, '6500'], [emwTvd, '9500'], [emwDens, '8.33'], [emwTarget, '22']]);
  const exFlush = useExample([
    [flPerf, '10500'],
    [flCap, '0.0222'],
    [flPumped, '240'],
    [flSand, '5000'],
    [flBulk, '105'],
  ]);
  const exPerf = useExample([
    [pfRate, '65'],
    [pfDens, '9.2'],
    [pfN, '36'],
    [pfDiam, '0.42'],
    [pfCd, '0.95'],
    [pfMeas, '400'],
  ]);
  const exStp = useExample([
    [stpBhp, '8500'],
    [stpDens, '8.6'],
    [stpTvd, '9500'],
    [stpPipe, '1420'],
    [stpPerf, '338'],
  ]);
  const exWell = useExample(
    [
      [wbTvd, '9500'],
      [wbPerf, '10500'],
      [wbDens, '8.33'],
      [wbId, String(sampleTubular.id)],
    ],
    () => setWbTubular(sampleTubular.type),
  );
  const exBhp = useExample([
    [wbTreat, '6500'],
    [wbFrict, '1500'],
    [wbTvd, '9500'],
  ]);
  const exFriction = useExample([
    [frRate, '65'],
    [frDens, '9.2'],
    [frDepth, '10500'],
    [frId, '4.778'],
    [frFPipe, '0.00018'],
    [frFPerf, '0.08'],
    [frMeasPipe, '1500'],
  ]);
  const exControl = useExample([[wcForm, '5200'], [wcTvd, '9500'], [wcGrad, '0.75']]);
  const exFrac = useExample([
    [fgIsip, '6500'],
    [fgTvd, '9500'],
    [fgDens, '8.6'],
    [fgClosure, '5800'],
  ]);
  const exProp = useExample([[plSlurry, '1200'], [plConc, '3'], [plSg, '2.65']]);

  const [capLoaded, setCapLoaded] = useState(false);
  const capSample = (): WellCapSection => {
    const t = sampleTubular;
    return {
      ...emptySection(),
      topMd: '0',
      bottomMd: '10500',
      depth: '10500',
      tubular: t.type,
      idIn: String(t.id),
      gal: String(t.factor),
      bbl: String(t.factor / 42),
    };
  };
  const exCap: ExampleControl = {
    active:
      capLoaded &&
      overflush.raw === '5' &&
      sections.length === 1 &&
      sections[0].tubular === sampleTubular.type &&
      sections[0].bottomMd === '10500',
    load: () => {
      setSections([capSample()]);
      overflush.setSample('5');
      setCapLoaded(true);
    },
    clear: () => {
      setSections([]);
      overflush.setSample('');
      setCapLoaded(false);
    },
  };

  // ── Tubular ──
  const tubReadyId = allFilled(tubId);
  const tubReadyDisp = allFilled(tubOd, tubId);
  const capBblFt = tubId.num > 0 ? tubId.num ** 2 / 1029.44 : 0;
  const capGalFt = tubId.num > 0 ? tubId.num ** 2 / 24.509 : 0;
  const dispBblFt =
    tubOd.num > tubId.num ? (tubOd.num ** 2 - tubId.num ** 2) / 1029.44 : 0;
  const totCap = capBblFt * tubLen.num;
  const totDisp = dispBblFt * tubLen.num;

  // ── EMW ──
  const emwHydro = emwDens.num * emwTvd.num * 0.05195;
  const emwGrad = emwDens.num * 0.05195;
  const emwCalc = emwDens.num + safeDiv(emwStp.num, emwTvd.num * 0.05195);
  const emwReqStp = (emwTarget.num - emwDens.num) * emwTvd.num * 0.05195;

  // ── Flush ──
  const flReq = flPerf.num * flCap.num;
  const flVar = flPumped.num - flReq;
  const sandHeight = safeDiv(flSand.num, flCap.num * 5.61458 * flBulk.num);
  const topOfSand = flPerf.num - sandHeight;
  const flReady = allFilled(flPerf, flCap);
  const flVarReady = allFilled(flPerf, flCap, flPumped);
  const sandReady = allFilled(flCap, flSand, flBulk);
  const topReady = allFilled(flPerf, flCap, flSand, flBulk);

  // ── Perf drop ──
  const pfDrop = safeDiv(
    0.2369 * pfDens.num * pfRate.num ** 2,
    pfN.num ** 2 * pfDiam.num ** 4 * pfCd.num ** 2,
  );
  const pfDropReady = allFilled(pfRate, pfDens, pfN, pfDiam, pfCd);
  const solvedN = Math.sqrt(
    safeDiv(
      0.2369 * pfDens.num * pfRate.num ** 2,
      pfMeas.num * pfDiam.num ** 4 * pfCd.num ** 2,
    ),
  );
  const solvedNReady = allFilled(pfMeas, pfDiam, pfCd, pfDens, pfRate);

  // ── STP ──
  const stpHydro = stpDens.num * stpTvd.num * 0.05195;
  const stpCalc = stpBhp.num - stpHydro + stpPipe.num + stpPerf.num;

  // ── Well params ──
  const tub = TUBULAR_DATA.find((t) => t.type === wbTubular);
  const wbHydro = F.hydrostatic(wbDens.num, wbTvd.num);
  const wbFlush = F.flushVol(wbPerf.num, wbId.num);
  const wbBhp = F.bhp(wbTreat.num, wbHydro, wbFrict.num);

  // ── Friction ──
  const frCore = safeDiv(frDens.num * frRate.num ** 2, frId.num ** 4);
  const pipeFrict = frFPipe.num * frCore * safeDiv(frDepth.num, frId.num);
  const perfFrict = frFPerf.num * frRate.num ** 2;
  const totalFrict = pipeFrict + perfFrict;
  const frPipeReady = allFilled(frRate, frDens, frDepth, frId, frFPipe);
  const frPerfReady = allFilled(frFPerf, frRate);
  const frDenom = frCore * safeDiv(frDepth.num, frId.num);
  const solvedFPipe = safeDiv(frMeasPipe.num, frDenom);
  const solvedFPipeReady = allFilled(frMeasPipe, frRate, frDens, frDepth, frId);

  // ── Well control ──
  const killMud = safeDiv(wcForm.num, wcTvd.num * 0.05195);
  const fracPress = wcGrad.num * wcTvd.num;
  const reqIsip = fracPress - 8.33 * wcTvd.num * 0.05195;

  // ── Multi-section ──
  const secCalcs = sections.map((r) => {
    const top = numFromRaw(r.topMd);
    const bottom = numFromRaw(r.bottomMd);
    const depth = numFromRaw(r.depth);
    const gal = numFromRaw(r.gal);
    const bbl = numFromRaw(r.bbl);
    const reversed = top.filled && bottom.filled && bottom.num < top.num;
    const invalidDepth = reversed || !!(top.error || bottom.error || depth.error);
    const ready = depth.filled && gal.filled && bbl.filled && !invalidDepth;
    return {
      reversed,
      invalidDepth,
      ready,
      bbl: depth.num * bbl.num,
      gal: depth.num * gal.num,
    };
  });
  const totalsReady =
    !overflush.error &&
    (sections.length > 0 ? secCalcs.every((s) => s.ready) : overflush.filled);
  const totalBbl = secCalcs.reduce((s, r) => s + r.bbl, 0) + overflush.num;
  const totalGal = secCalcs.reduce((s, r) => s + r.gal, 0) + overflush.num * 42;

  // ── Frac gradient ──
  const fgHydro = fgDens.num * fgTvd.num * 0.05195;
  const fgGrad = safeDiv(fgIsip.num, fgTvd.num) + 0.433;
  const fgNet = fgIsip.num + fgHydro - fgClosure.num;

  // ── Prop left: slurry*conc*42 / (conc/(sg*8.33)+1) ──
  const plDenom = plConc.num / (plSg.num * 8.33) + 1;
  const propLeft = (plSlurry.num * plConc.num * 42) / plDenom;
  const propLeftReady = allFilled(plSlurry, plConc, plSg) && plSg.num > 0;

  const onTubularSelect = (type: string) => {
    setWbTubular(type);
    const t = TUBULAR_DATA.find((x) => x.type === type);
    if (t) wbId.set(String(t.id));
  };

  const patchRow = (id: number, fn: (r: WellCapSection) => WellCapSection) =>
    setSections((prev) => prev.map((r) => (r.id === id ? fn(r) : r)));

  const setTop = (id: number, v: string) => patchRow(id, (r) => withDepth({ ...r, topMd: v }));
  const setBottom = (id: number, v: string) =>
    patchRow(id, (r) => withDepth({ ...r, bottomMd: v }));
  const setDepth = (id: number, v: string) =>
    patchRow(id, (r) => ({ ...r, depth: v, topMd: '', bottomMd: '' }));
  const setOd = (id: number, v: string) => patchRow(id, (r) => ({ ...r, odIn: v }));
  const setIdIn = (id: number, v: string) =>
    patchRow(id, (r) => ({ ...r, idIn: v, tubular: 'custom', manual: null, ...capsFromId(v) }));
  const setGal = (id: number, v: string) =>
    patchRow(id, (r) => {
      const n = parseNum(v);
      return { ...r, gal: v, bbl: n !== null ? String(n / 42) : '', manual: 'gal' };
    });
  const setBbl = (id: number, v: string) =>
    patchRow(id, (r) => {
      const n = parseNum(v);
      return { ...r, bbl: v, gal: n !== null ? String(n * 42) : '', manual: 'bbl' };
    });
  const setTubular = (id: number, type: string) =>
    patchRow(id, (r) => {
      if (type === '') {
        return { ...r, tubular: '', idIn: '', odIn: '', gal: '', bbl: '', manual: null };
      }
      if (type === 'custom') return { ...r, tubular: 'custom', manual: null };
      const t = TUBULAR_DATA.find((x) => x.type === type);
      if (!t) return r;
      return {
        ...r,
        tubular: t.type,
        idIn: String(t.id),
        odIn: '',
        gal: String(t.factor),
        bbl: String(t.factor / 42),
        manual: null,
      };
    });

  return (
    <ToolSection
      tab={TAB}
      title="WELLBORE CALCULATIONS"
      subtitle="FLUSH VOLUME FORMULAS - FORMATION FORMULAS"
      categories={WELLBORE_CATEGORIES}
    >
      <ToolCard tool={WELLBORE_TOOLS.wellCapacity} example={exCap} className="wellcap-card">
        <div className="wellcap-intro">
          <p>
            Enter top and bottom measured depths to calculate section length, or enter length directly
            (which clears the MD fields). Pick a chart casing or enter custom OD/ID.
            Custom BBL/FT = ID² ÷ 1029.44; chart factors are in GAL/FT.
          </p>
          <button
            type="button"
            className="btn btn-brand"
            onClick={() => setSections((s) => [...s, emptySection()])}
          >
            + Add Section
          </button>
        </div>

        {sections.length === 0 && (
          <div className="wellcap-empty">
            No sections yet. Tap “+ Add Section” to build the well string.
          </div>
        )}

        {sections.map((row, i) => {
          const isCustom = row.tubular === 'custom';
          const calc = secCalcs[i];
          return (
            <div key={row.id} className="wellcap-section mb-3">
              <div className="wellcap-section-top">
                <div className="wellcap-section-label">
                  Section {i + 1}
                </div>
                <button
                  type="button"
                  className="btn-danger"
                  onClick={() => setSections((s) => s.filter((r) => r.id !== row.id))}
                  title={`Remove section ${i + 1}`}
                  aria-label={`Remove section ${i + 1}`}
                >
                  ✕
                </button>
              </div>
              <div className="wellcap-depths mb-2">
                <NumField
                  label="Top MD (FT)"
                  field={rowInput(row.topMd, (v) => setTop(row.id, v))}
                  placeholder="e.g. 0 FT"
                />
                <NumField
                  label="Bottom MD (FT)"
                  field={rowInput(row.bottomMd, (v) => setBottom(row.id, v))}
                  placeholder="e.g. 10500 FT"
                />
                <NumField
                  label="Section Depth / Length (FT)"
                  field={rowInput(row.depth, (v) => setDepth(row.id, v))}
                  placeholder="e.g. 10500 FT"
                />
              </div>
              {calc.reversed && (
                <p className="wellcap-error" role="alert">
                  Depths must be non-negative and bottom MD must be at or below top MD.
                </p>
              )}
              <div className="mb-2">
                <div>
                  <label className="lbl">Casing (Chart or Custom)</label>
                  <select
                    className="field"
                    value={row.tubular}
                    onChange={(e) => setTubular(row.id, e.target.value)}
                  >
                    <option value="">Select casing…</option>
                    <option value="custom">Custom casing (enter OD / ID)</option>
                    {TUBULAR_DATA.map((t) => (
                      <option key={t.type} value={t.type}>
                        {t.type} — {t.factor.toFixed(4)} gal/ft (ID {t.id})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid-2 mb-2">
                <NumField
                  label={`Outer Diam OD (IN)${isCustom ? '' : ' — chart'}`}
                  field={rowInput(row.odIn, (v) => setOd(row.id, v))}
                  placeholder="e.g. 5.5 IN"
                />
                <NumField
                  label={`Inner Diam ID (IN)${isCustom ? ' — required' : ''}`}
                  field={rowInput(row.idIn, (v) => setIdIn(row.id, v))}
                  placeholder="e.g. 4.778 IN"
                />
              </div>
              <div className="grid-2 mb-2">
                <NumField
                  label="Capacity (GAL/FT)"
                  field={rowInput(shownCap(row.gal, row.manual === 'gal'), (v) => setGal(row.id, v))}
                  placeholder="e.g. 0.9314 GAL/FT"
                />
                <NumField
                  label="Capacity (BBL/FT)"
                  field={rowInput(shownCap(row.bbl, row.manual === 'bbl'), (v) => setBbl(row.id, v))}
                  placeholder="e.g. 0.0222 BBL/FT"
                />
              </div>
              <ResultTile
                label="Section Volume"
                value={
                  calc.ready ? `${calc.bbl.toFixed(2)} BBL · ${F.c(calc.gal)} GAL` : DASH
                }
                emphasize
                className="tile wellcap-section-vol"
              />
            </div>
          );
        })}

        <div className="wellcap-overflush">
          <NumField label="Overflush (BBL) — optional" field={overflush} placeholder="e.g. 5 BBL" />
          <p>Added to the section volumes in both totals.</p>
        </div>
        <div className="wellcap-totals">
          <ResultTile label="Total Gallons" value={c(totalsReady, totalGal)} unit="GAL" />
          <ResultTile label="Total Barrels" value={showWhen(totalsReady, totalBbl)} unit="BBL" emphasize />
        </div>
      </ToolCard>

      <ToolCard tool={WELLBORE_TOOLS.tubularCapacity} example={exTub}>
        <div className="grid-3 mb-3">
          <NumField label="Outer Diam OD (IN)" field={tubOd} step="0.1" placeholder="e.g. 5.5 IN" />
          <NumField label="Inner Diam ID (IN)" field={tubId} step="0.001" placeholder="e.g. 4.778 IN" />
          <NumField label="Depth / Length (FT)" field={tubLen} placeholder="e.g. 10500 FT" />
        </div>
        <div className="grid-3 gap-2 mb-3">
          <ResultTile label="Capacity (BBL/FT)" value={showWhen(tubReadyId, capBblFt, 4)} unit="BBL/FT" emphasize />
          <ResultTile label="Capacity (GAL/FT)" value={showWhen(tubReadyId, capGalFt, 3)} unit="GAL/FT" />
          <ResultTile label="Displacement (BBL/FT)" value={showWhen(tubReadyDisp, dispBblFt, 4)} unit="BBL/FT" />
        </div>
        <div className="flex gap-3">
          <ResultTile label="Total Internal Volume" value={showWhen(allFilled(tubId, tubLen), totCap, 1)} unit="BBL" emphasize />
          <ResultTile label="Total Metal Displacement" value={showWhen(allFilled(tubOd, tubId, tubLen), totDisp, 1)} unit="BBL" />
        </div>
      </ToolCard>

      <ToolCard tool={WELLBORE_TOOLS.emw} example={exEmw}>
        <div className="grid-2 mb-3">
          <NumField label="Surface Pressure (PSI)" field={emwStp} placeholder="e.g. 6500 psi" />
          <NumField label="True Vertical Depth TVD (FT)" field={emwTvd} placeholder="e.g. 9500 ft" />
          <NumField label="Base Fluid Density (PPG)" field={emwDens} step="0.01" placeholder="e.g. 8.33 ppg" />
          <NumField label="Target EMW (PPG)" field={emwTarget} step="0.1" placeholder="e.g. 22 ppg" />
        </div>
        <div className="grid-3 gap-2 mb-3">
          <ResultTile label="Hydrostatic Press" value={c(allFilled(emwDens, emwTvd), emwHydro)} unit="PSI" />
          <ResultTile label="Hydro Gradient" value={showWhen(allFilled(emwDens), emwGrad, 3)} unit="PSI/FT" />
          <ResultTile
            label="Calculated EMW"
            value={showWhen(allFilled(emwDens, emwStp, emwTvd), emwCalc)}
            unit="PPG"
            emphasize
          />
        </div>
        <ResultTile
          label="Req Surface Pressure for Target EMW"
          value={c(allFilled(emwTarget, emwDens, emwTvd), emwReqStp)}
          unit="PSI"
          emphasize
          className="tile"
        />
      </ToolCard>

      <ToolCard tool={WELLBORE_TOOLS.flush} example={exFlush}>
        <div className="grid-3 mb-3">
          <NumField label="Perf Depth (FT)" field={flPerf} placeholder="e.g. 10500 ft" />
          <NumField label="Casing Capacity (BBL/FT)" field={flCap} step="0.0001" placeholder="e.g. 0.0222 BBL/FT" />
          <NumField label="Pumped Flush Vol (BBL)" field={flPumped} placeholder="e.g. 240 BBL" />
          <NumField label="Sand Left in Casing (LBS)" field={flSand} placeholder="e.g. 5000 lbs" />
          <NumField label="Sand Bulk Density (LBS/FT³)" field={flBulk} placeholder="e.g. 105 lbs/ft³" />
        </div>
        <div className="grid-2 gap-2 mb-3">
          <ResultTile label="Required Flush to Perfs" value={showWhen(flReady, flReq, 1)} unit="BBL" />
          <ResultTile
            label="Flush Variance (Over/Under)"
            value={
              !flVarReady
                ? DASH
                : flVar >= 0
                  ? `+${flVar.toFixed(1)} BBL (Overflush)`
                  : `${flVar.toFixed(1)} BBL (Underflush)`
            }
            emphasize
          />
        </div>
        <div className="flex gap-3">
          <ResultTile label="Sand Height in Casing" value={showWhen(sandReady, sandHeight, 1)} unit="FT" />
          <ResultTile label="Top of Sand / PBTD" value={showWhen(topReady, topOfSand, 1)} unit="FT" emphasize />
        </div>
      </ToolCard>

      <ToolCard tool={WELLBORE_TOOLS.perfDrop} example={exPerf}>
        <div className="grid-3 mb-3">
          <NumField label="Slurry Rate (BPM)" field={pfRate} placeholder="e.g. 65 BPM" />
          <NumField label="Slurry Density (PPG)" field={pfDens} step="0.1" placeholder="e.g. 9.2 ppg" />
          <NumField label="Open Perfs Count (N)" field={pfN} placeholder="e.g. 36 perfs" />
          <NumField label="Perf Hole Diam (IN)" field={pfDiam} step="0.01" placeholder="e.g. 0.42 in" />
          <NumField label="Discharge Coeff (Cd)" field={pfCd} step="0.01" placeholder="e.g. 0.95" />
        </div>
        <ResultTile
          label="Calculated Perf Pressure Drop"
          value={c(pfDropReady, pfDrop)}
          unit="PSI"
          emphasize
          className="tile mb-3"
        />
        <div style={{ background: 'var(--surface)', padding: 12, borderRadius: 10 }}>
          <div className="lbl mb-2">Back-Calculate Open Perfs Count from Measured Drop</div>
          <div className="flex gap-3 items-end">
            <NumField label="Measured Perf Friction (PSI)" field={pfMeas} placeholder="e.g. 400 psi" />
            <ResultTile label="Solved Open Perfs" value={showWhen(solvedNReady, solvedN, 1)} unit="PERFS" emphasize />
          </div>
        </div>
      </ToolCard>

      <ToolCard tool={WELLBORE_TOOLS.stpPredictor} example={exStp}>
        <div className="grid-3 mb-3">
          <NumField label="Target BHP (PSI)" field={stpBhp} placeholder="e.g. 8500 psi" />
          <NumField label="Fluid Density (PPG)" field={stpDens} step="0.1" placeholder="e.g. 8.6 ppg" />
          <NumField label="TVD (FT)" field={stpTvd} placeholder="e.g. 9500 ft" />
          <NumField label="Pipe Friction (PSI)" field={stpPipe} placeholder="e.g. 1420 psi" />
          <NumField label="Perf Friction (PSI)" field={stpPerf} placeholder="e.g. 338 psi" />
        </div>
        <div className="flex gap-3">
          <ResultTile label="Hydrostatic Pressure" value={c(allFilled(stpDens, stpTvd), stpHydro)} unit="PSI" />
          <ResultTile
            label="Calculated Required STP"
            value={c(allFilled(stpBhp, stpDens, stpTvd, stpPipe, stpPerf), stpCalc)}
            unit="PSI"
            emphasize
          />
        </div>
      </ToolCard>

      <ToolCard tool={WELLBORE_TOOLS.wellParams} example={exWell}>
        <div className="grid-2 mb-3">
          <NumField label="TVD (FT)" field={wbTvd} placeholder="e.g. 9500 ft" />
          <NumField label="Perf Depth (FT)" field={wbPerf} placeholder="e.g. 10500 ft" />
          <NumField label="Water Density (PPG)" field={wbDens} step="0.01" />
          <NumField label="Casing ID (IN)" field={wbId} step="0.001" placeholder="e.g. 4.778 in" />
        </div>
        <div>
          <label className="lbl">Tubular</label>
          <select
            className="field"
            value={wbTubular}
            onChange={(e) => onTubularSelect(e.target.value)}
          >
            <option value="">Select tubular…</option>
            {TUBULAR_DATA.map((t) => (
              <option key={t.type} value={t.type}>
                {t.type} — {t.factor.toFixed(4)} gal/ft (ID {t.id})
              </option>
            ))}
          </select>
        </div>
      </ToolCard>

      <ToolCard tool={WELLBORE_TOOLS.wellVolumetrics} example={exWell}>
        <div className="flex gap-3 mb-3">
          <ResultTile label="Hydrostatic" value={c(allFilled(wbDens, wbTvd), wbHydro)} unit="PSI" emphasize />
        </div>
        <div className="brand-card flex justify-between items-center">
          <div>
            <div className="lbl" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Total Wellbore Capacity
            </div>
            <div className="font-display" style={{ fontSize: 36, fontWeight: 900, color: '#fff' }}>
              {showWhen(allFilled(wbPerf, wbId), wbFlush)}
            </div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>
              Calculated from casing ID to perfs
            </div>
          </div>
          <div className="text-right">
            <div
              style={{
                fontSize: 10,
                fontWeight: 800,
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.6)',
              }}
            >
              Tubular Factor
            </div>
            <div
              className="font-display"
              style={{ fontSize: 20, fontWeight: 900, color: 'rgba(255,255,255,0.8)' }}
            >
              {tub ? tub.factor.toFixed(4) : DASH}
            </div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>GAL/FT</div>
          </div>
        </div>
      </ToolCard>

      <ToolCard tool={WELLBORE_TOOLS.friction} example={exFriction}>
        <div className="grid-2 mb-3">
          <NumField label="Slurry Rate (BPM)" field={frRate} placeholder="e.g. 65 BPM" />
          <NumField label="Slurry Density (PPG)" field={frDens} step="0.1" placeholder="e.g. 9.2 ppg" />
          <NumField label="Perf Depth (FT)" field={frDepth} placeholder="e.g. 10500 ft" />
          <NumField label="Casing ID (IN)" field={frId} step="0.001" placeholder="e.g. 4.778 in" />
          <NumField label="Pipe Friction Coeff (f_pipe)" field={frFPipe} step="0.00001" placeholder="e.g. 0.00018" />
          <NumField label="Perf Friction Coeff (f_perf)" field={frFPerf} step="0.01" placeholder="e.g. 0.08" />
        </div>
        <div className="grid-3 gap-2 mb-3">
          <ResultTile label="Pipe Friction" value={c(frPipeReady, pipeFrict)} unit="PSI" />
          <ResultTile label="Perf Friction" value={c(frPerfReady, perfFrict)} unit="PSI" />
          <ResultTile
            label="Total Friction"
            value={c(frPipeReady && frPerfReady, totalFrict)}
            unit="PSI"
            emphasize
          />
        </div>
        <div style={{ background: 'var(--surface)', padding: 12, borderRadius: 10 }}>
          <div className="lbl mb-2">Back-Calculate Pipe Friction Coefficient (f_pipe)</div>
          <div className="flex gap-3 items-end">
            <NumField label="Measured Pipe Friction (PSI)" field={frMeasPipe} placeholder="e.g. 1500 psi" />
            <ResultTile label="Solved f_pipe" value={showWhen(solvedFPipeReady, solvedFPipe, 6)} emphasize />
          </div>
        </div>
      </ToolCard>

      <ToolCard tool={WELLBORE_TOOLS.wellControl} example={exControl}>
        <div className="grid-3 mb-3">
          <NumField label="Formation Pressure (PSI)" field={wcForm} placeholder="e.g. 5200 psi" />
          <NumField label="TVD (FT)" field={wcTvd} placeholder="e.g. 9500 ft" />
          <NumField label="Frac Gradient (PSI/FT)" field={wcGrad} step="0.01" placeholder="e.g. 0.75 psi/ft" />
        </div>
        <div className="grid-3 gap-2">
          <ResultTile label="Kill Mud Weight" value={showWhen(allFilled(wcForm, wcTvd), killMud)} unit="PPG" emphasize />
          <ResultTile label="Fracture Pressure" value={c(allFilled(wcGrad, wcTvd), fracPress)} unit="PSI" />
          <ResultTile label="Required ISIP" value={c(allFilled(wcGrad, wcTvd), reqIsip)} unit="PSI" />
        </div>
      </ToolCard>

      <ToolCard tool={WELLBORE_TOOLS.bhp} example={exBhp}>
        <div className="flex gap-3 mb-3">
          <NumField label="Treating PSI" field={wbTreat} placeholder="e.g. 6500 psi" />
          <NumField label="Friction Loss (PSI)" field={wbFrict} placeholder="e.g. 1500 psi" />
        </div>
        <ResultTile
          label="BHP (PSI)"
          value={c(allFilled(wbTreat, wbFrict, wbDens, wbTvd), wbBhp)}
          emphasize
          className="tile"
        />
      </ToolCard>

      <ToolCard tool={WELLBORE_TOOLS.fracGradient} example={exFrac}>
        <div className="grid-2 mb-3">
          <NumField label="ISIP (PSI)" field={fgIsip} placeholder="e.g. 6500 psi" />
          <NumField label="TVD (FT)" field={fgTvd} placeholder="e.g. 9500 ft" />
          <NumField label="Fluid Density (PPG)" field={fgDens} step="0.1" placeholder="e.g. 8.6 ppg" />
          <NumField label="Closure Stress (PSI)" field={fgClosure} placeholder="e.g. 5800 psi" />
        </div>
        <div className="flex gap-3">
          <ResultTile label="Frac Gradient" value={showWhen(allFilled(fgIsip, fgTvd), fgGrad)} unit="PSI/FT" emphasize />
          <ResultTile
            label="Net Pressure"
            value={c(allFilled(fgIsip, fgDens, fgTvd, fgClosure), fgNet)}
            unit="PSI"
          />
        </div>
      </ToolCard>

      <ToolCard tool={WELLBORE_TOOLS.proppantLeft} example={exProp}>
        <div className="grid-2 mb-3">
          <NumField label="Slurry Volume (BBL)" field={plSlurry} placeholder="e.g. 1200 BBL" />
          <NumField label="Prop Conc (PPG)" field={plConc} step="0.5" placeholder="e.g. 3 ppg" />
          <NumField label="Sand SG" field={plSg} step="0.05" placeholder="e.g. 2.65" />
        </div>
        <ResultTile
          label="Proppant Left in Wellbore"
          value={c(propLeftReady, propLeft)}
          unit="LBS"
          emphasize
          className="tile"
        />
      </ToolCard>
    </ToolSection>
  );
}
