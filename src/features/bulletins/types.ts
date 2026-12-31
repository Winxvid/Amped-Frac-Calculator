import type { CalcTabId } from '../../lib/constants';

export const BULLETIN_DISCLAIMER =
  'Educational reference only — always follow your company\'s SOPs, supervisor instructions, and JSA.';

/** Original pocket-handbook ids: one per calculator section, plus the dedicated hose bulletin. */
export const LEGACY_BULLETIN_IDS = [
  'math',
  'sand',
  'chem',
  'hydration',
  'blender',
  'lime',
  'wellbore',
  'hp',
  'hoses',
] as const;

export type LegacyBulletinId = (typeof LEGACY_BULLETIN_IDS)[number];

/** Training topics added from field-course material, each with three experience levels. */
export const TRAINING_TOPICS = [
  'field-calc',
  'aux-equip',
  'hp-pumps',
  'acid-stim',
  'proppants',
  'iron',
  'frac-fluids',
  'n2-foam',
  'running-job',
] as const;

/** Seasoned-only topics. They have no Green Hat or Experienced Hand version. */
export const SEASONED_TOPICS = ['frac-diagnostics', 'completions'] as const;

export type SeasonedTopicId = (typeof SEASONED_TOPICS)[number];

export type TrainingTopicId = (typeof TRAINING_TOPICS)[number];

export const BULLETIN_LEVELS = ['green', 'experienced', 'seasoned'] as const;

export type BulletinLevel = (typeof BULLETIN_LEVELS)[number];

export const LEVEL_LABELS: Record<BulletinLevel, string> = {
  green: 'Green Hat',
  experienced: 'Experienced Hand',
  seasoned: 'Seasoned Hand',
};

export const LEVEL_SHORT: Record<BulletinLevel, string> = {
  green: 'New hands · under 2 years',
  experienced: '2–5 years',
  seasoned: '5–15 years',
};

export const LEVEL_STORAGE_KEY = 'ampdFrac_bulletin_level_v1';

export type BulletinFilterLevel = BulletinLevel | 'all';

export function isBulletinLevel(value: string): value is BulletinLevel {
  return (BULLETIN_LEVELS as readonly string[]).includes(value);
}

export function isBulletinFilterLevel(value: string): value is BulletinFilterLevel {
  return value === 'all' || isBulletinLevel(value);
}

/** Every bulletin id, including the original nine so existing links keep working. */
export const BULLETIN_IDS = [
  ...LEGACY_BULLETIN_IDS,
  'field-calc-green',
  'field-calc-experienced',
  'field-calc-seasoned',
  'aux-equip-green',
  'aux-equip-experienced',
  'aux-equip-seasoned',
  'hp-pumps-green',
  'hp-pumps-experienced',
  'hp-pumps-seasoned',
  'acid-stim-green',
  'acid-stim-experienced',
  'acid-stim-seasoned',
  'proppants-green',
  'proppants-experienced',
  'proppants-seasoned',
  'iron-green',
  'iron-experienced',
  'iron-seasoned',
  'frac-fluids-green',
  'frac-fluids-experienced',
  'frac-fluids-seasoned',
  'n2-foam-green',
  'n2-foam-experienced',
  'n2-foam-seasoned',
  'running-job-green',
  'running-job-experienced',
  'running-job-seasoned',
  'frac-diagnostics-seasoned',
  'completions-seasoned',
] as const;

export type BulletinId = (typeof BULLETIN_IDS)[number];

/**
 * Filter chips on the Bulletins page. Calculator sections stay, plus the
 * training topics. This is not the same as a bulletin id.
 */
export const BULLETIN_SECTIONS = [
  'math',
  'sand',
  'chem',
  'hydration',
  'blender',
  'lime',
  'wellbore',
  'hp',
  'hoses',
  ...TRAINING_TOPICS,
  ...SEASONED_TOPICS,
] as const;

export type BulletinSectionId = (typeof BULLETIN_SECTIONS)[number];

export function isBulletinId(value: string): value is BulletinId {
  return (BULLETIN_IDS as readonly string[]).includes(value);
}

/** @deprecated Use isBulletinId. Kept so older imports still resolve. */
export function isBulletinSectionId(value: string): value is BulletinId {
  return isBulletinId(value);
}

export function isBulletinSectionFilter(value: string): value is BulletinSectionId {
  return (BULLETIN_SECTIONS as readonly string[]).includes(value);
}

export type WorkedStep = {
  label: string;
  detail: string;
};

