import type { TabId } from '../../lib/constants';

export const BULLETIN_DISCLAIMER =
  'Educational reference only — always follow your company\'s SOPs, supervisor instructions, and JSA.';

/** Calculator sections that each have a matching field bulletin. */
export type BulletinSectionId = Exclude<TabId, 'dashboard' | 'bulletins'>;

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
  tab: BulletinSectionId;
  toolId?: string;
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
