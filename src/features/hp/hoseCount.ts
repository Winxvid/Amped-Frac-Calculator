/**
 * Suction / discharge hose count for mixed blender manifolds.
 *
 * Real blenders rarely have unlimited 6" or 8" ports. The hand picks the
 * available big ports; remaining rate is auto-filled with 4" hoses.
 *
 * Parallel hoses share velocity because flow splits with D²:
 *   totalAreaWeight = n8×64 + n6×36 + n4×16
 *   v (ft/s) ≈ 17.16 × rate / totalAreaWeight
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

export const MAX_BIG_PORTS = 4;
export const HOSE_PORTS_STORAGE_KEY = 'ampdFrac_hose_ports_v1';

export type HoseSpec = {
  idIn: HoseSizeIn;
  areaWeight: number;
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
    areaWeight: 16,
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
    areaWeight: 36,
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
    areaWeight: 64,
    areaRatioVs4: 4,
    suctionStandardBpm: 40,
    suctionMaxBpm: 40,
    suctionMaxNote: '40 BPM ceiling',
    dischargeStandardBpm: 55,
    dischargeMaxBpm: 60,
    dischargeMaxNote: '60 BPM ceiling — water-hammer risk on sudden shutdown above this',
  },
};

export type PortLayout = {
  ports8: number;
  ports6: number;
};

export type BlenderPortState = {
  suction: PortLayout;
  discharge: PortLayout;
};

export const ALL_FOUR_PORTS: PortLayout = { ports8: 0, ports6: 0 };

export const DEFAULT_BLENDER_PORTS: BlenderPortState = {
  suction: { ...ALL_FOUR_PORTS },
  discharge: { ...ALL_FOUR_PORTS },
};

export const PORT_PRESETS = [
  { id: 'all4', label: 'All 4"', ports8: 0, ports6: 0 },
  { id: '1x6', label: '1× 6"', ports8: 0, ports6: 1 },
  { id: '2x6', label: '2× 6"', ports8: 0, ports6: 2 },
  { id: '1x8', label: '1× 8"', ports8: 1, ports6: 0 },
  { id: '2x8', label: '2× 8"', ports8: 2, ports6: 0 },
] as const;

export type PortPresetId = (typeof PORT_PRESETS)[number]['id'] | 'custom';

export type CustomCaps = Partial<Record<HoseSizeIn, number | null>>;

export function isHoseSize(n: number): n is HoseSizeIn {
  return n === 4 || n === 6 || n === 8;
}

export function clampPorts(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(MAX_BIG_PORTS, Math.round(n)));
}

export function normalizeLayout(layout: Partial<PortLayout> | null | undefined): PortLayout {
  return {
    ports8: clampPorts(layout?.ports8 ?? 0),
    ports6: clampPorts(layout?.ports6 ?? 0),
  };
}

export function presetIdForLayout(layout: PortLayout): PortPresetId {
  const hit = PORT_PRESETS.find((p) => p.ports8 === layout.ports8 && p.ports6 === layout.ports6);
  return hit?.id ?? 'custom';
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

export type SizeSplit = {
  size: HoseSizeIn;
  available: number | null;
  used: number;
  capacityEach: number;
  bpmEach: number;
};

export type MixedRigUp = {
  side: HoseSide;
  rateBpm: number;
  layout: PortLayout;
  derated: boolean;
  n8: number;
  n6: number;
  n4: number;
  totalHoses: number;
  unused8: number;
  unused6: number;
  capacityBpm: number;
  areaWeight: number;
  velocityFtS: number;
  splits: SizeSplit[];
  headline: string;
  capacityNote: string;
  unusedNote: string | null;
  guardrails: HoseGuardrail[];
};

function capFor(
  side: HoseSide,
  size: HoseSizeIn,
  custom: CustomCaps | undefined,
  derate: boolean,
): number {
  const customBpm = custom?.[size];
  return side === 'suction'
    ? suctionCapacityBpm(size, { customBpm, derate })
    : dischargeCapacityBpm(size, { customBpm });
}

function maxFor(side: HoseSide, size: HoseSizeIn): number {
  return side === 'suction' ? HOSE_SPECS[size].suctionMaxBpm : HOSE_SPECS[size].dischargeMaxBpm;
}

function standardFor(side: HoseSide, size: HoseSizeIn): number {
  return side === 'suction'
    ? HOSE_SPECS[size].suctionStandardBpm
    : HOSE_SPECS[size].dischargeStandardBpm;
}

/** Greedy largest-first: hook 8" then 6" only while rate remains, then fill with 4". */
export function planMixedHoses(opts: {
  rateBpm: number;
  layout: PortLayout;
  cap8: number;
  cap6: number;
  cap4: number;
}): { n8: number; n6: number; n4: number; unused8: number; unused6: number } {
  const layout = normalizeLayout(opts.layout);
  if (!Number.isFinite(opts.rateBpm) || opts.rateBpm <= 0) {
    return { n8: 0, n6: 0, n4: 0, unused8: layout.ports8, unused6: layout.ports6 };
  }

  let remaining = opts.rateBpm;
  let n8 = 0;
  while (n8 < layout.ports8 && remaining > 1e-9 && opts.cap8 > 0) {
    n8 += 1;
    remaining -= opts.cap8;
  }
  let n6 = 0;
  while (n6 < layout.ports6 && remaining > 1e-9 && opts.cap6 > 0) {
    n6 += 1;
    remaining -= opts.cap6;
  }
  const n4 = remaining > 1e-9 ? hoseCount(remaining, opts.cap4) : 0;
  return {
    n8,
    n6,
    n4,
    unused8: layout.ports8 - n8,
    unused6: layout.ports6 - n6,
  };
}

