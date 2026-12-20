import { describe, expect, it } from 'vitest';
import { gallonsToStrap, strapToGallons } from '../../lib/formulas';
import { findStrapChart, STRAP_CHARTS } from '../shared/fieldData';
import {
  CUSTOM_STRAP_STORAGE_KEY,
  barrelsToGallons,
  chartBounds,
  exactChartGallons,
  gallonsToBarrels,
  loadCustomStrapCharts,
  lookupGallonsAtStrap,
  lookupPull,
  lookupStrapAtGallons,
  lookupStrapDelta,
  makeCustomChart,
  parseCustomStrapRows,
  saveCustomStrapCharts,
} from './strapLookup';

const dast = findStrapChart('dast-acid-tank')!;
const national = findStrapChart('national-tank-500-bbl')!;
const tc = findStrapChart('tc-500-bbl-frac')!;
const tankspan = findStrapChart('tankspan-25000-l')!;

describe('built-in strap charts', () => {
  it('loads the four workbook tanks with the Lists sheet labels', () => {
    expect(STRAP_CHARTS.map((c) => c.label)).toEqual([
      'DAST acid tank',
      'National Tank 500 bbl',
      'T&C 500 bbl frac',
      'Tankspan 25000 L',
    ]);
  });

  it('hits locked min / max and key workbook gallons', () => {
    expect(exactChartGallons(dast, 1)).toBe(42);
    expect(exactChartGallons(dast, 15)).toBe(1800.12);
    expect(exactChartGallons(dast, 98)).toBe(16639.98);
    expect(chartBounds(dast)).toMatchObject({ minInches: 1, maxInches: 98 });

    expect(exactChartGallons(national, 1)).toBe(187);
    expect(exactChartGallons(national, 22)).toBe(4119);
    expect(exactChartGallons(national, 29)).toBe(5439);
    expect(exactChartGallons(national, 48)).toBe(9162);
    expect(exactChartGallons(national, 96)).toBe(19350);
    expect(exactChartGallons(national, 104)).toBe(21048);
    expect(chartBounds(national)).toMatchObject({ minInches: 1, maxInches: 104 });

    expect(exactChartGallons(tc, 29)).toBe(5429);
    expect(exactChartGallons(tc, 53)).toBe(10233);
    expect(exactChartGallons(tc, 103)).toBe(20835);
    expect(exactChartGallons(tc, 104)).toBe(21048);

    expect(exactChartGallons(tankspan, 8)).toBe(253);
    expect(exactChartGallons(tankspan, 16)).toBe(723);
    expect(exactChartGallons(tankspan, 17)).toBe(792);
    expect(exactChartGallons(tankspan, 93)).toBe(6605);
    expect(chartBounds(tankspan)).toMatchObject({ minInches: 8, maxInches: 93 });
  });

  it('keeps printed DAST gallons equal to printed barrels × 42', () => {
    for (const p of dast.points) {
      expect(p.barrels).toBeDefined();
      expect(p.gallons).toBeCloseTo((p.barrels as number) * 42, 2);
    }
  });
});

describe('straight-line interpolation', () => {
  it('interpolates strap → gallons between adjacent marks on every tank', () => {
    expect(strapToGallons(dast, 1.5)).toBeCloseTo((42 + 110.04) / 2, 10);
    expect(strapToGallons(national, 22.5)).toBeCloseTo((4119 + 4306) / 2, 10);
    expect(strapToGallons(tc, 1.25)).toBeCloseTo(187 + 0.25 * (374 - 187), 10);
    expect(strapToGallons(tankspan, 9)).toBeCloseTo((253 + 356) / 2, 10);
    expect(strapToGallons(tankspan, 16.5)).toBeCloseTo((723 + 792) / 2, 10);
  });

  it('inverts gallons → strap and round-trips interior marks', () => {
    for (const chart of STRAP_CHARTS) {
      const bounds = chartBounds(chart)!;
      const mid = (bounds.minInches + bounds.maxInches) / 2;
      const gal = strapToGallons(chart, mid) as number;
      expect(gallonsToStrap(chart, gal)).toBeCloseTo(mid, 8);
      expect(strapToGallons(chart, bounds.minInches)).toBe(bounds.minGallons);
      expect(strapToGallons(chart, bounds.maxInches)).toBe(bounds.maxGallons);
      expect(gallonsToStrap(chart, bounds.minGallons)).toBe(bounds.minInches);
      expect(gallonsToStrap(chart, bounds.maxGallons)).toBe(bounds.maxInches);
    }
  });

  it('returns null outside the chart unless the lookup clamp is used', () => {
    expect(strapToGallons(dast, 0)).toBeNull();
    expect(strapToGallons(dast, 99)).toBeNull();
    expect(gallonsToStrap(tankspan, 100)).toBeNull();
    expect(lookupGallonsAtStrap(dast, 0)).toMatchObject({
      value: 42,
      clamped: true,
      below: true,
    });
    expect(lookupGallonsAtStrap(dast, 99)).toMatchObject({
      value: 16639.98,
      clamped: true,
      above: true,
    });
    expect(lookupStrapAtGallons(national, 50)).toMatchObject({
      value: 1,
      clamped: true,
      below: true,
    });
  });
});

