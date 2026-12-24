import type { FieldBulletin } from '../types';

const ACID_PPE =
  'Wear chemical splash goggles plus a face shield, acid-resistant gloves, a suit or apron, and boots. Follow the SDS and company SOP. Safety glasses alone are not enough around acid.';

const ACID_FIRST_AID =
  'If acid contacts skin or eyes, start flushing right away with plenty of clean, gentle, low-pressure water. Remove contaminated clothing while flushing. Get medical help and follow the SDS. Do not put baking soda or any other neutralizer on the body. HF first aid is different: follow the HF procedure and the SDS, including calcium gluconate when the procedure calls for it.';

export const ACID_STIM_GREEN: FieldBulletin = {
  id: 'acid-stim-green',
  section: 'acid-stim',
  level: 'green',
  topic: 'acid-stim',
  sectionLabel: 'Acid',
  title: 'Acid and Chemical Stimulation for New Hands',
  subtitle: 'What the acids do, how to stay out of them, and when to stop',
  readMinutes: 6,
  accent: '#065f46',
  accentSoft: '#d1fae5',
  tldr: [
    'Hydrochloric acid (HCl) dissolves carbonate rock and many scales. Hydrofluoric acid (HF) is used on sandstone and can kill even when the burn does not hurt at first.',
    'Always add acid to water. Never add water to acid.',
    'Flush acid off skin and eyes with water right away. Do not neutralize acid on the body. HF has its own first-aid procedure.',
  ],
  concepts: [
    'Acid jobs dissolve rock, scale, or damage so the well can flow. The common mineral acid is hydrochloric acid. Organic acids such as acetic and formic are weaker and are used where corrosion or chrome parts are a concern.',
    'HF mixtures are for sandstone damage. HF burns may not hurt at first and can be fatal. Calcium gluconate gel must be on location before anyone handles HF. Any exposure is a medical emergency.',
    'Acid on steel can make hydrogen gas. Tanks that have held acid can hold explosive vapor. No smoking, no sparks, and keep people back when lines are broken.',
    'Acid on sulfide scale can release hydrogen sulfide (H2S). H2S can knock a person down with little warning. Follow the H2S plan and monitors.',
    ACID_PPE,
    'Read the Safety Data Sheet (SDS) and the GHS label before you handle a chemical. Older jobs may still have a Material Safety Data Sheet (MSDS); use the current SDS.',
  ],
  examples: [
    {
      id: 'acid-g-water',
      title: 'Water first, then acid',
      scenario:
        'You are helping mix a dilute acid tank. The tank is empty. What goes in first?',
      formula: 'Add water first, then add concentrated acid to the water.',
      steps: [
        { label: 'Step 1 — Water', detail: 'Put the planned water volume in the tank first.' },
        { label: 'Step 2 — Acid', detail: 'Add the concentrated acid to the water, with agitation, per the mix procedure.' },
      ],
      answer: 'Water first, then acid. Never pour water into concentrated acid.',
    },
    {
      id: 'acid-g-flush',
      title: 'First aid clock',
      scenario: 'A splash of acid hits a glove and soaks through to the wrist. What is the first action?',
      formula: 'Flush with water, remove contaminated clothing while flushing, get medical help, follow the SDS.',
      steps: [
        { label: 'Step 1 — Flush', detail: 'Get to water immediately and flush with gentle flow. Do not wait to see if it stings.' },
        { label: 'Step 2 — Clothing and help', detail: 'Remove contaminated clothing while flushing. Do not apply soda or cream. Get medical help and follow the SDS.' },
      ],
      answer: 'Flush with water, remove contaminated clothing, get medical help, and follow the SDS.',
    },
  ],
  troubleshooting: [
    {
      see: 'A hose or union weeping during an acid job',
      cause: 'Loose iron, a cut seal, or leftover acid in the line',
      action: 'Stay clear, tell the supervisor, and do not hammer a pressurized union.',
    },
    {
      see: 'Rotten-egg odor or an H2S alarm',
      cause: 'Sour fluids or acid reacting with sulfide scale',
      action: 'Leave the area upwind, follow the H2S plan, and do not re-enter without clearance.',
    },
    {
      see: 'Someone says the HF splash “does not hurt”',
      cause: 'HF burns can be delayed',
      action: 'Treat it as a medical emergency. Start the HF first-aid procedure, including calcium gluconate when that procedure calls for it, and get medical help.',
    },
  ],
  safety: [
    { tone: 'red', title: 'Acid first aid', body: ACID_FIRST_AID },
    {
      tone: 'red',
      title: 'HF is a medical emergency',
      body: 'HF burns may not hurt at first and can be fatal. Calcium gluconate must be on location before HF is handled. Any exposure needs immediate medical care. Follow the HF procedure and the SDS. Do not use the generic acid flush steps in place of that procedure.',
    },
    {
      tone: 'red',
      title: 'Hydrogen and H2S',
      body: 'No smoking or sparks around acid tanks. Acid on sulfide scale can release H2S. Follow monitors, exclusion zones, and the SDS.',
    },
  ],
  calculatorLinks: [
    { label: 'Acid dilution (HCl)', tab: 'chem', toolId: 'chem__acid-dilution-hcl' },
    { label: 'Open Chem calculators', tab: 'chem' },
  ],
  keywords: 'acid green hat hcl hf safety flush sds hydrogen h2s ppe calcium gluconate',
};