export function areaWeight(n8: number, n6: number, n4: number): number {
  return n8 * HOSE_SPECS[8].areaWeight + n6 * HOSE_SPECS[6].areaWeight + n4 * HOSE_SPECS[4].areaWeight;
}

/** Shared parallel-manifold velocity. All hooked hoses see the same ft/s. */
export function mixedVelocityFtS(rateBpm: number, n8: number, n6: number, n4: number): number {
  const weight = areaWeight(n8, n6, n4);
  if (weight <= 0 || !Number.isFinite(rateBpm) || rateBpm === 0) return 0;
  return hoseVelocityFtS(rateBpm * (16 / weight), 4);
}

export function bpmThroughSize(
  rateBpm: number,
  size: HoseSizeIn,
  n8: number,
  n6: number,
  n4: number,
): number {
  const weight = areaWeight(n8, n6, n4);
  if (weight <= 0) return 0;
  return (rateBpm * HOSE_SPECS[size].areaWeight) / weight;
}

export function formatRigUp(n8: number, n6: number, n4: number): string {
  const parts: string[] = [];
  if (n8 > 0) parts.push(`${n8} × 8"`);
  if (n6 > 0) parts.push(`${n6} × 6"`);
  if (n4 > 0) parts.push(`${n4} × 4"`);
  return parts.length > 0 ? parts.join(' + ') : '0 hoses';
}

function unusedNote(layout: PortLayout, unused8: number, unused6: number, n8: number, n6: number) {
  const bits: string[] = [];
  if (layout.ports8 > 0 && unused8 > 0) {
    bits.push(`${n8} of ${layout.ports8} available 8" ports needed`);
  }
  if (layout.ports6 > 0 && unused6 > 0) {
    bits.push(`${n6} of ${layout.ports6} available 6" ports needed`);
  }
  return bits.length > 0 ? bits.join(' · ') : null;
}

