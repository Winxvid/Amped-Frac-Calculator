import type { CalcTabId } from '../../lib/constants';

export const BULLETIN_DISCLAIMER =
  'Educational reference only — always follow your company\'s SOPs, supervisor instructions, and JSA.';

/** Pocket-handbook ids: one per calculator section, plus the dedicated hose bulletin. */
export const BULLETIN_IDS = [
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

export type BulletinSectionId = (typeof BULLETIN_IDS)[number];

export function isBulletinSectionId(value: string): value is BulletinSectionId {
  return (BULLETIN_IDS as readonly string[]).includes(value);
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

export type FieldBulletin = {
  id: BulletinSectionId;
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
};

export type BulletinCatalogItem = Pick<
  FieldBulletin,
  | 'id'
  | 'sectionLabel'
  | 'title'
  | 'subtitle'
  | 'readMinutes'
  | 'accent'
  | 'accentSoft'
  | 'keywords'
  | 'tldr'
>;
