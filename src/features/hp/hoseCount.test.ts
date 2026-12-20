import { describe, expect, it } from 'vitest';
import {
  HOSE_PORTS_STORAGE_KEY,
  HOSE_SPECS,
  SUCTION_DERATE_PCT,
  compareBlenderSetups,
  dischargeCapacityBpm,
  evaluateMixedRigUp,
  formatRigUp,
  hoseVelocityApproxFtS,
  hoseVelocityFtS,
  loadBlenderPorts,
  mixedVelocityFtS,
  planMixedHoses,
  saveBlenderPorts,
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
    expect(hoseVelocityApproxFtS(10, 4)).toBeCloseTo(hoseVelocityFtS(10, 4), 1);
    expect(hoseVelocityApproxFtS(40, 8)).toBeCloseTo(hoseVelocityFtS(40, 8), 1);
  });
});

describe('mixed blender port math', () => {
  it('auto-fills 100 BPM with 1× 8" plus 4" hoses', () => {
    const suction = evaluateMixedRigUp({
      side: 'suction',
      rateBpm: 100,
      layout: { ports8: 1, ports6: 0 },
    });
    expect(suction.headline).toBe('1 × 8" + 6 × 4"');
    expect(suction.totalHoses).toBe(7);
    expect(suction.capacityNote).toMatch(/40 \+ 60 BPM/);

    const discharge = evaluateMixedRigUp({
      side: 'discharge',
      rateBpm: 100,
      layout: { ports8: 1, ports6: 0 },
    });
    expect(discharge.headline).toBe('1 × 8" + 3 × 4"');
    expect(discharge.totalHoses).toBe(4);
    expect(discharge.capacityNote).toMatch(/55 \+ 45 BPM/);
  });

  it('auto-fills 100 BPM with 2× 6" plus 4" hoses', () => {
    const suction = evaluateMixedRigUp({
      side: 'suction',
      rateBpm: 100,
      layout: { ports8: 0, ports6: 2 },
    });
    expect(suction.headline).toBe('2 × 6" + 6 × 4"');
    expect(suction.capacityNote).toMatch(/44 \+ 56 BPM/);

    const discharge = evaluateMixedRigUp({
      side: 'discharge',
      rateBpm: 100,
      layout: { ports8: 0, ports6: 2 },
    });
    expect(discharge.headline).toBe('2 × 6" + 3 × 4"');
    expect(discharge.capacityNote).toMatch(/60 \+ 40 BPM/);
  });

  it('keeps the All 4" baseline at 100 BPM', () => {
    expect(
      evaluateMixedRigUp({
        side: 'suction',
        rateBpm: 100,
        layout: { ports8: 0, ports6: 0 },
      }).headline,
    ).toBe('10 × 4"');
    expect(
      evaluateMixedRigUp({
        side: 'discharge',
        rateBpm: 100,
        layout: { ports8: 0, ports6: 0 },
      }).headline,
    ).toBe('7 × 4"');
  });

  it('uses big ports greedily and leaves unused ports on a low-rate job', () => {
    const planned = planMixedHoses({
      rateBpm: 35,
      layout: { ports8: 2, ports6: 0 },
      cap8: 40,
      cap6: 22,
      cap4: 10,
    });
    expect(planned).toEqual({ n8: 1, n6: 0, n4: 0, unused8: 1, unused6: 0 });

    const suction = evaluateMixedRigUp({
      side: 'suction',
      rateBpm: 35,
      layout: { ports8: 2, ports6: 0 },
    });
    expect(suction.headline).toBe('1 × 8"');
    expect(suction.unusedNote).toMatch(/1 of 2 available 8" ports needed/);
  });

  it('supports a mixed custom manifold of 1× 8" + 1× 6"', () => {
    const suction = evaluateMixedRigUp({
      side: 'suction',
      rateBpm: 100,
      layout: { ports8: 1, ports6: 1 },
    });
    expect(suction.n8).toBe(1);
    expect(suction.n6).toBe(1);
    expect(suction.n4).toBe(4);
    expect(formatRigUp(1, 1, 4)).toBe('1 × 8" + 1 × 6" + 4 × 4"');
  });
});

describe('suction derating on mixed setups', () => {
  it('derates every suction size by 18%', () => {
    expect(SUCTION_DERATE_PCT).toBe(18);
    expect(suctionCapacityBpm(4, { derate: true })).toBeCloseTo(8.2, 10);
    expect(suctionCapacityBpm(6, { derate: true })).toBeCloseTo(18.04, 10);
    expect(suctionCapacityBpm(8, { derate: true })).toBeCloseTo(32.8, 10);
  });

  it('adds 4" fill hoses after derating a 1× 8" suction manifold', () => {
    const open = evaluateMixedRigUp({
      side: 'suction',
      rateBpm: 100,
      layout: { ports8: 1, ports6: 0 },
    });
    const derated = evaluateMixedRigUp({
      side: 'suction',
      rateBpm: 100,
      layout: { ports8: 1, ports6: 0 },
      derate: true,
    });
    expect(open.headline).toBe('1 × 8" + 6 × 4"');
    // 32.8 + ceil((100-32.8)/8.2) = 32.8 + 9×8.2
    expect(derated.n8).toBe(1);
    expect(derated.n4).toBe(9);
    expect(derated.headline).toBe('1 × 8" + 9 × 4"');
  });
});

describe('parallel D² velocity', () => {
  it('gives every hose in a mixed suction manifold the same velocity', () => {
    const suction = evaluateMixedRigUp({
      side: 'suction',
      rateBpm: 100,
      layout: { ports8: 1, ports6: 0 },
    });
    expect(suction.areaWeight).toBe(64 + 6 * 16);
    expect(suction.velocityFtS).toBeCloseTo(mixedVelocityFtS(100, 1, 0, 6), 10);
    expect(suction.velocityFtS).toBeCloseTo(10.73, 1);
    const eight = suction.splits.find((s) => s.size === 8);
    const four = suction.splits.find((s) => s.size === 4);
    expect(eight?.bpmEach).toBeCloseTo(40, 5);
    expect(four?.bpmEach).toBeCloseTo(10, 5);
    expect(hoseVelocityFtS(eight!.bpmEach, 8)).toBeCloseTo(suction.velocityFtS, 8);
    expect(hoseVelocityFtS(four!.bpmEach, 4)).toBeCloseTo(suction.velocityFtS, 8);
  });
});

describe('compareBlenderSetups', () => {
  it('compares realistic blender layouts at 100 BPM', () => {
    const rows = compareBlenderSetups({ cleanBpm: 100, dirtyBpm: 100 });
    expect(rows.map((r) => r.suction?.headline)).toEqual([
      '10 × 4"',
      '1 × 6" + 8 × 4"',
      '2 × 6" + 6 × 4"',
      '1 × 8" + 6 × 4"',
      '2 × 8" + 2 × 4"',
    ]);
    expect(rows.map((r) => r.discharge?.headline)).toEqual([
      '7 × 4"',
      '1 × 6" + 5 × 4"',
      '2 × 6" + 3 × 4"',
      '1 × 8" + 3 × 4"',
      '2 × 8"',
    ]);
  });
});

describe('blender port persistence', () => {
  it('round-trips suction and discharge layouts through localStorage', () => {
    saveBlenderPorts({
      suction: { ports8: 1, ports6: 1 },
      discharge: { ports8: 0, ports6: 2 },
    });
    expect(JSON.parse(localStorage.getItem(HOSE_PORTS_STORAGE_KEY) ?? '{}')).toEqual({
      suction: { ports8: 1, ports6: 1 },
      discharge: { ports8: 0, ports6: 2 },
    });
    expect(loadBlenderPorts()).toEqual({
      suction: { ports8: 1, ports6: 1 },
      discharge: { ports8: 0, ports6: 2 },
    });
  });

  it('falls back to All 4" for missing or corrupt storage', () => {
    expect(loadBlenderPorts()).toEqual({
      suction: { ports8: 0, ports6: 0 },
      discharge: { ports8: 0, ports6: 0 },
    });
    localStorage.setItem(HOSE_PORTS_STORAGE_KEY, '{not json');
    expect(loadBlenderPorts().suction).toEqual({ ports8: 0, ports6: 0 });
  });
});

describe('custom capacities and standards', () => {
  it('keeps published standards and ceilings', () => {
    expect(HOSE_SPECS[6].suctionMaxBpm).toBe(25);
    expect(HOSE_SPECS[8].dischargeMaxBpm).toBe(60);
    expect(dischargeCapacityBpm(4, { customBpm: 12 })).toBe(12);
  });

  it('uses a custom 4" suction capacity when filling remaining rate', () => {
    const suction = evaluateMixedRigUp({
      side: 'suction',
      rateBpm: 100,
      layout: { ports8: 1, ports6: 0 },
      customCaps: { 4: 12 },
    });
    expect(suction.n8).toBe(1);
    expect(suction.n4).toBe(5);
  });
});
