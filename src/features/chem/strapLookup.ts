/**
 * Tank strap lookup math and custom-chart storage.
 * Mirrors the field workbook Lookup / Work sheets:
 * gallons ÷ 42 for barrels, straight-line interpolation between marks,
 * and clamp-to-end behavior outside the printed chart.
 */
import { gallonsToStrap, strapToGallons } from '../../lib/formulas';
import type { StrapChart, StrapPoint } from '../shared/fieldData';
import { STRAP_CHARTS } from '../shared/fieldData';

export const GAL_PER_BBL = 42;
export const CUSTOM_STRAP_STORAGE_KEY = 'ampdFrac_custom_strap_charts_v1';

export type PullUnit = 'gal' | 'bbl';

export type ChartBounds = {
  minInches: number;
  maxInches: number;
  minGallons: number;
  maxGallons: number;
};

export type ClampedLookup = {
  value: number;
  clamped: boolean;
  below: boolean;
  above: boolean;
};

export function gallonsToBarrels(gallons: number): number {
  return gallons / GAL_PER_BBL;
}

export function barrelsToGallons(barrels: number): number {
  return barrels * GAL_PER_BBL;
}

export function sortedStrapPoints(points: readonly StrapPoint[]): StrapPoint[] {
  return [...points]
    .filter((p) => Number.isFinite(p.inches) && Number.isFinite(p.gallons))
    .sort((a, b) => a.inches - b.inches);
}

export function chartBounds(chart: Pick<StrapChart, 'points'>): ChartBounds | null {
  const pts = sortedStrapPoints(chart.points);
  if (pts.length < 2) return null;
  return {
    minInches: pts[0].inches,
    maxInches: pts[pts.length - 1].inches,
    minGallons: pts[0].gallons,
    maxGallons: pts[pts.length - 1].gallons,
  };
}

export function chartSummary(chart: StrapChart): string {
  const bounds = chartBounds(chart);
  if (!bounds) return chart.label;
  const gal = bounds.maxGallons;
  const bbl = gallonsToBarrels(gal);
  const galText = Number.isInteger(gal) ? gal.toLocaleString() : gal.toLocaleString(undefined, { maximumFractionDigits: 2 });
  return `${bounds.minInches}–${bounds.maxInches} in · ${galText} gal / ${bbl.toFixed(1)} bbl`;
}

/** Exact chart gallons when the strap sits on the printed table; otherwise null. */
export function exactChartGallons(
  chart: Pick<StrapChart, 'points'>,
  inches: number,
): number | null {
  const hit = chart.points.find((p) => p.inches === inches);
  return hit ? hit.gallons : null;
}

/**
 * Gallons at a strap. In-range values use straight-line interpolation.
 * Below / above the chart, clamp to the first / last mark (Excel Lookup).
 */
export function lookupGallonsAtStrap(
  chart: Pick<StrapChart, 'points'>,
  inches: number,
): ClampedLookup | null {
  if (!Number.isFinite(inches)) return null;
  const bounds = chartBounds(chart);
  if (!bounds) return null;
  if (inches < bounds.minInches) {
    return { value: bounds.minGallons, clamped: true, below: true, above: false };
  }
  if (inches > bounds.maxInches) {
    return { value: bounds.maxGallons, clamped: true, below: false, above: true };
  }
  const gal = strapToGallons(chart, inches);
  if (gal == null) return null;
  return { value: gal, clamped: false, below: false, above: false };
}

/**
 * Strap inches for a volume. In-range values invert the chart with
 * straight-line interpolation. Below / above the chart, clamp to the ends.
 */
export function lookupStrapAtGallons(
  chart: Pick<StrapChart, 'points'>,
  gallons: number,
): ClampedLookup | null {
  if (!Number.isFinite(gallons)) return null;
  const bounds = chartBounds(chart);
  if (!bounds) return null;
  if (gallons < bounds.minGallons) {
    return { value: bounds.minInches, clamped: true, below: true, above: false };
  }
  if (gallons > bounds.maxGallons) {
    return { value: bounds.maxInches, clamped: true, below: false, above: true };
  }
  const inches = gallonsToStrap(chart, gallons);
  if (inches == null) return null;
  return { value: inches, clamped: false, below: false, above: false };
}

