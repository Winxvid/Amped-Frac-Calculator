import { useId, useState } from 'react';
import { F, diluteHcl, hclDensityFromPct, hclPctFromDensity } from '../../lib/formulas';
import { ToolCard } from '../../components/tools/ToolCard';
import { ToolSection, ToolBlock } from '../../components/tools/ToolSection';
import { LinkBadge, NumField, ResultTile } from '../../components/ui/NumField';
import { TOTE_TYPES, HCL_TABLE, toteFactor } from '../shared/fieldData';
import { useNum, numFromRaw, type LinkState, type NumInput } from '../../hooks/useNum';
import { useStageField, useStageChoice } from '../../hooks/useStageField';
import { useExample, type ExampleControl } from '../../hooks/useExample';
import {
  DASH,
  allFilled,
  fmtInt,
  fmtNum,
  resolveNum,
  safeDiv,
  showWhen,
  type NumOpts,
} from '../../lib/numeric';
import { CHEM_CATEGORIES, CHEM_TOOLS } from './tools';
import { TankStrapLookupCard } from './TankStrapLookup';

const TAB = 'chem';

const CH_COLORS = [
  '#10B981',
  '#3B82F6',
  '#EF4444',
  '#F59E0B',
  '#8B5CF6',
  '#EC4899',
  '#6366F1',
  '#06B6D4',
  '#14B8A6',
  '#F97316',
];

type ChemChannel = {
  id: string;
  name: string;
  color: string;
  gpt: string;
  fine: string;
};

type MultiToteRow = {
  id: string;
  strap: string;
  bottoms: string;
  tote: string;
};

const MULTI_TOTE_SAMPLE: Omit<MultiToteRow, 'id'>[] = [
  { strap: '48', bottoms: '0', tote: TOTE_TYPES[0].label },
  { strap: '36', bottoms: '2', tote: TOTE_TYPES[1].label },
];

const hclDensFromPct = hclDensityFromPct;
const hclPctFromDens = hclPctFromDensity;

/** Numeric input for dynamic rows whose value is held as a raw string. */
function RowNumField({
  label,
  raw,
  onChange,
  opts,
  step = 'any',
  placeholder,
  className = '',
}: {
  label: string;
  raw: string;
  onChange: (v: string) => void;
  opts?: NumOpts;
  step?: string | number;
  placeholder?: string;
  className?: string;
}) {
  const id = useId();
  const { error } = numFromRaw(raw, opts);
  return (
    <div className={className}>
      <label className="lbl" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        className={`field${error ? ' field-invalid' : ''}`}
        value={raw}
        step={step}
        placeholder={placeholder ?? 'e.g. 0'}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        onChange={(e) => onChange(e.target.value)}
      />
      {error ? (
        <div id={`${id}-err`} className="field-error" role="alert">
          {error}
        </div>
      ) : null}
    </div>
  );
}

function ToteSelect({
  value,
  onChange,
  link,
  className = 'flex-1',
}: {
  value: string;
  onChange: (v: string) => void;
  link?: LinkState;
  className?: string;
}) {
  const id = useId();
  return (
    <div className={className}>
      <div className="field-label-row">
        <label className="lbl" htmlFor={id}>
          Tote Type
        </label>
        <LinkBadge link={link} />
      </div>
      <select
        id={id}
        className="field"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Select tote type</option>
        {TOTE_TYPES.map((t) => (
          <option key={t.label} value={t.label}>
            {t.label} ({t.factor})
          </option>
        ))}
      </select>
    </div>
  );
}

function useCustomExample(
  isSample: boolean,
  load: () => void,
  clear: () => void,
): ExampleControl {
  const [loaded, setLoaded] = useState(false);
  return {
    active: loaded && isSample,
    load: () => {
      load();
      setLoaded(true);
    },
    clear: () => {
      clear();
      setLoaded(false);
    },
  };
}

