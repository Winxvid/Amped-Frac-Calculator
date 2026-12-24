import type { FieldBulletin } from '../types';

export const PROPPANTS_GREEN: FieldBulletin = {
  id: 'proppants-green',
  section: 'proppants',
  level: 'green',
  topic: 'proppants',
  sectionLabel: 'Proppants',
  title: 'Proppants for New Hands',
  subtitle: 'What proppant does, the main types, and silica dust',
  readMinutes: 5,
  accent: '#92400e',
  accentSoft: '#fef3c7',
  tldr: [
    'Proppant holds the fracture open after the pumps stop so oil and gas can flow to the well.',
    'Common types are sand, resin-coated sand, and manufactured ceramic. Mesh size is on the ticket.',
    'Sand dust can carry respirable crystalline silica. Stay upwind and follow the silica plan.',
  ],
  concepts: [
    'Without proppant, many fractures close and lose flow capacity. The proppant pack is the highway from the rock to the wellbore.',
    'Sand is the most common proppant on US land jobs. Regional sand and finer mesh sizes such as 40/70 and 100 mesh are widely used, especially with slickwater. Northern white sand is still used where the design calls for it.',
    'Resin-coated sand has a coating that can help the grains stick or resist crush. Ceramic proppant is manufactured and is used where stress is high.',
    'Mesh numbers describe grain size. 20/40 is coarser than 40/70. Finer sand is easier to carry in thin fluid and can enter narrower cracks.',
    'Sand arrives by truck and is moved with sand screws, belts, or boxes into the blender. Stay clear of belts, augers, and dump points.',
    'OSHA’s respirable crystalline silica limit is 50 µg/m³ as an 8-hour average, with an action level of 25 µg/m³. Dust from sand movers, belts, and blender hoppers is the usual source.',
  ],
  examples: [
    {
      id: 'prop-g-pounds',
      title: 'Sand pounds for a constant cut',
      scenario: 'A stage is 1,800 bbl of clean fluid at 1.5 lb of sand per gallon of clean fluid. How many pounds of sand?',
      formula: 'Pounds = clean barrels × 42 × PPA',
      steps: [
        { label: 'Step 1 — Clean gallons', detail: '1,800 × 42 = 75,600 gal.' },
        { label: 'Step 2 — Pounds', detail: '75,600 × 1.5 = 113,400 lb.' },
      ],
      answer: '113,400 lb of proppant',
    },
    {
      id: 'prop-g-mesh',
      title: 'Which sand is finer?',
      scenario: 'The ticket lists 40/70 sand for the pad and 100 mesh for a later cut. Which one is finer?',
      formula: 'A higher mesh number means a smaller opening and finer sand.',
      steps: [
        { label: 'Step 1 — Compare', detail: '100 mesh is finer than 40/70. 40/70 is finer than 20/40.' },
        { label: 'Step 2 — Why it matters', detail: 'Finer sand is easier to carry in thin fluid. Confirm the mesh on the ticket before the sand goes to the blender.' },
      ],
      answer: '100 mesh is the finer sand',
    },
  ],
  troubleshooting: [
    {
      see: 'Visible dust at the sand belt or blender hopper',
      cause: 'Open transfer points, wind, or a missing dust control',
      action: 'Stay upwind, keep people out of the dust, and tell the supervisor.',
    },
    {
      see: 'Wrong sand on the ticket versus the box',
      cause: 'A delivery mix-up or a leftover load',
      action: 'Stop and confirm mesh and type before the sand goes to the blender.',
    },
    {
      see: 'Wet or frozen sand bridging in the hopper',
      cause: 'Moisture, ice, or a rat-hole in the sand',
      action: 'Do not climb into a sand bin. Report the bridge and follow the SOP.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Silica dust',
      body: 'Respirable crystalline silica causes silicosis, lung cancer, and other disease. Use the engineering controls on the exposure plan. Wear the required respirator. Do not dry-sweep sand dust.',
    },
    {
      tone: 'amber',
      title: 'Sand equipment',
      body: 'Stay clear of belts, screws, and dump hatches. Never enter a sand mover or bin.',
    },
  ],
  calculatorLinks: [
    { label: 'Sand needed', tab: 'sand', toolId: 'sand__sand-needed-clean-volume' },
    { label: 'Open Sand calculators', tab: 'sand' },
  ],
  keywords: 'proppant green hat sand mesh ceramic resin silica dust 100 mesh regional',
};

