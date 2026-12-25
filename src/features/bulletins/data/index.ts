import { bulletinReadMinutes } from '../readTime';
import type { BulletinFilterLevel, BulletinId, BulletinSectionId, FieldBulletin } from '../types';
import { ACID_STIM_EXPERIENCED, ACID_STIM_GREEN, ACID_STIM_SEASONED } from './acidStim';
import { AUX_EQUIP_EXPERIENCED, AUX_EQUIP_GREEN, AUX_EQUIP_SEASONED } from './auxEquip';
import { BLENDER_BULLETIN } from './blender';
import { CHEM_BULLETIN } from './chem';
import { FIELD_CALC_EXPERIENCED, FIELD_CALC_GREEN, FIELD_CALC_SEASONED } from './fieldCalc';
import { FRAC_FLUIDS_EXPERIENCED, FRAC_FLUIDS_GREEN, FRAC_FLUIDS_SEASONED } from './fracFluids';
import { HOSES_BULLETIN } from './hoses';
import { HP_BULLETIN } from './hp';
import { HP_PUMPS_EXPERIENCED, HP_PUMPS_GREEN, HP_PUMPS_SEASONED } from './hpPumps';
import { HYDRATION_BULLETIN } from './hydration';
import { IRON_EXPERIENCED, IRON_GREEN, IRON_SEASONED } from './treatingIron';
import { LIME_BULLETIN } from './lime';
import { MATH_BULLETIN } from './math';
import { N2_FOAM_EXPERIENCED, N2_FOAM_GREEN, N2_FOAM_SEASONED } from './n2Foam';
import { PROPPANTS_EXPERIENCED, PROPPANTS_GREEN, PROPPANTS_SEASONED } from './proppantsTrain';
import { COMPLETIONS_SEASONED } from './completions';
import { FRAC_DIAGNOSTICS_SEASONED } from './fracDiagnostics';
import { RUNNING_JOB_EXPERIENCED, RUNNING_JOB_GREEN, RUNNING_JOB_SEASONED } from './runningJob';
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
  FIELD_CALC_GREEN,
  FIELD_CALC_EXPERIENCED,
  FIELD_CALC_SEASONED,
  AUX_EQUIP_GREEN,
  AUX_EQUIP_EXPERIENCED,
  AUX_EQUIP_SEASONED,
  HP_PUMPS_GREEN,
  HP_PUMPS_EXPERIENCED,
  HP_PUMPS_SEASONED,
  ACID_STIM_GREEN,
  ACID_STIM_EXPERIENCED,
  ACID_STIM_SEASONED,
  PROPPANTS_GREEN,
  PROPPANTS_EXPERIENCED,
  PROPPANTS_SEASONED,
  IRON_GREEN,
  IRON_EXPERIENCED,
  IRON_SEASONED,
  FRAC_FLUIDS_GREEN,
  FRAC_FLUIDS_EXPERIENCED,
  FRAC_FLUIDS_SEASONED,
  N2_FOAM_GREEN,
  N2_FOAM_EXPERIENCED,
  N2_FOAM_SEASONED,
  RUNNING_JOB_GREEN,
  RUNNING_JOB_EXPERIENCED,
  RUNNING_JOB_SEASONED,
  FRAC_DIAGNOSTICS_SEASONED,
  COMPLETIONS_SEASONED,
].map((bulletin) => ({ ...bulletin, readMinutes: bulletinReadMinutes(bulletin) }));

export const BULLETIN_BY_ID: Record<BulletinId, FieldBulletin> = Object.fromEntries(
  FIELD_BULLETINS.map((b) => [b.id, b]),
) as Record<BulletinId, FieldBulletin>;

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
    b.level,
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
  level: BulletinFilterLevel = 'all',
): FieldBulletin[] {
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  return FIELD_BULLETINS.filter((b) => {
    if (section !== 'all' && b.section !== section) return false;
    if (level !== 'all' && b.level !== level) return false;
    if (tokens.length === 0) return true;
    const hay = bulletinHaystack(b);
    return tokens.every((tok) => hay.includes(tok));
  });
}

export function siblingBulletins(bulletin: FieldBulletin): FieldBulletin[] {
  const sameTopic = FIELD_BULLETINS.filter((b) => b.topic === bulletin.topic && b.id !== bulletin.id);
  if (sameTopic.length > 0) return sameTopic;
  return (bulletin.relatedBulletinIds ?? [])
    .map((id) => BULLETIN_BY_ID[id])
    .filter((b): b is FieldBulletin => Boolean(b));
}
