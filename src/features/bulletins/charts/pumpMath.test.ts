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
  rateAtConstantHhp,
  rateAtCrankRpm,
  rippleStats,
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
});
