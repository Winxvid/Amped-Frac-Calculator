/**
 * Active Stage / Job Parameters — values that repeat across calculators.
 * Stored as raw input strings ("" = not entered) so typing never loses
 * partial input like "12." and empty is distinct from 0.
 */

export const STAGE_KEYS = [
  'cleanRate', // BPM
  'slurryRate', // BPM
  'treatingPressure', // PSI
  'ppa', // lb/gal proppant added
  'propSg', // proppant specific gravity
  'propType', // proppant type label (PROPPANT_DATA)
  'stageCleanVol', // BBL
  'activePumps',
  'pumpsOnLocation',
  'pumpHp', // HP rating per pump
  'pumpEff', // %
  'gpt', // gal per thousand gal clean
  'toteType', // tote label (TOTE_TYPES)
  'augerPpr', // lb per auger revolution from the Sand auger calculator
] as const;

export type StageKey = (typeof STAGE_KEYS)[number];
export type StageValues = Record<StageKey, string>;

export const STAGE_LABELS: Record<StageKey, { label: string; unit: string }> = {
  cleanRate: { label: 'Clean Rate', unit: 'BPM' },
  slurryRate: { label: 'Slurry Rate', unit: 'BPM' },
  treatingPressure: { label: 'Treating Pressure', unit: 'psi' },
  ppa: { label: 'PPA', unit: 'lb/gal' },
  propSg: { label: 'Proppant SG', unit: '' },
  propType: { label: 'Proppant', unit: '' },
  stageCleanVol: { label: 'Stage Clean Vol', unit: 'BBL' },
  activePumps: { label: 'Active Pumps', unit: '' },
  pumpsOnLocation: { label: 'Pumps on Loc', unit: '' },
  pumpHp: { label: 'Pump HP', unit: 'HP' },
  pumpEff: { label: 'Pump Eff', unit: '%' },
  gpt: { label: 'GPT', unit: 'gal/Mgal' },
  toteType: { label: 'Tote', unit: '' },
  augerPpr: { label: 'Auger PPR', unit: 'lb/rev' },
};

export const STAGE_STORAGE_KEY = 'ampdFrac_stage_v1';

export function emptyStage(): StageValues {
  return Object.fromEntries(STAGE_KEYS.map((k) => [k, ''])) as StageValues;
}

/** Defensive parse of whatever is in storage; unknown / non-string values are dropped. */
export function sanitizeStage(data: unknown): StageValues {
  const out = emptyStage();
  if (!data || typeof data !== 'object') return out;
  const src = data as Record<string, unknown>;
  for (const k of STAGE_KEYS) {
    const v = src[k];
    if (typeof v === 'string') out[k] = v;
    else if (typeof v === 'number' && Number.isFinite(v)) out[k] = String(v);
  }
  return out;
}

export function loadStage(storage: Pick<Storage, 'getItem'> | undefined): StageValues {
  try {
    const raw = storage?.getItem(STAGE_STORAGE_KEY);
    return raw ? sanitizeStage(JSON.parse(raw)) : emptyStage();
  } catch {
    return emptyStage();
  }
}

export function saveStage(
  storage: Pick<Storage, 'setItem'> | undefined,
  stage: StageValues,
) {
  try {
    storage?.setItem(STAGE_STORAGE_KEY, JSON.stringify(stage));
  } catch {
    /* storage full / unavailable */
  }
}

export function stageHasData(stage: StageValues): boolean {
  return STAGE_KEYS.some((k) => stage[k].trim() !== '');
}

/** Keys with a value, in display order, for the Active Stage summary bar. */
export function stageSummary(
  stage: StageValues,
): { key: StageKey; label: string; value: string }[] {
  return STAGE_KEYS.filter((k) => stage[k].trim() !== '').map((k) => {
    const { label, unit } = STAGE_LABELS[k];
    const v = stage[k].trim();
    return { key: k, label, value: unit && k !== 'propType' && k !== 'toteType' ? `${v} ${unit}` : v };
  });
}