describe('Pull → Ending Strap', () => {
  it('converts a gallon pull on National 22 in into ending strap and remaining volume', () => {
    const result = lookupPull({
      chart: national,
      startStrap: 22,
      pullAmount: 500,
      pullUnit: 'gal',
    })!;
    expect(result.startGallons).toBe(4119);
    expect(result.pulledGallons).toBe(500);
    expect(result.remainingGallons).toBe(3619);
    expect(result.remainingBarrels).toBeCloseTo(3619 / 42, 10);
    expect(result.endingStrap).toBeCloseTo(gallonsToStrap(national, 3619) as number, 10);
    expect(result.overPull).toBe(false);
  });

  it('treats a barrel pull as gallons × 42', () => {
    const result = lookupPull({
      chart: national,
      startStrap: 22,
      pullAmount: 10,
      pullUnit: 'bbl',
    })!;
    expect(result.pulledGallons).toBe(420);
    expect(result.remainingGallons).toBe(4119 - 420);
    expect(barrelsToGallons(10)).toBe(420);
    expect(gallonsToBarrels(420)).toBe(10);
  });

  it('warns when the pull exceeds gallons at the starting strap', () => {
    const result = lookupPull({
      chart: dast,
      startStrap: 1,
      pullAmount: 100,
      pullUnit: 'gal',
    })!;
    expect(result.overPull).toBe(true);
    expect(result.remainingGallons).toBe(0);
    expect(result.endingStrap).toBeNull();
    expect(result.warnings.join(' ')).toMatch(/bigger than the gallons/i);
  });

  it('warns when the starting strap is off the DAST chart or over 98 in', () => {
    const low = lookupPull({
      chart: dast,
      startStrap: 0,
      pullAmount: 0,
      pullUnit: 'gal',
    })!;
    expect(low.startGallons).toBe(42);
    expect(low.warnings.join(' ')).toMatch(/below the chart/i);

    const high = lookupPull({
      chart: dast,
      startStrap: 99,
      pullAmount: 0,
      pullUnit: 'gal',
    })!;
    expect(high.warnings.join(' ')).toMatch(/overfills/i);
  });
});

describe('Start & End Strap → Volume Used', () => {
  it('matches the workbook National 47 → 45.5 example as volume used', () => {
    const result = lookupStrapDelta({
      chart: national,
      startStrap: 47,
      endStrap: 45.5,
    })!;
    const startGal = 8950;
    const gal45 = national.points.find((p) => p.inches === 45)!.gallons;
    const gal46 = national.points.find((p) => p.inches === 46)!.gallons;
    const endGal = gal45 + 0.5 * (gal46 - gal45);
    expect(result.startGallons).toBe(startGal);
    expect(result.endGallons).toBeCloseTo(endGal, 10);
    expect(result.direction).toBe('used');
    expect(result.volumeGallons).toBeCloseTo(startGal - endGal, 10);
    expect(result.volumeBarrels).toBeCloseTo((startGal - endGal) / 42, 10);
  });

  it('labels Added when the ending strap is higher than the start', () => {
    const result = lookupStrapDelta({
      chart: tankspan,
      startStrap: 16,
      endStrap: 17,
    })!;
    expect(result.direction).toBe('added');
    expect(result.volumeGallons).toBe(792 - 723);
  });

  it('warns on out-of-range start or end straps', () => {
    const result = lookupStrapDelta({
      chart: tankspan,
      startStrap: 4,
      endStrap: 100,
    })!;
    expect(result.warnings.join(' ')).toMatch(/below the chart/i);
    expect(result.warnings.join(' ')).toMatch(/above the chart/i);
    expect(result.startGallons).toBe(253);
    expect(result.endGallons).toBe(6605);
  });
});

describe('custom chart parsing and storage', () => {
  it('parses CSV, tab, and spaced inch/gallon rows and sorts them', () => {
    const csv = parseCustomStrapRows('inches,gallons\n2, 200\n1, 100\n3, 350');
    expect(csv.ok).toBe(true);
    if (!csv.ok) return;
    expect(csv.points).toEqual([
      { inches: 1, gallons: 100 },
      { inches: 2, gallons: 200 },
      { inches: 3, gallons: 350 },
    ]);

    const tabs = parseCustomStrapRows('1\t50\n2\t90');
    expect(tabs.ok).toBe(true);
    const spaced = parseCustomStrapRows('4 10\n8 30');
    expect(spaced.ok).toBe(true);
  });

  it('rejects non-numeric, duplicate, decreasing, or too-short charts', () => {
    expect(parseCustomStrapRows('').ok).toBe(false);
    expect(parseCustomStrapRows('1, 10').ok).toBe(false);
    expect(parseCustomStrapRows('1, abc\n2, 20').ok).toBe(false);
    expect(parseCustomStrapRows('1, 10\n1, 20').ok).toBe(false);
    expect(parseCustomStrapRows('1, 20\n2, 10').ok).toBe(false);
    expect(parseCustomStrapRows('-1, 10\n2, 20').ok).toBe(false);
  });

  it('saves and loads custom charts, and survives storage failures', () => {
    const chart = makeCustomChart('Pad tank', [
      { inches: 0, gallons: 0 },
      { inches: 10, gallons: 100 },
    ]);
    expect(saveCustomStrapCharts([chart])).toBe(true);
    expect(loadCustomStrapCharts()).toEqual([{ ...chart, custom: true }]);

    const broken = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('full');
      },
    };
    expect(loadCustomStrapCharts(broken)).toEqual([]);
    expect(saveCustomStrapCharts([chart], broken)).toBe(false);
    localStorage.setItem(CUSTOM_STRAP_STORAGE_KEY, '{not json');
    expect(loadCustomStrapCharts()).toEqual([]);
  });
});
