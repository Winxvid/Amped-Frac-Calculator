import { describe, expect, it } from 'vitest';
import { F } from '../../../lib/formulas';
import { bblPerRev, FLUID_ENDS } from '../../hp/pumps';
import { hhpPerPump, plungerAreaIn2, rodLoadLbf } from '../../hp/rodLoad';
import {
  bulletinHhp,
  bulletinRodLoadLbf,
  dischargeRipple,
  FIGURE_EFFICIENCY,
  FIGURE_QUINT,
  FIGURE_ROD_RATIO,
  governingPressurePsi,
  axisTicks,
  FIGURE_HHP_EXAMPLES,
  FIGURE_LOCKUP_RPM,
  FIGURE_OPERATING_PSI,
  FIGURE_ROD_PSI_MAX,
  formatTick,
  gearRateRows,
  plungerLimitRows,
  rateAtConstantHhp,
  rateAtCrankRpm,
  ripplePercent,
  rippleStats,
  rodLoadPressurePsi,
} from './pumpMath';

describe('pump bulletin chart math', () => {
  it('uses the app hydraulic-horsepower and rod-load formulas', () => {
    expect(bulletinHhp(8, 9000)).toBeCloseTo(F.hhp(8, 9000), 8);
    expect(bulletinHhp(8, 9000)).toBeCloseTo(hhpPerPump(8, 9000), 8);
    expect(bulletinRodLoadLbf(4.5, 9000)).toBeCloseTo(rodLoadLbf(4.5, 9000), 6);
    expect(bulletinRodLoadLbf(4.5, 9000)).toBeCloseTo(plungerAreaIn2(4.5) * 9000, 6);
  });

  it('inverts constant horsepower back to the same rate', () => {
    const hhp = bulletinHhp(6.5, 8200);
    expect(rateAtConstantHhp(hhp, 8200)).toBeCloseTo(6.5, 8);
  });

  it('caps the named quintuplex at the lower of rod load and fluid-end pressure', () => {
    const area = plungerAreaIn2(FIGURE_QUINT.bore);
    const rodPsi = FIGURE_QUINT.maxRodLoadLbf / area;
    const governing = governingPressurePsi(FIGURE_QUINT.bore, FIGURE_QUINT.maxRodLoadLbf, FIGURE_QUINT.maxPsi);
    expect(governing).toBeCloseTo(Math.min(rodPsi, FIGURE_QUINT.maxPsi), 6);
    expect(governing).toBeLessThanOrEqual(FLUID_ENDS.CAT_WS255.maxPsi);
  });

  it('makes quintuplex discharge smoother than triplex at the stated rod ratio', () => {
    const triplex = rippleStats(3, FIGURE_ROD_RATIO);
    const quint = rippleStats(5, FIGURE_ROD_RATIO);
    const triplexSwing = (triplex.max - triplex.min) / triplex.mean;
    const quintSwing = (quint.max - quint.min) / quint.mean;
    expect(quintSwing).toBeLessThan(triplexSwing);
    expect(dischargeRipple(0, 3)).toBeGreaterThan(0);
    expect(triplex.min).toBeGreaterThan(0);
  });

  it('scales rate with crank speed, bore, and the calculator displacement', () => {
    const slow = rateAtCrankRpm(100, 5, 4.5, 8, FIGURE_EFFICIENCY);
    const fast = rateAtCrankRpm(200, 5, 4.5, 8, FIGURE_EFFICIENCY);
    expect(fast).toBeCloseTo(slow * 2, 8);
    expect(slow).toBeCloseTo(100 * bblPerRev(5, 4.5, 8) * FIGURE_EFFICIENCY, 8);
    expect(rateAtCrankRpm(100, 5, 5, 8)).toBeGreaterThan(rateAtCrankRpm(100, 5, 4.5, 8));
  });

  it('formats axis ticks with thousands separators at round steps', () => {
    expect(formatTick(12100)).toBe('12,100');
    expect(formatTick(238000)).toBe('238,000');
    expect(axisTicks(0, 16000, 4000)).toEqual([0, 4000, 8000, 12000, 16000]);
    expect(axisTicks(0, 360, 60)).toEqual([0, 60, 120, 180, 240, 300, 360]);
  });

  it('labels the pressure where each example plunger meets the 238,000 lbf rating', () => {
    expect(rodLoadPressurePsi(4, FIGURE_QUINT.maxRodLoadLbf)).toBeCloseTo(18939.4, 1);
    expect(rodLoadPressurePsi(4.5, FIGURE_QUINT.maxRodLoadLbf)).toBeCloseTo(14964.5, 1);
    expect(rodLoadPressurePsi(5, FIGURE_QUINT.maxRodLoadLbf)).toBeCloseTo(12121.2, 1);
    expect(rodLoadPressurePsi(4, FIGURE_QUINT.maxRodLoadLbf)).toBeGreaterThan(FIGURE_ROD_PSI_MAX);
    expect(rodLoadPressurePsi(4.5, FIGURE_QUINT.maxRodLoadLbf)).toBeLessThan(FIGURE_ROD_PSI_MAX);
    expect(rodLoadPressurePsi(5, FIGURE_QUINT.maxRodLoadLbf)).toBeLessThan(FIGURE_ROD_PSI_MAX);
  });

  it('keeps the 1,800 HHP example inside the fluid-end ceiling at 9,000 psi and caps 6.0 BPM', () => {
    expect(FIGURE_HHP_EXAMPLES).toEqual([1800, 2200, 2500]);
    expect(rateAtConstantHhp(1800, FIGURE_OPERATING_PSI)).toBeCloseTo(8.16, 2);
    expect((1800 * 40.8) / 6).toBeCloseTo(12240, 6);
    expect(12240).toBeGreaterThan(FIGURE_QUINT.maxPsi);
    expect(rateAtConstantHhp(1800, FIGURE_QUINT.maxPsi)).toBeCloseTo(6.069, 3);
  });

  it('reports triplex and quintuplex ripple as a percent of average flow', () => {
    const triplex = ripplePercent(3);
    const quint = ripplePercent(5);
    expect(triplex.minPct).toBeCloseTo(79.1, 1);
    expect(triplex.maxPct).toBeCloseTo(108.0, 1);
    expect(quint.minPct).toBeCloseTo(93.9, 1);
    expect(quint.maxPct).toBeCloseTo(102.1, 1);
  });

  it('calculates gear rates from lockup speed, ratio, pinion, and displacement', () => {
    const rows = gearRateRows();
    expect(rows).toHaveLength(8);
    expect(FIGURE_LOCKUP_RPM).toBe(1400);
    const sixth = rows[5];
    expect(sixth?.ratio).toBe(1.36);
    expect(sixth?.crankRpm).toBeCloseTo(1400 / (1.36 * FIGURE_QUINT.pinionRatio), 6);
    expect(sixth?.bpm).toBeCloseTo(
      rateAtCrankRpm(sixth?.crankRpm ?? 0, 5, 4.5, 8),
      8,
    );
    expect(rows[0]?.bpm).toBeLessThan(rows[7]?.bpm ?? 0);
  });

  it('moves the governing limit from the fluid end to rod load as the plunger grows', () => {
    const rows = plungerLimitRows();
    expect(rows.find((row) => row.boreIn === 4.5)?.governs).toBe('fluid end');
    expect(rows.find((row) => row.boreIn === 5)?.governingPsi).toBeCloseTo(12100, 6);
    expect(rows.find((row) => row.boreIn === 5.5)?.governs).toBe('rod load');
    expect(rows.find((row) => row.boreIn === 5.5)?.governingPsi).toBeCloseTo(10017.6, 1);
  });
});
