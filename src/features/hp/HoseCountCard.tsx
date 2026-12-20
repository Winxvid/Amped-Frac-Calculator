import { useState } from 'react';
import { ToolCard } from '../../components/tools/ToolCard';
import { NumField, ResultTile } from '../../components/ui/NumField';
import { useNavigation } from '../../context/NavigationContext';
import { useExample } from '../../hooks/useExample';
import { useNum } from '../../hooks/useNum';
import { useStageField } from '../../hooks/useStageField';
import { DASH, fmtNum } from '../../lib/numeric';
import {
  HOSE_SIZES,
  HOSE_SPECS,
  SUCTION_DERATE_PCT,
  compareHoseSizes,
  evaluateHoseSide,
  type HoseGuardrail,
  type HoseSizeIn,
} from './hoseCount';
import { HP_TOOLS } from './tools';

function SizePills({
  label,
  value,
  onChange,
}: {
  label: string;
  value: HoseSizeIn;
  onChange: (size: HoseSizeIn) => void;
}) {
  return (
    <div className="mb-3">
      <div className="lbl">{label}</div>
      <div className="hose-size-row" role="group" aria-label={label}>
        {HOSE_SIZES.map((size) => (
          <button
            key={size}
            type="button"
            className={`quick-btn${value === size ? ' sel' : ''}`}
            aria-pressed={value === size}
            aria-label={`${label} ${size} inch`}
            onClick={() => onChange(size)}
          >
            {size}"
          </button>
        ))}
      </div>
    </div>
  );
}

function GuardrailList({ notes }: { notes: HoseGuardrail[] }) {
  if (notes.length === 0) return null;
  return (
    <div className="hose-callout-stack">
      {notes.map((note) => (
        <div key={note.title} className={`hose-callout ${note.tone}`}>
          <strong>{note.title}</strong>
          {note.body}
        </div>
      ))}
    </div>
  );
}

