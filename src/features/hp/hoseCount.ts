/**
 * Suction / discharge hose count, fluid velocity, and long-run derate.
 *
 * Hose counts use the field standard BPM per hose for 4", 6", and 8" ID.
 * Fluid velocity uses exact hydraulic geometry:
 *   v (ft/s) = [Q (BPM) × 42 gal/bbl / (60 × 7.48052 gal/ft³)] / [π (D/24)²]
 *            ≈ 17.16 × Q / D²
 */
export const HOSE_SIZES = [4, 6, 8] as const;
export type HoseSizeIn = (typeof HOSE_SIZES)[number];

/** Mid-range of the 15–20% long-run / low-head suction derate. */
export const SUCTION_DERATE_PCT = 18;
export const SUCTION_DERATE_FRAC = SUCTION_DERATE_PCT / 100;

export const SLURRY_MIN_FT_S = 8;
export const SLURRY_SETTLE_WARN_FT_S = 10;
export const DISCHARGE_WASHOUT_FT_S = 18;
export const DISCHARGE_HAMMER_FT_S = 16;

export type HoseSpec = {
  idIn: HoseSizeIn;
  areaRatioVs4: number;
  suctionStandardBpm: number;
  suctionMaxBpm: number;
  suctionMaxNote: string;
  dischargeStandardBpm: number;
  dischargeMaxBpm: number;
  dischargeMaxNote: string;
};

export const HOSE_SPECS: Record<HoseSizeIn, HoseSpec> = {
  4: {
    idIn: 4,
    areaRatioVs4: 1,
    suctionStandardBpm: 10,
    suctionMaxBpm: 10,
    suctionMaxNote: '10 BPM ceiling',
    dischargeStandardBpm: 15,
    dischargeMaxBpm: 15,
    dischargeMaxNote: '15 BPM ceiling',
  },
  6: {
    idIn: 6,
    areaRatioVs4: 2.25,
    suctionStandardBpm: 22,
    suctionMaxBpm: 25,
    suctionMaxNote: '25 BPM ceiling — short, flooded-head runs only',
    dischargeStandardBpm: 30,
    dischargeMaxBpm: 35,
    dischargeMaxNote: '33–35 BPM ceiling (clean water)',
  },
  8: {
    idIn: 8,
    areaRatioVs4: 4,
    suctionStandardBpm: 40,
    suctionMaxBpm: 40,
    suctionMaxNote: '40 BPM ceiling',
    dischargeStandardBpm: 55,
    dischargeMaxBpm: 60,
    dischargeMaxNote: '60 BPM ceiling — water-hammer risk on sudden shutdown above this',
  },
};

export function isHoseSize(n: number): n is HoseSizeIn {
  return n === 4 || n === 6 || n === 8;
}

const GAL_PER_BBL = 42;
const GAL_PER_FT3 = 7.48052;

/** Fluid velocity in ft/s for a rate through a circular hose ID. */
export function hoseVelocityFtS(rateBpm: number, idIn: number): number {
  if (!Number.isFinite(rateBpm) || !Number.isFinite(idIn) || idIn <= 0 || rateBpm === 0) {
    return 0;
  }
  const cfs = (rateBpm * GAL_PER_BBL) / (60 * GAL_PER_FT3);
  const areaFt2 = Math.PI * (idIn / 24) ** 2;
  return cfs / areaFt2;
}

/** Approximate field shortcut v ≈ 17.16 × Q / D². */
export function hoseVelocityApproxFtS(rateBpm: number, idIn: number): number {
  if (!Number.isFinite(rateBpm) || !Number.isFinite(idIn) || idIn <= 0) return 0;
  return (17.16 * rateBpm) / (idIn * idIn);
}

export function suctionCapacityBpm(
  size: HoseSizeIn,
  opts: { customBpm?: number | null; derate?: boolean } = {},
): number {
  const base =
    opts.customBpm != null && Number.isFinite(opts.customBpm) && opts.customBpm > 0
      ? opts.customBpm
      : HOSE_SPECS[size].suctionStandardBpm;
  return opts.derate ? base * (1 - SUCTION_DERATE_FRAC) : base;
}

