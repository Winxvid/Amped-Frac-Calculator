import type { FieldBulletin } from '../types';

export const FIELD_CALC_GREEN: FieldBulletin = {
  id: 'field-calc-green',
  section: 'field-calc',
  level: 'green',
  topic: 'field-calc',
  sectionLabel: 'Field Calc',
  title: 'Field Calculations for New Hands',
  subtitle: 'Barrels, tank gallons, hydrostatic pressure, and additive gallons per minute',
  readMinutes: 5,
  accent: '#1e40af',
  accentSoft: '#dbeafe',
  tldr: [
    'One oilfield barrel is 42 gallons. Write the unit on every line before you convert.',
    'Hydrostatic pressure (psi) = fluid density (lb/gal) × true vertical depth (ft) × 0.05195.',
    'Additive gallons per minute = clean barrels per minute × 0.042 × gallons per thousand.',
  ],
  concepts: [
    'A barrel (bbl) holds 42 gallons. Tank tickets, flush volumes, and pump rates only agree after you convert. If a number has no unit, stop and ask.',
    'A box tank is length × width × height. Keep every side in feet, then multiply cubic feet by 7.48 to get gallons.',
    'Hydrostatic pressure is the weight of a fluid column. Hole size does not change it. Only fluid density and true vertical depth (TVD) matter.',
    'The app uses 0.05195 psi per foot for each lb/gal. Fresh water at 8.33 lb/gal is about 0.433 psi/ft.',
    'Gallons per thousand (GPT) means gallons of chemical per 1,000 gallons of clean fluid. Because 1 barrel per minute (BPM) is 42 gal/min, chemical GPM = BPM × 0.042 × GPT.',
    'If a tank strap, a flush, or a chemical rate does not match the design, stop and call the supervisor. Do not invent a capacity factor.',
  ],
  examples: [
    {
      id: 'fc-g-hydro',
      title: 'Hydrostatic pressure at the perforations',
      scenario:
        'A vertical well is loaded with 8.40 lb/gal fluid. True vertical depth to the perforations is 7,200 ft. Find hydrostatic pressure with the same constant the Wellbore calculators use.',
      formula: 'Hydrostatic (psi) = density (lb/gal) × TVD (ft) × 0.05195',
      steps: [
        { label: 'Step 1 — Multiply density by depth', detail: '8.40 × 7,200 = 60,480.' },
        { label: 'Step 2 — Apply the constant', detail: '60,480 × 0.05195 = 3,141.936.' },
      ],
      answer: '3,141.9 psi hydrostatic pressure',
    },
    {
      id: 'fc-g-gpm',
      title: 'Chemical pump rate from GPT',
      scenario:
        'Clean rate is 36 BPM and the friction-reducer setpoint is 2.5 GPT. What gallons per minute should the chemical pump deliver?',
      formula: 'GPM = clean BPM × 0.042 × GPT',
      steps: [
        { label: 'Step 1 — Thousand gallons per minute', detail: '36 × 0.042 = 1.512.' },
        { label: 'Step 2 — Apply the setpoint', detail: '1.512 × 2.5 = 3.78.' },
      ],
      answer: '3.78 GPM of chemical',
    },
    {
      id: 'fc-g-tank',
      title: 'Box-tank gallons and barrels',
      scenario:
        'A rectangular tank is 14 ft long, 9 ft wide, and 7 ft high to the fill line. Find gallons and barrels if it is full to that line.',
      formula: 'Gallons = length × width × height × 7.48. Barrels = gallons ÷ 42.',
      steps: [
        { label: 'Step 1 — Cubic feet', detail: '14 × 9 = 126. Then 126 × 7 = 882 ft³.' },
        { label: 'Step 2 — Gallons', detail: '882 × 7.48 = 6,597.36 gal.' },
        { label: 'Step 3 — Barrels', detail: '6,597.36 ÷ 42 = 157.08 bbl.' },
      ],
      answer: '6,597.36 gal, or 157.08 bbl',
    },
  ],
  troubleshooting: [
    {
      see: 'A tank ticket in gallons does not match the barrel design',
      cause: 'Someone compared gallons to barrels without dividing by 42',
      action: 'Convert both numbers to the same unit, then compare again.',
    },
    {
      see: 'Hydrostatic pressure looks too high for the well',
      cause: 'Measured depth was used instead of true vertical depth, or the density is wrong',
      action: 'Confirm TVD and the fluid density on the ticket before you recalculate.',
    },
    {
      see: 'Chemical GPM is far from the blender display',
      cause: 'GPT and GPM were mixed up, or clean rate was entered as slurry rate',
      action: 'Rebuild GPM from clean BPM × 0.042 × GPT and show the supervisor the two numbers.',
    },
  ],
  safety: [
    {
      tone: 'amber',
      title: 'Do not guess a capacity',
      body: 'A wrong flush or displacement can leave sand in the casing or push the stage past the perforations. Recalculate and call the supervisor if the ticket disagrees.',
    },
    {
      tone: 'red',
      title: 'Never assume a pipe ID',
      body: 'Nominal size is not the inner diameter. Use the tally, the capacity table, or a measured ID.',
    },
  ],
  calculatorLinks: [
    { label: 'Open Math calculators', tab: 'math' },
    { label: 'Tank / cube volume', tab: 'math', toolId: 'math__tank-cube-volume-length-width-height' },
    { label: 'Bottom hole pressure', tab: 'wellbore', toolId: 'wellbore__bottom-hole-pressure-bhp' },
    { label: 'GPT ↔ GPM converter', tab: 'chem', toolId: 'chem__gpt-gpm-converter' },
  ],
  keywords:
    'field calc green hat barrel 42 hydrostatic 0.05195 gpt gpm tank gallons tvd new hand',
};

