import { isCalcTabId, type CalcTabId } from '../../lib/constants';
import type { BulletinCatalogItem, BulletinSectionId } from './types';

/** Lightweight index used by Home, Sidebar banners, and section jump buttons. */
export const BULLETIN_CATALOG: BulletinCatalogItem[] = [
  {
    id: 'math',
    sectionLabel: 'Math',
    title: 'Frac Field Math, Unit Conversions & Sanity Checks',
    subtitle: 'Barrels, tank gallons, pipe capacity, and the 0.0009714 wellbore shortcut',
    readMinutes: 5,
    accent: '#1e40af',
    accentSoft: '#dbeafe',
    tldr: [
      'Lock 42 gal/bbl and 231 in³/gal before you touch a tank strap or a flush volume.',
      'Pipe and casing capacity in barrels is ID² × 0.0009714 × length in feet.',
      'Add every casing string and every stick of iron — then back-calculate capacity factor if the ticket disagrees.',
    ],
    keywords: 'math conversion 42 gal bbl tank pipe iron capacity factor',
  },
  {
    id: 'sand',
    sectionLabel: 'Sand',
    title: 'Proppant Ops, PPA, Slurry Rate & Auger Control',
    subtitle: 'Clean vs slurry rate, yield, auger RPM, and design-vs-actual sand',
    readMinutes: 6,
    accent: '#92400e',
    accentSoft: '#fef3c7',
    tldr: [
      'PPA is pounds of sand per gallon of clean fluid. Slurry rate climbs faster than clean rate as PPA rises.',
      'Sand pounds = clean barrels × 42 × PPA. Auger RPM = clean BPM × PPA × 42 ÷ PPR.',
      'If actual sand and design sand disagree, correct PPR before the next stage — do not wait for a weight-up.',
    ],
    keywords: 'sand proppant ppa slurry auger ppr',
  },
  {
    id: 'chem',
    sectionLabel: 'Chem',
    title: 'Chemical Dosing, Tank/Tote Strapping & Acid Safety',
    subtitle: 'Strap-to-gallons, GPT ↔ GPM, variance, tote swaps, and HCl mass-balance dilution',
    readMinutes: 6,
    accent: '#065f46',
    accentSoft: '#d1fae5',
    tldr: [
      'Usable tote gallons = (strap − unusable bottoms) × tote factor. Never pump the heel dry.',
      'Chemical GPM = clean BPM × 0.042 × GPT. GPT = GPM ÷ (clean BPM × 0.042).',
      'Dilute HCl by mass balance and always add acid to water.',
    ],
    keywords: 'chem tote strap gpt gpm hcl dilution acid',
  },
  {
    id: 'hydration',
    sectionLabel: 'Hydration',
    title: 'Rules of Four, LGA Automation & Tub Hydration',
    subtitle: 'LGA, PPT, viscosity, tub residence time, and mid-stage gel tote swaps',
    readMinutes: 5,
    accent: '#3730a3',
    accentSoft: '#e0e7ff',
    tldr: [
      'Rules of Four: PPT = LGA GPT × 4, and lb system ≈ viscosity (cP) + 4.',
      'LGA GPM = clean BPM × 0.042 × LGA setpoint.',
      'Residence time (min) = working tub volume ÷ clean rate.',
    ],
    keywords: 'hydration lga ppt rules of four tub gel',
  },
  {
    id: 'blender',
    sectionLabel: 'Blender',
    title: 'Blender Ops, Timed Bucket Tests & Suction Management',
    subtitle: 'Bucket-test math, actual vs target rate, suction pressure, and tub checks',
    readMinutes: 5,
    accent: '#5b21b6',
    accentSoft: '#ede9fe',
    tldr: [
      'Estimated bucket time (sec) = 60 × gallons filled ÷ (clean BPM × 0.042 × GPT).',
      'New fine adjust = old fine adjust × estimated time ÷ actual time.',
      'Keep suction pressure healthy so the blender and frac pumps do not cavitate.',
    ],
    keywords: 'blender bucket test suction cavitation fine adjust',
  },
  {
    id: 'lime',
    sectionLabel: 'LIME',
    title: 'Metering Calibration, K-Factors & 4–20 mA Instrumentation',
    subtitle: 'Correction vectors, K-factor throughput, mag vs micromotion, and transducer scaling',
    readMinutes: 5,
    accent: '#9d174d',
    accentSoft: '#fce7f3',
    tldr: [
      'Net multiplier = raw meter scale × fine calibration factor.',
      'New K-factor = old K × (micromotion GPM ÷ mag-pickup GPM).',
      '4–20 mA span is 16 mA. PSI = (mA − 4) ÷ 16 × transducer rating.',
    ],
    keywords: 'lime k-factor 4-20 ma transducer calibration',
  },
  {
    id: 'wellbore',
    sectionLabel: 'Wellbore',
    title: 'Wellbore Capacity, Flush/Displacement, BHTP & Treating Pressure',
    subtitle: 'Multi-string displacement, hydrostatic head, frac gradient, and screen-out signs',
    readMinutes: 6,
    accent: '#374151',
    accentSoft: '#e5e7eb',
    tldr: [
      'Flush volume is casing capacity plus surface iron.',
      'Hydrostatic psi = density × TVD × 0.05195. BHTP = treating + hydrostatic − friction.',
      'A sudden treating-pressure climb with falling rate is a screen-out until proven otherwise.',
    ],
    keywords: 'wellbore flush hydrostatic bhtp screen-out',
  },
  {
    id: 'hp',
    sectionLabel: 'HP',
    title: 'Frac Pump Ops, Rod Loads, Fluid Ends & Gear Selection',
    subtitle: 'HHP, plunger area, max PSI, gears, and deck watch-outs',
    readMinutes: 6,
    accent: '#065f46',
    accentSoft: '#d1fae5',
    tldr: [
      'HHP = BPM × PSI ÷ 40.8. Rod load = plunger area × treating PSI.',
      'A larger plunger hits max rod load at a lower pressure.',
      'Keep most pumps in the 4th–6th gear band so the deck can trim rate.',
    ],
    keywords: 'hp hhp rod load plunger gear fluid end',
  },
  {
    id: 'hoses',
    sectionLabel: 'Hoses',
    title: 'Suction & Discharge Hoses: 4", 6", and 8" Sizing',
    subtitle: 'Fluid velocity, D² area scaling, safe BPM standards, and high-rate rig-up checks',
    readMinutes: 6,
    accent: '#0f4c5c',
    accentSoft: '#cffafe',
    tldr: [
      'Hose count is a velocity problem: keep suction near ~10.7 ft/s and discharge near ~16.0 ft/s.',
      'Flow area scales with D². 6" is 2.25× a 4" hose; 8" is 4.0×, so it moves 4× the volume at the same velocity.',
      'Standards: 4" 10 / 15 BPM, 6" 22 / 30 BPM, 8" 40 / 55 BPM. Derate suction 15–20% on long or low-head runs.',
    ],
    keywords: 'suction discharge hose 4 6 8 velocity bpm cavitation slurry derate',
  },
];

export const BULLETIN_CATALOG_BY_ID: Record<BulletinSectionId, BulletinCatalogItem> =
  Object.fromEntries(BULLETIN_CATALOG.map((b) => [b.id, b])) as Record<
    BulletinSectionId,
    BulletinCatalogItem
  >;

export function catalogForTab(tab: string): BulletinCatalogItem | undefined {
  if (!isCalcTabId(tab)) return undefined;
  return BULLETIN_CATALOG_BY_ID[tab as CalcTabId];
}

export function searchCatalog(
  query: string,
  section: BulletinSectionId | 'all' = 'all',
): BulletinCatalogItem[] {
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  return BULLETIN_CATALOG.filter((b) => {
    if (section !== 'all' && b.id !== section) return false;
    if (tokens.length === 0) return true;
    const hay = `${b.title} ${b.subtitle} ${b.sectionLabel} ${b.keywords} ${b.tldr.join(' ')}`.toLowerCase();
    return tokens.every((tok) => hay.includes(tok));
  });
}