export function dischargeCapacityBpm(
  size: HoseSizeIn,
  opts: { customBpm?: number | null } = {},
): number {
  if (opts.customBpm != null && Number.isFinite(opts.customBpm) && opts.customBpm > 0) {
    return opts.customBpm;
  }
  return HOSE_SPECS[size].dischargeStandardBpm;
}

export function hoseCount(rateBpm: number, capacityBpm: number): number {
  if (!Number.isFinite(rateBpm) || !Number.isFinite(capacityBpm) || capacityBpm <= 0) return 0;
  if (rateBpm <= 0) return 0;
  return Math.ceil(rateBpm / capacityBpm);
}

export function bpmPerHose(rateBpm: number, count: number): number {
  if (!Number.isFinite(rateBpm) || !Number.isFinite(count) || count <= 0) return 0;
  return rateBpm / count;
}

export type HoseSide = 'suction' | 'discharge';

export type HoseGuardrail = {
  tone: 'ok' | 'warn' | 'danger';
  title: string;
  body: string;
};

export type HoseSideResult = {
  size: HoseSizeIn;
  rateBpm: number;
  standardBpm: number;
  maxBpm: number;
  capacityBpm: number;
  derated: boolean;
  count: number;
  bpmEach: number;
  velocityFtS: number;
  ceilingVelocityFtS: number;
  guardrails: HoseGuardrail[];
};

function suctionGuardrails(result: Omit<HoseSideResult, 'guardrails'>): HoseGuardrail[] {
  const notes: HoseGuardrail[] = [];
  const { bpmEach, maxBpm, velocityFtS, ceilingVelocityFtS, size } = result;
  if (bpmEach > maxBpm + 1e-9) {
    notes.push({
      tone: 'danger',
      title: 'Suction velocity over the ceiling',
      body: `${bpmEach.toFixed(1)} BPM/hose is above the ${maxBpm} BPM ceiling for ${size}" suction (~${ceilingVelocityFtS.toFixed(1)} ft/s). Cavitation, vacuum, and hose collapse risk climb fast — add hoses or drop rate.`,
    });
  } else if (bpmEach > result.standardBpm + 1e-9) {
    notes.push({
      tone: 'warn',
      title: 'Suction approaching the velocity ceiling',
      body: `${velocityFtS.toFixed(1)} ft/s is above the ${result.standardBpm} BPM standard and near the ${size}" suction ceiling (~${ceilingVelocityFtS.toFixed(1)} ft/s). Stay at or under the standard rate unless the run is short and the tank head is flooded.`,
    });
  } else {
    notes.push({
      tone: 'ok',
      title: 'Suction velocity in the safe band',
      body: `${velocityFtS.toFixed(1)} ft/s at ${bpmEach.toFixed(1)} BPM/hose. Target is about 10–12 ft/s so the blender and frac pumps do not pull a vacuum.`,
    });
  }
  return notes;
}

