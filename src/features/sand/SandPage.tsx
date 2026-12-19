import { useMemo, useState, useEffect } from 'react';
import { useCalcState } from '../../context/CalcStateContext';
import { ToolCard } from '../../components/tools/ToolCard';
import { ToolSection } from '../../components/tools/ToolSection';
import { LinkBadge, NumField, ResultTile } from '../../components/ui/NumField';
import { useExample } from '../../hooks/useExample';
import { useStageChoice, useStageField } from '../../hooks/useStageField';
import { numFromRaw, useNum, type NumInput } from '../../hooks/useNum';
import { DASH, allFilled, fmtInt, fmtNum, safeDiv, showWhen } from '../../lib/numeric';
import { PROPPANT_DATA } from '../shared/fieldData';
import { APP_STATE_KEY } from '../../lib/constants';
import { SAND_CATEGORIES, SAND_TOOLS } from './tools';

const TAB = 'sand';
const WATER_DENS = 8.33;

// Numeric values are kept as raw strings so empty stays distinct from 0.
type Inv = { id: number; name: string; designLbs: string; consumed: string; color: string };
type Stage = { id: number; name: string; totalDesignLbs: string; inv: Inv[] };

const toRaw = (v: unknown): string => {
  if (typeof v === 'string') return v;
  return typeof v === 'number' && Number.isFinite(v) && v !== 0 ? String(v) : '';
};

function loadStages(): { stages: Stage[]; stageIdx: number } {
  try {
    const raw = localStorage.getItem(APP_STATE_KEY);
    if (!raw) throw new Error('none');
    const d = JSON.parse(raw);
    if (Array.isArray(d.stages) && d.stages.length) {
      const stages: Stage[] = d.stages.map((s: Stage) => ({
        ...s,
        totalDesignLbs: toRaw(s.totalDesignLbs),
        inv: (s.inv || []).map((i) => ({
          ...i,
          designLbs: toRaw(i.designLbs),
          consumed: toRaw(i.consumed),
        })),
      }));
      return { stages, stageIdx: d.stageIdx || 0 };
    }
  } catch { /* */ }
  return {
    stages: [{ id: 1, name: 'Stage 1', totalDesignLbs: '', inv: [] }],
    stageIdx: 0,
  };
}

function persistStages(stages: Stage[], stageIdx: number) {
  try {
    const raw = localStorage.getItem(APP_STATE_KEY);
    const d = raw ? JSON.parse(raw) : {};
    d.stages = stages;
    d.stageIdx = stageIdx;
    localStorage.setItem(APP_STATE_KEY, JSON.stringify(d));
  } catch { /* */ }
}

/** NumInput view over a raw string held in row state. */
function rowField(raw: string, set: (v: string) => void): NumInput {
  return { raw, set, setSample: set, clear: () => set(''), ...numFromRaw(raw) };
}

