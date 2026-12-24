import type { FieldBulletin } from '../types';

export const FRAC_FLUIDS_GREEN: FieldBulletin = {
  id: 'frac-fluids-green',
  section: 'frac-fluids',
  level: 'green',
  topic: 'frac-fluids',
  sectionLabel: 'Frac Fluids',
  title: 'Frac Fluids and Additives for New Hands',
  subtitle: 'What each additive family does, and how to handle it safely',
  readMinutes: 6,
  accent: '#3730a3',
  accentSoft: '#e0e7ff',
  tldr: [
    'Most land jobs today pump slickwater: water plus a friction reducer, often with high sand volumes.',
    'Gelled and crosslinked fluids are thicker and carry sand better. Breakers thin the fluid after the job.',
    'Read the SDS. Wear the PPE on the label. Biocides, oxidizers, methanol, and diesel each have their own hazards.',
  ],
  concepts: [
    'The treating fluid opens the fracture and carries proppant. Water is the usual base. Produced or recycled water is common and has to be checked for salt, iron, and bacteria.',
    'A friction reducer (FR) cuts pipe friction so the pumps can move more rate. A high-viscosity friction reducer (HVFR) also adds some sand-carrying ability.',
    'Guar and similar gelling agents thicken water. A crosslinker ties gel strands together and makes a much thicker fluid. A breaker later cuts that viscosity so the well can clean up.',
    'Clay-control salts or liquid clay stabilizers help keep formation clay from swelling. Fluid-loss additives slow leakoff into the rock. Surfactants help prevent emulsions and water blocks.',
    'Biocides kill bacteria that eat gel. They can also harm people. Use the SDS PPE, not a guess.',
    'Oxidizing breakers can intensify a fire. Keep them away from fuels, acids, and other incompatible chemicals.',
    'Methanol and hydrocarbon fluids are fire hazards. Methanol can burn with a flame that is hard to see.',
  ],
  examples: [
    {
      id: 'ff-g-fr',
      title: 'Friction-reducer gallons for a stage',
      scenario: 'A stage is 2,400 bbl of clean fluid. FR is set at 0.50 GPT. How many gallons of FR?',
      formula: 'Gallons = clean barrels × 0.042 × GPT',
      steps: [
        { label: 'Step 1 — Thousand gallons', detail: '2,400 × 0.042 = 100.8.' },
        { label: 'Step 2 — FR gallons', detail: '100.8 × 0.50 = 50.4 gal.' },
      ],
      answer: '50.4 gal of friction reducer',
    },
    {
      id: 'ff-g-sds',
      title: 'Where to look up PPE',
      scenario: 'A new tote of biocide arrives with a GHS label. Where do you find the required gloves and eye protection?',
      formula: 'Use the SDS and the label. Do not copy PPE from a different chemical.',
      steps: [
        { label: 'Step 1 — Label', detail: 'Read the signal word, pictograms, and hazard statements.' },
        { label: 'Step 2 — SDS', detail: 'Section 8 of the SDS lists exposure controls and PPE.' },
      ],
      answer: 'Use that product’s SDS and GHS label',
    },
  ],
  troubleshooting: [
    {
      see: 'Gel never gains viscosity',
      cause: 'Wrong pH, cold water, bacteria, or the gel never hydrated',
      action: 'Tell the blender operator and the supervisor. Do not add extra gel on your own.',
    },
    {
      see: 'A chemical tote is unlabeled',
      cause: 'The GHS label is missing or unreadable',
      action: 'Do not use it. Quarantine the tote and call the supervisor.',
    },
    {
      see: 'Oxidizer stored next to diesel or acid',
      cause: 'Incompatible chemicals were staged together',
      action: 'Separate them per the SDS and tell the supervisor.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Biocide PPE',
      body: 'Biocides can be toxic by skin contact or inhalation. Wear the gloves, goggles, face shield, and other PPE on the SDS. Latex exam gloves are not a substitute for the glove the SDS names.',
    },
    {
      tone: 'red',
      title: 'Oxidizers and fuels',
      body: 'Keep oxidizing breakers away from fuels, acids, and other incompatibles. Follow the SDS. An oxidizer can make a small fire much worse.',
    },
    {
      tone: 'amber',
      title: 'Methanol and hydrocarbons',
      body: 'Treat methanol, diesel, and gelled oil as fire hazards. Control ignition sources and wear flame-resistant clothing when the JSA requires it.',
    },
  ],
  calculatorLinks: [
    { label: 'GPT ↔ GPM', tab: 'chem', toolId: 'chem__gpt-gpm-converter' },
    { label: 'Rules of Four', tab: 'hydration', toolId: 'hydration__rules-of-four-converter' },
    { label: 'Open Chem calculators', tab: 'chem' },
  ],
  keywords: 'frac fluids green hat slickwater friction reducer gel breaker biocide sds methanol',
};