export type WorkedExample = {
  id: string;
  title: string;
  scenario: string;
  formula: string;
  steps: WorkedStep[];
  answer: string;
};

export type TroubleRow = {
  see: string;
  cause: string;
  action: string;
};

export type SafetyNote = {
  tone: 'amber' | 'red';
  title: string;
  body: string;
};

export type BulletinLink = {
  label: string;
  tab: CalcTabId;
  toolId?: string;
};

export type BulletinTable = {
  caption: string;
  headers: string[];
  rows: string[][];
};

export const BULLETIN_FIGURE_IDS = [
  'pump-cutaway',
  'fluid-path',
  'pressure-traces',
  'rod-load-pressure',
  'hhp-rate-limit',
  'flow-ripple',
  'rate-vs-speed',
  'failure-map',
  'rate-falling-tree',
  'gear-choice',
  'hydrostatic-depth',
  'capacity-length',
  'hhp-versus-rate',
  'blender-flow',
  'frac-pump-trailer',
  'blender-trailer',
  'hose-velocity',
  'head-to-psi',
  'parallel-series',
  'bucket-fill-time',
  'acid-dilution-water',
  'acid-spot-volume',
  'slurry-yield-ppa',
  'iron-union-match',
  'iron-velocity-rate',
  'iron-lines-split',
  'fluid-fr-gallons',
  'fluid-viscosity-time',
  'fluid-efficiency-leakoff',
  'foam-liquid-fraction',
  'foam-rate-quality',
  'foam-hydrostatic-quality',
  'job-test-hold',
  'job-hhp-rate',
  'job-isip-decline',
  'diag-net-pressure',
  'comp-perf-friction',
] as const;

export type BulletinFigureId = (typeof BULLETIN_FIGURE_IDS)[number];

export type BulletinBlock =
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'table'; table: BulletinTable }
  | { type: 'callout'; tone: 'amber' | 'red'; title: string; body: string }
  | { type: 'figure'; figure: BulletinFigureId }
  | { type: 'formula'; expression: string; variables: Array<{ symbol: string; meaning: string }> };

export type BulletinBodySection = {
  id: string;
  heading: string;
  blocks: BulletinBlock[];
};

export type SelfCheckItem = {
  question: string;
  answer: string;
};

export type FieldBulletin = {
  id: BulletinId;
  /** Section chip / calculator grouping. Independent of `id`. */
  section: BulletinSectionId;
  /** Experience level for the three-way picker. */
  level: BulletinLevel;
  /**
   * Shared topic key for cross-level links. Training topics use the topic id.
   * Legacy handbooks use their own id so they stay standalone.
   */
  topic: string;
  sectionLabel: string;
  title: string;
  subtitle: string;
  readMinutes: number;
  accent: string;
  accentSoft: string;
  tldr: [string, string, string];
  concepts: string[];
  /** Optional field tables rendered under Key Concepts. */
  referenceTables?: BulletinTable[];
  examples: WorkedExample[];
  troubleshooting: TroubleRow[];
  safety: SafetyNote[];
  calculatorLinks: BulletinLink[];
  keywords: string;
  /** Manual layout used by rewritten bulletins. Other bulletins keep the handbook layout. */
  presentation?: 'manual';
  /** What the reader should be able to do after this bulletin. */
  outcomes?: string[];
  /** Ordered teaching sections rendered under the TL;DR and safety cards. */
  sections?: BulletinBodySection[];
  /** Five to eight questions. Answers stay collapsed until tapped. */
  selfCheck?: SelfCheckItem[];
  /**
   * Closest related bulletins when this topic has no other experience level.
   * Cross-level links use these instead of inventing a missing level.
   */
  relatedBulletinIds?: BulletinId[];
};

export type BulletinCatalogItem = Pick<
  FieldBulletin,
  | 'id'
  | 'section'
  | 'level'
  | 'topic'
  | 'sectionLabel'
  | 'title'
  | 'subtitle'
  | 'readMinutes'
  | 'accent'
  | 'accentSoft'
  | 'keywords'
  | 'tldr'
>;

/** Sensible handbook opened by each calculator-section banner or jump button. */
export const SECTION_DEFAULT_BULLETIN: Record<string, BulletinId> = {
  math: 'math',
  sand: 'sand',
  chem: 'chem',
  hydration: 'hydration',
  blender: 'blender',
  lime: 'lime',
  wellbore: 'wellbore',
  hp: 'hp',
  hoses: 'hoses',
};
