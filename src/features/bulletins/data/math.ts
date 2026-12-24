import type { FieldBulletin } from '../types';

export const MATH_BULLETIN: FieldBulletin = {
  id: 'math',
  section: 'math',
  level: 'green',
  topic: 'math',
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
  concepts: [
    'Field math is unit discipline. A clean tank ticket in gallons, a flush in barrels, and a casing table in gal/ft only agree after you convert. Keep 1 bbl = 42 gal in your head, and write the unit on every line.',
    'A rectangular tank is length × width × height. Convert every side to the same unit first. Cubic inches become gallons by dividing by 231. Cubic feet become gallons by multiplying by 7.48.',
    'A circle’s area is π × (diameter ÷ 2)². Pipe, hose, and plunger math all start there. Cylinder volume is that area times length.',
    'The field shortcut for internal capacity is Volume (bbl) = ID² × 0.0009714 × Length (ft). The same relationship is ID² × Length ÷ 1,029.4. Use one form and stick with it so you do not mix constants mid-calculation.',
    'Casing capacity is usually taken from a capacity-factor table (gal/ft) for a given OD and weight, because wall thickness changes the ID. Multi-string wells are just the sum of each interval.',
    'If a well holds a known volume at a known depth, capacity factor (gal/ft) = (barrels × 42) ÷ depth. Match that factor to the casing table before you trust a flush.',
  ],
  examples: [
    {
      id: 'math-gal-bbl',
      title: 'Clean fluid: gallons to barrels',
      scenario:
        'The pit report shows 25,200 gallons of clean fluid ready for the pad. Convert that ticket to barrels before you compare it to the design.',
      formula: 'Volume (bbl) = gallons ÷ 42',
      steps: [
        { label: 'Step 1 — Write the conversion', detail: '1 barrel = 42 gallons, so barrels = gallons ÷ 42.' },
        { label: 'Step 2 — Plug in the ticket', detail: '25,200 gal ÷ 42 gal/bbl.' },
        { label: 'Step 3 — Divide', detail: '25,200 ÷ 42 = 600.' },
      ],
      answer: '600 bbl of clean fluid',
    },
    {
      id: 'math-tank-gal',
      title: 'Rectangular tank capacity',
      scenario:
        'A frac tank measures 10 ft wide, 22 ft long, and 12 ft high. Find the gallon capacity if the tank is filled to the roof line.',
      formula: 'Gallons = Length (ft) × Width (ft) × Height (ft) × 7.48',
      steps: [
        { label: 'Step 1 — Cubic feet', detail: '10 ft × 22 ft = 220 ft². Then 220 ft² × 12 ft = 2,640 ft³.' },
        { label: 'Step 2 — Convert to gallons', detail: '1 ft³ = 7.48 gal, so 2,640 × 7.48.' },
        { label: 'Step 3 — Multiply', detail: '2,640 × 7.48 = 19,747.2.' },
      ],
      answer: '19,747.2 gal',
    },
    {
      id: 'math-well-capacity',
      title: 'Single-string wellbore capacity',
      scenario:
        'A vertical well has a 5.00 in inner diameter and is 5,000 ft deep. Estimate barrel capacity with the field shortcut.',
      formula: 'Volume (bbl) = ID² × 0.0009714 × Depth (ft)',
      steps: [
        { label: 'Step 1 — Square the ID', detail: '5² = 25.' },
        { label: 'Step 2 — Apply the constant', detail: '25 × 0.0009714 = 0.024285 bbl/ft.' },
        { label: 'Step 3 — Multiply by depth', detail: '0.024285 × 5,000 = 121.425.' },
      ],
      answer: '121.4 bbl (report 121.425 bbl before rounding)',
    },
    {
      id: 'math-multi-cf',
      title: 'Two-string casing plus a capacity-factor check',
      scenario:
        'Casing is 7 in 23# from 0–400 ft (1.6535 gal/ft) and 4.5 in 11.6# from 400–7,500 ft (0.6528 gal/ft). After the job, a well holds 205 bbl at 13,470 ft. Find the gallons in the two-string well, then the capacity factor of the second well.',
      formula:
        'Gallons = Σ (capacity factor × interval length). Capacity factor (gal/ft) = (bbl × 42) ÷ depth.',
      steps: [
        {
          label: 'Step 1 — Top interval',
          detail: '1.6535 gal/ft × 400 ft = 661.4 gal.',
        },
        {
          label: 'Step 2 — Bottom interval',
          detail: 'Length = 7,500 − 400 = 7,100 ft. Then 0.6528 × 7,100 = 4,634.88 gal.',
        },
        {
          label: 'Step 3 — Add the strings',
          detail: '661.4 + 4,634.88 = 5,296.28 gal.',
        },
        {
          label: 'Step 4 — Back-calculate the second well',
          detail: '205 bbl × 42 = 8,610 gal. Then 8,610 ÷ 13,470 ft = 0.6392 gal/ft, which matches 4.5 in 12.75# casing.',
        },
      ],
      answer: '5,296.28 gal in the two-string well; 0.6392 gal/ft on the check well',
    },
  ],
  troubleshooting: [
    {
      see: 'Flush barrels on the ticket do not match the casing table',
      cause: 'Wrong weight/ID, missed a liner top, or surface iron left out of the total',
      action: 'Rebuild the string from the tally, add blender-to-wellhead iron, then recompute.',
    },
    {
      see: 'Tank gallons jump after a unit conversion',
      cause: 'Feet mixed with inches, or 231 in³/gal used on a cubic-foot volume',
      action: 'Convert every dimension to one unit, then apply 231 or 7.48 — never both.',
    },
    {
      see: 'Capacity factor back-calc lands between two casing sizes',
      cause: 'Depth is MD vs TVD mix-up, or the well is not full',
      action: 'Confirm the measured depth used for the fill, then match the nearest table factor.',
    },
  ],
  safety: [
    {
      tone: 'amber',
      title: 'Sanity-check every flush',
      body: 'A 10% capacity error is hundreds of gallons of sand left in the casing or pumped into the formation. Recalculate before you call flush complete.',
    },
    {
      tone: 'red',
      title: 'Do not invent an ID',
      body: 'Never assume a nominal OD is the inner diameter. Use the tally, the capacity-factor table, or a measured ID.',
    },
  ],
  calculatorLinks: [
    { label: 'Open Math calculators', tab: 'math' },
    { label: 'Wellbore capacity tools', tab: 'wellbore' },
  ],
  keywords:
    'math conversion 42 gal bbl tank pipe iron 0.0009714 capacity factor casing wellbore gallons cubic',
};