export const FIELD_CALC_EXPERIENCED: FieldBulletin = {
  id: 'field-calc-experienced',
  section: 'field-calc',
  level: 'experienced',
  topic: 'field-calc',
  sectionLabel: 'Field Calc',
  title: 'Field Calculations for Experienced Hands',
  subtitle: 'Pipe time, slurry density, hydraulic horsepower, and rate from available HHP',
  readMinutes: 6,
  accent: '#1e40af',
  accentSoft: '#dbeafe',
  tldr: [
    'Pipe capacity (bbl) = ID² × 0.0009714 × length (ft). Pipe time (min) = capacity ÷ pump rate.',
    'Slurry density = (base density + PPA) ÷ yield, with yield = 1 + PPA × absolute volume factor.',
    'Hydraulic horsepower = BPM × psi ÷ 40.8. Max rate = available HHP × 40.8 ÷ pressure.',
  ],
  concepts: [
    'The 0.0009714 shortcut is the same capacity math as ID² ÷ 1,029.4. Use one form and stay with it.',
    'Absolute volume factor (AVF) is gallons of space one pound of proppant occupies: AVF = 1 ÷ (SG × 8.33) in this app. Natural sand at SG 2.65 is about 0.0453 gal/lb.',
    'Pounds of proppant per gallon of clean fluid (PPA) adds both weight and volume. Dirty volume is larger than clean volume, so slurry rate is higher than clean rate.',
    'Hydraulic horsepower (HHP) is the power delivered to the fluid. Engine brake horsepower is higher because of driveline losses. Use the Rod Load checker for the pump on location.',
    'If available HHP and a pressure limit are both known, the rate ceiling is HHP × 40.8 ÷ psi. The lower of that rate and the equipment limit governs.',
    'These rules exist so displacement, sand, and horsepower stay on the same page. A 10% miss on capacity is a large volume error on a long string.',
  ],
  examples: [
    {
      id: 'fc-e-pipetime',
      title: 'Tubing capacity and pipe time',
      scenario:
        'Tubing ID is 2.441 in and the string is 6,400 ft. Pump rate is 18 BPM. Find capacity in barrels and minutes to the end of the tubing.',
      formula: 'Capacity (bbl) = ID² × 0.0009714 × length. Pipe time = capacity ÷ BPM.',
      steps: [
        { label: 'Step 1 — Square the ID', detail: '2.441² = 5.958481.' },
        { label: 'Step 2 — Capacity', detail: '5.958481 × 0.0009714 × 6,400 = 37.044 bbl.' },
        { label: 'Step 3 — Pipe time', detail: '37.044 ÷ 18 = 2.058 min.' },
      ],
      answer: '37.04 bbl of tubing capacity; about 2.06 min pipe time at 18 BPM',
    },
    {
      id: 'fc-e-slurry',
      title: 'Slurry density at 3.0 PPA',
      scenario:
        'Base fluid is 8.40 lb/gal. Natural sand (SG 2.65) is added at 3.0 PPA. Find AVF, yield, and slurry density using 8.33 lb/gal water.',
      formula: 'AVF = 1 ÷ (SG × 8.33). Yield = PPA × AVF + 1. Density = (base + PPA) ÷ yield.',
      steps: [
        { label: 'Step 1 — AVF', detail: '2.65 × 8.33 = 22.0745. AVF = 1 ÷ 22.0745 = 0.045301 gal/lb.' },
        { label: 'Step 2 — Yield', detail: '3.0 × 0.045301 + 1 = 1.135903.' },
        { label: 'Step 3 — Density', detail: '(8.40 + 3.0) ÷ 1.135903 = 10.036 lb/gal.' },
      ],
      answer: 'Slurry density 10.036 lb/gal at 3.0 PPA',
    },
    {
      id: 'fc-e-hhp',
      title: 'HHP and the rate a horsepower limit allows',
      scenario:
        'The fleet is pumping 48 BPM at 7,600 psi. Separately, 1,600 HHP is available and the job limit is 6,400 psi. Find required HHP and the max rate at that pressure.',
      formula: 'HHP = BPM × psi ÷ 40.8. Rate = HHP × 40.8 ÷ psi.',
      steps: [
        { label: 'Step 1 — Required HHP', detail: '48 × 7,600 = 364,800. Then 364,800 ÷ 40.8 = 8,941.2 HHP.' },
        { label: 'Step 2 — Rate from available HHP', detail: '1,600 × 40.8 = 65,280. Then 65,280 ÷ 6,400 = 10.2 BPM.' },
      ],
      answer: '8,941 HHP required; 10.2 BPM is the rate ceiling at 6,400 psi with 1,600 HHP',
    },
  ],
  troubleshooting: [
    {
      see: 'Pipe time on the ticket is shorter than the stopwatch',
      cause: 'Wrong ID, missed iron, or the rate used was slurry instead of the rate actually pumped',
      action: 'Rebuild capacity from the tally and divide by the rate that was on the meter.',
    },
    {
      see: 'Densometer PPA and calculated slurry density disagree',
      cause: 'Wrong SG, wrong base density, or the meter is reading a different cut than the screws',
      action: 'Recalculate yield with the proppant actually in the tub, then compare at a steady PPA.',
    },
    {
      see: 'Required HHP is higher than fleet HHP',
      cause: 'Rate or pressure is above the horsepower plan',
      action: 'Drop rate or confirm the pressure limit with the treater before adding pumps.',
    },
  ],
  safety: [
    {
      tone: 'amber',
      title: 'Match the calculator constants',
      body: 'Hydrostatic, HHP, and capacity answers in this handbook use the same formulas as the app. If a field shortcut disagrees, use the calculator and the ticket.',
    },
    {
      tone: 'red',
      title: 'Do not exceed rod load to chase rate',
      body: 'A larger plunger or a pressure climb can hit the power-end limit. Check the Rod Load checker and the data plate before you add rate.',
    },
  ],
  calculatorLinks: [
    { label: 'Open Math calculators', tab: 'math' },
    { label: 'AVF / yield / slurry density', tab: 'sand', toolId: 'sand__avf-cfr-yield-slurry-density' },
    { label: 'Stage energy / HHP', tab: 'hp', toolId: 'hp__stage-energy-analysis' },
    { label: 'Wellbore capacity', tab: 'wellbore', toolId: 'wellbore__wellbore-capacity-multi-section' },
  ],
  keywords:
    'field calc experienced pipe time slurry density hhp 40.8 yield avf capacity 0.0009714',
};

