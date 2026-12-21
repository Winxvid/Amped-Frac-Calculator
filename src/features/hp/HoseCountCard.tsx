import { useEffect, useState } from 'react';
import { ToolCard } from '../../components/tools/ToolCard';
import { NumField, ResultTile } from '../../components/ui/NumField';
import { useNavigation } from '../../context/NavigationContext';
import { useExample } from '../../hooks/useExample';
import { useNum } from '../../hooks/useNum';
import { useStageField } from '../../hooks/useStageField';
import { DASH, fmtNum } from '../../lib/numeric';
import {
  ALL_FOUR_PORTS,
  HOSE_SIZES,
  HOSE_SPECS,
  MAX_BIG_PORTS,
  PORT_PRESETS,
  SUCTION_DERATE_PCT,
  compareBlenderSetups,
  evaluateMixedRigUp,
  loadBlenderPorts,
  presetIdForLayout,
  saveBlenderPorts,
  type CustomCaps,
  type HoseGuardrail,
  type HoseSide,
  type MixedRigUp,
  type PortLayout,
  type PortPresetId,
} from './hoseCount';
import { HP_TOOLS } from './tools';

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

function PortStepper({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="hose-stepper">
      <div className="lbl">{label}</div>
      <div className="hose-stepper-row">
        <button
          type="button"
          className="quick-btn"
          aria-label={`Decrease ${label}`}
          disabled={value <= 0}
          onClick={() => onChange(value - 1)}
        >
          −
        </button>
        <div className="hose-stepper-val" aria-live="polite">
          {value}
        </div>
        <button
          type="button"
          className="quick-btn"
          aria-label={`Increase ${label}`}
          disabled={value >= MAX_BIG_PORTS}
          onClick={() => onChange(value + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}

function PortControls({
  side,
  layout,
  customOpen,
  onPreset,
  onCustom,
  onLayout,
}: {
  side: HoseSide;
  layout: PortLayout;
  customOpen: boolean;
  onPreset: (id: PortPresetId) => void;
  onCustom: () => void;
  onLayout: (next: PortLayout) => void;
}) {
  const selected = customOpen ? 'custom' : presetIdForLayout(layout);
  const title = side === 'suction' ? 'Suction blender ports' : 'Discharge blender ports';
  return (
    <div className="mb-3">
      <div className="lbl">{title}</div>
      <div className="hose-size-row" role="group" aria-label={title}>
        {PORT_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className={`quick-btn${selected === preset.id ? ' sel' : ''}`}
            aria-pressed={selected === preset.id}
            aria-label={`${title} ${preset.label}`}
            onClick={() => onPreset(preset.id)}
          >
            {preset.label}
          </button>
        ))}
        <button
          type="button"
          className={`quick-btn${selected === 'custom' ? ' sel' : ''}`}
          aria-pressed={selected === 'custom'}
          aria-label={`${title} Custom`}
          onClick={onCustom}
        >
          Custom
        </button>
      </div>
      {customOpen ? (
        <div className="hose-custom-ports">
          <PortStepper
            label={`${side} 8" ports`}
            value={layout.ports8}
            onChange={(ports8) => onLayout({ ...layout, ports8 })}
          />
          <PortStepper
            label={`${side} 6" ports`}
            value={layout.ports6}
            onChange={(ports6) => onLayout({ ...layout, ports6 })}
          />
        </div>
      ) : null}
      <div className="hose-std-note">
        Big ports first, then auto-fill the rest with 4". Available:{' '}
        {layout.ports8}× 8", {layout.ports6}× 6".
      </div>
    </div>
  );
}

function RigUpBlock({
  title,
  result,
}: {
  title: string;
  result: MixedRigUp | null;
}) {
  return (
    <div className="hose-rigup mb-3">
      <div className="lbl">{title}</div>
      <div className="hose-rigup-headline">{result ? result.headline : DASH}</div>
      <div className="hose-rigup-sub">{result ? result.capacityNote : 'Enter a rate'}</div>
      {result?.unusedNote ? <div className="hose-std-note">{result.unusedNote}</div> : null}
      {result ? (
        <div className="hose-split-row">
          {result.splits.map((split) => (
            <span key={split.size}>
              {fmtNum(split.bpmEach, 1)} BPM {split.size === 4 ? 'per' : 'through'} {split.size}"
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function HoseCountCard() {
  const { openBulletin } = useNavigation();
  const hoseClean = useStageField('cleanRate');
  const hoseDirty = useStageField('slurryRate');
  const customSuct4 = useNum('', { min: 0.1 });
  const customSuct6 = useNum('', { min: 0.1 });
  const customSuct8 = useNum('', { min: 0.1 });
  const customDis4 = useNum('', { min: 0.1 });
  const customDis6 = useNum('', { min: 0.1 });
  const customDis8 = useNum('', { min: 0.1 });
  const [ports, setPorts] = useState(() => loadBlenderPorts());
  const [suctionCustom, setSuctionCustom] = useState(
    () => presetIdForLayout(loadBlenderPorts().suction) === 'custom',
  );
  const [dischargeCustom, setDischargeCustom] = useState(
    () => presetIdForLayout(loadBlenderPorts().discharge) === 'custom',
  );
  const [longSuction, setLongSuction] = useState(false);

  useEffect(() => {
    saveBlenderPorts(ports);
  }, [ports]);

  const suctionCaps: CustomCaps = {
    4: customSuct4.filled ? customSuct4.num : null,
    6: customSuct6.filled ? customSuct6.num : null,
    8: customSuct8.filled ? customSuct8.num : null,
  };
  const dischargeCaps: CustomCaps = {
    4: customDis4.filled ? customDis4.num : null,
    6: customDis6.filled ? customDis6.num : null,
    8: customDis8.filled ? customDis8.num : null,
  };

  const suction = hoseClean.filled
    ? evaluateMixedRigUp({
        side: 'suction',
        rateBpm: hoseClean.num,
        layout: ports.suction,
        customCaps: suctionCaps,
        derate: longSuction,
      })
    : null;
  const discharge = hoseDirty.filled
    ? evaluateMixedRigUp({
        side: 'discharge',
        rateBpm: hoseDirty.num,
        layout: ports.discharge,
        customCaps: dischargeCaps,
      })
    : null;

  const compareReady = hoseClean.filled || hoseDirty.filled;
  const compareRows = compareBlenderSetups({
    cleanBpm: hoseClean.filled ? hoseClean.num : null,
    dirtyBpm: hoseDirty.filled ? hoseDirty.num : null,
    derate: longSuction,
  });

  const example = useExample([
    [hoseClean, '100'],
    [hoseDirty, '100'],
  ]);

  const setSideLayout = (side: HoseSide, layout: PortLayout) => {
    setPorts((prev) => ({ ...prev, [side]: layout }));
  };

  const applyPreset = (side: HoseSide, id: PortPresetId) => {
    const preset = PORT_PRESETS.find((p) => p.id === id);
    if (!preset) return;
    setSideLayout(side, { ports8: preset.ports8, ports6: preset.ports6 });
    if (side === 'suction') setSuctionCustom(false);
    else setDischargeCustom(false);
  };

  const resetPorts = () => {
    setPorts({ suction: { ...ALL_FOUR_PORTS }, discharge: { ...ALL_FOUR_PORTS } });
    setSuctionCustom(false);
    setDischargeCustom(false);
  };

  return (
    <ToolCard
      tool={HP_TOOLS.hoseCount}
      example={example}
      formula='Pick available 8" and 6" ports, then fill the rest with 4". Parallel velocity ≈ 17.16 × rate / (n8×64 + n6×36 + n4×16).'
    >
      <div className="grid-2 mb-3">
        <NumField label="Max Clean Rate (BPM)" field={hoseClean} placeholder="e.g. 100 BPM" />
        <NumField label="Max Dirty Rate (BPM)" field={hoseDirty} placeholder="e.g. 100 BPM" />
      </div>

      <PortControls
        side="suction"
        layout={ports.suction}
        customOpen={suctionCustom}
        onPreset={(id) => applyPreset('suction', id)}
        onCustom={() => setSuctionCustom(true)}
        onLayout={(layout) => setSideLayout('suction', layout)}
      />
      <PortControls
        side="discharge"
        layout={ports.discharge}
        customOpen={dischargeCustom}
        onPreset={(id) => applyPreset('discharge', id)}
        onCustom={() => setDischargeCustom(true)}
        onLayout={(layout) => setSideLayout('discharge', layout)}
      />

      <div className="hose-persist-row">
        <div className="hose-std-note" style={{ margin: 0 }}>
          Blender port layout is saved on this phone. Reset to All 4" when you change units.
        </div>
        <button type="button" className="example-btn" onClick={resetPorts}>
          Reset ports
        </button>
      </div>

      <div className="hose-derate-row">
        <div>
          <div className="hose-derate-title">
            Long suction run (50+ ft) / tight bends / low tank head (−{SUCTION_DERATE_PCT}%)
          </div>
          <div className="hose-derate-sub">
            Field range is 15–20%. This calculator applies −{SUCTION_DERATE_PCT}% to every suction
            hose size.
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

      <details className="hose-ref mb-3">
        <summary>Advanced / Custom Rates</summary>
        <div className="hose-ref-body">
          <div className="hose-std-note">
            Leave blank to use the field standards. Custom suction rates still take the −
            {SUCTION_DERATE_PCT}% derate when that toggle is on.
          </div>
          <div className="grid-3 mb-3">
            <NumField label='Suction 4" BPM' field={customSuct4} step="0.1" placeholder="std 10" />
            <NumField label='Suction 6" BPM' field={customSuct6} step="0.1" placeholder="std 22" />
            <NumField label='Suction 8" BPM' field={customSuct8} step="0.1" placeholder="std 40" />
          </div>
          <div className="grid-3">
            <NumField label='Discharge 4" BPM' field={customDis4} step="0.1" placeholder="std 15" />
            <NumField label='Discharge 6" BPM' field={customDis6} step="0.1" placeholder="std 30" />
            <NumField label='Discharge 8" BPM' field={customDis8} step="0.1" placeholder="std 55" />
          </div>
        </div>
      </details>

      <RigUpBlock title="Suction rig-up" result={suction} />
      <RigUpBlock title="Discharge rig-up" result={discharge} />

      <div className="grid-2 gap-2 mb-3">
        <ResultTile
          label="Suction Velocity"
          value={suction ? fmtNum(suction.velocityFtS, 2) : DASH}
          unit={suction ? `FT/S across all ${suction.totalHoses} hoses` : 'FT/S'}
          emphasize
        />
        <ResultTile
          label="Discharge Velocity"
          value={discharge ? fmtNum(discharge.velocityFtS, 2) : DASH}
          unit={discharge ? `FT/S across all ${discharge.totalHoses} hoses` : 'FT/S'}
          emphasize
        />
      </div>

      {suction ? <GuardrailList notes={suction.guardrails} /> : null}
      {discharge ? <GuardrailList notes={discharge.guardrails} /> : null}

      <div className="lbl mt-3">Compare Common Blender Setups</div>
      <div className="tbl-wrap mb-3">
        <table className="tbl hose-compare-tbl">
          <thead>
            <tr>
              <th>Blender</th>
              <th>Suction</th>
              <th>Discharge</th>
            </tr>
          </thead>
          <tbody>
            {compareRows.map((row) => (
              <tr key={row.id}>
                <td>{row.label}</td>
                <td>{compareReady && hoseClean.filled && row.suction ? row.suction.headline : DASH}</td>
                <td>
                  {compareReady && hoseDirty.filled && row.discharge ? row.discharge.headline : DASH}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {compareReady ? (
        <div className="hose-std-note">
          Realistic blender ports, then 4" fill
          {longSuction ? ` · suction derated −${SUCTION_DERATE_PCT}%` : ''}.
        </div>
      ) : (
        <div className="hose-std-note">Enter a clean or dirty rate to compare common blender setups.</div>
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
              Most blenders only have a few 6" or 8" ports. Hook those first, then fill the remaining
              rate with 4" hoses. Do not plan a 3× 8" suction manifold unless the blender actually
              has three 8" ports.
            </li>
            <li>
              Parallel hoses share one velocity because flow splits with D². Area weights: 4"=16,
              6"=36, 8"=64.
            </li>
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