export function SandPage() {
  const initial = loadStages();
  const [stages, setStages] = useState(initial.stages);
  const [stageIdx, setStageIdx] = useState(Math.min(initial.stageIdx, initial.stages.length - 1));

  const bulkMass = useNum();
  const bulkVol = useNum();
  const snClean = useStageField('stageCleanVol');
  const snPpg = useStageField('ppa');
  const ppa = useStageField('ppa');
  const sg = useStageField('propSg');
  const propType = useStageChoice('propType');
  const pcSlurry = useStageField('slurryRate');
  const pcClean = useStageField('cleanRate');
  const pcSg1 = useStageField('propSg');
  const pcCarrier = useNum('', { fallback: WATER_DENS });
  const pcMeasured = useNum();
  const pcSg2 = useStageField('propSg');
  const rStart = useNum();
  const rEnd = useNum();
  const rVol = useNum();
  const raOldTotal = useNum();
  const raStart = useNum();
  const raOldMax = useNum();
  const raNewMax = useNum();
  const augR = useNum();
  const shaftR = useNum();
  const pitch = useNum();
  const bulk = useNum();
  const pprOld = useStageField('augerPpr');
  const pprActual = useNum();
  const pprDesign = useNum();
  const arRate = useStageField('cleanRate');
  const arPpg = useStageField('ppa');
  const arPpr = useStageField('augerPpr');
  const maTotal = useNum();
  const maCount = useNum('', { min: 1, max: 50 });
  const maThresh = useNum();
  const jpSlurry = useNum();
  const jpClean = useNum();
  const jpChem = useNum();
  const jpSg = useStageField('propSg');

  const exBulk = useExample([
    [bulkMass, '91'],
    [bulkVol, '1'],
  ]);
  const exSn = useExample([
    [snClean, '5000'],
    [snPpg, '2'],
  ]);
  const exAvf = useExample(
    [
      [ppa, '2'],
      [sg, '2.65'],
    ],
    () => propType.setSample('Natural Brown Sand'),
  );
  const exPc = useExample([
    [pcSlurry, '80'],
    [pcClean, '70'],
    [pcSg1, '2.65'],
    [pcCarrier, '8.33'],
    [pcMeasured, '9.5'],
    [pcSg2, '2.65'],
  ]);
  const exRamp = useExample([
    [rStart, '0.5'],
    [rEnd, '2.5'],
    [rVol, '1000'],
    [raOldTotal, '1000'],
    [raStart, '0.25'],
    [raOldMax, '3'],
    [raNewMax, '2'],
  ]);
  const exAuger = useExample([
    [augR, '6'],
    [shaftR, '1'],
    [pitch, '10.5'],
    [bulk, '91'],
  ]);
  const exRecal = useExample([
    [pprOld, '28.4876'],
    [pprActual, '100000'],
    [pprDesign, '95000'],
  ]);
  const exRpm = useExample([
    [arRate, '80'],
    [arPpg, '2'],
    [arPpr, '28.4876'],
  ]);
  const exMulti = useExample([
    [maTotal, '120'],
    [maCount, '3'],
    [maThresh, '50'],
  ]);
  const exJp = useExample([
    [jpSlurry, '50000'],
    [jpClean, '40000'],
    [jpChem, '500'],
    [jpSg, '2.65'],
  ]);

  useEffect(() => {
    persistStages(stages, stageIdx);
  }, [stages, stageIdx]);

  const st = stages[stageIdx] || stages[0];
  const invConsumed = (st?.inv || []).map((i) => numFromRaw(i.consumed));
  const stageActual = invConsumed.reduce((s, c) => s + c.num, 0);
  const stageActualReady = invConsumed.some((c) => c.filled);

  const bulkReady = allFilled(bulkMass, bulkVol) && bulkVol.num > 0;
  const bulkRes = bulkMass.num / bulkVol.num;

  const snReady = allFilled(snClean, snPpg);
  const snLbs = snClean.num * 42 * snPpg.num;
  const snBack = safeDiv(snLbs / 42, snPpg.num);

  const sgReady = sg.filled && sg.num > 0;
  const avfReady = sgReady;
  const avfVal = 1 / (WATER_DENS * sg.num);
  const avfPpaReady = sgReady && ppa.filled;
  const cfr = 1 / (ppa.num / (sg.num * WATER_DENS) + 1);
  const propYield = ppa.num * avfVal + 1;
  const slurryDens = WATER_DENS + ppa.num / (ppa.num / (sg.num * WATER_DENS) + 1);

  const pc1Ready = allFilled(pcSlurry, pcClean, pcSg1) && pcClean.num > 0;
  let ppa1 = 0;
  if (pcClean.num > 0 && pcSlurry.num >= pcClean.num) {
    ppa1 = (pcSlurry.num / pcClean.num - 1) * 8.33 * pcSg1.num;
  }
  const pc2Ready = allFilled(pcCarrier, pcMeasured, pcSg2);
  let ppa2 = 0;
  const solidDens = pcSg2.num * 8.33;
  if (pcMeasured.num > pcCarrier.num && pcMeasured.num < solidDens) {
    ppa2 = (pcMeasured.num - pcCarrier.num) / (1 - pcMeasured.num / solidDens);
  }

  const rAvgReady = allFilled(rStart, rEnd);
  const rAvg = (rStart.num + rEnd.num) / 2;
  const rReady = allFilled(rStart, rEnd, rVol);
  const rTotal = rAvg * rVol.num * 42;
  const raFilled = allFilled(raOldTotal, raStart, raOldMax, raNewMax);
  const raValid =
    raFilled &&
    raOldTotal.num > 0 &&
    raOldMax.num > raStart.num &&
    raNewMax.num > raStart.num;
  const raRatio = raValid ? (raNewMax.num - raStart.num) / (raOldMax.num - raStart.num) : null;
  const raNewTotal = raRatio !== null ? raOldTotal.num * raRatio : null;
  const raSand =
    raNewTotal !== null ? ((raStart.num + raNewMax.num) / 2) * raNewTotal * 42 : null;

  const ppr = (1.41 * (augR.num ** 2 - shaftR.num ** 2) * pitch.num * bulk.num) / 1728;
  const pprValid = allFilled(augR, shaftR, pitch, bulk) && ppr > 0;

  // Publish the Auger Dimensions PPR to the shared stage (never sample data).
  const { setAugerPpr } = useCalcState();
  const publish = pprValid && !exAuger.active;
  useEffect(() => {
    if (publish) setAugerPpr(Number(ppr.toFixed(3)));
  }, [publish, ppr, setAugerPpr]);

  const recalReady = allFilled(pprOld, pprActual, pprDesign) && pprDesign.num > 0;
  const pprNew = pprOld.num * (pprActual.num / pprDesign.num);

  const arReady = allFilled(arRate, arPpg, arPpr) && arPpr.num > 0;
  const totalRpm = (arRate.num * arPpg.num * 42) / arPpr.num;
  const ppm = totalRpm * arPpr.num;

  const setMaTotal = maTotal.set;
  useEffect(() => {
    if (arReady) setMaTotal(String(Number(totalRpm.toFixed(3))));
  }, [arReady, totalRpm, setMaTotal]);

  const maReady = allFilled(maTotal, maCount, maThresh);
  const maN = Math.max(1, Math.round(maCount.num));
  const isOver = maTotal.num > maThresh.num * maN;
  const augerRpms = useMemo(() => {
    if (!maReady) return [];
    if (isOver) return Array(maN).fill(maTotal.num / maN);
    const out: number[] = [];
    let rem = maTotal.num;
    for (let i = 0; i < maN; i++) {
      const take = Math.min(rem, maThresh.num);
      out.push(take);
      rem -= take;
    }
    return out;
  }, [maReady, maTotal.num, maN, maThresh.num, isOver]);

  const jpReady = allFilled(jpSlurry, jpClean, jpChem) && jpSg.filled && jpSg.num > 0;
  const jpAvf = 1 / (WATER_DENS * jpSg.num);
  const jpTotal = (jpSlurry.num - jpClean.num - jpChem.num) / jpAvf;

  const updateStage = (patch: Partial<Stage>) => {
    setStages((prev) =>
      prev.map((s, i) => (i === stageIdx ? { ...s, ...patch } : s)),
    );
  };

  const pickProppant = (type: string) => {
    propType.set(type);
    const item = PROPPANT_DATA.find((p) => p.type === type);
    if (item) sg.set(String(item.sg));
  };

  return (
    <ToolSection
      tab={TAB}
      title="SAND CALCULATIONS"
      subtitle="SAND FUNDAMENTALS"
      categories={SAND_CATEGORIES}
    >
      <ToolCard tool={SAND_TOOLS.fundamentals}>
        <div className="grid-2 gap-2 mb-2">
          {[
            ['Specific Gravity (SG)', 'SG = Sand Density / Water Density'],
            ['Abs. Volume Factor (AVF)', 'AVF = 1 / (8.33 × SG)', 'Nat. Sand (SG 2.65): 0.0453 gal/lb'],
            ['Slurry Yield', 'Yield = (PPA × AVF) + 1', 'Gal slurry / Gal clean fluid'],
            ['Standard Source Water', '8.33 - 8.35 lbs/gal', 'Metric AVF = 0.00037736 m³/kg'],
          ].map(([t, f, n]) => (
            <div key={t} className="surface-card">
              <div className="lbl">{t}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--brand)' }}>{f}</div>
              {n ? <div style={{ fontSize: 10, color: 'var(--text2)', marginTop: 2 }}>{n}</div> : null}
            </div>
          ))}
        </div>
      </ToolCard>

      <ToolCard tool={SAND_TOOLS.bulkDensity} example={exBulk}>
        <div className="flex gap-3 mb-3">
          <NumField label="Measured Mass (LBS)" field={bulkMass} placeholder="e.g. 91 lbs" />
          <NumField label="Measured Volume (FT³)" field={bulkVol} step="0.1" placeholder="e.g. 1 ft³" />
        </div>
        <ResultTile label="Calculated Bulk Density" value={showWhen(bulkReady, bulkRes, 2)} unit="LBS/FT³" emphasize className="tile mb-3" />
        <div className="lbl mb-2" style={{ fontSize: 11 }}>Standard Proppant Bulk Densities & SG</div>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ textAlign: 'left' }}>Proppant / Material Type</th>
                <th className="tbl-right">Bulk Density (lbs/ft³)</th>
                <th className="tbl-right">Specific Gravity (SG)</th>
              </tr>
            </thead>
            <tbody>
              {PROPPANT_DATA.map((p) => (
                <tr key={p.type}>
                  <td style={{ fontWeight: 600 }}>{p.type}</td>
                  <td className="tbl-right" style={{ fontWeight: 700, color: 'var(--brand)' }}>{p.bulk}</td>
                  <td className="tbl-right" style={{ fontFamily: 'monospace' }}>{p.sg.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ToolCard>

      <ToolCard
        tool={SAND_TOOLS.stages}
        badge={
          <button type="button" className="btn btn-brand" style={{ fontSize: 12, padding: '7px 14px' }}
            onClick={() => {
              const n = stages.length + 1;
              setStages((s) => [...s, { id: Date.now(), name: `Stage ${n}`, totalDesignLbs: '', inv: [] }]);
              setStageIdx(stages.length);
            }}>+ Add Stage</button>
        }
      >
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', marginBottom: 12 }}>
          {stages.map((s, i) => (
            <button key={s.id} type="button" className={`tab-btn${i === stageIdx ? ' active' : ''}`} style={{ fontSize: 13 }}
              onClick={() => setStageIdx(i)}>{s.name}</button>
          ))}
        </div>
        {st && (
          <div className="card-sm mb-3">
            <div className="flex items-center gap-2 mb-3">
              <input type="text" className="field" value={st.name}
                onChange={(e) => updateStage({ name: e.target.value })} aria-label="Stage name" />
              {stages.length > 1 && (
                <button type="button" className="btn-danger" onClick={() => {
                  setStages((prev) => prev.filter((_, i) => i !== stageIdx));
                  setStageIdx((i) => Math.max(0, Math.min(i, stages.length - 2)));
                }}>✕</button>
              )}
            </div>
            <div className="flex gap-3">
              <NumField label="Total Design (LBS)"
                field={rowField(st.totalDesignLbs, (v) => updateStage({ totalDesignLbs: v }))}
                placeholder="e.g. 250000 lbs" />
              <ResultTile label="Total Actual" value={stageActualReady ? fmtInt(stageActual) : DASH} unit="LBS" emphasize />
            </div>
            <div className="flex justify-between items-center mt-3 mb-2">
              <div className="lbl" style={{ margin: 0 }}>Inventory Matrix</div>
              <button type="button" className="btn btn-brand" style={{ fontSize: 12, padding: '7px 14px' }}
                onClick={() => {
                  const cols = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6'];
                  updateStage({
                    inv: [...st.inv, {
                      id: Date.now(), name: 'NEW SAND', designLbs: '', consumed: '',
                      color: cols[st.inv.length % cols.length],
                    }],
                  });
                }}>+ Add</button>
            </div>
            {st.inv.length === 0 ? (
              <div style={{ color: 'var(--text2)', textAlign: 'center', padding: 16, fontSize: 13 }}>No sand types yet.</div>
            ) : st.inv.map((item, ti) => {
              const design = numFromRaw(item.designLbs);
              const consumed = numFromRaw(item.consumed);
              const pctReady = design.filled && design.num > 0;
              const pct = pctReady ? Math.min((consumed.num / design.num) * 100, 100) : 0;
              const rem = Math.max(0, design.num - consumed.num);
              const setInv = (patch: Partial<Inv>) => {
                updateStage({ inv: st.inv.map((x, i) => (i === ti ? { ...x, ...patch } : x)) });
              };
              return (
                <div key={item.id} className="card-sm mb-3">
                  <div className="flex items-center gap-2 mb-3">
                    <input type="color" value={item.color} onChange={(e) => setInv({ color: e.target.value })} />
                    <input type="text" className="field" value={item.name} onChange={(e) => setInv({ name: e.target.value })} />
                    <button type="button" className="btn-danger" onClick={() => {
                      updateStage({ inv: st.inv.filter((_, i) => i !== ti) });
                    }}>✕</button>
                  </div>
                  <div className="flex gap-2 mb-3">
                    <NumField label="Design Limit (LBS)"
                      field={rowField(item.designLbs, (v) => setInv({ designLbs: v }))}
                      placeholder="e.g. 100000 lbs" />
                    <NumField label="Actual Load (LBS)"
                      field={rowField(item.consumed, (v) => setInv({ consumed: v }))}
                      placeholder="e.g. 85000 lbs" />
                  </div>
                  <div className="prog-track mb-1">
                    <div className="prog-fill" style={{ width: `${pct}%`, background: item.color }} />
                  </div>
                  <div className="flex justify-between" style={{ fontSize: 10, color: 'var(--text2)', fontWeight: 600 }}>
                    <span>{pctReady ? `${Math.round(pct)}%` : DASH} consumed</span>
                    <span>{design.filled ? fmtInt(rem) : DASH} LBS remaining</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </ToolCard>

      <ToolCard tool={SAND_TOOLS.sandNeeded} example={exSn}>
        <div className="grid-2 mb-3">
          <NumField label="Clean Volume (BBL)" field={snClean} placeholder="e.g. 5000 BBL" className="" />
          <NumField label="Concentration (PPG)" field={snPpg} step="0.5" placeholder="e.g. 2 PPG" className="" />
        </div>
        <div className="flex gap-3">
          <ResultTile label="Sand Needed" value={snReady ? fmtInt(snLbs) : DASH} unit="LBS" emphasize />
          <ResultTile label="Clean Vol from Sand" value={snReady ? fmtInt(snBack) : DASH} unit="BBL" />
        </div>
      </ToolCard>

      <ToolCard tool={SAND_TOOLS.avf} example={exAvf}>
        <div className="mb-3">
          <div className="field-label-row">
            <label className="lbl" htmlFor="sand-prop-type">Proppant Type</label>
            <LinkBadge link={propType.link} />
          </div>
          <select
            id="sand-prop-type"
            className="field"
            value={propType.value}
            onChange={(e) => pickProppant(e.target.value)}
          >
            <option value="">Select proppant type</option>
            {PROPPANT_DATA.map((p) => (
              <option key={p.type} value={p.type}>
                {p.type} (SG {p.sg.toFixed(2)})
              </option>
            ))}
          </select>
        </div>
        <div className="grid-2 mb-3">
          <NumField label="PPA (PPG)" field={ppa} step="0.5" placeholder="e.g. 2 PPG" className="" />
          <NumField label="Sand SG" field={sg} step="0.05" placeholder="e.g. 2.65" className="" />
        </div>
        <div className="grid-2 gap-2">
          <ResultTile label="AVF" value={showWhen(avfReady, avfVal, 4)} className="tile" />
          <ResultTile label="CFR" value={showWhen(avfPpaReady, cfr, 3)} className="tile" />
          <ResultTile label="Yield" value={showWhen(avfPpaReady, propYield, 3)} className="tile" />
          <ResultTile label="Slurry Dens (PPG)" value={showWhen(avfPpaReady, slurryDens, 2)} emphasize className="tile" />
        </div>
      </ToolCard>

      <ToolCard tool={SAND_TOOLS.ppaCalc} example={exPc}>
        <div className="lbl mb-2">Method 1 — Pump Rates</div>
        <div className="grid-3 mb-3">
          <NumField label="Slurry Rate (BPM)" field={pcSlurry} placeholder="e.g. 80 BPM" className="" />
          <NumField label="Clean Rate (BPM)" field={pcClean} placeholder="e.g. 70 BPM" className="" />
          <NumField label="SG of Prop" field={pcSg1} step="0.05" placeholder="e.g. 2.65" className="" />
        </div>
        <ResultTile label="PPA" value={showWhen(pc1Ready, ppa1, 2)} emphasize className="tile mb-3" />
        <div className="lbl mb-2">Method 2 — Measured Density</div>
        <div className="grid-3 mb-3">
          <NumField label="Carrier Density" field={pcCarrier} step="0.01" className="" />
          <NumField label="Measured Density" field={pcMeasured} step="0.01" placeholder="e.g. 9.5 ppg" className="" />
          <NumField label="SG of Prop" field={pcSg2} step="0.05" placeholder="e.g. 2.65" className="" />
        </div>
        <ResultTile label="PPA" value={showWhen(pc2Ready, ppa2, 2)} emphasize className="tile" />
      </ToolCard>

      <ToolCard tool={SAND_TOOLS.ramp} example={exRamp}>
        <div className="lbl mb-2">Sand Ramp</div>
        <div className="grid-3 mb-3">
          <NumField label="Start PPA" field={rStart} step="0.1" placeholder="e.g. 0.5 PPA" className="" />
          <NumField label="End PPA" field={rEnd} step="0.1" placeholder="e.g. 2.5 PPA" className="" />
          <NumField label="Clean Volume (BBL)" field={rVol} placeholder="e.g. 1000 BBL" className="" />
        </div>
        <div className="flex gap-3">
          <ResultTile label="Avg PPA" value={showWhen(rAvgReady, rAvg, 2)} />
          <ResultTile label="Total Sand" value={rReady ? fmtInt(rTotal) : DASH} unit="LBS" emphasize />
        </div>
        <div className="divider" />
        <div className="lbl mb-2">Sand Ramp Adjustment</div>
        <div className="grid-2 mb-3">
          <NumField label="Old Ramp Clean Volume (BBL)" field={raOldTotal} placeholder="e.g. 1000 BBL" className="" />
          <NumField label="Starting Conc (PPA)" field={raStart} step="0.05" placeholder="e.g. 0.25 PPA" className="" />
          <NumField label="Old Max Conc (PPA)" field={raOldMax} step="0.1" placeholder="e.g. 3 PPA" className="" />
          <NumField label="New Max Conc (PPA)" field={raNewMax} step="0.1" placeholder="e.g. 2 PPA" className="" />
        </div>
        {raFilled && !raValid ? (
          <div className="lbl mb-3">Enter a positive ramp total, and old and new max conc above the starting conc.</div>
        ) : null}
        <div className="flex gap-3 mb-3">
          <ResultTile label="Volume Ratio" value={raRatio !== null ? `${(raRatio * 100).toFixed(1)}%` : DASH} />
          <ResultTile label="New Ramp Total" value={raNewTotal !== null ? fmtNum(raNewTotal, 1) : DASH} unit="BBL" emphasize />
        </div>
        <ResultTile label="Estimated Total Sand" value={raSand !== null ? fmtInt(raSand) : DASH} unit="LBS" emphasize className="tile" />
        <div className="lbl mt-3">Sand estimate assumes a linear ramp and clean volume.</div>
      </ToolCard>

      <ToolCard tool={SAND_TOOLS.pprAuger} example={exAuger}>
        <div className="grid-2 mb-3">
          <NumField label="Auger Radius (IN)" field={augR} step="0.1" placeholder="e.g. 6 in" className="" />
          <NumField label="Shaft Radius (IN)" field={shaftR} step="0.1" placeholder="e.g. 1 in" className="" />
          <NumField label="Pitch (IN)" field={pitch} step="0.1" placeholder="e.g. 10.5 in" className="" />
          <NumField label="Bulk Density (LBS/FT³)" field={bulk} placeholder="e.g. 91 lbs/ft³" className="" />
        </div>
        <ResultTile label="PPR" value={showWhen(pprValid, ppr, 3)} unit="LBS/REV" emphasize className="tile" />
      </ToolCard>

      <ToolCard tool={SAND_TOOLS.pprRecal} example={exRecal}>
        <div className="grid-3 mb-3">
          <NumField label="Old PPR" field={pprOld} step="0.001" placeholder="e.g. 28.488 lb/rev" className="" />
          <NumField label="Actual Total Pumped (LBS)" field={pprActual} placeholder="e.g. 100000 lbs" className="" />
          <NumField label="Design Total Pumped (LBS)" field={pprDesign} placeholder="e.g. 95000 lbs" className="" />
        </div>
        <ResultTile label="New PPR" value={showWhen(recalReady, pprNew, 3)} emphasize className="tile" />
      </ToolCard>

      <ToolCard tool={SAND_TOOLS.augerRpm} example={exRpm}>
        <div className="grid-3 mb-3">
          <NumField label="Clean Rate (BPM)" field={arRate} placeholder="e.g. 80 BPM" className="" />
          <NumField label="PPG / PPA" field={arPpg} step="0.1" placeholder="e.g. 2 PPG" className="" />
          <NumField label="PPR (LBS/REV)" field={arPpr} step="0.001" placeholder="e.g. 28.488 lb/rev" className="" />
        </div>
        <div className="grid-3 gap-2">
          <ResultTile label="Total Auger RPM" value={showWhen(arReady, totalRpm, 3)} emphasize className="tile" />
          <ResultTile label="PPM" value={showWhen(arReady, ppm, 3)} unit="LBS/MIN" className="tile" />
          <ResultTile label="PPT" value={showWhen(arPpg.filled, arPpg.num * 1000, 3)} className="tile" />
        </div>
      </ToolCard>

      <ToolCard tool={SAND_TOOLS.multiAuger} example={exMulti}>
        <div className="grid-3 mb-3">
          <NumField label="Total Prop RPM" field={maTotal} placeholder="e.g. 120 RPM" className="" />
          <NumField label="# Augers" field={maCount} step="1" placeholder="e.g. 3" className="" />
          <NumField label="RPM Threshold / Auger" field={maThresh} placeholder="e.g. 50 RPM" className="" />
        </div>
        <div className="grid-3 gap-2">
          {maReady ? augerRpms.map((rpm, i) => (
            <ResultTile key={i} label={`Auger ${i + 1} RPM ${isOver ? '(Equal Run)' : `(P${i + 1})`}`}
              value={fmtNum(rpm, 3)} unit="RPM" emphasize className="tile" />
          )) : (
            <ResultTile label="Auger RPM" value={DASH} unit="RPM" emphasize className="tile" />
          )}
        </div>
      </ToolCard>

      <ToolCard tool={SAND_TOOLS.jobProp} example={exJp}
        formula="Job Prop Total (lbs) = (Slurry Cum − Clean Cum − All Chem Totals) / Prop AVF">
        <div className="grid-3 mb-3">
          <NumField label="Slurry Cum (GAL)" field={jpSlurry} placeholder="e.g. 50000 gal" className="" />
          <NumField label="Clean Cum (GAL)" field={jpClean} placeholder="e.g. 40000 gal" className="" />
          <NumField label="All Chem Totals (GAL)" field={jpChem} placeholder="e.g. 500 gal" className="" />
        </div>
        <div className="mb-3">
          <NumField label="Sand SG" field={jpSg} step="0.05" placeholder="e.g. 2.65" className="" />
        </div>
        <ResultTile label="Job Prop Total" value={jpReady ? fmtInt(jpTotal) : DASH} unit="LBS" emphasize className="tile" />
        <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 8 }}>
          AVF from Sand SG: {showWhen(jpSg.filled && jpSg.num > 0, jpAvf, 4)} gal/lb
        </div>
      </ToolCard>
    </ToolSection>
  );
}