export const ACID_STIM_EXPERIENCED: FieldBulletin = {
  id: 'acid-stim-experienced',
  section: 'acid-stim',
  level: 'experienced',
  topic: 'acid-stim',
  sectionLabel: 'Acid',
  title: 'Running Acid Jobs',
  subtitle: 'Matrix versus fracture acid, spotting math, scale types, and mix QC',
  readMinutes: 7,
  accent: '#065f46',
  accentSoft: '#d1fae5',
  tldr: [
    'Matrix acidizing stays below fracture pressure. Fracture acidizing creates or opens a crack and etches the faces.',
    'Spot acid with tubing capacity, then flush so live acid does not sit on the pipe.',
    'Identify the scale before you pick the acid. Iron sulfide plus HCl can make H2S.',
  ],
  concepts: [
    'HCl is the workhorse for limestone, dolomite, and acid-soluble scale. Strength is chosen for the job, not by habit. Dilute by mass balance with the Chem calculator, and always add acid to water.',
    'Corrosion inhibitors slow the attack on steel; they do not stop it. Temperature, time, acid type, and steel grade all matter. Mix inhibitor into the water before the concentrated acid, then agitate. Driving the transport is not mixing.',
    'Matrix treatments pump below fracture pressure to clean near-wellbore damage. Fracture acidizing uses rate and pressure to create a conductive etched fracture, usually in carbonates.',
    'Sandstone jobs often use an HCl preflush to remove carbonate, then an HF stage, then an overflush. Do not displace HF with potassium chloride or formation brine; sodium and potassium can drop damaging precipitates.',
    'Scale is water-soluble (salt), acid-soluble (carbonate, iron compounds), or acid-insoluble (many sulfates). Test or get a lab ID before you pump.',
    'Spotting to the end of the tubing is tubing capacity minus the acid volume. A balanced spot uses tubing plus annulus capacity so the acid column stands at the same height inside and outside the tubing, assuming equal fluid weights.',
  ],
  examples: [
    {
      id: 'acid-e-dilute',
      title: 'Dilute 32% HCl to 15% by mass balance',
      scenario:
        'You have 600 gal of 32% HCl at 9.67 lb/gal and need 15% acid. Use the same mass-balance formula as the Chem calculator.',
      formula:
        'Water (gal) = raw gal × raw density × (raw% ÷ target% − 1) ÷ 8.34. Final volume = raw + water.',
      steps: [
        { label: 'Step 1 — Raw mass', detail: '600 × 9.67 = 5,802 lb.' },
        { label: 'Step 2 — Water', detail: '5,802 × (32/15 − 1) ÷ 8.34 = 788.44 gal.' },
        { label: 'Step 3 — Final volume', detail: '600 + 788.44 = 1,388.44 gal of 15% acid.' },
      ],
      answer: 'Add 788.4 gal water; final volume 1,388.4 gal of 15% HCl',
    },
    {
      id: 'acid-e-spot',
      title: 'Spot acid to the end of the tubing',
      scenario:
        '2-7/8 in 6.5# tubing (0.2431 gal/ft) is 6,800 ft. Spot 220 gal of acid to the end of the tubing. How much flush is needed?',
      formula: 'Flush = tubing capacity − acid volume. Capacity = gal/ft × length.',
      steps: [
        { label: 'Step 1 — Tubing capacity', detail: '0.2431 × 6,800 = 1,653.08 gal.' },
        { label: 'Step 2 — Flush', detail: '1,653.08 − 220 = 1,433.08 gal.' },
      ],
      answer: '1,433 gal of flush to spot 220 gal at the end of the tubing',
    },
    {
      id: 'acid-e-scale',
      title: '15% HCl for a carbonate scale film',
      scenario:
        'A 2.875 in ID pipe has 0.25 in of calcium carbonate scale over 800 ft. Scale volume per foot is 0.0218 × thickness × (ID − thickness). For this planning example, treat the scale as pure calcite at 169 lb/ft³ and use 92 gal of 15% HCl per cubic foot. Confirm the real factor with the job design.',
      formula: 'V (ft³/ft) = 0.0218 × t × (ID − t). Acid gal = ft³ × gal per ft³.',
      steps: [
        { label: 'Step 1 — Volume per foot', detail: '0.0218 × 0.25 × (2.875 − 0.25) = 0.014306 ft³/ft.' },
        { label: 'Step 2 — Total scale', detail: '0.014306 × 800 = 11.445 ft³.' },
        { label: 'Step 3 — Acid', detail: '11.445 × 92 = 1,053 gal of 15% HCl as a planning volume.' },
      ],
      answer: 'About 11.45 ft³ of scale; about 1,053 gal of 15% HCl as a planning volume',
    },
  ],
  troubleshooting: [
    {
      see: 'Acid returns look spent but the well does not clean up',
      cause: 'Incomplete coverage, emulsion, or fines left in place',
      action: 'Check rates, diversion, and whether the flush actually cleared the tubing.',
    },
    {
      see: 'H2S alarm when acid hits the well',
      cause: 'Acid reacting with sulfide scale',
      action: 'Shut down per the H2S plan. Do not treat this as a normal acid smell.',
    },
    {
      see: 'Mix sample density does not match the planned percent',
      cause: 'Wrong water or acid volume, or the tank was not mixed',
      action: 'Stop, remeasure, and remix. Do not pump an unverified blend.',
    },
  ],
  safety: [
    { tone: 'red', title: 'Acid PPE and first aid', body: `${ACID_PPE} ${ACID_FIRST_AID}` },
    {
      tone: 'red',
      title: 'HF on sandstone jobs',
      body: 'Calcium gluconate must be on location before HF is handled. Any HF exposure is a medical emergency.',
    },
    {
      tone: 'amber',
      title: 'Pickle and returns',
      body: 'Tubing pickle and acid returns can carry iron, H2S, and live acid. Keep the SDS, eyewash, and exclusion zone in place until lines are flushed.',
    },
  ],
  calculatorLinks: [
    { label: 'Acid dilution (HCl)', tab: 'chem', toolId: 'chem__acid-dilution-hcl' },
    { label: 'HCl density converter', tab: 'chem', toolId: 'chem__hcl-density-converter' },
    { label: 'Wellbore capacity', tab: 'wellbore', toolId: 'wellbore__wellbore-capacity-multi-section' },
  ],
  keywords:
    'acid experienced matrix fracture spot flush scale hcl dilution inhibitor sandstone preflush h2s',
};