function rangeWarnings(
  chart: StrapChart,
  inches: number,
  lookup: ClampedLookup,
  which: string,
): string[] {
  const warnings: string[] = [];
  const bounds = chartBounds(chart);
  if (!bounds) return warnings;
  if (lookup.below) {
    warnings.push(
      `${which} strap ${inches} in is below the chart (${bounds.minInches} in). Volume is held at the first chart mark.`,
    );
  }
  if (lookup.above) {
    warnings.push(
      `${which} strap ${inches} in is above the chart (${bounds.maxInches} in). Volume is held at the last chart mark.`,
    );
  }
  if (
    chart.overfillAboveInches != null &&
    inches > chart.overfillAboveInches
  ) {
    warnings.push(
      `Anything over ${chart.overfillAboveInches} inches overfills the ${chart.label}.`,
    );
  }
  return warnings;
}

export type PullLookupInput = {
  chart: StrapChart;
  startStrap: number;
  pullAmount: number;
  pullUnit: PullUnit;
};

export type PullLookupResult = {
  startGallons: number;
  startBarrels: number;
  pulledGallons: number;
  pulledBarrels: number;
  remainingGallons: number;
  remainingBarrels: number;
  endingStrap: number | null;
  overPull: boolean;
  warnings: string[];
};

export function lookupPull(input: PullLookupInput): PullLookupResult | null {
  const { chart, startStrap, pullAmount, pullUnit } = input;
  if (![startStrap, pullAmount].every(Number.isFinite)) return null;
  const start = lookupGallonsAtStrap(chart, startStrap);
  if (!start) return null;

  const pulledGallons = pullUnit === 'bbl' ? barrelsToGallons(pullAmount) : pullAmount;
  const remainingRaw = start.value - pulledGallons;
  const overPull = remainingRaw < 0;
  const remainingGallons = overPull ? 0 : remainingRaw;
  const ending = overPull ? null : lookupStrapAtGallons(chart, remainingGallons);

  const warnings = rangeWarnings(chart, startStrap, start, 'Starting');
  if (overPull) {
    warnings.push('The pull is bigger than the gallons at the starting strap.');
  } else if (ending?.below) {
    warnings.push(
      'Remaining volume is below the first chart mark. Ending strap is held at the bottom of the chart.',
    );
  }

  return {
    startGallons: start.value,
    startBarrels: gallonsToBarrels(start.value),
    pulledGallons,
    pulledBarrels: gallonsToBarrels(pulledGallons),
    remainingGallons,
    remainingBarrels: gallonsToBarrels(remainingGallons),
    endingStrap: ending?.value ?? null,
    overPull,
    warnings,
  };
}

export type StrapDeltaInput = {
  chart: StrapChart;
  startStrap: number;
  endStrap: number;
};

export type StrapDeltaResult = {
  startGallons: number;
  startBarrels: number;
  endGallons: number;
  endBarrels: number;
  volumeGallons: number;
  volumeBarrels: number;
  direction: 'used' | 'added' | 'none';
  warnings: string[];
};

export function lookupStrapDelta(input: StrapDeltaInput): StrapDeltaResult | null {
  const { chart, startStrap, endStrap } = input;
  if (![startStrap, endStrap].every(Number.isFinite)) return null;
  const start = lookupGallonsAtStrap(chart, startStrap);
  const end = lookupGallonsAtStrap(chart, endStrap);
  if (!start || !end) return null;

  const signed = start.value - end.value;
  const volumeGallons = Math.abs(signed);
  const direction = signed > 0 ? 'used' : signed < 0 ? 'added' : 'none';
  const warnings = [
    ...rangeWarnings(chart, startStrap, start, 'Starting'),
    ...rangeWarnings(chart, endStrap, end, 'Ending'),
  ];

  return {
    startGallons: start.value,
    startBarrels: gallonsToBarrels(start.value),
    endGallons: end.value,
    endBarrels: gallonsToBarrels(end.value),
    volumeGallons,
    volumeBarrels: gallonsToBarrels(volumeGallons),
    direction,
    warnings,
  };
}

export type ParseChartResult =
  | { ok: true; points: StrapPoint[] }
  | { ok: false; error: string };

const HEADER_RE = /inch|gal|strap|volume|bbl|liter/i;

