import type { FieldBulletin } from '../types';

export const SAND_BULLETIN: FieldBulletin = {
  id: 'sand',
  section: 'sand',
  level: 'experienced',
  topic: 'sand',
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
  concepts: [
    'Proppant concentration is pounds of sand added to one gallon of clean fluid (PPA or lb/gal). A 2.0 PPA stage puts 2 lb of sand in every clean gallon, not every slurry gallon.',
    'Absolute volume factor (AVF) is the gallons of space one pound of sand occupies: AVF = 1 ÷ (SG × water density). This handbook uses 8.33 lb/gal to match the Sand calculators. Natural sand at SG 2.65 has AVF ≈ 0.0453 gal/lb.',
    'Slurry yield = (PPA × AVF) + 1. Clean-fluid ratio (CFR) = 1 ÷ yield. Slurry rate = clean rate × yield. Clean rate = slurry rate × CFR.',
    'As PPA climbs, yield climbs, so the dirty-side rate jumps even if the clean-side rate is held. Watch blender tub level and discharge hoses when the ramp steepens.',
    'Slurry density by mass balance is (carrier density + PPA) ÷ yield. A densometer reading that drifts from this number is a concentration or meter problem, not a rounding issue.',
    'Total auger RPM = (clean BPM × PPA × 42) ÷ PPR. Sand rate in lb/min = total auger RPM × PPR. If the screws lag the design PPA, the tub will starve or the dirty meter will fall behind.',
    'After a stage, new PPR = old PPR × (actual sand ÷ design sand) when the miss is a calibration error rather than a missed cut or a plug.',
  ],
  examples: [
    {
      id: 'sand-needed',
      title: 'Sand needed for a constant-PPA stage',
      scenario:
        'The design calls for 2,581 bbl of clean fluid at 1.25 PPA. How many pounds of proppant should leave the sand equipment?',
      formula: 'Sand (lb) = Clean volume (bbl) × 42 × PPA',
      steps: [
        { label: 'Step 1 — Clean gallons', detail: '2,581 bbl × 42 gal/bbl = 108,402 gal.' },
        { label: 'Step 2 — Apply concentration', detail: '108,402 gal × 1.25 lb/gal = 135,502.5 lb.' },
      ],
      answer: '135,502.5 lb of proppant',
    },
    {
      id: 'sand-clean-slurry',
      title: 'Clean rate from a slurry meter at 4.0 PPA',
      scenario:
        'Dirty-side rate is 105 BPM. You are pumping natural sand (SG 2.65) at 4.0 PPA. Find AVF, yield, CFR, and the clean rate. Use 8.33 lb/gal water.',
      formula: 'AVF = 1 ÷ (SG × 8.33); Yield = PPA × AVF + 1; Clean = Slurry ÷ Yield',
      steps: [
        { label: 'Step 1 — AVF', detail: '2.65 × 8.33 = 22.0745. AVF = 1 ÷ 22.0745 = 0.045301 gal/lb.' },
        { label: 'Step 2 — Yield', detail: '4.0 × 0.045301 = 0.181204. Yield = 1.181204 gal slurry / gal clean.' },
        { label: 'Step 3 — Clean rate', detail: '105 BPM ÷ 1.181204 = 88.89 BPM clean.' },
      ],
      answer: '88.89 BPM clean (slurry is 105 BPM at 4.0 PPA)',
    },
    {
      id: 'sand-auger-rpm',
      title: 'Total auger RPM for a 2.0 PPA cut',
      scenario:
        'Clean rate is 55 BPM, concentration is 2.0 PPA, and the calibrated PPR is 46 lb/rev. What total screw RPM should the blender hold?',
      formula: 'Total auger RPM = (Clean BPM × PPA × 42) ÷ PPR',
      steps: [
        { label: 'Step 1 — Sand rate', detail: '55 × 2.0 × 42 = 4,620 lb/min.' },
        { label: 'Step 2 — Divide by PPR', detail: '4,620 ÷ 46 = 100.43 RPM total.' },
      ],
      answer: '100.4 RPM total auger speed',
    },
    {
      id: 'sand-ramp-ppr',
      title: 'Ramp sand total and a PPR correction',
      scenario:
        'A 900 bbl clean ramp runs from 0.25 to 1.50 PPA. Separately, last stage pumped 225,000 lb against a 215,000 lb design with PPR set at 45. Find ramp sand and the next-stage PPR.',
      formula:
        'Ramp average PPA = (start + end) ÷ 2. New PPR = Old PPR × (Actual lb ÷ Design lb).',
      steps: [
        { label: 'Step 1 — Average PPA', detail: '(0.25 + 1.50) ÷ 2 = 0.875 PPA.' },
        { label: 'Step 2 — Ramp sand', detail: '900 bbl × 42 × 0.875 = 33,075 lb.' },
        { label: 'Step 3 — PPR ratio', detail: '225,000 ÷ 215,000 = 1.04651.' },
        { label: 'Step 4 — New PPR', detail: '45 × 1.04651 = 47.09 lb/rev.' },
      ],
      answer: '33,075 lb on the ramp; set PPR to 47.1 lb/rev if the miss was calibration',
    },
  ],
  troubleshooting: [
    {
      see: 'Dirty rate climbs while clean rate is flat',
      cause: 'PPA is ramping, or slurry yield is higher than the last cut',
      action: 'Confirm design PPA, then check that clean + sand volume matches the dirty meter.',
    },
    {
      see: 'Auger RPM is at target but densometer PPA is low',
      cause: 'Bridging, wet sand, worn flights, or PPR set too high',
      action: 'Watch the tub. If sand is not entering, stop the ramp and clear the restriction before adding RPM.',
    },
    {
      see: 'Stage sand is long versus design after a good densometer',
      cause: 'PPR drifted, extra sand left in the wellbore from a late cut, or a missed early cut',
      action: 'Reconcile design vs actual pounds, then correct PPR only if the screws themselves over-delivered.',
    },
    {
      see: 'Clean rate calculated from slurry does not match the suction meter',
      cause: 'Wrong SG, wrong water density, or the dirty meter is on a different cut than the screws',
      action: 'Recalculate yield with the proppant actually in the tub, then compare both meters at a steady PPA.',
    },
  ],
  safety: [
    {
      tone: 'amber',
      title: 'Do not chase a plugged tub with more RPM',
      body: 'If sand is bridging, extra auger speed packs the restriction. Stop, isolate, and clear it under the JSA.',
    },
    {
      tone: 'red',
      title: 'Lag hides a screen-out',
      body: 'If screws, densometer, and dirty rate disagree for more than a few seconds at high PPA, treat it as a sand-delivery emergency and call the treater.',
    },
  ],
  calculatorLinks: [
    { label: 'Open Sand calculators', tab: 'sand' },
    { label: 'AVF / yield / slurry density', tab: 'sand', toolId: 'sand__avf-cfr-yield-slurry-density' },
    { label: 'PPR recalibration', tab: 'sand', toolId: 'sand__ppr-recalibration-post-stage-adjustment' },
  ],
  keywords:
    'sand proppant ppa slurry clean rate yield avf auger rpm ppr ramp densometer bridging lag',
};
