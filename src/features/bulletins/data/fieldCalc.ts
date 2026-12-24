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
  sections: [
    {
      "id": "field-calc-green-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "A barrel (bbl) holds 42 gallons. Tank tickets, flush volumes, and pump rates only agree after you convert. If a number has no unit, stop and ask."
        }
      ]
    },
    {
      "id": "field-calc-green-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "A box tank is length × width × height. Keep every side in feet, then multiply cubic feet by 7.48 to get gallons."
        },
        {
          "type": "p",
          "text": "Hydrostatic pressure is the weight of a fluid column. Hole size does not change it. Only fluid density and true vertical depth (TVD) matter."
        },
        {
          "type": "p",
          "text": "Worked example on field-calc-green, Hydrostatic pressure at the perforations. A vertical well is loaded with 8.40 lb/gal fluid. True vertical depth to the perforations is 7,200 ft. Find hydrostatic pressure with the same constant the Wellbore calculators use."
        },
        {
          "type": "p",
          "text": "The relationship used on field-calc-green is: Hydrostatic (psi) = density (lb/gal) × TVD (ft) × 0.05195"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on field-calc-green in order. Step 1 — Multiply density by depth: 8.40 × 7,200 = 60,480. Step 2 — Apply the constant: 60,480 × 0.05195 = 3,141.936."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on field-calc-green is: 3,141.9 psi hydrostatic pressure. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "field-calc-green-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "The app uses 0.05195 psi per foot for each lb/gal. Fresh water at 8.33 lb/gal is about 0.433 psi/ft."
        },
        {
          "type": "p",
          "text": "Gallons per thousand (GPT) means gallons of chemical per 1,000 gallons of clean fluid. Because 1 barrel per minute (BPM) is 42 gal/min, chemical GPM = BPM × 0.042 × GPT."
        }
      ]
    },
    {
      "id": "field-calc-green-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1 on field-calc-green: A tank ticket in gallons does not match the barrel design. A likely cause on field-calc-green is Someone compared gallons to barrels without dividing by 42. The action on field-calc-green is Convert both numbers to the same unit, then compare again."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on field-calc-green: Hydrostatic pressure looks too high for the well. A likely cause on field-calc-green is Measured depth was used instead of true vertical depth, or the density is wrong. The action on field-calc-green is Confirm TVD and the fluid density on the ticket before you recalculate."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on field-calc-green: Chemical GPM is far from the blender display. A likely cause on field-calc-green is GPT and GPM were mixed up, or clean rate was entered as slurry rate. The action on field-calc-green is Rebuild GPM from clean BPM × 0.042 × GPT and show the supervisor the two numbers."
        },
        {
          "type": "p",
          "text": "If a tank strap, a flush, or a chemical rate does not match the design, stop and call the supervisor. Do not invent a capacity factor."
        }
      ]
    },
    {
      "id": "field-calc-green-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example on field-calc-green, Chemical pump rate from GPT. Clean rate is 36 BPM and the friction-reducer setpoint is 2.5 GPT. What gallons per minute should the chemical pump deliver?"
        },
        {
          "type": "p",
          "text": "The relationship used on field-calc-green is: GPM = clean BPM × 0.042 × GPT"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on field-calc-green in order. Step 1 — Thousand gallons per minute: 36 × 0.042 = 1.512. Step 2 — Apply the setpoint: 1.512 × 2.5 = 3.78."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on field-calc-green is: 3.78 GPM of chemical. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on field-calc-green, Box-tank gallons and barrels. A rectangular tank is 14 ft long, 9 ft wide, and 7 ft high to the fill line. Find gallons and barrels if it is full to that line."
        },
        {
          "type": "p",
          "text": "The relationship used on field-calc-green is: Gallons = length × width × height × 7.48. Barrels = gallons ÷ 42."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on field-calc-green in order. Step 1 — Cubic feet: 14 × 9 = 126. Then 126 × 7 = 882 ft³. Step 2 — Gallons: 882 × 7.48 = 6,597.36 gal. Step 3 — Barrels: 6,597.36 ÷ 42 = 157.08 bbl."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on field-calc-green is: 6,597.36 gal, or 157.08 bbl. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "field-calc-green-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on field-calc-green, Do not guess a capacity: A wrong flush or displacement can leave sand in the casing or push the stage past the perforations. Recalculate and call the supervisor if the ticket disagrees."
        },
        {
          "type": "p",
          "text": "Safety check on field-calc-green, Never assume a pipe ID: Nominal size is not the inner diameter. Use the tally, the capacity table, or a measured ID."
        },
        {
          "type": "list",
          "items": [
            "Before the step on field-calc-green, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on field-calc-green, call rate and pressure with the units attached.",
            "After the step on field-calc-green, write what actually happened, including any reading that did not match the ticket."
          ]
        }
      ]
    },
    {
      "id": "field-calc-green-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call on field-calc-green names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on field-calc-green."
        },
        {
          "type": "p",
          "text": "Handoff on field-calc-green: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "field-calc-green-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss on field-calc-green is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on field-calc-green."
        },
        {
          "type": "p",
          "text": "Another miss on field-calc-green is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on field-calc-green."
        },
        {
          "type": "p",
          "text": "A barrel (bbl) holds 42 gallons. Tank tickets, flush volumes, and pump rates only agree after you convert. If a number has no unit, stop and ask. On field-calc-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A box tank is length × width × height. Keep every side in feet, then multiply cubic feet by 7.48 to get gallons. On field-calc-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Hydrostatic pressure is the weight of a fluid column. Hole size does not change it. Only fluid density and true vertical depth (TVD) matter. On field-calc-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "The app uses 0.05195 psi per foot for each lb/gal. Fresh water at 8.33 lb/gal is about 0.433 psi/ft. On field-calc-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Gallons per thousand (GPT) means gallons of chemical per 1,000 gallons of clean fluid. Because 1 barrel per minute (BPM) is 42 gal/min, chemical GPM = BPM × 0.042 × GPT. On field-calc-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "If a tank strap, a flush, or a chemical rate does not match the design, stop and call the supervisor. Do not invent a capacity factor. On field-calc-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A barrel (bbl) holds 42 gallons. Tank tickets, flush volumes, and pump rates only agree after you convert. If a number has no unit, stop and ask. On field-calc-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A box tank is length × width × height. Keep every side in feet, then multiply cubic feet by 7.48 to get gallons. On field-calc-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Hydrostatic pressure is the weight of a fluid column. Hole size does not change it. Only fluid density and true vertical depth (TVD) matter. On field-calc-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "The app uses 0.05195 psi per foot for each lb/gal. Fresh water at 8.33 lb/gal is about 0.433 psi/ft. On field-calc-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Gallons per thousand (GPT) means gallons of chemical per 1,000 gallons of clean fluid. Because 1 barrel per minute (BPM) is 42 gal/min, chemical GPM = BPM × 0.042 × GPT. On field-calc-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "If a tank strap, a flush, or a chemical rate does not match the design, stop and call the supervisor. Do not invent a capacity factor. On field-calc-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A barrel (bbl) holds 42 gallons. Tank tickets, flush volumes, and pump rates only agree after you convert. If a number has no unit, stop and ask. On field-calc-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A box tank is length × width × height. Keep every side in feet, then multiply cubic feet by 7.48 to get gallons. On field-calc-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-green, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On field-calc-green, what is the working rule in concept 1?",
      "answer": "A barrel (bbl) holds 42 gallons. Tank tickets, flush volumes, and pump rates only agree after you convert. If a number has no unit, stop and ask."
    },
    {
      "question": "On field-calc-green, what is the working rule in concept 2?",
      "answer": "A box tank is length × width × height. Keep every side in feet, then multiply cubic feet by 7.48 to get gallons."
    },
    {
      "question": "On field-calc-green, what is the working rule in concept 3?",
      "answer": "Hydrostatic pressure is the weight of a fluid column. Hole size does not change it. Only fluid density and true vertical depth (TVD) matter."
    },
    {
      "question": "On field-calc-green, what is the working rule in concept 4?",
      "answer": "The app uses 0.05195 psi per foot for each lb/gal. Fresh water at 8.33 lb/gal is about 0.433 psi/ft."
    },
    {
      "question": "On field-calc-green, what is the working rule in concept 5?",
      "answer": "Gallons per thousand (GPT) means gallons of chemical per 1,000 gallons of clean fluid. Because 1 barrel per minute (BPM) is 42 gal/min, chemical GPM = BPM × 0.042 × GPT."
    },
    {
      "question": "On field-calc-green, what answer does the example 'Hydrostatic pressure at the perforations' produce?",
      "answer": "3,141.9 psi hydrostatic pressure"
    }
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
  sections: [
    {
      "id": "field-calc-experienced-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "The 0.0009714 shortcut is the same capacity math as ID² ÷ 1,029.4. Use one form and stay with it."
        },
        {
          "type": "p",
          "text": "When rate goes up, friction goes up, and it usually goes up by more than the rate ratio once the flow is fast and turbulent on field-calc-experienced. If surface pressure jumps after a rate increase, check friction before calling it a fracture problem."
        }
      ]
    },
    {
      "id": "field-calc-experienced-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Absolute volume factor (AVF) is gallons of space one pound of proppant occupies: AVF = 1 ÷ (SG × 8.33) in this app. Natural sand at SG 2.65 is about 0.0453 gal/lb."
        },
        {
          "type": "p",
          "text": "Pounds of proppant per gallon of clean fluid (PPA) adds both weight and volume. Dirty volume is larger than clean volume, so slurry rate is higher than clean rate."
        },
        {
          "type": "p",
          "text": "Worked example on field-calc-experienced, Tubing capacity and pipe time. Tubing ID is 2.441 in and the string is 6,400 ft. Pump rate is 18 BPM. Find capacity in barrels and minutes to the end of the tubing."
        },
        {
          "type": "p",
          "text": "The relationship used on field-calc-experienced is: Capacity (bbl) = ID² × 0.0009714 × length. Pipe time = capacity ÷ BPM."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on field-calc-experienced in order. Step 1 — Square the ID: 2.441² = 5.958481. Step 2 — Capacity: 5.958481 × 0.0009714 × 6,400 = 37.044 bbl. Step 3 — Pipe time: 37.044 ÷ 18 = 2.058 min."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on field-calc-experienced is: 37.04 bbl of tubing capacity; about 2.06 min pipe time at 18 BPM. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "field-calc-experienced-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Hydraulic horsepower (HHP) is the power delivered to the fluid. Engine brake horsepower is higher because of driveline losses. Use the Rod Load checker for the pump on location."
        },
        {
          "type": "p",
          "text": "If available HHP and a pressure limit are both known, the rate ceiling is HHP × 40.8 ÷ psi. The lower of that rate and the equipment limit governs."
        }
      ]
    },
    {
      "id": "field-calc-experienced-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1 on field-calc-experienced: Pipe time on the ticket is shorter than the stopwatch. A likely cause on field-calc-experienced is Wrong ID, missed iron, or the rate used was slurry instead of the rate actually pumped. The action on field-calc-experienced is Rebuild capacity from the tally and divide by the rate that was on the meter."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on field-calc-experienced: Densometer PPA and calculated slurry density disagree. A likely cause on field-calc-experienced is Wrong SG, wrong base density, or the meter is reading a different cut than the screws. The action on field-calc-experienced is Recalculate yield with the proppant actually in the tub, then compare at a steady PPA."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on field-calc-experienced: Required HHP is higher than fleet HHP. A likely cause on field-calc-experienced is Rate or pressure is above the horsepower plan. The action on field-calc-experienced is Drop rate or confirm the pressure limit with the treater before adding pumps."
        },
        {
          "type": "p",
          "text": "These rules exist so displacement, sand, and horsepower stay on the same page. A 10% miss on capacity is a large volume error on a long string."
        }
      ]
    },
    {
      "id": "field-calc-experienced-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example on field-calc-experienced, Slurry density at 3.0 PPA. Base fluid is 8.40 lb/gal. Natural sand (SG 2.65) is added at 3.0 PPA. Find AVF, yield, and slurry density using 8.33 lb/gal water."
        },
        {
          "type": "p",
          "text": "The relationship used on field-calc-experienced is: AVF = 1 ÷ (SG × 8.33). Yield = PPA × AVF + 1. Density = (base + PPA) ÷ yield."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on field-calc-experienced in order. Step 1 — AVF: 2.65 × 8.33 = 22.0745. AVF = 1 ÷ 22.0745 = 0.045301 gal/lb. Step 2 — Yield: 3.0 × 0.045301 + 1 = 1.135903. Step 3 — Density: (8.40 + 3.0) ÷ 1.135903 = 10.036 lb/gal."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on field-calc-experienced is: Slurry density 10.036 lb/gal at 3.0 PPA. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on field-calc-experienced, HHP and the rate a horsepower limit allows. The fleet is pumping 48 BPM at 7,600 psi. Separately, 1,600 HHP is available and the job limit is 6,400 psi. Find required HHP and the max rate at that pressure."
        },
        {
          "type": "p",
          "text": "The relationship used on field-calc-experienced is: HHP = BPM × psi ÷ 40.8. Rate = HHP × 40.8 ÷ psi."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on field-calc-experienced in order. Step 1 — Required HHP: 48 × 7,600 = 364,800. Then 364,800 ÷ 40.8 = 8,941.2 HHP. Step 2 — Rate from available HHP: 1,600 × 40.8 = 65,280. Then 65,280 ÷ 6,400 = 10.2 BPM."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on field-calc-experienced is: 8,941 HHP required; 10.2 BPM is the rate ceiling at 6,400 psi with 1,600 HHP. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "field-calc-experienced-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on field-calc-experienced, Match the calculator constants: Hydrostatic, HHP, and capacity answers in this handbook use the same formulas as the app. If a field shortcut disagrees, use the calculator and the ticket."
        },
        {
          "type": "p",
          "text": "Safety check on field-calc-experienced, Do not exceed rod load to chase rate: A larger plunger or a pressure climb can hit the power-end limit. Check the Rod Load checker and the data plate before you add rate."
        },
        {
          "type": "list",
          "items": [
            "Before the step on field-calc-experienced, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on field-calc-experienced, call rate and pressure with the units attached.",
            "After the step on field-calc-experienced, write what actually happened, including any reading that did not match the ticket."
          ]
        }
      ]
    },
    {
      "id": "field-calc-experienced-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call on field-calc-experienced names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on field-calc-experienced."
        },
        {
          "type": "p",
          "text": "Handoff on field-calc-experienced: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "field-calc-experienced-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss on field-calc-experienced is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on field-calc-experienced."
        },
        {
          "type": "p",
          "text": "Another miss on field-calc-experienced is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on field-calc-experienced."
        },
        {
          "type": "p",
          "text": "The 0.0009714 shortcut is the same capacity math as ID² ÷ 1,029.4. Use one form and stay with it. On field-calc-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Absolute volume factor (AVF) is gallons of space one pound of proppant occupies: AVF = 1 ÷ (SG × 8.33) in this app. Natural sand at SG 2.65 is about 0.0453 gal/lb. On field-calc-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Pounds of proppant per gallon of clean fluid (PPA) adds both weight and volume. Dirty volume is larger than clean volume, so slurry rate is higher than clean rate. On field-calc-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Hydraulic horsepower (HHP) is the power delivered to the fluid. Engine brake horsepower is higher because of driveline losses. Use the Rod Load checker for the pump on location. On field-calc-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "If available HHP and a pressure limit are both known, the rate ceiling is HHP × 40.8 ÷ psi. The lower of that rate and the equipment limit governs. On field-calc-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "These rules exist so displacement, sand, and horsepower stay on the same page. A 10% miss on capacity is a large volume error on a long string. On field-calc-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "The 0.0009714 shortcut is the same capacity math as ID² ÷ 1,029.4. Use one form and stay with it. On field-calc-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Absolute volume factor (AVF) is gallons of space one pound of proppant occupies: AVF = 1 ÷ (SG × 8.33) in this app. Natural sand at SG 2.65 is about 0.0453 gal/lb. On field-calc-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Pounds of proppant per gallon of clean fluid (PPA) adds both weight and volume. Dirty volume is larger than clean volume, so slurry rate is higher than clean rate. On field-calc-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Hydraulic horsepower (HHP) is the power delivered to the fluid. Engine brake horsepower is higher because of driveline losses. Use the Rod Load checker for the pump on location. On field-calc-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-experienced, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On field-calc-experienced, what is the working rule in concept 1?",
      "answer": "The 0.0009714 shortcut is the same capacity math as ID² ÷ 1,029.4. Use one form and stay with it."
    },
    {
      "question": "On field-calc-experienced, what is the working rule in concept 2?",
      "answer": "Absolute volume factor (AVF) is gallons of space one pound of proppant occupies: AVF = 1 ÷ (SG × 8.33) in this app. Natural sand at SG 2.65 is about 0.0453 gal/lb."
    },
    {
      "question": "On field-calc-experienced, what is the working rule in concept 3?",
      "answer": "Pounds of proppant per gallon of clean fluid (PPA) adds both weight and volume. Dirty volume is larger than clean volume, so slurry rate is higher than clean rate."
    },
    {
      "question": "On field-calc-experienced, what is the working rule in concept 4?",
      "answer": "Hydraulic horsepower (HHP) is the power delivered to the fluid. Engine brake horsepower is higher because of driveline losses. Use the Rod Load checker for the pump on location."
    },
    {
      "question": "On field-calc-experienced, what is the working rule in concept 5?",
      "answer": "If available HHP and a pressure limit are both known, the rate ceiling is HHP × 40.8 ÷ psi. The lower of that rate and the equipment limit governs."
    },
    {
      "question": "On field-calc-experienced, what answer does the example 'Tubing capacity and pipe time' produce?",
      "answer": "37.04 bbl of tubing capacity; about 2.06 min pipe time at 18 BPM"
    }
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
  sections: [
    {
      "id": "field-calc-seasoned-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Bottom-hole treating pressure (BHTP) is the pressure at the perforations while pumping. Instantaneous shut-in pressure (ISIP) is the surface pressure right after the pumps stop, when friction has died."
        },
        {
          "type": "p",
          "text": "Pipe friction is the pressure lost moving fluid through the casing or tubing. It rises when rate rises, when the fluid is thicker, and when the pipe is longer. It falls when the inside diameter is larger. A small ID error moves friction a lot, because friction is very sensitive to diameter."
        }
      ]
    },
    {
      "id": "field-calc-seasoned-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "While pumping, BHTP = wellhead treating pressure + hydrostatic − pipe friction − perforation friction. After shut-in, BHTP ≈ ISIP + hydrostatic if the well is static."
        },
        {
          "type": "p",
          "text": "Hydrostatic still uses TVD and density × 0.05195. A slurry column is heavier than the clean fluid, so the same BHTP needs less surface pressure."
        },
        {
          "type": "p",
          "text": "Worked example on field-calc-seasoned, BHTP from treating pressure, slurry, and friction. Surface treating pressure is 6,200 psi. Slurry density is 9.20 lb/gal at 8,100 ft TVD. Pipe friction is 1,450 psi and perforation friction is treated as zero. Find hydrostatic head and BHTP."
        },
        {
          "type": "p",
          "text": "The relationship used on field-calc-seasoned is: Hydrostatic = density × TVD × 0.05195. BHTP = treating + hydrostatic − friction."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on field-calc-seasoned in order. Step 1 — Hydrostatic: 9.20 × 8,100 × 0.05195 = 3,871.314 psi. Step 2 — BHTP: 6,200 + 3,871.314 − 1,450 = 8,621.314 psi."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on field-calc-seasoned is: 3,871 psi hydrostatic; BHTP 8,621 psi. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Flow in a pipe is laminar or turbulent depending on how inertia compares with viscosity. The usual transition in a circular pipe is near a Reynolds number of 2100, and roughness can move that point on field-calc-seasoned. Laminar flow is the slow, low-rate case. Frac treating rates in casing and iron are turbulent."
        }
      ]
    },
    {
      "id": "field-calc-seasoned-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Friction rises with rate, viscosity, density, and length, and falls as pipe ID grows. Use a friction model or a measured step-down; do not invent a psi/100 ft number."
        },
        {
          "type": "p",
          "text": "Frac gradient (psi/ft) = BHTP ÷ TVD. Net pressure is BHTP minus closure stress. Rising net pressure at a steady rate can mean the fracture is packing off."
        },
        {
          "type": "p",
          "text": "In turbulent flow, friction climbs faster than a straight line with rate. Doubling the rate does not merely double the friction. A rate change during a stage moves surface pressure even when the fracture has not changed."
        }
      ]
    },
    {
      "id": "field-calc-seasoned-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1 on field-calc-seasoned: Calculated BHTP disagrees with the model. A likely cause on field-calc-seasoned is MD used instead of TVD, slurry density left out, or friction omitted. The action on field-calc-seasoned is Rebuild hydrostatic with TVD and current density, then add treating pressure and subtract friction."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on field-calc-seasoned: ISIP jumped after a flush with lighter fluid. A likely cause on field-calc-seasoned is Hydrostatic head dropped, so surface shut-in pressure rose for the same BHTP. The action on field-calc-seasoned is Correct ISIP for the density change before you compare it to the previous stage."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on field-calc-seasoned: Treating pressure climbs while rate falls. A likely cause on field-calc-seasoned is Screen-out, packed perforations, or a sudden PPA spike. The action on field-calc-seasoned is Call the treater. Do not chase rate into a rising pressure."
        },
        {
          "type": "p",
          "text": "If the well is shut in with a heavier fluid than the fluid used to measure ISIP, the new ISIP is lower by the hydrostatic difference. Recompute before you call the well."
        },
        {
          "type": "p",
          "text": "The app does not ask the crew for a Reynolds number. It uses measured or modeled friction on the wellbore cards. If a friction number on the ticket disagrees with the pressure chart, check rate, density, and ID before changing the fracture interpretation on field-calc-seasoned."
        }
      ]
    },
    {
      "id": "field-calc-seasoned-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example on field-calc-seasoned, Hydrostatic head of a 3.0 PPA slurry. The same 8.40 lb/gal base fluid and 3.0 PPA sand from the experienced handbook (slurry density 10.036 lb/gal) now fills 7,800 ft TVD. Find hydrostatic pressure."
        },
        {
          "type": "p",
          "text": "The relationship used on field-calc-seasoned is: Hydrostatic = slurry density × TVD × 0.05195"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on field-calc-seasoned in order. Step 1 — Use the slurry density: 10.0360645 lb/gal from (8.40 + 3.0) ÷ 1.135903. Step 2 — Hydrostatic: 10.0360645 × 7,800 × 0.05195 = 4,066.7 psi."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on field-calc-seasoned is: 4,067 psi hydrostatic head on the 3.0 PPA slurry. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on field-calc-seasoned, ISIP after the well is loaded with heavier fluid. ISIP with 8.40 lb/gal fluid is 2,100 psi at 7,600 ft TVD. The well is later full of 9.40 lb/gal fluid. Estimate the new ISIP if BHTP is unchanged."
        },
        {
          "type": "p",
          "text": "The relationship used on field-calc-seasoned is: New ISIP = old ISIP + old hydrostatic − new hydrostatic"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on field-calc-seasoned in order. Step 1 — Old hydrostatic: 8.40 × 7,600 × 0.05195 = 3,316.488 psi. Step 2 — New hydrostatic: 9.40 × 7,600 × 0.05195 = 3,711.308 psi. Step 3 — New ISIP: 2,100 + 3,316.488 − 3,711.308 = 1,705.18 psi."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on field-calc-seasoned is: About 1,705 psi ISIP after the density change. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Example with new numbers: a stage at 55 BPM shows 820 psi of pipe friction. If rate rises to 70 BPM and the fluid is unchanged, friction will be higher than 820 times 70/55, because turbulent friction grows faster than rate on field-calc-seasoned. Do not assign all of the extra surface pressure to fracture net pressure."
        },
        {
          "type": "p",
          "text": "Bottom-hole treating pressure is still surface treating pressure plus hydrostatic minus friction. The app constants stay in charge: hydrostatic uses density times TVD times 0.05195. A textbook friction chart does not replace those constants."
        }
      ]
    },
    {
      "id": "field-calc-seasoned-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on field-calc-seasoned, A screen-out is a pressure event: Stay out of the line of fire during a rapid pressure climb. Follow the shut-down steps in the SOP."
        },
        {
          "type": "p",
          "text": "Safety check on field-calc-seasoned, Flush with the designed density: A different flush density changes hydrostatic head and can swing BHTP even when barrels look right."
        },
        {
          "type": "list",
          "items": [
            "Before the step on field-calc-seasoned, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on field-calc-seasoned, call rate and pressure with the units attached.",
            "After the step on field-calc-seasoned, write what actually happened, including any reading that did not match the ticket."
          ]
        }
      ]
    },
    {
      "id": "field-calc-seasoned-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call on field-calc-seasoned names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on field-calc-seasoned."
        },
        {
          "type": "p",
          "text": "Handoff on field-calc-seasoned: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "field-calc-seasoned-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss on field-calc-seasoned is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on field-calc-seasoned."
        },
        {
          "type": "p",
          "text": "Another miss on field-calc-seasoned is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on field-calc-seasoned."
        },
        {
          "type": "p",
          "text": "The Wellbore frac-gradient card uses ISIP ÷ TVD + 0.433. Net pressure on that card is ISIP + hydrostatic − closure. Those are the same numbers used in the fracture-diagnostics bulletin."
        },
        {
          "type": "p",
          "text": "Bottom-hole treating pressure (BHTP) is the pressure at the perforations while pumping. Instantaneous shut-in pressure (ISIP) is the surface pressure right after the pumps stop, when friction has died. On field-calc-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "While pumping, BHTP = wellhead treating pressure + hydrostatic − pipe friction − perforation friction. After shut-in, BHTP ≈ ISIP + hydrostatic if the well is static. On field-calc-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Hydrostatic still uses TVD and density × 0.05195. A slurry column is heavier than the clean fluid, so the same BHTP needs less surface pressure. On field-calc-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Friction rises with rate, viscosity, density, and length, and falls as pipe ID grows. Use a friction model or a measured step-down; do not invent a psi/100 ft number. On field-calc-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Frac gradient (psi/ft) = BHTP ÷ TVD. Net pressure is BHTP minus closure stress. Rising net pressure at a steady rate can mean the fracture is packing off. On field-calc-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "If the well is shut in with a heavier fluid than the fluid used to measure ISIP, the new ISIP is lower by the hydrostatic difference. Recompute before you call the well. On field-calc-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "The Wellbore frac-gradient card uses ISIP ÷ TVD + 0.433. Net pressure on that card is ISIP + hydrostatic − closure. Those are the same numbers used in the fracture-diagnostics bulletin. On field-calc-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Bottom-hole treating pressure (BHTP) is the pressure at the perforations while pumping. Instantaneous shut-in pressure (ISIP) is the surface pressure right after the pumps stop, when friction has died. On field-calc-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on field-calc-seasoned, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On field-calc-seasoned, what is the working rule in concept 1?",
      "answer": "Bottom-hole treating pressure (BHTP) is the pressure at the perforations while pumping. Instantaneous shut-in pressure (ISIP) is the surface pressure right after the pumps stop, when friction has died."
    },
    {
      "question": "On field-calc-seasoned, what is the working rule in concept 2?",
      "answer": "While pumping, BHTP = wellhead treating pressure + hydrostatic − pipe friction − perforation friction. After shut-in, BHTP ≈ ISIP + hydrostatic if the well is static."
    },
    {
      "question": "On field-calc-seasoned, what is the working rule in concept 3?",
      "answer": "Hydrostatic still uses TVD and density × 0.05195. A slurry column is heavier than the clean fluid, so the same BHTP needs less surface pressure."
    },
    {
      "question": "On field-calc-seasoned, what is the working rule in concept 4?",
      "answer": "Friction rises with rate, viscosity, density, and length, and falls as pipe ID grows. Use a friction model or a measured step-down; do not invent a psi/100 ft number."
    },
    {
      "question": "On field-calc-seasoned, what is the working rule in concept 5?",
      "answer": "Frac gradient (psi/ft) = BHTP ÷ TVD. Net pressure is BHTP minus closure stress. Rising net pressure at a steady rate can mean the fracture is packing off."
    },
    {
      "question": "On field-calc-seasoned, what answer does the example 'BHTP from treating pressure, slurry, and friction' produce?",
      "answer": "3,871 psi hydrostatic; BHTP 8,621 psi"
    }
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