export function HoseCountCard() {
  const { openBulletin } = useNavigation();
  const hoseClean = useStageField('cleanRate');
  const hoseDirty = useStageField('slurryRate');
  const customSuction = useNum('', { min: 0.1 });
  const customDischarge = useNum('', { min: 0.1 });
  const [suctionSize, setSuctionSize] = useState<HoseSizeIn>(4);
  const [dischargeSize, setDischargeSize] = useState<HoseSizeIn>(4);
  const [longSuction, setLongSuction] = useState(false);

  const suctionSpec = HOSE_SPECS[suctionSize];
  const dischargeSpec = HOSE_SPECS[dischargeSize];

  const suction = hoseClean.filled
    ? evaluateHoseSide({
        side: 'suction',
        size: suctionSize,
        rateBpm: hoseClean.num,
        customBpm: customSuction.filled ? customSuction.num : null,
        derate: longSuction,
      })
    : null;
  const discharge = hoseDirty.filled
    ? evaluateHoseSide({
        side: 'discharge',
        size: dischargeSize,
        rateBpm: hoseDirty.num,
        customBpm: customDischarge.filled ? customDischarge.num : null,
      })
    : null;

  const compareReady = hoseClean.filled || hoseDirty.filled;
  const compareRows = compareHoseSizes({
    cleanBpm: hoseClean.filled ? hoseClean.num : null,
    dirtyBpm: hoseDirty.filled ? hoseDirty.num : null,
    derate: longSuction,
  });

  const resetHoseUi = () => {
    setSuctionSize(4);
    setDischargeSize(4);
    setLongSuction(false);
    customSuction.setSample('');
    customDischarge.setSample('');
  };
  const exampleBase = useExample(
    [
      [hoseClean, '120'],
      [hoseDirty, '95'],
      [customSuction, ''],
      [customDischarge, ''],
    ],
    resetHoseUi,
  );
  const example = {
    ...exampleBase,
    clear: () => {
      exampleBase.clear();
      resetHoseUi();
    },
  };

  const onSuctionSize = (size: HoseSizeIn) => {
    setSuctionSize(size);
    customSuction.set('');
  };
  const onDischargeSize = (size: HoseSizeIn) => {
    setDischargeSize(size);
    customDischarge.set('');
  };

  return (
    <ToolCard
      tool={HP_TOOLS.hoseCount}
      example={example}
      formula='Hoses = ceil(rate ÷ effective BPM/hose). Velocity (ft/s) ≈ 17.16 × BPM / D². 4" standards: 10 BPM suction / 15 BPM discharge.'
    >
      <div className="grid-2 mb-3">
        <NumField label="Max Clean Rate (BPM)" field={hoseClean} placeholder="e.g. 120 BPM" />
        <NumField label="Max Dirty Rate (BPM)" field={hoseDirty} placeholder="e.g. 95 BPM" />
      </div>

      <SizePills label="Suction Hose Size" value={suctionSize} onChange={onSuctionSize} />
      <div className="hose-std-note">
        Standard {suctionSpec.suctionStandardBpm} BPM/hose · {suctionSpec.suctionMaxNote} · area{' '}
        {suctionSpec.areaRatioVs4.toFixed(2)}× vs 4"
      </div>
      <SizePills label="Discharge Hose Size" value={dischargeSize} onChange={onDischargeSize} />
      <div className="hose-std-note">
        Standard {dischargeSpec.dischargeStandardBpm} BPM/hose · {dischargeSpec.dischargeMaxNote} ·
        area {dischargeSpec.areaRatioVs4.toFixed(2)}× vs 4"
      </div>

      <div className="hose-derate-row">
        <div>
          <div className="hose-derate-title">
            Long suction run (50+ ft) / tight bends / low tank head (−{SUCTION_DERATE_PCT}%)
          </div>
          <div className="hose-derate-sub">
            Field range is 15–20%. This calculator applies −{SUCTION_DERATE_PCT}% to suction
            capacity only.
          </div>
        </div>
        <label className="toggle">
          <input
            type="checkbox"
            aria-label={`Long suction run derate −${SUCTION_DERATE_PCT}%`}
            checked={longSuction}
            onChange={(e) => setLongSuction(e.target.checked)}
          />
          <div className="toggle-track" />
          <div className="toggle-thumb" />
        </label>
      </div>

      <div className="grid-2 mb-3">
        <NumField
          label="Custom Suction BPM / Hose"
          field={customSuction}
          step="0.1"
          placeholder={`std ${suctionSpec.suctionStandardBpm}`}
        />
        <NumField
          label="Custom Discharge BPM / Hose"
          field={customDischarge}
          step="0.1"
          placeholder={`std ${dischargeSpec.dischargeStandardBpm}`}
        />
      </div>

      <div className="grid-2 gap-2 mb-3">
        <ResultTile
          label="# Suction Hoses"
          value={suction ? String(suction.count) : DASH}
          unit={
            suction
              ? `${suctionSize}" · ${fmtNum(suction.capacityBpm, suction.derated || customSuction.filled ? 1 : 0)} BPM/hose`
              : `${suctionSize}" suction`
          }
          emphasize
        />
        <ResultTile
          label="# Discharge Hoses"
          value={discharge ? String(discharge.count) : DASH}
          unit={
            discharge
              ? `${dischargeSize}" · ${fmtNum(discharge.capacityBpm, customDischarge.filled ? 1 : 0)} BPM/hose`
              : `${dischargeSize}" discharge`
          }
        />
      </div>
      <div className="grid-2 gap-2 mb-3">
        <ResultTile
          label="Suction BPM / Hose"
          value={suction ? fmtNum(suction.bpmEach, 1) : DASH}
          unit="BPM"
        />
        <ResultTile
          label="Discharge BPM / Hose"
          value={discharge ? fmtNum(discharge.bpmEach, 1) : DASH}
          unit="BPM"
        />
      </div>
      <div className="grid-2 gap-2 mb-3">
        <ResultTile
          label="Suction Velocity"
          value={suction ? fmtNum(suction.velocityFtS, 2) : DASH}
          unit="FT/S"
          emphasize
        />
        <ResultTile
          label="Discharge Velocity"
          value={discharge ? fmtNum(discharge.velocityFtS, 2) : DASH}
          unit="FT/S"
          emphasize
        />
      </div>

      {suction ? <GuardrailList notes={suction.guardrails} /> : null}
      {discharge ? <GuardrailList notes={discharge.guardrails} /> : null}

      <div className="lbl mt-3">Compare All Sizes</div>
      <div className="tbl-wrap mb-3">
        <table className="tbl hose-compare-tbl">
          <thead>
            <tr>
              <th>Size</th>
              <th className="tbl-right">Suction</th>
              <th className="tbl-right">Discharge</th>
            </tr>
          </thead>
          <tbody>
            {compareRows.map((row) => (
              <tr key={row.size}>
                <td>
                  {row.size}" · {HOSE_SPECS[row.size].areaRatioVs4.toFixed(2)}×
                </td>
                <td className="tbl-right">
                  {compareReady && hoseClean.filled ? `${row.suctionCount}×` : DASH}
                </td>
                <td className="tbl-right">
                  {compareReady && hoseDirty.filled ? `${row.dischargeCount}×` : DASH}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {compareReady ? (
        <div className="hose-std-note">
          {hoseClean.filled
            ? `At ${fmtNum(hoseClean.num, 1)} BPM clean: ${compareRows
                .map((r) => `${r.suctionCount}× ${r.size}"`)
                .join(' / ')} suction`
            : null}
          {hoseClean.filled && hoseDirty.filled ? '; ' : null}
          {hoseDirty.filled
            ? `${fmtNum(hoseDirty.num, 1)} BPM dirty: ${compareRows
                .map((r) => `${r.dischargeCount}× ${r.size}"`)
                .join(' / ')} discharge`
            : null}
          {longSuction ? ` (suction derated −${SUCTION_DERATE_PCT}%)` : ''}.
        </div>
      ) : (
        <div className="hose-std-note">Enter a clean or dirty rate to compare 4", 6", and 8".</div>
      )}

      <details className="hose-ref">
        <summary>Field Rules &amp; Benchmarks</summary>
        <div className="hose-ref-body">
          <div className="tbl-wrap mb-3">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Hose</th>
                  <th className="tbl-right">Area</th>
                  <th className="tbl-right">Suct. std / max</th>
                  <th className="tbl-right">Disch. std / max</th>
                </tr>
              </thead>
              <tbody>
                {HOSE_SIZES.map((size) => {
                  const spec = HOSE_SPECS[size];
                  return (
                    <tr key={size}>
                      <td>{size}"</td>
                      <td className="tbl-right">{spec.areaRatioVs4.toFixed(2)}×</td>
                      <td className="tbl-right">
                        {spec.suctionStandardBpm} / {spec.suctionMaxBpm}
                      </td>
                      <td className="tbl-right">
                        {spec.dischargeStandardBpm} / {spec.dischargeMaxBpm}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <ul className="hose-ref-list">
            <li>
              Long runs (50+ ft), tight bends, or low tank head: derate suction 15–20%. This card
              uses −{SUCTION_DERATE_PCT}% when the toggle is on.
            </li>
            <li>
              2+ PPA slurry: stay on the lower end of discharge. Keep 6"/8" slurry above ~8–10 ft/s
              so sand does not settle, and below 18–20 ft/s to limit liner and coupling washout.
            </li>
            <li>
              Minimum bend radius (manufacturer-dependent): 6" hardwall ~16–31 in; 8" ~18–32 in.
              Tight bends kink hardwall and can vacuum-collapse suction hose.
            </li>
            <li>
              6" suction ceiling 25 BPM is for short, flooded-head runs only. 8" discharge above 60
              BPM carries water-hammer risk on a sudden shutdown.
            </li>
          </ul>
        </div>
      </details>

      <button
        type="button"
        className="btn btn-ghost"
        style={{ minHeight: 44, marginTop: 8, width: '100%' }}
        onClick={() => openBulletin('hoses', 'hp')}
      >
        Read Suction &amp; Discharge Hose Bulletin
      </button>
    </ToolCard>
  );
}