function mixedGuardrails(result: Omit<MixedRigUp, 'guardrails' | 'headline' | 'capacityNote' | 'unusedNote'>): HoseGuardrail[] {
  const notes: HoseGuardrail[] = [];
  const { side, velocityFtS, splits, n6, n8 } = result;

  if (side === 'suction') {
    const over = splits.find((s) => s.used > 0 && s.bpmEach > maxFor('suction', s.size) + 1e-9);
    const overStd = splits.find(
      (s) => s.used > 0 && s.bpmEach > standardFor('suction', s.size) + 1e-9,
    );
    if (over) {
      notes.push({
        tone: 'danger',
        title: 'Suction velocity over the ceiling',
        body: `${velocityFtS.toFixed(1)} ft/s across the manifold. ${over.size}" is at ${over.bpmEach.toFixed(1)} BPM/hose, above the ${maxFor('suction', over.size)} BPM ceiling. Cavitation, vacuum, and hose collapse risk climb fast — add hoses or drop rate.`,
      });
    } else if (overStd) {
      notes.push({
        tone: 'warn',
        title: 'Suction approaching the velocity ceiling',
        body: `${velocityFtS.toFixed(1)} ft/s is above the ${overStd.size}" standard. Stay at or under the standard rate unless the run is short and the tank head is flooded.`,
      });
    } else {
      notes.push({
        tone: 'ok',
        title: 'Suction velocity in the safe band',
        body: `~${velocityFtS.toFixed(1)} ft/s across all ${result.totalHoses} hoses. Target is about 10–12 ft/s so the blender and frac pumps do not pull a vacuum.`,
      });
    }
    return notes;
  }

  notes.push({
    tone: 'ok',
    title: '2+ PPA slurry: stay on the low end of discharge',
    body: 'At 2+ PPA, hold discharge toward the standard rate. Keep slurry above ~8–10 ft/s in 6"/8" bores so sand does not settle, and below 18–20 ft/s to limit liner, camlock, and hammer-union washout.',
  });

  const over = splits.find((s) => s.used > 0 && s.bpmEach > maxFor('discharge', s.size) + 1e-9);
  if (over || velocityFtS > DISCHARGE_WASHOUT_FT_S) {
    notes.push({
      tone: 'danger',
      title: 'Discharge velocity is high',
      body: `${velocityFtS.toFixed(1)} ft/s across the manifold. Friction, coupling blowouts, and slurry washout risk rise quickly above 18–20 ft/s.`,
    });
  } else if (velocityFtS >= DISCHARGE_HAMMER_FT_S) {
    notes.push({
      tone: 'warn',
      title: n8 > 0 ? 'Watch water hammer on 8" discharge' : 'Discharge velocity is on the high side',
      body:
        n8 > 0
          ? `${velocityFtS.toFixed(1)} ft/s. Above ~16 ft/s, an 8" slurry column carries massive momentum — a sudden shutdown can water-hammer iron and hoses.`
          : `${velocityFtS.toFixed(1)} ft/s is in the 16–18 ft/s band. Fine for clean water; back off if the stage is 2+ PPA.`,
    });
  }

  if ((n6 > 0 || n8 > 0) && velocityFtS > 0 && velocityFtS < SLURRY_SETTLE_WARN_FT_S) {
    notes.push({
      tone: velocityFtS < SLURRY_MIN_FT_S ? 'danger' : 'warn',
      title: 'Low slurry velocity in a large discharge bore',
      body: `${velocityFtS.toFixed(1)} ft/s across the mixed discharge manifold. Below ~8–10 ft/s, sand can settle in 6"/8" hose — add rate or drop a large hose if the remaining 4" lines can carry the job.`,
    });
  }

  return notes;
}

export function evaluateMixedRigUp(opts: {
  side: HoseSide;
  rateBpm: number;
  layout: PortLayout;
  customCaps?: CustomCaps;
  derate?: boolean;
}): MixedRigUp {
  const layout = normalizeLayout(opts.layout);
  const derated = opts.side === 'suction' && !!opts.derate;
  const cap8 = capFor(opts.side, 8, opts.customCaps, derated);
  const cap6 = capFor(opts.side, 6, opts.customCaps, derated);
  const cap4 = capFor(opts.side, 4, opts.customCaps, derated);
  const planned = planMixedHoses({
    rateBpm: opts.rateBpm,
    layout,
    cap8,
    cap6,
    cap4,
  });
  const { n8, n6, n4 } = planned;
  const totalHoses = n8 + n6 + n4;
  const weight = areaWeight(n8, n6, n4);
  const velocityFtS = mixedVelocityFtS(opts.rateBpm, n8, n6, n4);
  const splits: SizeSplit[] = (
    [
      [8, n8, layout.ports8, cap8],
      [6, n6, layout.ports6, cap6],
      [4, n4, null, cap4],
    ] as const
  )
    .filter(([, used]) => used > 0)
    .map(([size, used, available, capacityEach]) => ({
      size,
      available,
      used,
      capacityEach,
      bpmEach: bpmThroughSize(opts.rateBpm, size, n8, n6, n4),
    }));

  const bigCap = n8 * cap8 + n6 * cap6;
  const remainingAfterBig = Math.max(0, opts.rateBpm - bigCap);
  const capacityBpm = bigCap + n4 * cap4;
  const fmtCap = (n: number) => (Math.abs(n % 1) < 1e-9 ? String(Math.round(n)) : n.toFixed(1));
  const base = {
    side: opts.side,
    rateBpm: opts.rateBpm,
    layout,
    derated,
    n8,
    n6,
    n4,
    totalHoses,
    unused8: planned.unused8,
    unused6: planned.unused6,
    capacityBpm,
    areaWeight: weight,
    velocityFtS,
    splits,
  };

  return {
    ...base,
    headline: formatRigUp(n8, n6, n4),
    capacityNote:
      totalHoses > 0
        ? n8 + n6 > 0
          ? `${totalHoses} hose${totalHoses === 1 ? '' : 's'} total — ${fmtCap(Math.min(bigCap, opts.rateBpm))} + ${fmtCap(remainingAfterBig)} BPM`
          : `${totalHoses} hose${totalHoses === 1 ? '' : 's'} total — ${fmtCap(opts.rateBpm)} BPM`
        : 'Enter a rate to size the manifold',
    unusedNote: unusedNote(layout, planned.unused8, planned.unused6, n8, n6),
    guardrails: mixedGuardrails(base),
  };
}

