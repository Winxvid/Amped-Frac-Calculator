import type { FieldBulletin } from '../types';

export const CHEM_BULLETIN: FieldBulletin = {
  id: 'chem',
  section: 'chem',
  level: 'experienced',
  topic: 'chem',
  sectionLabel: 'Chem',
  title: 'Chemical Dosing, Tank/Tote Strapping & Acid Safety',
  subtitle: 'Strap-to-gallons, GPT ↔ GPM, variance, tote swaps, and HCl mass-balance dilution',
  readMinutes: 6,
  accent: '#065f46',
  accentSoft: '#d1fae5',
  tldr: [
    'Usable tote gallons = (strap − unusable bottoms) × tote factor. Never pump the heel dry.',
    'Chemical GPM = clean BPM × 0.042 × GPT. GPT = GPM ÷ (clean BPM × 0.042).',
    'Dilute HCl by mass balance: water (gal) = raw gal × raw density × (raw% ÷ target% − 1) ÷ 8.34. Always add acid to water.',
  ],
  concepts: [
    'A tote strap is inches of fluid. Gallons = strap × capacity factor. Common factors in this app: 330-gal tote 7.45 gal/in, 550-gal soft-side 8.72, 750-gal gel tote 12.33.',
    'The last inches in a tote are often unusable. Accessible gallons = (strap − bottoms) × factor. Plan swaps before the pump sucks air.',
    'Gallons per thousand (GPT) is gallons of chemical per 1,000 gallons of clean fluid. Because 1 BPM of clean fluid is 42 gal/min, chemical GPM = BPM × 0.042 × GPT.',
    'Stage chemical needed (gal) = clean barrels × 0.042 × GPT. Variance = actual gallons used − designed gallons. A positive variance means you over-pumped chemical.',
    'A mid-stage tote swap is two strap problems: gallons left in tote 1 down to the swap strap, then gallons still required from tote 2.',
    'HCl density in this app is PPG = 8.33 × (1 + 0.0051 × %HCl). 28% acid is about 9.52 ppg; 15% is about 8.97 ppg.',
    'Dilution must conserve HCl mass, not just the percent numbers. Water gallons = raw volume × raw density × (raw% / target% − 1) / 8.34. Final dilute volume = raw volume + water. A simple C1V1 = C2V2 shortcut ignores density and under- or over-waters the batch.',
  ],
  examples: [
    {
      id: 'chem-gpt-gpm',
      title: 'GPT from a live FR rate',
      scenario:
        'Clean rate is 100 BPM and friction reducer is pumping at 8.4 GPM. What GPT is actually going downhole?',
      formula: 'GPT = Chemical GPM ÷ (Clean BPM × 0.042)',
      steps: [
        { label: 'Step 1 — Clean gallons per minute', detail: '100 BPM × 0.042 = 4.2 thousand gal/min.' },
        { label: 'Step 2 — Divide', detail: '8.4 GPM ÷ 4.2 = 2.0 GPT.' },
      ],
      answer: '2.0 GPT',
    },
    {
      id: 'chem-tote-access',
      title: 'Accessible gallons above unusable bottoms',
      scenario:
        'A 330-gal tote (7.45 gal/in) straps 29 in. The last 2 in cannot be pumped. How many gallons can you still use?',
      formula: 'Accessible gal = (Strap − Bottoms) × tote factor',
      steps: [
        { label: 'Step 1 — Usable inches', detail: '29 − 2 = 27 in.' },
        { label: 'Step 2 — Convert', detail: '27 × 7.45 = 201.15 gal.' },
      ],
      answer: '201.15 gal accessible',
    },
    {
      id: 'chem-variance-swap',
      title: 'Stage variance, then a mid-stage gel tote swap',
      scenario:
        'A 2,000 bbl slickwater stage at 0.40 GPT starts at 30 in and ends at 25 in on a 330-gal tote. Later, a gel stage needs 200 gal: tote 1 starts at 10 in and swaps at 3.5 in; tote 2 starts at 58 in. Both gel totes are 12.33 gal/in. Find FR variance and tote-2 ending strap.',
      formula:
        'Needed = bbl × 0.042 × GPT. Used = Δstrap × factor. End strap = start − gallons used ÷ factor.',
      steps: [
        { label: 'Step 1 — FR needed', detail: '2,000 × 0.042 × 0.40 = 33.6 gal.' },
        { label: 'Step 2 — FR used', detail: '(30 − 25) × 7.45 = 37.25 gal.' },
        { label: 'Step 3 — Variance', detail: '37.25 − 33.6 = +3.65 gal (over design).' },
        { label: 'Step 4 — Gel from tote 1', detail: '(10 − 3.5) × 12.33 = 80.145 gal.' },
        { label: 'Step 5 — Gel still needed from tote 2', detail: '200 − 80.145 = 119.855 gal.' },
        { label: 'Step 6 — Tote 2 ending strap', detail: '119.855 ÷ 12.33 = 9.72 in. Then 58 − 9.72 = 48.28 in.' },
      ],
      answer: 'FR variance +3.65 gal; tote 2 should end near 48.3 in',
    },
    {
      id: 'chem-hcl-dilution',
      title: 'HCl dilution by mass balance (matches the Chem calculator)',
      scenario:
        'You have 1,000 gal of 28% HCl at 9.52 ppg and need 15% acid. How much water do you add, and what is the final dilute volume? Use the same mass-balance formula as Acid Dilution (HCL) in the Chem section.',
      formula:
        'Water (gal) = Raw vol × Raw density × (Raw% ÷ Target% − 1) ÷ 8.34. Dilute vol = Raw vol + Water.',
      steps: [
        { label: 'Step 1 — Raw acid mass', detail: '1,000 gal × 9.52 lb/gal = 9,520 lb of 28% acid.' },
        { label: 'Step 2 — Concentration ratio', detail: '28 ÷ 15 − 1 = 1.8666… − 1 = 0.8666…' },
        { label: 'Step 3 — Water mass equivalent', detail: '9,520 × 0.8666… = 8,250.666… lb of water-equivalent dilution demand.' },
        { label: 'Step 4 — Water gallons', detail: '8,250.666… ÷ 8.34 = 989.29 gal of water.' },
        { label: 'Step 5 — Final volume', detail: '1,000 + 989.29 = 1,989.29 gal of 15% acid.' },
      ],
      answer: 'Add 989.3 gal water; final volume 1,989.3 gal of 15% HCl',
    },
  ],
  troubleshooting: [
    {
      see: 'Chemical GPM is on setpoint but ending strap barely moved',
      cause: 'Air lock, closed tote valve, collapsed suction hose, or the pump is pulling from the wrong tote',
      action: 'Stop the additive, confirm valve lineup and prime, then re-strap before restarting.',
    },
    {
      see: 'GPT swings every time clean rate changes',
      cause: 'Chemical pump not tracking rate, or fine-adjust left from the last bucket test',
      action: 'Watch GPM vs BPM × 0.042 × GPT. Recheck calibration if the ratio is steady but offset.',
    },
    {
      see: 'Tote hits bottoms earlier than the design gallons',
      cause: 'Starting strap included unusable heel, wrong tote factor, or a mid-stage leak',
      action: 'Recompute accessible gallons with bottoms, then swap before the pump cavitates.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Always add acid to water',
      body: 'Pouring water into concentrated HCl can flash-boil and splash. Wear the acid PPE on the JSA, stage eyewash, and keep the dilution tank vented.',
    },
    {
      tone: 'amber',
      title: 'Never dry-prime an acid pump',
      body: 'A cavitating acid pump can spray concentrated acid from a loose fitting. Confirm prime and lineup before opening the discharge.',
    },
  ],
  calculatorLinks: [
    { label: 'Open Chem calculators', tab: 'chem' },
    { label: 'Tank Strap Lookup', tab: 'chem', toolId: 'chem__tank-strap-lookup' },
    { label: 'Acid Dilution (HCL)', tab: 'chem', toolId: 'chem__acid-dilution-hcl' },
    { label: 'GPT ↔ GPM Converter', tab: 'chem', toolId: 'chem__gpt-gpm-converter' },
  ],
  keywords:
    'chem tote strap bottoms gpt gpm variance swap prime air lock hcl dilution acid water mass balance',
};