export function ChemPage() {
  // Batch config
  const cleanRate = useStageField('cleanRate');
  const channelCount = useNum('2', { min: 1, max: 10 });
  const [channels, setChannels] = useState<ChemChannel[]>(() =>
    Array.from({ length: 2 }, (_, i) => ({
      id: `c0_${i}`,
      name: `CHANNEL_${i + 1}`,
      color: CH_COLORS[i % CH_COLORS.length],
      gpt: '',
      fine: '',
    })),
  );

  // Chemical used from straps
  const cuStart = useNum();
  const cuEnd = useNum();

  // Stage variance
  const cvPumped = useNum();
  const cvDesigned = useNum();

  // GPT ↔ GPM
  const ggRate = useNum();
  const ggGpt = useStageField('gpt');

  // HCL density / %
  const hclPct = useNum();
  const hclDens = useNum();

  // Acid dilution
  const adVol = useNum();
  const adRawPct = useNum();
  const adTgtPct = useNum();
  const adDens = useNum();

  // Buffer
  const bufBbl = useNum();
  const bufGpt = useStageField('gpt');

  // Tote volume
  const toteStrap = useNum();
  const tote = useStageChoice('toteType');
  const toteBottoms = useNum();

  // Multi-tote
  const [multiTotes, setMultiTotes] = useState<MultiToteRow[]>([]);

  // Ending strap
  const esClean = useNum();
  const esGpt = useStageField('gpt');
  const esStart = useNum();
  const esTote = useStageChoice('toteType');

  // Tote refill
  const trClean = useStageField('stageCleanVol');
  const trGpt = useStageField('gpt');
  const trFill = useNum();
  const trBot = useNum();
  const trFac = useNum();

  // Chem setpoint back-calc
  const ccGpm = useNum();
  const ccBpm = useNum();
  const ccTotChem = useNum();
  const ccTargetGpt = useNum();

  // GPT ↔ PPT
  const gpGpt = useNum();
  const gpDens = useNum();
  const gpActive = useNum();
  const gpInPpt = useNum();

  // Strap rate
  const srInHr = useNum();
  const srFactor = useNum();
  const srCleanBpm = useStageField('cleanRate');

  // Chem SG
  const csgSg = useNum();
  const csgVol = useNum();
  const csgWaterPpg = useNum('', { fallback: 8.34 });

  // —— Examples ——
  const exBatch = useCustomExample(
    cleanRate.raw === '65' &&
      channels.length > 0 &&
      channels.every((c) => c.gpt === '1' && c.fine === '1'),
    () => {
      cleanRate.setSample('65');
      setChannels((prev) => prev.map((c) => ({ ...c, gpt: '1', fine: '1' })));
    },
    () => {
      cleanRate.setSample('');
      setChannels((prev) => prev.map((c) => ({ ...c, gpt: '', fine: '' })));
    },
  );
  const exChemUsed = useExample([
    [cuStart, '500'],
    [cuEnd, '320'],
  ]);
  const exVariance = useExample([
    [cvPumped, '980'],
    [cvDesigned, '1000'],
  ]);
  const exGptGpm = useExample([
    [ggRate, '65'],
    [ggGpt, '1.5'],
  ]);
  const exHcl = useExample([
    [hclPct, '15'],
    [hclDens, String(Number(hclDensFromPct(15).toFixed(3)))],
  ]);
  const exDilution = useExample([
    [adVol, '1000'],
    [adRawPct, '28'],
    [adTgtPct, '15'],
    [adDens, '9.52'],
  ]);
  const exBuffer = useExample([
    [bufBbl, '500'],
    [bufGpt, '2'],
  ]);
  const exTote = useExample(
    [
      [toteStrap, '48'],
      [toteBottoms, '0'],
    ],
    () => tote.setSample(TOTE_TYPES[0].label),
  );
  const exMulti = useCustomExample(
    multiTotes.length === MULTI_TOTE_SAMPLE.length &&
      multiTotes.every((r, i) => {
        const s = MULTI_TOTE_SAMPLE[i];
        return r.strap === s.strap && r.bottoms === s.bottoms && r.tote === s.tote;
      }),
    () =>
      setMultiTotes(
        MULTI_TOTE_SAMPLE.map((s, i) => ({ ...s, id: `mt${Date.now()}_${i}` })),
      ),
    () => setMultiTotes([]),
  );
  const exEnding = useExample(
    [
      [esClean, '500'],
      [esGpt, '1.5'],
      [esStart, '48'],
    ],
    () => esTote.setSample(TOTE_TYPES[0].label),
  );
  const exRefill = useExample([
    [trClean, '50000'],
    [trGpt, '1.5'],
    [trFill, '44'],
    [trBot, '2'],
    [trFac, '7.45'],
  ]);
  const exBackCalc = useExample([
    [ccGpm, '12'],
    [ccBpm, '60'],
    [ccTotChem, '1500'],
    [ccTargetGpt, '2'],
  ]);
  const exGptPpt = useExample([
    [gpGpt, '1.5'],
    [gpDens, '9.2'],
    [gpActive, '100'],
    [gpInPpt, '20'],
  ]);
  const exStrapRate = useExample([
    [srInHr, '24'],
    [srFactor, '7.45'],
    [srCleanBpm, '65'],
  ]);
  const exChemSg = useExample([
    [csgSg, '1.1'],
    [csgVol, '330'],
    [csgWaterPpg, '8.34'],
  ]);

  // —— Calculations ——
  const channelRows = channels.map((ch) => {
    const gpt = numFromRaw(ch.gpt);
    const fine = numFromRaw(ch.fine);
    const ready = cleanRate.filled && gpt.filled && !fine.error;
    const gpm = ready ? F.gpm(cleanRate.num, gpt.num, fine.num || 1) : NaN;
    return { ch, gpt, fine, ready, gpm };
  });

  const totalGpm = channelRows.reduce((s, r) => (r.ready ? s + r.gpm : s), 0);
  const totalReady = channelRows.some((r) => r.ready);

  const chemUsedReady = allFilled(cuStart, cuEnd);
  const chemUsed = Math.max(0, cuStart.num - cuEnd.num);

  const cvReady = allFilled(cvPumped, cvDesigned) && cvDesigned.num > 0;
  const cvPct = safeDiv(cvPumped.num, cvDesigned.num) * 100;
  const cvDiff = cvPumped.num - cvDesigned.num;
  const cvStatus =
    cvDiff > 0
      ? `Over by ${cvDiff.toFixed(1)} gal`
      : cvDiff < 0
        ? `Under by ${Math.abs(cvDiff).toFixed(1)} gal`
        : 'Exact match';
  const cvStatusColor = !cvReady
    ? 'var(--text2)'
    : cvDiff > 0
      ? 'var(--yellow)'
      : cvDiff < 0
        ? 'var(--brand)'
        : 'var(--blue)';

  const ggReady = allFilled(ggRate, ggGpt);
  const ggGpm = F.gpm(ggRate.num, ggGpt.num);

  const adFilled = allFilled(adVol, adRawPct, adTgtPct, adDens);
  const adResult = adFilled
    ? diluteHcl(adVol.num, adRawPct.num, adTgtPct.num, adDens.num)
    : null;
  const adReady = !!adResult?.ok;
  const adDilute = adResult?.ok ? adResult.finalVolGal : NaN;
  const adWater = adResult?.ok ? adResult.waterGal : NaN;
  const adError = adResult && !adResult.ok ? adResult.error : null;
  const adPctInvalid =
    (adRawPct.filled && (adRawPct.num <= 0 || adRawPct.num > 37)) ||
    (adTgtPct.filled && (adTgtPct.num <= 0 || adTgtPct.num > 37)) ||
    (adRawPct.filled && adTgtPct.filled && adTgtPct.num >= adRawPct.num);

  const bufReady = allFilled(bufBbl, bufGpt);
  const bufferGal = bufBbl.num * 0.042 * bufGpt.num;

  const factor = toteFactor(tote.value);
  const toteTotalReady = toteStrap.filled && factor > 0;
  const toteAccessReady = toteTotalReady && toteBottoms.filled;
  const toteAccessible = Math.max(0, (toteStrap.num - toteBottoms.num) * factor);
  const toteTotal = toteStrap.num * factor;

  const multiRows = multiTotes.map((r) => {
    const strap = numFromRaw(r.strap);
    const bottoms = numFromRaw(r.bottoms);
    const f = toteFactor(r.tote);
    return {
      ...r,
      strapE: strap.error,
      bottomsE: bottoms.error,
      ready: strap.filled && bottoms.filled && f > 0,
      vol: Math.max(0, strap.num - bottoms.num) * f,
    };
  });
  const multiReady = multiRows.some((r) => r.ready);
  const multiTotal = multiRows.reduce((s, r) => (r.ready ? s + r.vol : s), 0);

  const esFactor = toteFactor(esTote.value);
  const esFrReady = allFilled(esClean, esGpt);
  const esReady = esFrReady && esStart.filled && esFactor > 0;
  const esFrNeeded = esClean.num * 0.042 * esGpt.num;
  const esEndStrap =
    esFactor > 0
      ? Math.max(0, esStart.num * esFactor - esFrNeeded) / esFactor
      : 0;

  const trNeededReady = allFilled(trClean, trGpt);
  const trAccessReady = allFilled(trFill, trBot, trFac);
  const trNeeded = trClean.num * 0.042 * trGpt.num;
  const trAccess = Math.max(0, trFill.num - trBot.num) * trFac.num;
  const trCountReady = trNeededReady && trAccessReady && trAccess > 0;
  const trCount = Math.ceil(safeDiv(trNeeded, trAccess));

  const ccGptReady = allFilled(ccGpm, ccBpm);
  const ccOutGpt = safeDiv(ccGpm.num, ccBpm.num);
  const ccCleanReady = allFilled(ccTotChem, ccTargetGpt);
  const ccOutCleanBbl = safeDiv(ccTotChem.num, ccTargetGpt.num * 0.042);

  const gpReady = allFilled(gpGpt, gpDens, gpActive);
  const gpOutPpt = gpGpt.num * gpDens.num * (gpActive.num / 100);
  const gpBackReady = allFilled(gpInPpt, gpDens, gpActive);
  const gpActiveDens = gpDens.num * (gpActive.num / 100);
  const gpOutBackGpt = safeDiv(gpInPpt.num, gpActiveDens);

  const srGpmReady = allFilled(srInHr, srFactor);
  const srOutGpm = (srInHr.num * srFactor.num) / 60;
  const srGptReady = srGpmReady && srCleanBpm.filled;
  const srOutGpt = safeDiv(srOutGpm, srCleanBpm.num);

  const csgPpgReady = csgSg.filled && csgWaterPpg.filled;
  const csgOutPpg = csgSg.num * csgWaterPpg.num;
  const csgLbsReady = csgPpgReady && csgVol.filled;
  const csgOutLbs = csgVol.num * csgOutPpg;

  // —— Channel helpers ——
  const initChannels = () => {
    if (!channelCount.filled) return;
    const n = Math.max(1, Math.min(10, Math.round(channelCount.num) || 2));
    channelCount.set(String(n));
    setChannels(
      Array.from({ length: n }, (_, i) => ({
        id: `c${Date.now()}_${i}`,
        name: `CHANNEL_${i + 1}`,
        color: CH_COLORS[i % CH_COLORS.length],
        gpt: '',
        fine: '',
      })),
    );
  };

  const updateChannel = (id: string, patch: Partial<ChemChannel>) => {
    setChannels((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    );
  };

  const delChannel = (id: string) => {
    setChannels((prev) => prev.filter((c) => c.id !== id));
  };

  const addMultiTote = () => {
    setMultiTotes((prev) => [
      ...prev,
      { id: `mt${Date.now()}`, strap: '', bottoms: '', tote: '' },
    ]);
  };

  const updateMultiTote = (id: string, patch: Partial<MultiToteRow>) => {
    setMultiTotes((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...patch } : r)),
    );
  };

  const delMultiTote = (id: string) => {
    setMultiTotes((prev) => prev.filter((r) => r.id !== id));
  };

  // Two-way sync: editing one field fills the other (or clears it when invalid)
  const hclPctField: NumInput = {
    ...hclPct,
    set: (v) => {
      hclPct.set(v);
      const r = resolveNum(v);
      hclDens.set(r.filled ? String(Number(hclDensFromPct(r.num).toFixed(3))) : '');
    },
  };
  const adRawPctField: NumInput = {
    ...adRawPct,
    set: (v) => {
      adRawPct.set(v);
      const r = resolveNum(v);
      if (r.filled && r.num > 0) {
        adDens.set(String(Number(hclDensFromPct(r.num).toFixed(3))));
      }
    },
  };
  const hclDensField: NumInput = {
    ...hclDens,
    set: (v) => {
      hclDens.set(v);
      const r = resolveNum(v);
      hclPct.set(r.filled ? String(Number(hclPctFromDens(r.num).toFixed(1))) : '');
    },
  };

  return (
    <ToolSection
      tab={TAB}
      title="CHEMICAL CALCULATIONS"
      subtitle="CHEMICAL FUNDAMENTALS"
      categories={CHEM_CATEGORIES}
    >
      {/* Total GPM summary */}
      <ToolBlock
        tab={TAB}
        category="rates"
        search="total injection synthesis gpm channels"
        pin
      >
        <div className="brand-card mb-4 text-center">
          <div
            className="lbl"
            style={{ color: 'rgba(255,255,255,0.6)', display: 'block' }}
          >
            Total Injection Synthesis
          </div>
          <div
            className="font-display"
            style={{ fontSize: 52, fontWeight: 900, color: '#fff' }}
          >
            {showWhen(totalReady, totalGpm, 2)}
          </div>
          <div
            style={{
              fontSize: 11,
              color: 'rgba(255,255,255,0.5)',
              marginTop: 4,
            }}
          >
            Dynamic summation of {channels.length} active channel
            {channels.length === 1 ? '' : 's'}
          </div>
          <div
            style={{
              fontSize: 10,
              fontWeight: 800,
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.3)',
              letterSpacing: 2,
              marginTop: 4,
            }}
          >
            GPM_REQ
          </div>
        </div>
      </ToolBlock>

      <TankStrapLookupCard />

      {/* Batch Config */}
      <ToolCard tool={CHEM_TOOLS.batchConfig} example={exBatch}>
        <div className="mb-3">
          <NumField
            label="Clean Rate (BPM)"
            field={cleanRate}
            step="0.1"
            placeholder="e.g. 65 BPM"
            className=""
          />
        </div>
        <div className="flex gap-3 items-end">
          <NumField
            label="Active Channels (1–10)"
            field={channelCount}
            step="1"
            placeholder="e.g. 2"
          />
          <button
            type="button"
            className="btn btn-brand"
            style={{ whiteSpace: 'nowrap' }}
            onClick={initChannels}
            disabled={!channelCount.filled}
          >
            Init
          </button>
        </div>
      </ToolCard>

      {/* Channel cards */}
      <ToolBlock
        tab={TAB}
        category="rates"
        search="channels channel gpt gpm fine adjust batch config clean rate"
      >
        <div className="channel-grid mb-4">
          {channels.length === 0 ? (
            <div
              style={{
                gridColumn: '1 / -1',
                textAlign: 'center',
                color: 'var(--text2)',
                padding: 20,
                fontSize: 13,
              }}
            >
              No channels. Click Init to create channels.
            </div>
          ) : (
            channelRows.map(({ ch, ready, gpm }) => (
              <div key={ch.id} className="card-sm">
                <div className="flex items-center gap-2 mb-3">
                  <input
                    type="color"
                    value={ch.color}
                    onChange={(e) =>
                      updateChannel(ch.id, { color: e.target.value })
                    }
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      border: 'none',
                      padding: 0,
                    }}
                    aria-label={`${ch.name} color`}
                  />
                  <input
                    type="text"
                    value={ch.name}
                    onChange={(e) =>
                      updateChannel(ch.id, { name: e.target.value })
                    }
                    style={{
                      background: 'transparent',
                      border: 'none',
                      outline: 'none',
                      fontSize: 16,
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      color: 'var(--text)',
                      flex: '1 1 0',
                      minWidth: 0,
                      width: '100%',
                      fontFamily: 'inherit',
                    }}
                    aria-label="Channel name"
                  />
                  <button
                    type="button"
                    className="btn-danger"
                    style={{ padding: '2px 6px' }}
                    onClick={() => delChannel(ch.id)}
                  >
                    ✕
                  </button>
                </div>
                <div className="mb-2">
                  <RowNumField
                    label="GPT"
                    raw={ch.gpt}
                    onChange={(v) => updateChannel(ch.id, { gpt: v })}
                    step="0.01"
                    placeholder="e.g. 1.5 GPT"
                  />
                </div>
                <div className="mb-3">
                  <RowNumField
                    label="Fine Adjust"
                    raw={ch.fine}
                    onChange={(v) => updateChannel(ch.id, { fine: v })}
                    step="0.001"
                    placeholder="default 1"
                  />
                </div>
                <div
                  style={{
                    background: 'rgba(16,185,129,0.08)',
                    border: '1px solid rgba(16,185,129,0.2)',
                    borderRadius: 10,
                    padding: 10,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div className="lbl" style={{ marginBottom: 2 }}>
                      GPM Output
                    </div>
                    <div
                      className="font-display"
                      style={{
                        fontSize: 18,
                        fontWeight: 900,
                        color: 'var(--brand)',
                      }}
                    >
                      {showWhen(ready, gpm, 3)}
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      color: 'var(--text2)',
                    }}
                  >
                    GPM
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </ToolBlock>

      {/* Chemical Used from Straps */}
      <ToolCard tool={CHEM_TOOLS.chemUsed} example={exChemUsed}>
        <div className="flex gap-3 mb-3">
          <NumField
            label="Starting Strap (GAL or IN)"
            field={cuStart}
            placeholder="e.g. 500 gal"
          />
          <NumField
            label="Ending / Current Strap"
            field={cuEnd}
            placeholder="e.g. 320 gal"
          />
        </div>
        <ResultTile
          label="Chemical Used"
          value={showWhen(chemUsedReady, chemUsed, 1)}
          emphasize
          className="tile"
        />
      </ToolCard>

      {/* Stage Variance */}
      <ToolCard tool={CHEM_TOOLS.stageVariance} example={exVariance}>
        <div className="flex gap-3 mb-3">
          <NumField
            label="Amount Pumped (GAL)"
            field={cvPumped}
            placeholder="e.g. 980 gal"
          />
          <NumField
            label="Designed (GAL)"
            field={cvDesigned}
            placeholder="e.g. 1000 gal"
          />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="Variance"
            value={cvReady ? `${fmtNum(cvPct, 1)}%` : DASH}
            emphasize
          />
          <div className="tile flex-1">
            <div className="lbl">Status</div>
            <div className="val" style={{ fontSize: 14, color: cvStatusColor }}>
              {cvReady ? cvStatus : DASH}
            </div>
          </div>
        </div>
      </ToolCard>

      {/* GPT ↔ GPM */}
      <ToolCard
        tool={CHEM_TOOLS.gptGpm}
        example={exGptGpm}
        formula="GPM = Clean Rate (bpm) × 0.042 × GPT"
      >
        <div className="flex gap-3 mb-3">
          <NumField
            label="Clean Rate (BPM)"
            field={ggRate}
            step="0.1"
            placeholder="e.g. 65 BPM"
          />
          <NumField
            label="Setpoint (GPT)"
            field={ggGpt}
            step="0.05"
            placeholder="e.g. 1.5 GPT"
          />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="Chemical Rate"
            value={showWhen(ggReady, ggGpm, 2)}
            unit="GPM"
            emphasize
          />
          <ResultTile
            label="Concentration"
            value={showWhen(ggGpt.filled, ggGpt.num, 2)}
            unit="GPT"
          />
        </div>
      </ToolCard>

      {/* HCL Density & % */}
      <ToolCard
        tool={CHEM_TOOLS.hclDensity}
        example={exHcl}
        formula="Density = 8.33 × (1 + 0.0051 × % HCL)"
      >
        <div className="flex gap-3 mb-3">
          <NumField
            label="% HCL"
            field={hclPctField}
            step="0.5"
            placeholder="e.g. 15 %"
          />
          <NumField
            label="Density (PPG)"
            field={hclDensField}
            step="0.001"
            placeholder="e.g. 8.967 ppg"
          />
        </div>
        <div style={{ fontSize: 11, color: 'var(--text2)' }}>
          Edit either field — the other updates automatically.
        </div>
      </ToolCard>

      {/* Acid Dilution */}
      <ToolCard
        tool={CHEM_TOOLS.acidDilution}
        example={exDilution}
        formula="Water (gal) = Raw Vol × Raw Density × (Raw% / Target% − 1) / 8.34 · Dilute Vol = Raw Vol + Water"
      >
        <div className="grid-2 mb-3">
          <NumField
            label="Raw Volume (GAL)"
            field={adVol}
            placeholder="e.g. 1000 gal"
            className=""
          />
          <NumField
            label="Raw % HCL"
            field={adRawPctField}
            step="1"
            placeholder="e.g. 28 %"
            className=""
          />
          <NumField
            label="Target Dilute %"
            field={adTgtPct}
            step="1"
            placeholder="e.g. 15 %"
            className=""
          />
          <NumField
            label="Raw Density (PPG)"
            field={adDens}
            step="0.01"
            placeholder="e.g. 9.52 ppg"
            className=""
          />
        </div>
        {adError || adPctInvalid ? (
          <div className="field-error mb-3" role="alert">
            {adError ??
              (adRawPct.filled && adTgtPct.filled && adTgtPct.num >= adRawPct.num
                ? 'Target % must be lower than raw %'
                : 'HCl percentages must be greater than 0 and no more than 37%')}
          </div>
        ) : null}
        <div className="flex gap-3">
          <ResultTile
            label="Dilute Volume"
            value={showWhen(adReady, adDilute, 1)}
            unit="GAL"
          />
          <ResultTile
            label="Water to Add"
            value={showWhen(adReady, adWater, 1)}
            unit="GAL"
            emphasize
          />
        </div>
      </ToolCard>

      {/* Buffer Needed */}
      <ToolCard
        tool={CHEM_TOOLS.buffer}
        example={exBuffer}
        formula="Buffer (gal) = Clean Vol (bbl) × 0.042 × GPT"
      >
        <div className="flex gap-3 mb-3">
          <NumField
            label="Clean Volume (BBL)"
            field={bufBbl}
            placeholder="e.g. 500 BBL"
          />
          <NumField
            label="Setpoint (GPT)"
            field={bufGpt}
            step="0.05"
            placeholder="e.g. 2 GPT"
          />
        </div>
        <ResultTile
          label="Buffer Required"
          value={showWhen(bufReady, bufferGal, 2)}
          unit="GAL"
          emphasize
          className="tile"
        />
      </ToolCard>

      {/* Tote Volume from Strap */}
      <ToolCard tool={CHEM_TOOLS.toteVolume} example={exTote}>
        <div className="mb-3">
          <NumField
            label="Current Strap (IN)"
            field={toteStrap}
            step="0.1"
            placeholder="e.g. 48 in"
            className=""
          />
        </div>
        <div className="flex gap-3 items-end mb-3">
          <ToteSelect value={tote.value} onChange={tote.set} link={tote.link} />
          <NumField
            label="Bottoms (IN)"
            field={toteBottoms}
            step="0.5"
            placeholder="e.g. 2 in"
          />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="Accessible"
            value={showWhen(toteAccessReady, toteAccessible, 1)}
            unit="GAL"
            emphasize
          />
          <ResultTile
            label="Total"
            value={showWhen(toteTotalReady, toteTotal, 1)}
            unit="GAL"
          />
        </div>
      </ToolCard>

      {/* Multi-Tote */}
      <ToolCard
        tool={CHEM_TOOLS.multiTote}
        example={exMulti}
        badge={
          <button
            type="button"
            className="btn btn-brand"
            style={{ fontSize: 12, padding: '7px 14px' }}
            onClick={addMultiTote}
          >
            + Add Tote
          </button>
        }
      >
        {multiTotes.length === 0 ? (
          <div
            style={{
              color: 'var(--text2)',
              textAlign: 'center',
              padding: 14,
              fontSize: 13,
            }}
          >
            No totes yet.
          </div>
        ) : (
          multiRows.map((row) => (
            <div key={row.id} className="card-sm mb-3">
              <div className="flex gap-2 mb-2 items-end">
                <RowNumField
                  label="Strap (IN)"
                  raw={row.strap}
                  onChange={(v) => updateMultiTote(row.id, { strap: v })}
                  step="0.1"
                  placeholder="e.g. 48 in"
                  className="flex-1"
                />
                <button
                  type="button"
                  className="btn-danger"
                  onClick={() => delMultiTote(row.id)}
                >
                  ✕
                </button>
              </div>
              <div className="flex gap-2 items-end">
                <ToteSelect
                  value={row.tote}
                  onChange={(v) => updateMultiTote(row.id, { tote: v })}
                />
                <div style={{ width: 90 }}>
                  <RowNumField
                    label="Bottoms (IN)"
                    raw={row.bottoms}
                    onChange={(v) => updateMultiTote(row.id, { bottoms: v })}
                    step="0.5"
                    placeholder="e.g. 2 in"
                  />
                </div>
              </div>
            </div>
          ))
        )}
        <ResultTile
          label="Total Pumpable"
          value={showWhen(multiReady, multiTotal, 1)}
          unit="GAL"
          emphasize
          className="tile mt-3"
        />
      </ToolCard>

      {/* Ending Strap Predictor */}
      <ToolCard
        tool={CHEM_TOOLS.endingStrap}
        example={exEnding}
        formula="FR Needed = Clean × 0.042 × GPT · End Strap = (Start × Fac − FR) / Fac"
      >
        <div className="grid-2 mb-3">
          <NumField
            label="Clean Volume (BBL)"
            field={esClean}
            placeholder="e.g. 500 BBL"
            className=""
          />
          <NumField
            label="GPT Setpoint"
            field={esGpt}
            step="0.1"
            placeholder="e.g. 1.5 GPT"
            className=""
          />
          <NumField
            label="Start Strap (IN)"
            field={esStart}
            step="0.1"
            placeholder="e.g. 48 in"
            className=""
          />
          <ToteSelect
            value={esTote.value}
            onChange={esTote.set}
            link={esTote.link}
            className=""
          />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="FR Needed"
            value={esFrReady ? fmtInt(esFrNeeded) : DASH}
            unit="GAL"
          />
          <ResultTile
            label="Ending Strap"
            value={showWhen(esReady, esEndStrap, 1)}
            unit="IN"
            emphasize
          />
        </div>
      </ToolCard>

      {/* Tote Refill Count */}
      <ToolCard tool={CHEM_TOOLS.toteRefill} example={exRefill}>
        <div className="grid-2 mb-3">
          <NumField
            label="Stage Clean Vol (BBL)"
            field={trClean}
            placeholder="e.g. 5000 BBL"
            className=""
          />
          <NumField
            label="Setpoint (GPT)"
            field={trGpt}
            step="0.1"
            placeholder="e.g. 1.5 GPT"
            className=""
          />
          <NumField
            label="Fill Height (IN)"
            field={trFill}
            step="0.5"
            placeholder="e.g. 44 in"
            className=""
          />
          <NumField
            label="Bottoms (IN)"
            field={trBot}
            step="0.5"
            placeholder="e.g. 2 in"
            className=""
          />
        </div>
        <div className="mb-3">
          <NumField
            label="Tote Capacity Factor (GAL/IN)"
            field={trFac}
            step="0.01"
            placeholder="e.g. 7.45 gal/in"
            className=""
          />
        </div>
        <div className="grid-3 gap-2">
          <ResultTile
            label="Chem Needed"
            value={trNeededReady ? fmtInt(trNeeded) : DASH}
            unit="GAL"
            className="tile"
          />
          <ResultTile
            label="Accessible / Tote"
            value={showWhen(trAccessReady, trAccess, 1)}
            unit="GAL"
            className="tile"
          />
          <ResultTile
            label="Tote Refills Needed"
            value={trCountReady ? trCount : DASH}
            unit="TIMES"
            emphasize
            className="tile"
          />
        </div>
      </ToolCard>

      {/* Chem Setpoint Back-Calc */}
      <ToolCard
        tool={CHEM_TOOLS.setpointBackCalc}
        example={exBackCalc}
        formula="GPT = GPM / BPM · Clean BBL = Total Chem / (GPT × 0.042)"
      >
        <div className="grid-2 mb-3">
          <NumField
            label="Chemical Rate (GPM)"
            field={ccGpm}
            step="0.1"
            placeholder="e.g. 12 GPM"
            className=""
          />
          <NumField
            label="Clean Rate (BPM)"
            field={ccBpm}
            step="0.1"
            placeholder="e.g. 60 BPM"
            className=""
          />
          <NumField
            label="Total Chem Used (GAL)"
            field={ccTotChem}
            placeholder="e.g. 1500 gal"
            className=""
          />
          <NumField
            label="Target Setpoint (GPT)"
            field={ccTargetGpt}
            step="0.1"
            placeholder="e.g. 2 GPT"
            className=""
          />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="Calculated Setpoint"
            value={showWhen(ccGptReady, ccOutGpt, 2)}
            unit="GPT"
            emphasize
          />
          <ResultTile
            label="Clean Fluid Treated"
            value={ccCleanReady ? fmtInt(ccOutCleanBbl) : DASH}
            unit="BBL"
            emphasize
          />
        </div>
      </ToolCard>

      {/* GPT ↔ PPT */}
      <ToolCard
        tool={CHEM_TOOLS.gptPpt}
        example={exGptPpt}
        formula="PPT = GPT × Density × (Active% / 100)"
      >
        <div className="grid-3 mb-3">
          <NumField
            label="Liquid Setpoint (GPT)"
            field={gpGpt}
            step="0.1"
            placeholder="e.g. 1.5 GPT"
            className=""
          />
          <NumField
            label="Chemical Density (PPG)"
            field={gpDens}
            step="0.1"
            placeholder="e.g. 9.2 ppg"
            className=""
          />
          <NumField
            label="Active Chemical (%)"
            field={gpActive}
            step="1"
            placeholder="e.g. 100 %"
            className=""
          />
        </div>
        <ResultTile
          label="Calculated Dry Concentration"
          value={showWhen(gpReady, gpOutPpt, 1)}
          unit="PPT (LBS/1000 GAL)"
          emphasize
          className="tile mb-3"
        />
        <div
          style={{
            background: 'var(--surface)',
            padding: 12,
            borderRadius: 10,
          }}
        >
          <div className="lbl mb-2">
            Back-Calculate GPT from PPT (LBS/1000 GAL)
          </div>
          <div className="flex gap-3 items-end">
            <NumField
              label="Dry Loading (PPT)"
              field={gpInPpt}
              step="0.5"
              placeholder="e.g. 20 PPT"
            />
            <ResultTile
              label="Equivalent Setpoint"
              value={showWhen(gpBackReady, gpOutBackGpt, 2)}
              unit="GPT"
              emphasize
            />
          </div>
        </div>
      </ToolCard>

      {/* Strap Rate */}
      <ToolCard
        tool={CHEM_TOOLS.strapRate}
        example={exStrapRate}
        formula="GPM = (IN/HR × Factor) / 60 · GPT = GPM / Clean BPM"
      >
        <div className="grid-3 mb-3">
          <NumField
            label="Strap Rate (IN/HR)"
            field={srInHr}
            step="0.5"
            placeholder="e.g. 24 in/hr"
            className=""
          />
          <NumField
            label="Tote Factor (GAL/IN)"
            field={srFactor}
            step="0.01"
            placeholder="e.g. 7.45 gal/in"
            className=""
          />
          <NumField
            label="Clean Rate (BPM)"
            field={srCleanBpm}
            step="0.1"
            placeholder="e.g. 65 BPM"
            className=""
          />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="Chemical Flow Rate"
            value={showWhen(srGpmReady, srOutGpm, 2)}
            unit="GPM"
            emphasize
          />
          <ResultTile
            label="Achieved Setpoint"
            value={showWhen(srGptReady, srOutGpt, 3)}
            unit="GPT"
            emphasize
          />
        </div>
      </ToolCard>

      {/* Chem SG */}
      <ToolCard
        tool={CHEM_TOOLS.chemSg}
        example={exChemSg}
        formula="PPG = SG × Water PPG · Weight (lbs) = Volume × PPG"
      >
        <div className="grid-3 mb-3">
          <NumField
            label="Specific Gravity (SG)"
            field={csgSg}
            step="0.01"
            placeholder="e.g. 1.1"
            className=""
          />
          <NumField
            label="Volume (GAL)"
            field={csgVol}
            placeholder="e.g. 330 gal"
            className=""
          />
          <NumField
            label="Water Density (PPG)"
            field={csgWaterPpg}
            step="0.01"
            className=""
          />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="Chemical Density"
            value={showWhen(csgPpgReady, csgOutPpg, 2)}
            unit="PPG (LBS/GAL)"
            emphasize
          />
          <ResultTile
            label="Total Mass / Weight"
            value={csgLbsReady ? fmtInt(csgOutLbs) : DASH}
            unit="LBS"
            emphasize
          />
        </div>
      </ToolCard>

      {/* Tote Capacity Factors table */}
      <ToolCard tool={CHEM_TOOLS.toteFactors}>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ textAlign: 'left' }}>Tote Type</th>
                <th className="tbl-right">GAL/IN</th>
              </tr>
            </thead>
            <tbody>
              {TOTE_TYPES.map((t) => (
                <tr key={t.label}>
                  <td style={{ fontWeight: 600 }}>{t.label}</td>
                  <td
                    className="tbl-right"
                    style={{
                      fontWeight: 900,
                      color: 'var(--brand)',
                      fontFamily: 'monospace',
                    }}
                  >
                    {t.factor.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ToolCard>

      {/* HCL by mass density table */}
      <ToolCard tool={CHEM_TOOLS.hclTable}>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ textAlign: 'left' }}>% HCL</th>
                <th className="tbl-right">Density (PPG)</th>
              </tr>
            </thead>
            <tbody>
              {HCL_TABLE.map(([pct, dens]) => (
                <tr key={pct}>
                  <td style={{ fontWeight: 600 }}>{pct}%</td>
                  <td
                    className="tbl-right"
                    style={{
                      fontWeight: 900,
                      color: 'var(--brand)',
                      fontFamily: 'monospace',
                    }}
                  >
                    {dens.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ToolCard>
    </ToolSection>
  );
}