function splitRow(line: string): string[] {
  if (line.includes('\t')) return line.split('\t');
  if (line.includes(',')) return line.split(',');
  return line.trim().split(/\s+/);
}

function parseCell(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/** Parse pasted `inch, gallons` rows (CSV, tab, or spaces). */
export function parseCustomStrapRows(text: string): ParseChartResult {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length === 0) {
    return { ok: false, error: 'Paste at least two inch and gallon rows.' };
  }

  const points: StrapPoint[] = [];
  for (let i = 0; i < lines.length; i++) {
    const cols = splitRow(lines[i]).map((c) => c.trim()).filter((c) => c !== '');
    if (cols.length < 2) {
      return { ok: false, error: `Row ${i + 1} needs inches and gallons.` };
    }
    const inches = parseCell(cols[0]);
    const gallons = parseCell(cols[1]);
    if (inches == null || gallons == null) {
      if (i === 0 && HEADER_RE.test(lines[i])) continue;
      return { ok: false, error: `Row ${i + 1} must be numeric inches and gallons.` };
    }
    if (inches < 0 || gallons < 0) {
      return { ok: false, error: `Row ${i + 1} cannot use negative inches or gallons.` };
    }
    points.push({ inches, gallons });
  }

  if (points.length < 2) {
    return { ok: false, error: 'Need at least two numeric strap rows.' };
  }

  const sorted = [...points].sort((a, b) => a.inches - b.inches);
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i].inches === sorted[i - 1].inches) {
      return { ok: false, error: `Duplicate strap mark at ${sorted[i].inches} in.` };
    }
    if (sorted[i].gallons <= sorted[i - 1].gallons) {
      return {
        ok: false,
        error: 'Gallons must increase as the strap rises. Check the pasted rows.',
      };
    }
  }

  return { ok: true, points: sorted };
}

function slugId(label: string): string {
  const s = label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `custom-${s || 'tank'}-${Date.now().toString(36)}`;
}

export function makeCustomChart(label: string, points: StrapPoint[]): StrapChart {
  return {
    id: slugId(label),
    label: label.trim(),
    points,
    custom: true,
  };
}

function isStrapPoint(value: unknown): value is StrapPoint {
  if (!value || typeof value !== 'object') return false;
  const p = value as StrapPoint;
  return Number.isFinite(p.inches) && Number.isFinite(p.gallons);
}

function isCustomChart(value: unknown): value is StrapChart {
  if (!value || typeof value !== 'object') return false;
  const c = value as StrapChart;
  return (
    typeof c.id === 'string' &&
    typeof c.label === 'string' &&
    Array.isArray(c.points) &&
    c.points.length >= 2 &&
    c.points.every(isStrapPoint)
  );
}

export function loadCustomStrapCharts(
  storage: Pick<Storage, 'getItem'> | undefined = globalThis.localStorage,
): StrapChart[] {
  try {
    const raw = storage?.getItem(CUSTOM_STRAP_STORAGE_KEY);
    if (!raw) return [];
    const data = JSON.parse(raw) as unknown;
    if (!Array.isArray(data)) return [];
    return data.filter(isCustomChart).map((c) => ({ ...c, custom: true }));
  } catch {
    return [];
  }
}

export function saveCustomStrapCharts(
  charts: StrapChart[],
  storage: Pick<Storage, 'setItem'> | undefined = globalThis.localStorage,
): boolean {
  try {
    storage?.setItem(CUSTOM_STRAP_STORAGE_KEY, JSON.stringify(charts));
    return true;
  } catch {
    return false;
  }
}

export function allStrapCharts(custom: readonly StrapChart[] = []): StrapChart[] {
  return [...STRAP_CHARTS, ...custom];
}

export function findAnyStrapChart(
  id: string,
  custom: readonly StrapChart[] = [],
): StrapChart | undefined {
  return allStrapCharts(custom).find((c) => c.id === id);
}

export function pointBarrels(point: StrapPoint): number {
  return point.barrels ?? gallonsToBarrels(point.gallons);
}

export function pointVolumePct(
  point: StrapPoint,
  capacityLiters: number | undefined,
): number | null {
  if (capacityLiters && point.liters != null && capacityLiters > 0) {
    return (point.liters / capacityLiters) * 100;
  }
  return null;
}
