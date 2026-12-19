import { useId } from 'react';
import { ToolCard } from '../../components/tools/ToolCard';
import { ToolSection } from '../../components/tools/ToolSection';
import { LinkBadge, NumField, ResultTile } from '../../components/ui/NumField';
import { useExample } from '../../hooks/useExample';
import { useNum, type NumInput } from '../../hooks/useNum';
import { useStageChoice, useStageField, type StageChoice } from '../../hooks/useStageField';
import { DASH, allFilled, parseNum, safeDiv, showWhen, validateRaw } from '../../lib/numeric';
import { RULES_OF_FOUR, TOTE_TYPES, toteFactor } from '../shared/fieldData';
import { HYDRATION_CATEGORIES, HYDRATION_TOOLS } from './tools';

const SAMPLE_TOTE = '750-gal Gel Tote';

/** Raw string for a derived value, rounded so float noise never shows in an input. */
const toRaw = (n: number) => String(Math.round(n * 10000) / 10000);

/** '' = source cleared, number = valid source value, undefined = invalid (leave others alone). */
function syncSource(v: string): '' | number | undefined {
  if (v.trim() === '') return '';
  const n = parseNum(v);
  return n !== null && validateRaw(v) === null ? n : undefined;
}

function applyRof(v: string, targets: [NumInput, (n: number) => number][]) {
  const src = syncSource(v);
  if (src === undefined) return;
  targets.forEach(([f, fn]) => f.set(src === '' ? '' : toRaw(fn(src))));
}

function ToteSelect({ choice }: { choice: StageChoice }) {
  const id = useId();
  return (
    <div className="flex-1">
      <div className="field-label-row">
        <label className="lbl" htmlFor={id}>
          Tote Type
        </label>
        <LinkBadge link={choice.link} />
      </div>
      <select
        id={id}
        className="field"
        value={choice.value}
        onChange={(e) => choice.set(e.target.value)}
      >
        <option value="">Select tote…</option>
        {TOTE_TYPES.map((t) => (
          <option key={t.label} value={t.label}>
            {t.label} ({t.factor} gal/in)
          </option>
        ))}
      </select>
    </div>
  );
}