export const ACID_STIM_SEASONED: FieldBulletin = {
  id: 'acid-stim-seasoned',
  section: 'acid-stim',
  level: 'seasoned',
  topic: 'acid-stim',
  sectionLabel: 'Acid',
  title: 'Acid System Selection and Placement',
  subtitle: 'Carbonate versus sandstone systems, precipitation, diverters, and balanced spots',
  readMinutes: 7,
  accent: '#065f46',
  accentSoft: '#d1fae5',
  tldr: [
    'Pick the acid system from mineralogy, temperature, and the damage, not from a product nickname.',
    'HF can drop sodium, potassium, calcium, and aluminum precipitates if the preflush, mix water, or flush is wrong.',
    'A balanced spot needs equal fluid weights. An overflush pushes live acid and precipitates away from the wellbore.',
  ],
  concepts: [
    'Carbonate jobs may use straight HCl, gelled acid, emulsified acid, or foamed acid to slow leakoff and deepen live-acid penetration. Fracture conductivity comes from uneven etching, not from acid leaking into the rock.',
    'Sandstone HF jobs fail when carbonate is left in place, when mix water contains sodium or potassium, or when spent acid meets incompatible brine. Ammonium chloride brine is the usual compatible flush; confirm with the design.',
    'High-carbonate sandstones need enough HCl ahead of HF to strip carbonate, or aluminum and fluoride precipitates form. If you cannot remove the carbonate, do not pump HF.',
    'HCl-sensitive minerals such as some zeolites and chlorite can leave a silica gel. Organic-acid systems are used when HCl itself damages the rock.',
    'Diverters — ball sealers, graded particles, or viscous pills — send acid to the zones that are not taking fluid. Match solubility to the well: a water-soluble ball needs water to clean up; an oil-soluble ball needs oil.',
    'Iron dissolved by acid can precipitate as the acid spends and pH rises. Iron-control agents keep iron in solution. Spent acid left in the tubing still needs a flush.',
    'Paraffin and asphaltene can drop out when cold fluid or acid contacts crude. Emulsion and sludge tests with the actual crude belong in the design, not after the job.',
    'Acid can be mixed at a plant and shipped, or mixed on the fly. Either way, titrate or otherwise confirm strength before pumping. A job fails when the wrong acid hits the wrong damage, diversion never happens, or returns are not checked.',
  ],
  examples: [
    {
      id: 'acid-s-balance',
      title: 'Balanced acid spot',
      scenario:
        'Spot 220 gal of acid as a balanced column in 2-3/8 in 4.7# tubing (0.1624 gal/ft) inside 4.5 in 11.6# casing. Annulus capacity is 0.4227 gal/ft. Tubing is 6,500 ft. Assume equal fluid weights.',
      formula:
        'Height = gallons ÷ (tubing gal/ft + annulus gal/ft). Flush = (tubing length − height) × tubing gal/ft.',
      steps: [
        { label: 'Step 1 — Combined capacity', detail: '0.1624 + 0.4227 = 0.5851 gal/ft.' },
        { label: 'Step 2 — Acid height', detail: '220 ÷ 0.5851 = 376.0 ft.' },
        { label: 'Step 3 — Flush', detail: '6,500 − 376.0 = 6,124.0 ft. Then 6,124.0 × 0.1624 = 994.5 gal.' },
      ],
      answer: '376 ft balanced column; about 995 gal of flush',
    },
    {
      id: 'acid-s-overflush',
      title: 'Tubing, casing, and overflush',
      scenario:
        'Tubing is 6,400 ft of 2-7/8 in 6.5# (0.2431 gal/ft). Casing from tubing end to bottom perforation is 280 ft of 4.5 in 11.6# (0.6528 gal/ft). Overflush is 0.75 bbl per foot of a 90 ft perforated interval.',
      formula: 'Pump volume = tubing + casing below tubing + overflush.',
      steps: [
        { label: 'Step 1 — Tubing', detail: '0.2431 × 6,400 = 1,555.84 gal.' },
        { label: 'Step 2 — Casing', detail: '0.6528 × 280 = 182.78 gal.' },
        { label: 'Step 3 — Overflush', detail: '0.75 × 90 × 42 = 2,835 gal.' },
        { label: 'Step 4 — Total', detail: '1,555.84 + 182.78 + 2,835 = 4,573.62 gal.' },
      ],
      answer: '4,574 gal to flush and overflush this acid job',
    },
    {
      id: 'acid-s-preflush',
      title: 'HCl preflush volume from gallons per foot',
      scenario:
        'A sandstone interval is 40 ft thick. The design calls for 75 gal/ft of HCl preflush ahead of HF. Find preflush volume.',
      formula: 'Volume = gal/ft × interval thickness',
      steps: [
        { label: 'Step 1 — Multiply', detail: '75 × 40 = 3,000 gal.' },
        { label: 'Step 2 — Check the design', detail: 'This volume is only the preflush. The HF stage and the overflush are separate volumes on the procedure.' },
      ],
      answer: '3,000 gal of HCl preflush',
    },
  ],
  troubleshooting: [
    {
      see: 'Well damaged after an HF job that looked clean on paper',
      cause: 'Secondary precipitation from leftover carbonate, Na/K brine, or calcium in the mix water',
      action: 'Review preflush volume, mix water, and displacement fluid before the next well.',
    },
    {
      see: 'Balls seat but pressure does not rise',
      cause: 'Balls floating or falling because density and rate are wrong, or the perforations are washed out',
      action: 'Check ball density versus fluid density and keep rate high enough to carry the balls.',
    },
    {
      see: 'Emulsion in returns after acid',
      cause: 'No emulsion test, wrong surfactant, or spent acid mixed with crude',
      action: 'Stop and review the compatibility tests. Do not swap surfactants on the fly without a test.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'HF and incompatible flushes',
      body: 'HF exposure is a medical emergency. Do not displace HF with KCl or untreated produced water. Follow the design and the SDS.',
    },
    {
      tone: 'amber',
      title: 'Acid on sour scale',
      body: 'HCl on iron sulfide can release H2S in the wellbore or in a tank. Monitor, ventilate, and keep people off open tanks.',
    },
  ],
  calculatorLinks: [
    { label: 'Wellbore capacity', tab: 'wellbore', toolId: 'wellbore__wellbore-capacity-multi-section' },
    { label: 'Acid dilution (HCl)', tab: 'chem', toolId: 'chem__acid-dilution-hcl' },
    { label: 'Open Chem calculators', tab: 'chem' },
  ],
  keywords:
    'acid seasoned hf precipitation diverter balanced spot overflush sandstone carbonate iron control',
};
