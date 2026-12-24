/**
 * Chart math for the pump bulletins.
 * Displacement, rod load, and hydraulic horsepower come from the HP calculators.
 * The connecting-rod ratio is a stated figure assumption, not an OEM dimension.
 */
import { F } from '../../../lib/formulas';
import {
  bblPerRev,
  DEFAULT_LOCKUP_RPM,
  DEFAULT_PUMP_EFFICIENCY,
  FLUID_ENDS,
  TRANSMISSION_GEARS,
  type TransmissionId,
} from '../../hp/pumps';
import { hhpPerPump, maxSafePsi, plungerAreaIn2, rodLoadLbf } from '../../hp/rodLoad';

/** Rod length divided by crank radius. Used only for the flow-ripple figure. */
export const FIGURE_ROD_RATIO = 4;

export const FIGURE_QUINT = FLUID_ENDS.CAT_WS255;
export const FIGURE_EFFICIENCY = DEFAULT_PUMP_EFFICIENCY;

export function bulletinHhp(bpm: number, psi: number): number {
  return F.hhp(bpm, psi);
}

export function bulletinRodLoadLbf(boreIn: number, psi: number): number {
  return rodLoadLbf(boreIn, psi);
}

export function bulletinPlungerArea(boreIn: number): number {
  return plungerAreaIn2(boreIn);
}

/** Rate that uses a fixed hydraulic horsepower at a given pressure. */
export function rateAtConstantHhp(hhp: number, psi: number): number {
  const perBpm = hhpPerPump(1, psi);
  if (!(perBpm > 0) || !(hhp > 0)) return 0;
  return hhp / perBpm;
}

export function governingPressurePsi(boreIn: number, maxRodLoadLbf: number, fluidEndPsi: number): number {
  return maxSafePsi(maxRodLoadLbf, boreIn, fluidEndPsi)?.governingPsi ?? 0;
}

/**
 * Plunger speed toward the fluid end, in crank-radius units per radian.
 * Crank angle 0 is the start of the discharge stroke. Rod ratio is L/r.
 */
export function plungerSpeed(theta: number, rodRatio = FIGURE_ROD_RATIO): number {
  const sine = Math.sin(theta);
  const cosine = Math.cos(theta);
  const root = Math.sqrt(rodRatio * rodRatio - sine * sine);
  return sine + (sine * cosine) / root;
}

/** Combined discharge rate of equally spaced plungers, relative to one plunger at mid-stroke. */
export function dischargeRipple(theta: number, plungers: number, rodRatio = FIGURE_ROD_RATIO): number {
  if (!(plungers > 0)) return 0;
  let total = 0;
  for (let i = 0; i < plungers; i++) {
    const speed = plungerSpeed(theta + (i * 2 * Math.PI) / plungers, rodRatio);
    if (speed > 0) total += speed;
  }
  return total;
}

export function rippleSeries(plungers: number, samples = 73, rodRatio = FIGURE_ROD_RATIO): Array<{ deg: number; q: number }> {
  const points: Array<{ deg: number; q: number }> = [];
  for (let i = 0; i < samples; i++) {
    const deg = (i * 360) / (samples - 1);
    points.push({ deg, q: dischargeRipple((deg * Math.PI) / 180, plungers, rodRatio) });
  }
  return points;
}

export function rippleStats(plungers: number, rodRatio = FIGURE_ROD_RATIO): { min: number; max: number; mean: number } {
  const series = rippleSeries(plungers, 361, rodRatio);
  const values = series.slice(0, -1).map((point) => point.q);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  return { min, max, mean };
}

/** Pump rate in BPM from crank speed, using the calculator displacement and a stated efficiency. */
export function rateAtCrankRpm(
  crankRpm: number,
  plungers: number,
  boreIn: number,
  strokeIn: number,
  efficiency = FIGURE_EFFICIENCY,
): number {
  if (!(crankRpm > 0) || !(efficiency > 0)) return 0;
  return crankRpm * bblPerRev(plungers, boreIn, strokeIn) * efficiency;
}

export function hhpCurvePoints(hhp: number, psiMin: number, psiMax: number, steps = 24): Array<{ psi: number; bpm: number }> {
  const points: Array<{ psi: number; bpm: number }> = [];
  for (let i = 0; i <= steps; i++) {
    const psi = psiMin + ((psiMax - psiMin) * i) / steps;
    points.push({ psi, bpm: rateAtConstantHhp(hhp, psi) });
  }
  return points;
}