export const PROPPANTS_EXPERIENCED: FieldBulletin = {
  id: 'proppants-experienced',
  section: 'proppants',
  level: 'experienced',
  topic: 'proppants',
  sectionLabel: 'Proppants',
  title: 'Proppant QC and Delivery',
  subtitle: 'Sampling, mesh checks, slurry yield, and sand-system inspection',
  readMinutes: 6,
  accent: '#92400e',
  accentSoft: '#fef3c7',
  tldr: [
    'Current proppant tests follow API Standard 19C, which replaced the older API RP 56 / 58 / 60 practices.',
    'Sample from a flowing stream, not from the top of a pile.',
    'If design sand and actual sand disagree, fix the delivery calibration before the next stage.',
  ],
  concepts: [
    'API Standard 19C (aligned with ISO 13503-2) is the current measurement standard for frac and gravel-pack proppants. It covers sieve analysis, shape, acid solubility, turbidity, density, crush, and loss on ignition for resin-coated products.',
    'A useful field check is still mesh, dust, moisture, and whether the load matches the ticket. Lab crush and conductivity numbers belong to the design, not to a guess on location.',
    'Absolute volume factor uses specific gravity. The Sand calculators use AVF = 1 ÷ (SG × 8.33). Slurry yield = 1 + PPA × AVF.',
    'Sand screws, belts, and boxes all have to deliver the pounds the blender is calling for. Recalibrate pounds per revolution when sand type or moisture changes.',
    'Finer sand and higher stage volumes mean more dust and more transfer time. Silica controls have to keep up with the sand rate.',
    'Do not mix leftover sand of unknown mesh into a designed stage.',
  ],
  examples: [
    {
      id: 'prop-e-yield',
      title: 'Slurry yield at 2.0 PPA',
      scenario: 'Natural sand SG is 2.65. Concentration is 2.0 PPA. Find AVF and yield with 8.33 lb/gal water.',
      formula: 'AVF = 1 ÷ (SG × 8.33). Yield = PPA × AVF + 1.',
      steps: [
        { label: 'Step 1 — AVF', detail: '2.65 × 8.33 = 22.0745. AVF = 0.045301 gal/lb.' },
        { label: 'Step 2 — Yield', detail: '2.0 × 0.045301 + 1 = 1.090602.' },
      ],
      answer: 'AVF 0.0453 gal/lb; yield 1.091 gal slurry per gal clean',
    },
    {
      id: 'prop-e-rate',
      title: 'Clean rate from slurry at 2.0 PPA',
      scenario: 'Slurry rate is 80 BPM on the same 2.0 PPA sand. Find clean rate.',
      formula: 'Clean rate = slurry rate ÷ yield',
      steps: [
        { label: 'Step 1 — Yield', detail: 'Yield = 1.090602 from the previous example.' },
        { label: 'Step 2 — Clean rate', detail: '80 ÷ 1.090602 = 73.35 BPM.' },
      ],
      answer: '73.35 BPM clean at 80 BPM slurry and 2.0 PPA',
    },
    {
      id: 'prop-e-ppr',
      title: 'Screw RPM for a 1.25 PPA cut',
      scenario: 'Clean rate is 70 BPM, PPA is 1.25, and the screw is calibrated at 38 lb/rev.',
      formula: 'RPM = (BPM × 42 × PPA) ÷ lb/rev',
      steps: [
        { label: 'Step 1 — lb/min', detail: '70 × 42 × 1.25 = 3,675 lb/min.' },
        { label: 'Step 2 — RPM', detail: '3,675 ÷ 38 = 96.71 RPM.' },
      ],
      answer: '96.7 RPM total screw speed',
    },
  ],
  troubleshooting: [
    {
      see: 'Sieve sample looks dusty or off-mesh',
      cause: 'Poor sample, crushed sand, or the wrong load',
      action: 'Resample from a flowing stream and hold the load until QC clears it.',
    },
    {
      see: 'Densometer PPA lags the screw command',
      cause: 'Calibration drift, bridging, or wet sand',
      action: 'Check the tub and the lb/rev. Do not just raise RPM into a bridge.',
    },
    {
      see: 'Stage sand long versus design',
      cause: 'PPR error, a late cut, or sand left in the wellbore',
      action: 'Reconcile pounds, then correct calibration only if the screws over-delivered.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Silica exposure plan',
      body: 'Engineering controls are required to keep exposures at or below the PEL where feasible. Respirators supplement those controls. Follow the written silica plan.',
    },
    {
      tone: 'amber',
      title: 'Sample from a flowing stream',
      body: 'A scoop from the top of a pile is not a representative sample. Use the sampling method in the QC procedure.',
    },
  ],
  calculatorLinks: [
    { label: 'AVF / yield', tab: 'sand', toolId: 'sand__avf-cfr-yield-slurry-density' },
    { label: 'PPR recalibration', tab: 'sand', toolId: 'sand__ppr-recalibration-post-stage-adjustment' },
    { label: 'Open Sand calculators', tab: 'sand' },
  ],
  keywords: 'proppant experienced api 19c sieve qc ppr belt box sand yield slurry silica',
};