export const FRAC_FLUIDS_EXPERIENCED: FieldBulletin = {
  id: 'frac-fluids-experienced',
  section: 'frac-fluids',
  level: 'experienced',
  topic: 'frac-fluids',
  sectionLabel: 'Frac Fluids',
  title: 'QC and Troubleshooting Frac Fluids',
  subtitle: 'pH, crosslink, breaker timing, bucket tests, and produced-water checks',
  readMinutes: 7,
  accent: '#3730a3',
  accentSoft: '#e0e7ff',
  tldr: [
    'Borate crosslink wants alkaline pH. A low pH gel may never crosslink.',
    'Breaker timing has to match temperature. Too much breaker early drops sand; too little leaves gel in the pack.',
    'Bucket-test every additive that matters. A meter reading is not a substitute for a timed catch.',
  ],
  concepts: [
    'pH controls hydration, crosslink, clay behavior, and break. Measure it; do not assume the last well’s water is the same.',
    'Guar hydrates across a wider pH range than some cellulose gels. Cold water and high salt slow hydration.',
    'Crosslink depends on polymer, metal or borate type, pH, temperature, and shear. Delayed crosslinkers keep viscosity down in the pipe and build it in the fracture.',
    'Enzyme breakers work in a narrower temperature and pH window. Oxidizing breakers such as persulfates work hotter and become unstable at high temperature. Encapsulated breakers delay the release.',
    'A stabilizer can protect gel at high temperature. Some stabilizers fight oxidizing breakers. Do not mix concentrates of incompatible products.',
    'Produced water can carry salt, iron, bacteria, and oil. HVFRs are often chosen because they tolerate higher salt than older freshwater FRs. Still run the compatibility checks the design requires.',
    'Diesel in a frac fluid is not a casual choice. Underground injection of diesel fuels for hydraulic fracturing needs a UIC permit. Most current land jobs stay on water-based fluids.',
  ],
  examples: [
    {
      id: 'ff-e-bucket',
      title: 'Bucket-test GPM',
      scenario: 'You catch 1.50 gal of FR in 22 seconds. What is the actual GPM?',
      formula: 'GPM = gallons × 60 ÷ seconds',
      steps: [
        { label: 'Step 1 — Multiply', detail: '1.50 × 60 = 90.' },
        { label: 'Step 2 — Divide', detail: '90 ÷ 22 = 4.091 GPM.' },
      ],
      answer: '4.09 GPM',
    },
    {
      id: 'ff-e-gpt',
      title: 'GPT from that catch',
      scenario: 'The same 4.091 GPM is going into 78 BPM clean. What GPT is that?',
      formula: 'GPT = GPM ÷ (BPM × 0.042)',
      steps: [
        { label: 'Step 1 — Clean thousand-gal/min', detail: '78 × 0.042 = 3.276.' },
        { label: 'Step 2 — GPT', detail: '4.091 ÷ 3.276 = 1.249 GPT.' },
      ],
      answer: '1.25 GPT',
    },
    {
      id: 'ff-e-gel',
      title: 'Dry gel pounds for a 20 lb system',
      scenario: 'A 160 bbl tub will be gelled to 20 lb per thousand gallons. How many pounds of dry gel?',
      formula: 'Pounds = tub barrels × 0.042 × lb per thousand gallons',
      steps: [
        { label: 'Step 1 — Thousand gallons', detail: '160 × 0.042 = 6.72.' },
        { label: 'Step 2 — Pounds', detail: '6.72 × 20 = 134.4 lb.' },
      ],
      answer: '134.4 lb of dry gel',
    },
  ],
  troubleshooting: [
    {
      see: 'Crosslink never shows up at the wellhead sample',
      cause: 'pH out of range, wrong crosslinker rate, cold fluid, or a missed additive',
      action: 'Check pH, rates, and lineup. Do not keep pumping a fluid that will not carry sand.',
    },
    {
      see: 'Gel breaks in the tanks overnight',
      cause: 'Bacteria, leftover enzyme, or heat',
      action: 'Check biocide, tank cleanliness, and viscosity before the next stage.',
    },
    {
      see: 'FR bucket test disagrees with the meter',
      cause: 'Wrong K-factor, air, or a bad catch',
      action: 'Repeat the catch, then recalibrate. Do not “fix” a bad meter by changing GPT.',
    },
  ],
  safety: [
    {
      tone: 'amber',
      title: 'pH chemicals are corrosives',
      body: 'Caustic, acids, and buffers need the SDS PPE. Add chemicals in the order the mix procedure gives.',
    },
    {
      tone: 'red',
      title: 'Do not mix oxidizer concentrates with stabilizers or fuels',
      body: 'Keep incompatible concentrates apart. Follow the SDS for storage and spill response.',
    },
  ],
  calculatorLinks: [
    { label: 'Bucket test adjustments', tab: 'blender', toolId: 'blender__bucket-test-time-adjustments' },
    { label: 'LGA rate', tab: 'hydration', toolId: 'hydration__liquid-gel-automation-lga-rate' },
    { label: 'Open Hydration calculators', tab: 'hydration' },
  ],
  keywords: 'frac fluids experienced ph crosslink breaker bucket test produced water hvfr diesel uic',
};

