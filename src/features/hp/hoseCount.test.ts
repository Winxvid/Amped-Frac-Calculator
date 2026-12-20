import { describe, expect, it } from 'vitest';
import {
  DISCHARGE_WASHOUT_FT_S,
  HOSE_SPECS,
  SUCTION_DERATE_PCT,
  bpmPerHose,
  compareHoseSizes,
  dischargeCapacityBpm,
  evaluateHoseSide,
  hoseCount,
  hoseVelocityApproxFtS,
  hoseVelocityFtS,
  suctionCapacityBpm,
} from './hoseCount';

describe('hose velocity math', () => {
  it('matches the field anchors for 4", 6", and 8" standards', () => {
    expect(hoseVelocityFtS(10, 4)).toBeCloseTo(10.73, 1);
    expect(hoseVelocityFtS(15, 4)).toBeCloseTo(16.09, 1);
    expect(hoseVelocityFtS(22, 6)).toBeCloseTo(10.49, 1);
    expect(hoseVelocityFtS(30, 6)).toBeCloseTo(14.3, 1);
    expect(hoseVelocityFtS(40, 8)).toBeCloseTo(10.73, 1);
    expect(hoseVelocityFtS(55, 8)).toBeCloseTo(14.75, 1);
  });

  it('stays close to the 17.16 × Q / D² shortcut', () => {
    for (const [q, d] of [
      [10, 4],
      [15, 4],
      [22, 6],
      [30, 6],
      [40, 8],
      [55, 8],
    ] as const) {
      expect(hoseVelocityApproxFtS(q, d)).toBeCloseTo(hoseVelocityFtS(q, d), 1);
    }
  });

  it('returns 0 for non-positive ID or rate', () => {
    expect(hoseVelocityFtS(10, 0)).toBe(0);
    expect(hoseVelocityFtS(10, -4)).toBe(0);
    expect(hoseVelocityFtS(0, 4)).toBe(0);
  });
});

describe('hose standards and area ratios', () => {
  it('keeps the 1.0× / 2.25× / 4.0× area ratios and published BPM standards', () => {
    expect(HOSE_SPECS[4].areaRatioVs4).toBe(1);
    expect(HOSE_SPECS[6].areaRatioVs4).toBe(2.25);
    expect(HOSE_SPECS[8].areaRatioVs4).toBe(4);
    expect(HOSE_SPECS[4].suctionStandardBpm).toBe(10);
    expect(HOSE_SPECS[4].dischargeStandardBpm).toBe(15);
    expect(HOSE_SPECS[6].suctionStandardBpm).toBe(22);
    expect(HOSE_SPECS[6].suctionMaxBpm).toBe(25);
    expect(HOSE_SPECS[6].dischargeStandardBpm).toBe(30);
    expect(HOSE_SPECS[6].dischargeMaxBpm).toBe(35);
    expect(HOSE_SPECS[8].suctionStandardBpm).toBe(40);
    expect(HOSE_SPECS[8].dischargeStandardBpm).toBe(55);
    expect(HOSE_SPECS[8].dischargeMaxBpm).toBe(60);
  });
});

describe('hose count', () => {
  it('ceils rate ÷ standard capacity for 4" baseline', () => {
    expect(hoseCount(120, 10)).toBe(12);
    expect(hoseCount(95, 15)).toBe(7);
    expect(hoseCount(100, 10)).toBe(10);
    expect(hoseCount(100, 15)).toBe(7);
  });

  it('sizes 6" and 8" hoses at the published standards', () => {
    expect(hoseCount(100, HOSE_SPECS[6].suctionStandardBpm)).toBe(5);
    expect(hoseCount(100, HOSE_SPECS[8].suctionStandardBpm)).toBe(3);
    expect(hoseCount(100, HOSE_SPECS[6].dischargeStandardBpm)).toBe(4);
    expect(hoseCount(100, HOSE_SPECS[8].dischargeStandardBpm)).toBe(2);
  });

  it('returns 0 for empty / non-positive inputs', () => {
    expect(hoseCount(0, 10)).toBe(0);
    expect(hoseCount(80, 0)).toBe(0);
    expect(bpmPerHose(80, 0)).toBe(0);
  });
});

