import { describe, expect, it } from 'vitest';
import { FLUID_ENDS, bblPerRev } from './pumps';
import {
  availableHhp,
  gearRatio,
  pressureLimitPsi,
  pumpRateBpm,
} from './pumpCurve';

describe('spreadsheet displacement', () => {
  it('matches plungers × π × bore² × stroke / 38,808', () => {
    expect(bblPerRev(5, 4.5, 8)).toBeCloseTo(0.06557127523726376, 12);
    expect(bblPerRev(5, 4.0, 8)).toBeCloseTo(0.05180940265660347, 12);
    expect(bblPerRev(3, 4.5, 8)).toBeCloseTo(0.039342765142358266, 12);
    expect(bblPerRev(3, 5.0, 11)).toBeCloseTo(0.06678555811202791, 12);
  });

  it('uses the workbook fluid-end max pressures and rod-load ratings', () => {
    expect(FLUID_ENDS.CAT_WS255.maxPsi).toBe(12100);
    expect(FLUID_ENDS.CAT_WS255.maxRodLoadLbf).toBe(238000);
    expect(FLUID_ENDS.SPM_TWS_2250.maxRodLoadLbf).toBe(238750);
    expect(FLUID_ENDS.SPM_TWS_2500.maxRodLoadLbf).toBe(273000);
    expect(FLUID_ENDS.GD_2500Q.maxPsi).toBe(12400);
    expect(FLUID_ENDS.GD_2500Q.maxRodLoadLbf).toBe(225000);
    expect(FLUID_ENDS.GD_HD3000.maxRodLoadLbf).toBe(350000);
    expect(FLUID_ENDS.SPM_QWS_2500_40.bore).toBe(4);
  });
});

describe('spreadsheet rate and pressure curve', () => {
  it('matches GD 2500 Q lockup rate in CX48 1st gear', () => {
    const ratio = gearRatio('CX48-P2300/TH48', 1);
    expect(ratio).toBe(3.34);
    const rate = pumpRateBpm({
      engineRpm: 1400,
      gearRatio: ratio!,
      pinionRatio: 6.353,
      plungers: 5,
      boreIn: 4.5,
      strokeIn: 8,
      efficiency: 0.95,
    });
    expect(rate).toBeCloseTo(4.109982273712962, 10);
  });

  it('matches available HHP at 1,400 RPM on the 2,500 BHP curve', () => {
    expect(availableHhp(1400, '2500')).toBeCloseTo(1660.1696356581306, 8);
  });

  it('caps the pressure limit at the fluid-end max PSI', () => {
    const rate = 4.109982273712962;
    const hhp = 1660.1696356581306;
    expect(pressureLimitPsi(12400, hhp, rate)).toBe(12400);
    expect(hhp * 40.8 / rate).toBeGreaterThan(12400);
  });

  it('matches GD 2500 Q rate at 1,800 RPM in CX48 4th gear', () => {
    const ratio = gearRatio('CX48-P2300/TH48', 4);
    expect(ratio).toBe(1.81);
    const rate = pumpRateBpm({
      engineRpm: 1800,
      gearRatio: ratio!,
      pinionRatio: 6.353,
      plungers: 5,
      boreIn: 4.5,
      strokeIn: 8,
      efficiency: 0.95,
    });
    expect(rate).toBeCloseTo(9.751070808824911, 10);
  });
});