export const FIELD_CALC_SEASONED: FieldBulletin = {
  id: 'field-calc-seasoned',
  section: 'field-calc',
  level: 'seasoned',
  topic: 'field-calc',
  sectionLabel: 'Field Calc',
  title: 'Job-Design Calculations for Seasoned Hands',
  subtitle: 'BHTP, friction, slurry hydrostatic, and ISIP after a density change',
  readMinutes: 7,
  accent: '#1e40af',
  accentSoft: '#dbeafe',
  tldr: [
    'Bottom-hole treating pressure = surface treating pressure + hydrostatic − friction.',
    'Heavier slurry raises hydrostatic head and lowers the surface pressure needed for the same BHTP.',
    'When fluid density changes, recompute hydrostatic before you trust an old ISIP.',
  ],
  concepts: [
    'Bottom-hole treating pressure (BHTP) is the pressure at the perforations while pumping. Instantaneous shut-in pressure (ISIP) is the surface pressure right after the pumps stop, when friction has died.',
    'While pumping, BHTP = wellhead treating pressure + hydrostatic − pipe friction − perforation friction. After shut-in, BHTP ≈ ISIP + hydrostatic if the well is static.',
    'Hydrostatic still uses TVD and density × 0.05195. A slurry column is heavier than the clean fluid, so the same BHTP needs less surface pressure.',
    'Friction rises with rate, viscosity, density, and length, and falls as pipe ID grows. Use a friction model or a measured step-down; do not invent a psi/100 ft number.',
    'Frac gradient (psi/ft) = BHTP ÷ TVD. Net pressure is BHTP minus closure stress. Rising net pressure at a steady rate can mean the fracture is packing off.',
    'If the well is shut in with a heavier fluid than the fluid used to measure ISIP, the new ISIP is lower by the hydrostatic difference. Recompute before you call the well.',
    'The Wellbore frac-gradient card uses ISIP ÷ TVD + 0.433. Net pressure on that card is ISIP + hydrostatic − closure. Those are the same numbers used in the fracture-diagnostics bulletin.',
  ],
  examples: [
    {
      id: 'fc-s-bhtp',
      title: 'BHTP from treating pressure, slurry, and friction',
      scenario:
        'Surface treating pressure is 6,200 psi. Slurry density is 9.20 lb/gal at 8,100 ft TVD. Pipe friction is 1,450 psi and perforation friction is treated as zero. Find hydrostatic head and BHTP.',
      formula: 'Hydrostatic = density × TVD × 0.05195. BHTP = treating + hydrostatic − friction.',
      steps: [
        { label: 'Step 1 — Hydrostatic', detail: '9.20 × 8,100 × 0.05195 = 3,871.314 psi.' },
        { label: 'Step 2 — BHTP', detail: '6,200 + 3,871.314 − 1,450 = 8,621.314 psi.' },
      ],
      answer: '3,871 psi hydrostatic; BHTP 8,621 psi',
    },
    {
      id: 'fc-s-slurry-hydro',
      title: 'Hydrostatic head of a 3.0 PPA slurry',
      scenario:
        'The same 8.40 lb/gal base fluid and 3.0 PPA sand from the experienced handbook (slurry density 10.036 lb/gal) now fills 7,800 ft TVD. Find hydrostatic pressure.',
      formula: 'Hydrostatic = slurry density × TVD × 0.05195',
      steps: [
        { label: 'Step 1 — Use the slurry density', detail: '10.0360645 lb/gal from (8.40 + 3.0) ÷ 1.135903.' },
        { label: 'Step 2 — Hydrostatic', detail: '10.0360645 × 7,800 × 0.05195 = 4,066.7 psi.' },
      ],
      answer: '4,067 psi hydrostatic head on the 3.0 PPA slurry',
    },
    {
      id: 'fc-s-isip-density',
      title: 'ISIP after the well is loaded with heavier fluid',
      scenario:
        'ISIP with 8.40 lb/gal fluid is 2,100 psi at 7,600 ft TVD. The well is later full of 9.40 lb/gal fluid. Estimate the new ISIP if BHTP is unchanged.',
      formula: 'New ISIP = old ISIP + old hydrostatic − new hydrostatic',
      steps: [
        { label: 'Step 1 — Old hydrostatic', detail: '8.40 × 7,600 × 0.05195 = 3,316.488 psi.' },
        { label: 'Step 2 — New hydrostatic', detail: '9.40 × 7,600 × 0.05195 = 3,711.308 psi.' },
        { label: 'Step 3 — New ISIP', detail: '2,100 + 3,316.488 − 3,711.308 = 1,705.18 psi.' },
      ],
      answer: 'About 1,705 psi ISIP after the density change',
    },
  ],
  troubleshooting: [
    {
      see: 'Calculated BHTP disagrees with the model',
      cause: 'MD used instead of TVD, slurry density left out, or friction omitted',
      action: 'Rebuild hydrostatic with TVD and current density, then add treating pressure and subtract friction.',
    },
    {
      see: 'ISIP jumped after a flush with lighter fluid',
      cause: 'Hydrostatic head dropped, so surface shut-in pressure rose for the same BHTP',
      action: 'Correct ISIP for the density change before you compare it to the previous stage.',
    },
    {
      see: 'Treating pressure climbs while rate falls',
      cause: 'Screen-out, packed perforations, or a sudden PPA spike',
      action: 'Call the treater. Do not chase rate into a rising pressure.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'A screen-out is a pressure event',
      body: 'Stay out of the line of fire during a rapid pressure climb. Follow the shut-down steps in the SOP.',
    },
    {
      tone: 'amber',
      title: 'Flush with the designed density',
      body: 'A different flush density changes hydrostatic head and can swing BHTP even when barrels look right.',
    },
  ],
  calculatorLinks: [
    { label: 'Bottom hole pressure', tab: 'wellbore', toolId: 'wellbore__bottom-hole-pressure-bhp' },
    { label: 'STP predictor', tab: 'wellbore', toolId: 'wellbore__surface-treating-pressure-stp-predictor' },
    { label: 'Frac gradient', tab: 'wellbore', toolId: 'wellbore__frac-gradient-related' },
    { label: 'Open Wellbore calculators', tab: 'wellbore' },
  ],
  keywords:
    'field calc seasoned bhtp isip friction hydrostatic slurry density frac gradient net pressure tvd',
};