export const PROPPANTS_SEASONED: FieldBulletin = {
  id: 'proppants-seasoned',
  section: 'proppants',
  level: 'seasoned',
  topic: 'proppants',
  sectionLabel: 'Proppants',
  title: 'Proppant Conductivity and Pack Damage',
  subtitle: 'Stress, embedment, crush, fines, gel residue, and mesh selection',
  readMinutes: 7,
  accent: '#92400e',
  accentSoft: '#fef3c7',
  tldr: [
    'Fracture flow capacity is pack permeability times propped width. Stress, crush, and embedment all cut that product.',
    'Fines, unbroken gel, and filter cake can destroy conductivity even when the sand itself is strong enough.',
    'Mesh and type are design choices: finer sand carries farther in thin fluid; coarser or stronger proppant holds conductivity at higher stress.',
  ],
  concepts: [
    'Conductivity (md-ft) is the pack’s ability to flow fluid. Lab tests at closure stress are the comparison tool. A sand that looks clean in a bottle can still crush or embed downhole.',
    'If the rock is soft and the grain is strong, grains embed and the fracture loses width. If the rock is hard and stress is high, grains crush and fines fill the pack.',
    'A partial monolayer can lose almost all conductivity if grains embed. A multilayer pack loses the outer layer to embedment and keeps a thinner effective width.',
    'Formation fines and crushed proppant plug pore throats. Unbroken gel and polymer residue can cut retained conductivity sharply. Breaker performance is part of proppant performance.',
    '100 mesh and regional sands are common in slickwater designs because they travel farther and cost less to deliver. They usually show lower lab conductivity than coarser northern white at the same stress. The design has to accept that tradeoff.',
    'High proppant volumes and concentrations on modern pads raise both conductivity opportunity and silica and logistics risk. Delivery method (screws, belts, boxes) has to match the rate.',
    'Resin coating can reduce flowback and change pack strength. It is not a substitute for matching stress and conductivity.',
  ],
  examples: [
    {
      id: 'prop-s-width',
      title: 'Flow capacity from permeability and width',
      scenario:
        'A lab reports 80 darcies pack permeability. Propped width is 0.20 in. Find conductivity in md-ft. Convert width to feet first.',
      formula: 'Conductivity (md-ft) = permeability (md) × width (ft). 1 darcy = 1,000 md.',
      steps: [
        { label: 'Step 1 — Permeability', detail: '80 darcies = 80,000 md.' },
        { label: 'Step 2 — Width', detail: '0.20 in ÷ 12 = 0.01667 ft.' },
        { label: 'Step 3 — Conductivity', detail: '80,000 × 0.01667 = 1,333 md-ft.' },
      ],
      answer: 'About 1,333 md-ft',
    },
    {
      id: 'prop-s-embed',
      title: 'Width left after embedment',
      scenario:
        'A multilayer pack is 0.24 in wide. Closure embeds 0.03 in into each face. What effective width remains?',
      formula: 'Effective width = original width − embedment on both faces',
      steps: [
        { label: 'Step 1 — Total embedment', detail: '0.03 × 2 = 0.06 in.' },
        { label: 'Step 2 — Remaining width', detail: '0.24 − 0.06 = 0.18 in.' },
      ],
      answer: '0.18 in effective width after embedment',
    },
    {
      id: 'prop-s-residue',
      title: 'Conductivity left after gel damage',
      scenario:
        'Undamaged conductivity is 1,200 md-ft. Gel residue leaves 35% of that conductivity. What remains?',
      formula: 'Retained = undamaged × retained fraction',
      steps: [
        { label: 'Step 1 — Multiply', detail: '1,200 × 0.35 = 420 md-ft.' },
        { label: 'Step 2 — What it means', detail: 'The pack lost 780 md-ft even though the sand itself did not change. Breaker and cleanup are part of conductivity.' },
      ],
      answer: '420 md-ft retained if only 35% survives gel damage',
    },
  ],
  troubleshooting: [
    {
      see: 'Good sand QC but poor well cleanup',
      cause: 'Gel residue, unbroken gel, or fines in the pack',
      action: 'Review breaker loading, shut-in, and flowback. Conductivity is not only a crush problem.',
    },
    {
      see: 'Rapid production decline after a high-stress well',
      cause: 'Crush, embedment, or fines plugging',
      action: 'Compare the design stress to the proppant’s tested conductivity, not just to a mesh name.',
    },
    {
      see: 'Screen-out when switching to coarser sand',
      cause: 'Width, rate, or fluid cannot carry the larger grains',
      action: 'Check rate, viscosity, and perforation size before forcing a coarser cut.',
    },
  ],
  safety: [
    {
      tone: 'amber',
      title: 'High sand rates raise dust and line wear',
      body: 'More tons per stage means more transfer dust and more erosion in iron. Keep silica controls and iron inspections matched to the sand volume.',
    },
    {
      tone: 'red',
      title: 'Do not enter sand equipment',
      body: ' Bridging and engulfment kill. Use the SOP for clearing a bin or screw. Never climb in.',
    },
  ],
  calculatorLinks: [
    { label: 'Proppant left in wellbore', tab: 'wellbore', toolId: 'wellbore__proppant-left-in-wellbore' },
    { label: 'AVF / yield', tab: 'sand', toolId: 'sand__avf-cfr-yield-slurry-density' },
    { label: 'Open Sand calculators', tab: 'sand' },
  ],
  keywords:
    'proppant seasoned conductivity stress embedment crush fines gel residue 100 mesh regional sand',
};