export const FRAC_FLUIDS_SEASONED: FieldBulletin = {
  id: 'frac-fluids-seasoned',
  section: 'frac-fluids',
  level: 'seasoned',
  topic: 'frac-fluids',
  sectionLabel: 'Frac Fluids',
  title: 'Fluid System Selection',
  subtitle: 'Temperature, pH, breaker loading, fluid loss, compatibility, and residue',
  readMinutes: 7,
  accent: '#3730a3',
  accentSoft: '#e0e7ff',
  tldr: [
    'Pick the fluid from temperature, water quality, sand schedule, and the need for conductivity after the break.',
    'More breaker cleans the pack and can also drop viscosity too soon. Loading is a design tradeoff.',
    'Residue, unbroken gel, and incompatible produced water damage the well even when the pump chart looks fine.',
  ],
  concepts: [
    'Slickwater and HVFR fluids dominate many US land shale jobs because they place large sand volumes at high rate. They carry sand by rate more than by viscosity.',
    'Linear and crosslinked gels are used when the design needs more viscosity, more width, or better sand transport at lower rate. Temperature and pH decide which crosslinker family fits.',
    'Fluid loss controls fracture size. Too much leakoff shortens the fracture; too much residue from a fluid-loss additive can hurt conductivity.',
    'Breaker loading versus conductivity: enough breaker to clean the pack, not so much that the fluid dies before the sand is placed. Encapsulated breakers help put breaker in the fracture without killing the fluid in the pipe.',
    'Guar leaves more residue than derivatized guar or cellulose. Residue and filter cake are conductivity problems, not just viscosity problems.',
    'Compatibility means the fluid, the crude, the clay, and the produced water can meet without emulsion, sludge, or scale. Test live and spent fluids when the design calls for it.',
    'Foam and emulsion fluids cut water volume and help leakoff control. They bring their own rate, quality, and flowback rules.',
    'Viscoelastic surfactant fluids thicken without a polymer residue. They still need a compatibility check with the water and the crude. A field viscometer reading is a QC check, not a substitute for the lab design.',
    'Filter-cake cleanup volume can be estimated from proppant void space. A common planning form is about 3/7 of proppant pounds times absolute volume factor.',
  ],
  examples: [
    {
      id: 'ff-s-cake',
      title: 'Planning volume to treat a proppant pack',
      scenario:
        'A stage placed 80,000 lb of sand with AVF 0.0453 gal/lb. Estimate a pack-void treatment volume with the 3/7 planning factor.',
      formula: 'Volume (gal) ≈ 3/7 × proppant lb × AVF',
      steps: [
        { label: 'Step 1 — Proppant volume', detail: '80,000 × 0.0453 = 3,624 gal.' },
        { label: 'Step 2 — Void estimate', detail: '3/7 × 3,624 = 1,553 gal.' },
      ],
      answer: 'About 1,553 gal as a pack-void planning volume',
    },
    {
      id: 'ff-s-temp',
      title: 'Bottom-hole static temperature',
      scenario:
        'Surface temperature for the estimate is 80°F. Thermal gradient is 1.2°F per 100 ft. Mid-perf depth is 7,200 ft. Estimate BHST.',
      formula: 'BHST = surface temperature + (gradient ÷ 100) × depth',
      steps: [
        { label: 'Step 1 — Temperature rise', detail: '1.2 × 7,200 / 100 = 86.4°F.' },
        { label: 'Step 2 — BHST', detail: '80 + 86.4 = 166.4°F.' },
      ],
      answer: '166.4°F estimated BHST',
    },
    {
      id: 'ff-s-breaker',
      title: 'Breaker gallons from a GPT setpoint',
      scenario: 'Clean volume is 3,200 bbl. Breaker is designed at 0.40 GPT on the fly.',
      formula: 'Gallons = bbl × 0.042 × GPT',
      steps: [
        { label: 'Step 1 — Thousand gallons', detail: '3,200 × 0.042 = 134.4.' },
        { label: 'Step 2 — Breaker', detail: '134.4 × 0.40 = 53.76 gal.' },
      ],
      answer: '53.76 gal of breaker',
    },
  ],
  troubleshooting: [
    {
      see: 'High treating pressure on a slickwater stage with produced water',
      cause: 'FR not inverted, salt killing friction reduction, or iron/oil in the water',
      action: 'Check water quality and FR hydration. Do not assume freshwater FR performance.',
    },
    {
      see: 'Good pump chart, poor production',
      cause: 'Residue, unbroken gel, or fluid-loss additive left in the pack',
      action: 'Review breaker, shut-in, and cleanup. Conductivity is a fluid problem as well as a sand problem.',
    },
    {
      see: 'Crosslinked fluid dies early on a hot well',
      cause: 'Breaker too aggressive, stabilizer missing, or temperature higher than the design',
      action: 'Compare BHST, breaker type, and stabilizer with the design before the next stage.',
    },
  ],
  safety: [
    {
      tone: 'amber',
      title: 'Diesel and hydrocarbon fluids',
      body: 'If a design still uses diesel or gelled oil, treat it as a fire hazard and confirm the UIC / permit status before pumping. Most current land work is water-based.',
    },
    {
      tone: 'red',
      title: 'Do not swap fluid systems on the fly',
      body: 'A last-minute change in FR, gel, or water source can drop sand or damage the well. Get the design change from the treater.',
    },
  ],
  calculatorLinks: [
    { label: 'Rules of Four', tab: 'hydration', toolId: 'hydration__rules-of-four-converter' },
    { label: 'AVF / yield', tab: 'sand', toolId: 'sand__avf-cfr-yield-slurry-density' },
    { label: 'Open Hydration calculators', tab: 'hydration' },
  ],
  keywords:
    'frac fluids seasoned slickwater hvfr produced water breaker residue fluid loss temperature compatibility',
};