export function rodLoadSeries(boreIn: number, psiMax: number, steps = 8): Array<{ psi: number; lbf: number }> {
  const points: Array<{ psi: number; lbf: number }> = [];
  for (let i = 0; i <= steps; i++) {
    const psi = (psiMax * i) / steps;
    points.push({ psi, lbf: bulletinRodLoadLbf(boreIn, psi) });
  }
  return points;
}

/** Thousands separators for chart ticks and labelled values. */
export function formatTick(value: number, digits = 0): string {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

/** Inclusive tick list from min to max at a fixed step. */
export function axisTicks(min: number, max: number, step: number): number[] {
  if (!(step > 0) || max < min) return [];
  const ticks: number[] = [];
  const count = Math.round((max - min) / step);
  for (let i = 0; i <= count; i++) ticks.push(min + i * step);
  return ticks;
}

/** Pressure at which plunger area times pressure equals the power-end rating. */
export function rodLoadPressurePsi(boreIn: number, maxRodLoadLbf: number): number {
  const area = bulletinPlungerArea(boreIn);
  if (!(area > 0) || !(maxRodLoadLbf > 0)) return 0;
  return maxRodLoadLbf / area;
}

export function ripplePercent(plungers: number, rodRatio = FIGURE_ROD_RATIO): { minPct: number; maxPct: number } {
  const stats = rippleStats(plungers, rodRatio);
  if (!(stats.mean > 0)) return { minPct: 0, maxPct: 0 };
  return { minPct: (100 * stats.min) / stats.mean, maxPct: (100 * stats.max) / stats.mean };
}

/** Example horsepower curves. These are chart examples, not fleet ratings. */
export const FIGURE_HHP_EXAMPLES = [1800, 2200, 2500] as const;

export const FIGURE_OPERATING_PSI = 9000;

export const FIGURE_ROD_PSI_MAX = 16000;

export const FIGURE_PLUNGER_BORES = [4, 4.5, 5] as const;

/**
 * Eight-speed ratio set from the Rate-Pressure calculator.
 * Reader text names the ratios, not a transmission model.
 */
export const FIGURE_TRANSMISSION: TransmissionId = 'CX48-P2300/TH48';

export const FIGURE_LOCKUP_RPM = DEFAULT_LOCKUP_RPM;

export type GearRateRow = {
  gear: number;
  ratio: number;
  crankRpm: number;
  bpm: number;
};

/** Crank speed and rate at the calculator lockup speed for each available gear. */
export function gearRateRows(
  transmission: TransmissionId = FIGURE_TRANSMISSION,
  engineRpm = FIGURE_LOCKUP_RPM,
): GearRateRow[] {
  const rows: GearRateRow[] = [];
  TRANSMISSION_GEARS[transmission].forEach((ratio, index) => {
    if (ratio == null) return;
    const crankRpm = engineRpm / (ratio * FIGURE_QUINT.pinionRatio);
    rows.push({
      gear: index + 1,
      ratio,
      crankRpm,
      bpm: rateAtCrankRpm(crankRpm, FIGURE_QUINT.plungers, FIGURE_QUINT.bore, FIGURE_QUINT.stroke),
    });
  });
  return rows;
}

export type PlungerLimitRow = {
  boreIn: number;
  areaIn2: number;
  rodLoadPsi: number;
  governingPsi: number;
  governs: 'fluid end' | 'rod load';
};

/** How plunger size moves the governing pressure on the named quintuplex ratings. */
export function plungerLimitRows(bores: readonly number[] = [4, 4.5, 5, 5.5]): PlungerLimitRow[] {
  return bores.map((boreIn) => {
    const areaIn2 = bulletinPlungerArea(boreIn);
    const rodLoadPsi = rodLoadPressurePsi(boreIn, FIGURE_QUINT.maxRodLoadLbf);
    const governingPsi = governingPressurePsi(boreIn, FIGURE_QUINT.maxRodLoadLbf, FIGURE_QUINT.maxPsi);
    return {
      boreIn,
      areaIn2,
      rodLoadPsi,
      governingPsi,
      governs: rodLoadPsi < FIGURE_QUINT.maxPsi ? 'rod load' : 'fluid end',
    };
  });
}
