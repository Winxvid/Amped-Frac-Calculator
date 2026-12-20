/**
 * Rate / pressure / HHP formulas from the Rod Load & Pump Rate workbook.
 *
 * bbl/rev     = plungers × π × bore² × stroke / 38,808
 * crank RPM   = engine RPM / (gear ratio × pinion ratio)
 * pump rate   = crank RPM × bbl/rev × efficiency
 * HHP         = engine BHP × (1 − driveline loss)
 * PSI limit   = MIN(max fluid-end PSI, HHP × 40.8 / rate)
 */
import {
  DEFAULT_DRIVELINE_LOSS,
  ENGINE_BHP_CURVE,
  TRANSMISSION_GEARS,
  bblPerRev,
  type EngineRating,
  type TransmissionId,
} from './pumps';

export function interpolateCurve(curve: Array<[number, number]>, x: number): number | null {
  if (!Number.isFinite(x) || curve.length === 0) return null;
  if (x <= curve[0][0]) return curve[0][1];
  const last = curve[curve.length - 1];
  if (x >= last[0]) return last[1];
  for (let i = 1; i < curve.length; i++) {
    const [x1, y1] = curve[i];
    const [x0, y0] = curve[i - 1];
    if (x <= x1) {
      const t = (x - x0) / (x1 - x0);
      return y0 + t * (y1 - y0);
    }
  }
  return last[1];
}

export function engineBhp(rpm: number, rating: EngineRating): number | null {
  return interpolateCurve(ENGINE_BHP_CURVE[rating], rpm);
}

export function availableHhp(
  rpm: number,
  rating: EngineRating,
  drivelineLoss = DEFAULT_DRIVELINE_LOSS,
): number | null {
  const bhp = engineBhp(rpm, rating);
  if (bhp == null) return null;
  return bhp * (1 - drivelineLoss);
}

export function gearRatio(transmission: TransmissionId, gear: number): number | null {
  const ratios = TRANSMISSION_GEARS[transmission];
  const ratio = ratios[gear - 1];
  return ratio == null ? null : ratio;
}

export function pumpRateBpm(opts: {
  engineRpm: number;
  gearRatio: number;
  pinionRatio: number;
  plungers: number;
  boreIn: number;
  strokeIn: number;
  efficiency: number;
}): number | null {
  const { engineRpm, gearRatio, pinionRatio, plungers, boreIn, strokeIn, efficiency } = opts;
  if (
    !(engineRpm > 0) ||
    !(gearRatio > 0) ||
    !(pinionRatio > 0) ||
    !(efficiency > 0)
  ) {
    return null;
  }
  const disp = bblPerRev(plungers, boreIn, strokeIn);
  if (!(disp > 0)) return null;
  const crankRpm = engineRpm / (gearRatio * pinionRatio);
  return crankRpm * disp * efficiency;
}

export function pressureLimitPsi(maxPsi: number, hhp: number, rateBpm: number): number | null {
  if (!(maxPsi > 0) || !(hhp > 0) || !(rateBpm > 0)) return null;
  return Math.min(maxPsi, (hhp * 40.8) / rateBpm);
}

export type CurvePoint = {
  rpm: number;
  rate: number;
  pressureLimit: number;
  hhp: number;
};

export function gearCurvePoints(opts: {
  transmission: TransmissionId;
  gear: number;
  pinionRatio: number;
  plungers: number;
  boreIn: number;
  strokeIn: number;
  efficiency: number;
  maxPsi: number;
  engineRating: EngineRating;
  drivelineLoss?: number;
  rpmStart?: number;
  rpmEnd?: number;
  rpmStep?: number;
}): CurvePoint[] {
  const ratio = gearRatio(opts.transmission, opts.gear);
  if (ratio == null) return [];
  const start = opts.rpmStart ?? 1400;
  const end = opts.rpmEnd ?? 1950;
  const step = opts.rpmStep ?? 50;
  const points: CurvePoint[] = [];
  for (let rpm = start; rpm <= end + 1e-9; rpm += step) {
    const rate = pumpRateBpm({
      engineRpm: rpm,
      gearRatio: ratio,
      pinionRatio: opts.pinionRatio,
      plungers: opts.plungers,
      boreIn: opts.boreIn,
      strokeIn: opts.strokeIn,
      efficiency: opts.efficiency,
    });
    const hhp = availableHhp(rpm, opts.engineRating, opts.drivelineLoss);
    if (rate == null || hhp == null) continue;
    const pressureLimit = pressureLimitPsi(opts.maxPsi, hhp, rate);
    if (pressureLimit == null) continue;
    points.push({ rpm, rate, pressureLimit, hhp });
  }
  return points;
}
