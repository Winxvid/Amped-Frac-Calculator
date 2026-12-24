import type { FieldBulletin } from '../types';

export const N2_FOAM_GREEN: FieldBulletin = {
  id: 'n2-foam-green',
  section: 'n2-foam',
  level: 'green',
  topic: 'n2-foam',
  sectionLabel: 'N2 / CO2',
  title: 'Nitrogen, CO2, and Foam for New Hands',
  subtitle: 'What the gases are, cryogenic burns, and why you never trap the liquid',
  readMinutes: 6,
  accent: '#155e75',
  accentSoft: '#cffafe',
  tldr: [
    'Nitrogen and CO2 arrive as very cold liquids. A splash can freeze skin and eyes.',
    'A trapped pocket of cryogenic liquid can turn into a huge volume of gas and burst the line.',
    'Nitrogen and CO2 can displace air. Low spots, pits, and tanks can become oxygen-deficient.',
  ],
  concepts: [
    'Nitrogen (N2) is an inert gas. It does not burn, but it can push oxygen out of a space. Breathing air needs enough oxygen; a nitrogen cloud can knock a person down with little warning.',
    'Carbon dioxide (CO2) is also an asphyxiant and is heavier than air, so it collects in low places. CO2 can also form dry ice plugs when it expands and cools.',
    'Cryogenic means extremely cold. Liquid nitrogen and liquid CO2 can freeze skin on contact. Wear the cryogenic gloves, face shield, and clothing the SOP requires.',
    'If cryogenic liquid hits skin or eyes, thaw the area with lukewarm water. Do not rub, and do not use hot water. Get medical help.',
    'A closed valve on both ends of a line can trap liquid. As the liquid warms, pressure climbs. Every section of cryogenic line needs a relief path.',
    'Foam is gas mixed with liquid and a foamer. Foam quality is the percent of the foam that is gas. Higher quality means less liquid in the same foam volume.',
  ],
  examples: [
    {
      id: 'n2-g-quality',
      title: 'What 70 quality means',
      scenario: 'A foam job is called 70 quality. What fraction of the foam volume is gas, and what fraction is liquid?',
      formula: 'Quality = gas volume ÷ foam volume. Liquid fraction = 1 − quality.',
      steps: [
        { label: 'Step 1 — Gas', detail: '70 quality means 70% gas.' },
        { label: 'Step 2 — Liquid', detail: '100% − 70% = 30% liquid.' },
      ],
      answer: '70% gas and 30% liquid by volume at the stated pressure and temperature',
    },
    {
      id: 'n2-g-burn',
      title: 'Cryogenic splash first aid',
      scenario: 'Liquid nitrogen splashes a worker’s forearm. What is the first aid?',
      formula: 'Thaw with lukewarm water. Do not rub. Get medical help.',
      steps: [
        { label: 'Step 1 — Water', detail: 'Flush or soak with lukewarm water. Do not use hot water.' },
        { label: 'Step 2 — Clothing', detail: 'Remove clothing that is not frozen to the skin. Do not rub the burn.' },
      ],
      answer: 'Lukewarm water, no rubbing, medical help',
    },
  ],
  troubleshooting: [
    {
      see: 'White vapor cloud at a fitting',
      cause: 'A leak of cold gas or liquid',
      action: 'Stay upwind and uphill of CO2. Do not walk into the cloud. Tell the supervisor.',
    },
    {
      see: 'A line between two closed valves starting to frost and sweat',
      cause: 'Trapped cryogenic liquid warming up',
      action: 'Clear the area. Do not open a valve blindly. Follow the cryogenic SOP.',
    },
    {
      see: 'Someone feeling dizzy near a pit or tank after a nitrogen job',
      cause: 'Possible oxygen deficiency',
      action: 'Get people out, do not enter to rescue without supplied air and a plan, and call for help.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Asphyxiation',
      body: 'Nitrogen and CO2 can displace oxygen. Do not enter a pit, tank, or low spot after a gas job without the confined-space and atmospheric checks in the SOP. Rescue needs supplied air.',
    },
    {
      tone: 'red',
      title: 'Trapped liquid',
      body: 'Never close both ends of a cryogenic line without a relief path. Expanding liquid can burst the pipe.',
    },
    {
      tone: 'amber',
      title: 'Cryogenic PPE and first aid',
      body: 'Wear cryogenic gloves, face shield, and the clothing on the JSA. For a burn, use lukewarm water, do not rub, and get medical help.',
    },
  ],
  calculatorLinks: [
    { label: 'Open Wellbore calculators', tab: 'wellbore' },
    { label: 'Open HP calculators', tab: 'hp' },
  ],
  keywords: 'n2 co2 foam green hat cryogenic asphyxiation quality burn lukewarm water trapped liquid',
};

