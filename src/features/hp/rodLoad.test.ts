import { describe, expect, it } from 'vitest';
import {
  hhpPerPump,
  maxSafePsi,
  plungerAreaIn2,
  rodLoadBand,
  rodLoadLbf,
  rodLoadPercent,
} from './rodLoad';
import { PUMP_SPECS } from './pumps';

describe('plunger area', () => {
  it('matches π × (bore / 2)² for common frac plunger sizes', () => {
    expect(plungerAreaIn2(4.5)).toBeCloseTo(Math.PI * 2.25 * 2.25, 10);
    expect(plungerAreaIn2(5.0)).toBeCloseTo(Math.PI * 2.5 * 2.5, 10);
    expect(plungerAreaIn2(4.0)).toBeCloseTo(Math.PI * 4, 10);
    expect(plungerAreaIn2(5.5)).toBeCloseTo(Math.PI * 2.75 * 2.75, 10);
  });

  it('returns 0 for non-positive or non-finite bores', () => {
    expect(plungerAreaIn2(0)).toBe(0);
    expect(plungerAreaIn2(-4.5)).toBe(0);
    expect(plungerAreaIn2(NaN)).toBe(0);
  });
});

describe('rod load at 10,000 psi', () => {
  it('is higher on a 5.0 in plunger than on a 4.5 in plunger', () => {
    const load45 = rodLoadLbf(4.5, 10000);
    const load50 = rodLoadLbf(5.0, 10000);
    expect(load45).toBeCloseTo(Math.PI * 2.25 * 2.25 * 10000, 6);
    expect(load50).toBeCloseTo(Math.PI * 2.5 * 2.5 * 10000, 6);
    expect(load45).toBeCloseTo(159043.128, 2);
    expect(load50).toBeCloseTo(196349.541, 2);
    expect(load50).toBeGreaterThan(load45);
  });
});

describe('percent of max rod load', () => {
  it('divides current load by the rating', () => {
    const current = rodLoadLbf(4.5, 10000);
    expect(rodLoadPercent(current, 238750)).toBeCloseTo((current / 238750) * 100, 8);
    expect(rodLoadPercent(current, 238750)).toBeCloseTo(66.615, 2);
  });

  it('returns 0 when the rating is missing', () => {
    expect(rodLoadPercent(1000, 0)).toBe(0);
    expect(rodLoadPercent(1000, -1)).toBe(0);
  });
});

describe('rod-load status bands', () => {
  it('uses green below 80, amber from 80 through 95, red above 95', () => {
    expect(rodLoadBand(79.9)).toBe('green');
    expect(rodLoadBand(80)).toBe('amber');
    expect(rodLoadBand(95)).toBe('amber');
    expect(rodLoadBand(95.01)).toBe('red');
    expect(rodLoadBand(110)).toBe('red');
  });
});

describe('governing max PSI', () => {
  it('lets rod load govern on a 5.0 in plunger in a TWS 2250', () => {
    const spec = PUMP_SPECS.SPM_TWS_2250;
    const result = maxSafePsi(spec.maxRodLoadLbf, 5.0, spec.maxPsi);
    expect(result).not.toBeNull();
    if (!result) return;
    expect(result.rodLoadPsi).toBeCloseTo(238750 / plungerAreaIn2(5.0), 6);
    expect(result.rodLoadPsi).toBeCloseTo(12159.44, 1);
    expect(result.governing).toBe('rod-load');
    expect(result.governingPsi).toBeCloseTo(result.rodLoadPsi, 8);
    expect(result.governingPsi).toBeLessThan(spec.maxPsi);
  });

  it('lets the fluid-end rating govern on a 4.5 in plunger in a TWS 2250', () => {
    const spec = PUMP_SPECS.SPM_TWS_2250;
    const result = maxSafePsi(spec.maxRodLoadLbf, 4.5, spec.maxPsi);
    expect(result).not.toBeNull();
    if (!result) return;
    expect(result.rodLoadPsi).toBeGreaterThan(spec.maxPsi);
    expect(result.governing).toBe('fluid-end');
    expect(result.governingPsi).toBe(15000);
  });

  it('lets the fluid-end rating govern on a GD 2500 Q with a 4.5 in plunger', () => {
    const spec = PUMP_SPECS.GD_2500Q;
    const result = maxSafePsi(spec.maxRodLoadLbf, 4.5, spec.maxPsi);
    expect(result).not.toBeNull();
    if (!result) return;
    expect(result.rodLoadPsi).toBeCloseTo(225000 / plungerAreaIn2(4.5), 6);
    expect(result.governing).toBe('fluid-end');
    expect(result.governingPsi).toBe(12400);
  });

  it('returns null for unusable inputs', () => {
    expect(maxSafePsi(0, 4.5, 15000)).toBeNull();
    expect(maxSafePsi(238750, 0, 15000)).toBeNull();
  });
});

describe('HHP per pump', () => {
  it('uses BPM × PSI / 40.8', () => {
    expect(hhpPerPump(8.5, 8500)).toBeCloseTo((8.5 * 8500) / 40.8, 8);
    expect(hhpPerPump(0, 8500)).toBe(0);
  });
});
