import type { BulletinSectionId, FieldBulletin } from '../types';
import { BLENDER_BULLETIN } from './blender';
import { CHEM_BULLETIN } from './chem';
import { HOSES_BULLETIN } from './hoses';
import { HP_BULLETIN } from './hp';
import { HYDRATION_BULLETIN } from './hydration';
import { LIME_BULLETIN } from './lime';
import { MATH_BULLETIN } from './math';
import { SAND_BULLETIN } from './sand';
import { WELLBORE_BULLETIN } from './wellbore';

export const FIELD_BULLETINS: FieldBulletin[] = [
  MATH_BULLETIN,
  SAND_BULLETIN,
  CHEM_BULLETIN,
  HYDRATION_BULLETIN,
  BLENDER_BULLETIN,
  LIME_BULLETIN,
  WELLBORE_BULLETIN,
  HP_BULLETIN,
  HOSES_BULLETIN,
];

export const BULLETIN_BY_ID: Record<BulletinSectionId, FieldBulletin> = {
  math: MATH_BULLETIN,
  sand: SAND_BULLETIN,
  chem: CHEM_BULLETIN,
  hydration: HYDRATION_BULLETIN,
  blender: BLENDER_BULLETIN,
  lime: LIME_BULLETIN,
  wellbore: WELLBORE_BULLETIN,
  hp: HP_BULLETIN,
  hoses: HOSES_BULLETIN,
};

export function bulletinHaystack(b: FieldBulletin): string {
  const exampleText = b.examples
    .map((ex) => `${ex.title} ${ex.scenario} ${ex.formula} ${ex.answer} ${ex.steps.map((s) => s.detail).join(' ')}`)
    .join(' ');
  const tableText = (b.referenceTables ?? [])
    .map((t) => `${t.caption} ${t.headers.join(' ')} ${t.rows.flat().join(' ')}`)
    .join(' ');
  const trouble = b.troubleshooting.map((r) => `${r.see} ${r.cause} ${r.action}`).join(' ');
  const safety = b.safety.map((s) => `${s.title} ${s.body}`).join(' ');
  return [
    b.title,
    b.subtitle,
    b.sectionLabel,
    b.keywords,
    b.tldr.join(' '),
    b.concepts.join(' '),
    tableText,
    exampleText,
    trouble,
    safety,
  ]
    .join(' ')
    .toLowerCase();
}

export function searchBulletins(
  query: string,
  section: BulletinSectionId | 'all' = 'all',
): FieldBulletin[] {
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  return FIELD_BULLETINS.filter((b) => {
    if (section !== 'all' && b.id !== section) return false;
    if (tokens.length === 0) return true;
    const hay = bulletinHaystack(b);
    return tokens.every((tok) => hay.includes(tok));
  });
}
