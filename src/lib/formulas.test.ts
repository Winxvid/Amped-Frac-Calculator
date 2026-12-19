import { describe, expect, it } from 'vitest';
import {
  F,
  diluteHcl,
  gallonsToStrap,
  hclDensityFromPct,
  interpolate,
  strapToGallons,
  volumeFromStrap,
} from './formulas';

describe('F.n / F.c formatting', () => {
  it('formats finite numbers', () => {
    expect(F.n(1.2345)).toBe('1.23');
    expect(F.n(1.2345, 1)).toBe('1.2');
    expect(F.n(0)).toBe('0.00');
    expect(F.c(1234.6)).toBe('1,235');
  });

  it('never renders NaN or Infinity', () => {
    for (const bad of [NaN, Infinity, -Infinity]) {
      expect(F.n(bad)).toBe('–');
      expect(F.c(bad)).toBe('–');
    }
  });
});

describe('F geometry', () => {
  it('circleArea / cylVol', () => {
    expect(F.circleArea(2)).toBeCloseTo(Math.PI, 10);
    expect(F.circleArea(0)).toBe(0);
    expect(F.cylVol(2, 10)).toBeCloseTo(10 * Math.PI, 10);
    expect(F.cylVol(2, 0)).toBe(0);
  });

  it('capBblFt (bbl/ft) and flushVol', () => {
    expect(F.capBblFt(4)).toBeCloseTo(16 / 1029.44, 10);
    expect(F.capBblFt(0)).toBe(0);
    expect(F.capBblFt(-3)).toBe(0);
    expect(F.flushVol(10000, 4)).toBeCloseTo(155.424, 3);
    expect(F.flushVol(0, 4)).toBe(0);
  });
});

describe('F slurry math', () => {
  it('avf = 1 / (SG * water density)', () => {
    expect(F.avf(2.65)).toBeCloseTo(1 / (2.65 * 8.33), 10);
    expect(F.avf(2.65, 8.34)).toBeCloseTo(1 / (2.65 * 8.34), 10);
  });

  it('avf is 0 (not Infinity) for zero / negative inputs', () => {
    expect(F.avf(0)).toBe(0);
    expect(F.avf(-1)).toBe(0);
    expect(F.avf(2.65, 0)).toBe(0);
  });

  it('slurryYield = PPA * AVF + 1', () => {
    expect(F.slurryYield(2, F.avf(2.65))).toBeCloseTo(2 * (1 / (2.65 * 8.33)) + 1, 10);
    expect(F.slurryYield(0, 0.045)).toBe(1);
  });
});

describe('HCl density and acid dilution', () => {
  it('matches the app density model at common field strengths', () => {
    expect(hclDensityFromPct(15)).toBeCloseTo(8.967, 3);
    expect(hclDensityFromPct(28)).toBeCloseTo(9.52, 2);
  });

  it('dilutes 1,000 gal of 28% HCl to 15% with ~989 gal water', () => {
    const result = diluteHcl(1000, 28, 15, 9.52);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.rawMassLb).toBeCloseTo(9520, 6);
    expect(result.waterGal).toBeCloseTo(989.3, 1);
    expect(result.finalVolGal).toBeCloseTo(1989.3, 1);
    expect(result.finalVolGal).toBeCloseTo(1000 + result.waterGal, 10);
  });

  it('rejects target % at or above raw %', () => {
    const same = diluteHcl(1000, 15, 15, 8.97);
    const higher = diluteHcl(1000, 15, 28, 8.97);
    expect(same.ok).toBe(false);
    expect(higher.ok).toBe(false);
    if (!same.ok) expect(same.error).toMatch(/lower than raw/i);
  });

  it('rejects non-positive or above-commercial HCl percentages', () => {
    expect(diluteHcl(1000, 0, 15, 9.52).ok).toBe(false);
    expect(diluteHcl(1000, 28, 0, 9.52).ok).toBe(false);
    expect(diluteHcl(1000, 38, 15, 9.52).ok).toBe(false);
    expect(diluteHcl(1000, 28, 37.1, 9.52).ok).toBe(false);
  });
});