export function HydrationPage() {
  // Rules of Four converter
  const rofLga = useNum();
  const rofPpt = useNum();
  const rofLbSystem = useNum();
  const rofVisc = useNum();
  const rofGuarLbs = useNum();
  const rofLgaUsed = useNum();

  // LGA rate
  const lgaRate = useStageField('cleanRate');
  const lgaGpt = useStageField('gpt');

  // Guar auger
  const guarRate = useStageField('cleanRate');
  const guarPpt = useNum();
  const guarPpr = useStageField('augerPpr');

  // Tub volume
  const tubCap = useNum();
  const tubLevel = useNum('', { max: 100 });
  const tubCleanRate = useStageField('cleanRate');

  // LGA needed
  const needVol = useNum();
  const needGpt = useStageField('gpt');

  // Visc up
  const vuVol = useNum();
  const vuPpt = useNum();

  // Increase visc
  const tvVol = useNum();
  const tvCurrent = useNum();
  const tvTarget = useNum();

  // Design gel
  const dgBbl = useStageField('stageCleanVol');
  const dgPpt = useNum();

  // LGA tote
  const lgaStrap = useNum();
  const lgaToteType = useStageChoice('toteType');

  // End LGA tote
  const endStrap = useNum();
  const endToteType = useStageChoice('toteType');
  const endNeed = useNum();
  const endStartVolManual = useNum();

  // Mid-stage tote swap
  const ts1Start = useNum();
  const ts1Swap = useNum();
  const ts2Start = useNum();
  const tsTotal = useNum();
  const tsToteType = useStageChoice('toteType');

  // Load examples (original seeded values)
  const rofEx = useExample([
    [rofLga, '6'],
    [rofPpt, '24'],
    [rofLbSystem, '24'],
    [rofVisc, '20'],
    [rofGuarLbs, '100'],
    [rofLgaUsed, '25'],
  ]);
  const lgaRateEx = useExample([
    [lgaRate, '80'],
    [lgaGpt, '6'],
  ]);
  const guarEx = useExample([
    [guarRate, '35'],
    [guarPpt, '24'],
    [guarPpr, '3'],
  ]);
  const tubEx = useExample([
    [tubCap, '100'],
    [tubLevel, '50'],
    [tubCleanRate, '80'],
  ]);
  const needEx = useExample([
    [needVol, '50'],
    [needGpt, '6'],
  ]);
  const vuEx = useExample([
    [vuVol, '50'],
    [vuPpt, '24'],
  ]);
  const tvEx = useExample([
    [tvVol, '80'],
    [tvCurrent, '12'],
    [tvTarget, '18'],
  ]);
  const dgEx = useExample([
    [dgBbl, '650'],
    [dgPpt, '20'],
  ]);
  const lgaToteEx = useExample([[lgaStrap, '18']], () =>
    lgaToteType.setSample(SAMPLE_TOTE),
  );
  const endEx = useExample(
    [
      [endStrap, '40'],
      [endNeed, '50'],
    ],
    () => endToteType.setSample(SAMPLE_TOTE),
  );
  const swapEx = useExample(
    [
      [ts1Start, '10'],
      [ts1Swap, '3.5'],
      [ts2Start, '58'],
      [tsTotal, '200'],
    ],
    () => tsToteType.setSample(SAMPLE_TOTE),
  );

  // —— Rules of Four bidirectional ——
  const rofFromLga = (v: string) => {
    rofLga.set(v);
    applyRof(v, [
      [rofPpt, (n) => n * 4],
      [rofLbSystem, (n) => n * 4],
      [rofVisc, (n) => Math.max(0, n * 4 - 4)],
    ]);
  };
  const rofFromPpt = (v: string) => {
    rofPpt.set(v);
    applyRof(v, [
      [rofLga, (n) => n / 4],
      [rofLbSystem, (n) => n],
      [rofVisc, (n) => Math.max(0, n - 4)],
    ]);
  };
  const rofFromLbSystem = (v: string) => {
    rofLbSystem.set(v);
    applyRof(v, [
      [rofVisc, (n) => Math.max(0, n - 4)],
      [rofPpt, (n) => n],
      [rofLga, (n) => n / 4],
    ]);
  };
  const rofFromVisc = (v: string) => {
    rofVisc.set(v);
    applyRof(v, [
      [rofLbSystem, (n) => n + 4],
      [rofPpt, (n) => n + 4],
      [rofLga, (n) => (n + 4) / 4],
    ]);
  };
  const rofFromGuarLbs = (v: string) => {
    rofGuarLbs.set(v);
    applyRof(v, [[rofLgaUsed, (n) => n / 4]]);
  };
  const rofFromLgaUsed = (v: string) => {
    rofLgaUsed.set(v);
    applyRof(v, [[rofGuarLbs, (n) => n * 4]]);
  };
  const rofField = (f: NumInput, onChange: (v: string) => void): NumInput => ({
    ...f,
    set: onChange,
  });

  const rofReady = rofLga.filled;
  const rofPptOut = rofLga.num * 4;
  const rofViscOut = Math.max(0, rofPptOut - 4);

  // LGA rate
  const lgaRateReady = allFilled(lgaRate, lgaGpt);
  const lgaGpm = lgaRate.num * 0.042 * lgaGpt.num;
  const lgaPptEq = lgaGpt.num * 4;
  const lgaPpmEq = lgaRate.num * 0.042 * lgaPptEq;

  // Guar auger
  const guarReady = allFilled(guarRate, guarPpt);
  const guarPpm = guarRate.num * 0.042 * guarPpt.num;
  const guarGpm = guarPpm / 4;
  const guarRpm = safeDiv(guarPpm, guarPpr.num);

  // Tub volume
  const tubVolReady = allFilled(tubCap, tubLevel);
  const tubVol = tubCap.num * (tubLevel.num / 100);
  const tubTime = safeDiv(tubVol, tubCleanRate.num);

  // LGA needed
  const needReady = allFilled(needVol, needGpt);
  const needGal = needVol.num * 0.042 * needGpt.num;
  const needLbs = needGal * 4;

  // Visc up
  const vuReady = allFilled(vuVol, vuPpt);
  const vuLbs = vuVol.num * 0.042 * vuPpt.num;
  const vuLga = vuLbs / 4;

  // Increase visc
  const tvReady = allFilled(tvVol, tvCurrent, tvTarget);
  const tvDryLbs = tvVol.num * 0.042 * (tvTarget.num - tvCurrent.num);
  const tvLga = tvDryLbs / 4;

  // Design gel
  const dgReady = allFilled(dgBbl, dgPpt);
  const dgLbs = dgBbl.num * 0.042 * dgPpt.num;
  const dgLga = dgLbs / 4;

  // LGA tote
  const lgaCap = toteFactor(lgaToteType.value);
  const lgaToteReady = lgaStrap.filled && lgaCap > 0;
  const lgaToteGal = lgaStrap.num * lgaCap;

  // End LGA tote
  const endCap = toteFactor(endToteType.value);
  const endStartReady = endStartVolManual.filled || (endStrap.filled && endCap > 0);
  const endStartVol = endStartVolManual.filled
    ? endStartVolManual.num
    : endStrap.num * endCap;
  const endReady = endStartReady && endNeed.filled;
  const endVol = endStartVol - endNeed.num;
  const endStrapOut = safeDiv(endVol, endCap);

  // Mid-stage swap
  const tsFac = toteFactor(tsToteType.value);
  const ts1Ready = allFilled(ts1Start, ts1Swap) && tsFac > 0;
  const ts1Gel = Math.max(0, ts1Start.num - ts1Swap.num) * tsFac;
  const ts2Ready = ts1Ready && allFilled(ts2Start, tsTotal);
  const ts2Gel = Math.max(0, tsTotal.num - ts1Gel);
  const ts2End = safeDiv(ts2Gel, tsFac);
  const ts2EndStrap = Math.max(0, ts2Start.num - ts2End);

  return (
    <ToolSection
      tab="hydration"
      title="HYDRATION CALCULATIONS"
      subtitle="Section 4 formulas — Rules of Four, LGA, tub volume, hydration time & gel loading"
      categories={HYDRATION_CATEGORIES}
    >
      {/* Rules of Four reference grid */}
      <ToolCard
        tool={HYDRATION_TOOLS.rofReference}
        badge={<span style={{ color: 'var(--blue)', fontSize: 15 }}>ℹ</span>}
      >
        <div
          style={{
            fontSize: 11,
            color: 'var(--text2)',
            marginBottom: 12,
            fontWeight: 500,
          }}
        >
          Every LGA gallon has 4 lbs of guar. Viscosity rules of thumb only —
          other factors affect viscosity. Dry guar bulk density ~34–48 lbs/ft³.
        </div>
        <div className="grid-2 gap-2">
          {RULES_OF_FOUR.map(([left, right]) => (
            <div key={left} className="surface-card">
              <div style={{ fontSize: 12, fontWeight: 700 }}>{left}</div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  color: 'var(--brand)',
                  marginTop: 2,
                }}
              >
                {right}
              </div>
            </div>
          ))}
        </div>
      </ToolCard>

      {/* Rules of Four Converter */}
      <ToolCard
        tool={HYDRATION_TOOLS.rofConverter}
        example={rofEx}
        formula="LGA = PPT ÷ 4 · PPT = LGA × 4 · Lb System ≈ Target Visc + 4 · LGA Used = Guar lbs ÷ 4"
      >
        <div className="grid-2 mb-3">
          <NumField
            label="LGA Set Point (GPT)"
            field={rofField(rofLga, rofFromLga)}
            step="0.1"
            placeholder="e.g. 6 GPT"
            className=""
          />
          <NumField
            label="PPT / Gel Loading (LB)"
            field={rofField(rofPpt, rofFromPpt)}
            step="0.1"
            placeholder="e.g. 24 lb"
            className=""
          />
          <NumField
            label="Lb System"
            field={rofField(rofLbSystem, rofFromLbSystem)}
            step="0.1"
            placeholder="e.g. 24 lb"
            className=""
          />
          <NumField
            label="Target Viscosity (CP)"
            field={rofField(rofVisc, rofFromVisc)}
            step="0.1"
            placeholder="e.g. 20 cp"
            className=""
          />
          <NumField
            label="Pounds of Guar Used (LBS)"
            field={rofField(rofGuarLbs, rofFromGuarLbs)}
            step="0.1"
            placeholder="e.g. 100 lbs"
            className=""
          />
          <NumField
            label="LGA Used (GAL)"
            field={rofField(rofLgaUsed, rofFromLgaUsed)}
            step="0.1"
            placeholder="e.g. 25 gal"
            className=""
          />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="PPT from LGA"
            value={showWhen(rofReady, rofPptOut, 1)}
            unit="LBS / 1000 GAL"
            emphasize
          />
          <ResultTile
            label="Target Visc ≈ Lb − 4"
            value={showWhen(rofReady, rofViscOut, 1)}
            unit="CP"
          />
        </div>
      </ToolCard>

      {/* LGA Rate */}
      <ToolCard
        tool={HYDRATION_TOOLS.lgaRate}
        example={lgaRateEx}
        formula="GPM = Rate (bpm) × 0.042 × LGA Set Point (gpt)"
      >
        <div className="flex gap-3 mb-3">
          <NumField
            label="Hydration / Clean Rate (BPM)"
            field={lgaRate}
            step="0.1"
            placeholder="e.g. 80 BPM"
          />
          <NumField
            label="LGA Set Point (GPT)"
            field={lgaGpt}
            step="0.01"
            placeholder="e.g. 6 GPT"
          />
        </div>
        <div className="brand-card flex justify-between items-center mb-3">
          <div>
            <div className="lbl" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Required LGA Rate
            </div>
            <div
              className="font-display"
              style={{ fontSize: 32, fontWeight: 900, color: '#fff' }}
            >
              {showWhen(lgaRateReady, lgaGpm, 2)}
            </div>
          </div>
          <div
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: 'rgba(255,255,255,0.4)',
            }}
          >
            GPM
          </div>
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="Equivalent PPT"
            value={showWhen(lgaGpt.filled, lgaPptEq, 1)}
            unit="PPT = LGA × 4"
          />
          <ResultTile
            label="Dry Gel Rate"
            value={showWhen(lgaRateReady, lgaPpmEq, 1)}
            unit="LBS/MIN"
          />
        </div>
      </ToolCard>

      {/* Guar Auger */}
      <ToolCard
        tool={HYDRATION_TOOLS.guarAuger}
        example={guarEx}
        formula="PPM = Rate × 0.042 × PPT · RPM = PPM ÷ PPR · LGA GPM = PPM ÷ 4"
      >
        <div className="grid-3 mb-3">
          <NumField
            label="Hydration Rate (BPM)"
            field={guarRate}
            step="0.1"
            placeholder="e.g. 35 BPM"
            className=""
          />
          <NumField
            label="PPT / Gel Loading"
            field={guarPpt}
            step="0.1"
            placeholder="e.g. 24 PPT"
            className=""
          />
          <NumField
            label="Auger PPR (LBS/REV)"
            field={guarPpr}
            step="0.001"
            placeholder="e.g. 3 lb/rev"
            className=""
          />
        </div>
        <div className="grid-3 gap-2">
          <ResultTile
            label="Pounds Per Minute"
            value={showWhen(guarReady, guarPpm, 3)}
            unit="LBS/MIN (PPM)"
            emphasize
            className="tile"
          />
          <ResultTile
            label="Liquid Gel Rate"
            value={showWhen(guarReady, guarGpm, 1)}
            unit="GPM LGA"
            className="tile"
          />
          <ResultTile
            label="Guar Auger RPM"
            value={showWhen(guarReady && guarPpr.filled, guarRpm, 3)}
            unit="RPM"
            emphasize
            className="tile"
          />
        </div>
      </ToolCard>

      {/* Tub Volume & Hydration Time */}
      <ToolCard
        tool={HYDRATION_TOOLS.tubVolume}
        example={tubEx}
        formula="Tub Vol = Capacity × Level% / 100 · Time = Tub Vol / Clean Rate"
      >
        <div className="grid-2 mb-3">
          <NumField
            label="Tub Capacity (BBL)"
            field={tubCap}
            step="1"
            placeholder="e.g. 100 BBL"
            className=""
          />
          <NumField
            label="Job Clean Rate (BPM)"
            field={tubCleanRate}
            step="0.1"
            placeholder="e.g. 80 BPM"
            className=""
          />
        </div>
        <div className="mb-3">
          <div className="flex justify-between items-center mb-2">
            <label className="lbl" style={{ margin: 0 }}>
              Tub Level
            </label>
            <span
              className="font-display"
              style={{ color: 'var(--brand)', fontWeight: 900 }}
            >
              {tubLevel.filled ? `${Math.round(tubLevel.num)}%` : DASH}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={tubLevel.filled ? tubLevel.num : 0}
            onChange={(e) => tubLevel.set(e.target.value)}
            aria-label="Tub level percent"
          />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="Tub Volume"
            value={showWhen(tubVolReady, tubVol, 1)}
            unit="BBL"
          />
          <ResultTile
            label="Hydration Time"
            value={showWhen(tubVolReady && tubCleanRate.filled, tubTime, 1)}
            unit="MIN"
            emphasize
          />
        </div>
      </ToolCard>

      {/* LGA Needed for Tub */}
      <ToolCard
        tool={HYDRATION_TOOLS.lgaNeeded}
        example={needEx}
        formula="LGA Needed (gal) = Tub Volume (bbl) × 0.042 × LGA Set Point (gpt)"
      >
        <div className="grid-2 mb-3">
          <NumField
            label="Tub Volume (BBL)"
            field={needVol}
            step="0.1"
            placeholder="e.g. 50 BBL"
            className=""
          />
          <NumField
            label="LGA Set Point (GPT)"
            field={needGpt}
            step="0.1"
            placeholder="e.g. 6 GPT"
            className=""
          />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="LGA Needed"
            value={showWhen(needReady, needGal, 1)}
            unit="GAL"
            emphasize
          />
          <ResultTile
            label="Dry Guar Equivalent"
            value={showWhen(needReady, needLbs, 1)}
            unit="LBS"
          />
        </div>
        <button
          type="button"
          className="btn btn-ghost mt-3"
          style={{ width: '100%', fontSize: 12 }}
          disabled={!tubVolReady}
          onClick={() => needVol.set(String(Math.round(tubVol * 1e6) / 1e6))}
        >
          Use Tub Volume from Hydration Time tool
        </button>
      </ToolCard>

      {/* Gel Used to Visc Up Tub */}
      <ToolCard
        tool={HYDRATION_TOOLS.viscUp}
        example={vuEx}
        formula="Gel Used (lbs) = Tub Volume (bbl) × 0.042 × PPT"
      >
        <div className="grid-2 mb-3">
          <NumField
            label="Tub Volume (BBL)"
            field={vuVol}
            step="0.1"
            placeholder="e.g. 50 BBL"
            className=""
          />
          <NumField
            label="PPT / Gel Loading"
            field={vuPpt}
            step="0.1"
            placeholder="e.g. 24 PPT"
            className=""
          />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="Gel Used (Dry)"
            value={showWhen(vuReady, vuLbs, 1)}
            unit="LBS"
            emphasize
          />
          <ResultTile
            label="LGA Equivalent"
            value={showWhen(vuReady, vuLga, 1)}
            unit="GAL"
          />
        </div>
      </ToolCard>

      {/* Increase Tub Viscosity */}
      <ToolCard
        tool={HYDRATION_TOOLS.increaseVisc}
        example={tvEx}
        formula="Gel Used (lbs) = Tub Volume × 0.042 × (Target cp − Current cp)"
      >
        <div className="grid-3 mb-3">
          <NumField
            label="Tub Volume (BBL)"
            field={tvVol}
            step="0.1"
            placeholder="e.g. 80 BBL"
            className=""
          />
          <NumField
            label="Current Visc (CP)"
            field={tvCurrent}
            step="0.1"
            placeholder="e.g. 12 cp"
            className=""
          />
          <NumField
            label="Target Visc (CP)"
            field={tvTarget}
            step="0.1"
            placeholder="e.g. 18 cp"
            className=""
          />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="Gel Needed (Dry)"
            value={showWhen(tvReady, tvDryLbs, 1)}
            unit="LBS"
            emphasize
          />
          <ResultTile
            label="LGA Needed"
            value={showWhen(tvReady, tvLga, 1)}
            unit="GAL"
          />
        </div>
      </ToolCard>

      {/* Design Gel for Stage */}
      <ToolCard
        tool={HYDRATION_TOOLS.designGel}
        example={dgEx}
        formula="Design Gel (lbs) = Stage Volume (bbl) × 0.042 × PPT"
      >
        <div className="flex gap-3 mb-3">
          <NumField
            label="Gel Stage Volume (BBL)"
            field={dgBbl}
            step="0.1"
            placeholder="e.g. 650 BBL"
          />
          <NumField
            label="PPT / Gel Loading"
            field={dgPpt}
            step="0.1"
            placeholder="e.g. 20 PPT"
          />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="Design Gel Used"
            value={showWhen(dgReady, dgLbs, 1)}
            unit="LBS"
            emphasize
          />
          <ResultTile
            label="Design LGA"
            value={showWhen(dgReady, dgLga, 1)}
            unit="GAL"
          />
        </div>
      </ToolCard>

      {/* LGA Tote Volume */}
      <ToolCard
        tool={HYDRATION_TOOLS.lgaTote}
        example={lgaToteEx}
        formula="LGA Tote Volume (gal) = Cap Factor × Strap (in) — 12.33 gal/in for a 750-gal gel tote"
      >
        <div className="flex gap-3 mb-3">
          <NumField
            label="LGA Strap (IN)"
            field={lgaStrap}
            step="0.1"
            placeholder="e.g. 18 in"
          />
          <ToteSelect choice={lgaToteType} />
        </div>
        <ResultTile
          label="LGA Tote Volume"
          value={showWhen(lgaToteReady, lgaToteGal, 1)}
          unit="GAL"
          emphasize
          className="tile"
        />
      </ToolCard>

      {/* End LGA Tote Volume */}
      <ToolCard
        tool={HYDRATION_TOOLS.endTote}
        example={endEx}
        formula="End Volume = Start Volume − LGA Needed · End Strap = End Vol / Cap Factor"
      >
        <div className="grid-2 mb-3">
          <NumField
            label="Start Strap (IN)"
            field={endStrap}
            step="0.1"
            placeholder="e.g. 40 in"
            className=""
          />
          <ToteSelect choice={endToteType} />
          <NumField
            label="LGA Needed (GAL)"
            field={endNeed}
            step="0.1"
            placeholder="e.g. 50 gal"
            className=""
          />
          <NumField
            label="Or Start Volume (GAL)"
            field={endStartVolManual}
            step="0.1"
            placeholder="auto from strap"
            className=""
          />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="Start Volume"
            value={showWhen(endStartReady, endStartVol, 1)}
            unit="GAL"
          />
          <ResultTile
            label="End Volume"
            value={showWhen(endReady, endVol, 1)}
            unit="GAL"
            emphasize
          />
          <ResultTile
            label="End Strap"
            value={showWhen(endReady && endCap > 0, endStrapOut, 1)}
            unit="IN"
          />
        </div>
      </ToolCard>

      {/* Mid-Stage Tote Swap */}
      <ToolCard
        tool={HYDRATION_TOOLS.toteSwap}
        example={swapEx}
        formula="T1 Gel = (T1 Start − T1 Swap) × Fac · T2 End = T2 Start − max(0, Total − T1 Gel) / Fac"
      >
        <div className="grid-2 mb-3">
          <NumField
            label="Tote 1 Start Strap (IN)"
            field={ts1Start}
            step="0.5"
            placeholder="e.g. 10 in"
            className=""
          />
          <NumField
            label="Tote 1 Swap Strap (IN)"
            field={ts1Swap}
            step="0.5"
            placeholder="e.g. 3.5 in"
            className=""
          />
          <NumField
            label="Tote 2 Start Strap (IN)"
            field={ts2Start}
            step="0.5"
            placeholder="e.g. 58 in"
            className=""
          />
          <NumField
            label="Stage Gel Used (GAL)"
            field={tsTotal}
            placeholder="e.g. 200 gal"
            className=""
          />
        </div>
        <div className="mb-3">
          <ToteSelect choice={tsToteType} />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="Gel From Tote 1"
            value={showWhen(ts1Ready, ts1Gel, 1)}
            unit="GAL"
          />
          <ResultTile
            label="Tote 2 Ending Strap"
            value={showWhen(ts2Ready, ts2EndStrap, 1)}
            unit="IN"
            emphasize
          />
        </div>
      </ToolCard>
    </ToolSection>
  );
}
