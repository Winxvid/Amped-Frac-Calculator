/**
 * Shared field-math formulas (pure functions).
 */
import type { StrapChart, StrapPoint } from '../features/shared/fieldData';

/** Field water density used for HCl dilution (lb/gal). */
export const WATER_DENSITY_PPG = 8.34;
/** Commercial hydrochloric acid tops out near 37–38%. */
export const HCL_COMMERCIAL_MAX_PCT = 37;

/** App HCl density model: PPG = 8.33 × (1 + 0.0051 × % HCl). */
export function hclDensityFromPct(pct: number): number {
  return 8.33 * (1 + 0.0051 * pct);
}

/** Inverse of {@link hclDensityFromPct}. Returns 0 for non-positive density. */
export function hclPctFromDensity(dens: number): number {
  if (dens <= 0) return 0;
  return (dens / 8.33 - 1) / 0.0051;
}

export type AcidDilutionOk = {
  ok: true;
  rawMassLb: number;
  waterGal: number;
  finalVolGal: number;
};

export type AcidDilutionErr = {
  ok: false;
  error: string;
};

export type AcidDilutionResult = AcidDilutionOk | AcidDilutionErr;

/**
 * Dilute concentrated HCl with water by conserving HCl mass.
 *
 * waterGal = rawVolGal × rawDensPpg × (rawPct / targetPct − 1) / 8.34
 * finalVolGal = rawVolGal + waterGal
 *
 * Example: 1,000 gal of 28% HCl (9.52 ppg) to 15% needs ~989 gal water
 * and yields ~1,989 gal of diluted acid.
 */
export function diluteHcl(
  rawVolGal: number,
  rawPct: number,
  targetPct: number,
  rawDensPpg: number,
): AcidDilutionResult {
  if (![rawVolGal, rawPct, targetPct, rawDensPpg].every(Number.isFinite)) {
    return { ok: false, error: 'Enter valid numbers' };
  }
  if (rawVolGal <= 0) {
    return { ok: false, error: 'Raw volume must be greater than 0' };
  }
  if (rawPct <= 0 || targetPct <= 0) {
    return { ok: false, error: 'HCl percentages must be greater than 0' };
  }
  if (rawPct > HCL_COMMERCIAL_MAX_PCT || targetPct > HCL_COMMERCIAL_MAX_PCT) {
    return { ok: false, error: 'HCl percentage cannot exceed 37%' };
  }
  if (targetPct >= rawPct) {
    return { ok: false, error: 'Target % must be lower than raw %' };
  }
  if (rawDensPpg <= 0) {
    return { ok: false, error: 'Raw density must be greater than 0' };
  }

  const rawMassLb = rawVolGal * rawDensPpg;
  const waterGal = (rawMassLb * (rawPct / targetPct - 1)) / WATER_DENSITY_PPG;
  return {
    ok: true,
    rawMassLb,
    waterGal,
    finalVolGal: rawVolGal + waterGal,
  };
}

export const F = {
  n: (n: number, d = 2) => (Number.isFinite(n) ? n.toFixed(d) : '–'),
  c: (n: number) =>
    Number.isFinite(n) ? Math.round(n).toLocaleString() : '–',
  circleArea: (d: number) => Math.PI * (d / 2) * (d / 2),
  cylVol: (d: number, l: number) => F.circleArea(d) * l,
  avf: (sg: number, wd = 8.33) => (sg > 0 && wd > 0 ? 1 / (sg * wd) : 0),
  slurryYield: (ppa: number, avf: number) => ppa * avf + 1,
  gpm: (rate: number, gpt: number, fa = 1) => rate * 0.042 * gpt * fa,
  hydrostatic: (dens: number, tvd: number) => dens * tvd * 0.05195,
  flushVol: (depth: number, id: number) => 0.0009714 * id * id * depth,
  bhp: (t: number, h: number, f: number) => t + h - f,
  hhp: (rate: number, psi: number) => (rate * psi) / 40.8,
  ironVel: (rateBPM: number, idIn: number) => {
    if (idIn <= 0) return 0;
    const aFt2 = Math.PI * Math.pow(idIn / 24, 2);
    const rFt3s = (rateBPM * 5.6146) / 60;
    return rFt3s / aFt2;
  },
  capBblFt: (idIn: number) => (idIn > 0 ? (idIn * idIn) / 1029.44 : 0),
  convertUnit: (
    val: number,
    cat: string,
    from: string,
    to: string,
    categories: Record<
      string,
      { toBase: Record<string, number> }
    >,
  ) => {
    const category = categories[cat];
    if (!category) return val;
    const baseFrom = category.toBase[from] ?? 1;
    const baseTo = category.toBase[to] ?? 1;
    return (val * baseFrom) / baseTo;
  },
};

export type FormulaApi = typeof F;

export type InterpOptions = {
  /** Continue the first / last segment past the chart ends (default: return null). */
  extrapolate?: boolean;
};

/**
 * Piecewise-linear interpolation through `[x, y]` marks.
 * Returns null for fewer than two usable marks, a non-finite `x`, or `x`
 * outside the table (unless `extrapolate`). Marks are sorted by x; duplicate
 * x values keep the last one.
 */
export function interpolate(
  marks: ReadonlyArray<readonly [number, number]>,
  x: number,
  opts: InterpOptions = {},
): number | null {
  if (!Number.isFinite(x)) return null;
  const byX = new Map<number, number>();
  for (const [mx, my] of marks) {
    if (Number.isFinite(mx) && Number.isFinite(my)) byX.set(mx, my);
  }
  const pts = [...byX.entries()].sort((a, b) => a[0] - b[0]);
  if (pts.length < 2) return null;

  const first = pts[0];
  const last = pts[pts.length - 1];
  if (x < first[0] || x > last[0]) {
    if (!opts.extrapolate) return null;
  }

  let i = pts.findIndex(([px]) => px >= x);
  if (i === -1) i = pts.length - 1; // beyond the end
  if (i === 0) i = 1; // at / before the start
  const [x0, y0] = pts[i - 1];
  const [x1, y1] = pts[i];
  return y0 + ((x - x0) * (y1 - y0)) / (x1 - x0);
}

const strapMarks = (points: ReadonlyArray<StrapPoint>, swap: boolean) =>
  points.map((p) => (swap ? [p.gallons, p.inches] : [p.inches, p.gallons]) as [number, number]);

/** Gallons in a tank at `inches` of strap, interpolated between chart marks. */
export function strapToGallons(
  chart: Pick<StrapChart, 'points'>,
  inches: number,
  opts?: InterpOptions,
): number | null {
  return interpolate(strapMarks(chart.points, false), inches, opts);
}

/** Strap inches for a given volume in gallons (inverse of strapToGallons). */
export function gallonsToStrap(
  chart: Pick<StrapChart, 'points'>,
  gallons: number,
  opts?: InterpOptions,
): number | null {
  return interpolate(strapMarks(chart.points, true), gallons, opts);
}

/**
 * Volume for a strap reading: use a real chart when one is supplied,
 * otherwise the flat tote multiplier (gal per inch).
 */
export function volumeFromStrap(
  inches: number,
  source: { chart?: Pick<StrapChart, 'points'>; factor?: number },
): number | null {
  if (!Number.isFinite(inches)) return null;
  if (source.chart) return strapToGallons(source.chart, inches);
  if (source.factor !== undefined && Number.isFinite(source.factor)) {
    return inches * source.factor;
  }
  return null;
}