function dischargeGuardrails(result: Omit<HoseSideResult, 'guardrails'>): HoseGuardrail[] {
  const notes: HoseGuardrail[] = [];
  const { bpmEach, maxBpm, velocityFtS, size } = result;

  notes.push({
    tone: 'ok',
    title: '2+ PPA slurry: stay on the low end of discharge',
    body: 'At 2+ PPA, hold discharge toward the standard rate. Keep slurry above ~8–10 ft/s in 6"/8" bores so sand does not settle, and below 18–20 ft/s to limit liner, camlock, and hammer-union washout.',
  });

  if (bpmEach > maxBpm + 1e-9 || velocityFtS > DISCHARGE_WASHOUT_FT_S) {
    notes.push({
      tone: 'danger',
      title: 'Discharge velocity is high',
      body: `${velocityFtS.toFixed(1)} ft/s (${bpmEach.toFixed(1)} BPM/hose) is above the ${size}" discharge ceiling of ${maxBpm} BPM. Friction, coupling blowouts, and slurry washout risk rise quickly.`,
    });
  } else if (velocityFtS >= DISCHARGE_HAMMER_FT_S) {
    notes.push({
      tone: 'warn',
      title: size === 8 ? 'Watch water hammer on 8" discharge' : 'Discharge velocity is on the high side',
      body:
        size === 8
          ? `${velocityFtS.toFixed(1)} ft/s. Above ~16 ft/s, an 8" slurry column carries massive momentum — a sudden shutdown can water-hammer iron and hoses.`
          : `${velocityFtS.toFixed(1)} ft/s is in the 16–18 ft/s band. Fine for clean water; back off if the stage is 2+ PPA.`,
    });
  }

  if ((size === 6 || size === 8) && velocityFtS > 0 && velocityFtS < SLURRY_SETTLE_WARN_FT_S) {
    notes.push({
      tone: velocityFtS < SLURRY_MIN_FT_S ? 'danger' : 'warn',
      title: 'Low slurry velocity in a large discharge bore',
      body: `${velocityFtS.toFixed(1)} ft/s in ${size}" discharge. Below ~8–10 ft/s, sand can settle in the hose — add rate per hose or drop to a smaller ID.`,
    });
  }

  return notes;
}

export function evaluateHoseSide(opts: {
  side: HoseSide;
  size: HoseSizeIn;
  rateBpm: number;
  customBpm?: number | null;
  derate?: boolean;
}): HoseSideResult {
  const spec = HOSE_SPECS[opts.size];
  const derated = opts.side === 'suction' && !!opts.derate;
  const standardBpm =
    opts.side === 'suction' ? spec.suctionStandardBpm : spec.dischargeStandardBpm;
  const maxBpm = opts.side === 'suction' ? spec.suctionMaxBpm : spec.dischargeMaxBpm;
  const capacityBpm =
    opts.side === 'suction'
      ? suctionCapacityBpm(opts.size, { customBpm: opts.customBpm, derate: derated })
      : dischargeCapacityBpm(opts.size, { customBpm: opts.customBpm });
  const count = hoseCount(opts.rateBpm, capacityBpm);
  const bpmEach = bpmPerHose(opts.rateBpm, count);
  const velocityFtS = hoseVelocityFtS(bpmEach, opts.size);
  const ceilingVelocityFtS = hoseVelocityFtS(maxBpm, opts.size);
  const base = {
    size: opts.size,
    rateBpm: opts.rateBpm,
    standardBpm,
    maxBpm,
    capacityBpm,
    derated,
    count,
    bpmEach,
    velocityFtS,
    ceilingVelocityFtS,
  };
  return {
    ...base,
    guardrails: opts.side === 'suction' ? suctionGuardrails(base) : dischargeGuardrails(base),
  };
}

export type HoseCompareRow = {
  size: HoseSizeIn;
  suctionCount: number;
  dischargeCount: number;
  suctionCapacityBpm: number;
  dischargeCapacityBpm: number;
};

/** Compare 4" / 6" / 8" hose counts for the entered clean and dirty rates. */
export function compareHoseSizes(opts: {
  cleanBpm?: number | null;
  dirtyBpm?: number | null;
  derate?: boolean;
}): HoseCompareRow[] {
  return HOSE_SIZES.map((size) => {
    const suctionCap = suctionCapacityBpm(size, { derate: opts.derate });
    const dischargeCap = dischargeCapacityBpm(size);
    return {
      size,
      suctionCapacityBpm: suctionCap,
      dischargeCapacityBpm: dischargeCap,
      suctionCount:
        opts.cleanBpm != null && opts.cleanBpm > 0 ? hoseCount(opts.cleanBpm, suctionCap) : 0,
      dischargeCount:
        opts.dirtyBpm != null && opts.dirtyBpm > 0 ? hoseCount(opts.dirtyBpm, dischargeCap) : 0,
    };
  });
}
