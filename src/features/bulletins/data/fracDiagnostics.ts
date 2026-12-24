import type { FieldBulletin } from '../types';

export const FRAC_DIAGNOSTICS_SEASONED: FieldBulletin = {
  id: 'frac-diagnostics-seasoned',
  section: 'frac-diagnostics',
  level: 'seasoned',
  topic: 'frac-diagnostics',
  sectionLabel: 'Frac Diagnostics',
  title: 'Fracture Mechanics and Pressure Diagnostics',
  subtitle: 'What the pressure chart is saying: closure, net pressure, ISIP, step-down, DFIT, and screen-out',
  readMinutes: 8,
  accent: '#1e3a5f',
  accentSoft: '#dbeafe',
  tldr: [
    'Net pressure is bottom-hole pressure minus closure stress. Rising net pressure at a steady rate can mean the fracture is packing or growing in height.',
    'ISIP is the surface pressure right after the pumps stop. Correct it for hydrostatic head before you compare stages.',
    'A step-down test separates perforation friction from near-wellbore friction. A DFIT or mini-frac is a diagnostic pump, not the main stage.',
  ],
  concepts: [
    'The rock is squeezed from three directions. A hydraulic fracture opens against the smallest of those stresses and grows in the plane perpendicular to it. On most land wells that means a vertical fracture.',
    'Closure stress is the pressure where the fracture faces come back together. It is not the same as breakdown pressure. Breakdown is the peak when the rock first splits. Closure is read later, from a shut-in falloff.',
    'Fracture gradient on this app is ISIP ÷ TVD + 0.433 psi/ft. That shortcut assumes about 8.33 lb/gal fluid. If the well is full of a different density, use the density that is actually in the hole.',
    'Net pressure = ISIP + hydrostatic − closure, using the same 0.05195 constant as the Wellbore calculators. Net pressure makes width. If net pressure climbs while rate is steady, the fracture may be losing height growth or packing with sand.',
    'Near-wellbore friction is extra pressure lost getting from the casing into the fracture: perforation friction plus tortuosity. A step-down test drops rate in steps. Perforation friction falls with the square of rate. Tortuosity usually falls more slowly. The treater uses that split.',
    'A mini-frac or DFIT pumps a small volume, then shuts in and watches the falloff. Instantaneous shut-in pressure is picked after friction dies, not at the last pumping spike. Closure in tight rock can take hours. Do not call closure from the first bend in the chart.',
    'Screen-out: treating pressure climbs fast and rate falls because sand has bridged in the fracture or at the perforations. Stop sand and follow the shutdown. Do not chase rate.',
    'Height growth shows up when net pressure stops climbing and the fracture breaks into a lower-stress layer. On a multi-well pad, a frac hit is a pressure jump on an offset well. Tell the treater. Do not ignore an offset gauge.',
  ],
  examples: [
    {
      id: 'fd-s-net',
      title: 'Net pressure from ISIP, density, and closure',
      scenario:
        'ISIP is 2,180 psi. The well is full of 8.50 lb/gal fluid at 7,900 ft TVD. Closure stress from the DFIT is 4,650 psi. Find hydrostatic head and net pressure with the app constants.',
      formula: 'Hydrostatic = density × TVD × 0.05195. Net pressure = ISIP + hydrostatic − closure.',
      steps: [
        { label: 'Step 1 — Hydrostatic', detail: '8.50 × 7,900 × 0.05195 = 3,488.4425 psi.' },
        { label: 'Step 2 — Net pressure', detail: '2,180 + 3,488.4425 − 4,650 = 1,018.4425 psi.' },
      ],
      answer: 'About 3,488 psi hydrostatic; about 1,018 psi net pressure',
    },
    {
      id: 'fd-s-gradient',
      title: 'Fracture gradient from ISIP',
      scenario: 'ISIP is 2,180 psi at 7,900 ft TVD. Find fracture gradient with the app shortcut.',
      formula: 'Frac gradient = ISIP ÷ TVD + 0.433',
      steps: [
        { label: 'Step 1 — Divide', detail: '2,180 ÷ 7,900 = 0.2759 psi/ft.' },
        { label: 'Step 2 — Add the water gradient', detail: '0.2759 + 0.433 = 0.7089 psi/ft.' },
      ],
      answer: 'About 0.709 psi/ft',
    },
    {
      id: 'fd-s-stepdown',
      title: 'Perforation friction at two rates',
      scenario:
        'The Wellbore friction card uses perforation friction = f_perf × rate². If f_perf is 0.075 and rate drops from 80 BPM to 40 BPM, how does perforation friction change?',
      formula: 'Perf friction = f_perf × BPM²',
      steps: [
        { label: 'Step 1 — At 80 BPM', detail: '0.075 × 80² = 0.075 × 6,400 = 480 psi.' },
        { label: 'Step 2 — At 40 BPM', detail: '0.075 × 40² = 0.075 × 1,600 = 120 psi.' },
        { label: 'Step 3 — Compare', detail: 'Halving the rate cuts this perforation term to one-fourth, from 480 psi to 120 psi.' },
      ],
      answer: '480 psi at 80 BPM; 120 psi at 40 BPM',
    },
  ],
  troubleshooting: [
    {
      see: 'ISIP jumps from one stage to the next',
      cause: 'Fluid density changed, near-wellbore friction changed, or the fracture is packing',
      action: 'Correct for density, then compare. Hand the chart to the treater before changing the next stage.',
    },
    {
      see: 'Treating pressure climbs while rate is held and sand is on',
      cause: 'Screen-out, height growth stall, or rising near-wellbore friction',
      action: 'Call the treater. If pressure is climbing fast, stop sand and follow the shutdown.',
    },
    {
      see: 'Offset wellhead pressure rises during the stage',
      cause: 'Frac hit or pressure communication on the pad',
      action: 'Report it. Follow the pad procedure for rate, diverter, or shutdown.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Screen-out and frac hit',
      body: 'A rapid pressure climb is a pressure event. Stay out of the iron. An offset well that takes a hit can also become live. Follow the pad SOP.',
    },
    {
      tone: 'amber',
      title: 'Do not pick closure from the first pressure drop',
      body: 'Near-wellbore friction and a slow falloff can fake a closure pick. The DFIT interpretation belongs to the person assigned to read it.',
    },
  ],
  calculatorLinks: [
    { label: 'Frac gradient', tab: 'wellbore', toolId: 'wellbore__frac-gradient-related' },
    { label: 'Bottom hole pressure', tab: 'wellbore', toolId: 'wellbore__bottom-hole-pressure-bhp' },
    { label: 'Friction breakdown', tab: 'wellbore', toolId: 'wellbore__friction-loss-breakdown-pipe-friction-solver' },
  ],
  keywords:
    'frac diagnostics seasoned net pressure closure isip dfit mini-frac step-down screenout frac hit height growth',
  relatedBulletinIds: ['field-calc-seasoned', 'running-job-seasoned', 'wellbore'],
};