export const N2_FOAM_EXPERIENCED: FieldBulletin = {
  id: 'n2-foam-experienced',
  section: 'n2-foam',
  level: 'experienced',
  topic: 'n2-foam',
  sectionLabel: 'N2 / CO2',
  title: 'Pumping Nitrogen, CO2, and Foam',
  subtitle: 'Foam quality, gas rates, cooldown, and flowback rules',
  readMinutes: 7,
  accent: '#155e75',
  accentSoft: '#cffafe',
  tldr: [
    'Foam rate = liquid rate ÷ (1 − quality). Gas volume = foam volume × quality.',
    'Sand per gallon of foam is lower than sand per gallon of liquid at the same PPA on the liquid.',
    'Do not flow back energized fluid through rubber hose. Use rigid iron and the flowback SOP.',
  ],
  concepts: [
    'Foam quality is usually stated at a pressure and temperature. Quality at the wellhead is not the same as quality at the perforations because gas compresses.',
    'If liquid rate and quality are known, foam rate = liquid rate ÷ (1 − quality). Nitrogen or CO2 rate is then foam rate minus liquid rate.',
    'PPA on the foam is PPA on the liquid times (1 − quality), if sand is added only to the liquid phase.',
    'Cooldown of the cryogenic pump and lines comes before the job. Frost, leaks, and a stable pump temperature are part of the pre-job check.',
    'CO2 can form dry ice when pressure drops. A plugged line or choke is a CO2 hazard as well as a rate problem.',
    'Energized returns can surge. Flow back through rigid iron, not rubber hose. Keep people out of the line of fire.',
    'Gas-energized jobs still need the same iron ratings, restraints, and exclusion zone as a conventional frac.',
  ],
  examples: [
    {
      id: 'n2-e-foam-rate',
      title: 'Foam rate at 80 quality',
      scenario: 'Liquid rate is 12 BPM and foam quality is 80%. Find foam rate and gas rate at that quality.',
      formula: 'Foam rate = liquid rate ÷ (1 − quality). Gas rate = foam rate − liquid rate.',
      steps: [
        { label: 'Step 1 — Foam rate', detail: '1 − 0.80 = 0.20. Then 12 ÷ 0.20 = 60 BPM foam.' },
        { label: 'Step 2 — Gas rate', detail: '60 − 12 = 48 BPM of gas at that quality.' },
      ],
      answer: '60 BPM foam; 48 BPM gas at 80 quality',
    },
    {
      id: 'n2-e-ppa',
      title: 'PPA on the foam',
      scenario: 'Sand is added at 2.0 PPA on the liquid. Foam quality is 70%. What is PPA on the foam?',
      formula: 'PPA on foam = PPA on liquid × (1 − quality)',
      steps: [
        { label: 'Step 1 — Liquid fraction', detail: '1 − 0.70 = 0.30.' },
        { label: 'Step 2 — Foam PPA', detail: '2.0 × 0.30 = 0.60 PPA on the foam.' },
      ],
      answer: '0.60 PPA on the foam',
    },
    {
      id: 'n2-e-volume',
      title: 'Foam volume from 120 bbl of liquid at 80 quality',
      scenario: '120 bbl of liquid is foamed to 80 quality. Find foam volume and gas volume at that quality.',
      formula: 'Foam volume = liquid volume ÷ (1 − quality). Gas volume = foam × quality.',
      steps: [
        { label: 'Step 1 — Foam', detail: '120 ÷ 0.20 = 600 bbl foam.' },
        { label: 'Step 2 — Gas', detail: '600 × 0.80 = 480 bbl gas at that quality.' },
      ],
      answer: '600 bbl foam; 480 bbl gas at 80 quality',
    },
  ],
  troubleshooting: [
    {
      see: 'Foam quality swinging',
      cause: 'Liquid rate or gas rate drifting, or a foamer problem',
      action: 'Hold one rate steady, check the other, and confirm foamer delivery.',
    },
    {
      see: 'CO2 pump icing or losing prime',
      cause: 'Cooldown incomplete, vapor lock, or a supply problem',
      action: 'Follow the CO2 unit procedure. Do not force a pump that is not cooled down.',
    },
    {
      see: 'Flowback hose jumping',
      cause: 'Energized fluid in a hose that should not be in that service',
      action: 'Shut in per the SOP. Flow back through rigid iron.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'No rubber hose on energized flowback',
      body: 'Gas-cut returns can surge and whip hose. Use rigid iron, restraints, and the flowback exclusion zone.',
    },
    {
      tone: 'amber',
      title: 'CO2 dry ice plugs',
      body: 'A sudden pressure drop can freeze CO2 into a plug. Treat a plugged CO2 line as pressurized until it is proven otherwise.',
    },
  ],
  calculatorLinks: [
    { label: 'Open HP calculators', tab: 'hp' },
    { label: 'Iron rate limit', tab: 'hp', toolId: 'hp__iron-rate-limit-max-pressure' },
  ],
  keywords: 'n2 co2 foam experienced quality foam rate ppa cooldown flowback rigid iron dry ice',
};

