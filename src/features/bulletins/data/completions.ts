import type { FieldBulletin } from '../types';

export const COMPLETIONS_SEASONED: FieldBulletin = {
  id: 'completions-seasoned',
  section: 'completions',
  level: 'seasoned',
  topic: 'completions',
  sectionLabel: 'Completions',
  title: 'Perforating, Completions, and Sand Control',
  subtitle: 'Limited entry, plug-and-perf, perforation erosion, casing limits, and gravel or frac packs',
  readMinutes: 8,
  accent: '#3f3f46',
  accentSoft: '#f4f4f5',
  tldr: [
    'Limited entry uses perforation friction to push fluid into more than one cluster. Too little friction lets the heel clusters take most of the slurry.',
    'Perforations erode as sand passes. A hole that grows larger loses friction, so later slurry can shift toward the clusters that eroded first.',
    'Casing, tree, and packer limits still cap surface pressure. Gravel-pack and frac-pack tool positions change what the pump operator sees at surface.',
  ],
  concepts: [
    'Plug-and-perf isolates a stage with a plug, then perforates several clusters. Cluster efficiency means how many of those clusters actually take fluid and sand. Fiber and production logs often show that some clusters take little.',
    'Limited entry leaves fewer or smaller holes so the pressure drop across the perforations is high enough to force fluid into the harder clusters. The design rate and hole count come from the completion design, not from a rule of thumb on the deck.',
    'Perforation friction in this app is f_perf × rate². If holes erode, the real friction falls even if the coefficient on the ticket stays the same. Watch treating pressure during the sand ramp.',
    'Heel clusters often erode first because they see sand first and for longer. A late-stage pressure drop with steady rate can mean holes have washed out and slurry is no longer split evenly.',
    'Casing burst, collapse, and the tree rating are load cases, not suggestions. Surface treating pressure plus hydrostatic differences can load the casing even when the wellhead gauge looks acceptable. The job procedure names the limits.',
    'A gravel pack places sized gravel around a screen to hold formation sand. A frac pack combines a short fracture with a gravel pack. The crossover tool has squeeze, circulate, and reverse positions. The pump operator sees returns, circulating pressure, and whether the annulus is taking fluid.',
    'In squeeze, fluid goes into the formation and returns stop or slow. In circulate, fluid goes down the work string and back up the annulus. In reverse, fluid goes down the annulus and up the work string to clean leftover slurry. Exact tool movements belong to the tool hand and the procedure.',
    'Open-hole gravel packs need the filter cake and hydrostatic overbalance kept in place. A sudden pressure surge or swab while moving the work string can drop that overbalance. Watch annulus pressure when the procedure says the hole is open.',
  ],
  examples: [
    {
      id: 'cp-s-perf',
      title: 'Perforation friction from the app formula',
      scenario: 'f_perf is 0.090 and the stage rate is 70 BPM. Find perforation friction.',
      formula: 'Perf friction = f_perf × rate²',
      steps: [
        { label: 'Step 1 — Square the rate', detail: '70² = 4,900.' },
        { label: 'Step 2 — Multiply', detail: '0.090 × 4,900 = 441 psi.' },
      ],
      answer: '441 psi perforation friction',
    },
    {
      id: 'cp-s-rate-share',
      title: 'Rate per cluster if every cluster takes fluid',
      scenario: 'A stage has 6 clusters and the pump rate is 84 BPM. If every cluster takes the same share, what is the rate per cluster?',
      formula: 'Rate per cluster = total rate ÷ cluster count',
      steps: [
        { label: 'Step 1 — Divide', detail: '84 ÷ 6 = 14 BPM per cluster.' },
        { label: 'Step 2 — What it means', detail: 'If only 3 clusters are open, those 3 would each see about 28 BPM, and friction and erosion would rise on those holes.' },
      ],
      answer: '14 BPM per cluster if all 6 take fluid evenly',
    },
    {
      id: 'cp-s-casing',
      title: 'Surface pressure ceiling from the casing limit',
      scenario:
        'The procedure lists a casing burst limit of 8,200 psi at surface equivalent, a tree rating of 10,000 psi, and treating iron rated 9,500 psi. What is the surface-pressure ceiling?',
      formula: 'Ceiling = the lowest of the listed limits',
      steps: [
        { label: 'Step 1 — Compare', detail: '8,200 is lower than 10,000 and 9,500.' },
        { label: 'Step 2 — Apply', detail: 'Treating pressure, test pressure, kickouts, and pop-offs stay at or below 8,200 psi, or lower if the procedure says so.' },
      ],
      answer: '8,200 psi, unless the job procedure sets a lower limit',
    },
  ],
  troubleshooting: [
    {
      see: 'Treating pressure falls during the sand ramp while rate holds',
      cause: 'Perforations eroding, a cluster opening up, or friction reducer improving',
      action: 'Tell the treater. Do not assume the well is breaking down in a useful way.',
    },
    {
      see: 'Returns stop while circulating a gravel pack',
      cause: 'Tool moved out of circulate, a plug, or fluid going to the formation',
      action: 'Stop and confirm tool position with the tool hand. Do not keep pumping blind.',
    },
    {
      see: 'Annulus pressure drops while moving pipe on an open-hole pack',
      cause: 'Swab or loss of hydrostatic overbalance',
      action: 'Stop moving pipe and follow the gravel-pack procedure. Protect the filter cake.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Casing and tree limits',
      body: 'Do not exceed the casing, tree, or packer limits on the job procedure. A surface gauge below the iron rating can still be above a casing limit.',
    },
    {
      tone: 'amber',
      title: 'Tool positions',
      body: 'Squeeze, circulate, and reverse change where the fluid goes. Confirm the position before changing rate. Do not reverse without the returns path the procedure requires.',
    },
  ],
  calculatorLinks: [
    { label: 'Perf friction', tab: 'wellbore', toolId: 'wellbore__perforation-pressure-drop-open-perfs-solver' },
    { label: 'Friction breakdown', tab: 'wellbore', toolId: 'wellbore__friction-loss-breakdown-pipe-friction-solver' },
    { label: 'Open Wellbore calculators', tab: 'wellbore' },
  ],
  keywords:
    'completions seasoned limited entry plug and perf cluster erosion casing gravel pack frac pack crossover squeeze circulate reverse',
  relatedBulletinIds: ['frac-diagnostics-seasoned', 'proppants-seasoned', 'wellbore'],
};