describe('F chemical / hydraulic', () => {
  it('gpm = rate * 0.042 * gpt * fine adjust', () => {
    expect(F.gpm(50, 2)).toBeCloseTo(4.2, 10);
    expect(F.gpm(50, 2, 1.1)).toBeCloseTo(4.62, 10);
    expect(F.gpm(0, 2)).toBe(0);
    expect(F.gpm(50, 0)).toBe(0);
  });

  it('hydrostatic', () => {
    expect(F.hydrostatic(8.33, 10000)).toBeCloseTo(4327.435, 3);
    expect(F.hydrostatic(8.33, 0)).toBe(0);
  });

  it('bhp = treating + hydrostatic - friction', () => {
    expect(F.bhp(5000, 4000, 500)).toBe(8500);
    expect(F.bhp(0, 0, 0)).toBe(0);
  });

  it('hhp = rate * psi / 40.8', () => {
    expect(F.hhp(80, 8000)).toBeCloseTo(15686.27, 2);
    expect(F.hhp(0, 8000)).toBe(0);
    expect(F.hhp(80, 0)).toBe(0);
  });

  it('ironVel (ft/s) and zero / negative ID', () => {
    const area = Math.PI * (3 / 24) ** 2;
    expect(F.ironVel(80, 3)).toBeCloseTo(((80 * 5.6146) / 60) / area, 8);
    expect(F.ironVel(0, 3)).toBe(0);
    expect(F.ironVel(80, 0)).toBe(0);
    expect(F.ironVel(80, -2)).toBe(0);
    expect(Number.isFinite(F.ironVel(80, 0))).toBe(true);
  });
});

describe('F.convertUnit', () => {
  const cats = {
    vol: { toBase: { gal: 1, bbl: 42, l: 0.264172 } },
  };

  it('converts through the base unit', () => {
    expect(F.convertUnit(1, 'vol', 'bbl', 'gal', cats)).toBe(42);
    expect(F.convertUnit(84, 'vol', 'gal', 'bbl', cats)).toBeCloseTo(2, 10);
    expect(F.convertUnit(0, 'vol', 'bbl', 'gal', cats)).toBe(0);
  });

  it('passes the value through for an unknown category', () => {
    expect(F.convertUnit(7, 'nope', 'a', 'b', cats)).toBe(7);
  });

  it('treats unknown units as base (factor 1)', () => {
    expect(F.convertUnit(5, 'vol', 'zzz', 'gal', cats)).toBe(5);
  });
});

describe('interpolate', () => {
  const marks: [number, number][] = [
    [0, 0],
    [10, 100],
    [20, 300],
  ];

  it('interpolates linearly between marks and hits marks exactly', () => {
    expect(interpolate(marks, 5)).toBe(50);
    expect(interpolate(marks, 15)).toBe(200);
    expect(interpolate(marks, 0)).toBe(0);
    expect(interpolate(marks, 10)).toBe(100);
    expect(interpolate(marks, 20)).toBe(300);
  });

  it('sorts unsorted marks and keeps the last duplicate x', () => {
    expect(interpolate([[20, 300], [0, 0], [10, 100]], 5)).toBe(50);
    expect(interpolate([[0, 0], [10, 999], [10, 100], [20, 300]], 15)).toBe(200);
  });

  it('returns null outside the table unless extrapolating', () => {
    expect(interpolate(marks, -1)).toBeNull();
    expect(interpolate(marks, 21)).toBeNull();
    expect(interpolate(marks, 30, { extrapolate: true })).toBe(500);
    expect(interpolate(marks, -5, { extrapolate: true })).toBe(-50);
  });

  it('returns null for unusable input', () => {
    expect(interpolate([], 1)).toBeNull();
    expect(interpolate([[1, 1]], 1)).toBeNull();
    expect(interpolate(marks, NaN)).toBeNull();
    expect(interpolate(marks, Infinity)).toBeNull();
    expect(interpolate([[0, NaN], [1, 1]], 0.5)).toBeNull();
  });
});

describe('strap chart helpers', () => {
  const chart = {
    points: [
      { inches: 12, gallons: 100 },
      { inches: 0, gallons: 0 },
      { inches: 24, gallons: 300 },
    ],
  };

  it('strapToGallons interpolates between inch marks', () => {
    expect(strapToGallons(chart, 6)).toBe(50);
    expect(strapToGallons(chart, 18)).toBe(200);
    expect(strapToGallons(chart, 25)).toBeNull();
  });

  it('gallonsToStrap is the inverse', () => {
    expect(gallonsToStrap(chart, 50)).toBe(6);
    expect(gallonsToStrap(chart, 200)).toBe(18);
    for (const inches of [0, 3.5, 12, 17.25, 24]) {
      const gal = strapToGallons(chart, inches) as number;
      expect(gallonsToStrap(chart, gal)).toBeCloseTo(inches, 10);
    }
  });

  it('volumeFromStrap prefers a chart, falls back to the flat multiplier', () => {
    expect(volumeFromStrap(6, { chart, factor: 7.45 })).toBe(50);
    expect(volumeFromStrap(10, { factor: 7.45 })).toBeCloseTo(74.5, 10);
    expect(volumeFromStrap(10, {})).toBeNull();
    expect(volumeFromStrap(NaN, { factor: 7.45 })).toBeNull();
  });
});
