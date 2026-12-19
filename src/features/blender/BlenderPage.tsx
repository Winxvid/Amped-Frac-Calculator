import { useEffect, useRef, useState } from 'react';
import { F } from '../../lib/formulas';
import { ToolCard } from '../../components/tools/ToolCard';
import { ToolSection } from '../../components/tools/ToolSection';
import { NumField, ResultTile } from '../../components/ui/NumField';
import { useExample } from '../../hooks/useExample';
import { useNum } from '../../hooks/useNum';
import { useStageField } from '../../hooks/useStageField';
import { DASH, allFilled, fmtInt, safeDiv, showWhen } from '../../lib/numeric';
import { BLENDER_CATEGORIES, BLENDER_TOOLS } from './tools';

export function BlenderPage() {
  // Clean & Slurry conversion
  const convClean = useStageField('cleanRate');
  const convSlurry = useStageField('slurryRate');
  const convPpa = useStageField('ppa');
  const convSg = useStageField('propSg');

  // Screw concentration
  const screwClean = useStageField('cleanRate');
  const screwPpa = useStageField('ppa');
  const screwPpr = useStageField('augerPpr');
  const aug1 = useNum();
  const aug2 = useNum();
  const aug3 = useNum();

  // Design clean from slurry
  const desSlurry = useStageField('slurryRate');
  const desPpa = useStageField('ppa');
  const desSg = useStageField('propSg');

  // Split flow CLD
  const splitDesignPpa = useStageField('ppa');
  const splitBlenderRate = useNum();
  const splitTotalRate = useStageField('cleanRate');

  // Metric
  const slurryM3 = useNum();
  const ppaKgm3 = useNum();
  const metricSg = useStageField('propSg');

  // Test config + stopwatch
  const blRate = useStageField('cleanRate');
  const blGpt = useStageField('gpt');
  const bktEfficiency = useNum('', { fallback: 100 });
  const blDesired = useNum();
  const [timerSec, setTimerSec] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [measuredGpm, setMeasuredGpm] = useState<number | null>(null);
  const [errorPct, setErrorPct] = useState<number | null>(null);
  const [recEfficiency, setRecEfficiency] = useState<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startRef = useRef(0);

  // Bucket test adjustments
  const bktGal = useNum();
  const bktRate = useStageField('cleanRate');
  const bktGpt = useStageField('gpt');
  const bktActual = useNum();

  const bucketConfigEx = useExample([
    [blRate, '60'],
    [blGpt, '1'],
    [blDesired, '1'],
  ]);
  const bucketAdjustEx = useExample([
    [bktGal, '5'],
    [bktRate, '95'],
    [bktGpt, '0.5'],
    [bktActual, '16'],
  ]);
  const cleanSlurryEx = useExample([
    [convClean, '65'],
    [convSlurry, '72.8'],
    [convPpa, '3'],
    [convSg, '2.65'],
  ]);
  const screwEx = useExample([
    [screwClean, '65'],
    [screwPpa, '3'],
    [screwPpr, '3'],
    [aug1, '91'],
    [aug2, '91'],
    [aug3, '91'],
  ]);
  const designEx = useExample([
    [desSlurry, '75'],
    [desPpa, '4'],
    [desSg, '2.65'],
  ]);
  const splitEx = useExample([
    [splitDesignPpa, '3.5'],
    [splitBlenderRate, '40'],
    [splitTotalRate, '80'],
  ]);
  const metricEx = useExample([
    [slurryM3, '10'],
    [ppaKgm3, '360'],
    [metricSg, '2.65'],
  ]);

  useEffect(() => {
    if (timerRunning) {
      startRef.current = performance.now() - timerSec * 1000;
      timerRef.current = setInterval(() => {
        setTimerSec((performance.now() - startRef.current) / 1000);
      }, 50);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timerRunning]);

  // Clean & Slurry
  const csReady = allFilled(convPpa, convSg);
  const avf = safeDiv(1, 8.34 * convSg.num);
  const yieldVal = convPpa.num * avf + 1;
  const cfr = 1 / yieldVal;
  const calcSlurry = convClean.num * yieldVal;
  const calcClean = convSlurry.num * cfr;

  // Screw
  const augersFilled = aug1.filled || aug2.filled || aug3.filled;
  const actRpm = aug1.num + aug2.num + aug3.num;
  const reqRpm = safeDiv(screwClean.num * screwPpa.num * 42, screwPpr.num);
  const screwConc = safeDiv(actRpm * screwPpr.num, screwClean.num * 42);
  const lbsMin = actRpm * screwPpr.num;
  const propPpm = lbsMin / 3;
  const lbsMinReady = augersFilled && screwPpr.filled;

  // Design clean
  const designClean = desSlurry.num / (safeDiv(desPpa.num, 8.34 * desSg.num) + 1);

  // Split CLD
  const spRatio = safeDiv(splitBlenderRate.num, splitTotalRate.num);
  const blenderConc = safeDiv(splitDesignPpa.num, spRatio);

  // Metric
  const cleanM3 =
    slurryM3.num / (safeDiv(ppaKgm3.num, metricSg.num * 999.3524) + 1);
  const cleanBpm = cleanM3 * 6.2898;

  // Test config theoretical
  const thReady = allFilled(blRate, blGpt, bktEfficiency);
  const thGpm = F.gpm(blRate.num, blGpt.num, bktEfficiency.num / 100);
  const thTime = safeDiv(blDesired.num, thGpm) * 60;

  // Bucket test
  const bktDenom = bktRate.num * 0.042 * bktGpt.num;
  const validBktEstimate =
    allFilled(bktGal, bktRate, bktGpt) &&
    bktGal.num > 0 &&
    bktRate.num > 0 &&
    bktGpt.num > 0;
  const bktEst = validBktEstimate ? (60 * bktGal.num) / bktDenom : null;
  const bktActualOk = bktActual.filled && bktActual.num > 0;
  const bktRatio = bktEst !== null && bktActualOk ? bktEst / bktActual.num : null;
  const bktError = bktRatio !== null ? (bktRatio - 1) * 100 : null;
  const bktNewEfficiency =
    bktRatio !== null && bktEfficiency.num > 0 ? bktEfficiency.num * bktRatio : null;

  const handleStartStop = () => {
    if (timerRunning) {
      setTimerRunning(false);
      if (timerSec > 0) {
        const measured = blDesired.filled ? (blDesired.num / timerSec) * 60 : null;
        const target = thGpm;
        const err =
          measured !== null && thReady && target > 0
            ? ((measured - target) / target) * 100
            : null;
        const base = F.gpm(blRate.num, blGpt.num, 1);
        const efficiency =
          measured !== null && allFilled(blRate, blGpt) && base > 0
            ? (measured / base) * 100
            : null;
        setMeasuredGpm(measured);
        setErrorPct(err);
        setRecEfficiency(efficiency);
        setShowResults(true);
      }
    } else {
      setShowResults(false);
      setTimerRunning(true);
    }
  };

  const handleReset = () => {
    setTimerRunning(false);
    setTimerSec(0);
    setShowResults(false);
  };

  const optNum = (n: number | null, d: number, suffix = '') =>
    n !== null && Number.isFinite(n) ? `${n.toFixed(d)}${suffix}` : DASH;

  return (
    <ToolSection
      tab="blender"
      title="BLENDER CALCULATIONS"
      subtitle="CLEAN & SLURRY FORMULAS"
      categories={BLENDER_CATEGORIES}
    >
      <ToolCard tool={BLENDER_TOOLS.bucketConfig} example={bucketConfigEx}>
        <div className="grid-2 mb-3">
          <NumField label="Simulated Rate (BPM)" field={blRate} step="0.1" placeholder="e.g. 60 BPM" />
          <NumField label="Target GPT" field={blGpt} step="0.01" placeholder="e.g. 1 GPT" />
          <NumField label="Current Efficiency (100 = baseline)" field={bktEfficiency} step="0.01" />
          <NumField label="Desired Volume (GAL)" field={blDesired} step="0.001" placeholder="e.g. 1 gal" />
        </div>

        <div className="divider" />
        <div className="lbl mb-3">Bucket Test Targets</div>
        <div className="flex justify-between items-center gap-3">
          <div>
            <div className="lbl">Theoretical GPM</div>
            <div className="font-display" style={{ fontSize: 28, fontWeight: 900, color: 'var(--brand)' }}>
              {showWhen(thReady, thGpm, 3)}
            </div>
          </div>
          <div className="text-right">
            <div className="lbl">Expected Time</div>
            <div className="font-display" style={{ fontSize: 28, fontWeight: 900 }}>
              {thReady && blDesired.filled && Number.isFinite(thTime) ? `${thTime.toFixed(1)}s` : DASH}
            </div>
          </div>
        </div>

        <div className="divider" />
        <div className="lbl mb-3 text-center">Bucket Test Stopwatch</div>
        <div className="timer mb-4" style={{ textAlign: 'center', fontSize: 36, fontWeight: 900 }}>
          {timerSec.toFixed(1)}s
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            className="btn btn-brand flex-1"
            style={{ fontSize: 15, padding: 14 }}
            onClick={handleStartStop}
          >
            {timerRunning ? '⏹ Stop' : '▶ Start'}
          </button>
          <button
            type="button"
            className="btn btn-ghost flex-1"
            style={{ fontSize: 14, padding: 14 }}
            onClick={handleReset}
          >
            ↺ Reset
          </button>
        </div>
      </ToolCard>

      <ToolCard tool={BLENDER_TOOLS.bucketAdjust} example={bucketAdjustEx}>
        <div className="grid-2 mb-3">
          <NumField label="Gallons Filled" field={bktGal} placeholder="e.g. 5 gal" />
          <NumField label="Clean Rate (BPM)" field={bktRate} placeholder="e.g. 95 BPM" />
          <NumField label="Setpoint (GPT)" field={bktGpt} step="0.1" placeholder="e.g. 0.5 GPT" />
          <NumField label="Actual Time (SEC)" field={bktActual} placeholder="e.g. 16 sec" />
        </div>
        {!validBktEstimate || !bktActualOk || bktEfficiency.num <= 0 ? (
          <div className="lbl mb-3">Enter positive values for all bucket test inputs and current efficiency in Bucket Test Configuration.</div>
        ) : null}
        <div className="flex gap-3 mb-3">
          <ResultTile label="Estimated Time" value={optNum(bktEst, 1)} unit="SEC" />
          <ResultTile label="% Error" value={optNum(bktError, 1, '%')} />
        </div>
        <ResultTile label="New Efficiency" value={optNum(bktNewEfficiency, 2)} emphasize className="tile" />
      </ToolCard>

      {showResults ? (
        <ToolCard tool={BLENDER_TOOLS.calibration}>
          <div className="flex gap-3 mb-3">
            <ResultTile label="Target GPM" value={showWhen(thReady, thGpm, 3)} />
            <ResultTile label="Measured GPM" value={optNum(measuredGpm, 3)} emphasize />
          </div>
          <div className="flex gap-3">
            <ResultTile
              label="% Error"
              value={optNum(errorPct, 1, '%')}
              className="tile flex-1"
            />
            <ResultTile label="Rec. Efficiency" value={optNum(recEfficiency, 2)} emphasize />
          </div>
          {recEfficiency === null ? (
            <div className="lbl mt-3">Enter a positive simulated rate, target GPT and desired volume to calculate efficiency.</div>
          ) : null}
        </ToolCard>
      ) : null}

      <ToolCard tool={BLENDER_TOOLS.cleanSlurry} example={cleanSlurryEx}>
        <div className="grid-2 mb-3">
          <NumField label="Clean Rate (BPM)" field={convClean} placeholder="e.g. 65 BPM" />
          <NumField label="Slurry Rate (BPM)" field={convSlurry} step="0.1" placeholder="e.g. 72.8 BPM" />
          <NumField label="Proppant Conc (PPA / PPG)" field={convPpa} step="0.1" placeholder="e.g. 3 PPA" />
          <NumField label="Sand SG" field={convSg} step="0.01" placeholder="e.g. 2.65" />
        </div>
        <div className="grid-3 gap-2 mb-3">
          <ResultTile label="Abs Vol Factor (AVF)" value={showWhen(convSg.filled, avf, 4)} unit="GAL/LB" />
          <ResultTile label="Slurry Yield" value={showWhen(csReady, yieldVal, 4)} unit="GAL/GAL" />
          <ResultTile label="Clean Fluid Ratio (CFR)" value={showWhen(csReady, cfr, 4)} emphasize />
        </div>
        <div className="flex gap-3">
          <ResultTile label="Calc Slurry Rate (from Clean)" value={showWhen(csReady && convClean.filled, calcSlurry, 1)} unit="BPM" emphasize />
          <ResultTile label="Calc Clean Rate (from Slurry)" value={showWhen(csReady && convSlurry.filled, calcClean, 1)} unit="BPM" emphasize />
        </div>
      </ToolCard>

      <ToolCard tool={BLENDER_TOOLS.screw} example={screwEx}>
        <div className="grid-3 mb-3">
          <NumField label="Clean Rate (BPM)" field={screwClean} placeholder="e.g. 65 BPM" />
          <NumField label="Target PPA (PPG)" field={screwPpa} step="0.1" placeholder="e.g. 3 PPA" />
          <NumField label="Auger PPR (LBS/REV)" field={screwPpr} step="0.001" placeholder="e.g. 3 lb/rev" />
          <NumField label="Auger 1 RPM" field={aug1} placeholder="e.g. 91 RPM" />
          <NumField label="Auger 2 RPM" field={aug2} placeholder="e.g. 91 RPM" />
          <NumField label="Auger 3 RPM" field={aug3} placeholder="e.g. 91 RPM" />
        </div>
        <div className="grid-3 gap-2 mb-3">
          <ResultTile label="Req Total RPM" value={showWhen(allFilled(screwClean, screwPpa, screwPpr), reqRpm, 3)} unit="RPM" emphasize />
          <ResultTile label="Actual Total RPM" value={showWhen(augersFilled, actRpm, 3)} unit="RPM" />
          <ResultTile label="Calc Screw Conc" value={showWhen(augersFilled && allFilled(screwClean, screwPpr), screwConc, 3)} unit="PPA" emphasize />
        </div>
        <div className="flex gap-3">
          <ResultTile label="Proppant Rate" value={lbsMinReady ? fmtInt(lbsMin) : DASH} unit="LBS/MIN" />
          <ResultTile label="Prop PPM" value={showWhen(lbsMinReady, propPpm, 3)} unit="PPM" />
        </div>
      </ToolCard>

      <ToolCard tool={BLENDER_TOOLS.designClean} example={designEx}>
        <div className="grid-3 mb-3">
          <NumField label="Design Slurry Rate (BPM)" field={desSlurry} placeholder="e.g. 75 BPM" />
          <NumField label="Design Proppant Conc (PPA)" field={desPpa} step="0.1" placeholder="e.g. 4 PPA" />
          <NumField label="Sand SG" field={desSg} step="0.01" placeholder="e.g. 2.65" />
        </div>
        <ResultTile label="Design Clean Rate" value={showWhen(allFilled(desSlurry, desPpa, desSg), designClean, 1)} unit="BPM" emphasize className="tile" />
      </ToolCard>

      <ToolCard tool={BLENDER_TOOLS.splitFlow} example={splitEx}>
        <div className="grid-3 mb-3">
          <NumField label="Design PPA (PPG)" field={splitDesignPpa} step="0.1" placeholder="e.g. 3.5 PPA" />
          <NumField label="Blender Clean Rate (BPM)" field={splitBlenderRate} placeholder="e.g. 40 BPM" />
          <NumField label="Total Combined Clean Rate (BPM)" field={splitTotalRate} placeholder="e.g. 80 BPM" />
        </div>
        <ResultTile label="Blender Concentration (CLD)" value={showWhen(allFilled(splitDesignPpa, splitBlenderRate, splitTotalRate), blenderConc, 2)} unit="PPG" emphasize className="tile" />
      </ToolCard>

      <ToolCard tool={BLENDER_TOOLS.metric} example={metricEx}>
        <div className="grid-3 mb-3">
          <NumField label="Slurry Rate (m³/min)" field={slurryM3} step="0.1" placeholder="e.g. 10 m³/min" />
          <NumField label="Proppant Conc (kg/m³)" field={ppaKgm3} placeholder="e.g. 360 kg/m³" />
          <NumField label="Sand SG" field={metricSg} step="0.01" placeholder="e.g. 2.65" />
        </div>
        <div className="flex gap-3">
          <ResultTile label="Calc Clean Rate (m³/min)" value={showWhen(allFilled(slurryM3, ppaKgm3, metricSg), cleanM3, 2)} unit="M³/MIN" emphasize />
          <ResultTile label="Calc Clean Rate (BPM)" value={showWhen(allFilled(slurryM3, ppaKgm3, metricSg), cleanBpm, 1)} unit="BPM" emphasize />
        </div>
      </ToolCard>
    </ToolSection>
  );
}