describe('suction derating', () => {
  it('applies the labeled 18% long-run derate', () => {
    expect(SUCTION_DERATE_PCT).toBe(18);
    expect(suctionCapacityBpm(4, { derate: true })).toBeCloseTo(8.2, 10);
    expect(suctionCapacityBpm(6, { derate: true })).toBeCloseTo(18.04, 10);
    expect(suctionCapacityBpm(8, { derate: true })).toBeCloseTo(32.8, 10);
  });

  it('raises the 4" suction count on a long / low-head run', () => {
    const open = evaluateHoseSide({ side: 'suction', size: 4, rateBpm: 80 });
    const derated = evaluateHoseSide({
      side: 'suction',
      size: 4,
      rateBpm: 80,
      derate: true,
    });
    expect(open.count).toBe(8);
    expect(derated.count).toBe(10);
    expect(derated.capacityBpm).toBeCloseTo(8.2, 10);
    expect(derated.derated).toBe(true);
  });

  it('derates a custom BPM-per-hose override the same way', () => {
    expect(suctionCapacityBpm(6, { customBpm: 20, derate: true })).toBeCloseTo(16.4, 10);
  });
});

describe('evaluateHoseSide', () => {
  it('reports BPM per hose and velocity after ceiling the count', () => {
    const suction = evaluateHoseSide({ side: 'suction', size: 6, rateBpm: 100 });
    expect(suction.count).toBe(5);
    expect(suction.bpmEach).toBeCloseTo(20, 10);
    expect(suction.velocityFtS).toBeCloseTo(hoseVelocityFtS(20, 6), 10);

    const discharge = evaluateHoseSide({ side: 'discharge', size: 8, rateBpm: 100 });
    expect(discharge.count).toBe(2);
    expect(discharge.bpmEach).toBeCloseTo(50, 10);
    expect(discharge.velocityFtS).toBeCloseTo(hoseVelocityFtS(50, 8), 10);
  });

  it('uses a custom discharge capacity when provided', () => {
    expect(dischargeCapacityBpm(4, { customBpm: 12 })).toBe(12);
    const result = evaluateHoseSide({
      side: 'discharge',
      size: 4,
      rateBpm: 96,
      customBpm: 12,
    });
    expect(result.count).toBe(8);
    expect(result.capacityBpm).toBe(12);
  });

  it('treats the 4" 10 BPM standard as in-band, not a ceiling warning', () => {
    const result = evaluateHoseSide({ side: 'suction', size: 4, rateBpm: 120 });
    expect(result.bpmEach).toBeCloseTo(10, 10);
    expect(result.guardrails.some((g) => g.tone === 'ok')).toBe(true);
    expect(result.guardrails.some((g) => g.tone === 'warn' || g.tone === 'danger')).toBe(false);
  });

  it('warns when 6" suction is above the 22 BPM standard but under the 25 BPM ceiling', () => {
    const result = evaluateHoseSide({
      side: 'suction',
      size: 6,
      rateBpm: 24,
      customBpm: 24,
    });
    expect(result.guardrails.some((g) => g.tone === 'warn')).toBe(true);
  });

  it('warns when custom suction capacity pushes past the ceiling', () => {
    const result = evaluateHoseSide({
      side: 'suction',
      size: 4,
      rateBpm: 12,
      customBpm: 12,
    });
    expect(result.count).toBe(1);
    expect(result.bpmEach).toBe(12);
    expect(result.guardrails.some((g) => g.tone === 'danger')).toBe(true);
  });

  it('flags low slurry velocity in 8" discharge', () => {
    const result = evaluateHoseSide({
      side: 'discharge',
      size: 8,
      rateBpm: 20,
    });
    expect(result.count).toBe(1);
    expect(result.velocityFtS).toBeLessThan(10);
    expect(result.guardrails.some((g) => /settle/i.test(g.body))).toBe(true);
  });

  it('flags washout-range discharge velocity', () => {
    const result = evaluateHoseSide({
      side: 'discharge',
      size: 4,
      rateBpm: 20,
      customBpm: 20,
    });
    expect(result.velocityFtS).toBeGreaterThan(DISCHARGE_WASHOUT_FT_S);
    expect(result.guardrails.some((g) => g.tone === 'danger')).toBe(true);
  });
});

describe('compareHoseSizes', () => {
  it('matches the 100 BPM pad comparison', () => {
    const rows = compareHoseSizes({ cleanBpm: 100, dirtyBpm: 100 });
    expect(rows.map((r) => r.suctionCount)).toEqual([10, 5, 3]);
    expect(rows.map((r) => r.dischargeCount)).toEqual([7, 4, 2]);
  });

  it('applies the suction derate across every size', () => {
    const rows = compareHoseSizes({ cleanBpm: 100, dirtyBpm: 100, derate: true });
    expect(rows[0].suctionCount).toBe(hoseCount(100, 8.2));
    expect(rows[1].suctionCount).toBe(hoseCount(100, 18.04));
    expect(rows[2].suctionCount).toBe(hoseCount(100, 32.8));
    expect(rows.map((r) => r.dischargeCount)).toEqual([7, 4, 2]);
  });
});