export const N2_FOAM_SEASONED: FieldBulletin = {
  id: 'n2-foam-seasoned',
  section: 'n2-foam',
  level: 'seasoned',
  topic: 'n2-foam',
  sectionLabel: 'N2 / CO2',
  title: 'Energized Fluid Design and Well Control',
  subtitle: 'Hydrostatic of foam, gas volumes, cooldown, and energized flowback',
  readMinutes: 7,
  accent: '#155e75',
  accentSoft: '#cffafe',
  tldr: [
    'Foam hydrostatic is much lower than the liquid hydrostatic because gas takes up volume.',
    'Nitrogen volume depends on pressure and temperature. Use the gas tables or the job model. Do not invent a standard-cubic-foot factor on the deck.',
    'Energized wells can unload suddenly. Flowback design, chokes, and iron matter as much as the pump schedule.',
  ],
  concepts: [
    'A 70 quality foam is about 30% liquid, so its density and hydrostatic head are far below the base liquid. Surface pressure and BHP calculations have to use the foam, not the water.',
    'Nitrogen volume depends on pressure and temperature. A simple scf-per-barrel factor is only a planning estimate. Use the gas tables or the job model for the real rate.',
    'CO2 is denser and more soluble than nitrogen. It can help hydrostatic and can also create more severe cold and plug hazards.',
    'Cooldown volume is the liquid needed to bring the pump and lines to operating temperature before the job. Skipping cooldown wastes gas and can damage equipment.',
    'After the job, energized fluid in the wellbore can flow back at high rate. Choke size, iron, and the exclusion zone have to be ready before the well is opened.',
    'Do not use rubber hose on energized flowback. Debris, plugs, and gas slugs make hose a poor choice.',
    'Low spots around the wellhead and tanks can hold nitrogen or CO2 after the job. Atmospheric checks still apply after the pumps stop.',
  ],
  examples: [
    {
      id: 'n2-s-hydro',
      title: 'Approximate foam hydrostatic',
      scenario:
        'Base liquid is 8.40 lb/gal. Foam quality is 70%, so liquid fraction is 0.30. Ignore gas density and estimate foam density and hydrostatic at 6,000 ft TVD.',
      formula: 'Foam density ≈ liquid density × (1 − quality). Hydrostatic = density × TVD × 0.05195.',
      steps: [
        { label: 'Step 1 — Foam density', detail: '8.40 × 0.30 = 2.52 lb/gal.' },
        { label: 'Step 2 — Hydrostatic', detail: '2.52 × 6,000 × 0.05195 = 785.5 psi.' },
      ],
      answer: 'About 2.52 lb/gal and 786 psi hydrostatic, ignoring gas density',
    },
    {
      id: 'n2-s-gas-vol',
      title: 'Gas volume at the stated quality',
      scenario:
        'A job will pump 180 bbl of liquid as 70 quality foam. Find foam volume and gas volume at that quality. This is a volume balance, not a standard-cubic-foot conversion.',
      formula: 'Foam volume = liquid ÷ (1 − quality). Gas volume = foam × quality.',
      steps: [
        { label: 'Step 1 — Foam volume', detail: '180 ÷ 0.30 = 600 bbl of foam.' },
        { label: 'Step 2 — Gas volume', detail: '600 × 0.70 = 420 bbl of gas at the stated pressure and temperature.' },
      ],
      answer: '600 bbl foam; 420 bbl gas at 70 quality',
    },
    {
      id: 'n2-s-liquid-hydro',
      title: 'Compare with the liquid column',
      scenario: 'The same 8.40 lb/gal liquid fills 6,000 ft TVD with no gas. Find hydrostatic and compare with the foam case.',
      formula: 'Hydrostatic = density × TVD × 0.05195',
      steps: [
        { label: 'Step 1 — Liquid hydrostatic', detail: '8.40 × 6,000 × 0.05195 = 2,618.3 psi.' },
        { label: 'Step 2 — Difference', detail: '2,618 − 786 = 1,832 psi less hydrostatic on the foam estimate.' },
      ],
      answer: '2,618 psi liquid hydrostatic versus about 786 psi on the 70 quality foam estimate',
    },
  ],
  troubleshooting: [
    {
      see: 'Wellhead pressure lower than the model on a foam job',
      cause: 'Quality higher than planned, or hydrostatic overestimated',
      action: 'Recheck liquid and gas rates, then recompute foam density.',
    },
    {
      see: 'Sudden unload during flowback',
      cause: 'Gas breaking out of the foam or the liquid',
      action: 'Follow the flowback SOP. Keep people off the iron and off rubber hose.',
    },
    {
      see: 'CO2 job with a frozen choke',
      cause: 'Joule-Thomson cooling and dry ice',
      action: 'Treat the choke as a pressure and cold hazard. Follow the CO2 flowback procedure.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Energized flowback',
      body: 'Open the well only with the flowback iron, choke, and exclusion zone in place. Do not use rubber hose on energized returns.',
    },
    {
      tone: 'amber',
      title: 'After the pumps stop',
      body: 'Gas can still collect in low spots. Keep atmospheric checks and ignition control in place until the location is clear.',
    },
  ],
  calculatorLinks: [
    { label: 'Bottom hole pressure', tab: 'wellbore', toolId: 'wellbore__bottom-hole-pressure-bhp' },
    { label: 'Open Wellbore calculators', tab: 'wellbore' },
  ],
  keywords: 'n2 co2 foam seasoned hydrostatic quality cooldown energized flowback dry ice well control',
};
