import { defineTools, type ToolCategory } from '../shared/toolMeta';

export const SAND_CATEGORIES: ToolCategory[] = [
  { id: 'basics', label: 'Fundamentals' },
  { id: 'sand', label: 'Sand & PPA' },
  { id: 'auger', label: 'Auger & PPR' },
];

export const SAND_TOOLS = defineTools('sand', {
  fundamentals: {
    title: 'Sand Fundamentals Reference',
    subtitle: 'SG, AVF, slurry yield and source water cheat sheet',
    category: 'basics',
    keywords: 'sg specific gravity avf absolute volume factor yield water 8.33 formulas',
  },
  bulkDensity: {
    title: 'Bulk Density Calculator & Reference',
    subtitle: 'Bulk density from mass and volume, plus proppant table',
    category: 'basics',
    keywords: 'bulk density mass volume lbs ft3 proppant sg ceramic resin brown white sand table',
  },
  stages: {
    title: 'Stages (Design vs Actual Tracking)',
    subtitle: 'Track design vs actual sand loaded per stage',
    category: 'sand',
    keywords: 'stage inventory design actual load consumed remaining lbs sand types tracking',
  },
  sandNeeded: {
    title: 'Sand Needed ↔ Clean Volume',
    subtitle: 'Pounds of sand from clean volume and concentration',
    category: 'sand',
    keywords: 'sand needed clean volume bbl ppg ppa concentration lbs stage',
  },
  avf: {
    title: 'AVF • CFR • Yield • Slurry Density',
    subtitle: 'Slurry properties from PPA and proppant SG',
    category: 'sand',
    keywords: 'avf cfr clean fluid ratio yield slurry density ppa sg proppant type gal/lb',
  },
  ppaCalc: {
    title: 'Proppant Concentration (PPA) Calculators',
    subtitle: 'PPA from pump rates or measured density',
    category: 'sand',
    keywords: 'ppa proppant concentration slurry rate clean rate bpm sg carrier density measured density ppg',
  },
  ramp: {
    title: 'Sand Ramp Calculator',
    subtitle: 'Total sand for a ramp and ramp adjustments',
    category: 'sand',
    keywords: 'ramp start ppa end ppa clean volume bbl adjustment old max new max conc volume ratio',
  },
  pprAuger: {
    title: 'PPR Calculator (Auger Dimensions)',
    subtitle: 'Pounds per revolution from auger geometry',
    category: 'auger',
    keywords: 'ppr pounds per revolution auger radius shaft radius pitch bulk density lbs/rev',
  },
  pprRecal: {
    title: 'PPR Recalibration (Post-Stage Adjustment)',
    subtitle: 'Corrected PPR from actual vs design sand pumped',
    category: 'auger',
    keywords: 'ppr recalibration old ppr actual pumped design pumped adjust calibrate lbs/rev',
  },
  augerRpm: {
    title: 'Auger RPM, PPM & PPT Rates',
    subtitle: 'Total auger RPM and lb/min from rate, PPA and PPR',
    category: 'auger',
    keywords: 'auger rpm ppm ppt clean rate bpm ppa ppg ppr lbs/min',
  },
  multiAuger: {
    title: 'Multi-Auger Priority RPM Allocation',
    subtitle: 'Split total prop RPM across augers by priority',
    category: 'auger',
    keywords: 'multi auger priority rpm allocation threshold equal run augers split',
  },
  jobProp: {
    title: 'Job Prop Total from Cum Volumes',
    subtitle: 'Total proppant from slurry, clean and chem cum volumes',
    category: 'sand',
    keywords: 'job prop total cum volumes slurry cum clean cum chem totals avf sg gal lbs',
  },
});