export type BlenderCompareRow = {
  id: string;
  label: string;
  layout: PortLayout;
  suction: MixedRigUp | null;
  discharge: MixedRigUp | null;
};

export const COMPARE_LAYOUTS: { id: string; label: string; layout: PortLayout }[] = [
  { id: 'all4', label: 'All 4"', layout: { ports8: 0, ports6: 0 } },
  { id: '1x6', label: '1×6" + 4"', layout: { ports8: 0, ports6: 1 } },
  { id: '2x6', label: '2×6" + 4"', layout: { ports8: 0, ports6: 2 } },
  { id: '1x8', label: '1×8" + 4"', layout: { ports8: 1, ports6: 0 } },
  { id: '2x8', label: '2×8" + 4"', layout: { ports8: 2, ports6: 0 } },
];

export function compareBlenderSetups(opts: {
  cleanBpm?: number | null;
  dirtyBpm?: number | null;
  derate?: boolean;
}): BlenderCompareRow[] {
  return COMPARE_LAYOUTS.map((row) => ({
    ...row,
    suction:
      opts.cleanBpm != null && opts.cleanBpm > 0
        ? evaluateMixedRigUp({
            side: 'suction',
            rateBpm: opts.cleanBpm,
            layout: row.layout,
            derate: opts.derate,
          })
        : null,
    discharge:
      opts.dirtyBpm != null && opts.dirtyBpm > 0
        ? evaluateMixedRigUp({
            side: 'discharge',
            rateBpm: opts.dirtyBpm,
            layout: row.layout,
          })
        : null,
  }));
}

function parsePortState(raw: unknown): BlenderPortState {
  if (!raw || typeof raw !== 'object') {
    return { suction: { ...ALL_FOUR_PORTS }, discharge: { ...ALL_FOUR_PORTS } };
  }
  const src = raw as Record<string, unknown>;
  const side = (value: unknown): PortLayout => {
    if (!value || typeof value !== 'object') return { ...ALL_FOUR_PORTS };
    const v = value as Record<string, unknown>;
    return normalizeLayout({
      ports8: typeof v.ports8 === 'number' ? v.ports8 : Number(v.ports8),
      ports6: typeof v.ports6 === 'number' ? v.ports6 : Number(v.ports6),
    });
  };
  return { suction: side(src.suction), discharge: side(src.discharge) };
}

export function loadBlenderPorts(
  storage: Pick<Storage, 'getItem'> | undefined = globalThis.localStorage,
): BlenderPortState {
  try {
    const raw = storage?.getItem(HOSE_PORTS_STORAGE_KEY);
    if (!raw) return { suction: { ...ALL_FOUR_PORTS }, discharge: { ...ALL_FOUR_PORTS } };
    return parsePortState(JSON.parse(raw));
  } catch {
    return { suction: { ...ALL_FOUR_PORTS }, discharge: { ...ALL_FOUR_PORTS } };
  }
}

export function saveBlenderPorts(
  state: BlenderPortState,
  storage: Pick<Storage, 'setItem'> | undefined = globalThis.localStorage,
) {
  try {
    storage?.setItem(
      HOSE_PORTS_STORAGE_KEY,
      JSON.stringify({
        suction: normalizeLayout(state.suction),
        discharge: normalizeLayout(state.discharge),
      }),
    );
  } catch {
    /* storage full / unavailable */
  }
}
