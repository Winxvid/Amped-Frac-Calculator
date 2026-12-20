import { useMemo, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { ToolCard } from '../../components/tools/ToolCard';
import { ToolSection } from '../../components/tools/ToolSection';
import { LinkBadge, NumField, ResultTile } from '../../components/ui/NumField';
import { useExample } from '../../hooks/useExample';
import { useNum } from '../../hooks/useNum';
import { useStageField } from '../../hooks/useStageField';
import { F } from '../../lib/formulas';
import { DASH, allFilled, fmtInt, fmtNum, showWhen } from '../../lib/numeric';
import { BASE_GEARS, EXTRA_GEARS } from '../shared/fieldData';
import { HP_CATEGORIES, HP_TOOLS } from './tools';
import {
  DEFAULT_PUMP_EFFICIENCY,
  FLUID_ENDS,
  FLUID_END_IDS,
  isFluidEndId,
  isPumpTypeId,
  isTransmissionId,
  PLUNGER_PRESETS,
  PUMP_SPECS,
  TRANSMISSION_GEARS,
  TRANSMISSION_IDS,
  bblPerRev,
  type EngineRating,
} from './pumps';
import {
  availableHhp,
  gearCurvePoints,
  gearRatio as lookupGearRatio,
  pressureLimitPsi,
  pumpRateBpm,
} from './pumpCurve';
import { PumpCurveChart } from './PumpCurveChart';
import {
  hhpPerPump,
  maxSafePsi,
  plungerAreaIn2,
  rodLoadBand,
  rodLoadLbf,
  rodLoadPercent,
} from './rodLoad';
import { useNavigation } from '../../context/NavigationContext';

const TAB = 'hp';

const GEAR_RATIOS: Record<string, Record<number, number>> = {
  'TH55-E70': { 1: 6.248, 2: 4.585, 3: 3.378, 4: 2.484, 5: 1.831, 6: 1.357, 7: 1.0 },
  CX48: { 1: 3.339, 2: 2.453, 3: 2.2, 4: 1.808, 5: 1.616, 6: 1.359, 7: 1.191, 8: 0.999 },
  Allison: { 1: 3.75, 2: 2.69, 3: 2.2, 4: 1.77, 5: 1.58, 6: 1.27, 7: 1.0, 8: 0.72 },
  'TH55-E90': {
    1: 4.672,
    2: 3.429,
    3: 3.029,
    4: 2.526,
    5: 2.222,
    6: 1.849,
    7: 1.638,
    8: 1.357,
    9: 1.0,
  },
  TH350: { 1: 2.52, 2: 1.52, 3: 1.0 },
};

const ALL_GEARS = [...BASE_GEARS, ...EXTRA_GEARS];

type GoSolution = {
  gearCounts: Record<number, number>;
  achievedRate: number;
  error: number;
  spread: number;
  numTypes: number;
  midCount: number;
  midPct: number;
  score: number;
};

function gearOrd(n: number) {
  if (n === 1) return '1st';
  if (n === 2) return '2nd';
  if (n === 3) return '3rd';
  return `${n}th`;
}

function gearLabel(g: number) {
  return `${gearOrd(g)} Gear`;
}

function formatGearCounts(gearCounts: Record<number, number>) {
  return Object.entries(gearCounts)
    .filter(([, c]) => c > 0)
    .sort(([a], [b]) => +a - +b)
    .map(([g, c]) => `${c}×${gearOrd(+g)}`)
    .join(', ');
}

function GearAssignmentTable({
  sol,
  pumpCount,
}: {
  sol: GoSolution;
  pumpCount: number;
}) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead>
            <tr>
              <th style={{ textAlign: 'left', width: '32%' }}>Gear</th>
              <th className="tbl-right">Pumps</th>
              <th className="tbl-right">Rate</th>
              <th className="tbl-right">Contrib</th>
              <th className="tbl-right">Fleet</th>
            </tr>
          </thead>
          <tbody>
            {ALL_GEARS.map(([g, gr]) => {
              const cnt = sol.gearCounts[g] || 0;
              if (!cnt) return null;
              const isMid = g >= 4 && g <= 6;
              const pct = Math.round((cnt / pumpCount) * 100);
              return (
                <tr key={g} className={isMid ? 'gear-mid-row' : undefined}>
                  <td style={{ fontWeight: 700, padding: '9px 6px' }}>{gearLabel(g)}</td>
                  <td
                    className="tbl-right font-display"
                    style={{
                      fontWeight: 900,
                      color: isMid ? 'var(--brand)' : 'var(--text)',
                      padding: '9px 6px',
                    }}
                  >
                    {cnt}
                  </td>
                  <td
                    className="tbl-right"
                    style={{
                      color: 'var(--text2)',
                      fontFamily: 'monospace',
                      padding: '9px 6px',
                    }}
                  >
                    {gr.toFixed(1)}
                  </td>
                  <td
                    className="tbl-right"
                    style={{
                      fontFamily: 'monospace',
                      fontWeight: 600,
                      padding: '9px 6px',
                    }}
                  >
                    {(cnt * gr).toFixed(1)}
                  </td>
                  <td
                    className="tbl-right"
                    style={{
                      color: 'var(--text2)',
                      fontFamily: 'monospace',
                      padding: '9px 6px',
                    }}
                  >
                    {pct}%
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function goSolve(
  numPumps: number,
  target: number,
  gears: [number, number][],
): GoSolution[] {
  const candidates: GoSolution[] = [];
  const counts: Record<number, number> = {};

  function bt(idx: number, rem: number, rate: number) {
    if (idx === gears.length) {
      if (rem !== 0) return;
      let mid = 0;
      let minG = 999;
      let maxG = 0;
      let used = 0;
      for (const [gStr, c] of Object.entries(counts)) {
        const gc = +gStr;
        const cnt = +c;
        if (cnt > 0) {
          used++;
          if (gc >= 4 && gc <= 6) mid += cnt;
          minG = Math.min(minG, gc);
          maxG = Math.max(maxG, gc);
        }
      }
      const spread = used > 0 ? maxG - minG : 0;
      const midPct = (mid / numPumps) * 100;
      const err = Math.abs(rate - target);
      const score = err * 1200 + spread * 25 + used * 12 - midPct * 4;
      candidates.push({
        gearCounts: { ...counts },
        achievedRate: rate,
        error: err,
        spread,
        numTypes: used,
        midCount: mid,
        midPct,
        score,
      });
      return;
    }
    const [g, r] = gears[idx];
    for (let c = 0; c <= rem; c++) {
      counts[g] = c;
      bt(idx + 1, rem - c, rate + c * r);
    }
    counts[g] = 0;
  }

  bt(0, numPumps, 0);
  return candidates.sort((a, b) => a.score - b.score).slice(0, 5);
}

export function HpPage() {
  const { theme } = useTheme();
  const { openBulletin } = useNavigation();
  const isAmped = theme.profileId === 'amped';

  // Stage energy
  const rate = useStageField('cleanRate');
  const psi = useStageField('treatingPressure');
  const pumps = useStageField('activePumps', { min: 1 });
  const totPumps = useStageField('pumpsOnLocation', { min: 1 });
  const rating = useStageField('pumpHp');
  const mechEff = useStageField('pumpEff');

  // Rod load / pump curve checker
  const [rlPump, setRlPump] = useState('');
  const [rlTrans, setRlTrans] = useState('');
  const [rlGear, setRlGear] = useState('');
  const [rlEngine, setRlEngine] = useState<EngineRating>('2500');
  const rlBore = useNum();
  const rlStroke = useNum();
  const rlPlungers = useNum('', { min: 1 });
  const rlPsi = useStageField('treatingPressure');
  const rlMaxLoad = useNum();
  const rlFluidPsi = useNum();
  const rlPinion = useNum();
  const rlRpm = useNum();
  const rlEff = useNum();
  const rlRate = useNum();

  // Hose counts
  const hoseClean = useNum();
  const hoseDirty = useNum();

  // Torque
  const tRpm = useNum();
  const tLbFt = useNum();
  const tInHp = useNum();

  // Pump disp
  const pdBore = useNum();
  const pdStroke = useNum();
  const pdPlungers = useNum('', { min: 1 });
  const pdPinion = useNum();
  const pdRatio = useNum();
  const pdEff = useNum();

  // Iron limit
  const ilId = useNum();
  const ilHhp = useNum();
  const ilRate = useStageField('slurryRate');

  // Transmission
  const [transType, setTransType] = useState('');
  const [transGear, setTransGear] = useState('');
  const transEngine = useNum();

  // Pump rate from fluid end
  const [prType, setPrType] = useState('');
  const prEff = useNum();
  const prPe = useNum();

  // Gear optimizer
  const goPumps = useStageField('activePumps', { min: 1, max: 30 });
  const goTarget = useNum();
  const [goExtreme, setGoExtreme] = useState(false);
  const [goExcludeFifth, setGoExcludeFifth] = useState(false);
  const [goSols, setGoSols] = useState<GoSolution[]>([]);
  const [goSolvedFor, setGoSolvedFor] = useState(0);
  const [goSelIdx, setGoSelIdx] = useState(0);
  const [goShow, setGoShow] = useState(false);
  const [goBusy, setGoBusy] = useState(false);

  const exStage = useExample([
    [psi, '8500'],
    [pumps, '12'],
    [rate, '80'],
    [totPumps, '14'],
    [rating, '2500'],
    [mechEff, '90'],
  ]);
  const applyPumpDefaults = (type: string) => {
    setRlPump(type);
    if (isFluidEndId(type)) {
      const spec = FLUID_ENDS[type];
      rlBore.set(String(spec.bore));
      rlStroke.set(String(spec.stroke));
      rlPlungers.set(String(spec.plungers));
      rlMaxLoad.set(String(spec.maxRodLoadLbf));
      rlFluidPsi.set(String(spec.maxPsi));
      rlPinion.set(String(spec.pinionRatio));
    }
  };
  const exRod = useExample(
    [
      [rlBore, '4.5'],
      [rlStroke, '8'],
      [rlPlungers, '5'],
      [rlPsi, '8500'],
      [rlMaxLoad, '225000'],
      [rlFluidPsi, '12400'],
      [rlPinion, '6.353'],
      [rlRpm, '1800'],
      [rlEff, '95'],
    ],
    () => {
      setRlPump('GD_2500Q');
      setRlTrans('CX48-P2300/TH48');
      setRlGear('4');
      setRlEngine('2500');
    },
  );
  const exHose = useExample([
    [hoseClean, '120'],
    [hoseDirty, '95'],
  ]);
  const exTorque = useExample([
    [tRpm, '2100'],
    [tLbFt, '5625'],
    [tInHp, '2250'],
  ]);
  const exPump = useExample([
    [pdBore, '4.5'],
    [pdStroke, '8'],
    [pdPlungers, '3'],
    [pdPinion, '1500'],
    [pdRatio, '6.353'],
    [pdEff, '95'],
  ]);
  const exIron = useExample([
    [ilId, '3'],
    [ilHhp, '22500'],
    [ilRate, '85'],
  ]);
  const exTrans = useExample([[transEngine, '1800']], () => {
    setTransType('TH55-E70');
    setTransGear('1');
  });
  const exPumpRate = useExample(
    [
      [prEff, '95'],
      [prPe, '283'],
    ],
    () => setPrType('SPM_TWS_2250'),
  );
  const exGear = useExample(
    [
      [goPumps, '14'],
      [goTarget, '100'],
    ],
    () => setGoShow(false),
  );

  // Stage energy
  const hhpReady = allFilled(rate, psi);
  const totalHhp = F.hhp(rate.num, psi.num);
  const activePumpCount = Math.round(pumps.num);
  const totalPumpCount = Math.round(totPumps.num);
  const perPumpReady = hhpReady && pumps.filled;
  const perPump = activePumpCount > 0 ? totalHhp / activePumpCount : 0;
  const locAvailReady = allFilled(totPumps, rating);
  const locAvail = totalPumpCount * rating.num;
  const activeCap = activePumpCount * rating.num;
  const activeLoadReady = hhpReady && allFilled(pumps, rating) && activeCap > 0;
  const activeLoad = activeCap > 0 ? (totalHhp / activeCap) * 100 : 0;
  const totalLoadReady = hhpReady && locAvailReady && locAvail > 0;
  const totalLoad = locAvail > 0 ? (totalHhp / locAvail) * 100 : 0;
  const reqBhpReady = hhpReady && mechEff.filled && mechEff.num > 0;
  const reqBhp = mechEff.num > 0 ? totalHhp / (mechEff.num / 100) : totalHhp;

  // Hoses
  const suction = Math.ceil(hoseClean.num / 10);
  const discharge = Math.ceil(hoseDirty.num / 15);

  // Torque
  const tBhpReady = allFilled(tRpm, tLbFt);
  const tBhp = (tLbFt.num * tRpm.num) / 5252;
  const tOutReady = allFilled(tRpm, tInHp) && tRpm.num > 0;
  const tOutLbFt = tRpm.num > 0 ? (tInHp.num * 5252) / tRpm.num : 0;

  // Pump disp
  const bblRevReady = allFilled(pdBore, pdStroke, pdPlungers);
  const bblRev =
    Math.round(pdPlungers.num) * ((Math.PI * Math.pow(pdBore.num, 2) * pdStroke.num) / 38808);
  const crankReady = allFilled(pdPinion, pdRatio) && pdRatio.num > 0;
  const crank = pdRatio.num > 0 ? pdPinion.num / pdRatio.num : 0;
  const pumpBpmReady = bblRevReady && crankReady && pdEff.filled;
  const pumpBpm = (pdEff.num / 100) * bblRev * crank;

  // Iron
  const maxRateReady = ilId.filled;
  const maxRate = 2 * ilId.num ** 2;
  const maxPsiReady = allFilled(ilHhp, ilRate) && ilRate.num > 0;
  const maxPsi = ilRate.num > 0 ? (ilHhp.num * 40.8) / ilRate.num : 0;

  // Transmission
  const gearKeys = Object.keys(GEAR_RATIOS[transType] || {})
    .map(Number)
    .sort((a, b) => a - b);
  const gearRatio = GEAR_RATIOS[transType]?.[Number(transGear)] ?? 0;
  const transReady = transEngine.filled && gearRatio > 0;
  const transOutput = gearRatio > 0 ? transEngine.num / gearRatio : 0;

  // Pump rate
  const spec = isPumpTypeId(prType) ? PUMP_SPECS[prType] : undefined;
  const prReady = !!spec && allFilled(prEff, prPe);
  const prBpm = spec ? (prEff.num / 100) * spec.bblPerRev * prPe.num : 0;

  const rlSpec = isFluidEndId(rlPump) ? FLUID_ENDS[rlPump] : undefined;
  const rlAreaReady = rlBore.filled && rlBore.num > 0;
  const rlArea = plungerAreaIn2(rlBore.num);
  const rlLoadReady = rlAreaReady && rlPsi.filled;
  const rlLoad = rodLoadLbf(rlBore.num, rlPsi.num);
  const rlPctReady = rlLoadReady && rlMaxLoad.filled && rlMaxLoad.num > 0;
  const rlPct = rodLoadPercent(rlLoad, rlMaxLoad.num);
  const rlBand = rodLoadBand(rlPct);
  const rlMax = rlAreaReady && rlMaxLoad.filled
    ? maxSafePsi(rlMaxLoad.num, rlBore.num, rlFluidPsi.filled ? rlFluidPsi.num : rlSpec?.maxPsi)
    : null;
  const rlEffFrac = rlEff.filled ? rlEff.num / 100 : DEFAULT_PUMP_EFFICIENCY;
  const rlDispReady = allFilled(rlPlungers, rlBore, rlStroke);
  const rlDisp = rlDispReady ? bblPerRev(rlPlungers.num, rlBore.num, rlStroke.num) : 0;
  const rlGearRatio =
    isTransmissionId(rlTrans) && rlGear ? lookupGearRatio(rlTrans, Number(rlGear)) : null;
  const rlCurveRate =
    rlGearRatio && rlRpm.filled && rlPinion.filled && rlDispReady
      ? pumpRateBpm({
          engineRpm: rlRpm.num,
          gearRatio: rlGearRatio,
          pinionRatio: rlPinion.num,
          plungers: rlPlungers.num,
          boreIn: rlBore.num,
          strokeIn: rlStroke.num,
          efficiency: rlEffFrac,
        })
      : null;
  const rlRateUsed = rlRate.filled ? rlRate.num : rlCurveRate;
  const rlHhpReady = rlRateUsed != null && rlRateUsed > 0 && rlPsi.filled;
  const rlHhp = rlHhpReady ? hhpPerPump(rlRateUsed, rlPsi.num) : 0;
  const rlAvailHhp = rlRpm.filled ? availableHhp(rlRpm.num, rlEngine) : null;
  const rlPsiLimit =
    rlAvailHhp != null && rlRateUsed != null && rlFluidPsi.filled
      ? pressureLimitPsi(rlFluidPsi.num, rlAvailHhp, rlRateUsed)
      : null;
  const rlBarWidth = Math.max(0, Math.min(100, rlPct));
  const rlCurves = useMemo(() => {
    if (!isTransmissionId(rlTrans) || !rlPinion.filled || !rlDispReady || !rlFluidPsi.filled) {
      return [];
    }
    return TRANSMISSION_GEARS[rlTrans]
      .map((ratio, idx) => {
        if (ratio == null) return null;
        const gear = idx + 1;
        return {
          gear,
          active: String(gear) === rlGear,
          points: gearCurvePoints({
            transmission: rlTrans,
            gear,
            pinionRatio: rlPinion.num,
            plungers: rlPlungers.num,
            boreIn: rlBore.num,
            strokeIn: rlStroke.num,
            efficiency: rlEffFrac,
            maxPsi: rlFluidPsi.num,
            engineRating: rlEngine,
          }),
        };
      })
      .filter((c): c is NonNullable<typeof c> => !!c && c.points.length > 0);
  }, [
    rlTrans,
    rlGear,
    rlPinion.filled,
    rlPinion.num,
    rlDispReady,
    rlPlungers.num,
    rlBore.num,
    rlStroke.num,
    rlEffFrac,
    rlFluidPsi.filled,
    rlFluidPsi.num,
    rlEngine,
  ]);

  // Gear range display
  const goN = Math.floor(goPumps.num);
  const goReady = goPumps.filled && goN >= 1;
  const activeGears = useMemo(
    () => (goExtreme ? ALL_GEARS : BASE_GEARS).filter(([gear]) => !goExcludeFifth || gear !== 5),
    [goExtreme, goExcludeFifth],
  );
  const goMin = goReady ? goN * (activeGears[0]?.[1] ?? 0) : null;
  const goMax = goReady ? goN * (activeGears[activeGears.length - 1]?.[1] ?? 0) : null;

  const topMatch = goSols[0];
  const selectedSol = goSols[goSelIdx] ?? goSols[0];
  const goVisible = goShow && !!topMatch && goReady && goSolvedFor === goN;

  const fieldNotes = useMemo(() => {
    if (!selectedSol) return [] as string[];
    const notes: string[] = [];
    const mp = Math.round(selectedSol.midPct);
    notes.push(
      selectedSol.midPct >= 70
        ? `Excellent mid-band concentration — ${mp}% of pumps in 4th–6th gear. Very easy to fine-tune rate on the fly.`
        : `Good balance with ${mp}% in the preferred 4th–6th band.`,
    );
    if (selectedSol.spread <= 2)
      notes.push(`Very tight spread (${selectedSol.spread} gears) — ideal for location monitoring.`);
    else if (selectedSol.spread <= 4)
      notes.push(`Manageable spread of ${selectedSol.spread} gears.`);
    if ((selectedSol.gearCounts[8] || 0) > 0 || (selectedSol.gearCounts[9] || 0) > 0)
      notes.push('⚠️ Extreme gears active. Only approved for critical rate situations.');
    notes.push(
      'Assign the largest group to one pump line or color-code for quick visual checks on location.',
    );
    return notes;
  }, [selectedSol]);

  const runOptimizer = () => {
    if (!goReady || !goTarget.filled) return;
    const numPumps = goN;
    const target = goTarget.num;
    setGoBusy(true);
    // Defer heavy solve so UI can paint busy state
    setTimeout(() => {
      const sols = goSolve(numPumps, target, activeGears);
      setGoSols(sols);
      setGoSolvedFor(numPumps);
      setGoSelIdx(0);
      setGoShow(sols.length > 0);
      setGoBusy(false);
    }, 10);
  };

  const onTransTypeChange = (type: string) => {
    setTransType(type);
    setTransGear('');
  };

  const stageInputs = (
    <>
      <div className="flex gap-3 mb-3">
        <NumField label="Treating PSI" field={psi} placeholder="e.g. 8500 psi" />
        <NumField label="Active Pumps" field={pumps} step="1" placeholder="e.g. 12" />
      </div>
      <div className="mb-3">
        <NumField label="Clean Rate (BPM)" field={rate} step="0.1" placeholder="e.g. 80 BPM" className="" />
      </div>
      <div className="grid-3 mb-1">
        <NumField label="Total Pumps on Loc" field={totPumps} step="1" placeholder="e.g. 14" />
        <NumField label="Pump HP Rating" field={rating} placeholder="e.g. 2500 HP" />
        <NumField label="Efficiency (%)" field={mechEff} placeholder="e.g. 90 %" />
      </div>
    </>
  );

  return (
    <ToolSection
      tab={TAB}
      title="HORSEPOWER, HOSES & IRON"
      subtitle="CALCULATIONS"
      categories={HP_CATEGORIES}
    >
      <ToolCard tool={HP_TOOLS.stageEnergy} example={exStage}>
        {stageInputs}
        <div className="brand-card mt-3 text-center">
          <div className="lbl" style={{ color: 'rgba(255,255,255,0.6)', display: 'block' }}>
            Total Required Horsepower (HHP)
          </div>
          <div className="font-display" style={{ fontSize: 52, fontWeight: 900, color: '#fff' }}>
            {hhpReady ? fmtInt(totalHhp) : DASH}
          </div>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>
            {rate.filled ? `Based on ${fmtNum(rate.num, 1)} BPM load` : 'Enter clean rate and treating PSI'}
          </div>
        </div>
      </ToolCard>

      <ToolCard tool={HP_TOOLS.fleetCapacity} example={exStage}>
        {stageInputs}
        <div className="grid-2 gap-2 mb-3 mt-3">
          <ResultTile
            label="HHP per Active Pump"
            value={perPumpReady ? fmtInt(perPump) : DASH}
            unit="HHP"
            emphasize
          />
          <ResultTile
            label="Engine BHP Required"
            value={reqBhpReady ? fmtInt(reqBhp) : DASH}
            unit="BHP (@ Eff%)"
            emphasize
          />
        </div>
        <div className="grid-3 gap-2">
          <ResultTile
            label="Total Location Cap"
            value={locAvailReady ? fmtInt(locAvail) : DASH}
            unit="HHP"
          />
          <ResultTile
            label="Active Fleet Load"
            value={activeLoadReady ? `${fmtNum(activeLoad, 1)}%` : DASH}
            unit="% LOAD"
          />
          <ResultTile
            label="Total Location Load"
            value={totalLoadReady ? `${fmtNum(totalLoad, 1)}%` : DASH}
            unit="% LOAD"
          />
        </div>
      </ToolCard>

      <ToolCard
        tool={HP_TOOLS.rodLoad}
        example={exRod}
        formula="bbl/rev = plungers × π × bore² × stroke / 38,808 · Rate = RPM / (gear × pinion) × bbl/rev × eff · Rod load = Area × PSI · PSI limit = MIN(max PSI, HHP × 40.8 / rate)"
      >
        <div className="mb-3">
          <label className="lbl" htmlFor="rl-pump">
            Pump / Fluid End
          </label>
          <select
            id="rl-pump"
            className="field"
            value={rlPump}
            onChange={(e) => applyPumpDefaults(e.target.value)}
          >
            <option value="">Select fluid end…</option>
            {FLUID_END_IDS.map((id) => (
              <option key={id} value={id}>
                {FLUID_ENDS[id].label}
              </option>
            ))}
            <option value="custom">Custom</option>
          </select>
        </div>
        <div className="lbl">Plunger Bore (IN)</div>
        <div className="rod-preset-row">
          {PLUNGER_PRESETS.map((n) => (
            <button
              key={n}
              type="button"
              className={`quick-btn${rlBore.filled && rlBore.num === n ? ' sel' : ''}`}
              onClick={() => rlBore.set(String(n))}
            >
              {n.toFixed(1)}"
            </button>
          ))}
        </div>
        <div className="grid-3 mb-3">
          <NumField label="Plunger Bore (IN)" field={rlBore} step="0.25" placeholder="e.g. 4.5 in" />
          <NumField label="Stroke (IN)" field={rlStroke} step="0.5" placeholder="e.g. 8 in" />
          <NumField label="Plungers" field={rlPlungers} step="1" placeholder="e.g. 5" />
        </div>
        <div className="grid-2 mb-3">
          <NumField label="Treating / Discharge PSI" field={rlPsi} placeholder="e.g. 8500 psi" />
          <NumField
            label="Pump Rate (BPM, optional)"
            field={rlRate}
            step="0.1"
            placeholder="or use gear / RPM"
          />
        </div>
        <div className="grid-2 mb-3">
          <NumField
            label="Max Rod Load Rating (LBF)"
            field={rlMaxLoad}
            placeholder="e.g. 225000 lbf"
          />
          <NumField
            label="Fluid-End Max PSI"
            field={rlFluidPsi}
            placeholder="e.g. 12400 psi"
          />
        </div>
        <div className="grid-2 mb-3">
          <div>
            <label className="lbl" htmlFor="rl-trans">
              Transmission
            </label>
            <select
              id="rl-trans"
              className="field"
              value={rlTrans}
              onChange={(e) => {
                setRlTrans(e.target.value);
                setRlGear('');
              }}
            >
              <option value="">Select transmission…</option>
              {TRANSMISSION_IDS.map((id) => (
                <option key={id} value={id}>
                  {id}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="lbl" htmlFor="rl-gear">
              Gear
            </label>
            <select
              id="rl-gear"
              className="field"
              value={rlGear}
              disabled={!isTransmissionId(rlTrans)}
              onChange={(e) => setRlGear(e.target.value)}
            >
              <option value="">Select gear…</option>
              {isTransmissionId(rlTrans)
                ? TRANSMISSION_GEARS[rlTrans].map((ratio, idx) =>
                    ratio == null ? null : (
                      <option key={idx + 1} value={idx + 1}>
                        {idx + 1} ({ratio}:1)
                      </option>
                    ),
                  )
                : null}
            </select>
          </div>
        </div>
        <div className="grid-3 mb-3">
          <NumField label="Engine RPM" field={rlRpm} placeholder="e.g. 1800 RPM" />
          <NumField label="Pinion Ratio" field={rlPinion} step="0.001" placeholder="e.g. 6.353" />
          <NumField label="Efficiency (%)" field={rlEff} placeholder="e.g. 95 %" />
        </div>
        <div className="mb-3">
          <label className="lbl" htmlFor="rl-engine">
            Engine Rating
          </label>
          <select
            id="rl-engine"
            className="field"
            value={rlEngine}
            onChange={(e) => setRlEngine(e.target.value as EngineRating)}
          >
            <option value="2500">2500 BHP dyno curve</option>
            <option value="2250">2250 BHP dyno curve</option>
          </select>
        </div>
        <div className="rod-note">
          Verify against your OEM datasheet. Fluid-end pressures, rod-load ratings, gear
          ratios, and the engine curve follow the field pump workbook defaults and stay
          editable.
          {rlSpec ? ` Oil: ${rlSpec.oilPsi}, ${rlSpec.oilTemp}.` : ''}
        </div>
        <div className="grid-2 gap-2 mb-3">
          <ResultTile
            label="Plunger Area"
            value={showWhen(rlAreaReady, rlArea, 3)}
            unit="IN²"
          />
          <ResultTile
            label="Current Rod Load"
            value={rlLoadReady ? fmtInt(rlLoad) : DASH}
            unit="LBF"
            emphasize
          />
        </div>
        <div className="mb-3">
          <div className="lbl">% of Max Rod Load</div>
          <div className={`rod-load-bar ${rlPctReady ? rlBand : ''}`}>
            <span style={{ width: rlPctReady ? `${rlBarWidth}%` : '0%' }} />
          </div>
          {rlPctReady ? (
            <span className={`rod-load-status ${rlBand}`}>
              {fmtNum(rlPct, 1)}% ·{' '}
              {rlBand === 'green' ? 'Within range' : rlBand === 'amber' ? 'Approaching limit' : 'Over limit'}
            </span>
          ) : (
            <span className="rod-note">Enter bore, treating PSI, and max rod load.</span>
          )}
        </div>
        <div className="grid-2 gap-2 mb-3">
          <ResultTile
            label="Max Safe Pressure"
            value={rlMax ? fmtInt(rlMax.governingPsi) : DASH}
            unit="PSI"
            emphasize
          />
          <ResultTile
            label="HHP per Pump"
            value={rlHhpReady ? fmtInt(rlHhp) : DASH}
            unit="HHP"
          />
        </div>
        <div className="grid-3 gap-2 mb-3">
          <ResultTile label="BBL / REV" value={showWhen(rlDispReady, rlDisp, 4)} unit="BBL/REV" />
          <ResultTile
            label="Gear Rate"
            value={rlCurveRate != null ? fmtNum(rlCurveRate, 2) : DASH}
            unit="BPM"
          />
          <ResultTile
            label="Curve PSI Limit"
            value={rlPsiLimit != null ? fmtInt(rlPsiLimit) : DASH}
            unit="PSI"
          />
        </div>
        {rlMax ? (
          <div className="rod-note">
            Rod-load limit {fmtInt(rlMax.rodLoadPsi)} psi
            {rlMax.fluidEndPsi != null ? ` · Fluid-end limit ${fmtInt(rlMax.fluidEndPsi)} psi` : ''}.
            Governing limit:{' '}
            {rlMax.governing === 'fluid-end' ? 'fluid-end max PSI' : 'rod load'}.
            {rlAvailHhp != null ? ` Available HHP at RPM: ${fmtInt(rlAvailHhp)}.` : ''}
          </div>
        ) : null}
        <PumpCurveChart
          curves={rlCurves}
          operatingRate={rlRateUsed}
          operatingPsi={rlPsi.filled ? rlPsi.num : null}
          rodLoadPsi={rlMax?.rodLoadPsi}
          fluidEndPsi={rlFluidPsi.filled ? rlFluidPsi.num : rlMax?.fluidEndPsi}
        />
        <button
          type="button"
          className="btn btn-ghost"
          style={{ minHeight: 44, marginTop: 8 }}
          onClick={() => openBulletin('hp', 'hp')}
        >
          Read HP Bulletin
        </button>
      </ToolCard>

      <ToolCard tool={HP_TOOLS.hoseCount} example={exHose}>
        <div className="grid-2 mb-3">
          <NumField label="Max Clean Rate (BPM)" field={hoseClean} placeholder="e.g. 120 BPM" />
          <NumField label="Max Dirty Rate (BPM)" field={hoseDirty} placeholder="e.g. 95 BPM" />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="# Suction Hoses"
            value={hoseClean.filled ? String(suction) : DASH}
            unit="(Clean ÷ 10)"
            emphasize
          />
          <ResultTile
            label="# Discharge Hoses"
            value={hoseDirty.filled ? String(discharge) : DASH}
            unit="(Dirty ÷ 15)"
          />
        </div>
      </ToolCard>

      <ToolCard tool={HP_TOOLS.torqueHp} example={exTorque}>
        <div className="grid-2 mb-3">
          <NumField label="Engine Speed (RPM)" field={tRpm} placeholder="e.g. 2100 RPM" />
          <NumField label="Torque (LBF-FT)" field={tLbFt} placeholder="e.g. 5625 lbf-ft" />
        </div>
        <div className="flex gap-3 mb-3">
          <ResultTile
            label="Calculated BHP"
            value={tBhpReady ? fmtInt(tBhp) : DASH}
            unit="HP"
            emphasize
          />
        </div>
        <div style={{ background: 'var(--surface)', padding: 12, borderRadius: 10 }}>
          <div className="lbl mb-2">Back-Calculate Torque from Horsepower</div>
          <div className="flex gap-3 items-end">
            <NumField label="Horsepower (HP)" field={tInHp} placeholder="e.g. 2250 HP" />
            <ResultTile
              label="Calculated Torque"
              value={tOutReady ? fmtInt(tOutLbFt) : DASH}
              unit="LBF-FT"
              emphasize
            />
          </div>
        </div>
      </ToolCard>

      <ToolCard tool={HP_TOOLS.pumpDisplacement} example={exPump}>
        <div className="grid-3 mb-3">
          <NumField label="Plunger Bore (IN)" field={pdBore} step="0.25" placeholder="e.g. 4.5 in" />
          <NumField label="Stroke Length (IN)" field={pdStroke} step="0.5" placeholder="e.g. 8 in" />
          <NumField label="Plungers Count" field={pdPlungers} step="1" placeholder="e.g. 3" />
          <NumField label="Pinion Speed (RPM)" field={pdPinion} placeholder="e.g. 1500 RPM" />
          <NumField label="Pinion Ratio" field={pdRatio} step="0.001" placeholder="e.g. 6.353" />
          <NumField label="Efficiency (%)" field={pdEff} placeholder="e.g. 95 %" />
        </div>
        <div className="grid-3 gap-2">
          <ResultTile label="Vol / Rev" value={showWhen(bblRevReady, bblRev, 4)} unit="BBL/REV" />
          <ResultTile label="Crank Speed" value={showWhen(crankReady, crank, 1)} unit="RPM" />
          <ResultTile
            label="Pump Output"
            value={showWhen(pumpBpmReady, pumpBpm, 1)}
            unit="BPM"
            emphasize
          />
        </div>
      </ToolCard>

      <ToolCard tool={HP_TOOLS.ironLimit} example={exIron}>
        <div className="grid-3 mb-3">
          <NumField label="Iron Line ID (IN)" field={ilId} step="0.1" placeholder="e.g. 3 in" />
          <NumField label="Total Available HHP" field={ilHhp} placeholder="e.g. 22500 HHP" />
          <NumField label="Slurry Rate (BPM)" field={ilRate} placeholder="e.g. 85 BPM" />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="Max Rate / Line (2 × ID²)"
            value={showWhen(maxRateReady, maxRate, 1)}
            unit="BPM/LINE"
            emphasize
          />
          <ResultTile
            label="Max Pressure at Rate"
            value={maxPsiReady ? fmtInt(maxPsi) : DASH}
            unit="PSI"
            emphasize
          />
        </div>
      </ToolCard>

      <ToolCard tool={HP_TOOLS.transmission} example={exTrans}>
        <div className="grid-2 mb-3">
          <div>
            <label className="lbl">Transmission Type</label>
            <select
              className="field"
              value={transType}
              onChange={(e) => onTransTypeChange(e.target.value)}
            >
              <option value="">Select transmission…</option>
              <option value="TH55-E70">TH55-E70</option>
              <option value="CX48">CX48-P2300/TH48</option>
              <option value="Allison">Allison 9826</option>
              <option value="TH55-E90">TH55-E90</option>
              <option value="TH350">TH-350</option>
            </select>
          </div>
          <div>
            <label className="lbl">Current Gear</label>
            <select
              className="field"
              value={transGear}
              onChange={(e) => setTransGear(e.target.value)}
              disabled={gearKeys.length === 0}
            >
              <option value="">Select gear…</option>
              {gearKeys.map((g) => (
                <option key={g} value={g}>
                  {gearOrd(g)}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="mb-3">
          <NumField
            label="Deck Engine RPM"
            field={transEngine}
            placeholder="e.g. 1800 RPM"
            className=""
          />
        </div>
        <ResultTile
          label="Transmission Output Speed"
          value={transReady ? fmtInt(transOutput) : DASH}
          unit="RPM — Pinion Speed for pump calc"
          emphasize
          className="tile"
        />
      </ToolCard>

      <ToolCard tool={HP_TOOLS.pumpRate} example={exPumpRate}>
        <div className="grid-2 mb-3">
          <div>
            <label className="lbl">Pump Type</label>
            <select className="field" value={prType} onChange={(e) => setPrType(e.target.value)}>
              <option value="">Select pump type…</option>
              <option value="SPM_TWS_2250">SPM TWS 2250</option>
              <option value="SPM_TWS_2500">SPM TWS 2500</option>
              <option value="CAT_WS255">CAT WS255</option>
              <option value="GD_2500Q">GD 2500 Q</option>
            </select>
          </div>
          <NumField label="Efficiency %" field={prEff} placeholder="e.g. 95 %" />
        </div>
        <div className="mb-3">
          <NumField
            label="PE RPM (from transmission)"
            field={prPe}
            placeholder="e.g. 283 RPM"
            className=""
          />
        </div>
        <ResultTile
          label="Pump Rate"
          value={showWhen(prReady, prBpm, 1)}
          unit={spec ? `BPM — Max Pressure: ${spec.maxPsi.toLocaleString()} psi` : 'BPM'}
          emphasize
          className="tile"
        />
      </ToolCard>

      {isAmped && (
        <ToolCard tool={HP_TOOLS.gearOptimizer} example={exGear}>
          <div className="mb-4">
            <div className="field-label-row">
              <label className="lbl" htmlFor="go-pumps">
                Pumps Inline
              </label>
              <LinkBadge link={goPumps.link} />
            </div>
            <div className="flex gap-2 items-center mb-1">
              <input
                id="go-pumps"
                type="number"
                inputMode="numeric"
                className={`field${goPumps.error ? ' field-invalid' : ''}`}
                value={goPumps.raw}
                min={1}
                max={30}
                placeholder="e.g. 14"
                disabled={goBusy}
                style={{ width: 90 }}
                aria-invalid={goPumps.error ? true : undefined}
                onChange={(e) => {
                  goPumps.set(e.target.value);
                  setGoShow(false);
                }}
              />
              <div className="flex gap-1">
                {[10, 12, 14, 16].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`quick-btn${goReady && goN === n ? ' sel' : ''}`}
                    disabled={goBusy}
                    onClick={() => {
                      goPumps.set(String(n));
                      setGoShow(false);
                    }}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
            {goPumps.error ? (
              <div className="field-error" role="alert">
                {goPumps.error}
              </div>
            ) : null}
            <div style={{ fontSize: 10, color: 'var(--text2)', marginTop: 4 }}>
              {goMin !== null && goMax !== null
                ? `Range: ${goMin.toFixed(1)} – ${goMax.toFixed(1)} BPM`
                : 'Enter a pump count from 1 to 30.'}
            </div>
          </div>

          <div className="flex gap-3 items-end mb-4">
            <div className="flex-1">
              <NumField
                label="Target Total Rate (BPM)"
                field={goTarget}
                step="0.1"
                placeholder="e.g. 100 BPM"
                className=""
              />
            </div>
            <button
              type="button"
              id="go-btn"
              className="btn btn-brand"
              style={{ padding: '10px 20px', whiteSpace: 'nowrap' }}
              onClick={runOptimizer}
              disabled={goBusy || !goReady || !goTarget.filled}
            >
              {goBusy ? '⏳ Calculating…' : '⚡ Optimize'}
            </button>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: 12,
              background: 'var(--surface)',
              borderRadius: 12,
            }}
          >
            <div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>Extreme Mode (8th &amp; 9th gear)</div>
              <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 2 }}>
                Only for rate-critical jobs when 7th gear is insufficient
              </div>
            </div>
            <label className="toggle">
              <input
                type="checkbox"
                aria-label="Extreme Mode"
                checked={goExtreme}
                disabled={goBusy}
                onChange={(e) => {
                  setGoExtreme(e.target.checked);
                  setGoShow(false);
                }}
              />
              <div className="toggle-track" />
              <div className="toggle-thumb" />
            </label>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              padding: 12,
              marginTop: 8,
              background: 'var(--surface)',
              borderRadius: 12,
            }}
          >
            <div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>Exclude 5th Gear</div>
              <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 2 }}>
                Optimize without assigning pumps to 5th gear
              </div>
            </div>
            <label className="toggle">
              <input
                type="checkbox"
                aria-label="Exclude 5th Gear"
                checked={goExcludeFifth}
                disabled={goBusy}
                onChange={(e) => {
                  setGoExcludeFifth(e.target.checked);
                  setGoShow(false);
                }}
              />
              <div className="toggle-track" />
              <div className="toggle-thumb" />
            </label>
          </div>

          {goVisible && topMatch && selectedSol && (
            <>
              <div className="flex gap-3 mt-4 mb-4">
                <div
                  className={`card flex-1${goSelIdx === 0 ? ' sel' : ''}`}
                  role="button"
                  tabIndex={0}
                  aria-pressed={goSelIdx === 0}
                  aria-label="Select best match distribution"
                  onClick={() => setGoSelIdx(0)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setGoSelIdx(0);
                    }
                  }}
                  style={{
                    cursor: 'pointer',
                    border: goSelIdx === 0 ? '1px solid var(--brand)' : '1px solid var(--border)',
                    background: goSelIdx === 0 ? 'var(--brand-dim2, var(--surface))' : undefined,
                  }}
                >
                  <div className="lbl mb-1">Best Match</div>
                  <div className="flex items-baseline gap-1">
                    <div
                      className="font-display"
                      style={{ fontSize: 36, fontWeight: 900, color: 'var(--brand)' }}
                    >
                      {topMatch.achievedRate.toFixed(1)}
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text2)' }}>BPM</div>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 6 }}>
                    {formatGearCounts(topMatch.gearCounts)}
                  </div>
                  <div style={{ marginTop: 6 }}>
                    {topMatch.error < 0.05 ? (
                      <span className="badge badge-green">✓ EXACT MATCH</span>
                    ) : (
                      <span className="badge badge-yellow">
                        {topMatch.error.toFixed(1)} BPM{' '}
                        {topMatch.achievedRate > goTarget.num ? 'over' : 'under'}
                      </span>
                    )}
                  </div>
                </div>
                <div
                  className="brand-card text-center flex-col"
                  style={{
                    minWidth: 110,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 4,
                  }}
                >
                  <div className="lbl" style={{ color: 'rgba(255,255,255,0.6)' }}>
                    Mid-Band
                  </div>
                  <div
                    className="font-display"
                    style={{ fontSize: 40, fontWeight: 900, color: '#fff' }}
                  >
                    {Math.round(topMatch.midPct)}%
                  </div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)' }}>4th–6th gear</div>
                </div>
              </div>

              {goSols.length > 1 && (
                <div>
                  <div className="lbl mb-2" style={{ padding: '0 2px' }}>
                    Alternative Distributions
                  </div>
                  <div>
                    {goSols.slice(1, 4).map((sol, i) => {
                      const sum = formatGearCounts(sol.gearCounts);
                      const sel = goSelIdx === i + 1;
                      return (
                        <div
                          key={i}
                          className={`alt-card${sel ? ' sel' : ''}`}
                          role="button"
                          tabIndex={0}
                          aria-pressed={sel}
                          onClick={() => setGoSelIdx(i + 1)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setGoSelIdx(i + 1);
                            }
                          }}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            padding: 12,
                            marginBottom: 8,
                            background: sel ? 'var(--surface2, var(--surface))' : 'var(--surface)',
                            borderRadius: 12,
                            border: sel ? '1px solid var(--brand)' : '1px solid var(--border)',
                            cursor: 'pointer',
                          }}
                        >
                          <div>
                            <div style={{ fontSize: 15, fontWeight: 700 }}>
                              {sol.achievedRate.toFixed(1)} BPM
                            </div>
                            <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 3 }}>
                              {sum}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="lbl" style={{ margin: '0 0 2px' }}>
                              MID-BAND
                            </div>
                            <div
                              className="font-display"
                              style={{ fontSize: 20, fontWeight: 900, color: 'var(--brand)' }}
                            >
                              {Math.round(sol.midPct)}%
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="mt-4">
                <div className="lbl mb-2">Gear Assignment</div>
                <GearAssignmentTable sol={selectedSol} pumpCount={goSolvedFor} />
              </div>
            </>
          )}
        </ToolCard>
      )}

      {isAmped && goVisible && selectedSol && (
        <>
          <ToolCard tool={HP_TOOLS.fieldNotes}>
            {fieldNotes.map((n) => (
              <div
                key={n}
                style={{
                  display: 'flex',
                  gap: 10,
                  alignItems: 'flex-start',
                  marginBottom: 8,
                }}
              >
                <span
                  style={{
                    color: 'var(--brand)',
                    fontSize: 12,
                    flexShrink: 0,
                    marginTop: 1,
                  }}
                >
                  ✓
                </span>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    color: 'var(--text)',
                    lineHeight: 1.4,
                  }}
                >
                  {n}
                </span>
              </div>
            ))}
          </ToolCard>
        </>
      )}
    </ToolSection>
  );
}
