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
    'Additive gallons per minute = clean barrels per minute × 0.042 × gallons per thousand.'
  ],
  concepts: [
    'A barrel (bbl) holds 42 gallons. Tank tickets, flush volumes, and pump rates only agree after you convert. If a number has no unit, stop and ask.',
    'A box tank is length × width × height. Keep every side in feet, then multiply cubic feet by 7.48 to get gallons.',
    'Hydrostatic pressure is the weight of a fluid column. Hole size does not change it. Only fluid density and true vertical depth (TVD) matter.',
    'The app uses 0.05195 psi per foot for each lb/gal. Fresh water at 8.33 lb/gal is about 0.433 psi/ft.',
    'Gallons per thousand (GPT) means gallons of chemical per 1,000 gallons of clean fluid. Because 1 barrel per minute (BPM) is 42 gal/min, chemical GPM = BPM × 0.042 × GPT.',
    'If a tank strap, a flush, or a chemical rate does not match the design, stop and call the supervisor. Do not invent a capacity factor.'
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
        { label: 'Step 2 — Apply the constant', detail: '60,480 × 0.05195 = 3,141.936.' }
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
        { label: 'Step 2 — Apply the setpoint', detail: '1.512 × 2.5 = 3.78.' }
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
        { label: 'Step 3 — Barrels', detail: '6,597.36 ÷ 42 = 157.08 bbl.' }
      ],
      answer: '6,597.36 gal, or 157.08 bbl',
    }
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
    }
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
    }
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
          "text": "Worked example, Hydrostatic pressure at the perforations. A vertical well is loaded with 8.40 lb/gal fluid. True vertical depth to the perforations is 7,200 ft. Find hydrostatic pressure with the same constant the Wellbore calculators use."
        },
        {
          "type": "p",
          "text": "The relationship used is: Hydrostatic (psi) = density (lb/gal) × TVD (ft) × 0.05195"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Multiply density by depth: 8.40 × 7,200 = 60,480. Step 2 — Apply the constant: 60,480 × 0.05195 = 3,141.936."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 3,141.9 psi hydrostatic pressure. If your number disagrees, check the unit on each line before you change the job."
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
          "text": "Trouble sign 1: A tank ticket in gallons does not match the barrel design. A likely cause is someone compared gallons to barrels without dividing by 42. The action is convert both numbers to the same unit, then compare again."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Hydrostatic pressure looks too high for the well. A likely cause is measured depth was used instead of true vertical depth, or the density is wrong. The action is confirm TVD and the fluid density on the ticket before you recalculate."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Chemical GPM is far from the blender display. A likely cause is gPT and GPM were mixed up, or clean rate was entered as slurry rate. The action is rebuild GPM from clean BPM × 0.042 × GPT and show the supervisor the two numbers."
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
          "text": "Worked example, Chemical pump rate from GPT. Clean rate is 36 BPM and the friction-reducer setpoint is 2.5 GPT. What gallons per minute should the chemical pump deliver?"
        },
        {
          "type": "p",
          "text": "The relationship used is: GPM = clean BPM × 0.042 × GPT"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Thousand gallons per minute: 36 × 0.042 = 1.512. Step 2 — Apply the setpoint: 1.512 × 2.5 = 3.78."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 3.78 GPM of chemical. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Box-tank gallons and barrels. A rectangular tank is 14 ft long, 9 ft wide, and 7 ft high to the fill line. Find gallons and barrels if it is full to that line."
        },
        {
          "type": "p",
          "text": "The relationship used is: Gallons = length × width × height × 7.48. Barrels = gallons ÷ 42."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Cubic feet: 14 × 9 = 126. Then 126 × 7 = 882 ft³. Step 2 — Gallons: 882 × 7.48 = 6,597.36 gal. Step 3 — Barrels: 6,597.36 ÷ 42 = 157.08 bbl."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 6,597.36 gal, or 157.08 bbl. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "field-calc-green-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Do not guess a capacity: A wrong flush or displacement can leave sand in the casing or push the stage past the perforations. Recalculate and call the supervisor if the ticket disagrees."
        },
        {
          "type": "p",
          "text": "Safety check, Never assume a pipe ID: Nominal size is not the inner diameter. Use the tally, the capacity table, or a measured ID."
        },
        {
          "type": "list",
          "items": [
            "Before the step, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step, call rate and pressure with the units attached.",
            "After the step, write what actually happened, including any reading that did not match the ticket."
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
          "text": "A new-hand calculation call names the result and the unit. On the handoff, the next hand hears which depth, density, or strap was used and whether the second method matched."
        }
      ]
    },
    {
      "id": "field-calc-green-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A barrel holds 42 gallons. If the tank ticket is in gallons and the design is in barrels, convert before you compare. Write the unit on the radio call as well as on the paper."
        },
        {
          "type": "p",
          "text": "A box tank uses feet on every side. Mixing a height in inches with a length in feet makes the gallon count wrong by a large factor, not by a rounding error."
        },
        {
          "type": "p",
          "text": "Hydrostatic does not care how wide the hole is. It cares how heavy the fluid is and how deep the true vertical depth is. A larger casing does not add pressure."
        },
        {
          "type": "p",
          "text": "This app uses 0.05195 psi per foot for each pound per gallon. Fresh water at 8.33 pounds per gallon is about 0.433 psi per foot. Do not swap in 0.052 unless the procedure says to."
        },
        {
          "type": "p",
          "text": "Chemical gallons per minute equal barrels per minute times 0.042 times GPT. If the pump is set from slurry rate, the chemical dose will be wrong once sand is in the fluid."
        },
        {
          "type": "p",
          "text": "If a strap, a flush, or a chemical rate does not match the design, stop and call the supervisor. Do not invent a capacity factor to make the numbers meet."
        },
        {
          "type": "p",
          "text": "Measured depth and true vertical depth are the same only in a vertical hole. On a horizontal well, hydrostatic uses the vertical depth, and the lateral length belongs in the volume and friction checks."
        },
        {
          "type": "p",
          "text": "A flush that is short by 10 percent can leave sand in the casing. Recalculate before anyone calls the displacement complete."
        },
        {
          "type": "p",
          "text": "Keep a second method for every important number. Gallons divided by 42 should match the barrel ticket. If it does not, one of the two numbers has the wrong unit."
        },
        {
          "type": "p",
          "text": "The calculator and this handbook use the same constants. If a remembered shortcut disagrees, use the calculator and tell the supervisor which shortcut was different."
        },
        {
          "type": "p",
          "text": "Rate is barrels per minute, not gallons per minute. A chemical pump called in gallons per minute cannot be compared with a clean rate in barrels until the 42 gallon conversion is done."
        },
        {
          "type": "p",
          "text": "When the well is shut in, surface pressure is not bottom-hole pressure. The fluid column still adds hydrostatic. A green hand reports both numbers with their units."
        },
        {
          "type": "p",
          "text": "A box tank is length times width times height. Keep every side in feet, then multiply cubic feet by 7.48 to get gallons. An inch left in the height makes the tank look smaller than it is."
        },
        {
          "type": "p",
          "text": "Hydrostatic pressure is the weight of a fluid column. Hole size does not change it. Only fluid density and true vertical depth matter."
        },
        {
          "type": "p",
          "text": "The green-hand hydrostatic example uses 8.4 lb/gal fluid at 7,200 feet. 8.4 times 7,200 times 0.05195 is 3,141.9 psi. Write the constant on the worksheet so a 0.052 shortcut cannot slip in."
        },
        {
          "type": "p",
          "text": "Gallons per thousand means gallons of chemical per 1,000 gallons of clean fluid. Because 1 barrel per minute is 42 gallons per minute, chemical GPM equals BPM times 0.042 times GPT."
        },
        {
          "type": "p",
          "text": "Do not guess a capacity. A wrong flush or displacement can leave sand in the casing or push the stage past the perforations. Recalculate and call the supervisor."
        },
        {
          "type": "p",
          "text": "If a number has no unit, stop and ask. Tank tickets, flush volumes, and pump rates only agree after you convert."
        },
        {
          "type": "p",
          "text": "On a horizontal well, the lateral adds hole length for volume, but hydrostatic still uses the vertical depth. Using measured depth for hydrostatic makes the bottom-hole pressure look too high."
        },
        {
          "type": "p",
          "text": "A second method is part of the calculation. If gallons divided by 42 does not match the barrel ticket, one number has the wrong unit."
        },
        {
          "type": "p",
          "text": "Say the unit every time you call a number. Barrels, gallons, feet, and psi are not interchangeable."
        },
        {
          "type": "p",
          "text": "A tank strap is not a volume until the tank’s gallons-per-inch factor is applied. Do not treat inches as barrels."
        },
        {
          "type": "p",
          "text": "Hydrostatic uses TVD. If someone hands you measured depth on a horizontal well, ask for the vertical depth before the pressure is calculated."
        },
        {
          "type": "p",
          "text": "The app constant is 0.05195. Write it on the worksheet. A remembered 0.052 is close and still wrong for this app."
        },
        {
          "type": "p",
          "text": "Chemical rate uses clean barrels per minute. Sand in the fluid does not change the GPT definition."
        },
        {
          "type": "p",
          "text": "If the flush math and the wellbore card disagree, stop. Do not split the difference."
        },
        {
          "type": "p",
          "text": "A 10 percent capacity error is a large volume on a long well. Recalculate before the flush is called complete."
        },
        {
          "type": "p",
          "text": "Keep a second person on the critical conversion when the ticket is new. Two people checking units is faster than a bad flush."
        },
        {
          "type": "p",
          "text": "Call every number with its unit."
        },
        {
          "type": "p",
          "text": "A strap in inches is not a volume until the tank factor is applied."
        },
        {
          "type": "p",
          "text": "Ask for TVD before hydrostatic is calculated on a horizontal well."
        },
        {
          "type": "p",
          "text": "Write 0.05195 on the worksheet."
        },
        {
          "type": "p",
          "text": "Use clean rate for chemical GPM."
        },
        {
          "type": "p",
          "text": "If two methods disagree, stop and find the unit or the depth that differs."
        },
        {
          "type": "p",
          "text": "Have a second person check the flush conversion on a new ticket."
        },
        {
          "type": "p",
          "text": "Do not call a flush complete on a guessed capacity."
        },
        {
          "type": "p",
          "text": "Before the flush, write gallons, barrels, and the conversion on one line. If those three do not agree, the flush does not start."
        },
        {
          "type": "p",
          "text": "On a horizontal well, write TVD next to the hydrostatic answer and MD next to the volume answer. Mixing those depths is the usual new-hand miss."
        },
        {
          "type": "p",
          "text": "If the supervisor asks for a number, give the result, the unit, and the inputs. A bare number cannot be checked."
        },
        {
          "type": "p",
          "text": "When the calculator and the hand sheet disagree, stop the step and find the input that differs. Do not average the two answers."
        },
        {
          "type": "p",
          "text": "Keep the 42 gallon barrel and the 0.05195 hydrostatic constant on the same card as the ticket. Those are the app numbers for this handbook."
        },
        {
          "type": "p",
          "text": "Before anyone calls a flush or a chemical rate, read the inputs back: depth, density, rate, and unit. A wrong input makes a clean calculation give a wrong ticket."
        },
        {
          "type": "p",
          "text": "If the answer is far from the last similar well, do not assume the well changed. Check the unit and the depth first, then call the supervisor with both numbers."
        },
        {
          "type": "p",
          "text": "Keep the hand sheet until the stage is over. A number that cannot be shown again cannot be defended when the flush or the dose is questioned."
        },
        {
          "type": "p",
          "text": "Read depth, density, rate, and unit back before a flush or a chemical rate is called. A wrong input makes a clean calculation give a wrong ticket."
        },
        {
          "type": "p",
          "text": "If the answer is far from the last similar well, check the unit and the depth before anyone assumes the well itself changed."
        },
        {
          "type": "p",
          "text": "Keep the hand sheet until the stage is over so the conversion can be shown again if the flush or the dose is questioned."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "A number on the ticket has no unit. What do you do before you use it?",
      "answer": "Stop and ask. Tank tickets, flush volumes, and pump rates only agree after you convert. A barrel holds 42 gallons."
    },
    {
      "question": "Does a larger hole make a higher hydrostatic pressure at the same depth?",
      "answer": "No. Hydrostatic depends on fluid density and true vertical depth. Hole size does not change it."
    },
    {
      "question": "Which hydrostatic constant does this app use, and what gradient does fresh water make?",
      "answer": "0.05195 psi per foot for each lb/gal. Fresh water at 8.33 lb/gal is about 0.433 psi/ft."
    },
    {
      "question": "How do you turn a GPT setpoint into chemical gallons per minute?",
      "answer": "Chemical GPM equals BPM times 0.042 times GPT, because 1 BPM is 42 gallons per minute."
    },
    {
      "question": "You are not sure of a flush volume. What do you do?",
      "answer": "Do not guess. Recalculate and call the supervisor. A wrong flush can leave sand in the casing or push the stage past the perforations."
    },
    {
      "question": "What hydrostatic pressure does the green-hand perforation example produce?",
      "answer": "3,141.9 psi."
    }
  ],
  calculatorLinks: [
    { label: 'Open Math calculators', tab: 'math' },
    { label: 'Tank / cube volume', tab: 'math', toolId: 'math__tank-cube-volume-length-width-height' },
    { label: 'Bottom hole pressure', tab: 'wellbore', toolId: 'wellbore__bottom-hole-pressure-bhp' },
    { label: 'GPT ↔ GPM converter', tab: 'chem', toolId: 'chem__gpt-gpm-converter' }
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
    'Hydraulic horsepower = BPM × psi ÷ 40.8. Max rate = available HHP × 40.8 ÷ pressure.'
  ],
  concepts: [
    'The 0.0009714 shortcut is the same capacity math as ID² ÷ 1,029.4. Use one form and stay with it.',
    'Absolute volume factor (AVF) is gallons of space one pound of proppant occupies: AVF = 1 ÷ (SG × 8.33) in this app. Natural sand at SG 2.65 is about 0.0453 gal/lb.',
    'Pounds of proppant per gallon of clean fluid (PPA) adds both weight and volume. Dirty volume is larger than clean volume, so slurry rate is higher than clean rate.',
    'Hydraulic horsepower (HHP) is the power delivered to the fluid. Engine brake horsepower is higher because of driveline losses. Use the Rod Load checker for the pump on location.',
    'If available HHP and a pressure limit are both known, the rate ceiling is HHP × 40.8 ÷ psi. The lower of that rate and the equipment limit governs.',
    'These rules exist so displacement, sand, and horsepower stay on the same page. A 10% miss on capacity is a large volume error on a long string.'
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
        { label: 'Step 3 — Pipe time', detail: '37.044 ÷ 18 = 2.058 min.' }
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
        { label: 'Step 3 — Density', detail: '(8.40 + 3.0) ÷ 1.135903 = 10.036 lb/gal.' }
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
        { label: 'Step 2 — Rate from available HHP', detail: '1,600 × 40.8 = 65,280. Then 65,280 ÷ 6,400 = 10.2 BPM.' }
      ],
      answer: '8,941 HHP required; 10.2 BPM is the rate ceiling at 6,400 psi with 1,600 HHP',
    }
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
    }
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
    }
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
          "text": "When rate goes up, friction goes up, and it usually goes up by more than the rate ratio once the flow is fast and turbulent. If surface pressure jumps after a rate increase, check friction before calling it a fracture problem."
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
          "text": "Worked example, Tubing capacity and pipe time. Tubing ID is 2.441 in and the string is 6,400 ft. Pump rate is 18 BPM. Find capacity in barrels and minutes to the end of the tubing."
        },
        {
          "type": "p",
          "text": "The relationship used is: Capacity (bbl) = ID² × 0.0009714 × length. Pipe time = capacity ÷ BPM."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Square the ID: 2.441² = 5.958481. Step 2 — Capacity: 5.958481 × 0.0009714 × 6,400 = 37.044 bbl. Step 3 — Pipe time: 37.044 ÷ 18 = 2.058 min."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 37.04 bbl of tubing capacity; about 2.06 min pipe time at 18 BPM. If your number disagrees, check the unit on each line before you change the job."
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
          "text": "Trouble sign 1: Pipe time on the ticket is shorter than the stopwatch. A likely cause is wrong ID, missed iron, or the rate used was slurry instead of the rate actually pumped. The action is rebuild capacity from the tally and divide by the rate that was on the meter."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Densometer PPA and calculated slurry density disagree. A likely cause is wrong SG, wrong base density, or the meter is reading a different cut than the screws. The action is recalculate yield with the proppant actually in the tub, then compare at a steady PPA."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Required HHP is higher than fleet HHP. A likely cause is rate or pressure is above the horsepower plan. The action is drop rate or confirm the pressure limit with the treater before adding pumps."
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
          "text": "Worked example, Slurry density at 3.0 PPA. Base fluid is 8.40 lb/gal. Natural sand (SG 2.65) is added at 3.0 PPA. Find AVF, yield, and slurry density using 8.33 lb/gal water."
        },
        {
          "type": "p",
          "text": "The relationship used is: AVF = 1 ÷ (SG × 8.33). Yield = PPA × AVF + 1. Density = (base + PPA) ÷ yield."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — AVF: 2.65 × 8.33 = 22.0745. AVF = 1 ÷ 22.0745 = 0.045301 gal/lb. Step 2 — Yield: 3.0 × 0.045301 + 1 = 1.135903. Step 3 — Density: (8.40 + 3.0) ÷ 1.135903 = 10.036 lb/gal."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: Slurry density 10.036 lb/gal at 3.0 PPA. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, HHP and the rate a horsepower limit allows. The fleet is pumping 48 BPM at 7,600 psi. Separately, 1,600 HHP is available and the job limit is 6,400 psi. Find required HHP and the max rate at that pressure."
        },
        {
          "type": "p",
          "text": "The relationship used is: HHP = BPM × psi ÷ 40.8. Rate = HHP × 40.8 ÷ psi."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Required HHP: 48 × 7,600 = 364,800. Then 364,800 ÷ 40.8 = 8,941.2 HHP. Step 2 — Rate from available HHP: 1,600 × 40.8 = 65,280. Then 65,280 ÷ 6,400 = 10.2 BPM."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 8,941 HHP required; 10.2 BPM is the rate ceiling at 6,400 psi with 1,600 HHP. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "field-calc-experienced-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Match the calculator constants: Hydrostatic, HHP, and capacity answers in this handbook use the same formulas as the app. If a field shortcut disagrees, use the calculator and the ticket."
        },
        {
          "type": "p",
          "text": "Safety check, Do not exceed rod load to chase rate: A larger plunger or a pressure climb can hit the power-end limit. Check the Rod Load checker and the data plate before you add rate."
        },
        {
          "type": "list",
          "items": [
            "Before the step, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step, call rate and pressure with the units attached.",
            "After the step, write what actually happened, including any reading that did not match the ticket."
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
          "text": "An experienced calculation call names the result, the unit, and the constant used. On the handoff, the next hand hears whether hydrostatic, capacity, or horsepower was the number in question."
        }
      ]
    },
    {
      "id": "field-calc-experienced-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "The 0.0009714 capacity shortcut and the divide-by-1,029.4 form are the same math. Pick one and stay with it so a mid-job switch does not look like a volume change."
        },
        {
          "type": "p",
          "text": "Absolute volume factor uses specific gravity and 8.33 lb/gal in this app. Natural sand near 2.65 specific gravity is about 0.0453 gallons per pound. A different sand needs its own factor."
        },
        {
          "type": "p",
          "text": "Slurry rate is clean rate times yield. Holding clean rate while PPA climbs still raises the dirty-side rate, the hose velocity, and the pump demand."
        },
        {
          "type": "p",
          "text": "Hydraulic horsepower is rate times pressure divided by 40.8. If available horsepower and a pressure limit are both known, the rate ceiling is horsepower times 40.8 divided by psi."
        },
        {
          "type": "p",
          "text": "Pipe time is volume divided by rate. Use the same barrels and the same barrels-per-minute. Mixing gallons into that division is a common flush error."
        },
        {
          "type": "p",
          "text": "If a field shortcut disagrees with the calculator, use the calculator. Hydrostatic, horsepower, and capacity in this handbook match the app."
        },
        {
          "type": "p",
          "text": "A slurry density check is a mass balance, not a color check. Carrier density plus PPA, divided by yield, is the number the densometer should approach."
        },
        {
          "type": "p",
          "text": "Friction is not a fixed psi per hundred feet. Rate, density, viscosity, length, and inside diameter all move it. Use the wellbore friction card or a measured step-down."
        },
        {
          "type": "p",
          "text": "On a horizontal well, flush volume follows measured depth along the pipe, while hydrostatic follows true vertical depth. Using one depth for both jobs is a ticket error."
        },
        {
          "type": "p",
          "text": "When two calculators disagree, check the inputs before you average the answers. A wrong density or a wrong depth will move hydrostatic and bottom-hole pressure together."
        },
        {
          "type": "p",
          "text": "Natural sand at specific gravity 2.65 has an absolute volume factor of about 0.0453 gallons per pound in this app. Slurry yield at 2.0 PPA is then about 1.091 gallons of slurry per gallon of clean fluid."
        },
        {
          "type": "p",
          "text": "Dirty volume is larger than clean volume, so slurry rate is higher than clean rate. Watch the dirty-side hoses when PPA climbs even if the clean rate is held."
        },
        {
          "type": "p",
          "text": "If available horsepower and a pressure limit are both known, the rate ceiling is horsepower times 40.8 divided by psi. The lower of that rate and the equipment limit governs."
        },
        {
          "type": "p",
          "text": "The tubing example holds 37.04 barrels and takes about 2.06 minutes at 18 BPM. Pipe time is volume divided by rate, with both numbers in the same units."
        },
        {
          "type": "p",
          "text": "Match the calculator constants. Hydrostatic, horsepower, and capacity answers in this handbook use the same formulas as the app. If a field shortcut disagrees, use the calculator."
        },
        {
          "type": "p",
          "text": "Friction rises with rate, viscosity, density, and length, and falls as pipe ID grows. Do not invent a psi-per-hundred-feet number when the wellbore card or a step-down is available."
        },
        {
          "type": "p",
          "text": "A slurry density check uses carrier density plus PPA, divided by yield. If the densometer disagrees, check concentration and the meter before changing the design."
        },
        {
          "type": "p",
          "text": "On a horizontal well, keep measured depth for volume and true vertical depth for hydrostatic. Mixing those depths is a ticket error, not a rounding error."
        },
        {
          "type": "p",
          "text": "Yield and clean-fluid ratio are inverses. If yield is 1.091, clean rate is slurry rate times 1 divided by 1.091. Do not multiply when you meant to divide."
        },
        {
          "type": "p",
          "text": "Horsepower, rod load, and fluid-end pressure are three different limits. The job is governed by whichever limit is reached first."
        },
        {
          "type": "p",
          "text": "Pipe time changes when rate changes. Recalculate displacement time if the pumps cannot hold the planned rate."
        },
        {
          "type": "p",
          "text": "Use the sand specific gravity on the ticket. A ceramic or a coated sand does not use the natural-sand volume factor."
        },
        {
          "type": "p",
          "text": "Friction from a smaller ID can look like a fracture-pressure increase. Check the iron and the casing ID before the design is changed."
        },
        {
          "type": "p",
          "text": "On a horizontal well, keep a separate line for TVD and MD on every bottom-hole calculation."
        },
        {
          "type": "p",
          "text": "Yield and clean-fluid ratio are inverses. Divide when you mean to recover clean rate from slurry rate."
        },
        {
          "type": "p",
          "text": "The job stops at the first limit reached: horsepower, rod load, or fluid-end pressure."
        },
        {
          "type": "p",
          "text": "Recalculate pipe time if the pumps cannot hold the planned rate."
        },
        {
          "type": "p",
          "text": "Use the specific gravity of the sand on the ticket."
        },
        {
          "type": "p",
          "text": "Check iron and casing ID before a friction rise is blamed on the fracture."
        },
        {
          "type": "p",
          "text": "Write clean rate, slurry rate, and yield on the same line when sand is in the fluid. A pump rate with no label will be compared with the wrong design number."
        },
        {
          "type": "p",
          "text": "Before the stage, check horsepower, rod load, and fluid-end pressure. The lowest of those limits is the one the pumps have to respect."
        },
        {
          "type": "p",
          "text": "If pipe time changes because rate fell, recalculate the displacement. The original minutes assumed the original rate."
        },
        {
          "type": "p",
          "text": "Before the stage, write the governing limit and the formula that produced it. Horsepower, capacity, and slurry yield should be checkable without rebuilding the whole sheet."
        },
        {
          "type": "p",
          "text": "If a shortcut and the calculator disagree, use the calculator and note the shortcut that was wrong so the next stage does not repeat it."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "Are ID squared times 0.0009714 and ID squared divided by 1,029.4 different capacity methods?",
      "answer": "No. They are the same shortcut. Pick one form and stay with it for the whole calculation."
    },
    {
      "question": "What absolute volume factor does this app use for natural sand at SG 2.65?",
      "answer": "About 0.0453 gal/lb. AVF is 1 divided by specific gravity times 8.33."
    },
    {
      "question": "Why is slurry rate higher than clean rate once sand is in the fluid?",
      "answer": "PPA adds both weight and volume. Dirty volume is larger than clean volume, so the dirty-side rate is higher."
    },
    {
      "question": "You know available HHP and a pressure limit. How do you get the rate ceiling?",
      "answer": "Rate ceiling is HHP times 40.8 divided by psi. The lower of that rate and the equipment limit governs."
    },
    {
      "question": "A field shortcut disagrees with the calculator. Which number do you use?",
      "answer": "Use the calculator. Hydrostatic, HHP, and capacity answers in this handbook use the same formulas as the app."
    },
    {
      "question": "What tubing capacity and pipe time does the experienced example produce?",
      "answer": "37.04 barrels of tubing capacity, and about 2.06 minutes of pipe time at 18 BPM."
    }
  ],
  calculatorLinks: [
    { label: 'Open Math calculators', tab: 'math' },
    { label: 'AVF / yield / slurry density', tab: 'sand', toolId: 'sand__avf-cfr-yield-slurry-density' },
    { label: 'Stage energy / HHP', tab: 'hp', toolId: 'hp__stage-energy-analysis' },
    { label: 'Wellbore capacity', tab: 'wellbore', toolId: 'wellbore__wellbore-capacity-multi-section' }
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
    'When fluid density changes, recompute hydrostatic before you trust an old ISIP.'
  ],
  concepts: [
    'Bottom-hole treating pressure (BHTP) is the pressure at the perforations while pumping. Instantaneous shut-in pressure (ISIP) is the surface pressure right after the pumps stop, when friction has died.',
    'While pumping, BHTP = wellhead treating pressure + hydrostatic − pipe friction − perforation friction. After shut-in, BHTP ≈ ISIP + hydrostatic if the well is static.',
    'Hydrostatic still uses TVD and density × 0.05195. A slurry column is heavier than the clean fluid, so the same BHTP needs less surface pressure.',
    'Friction rises with rate, viscosity, density, and length, and falls as pipe ID grows. Use a friction model or a measured step-down; do not invent a psi/100 ft number.',
    'Frac gradient (psi/ft) = BHTP ÷ TVD. Net pressure is BHTP minus closure stress. Rising net pressure at a steady rate can mean the fracture is packing off.',
    'If the well is shut in with a heavier fluid than the fluid used to measure ISIP, the new ISIP is lower by the hydrostatic difference. Recompute before you call the well.',
    'The Wellbore frac-gradient card uses ISIP ÷ TVD + 0.433. Net pressure on that card is ISIP + hydrostatic − closure. Those are the same numbers used in the fracture-diagnostics bulletin.'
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
        { label: 'Step 2 — BHTP', detail: '6,200 + 3,871.314 − 1,450 = 8,621.314 psi.' }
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
        { label: 'Step 2 — Hydrostatic', detail: '10.0360645 × 7,800 × 0.05195 = 4,066.7 psi.' }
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
        { label: 'Step 3 — New ISIP', detail: '2,100 + 3,316.488 − 3,711.308 = 1,705.18 psi.' }
      ],
      answer: 'About 1,705 psi ISIP after the density change',
    }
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
    }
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
    }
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
          "text": "Worked example, BHTP from treating pressure, slurry, and friction. Surface treating pressure is 6,200 psi. Slurry density is 9.20 lb/gal at 8,100 ft TVD. Pipe friction is 1,450 psi and perforation friction is treated as zero. Find hydrostatic head and BHTP."
        },
        {
          "type": "p",
          "text": "The relationship used is: Hydrostatic = density × TVD × 0.05195. BHTP = treating + hydrostatic − friction."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Hydrostatic: 9.20 × 8,100 × 0.05195 = 3,871.314 psi. Step 2 — BHTP: 6,200 + 3,871.314 − 1,450 = 8,621.314 psi."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 3,871 psi hydrostatic; BHTP 8,621 psi. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Flow in a pipe is laminar or turbulent depending on how inertia compares with viscosity. The usual transition in a circular pipe is near a Reynolds number of 2100, and roughness can move that point. Laminar flow is the slow, low-rate case. Frac treating rates in casing and iron are turbulent."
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
          "text": "Trouble sign 1: Calculated BHTP disagrees with the model. A likely cause is mD used instead of TVD, slurry density left out, or friction omitted. The action is rebuild hydrostatic with TVD and current density, then add treating pressure and subtract friction."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: ISIP jumped after a flush with lighter fluid. A likely cause is hydrostatic head dropped, so surface shut-in pressure rose for the same BHTP. The action is correct ISIP for the density change before you compare it to the previous stage."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Treating pressure climbs while rate falls. A likely cause is screen-out, packed perforations, or a sudden PPA spike. The action is call the treater. Do not chase rate into a rising pressure."
        },
        {
          "type": "p",
          "text": "If the well is shut in with a heavier fluid than the fluid used to measure ISIP, the new ISIP is lower by the hydrostatic difference. Recompute before you call the well."
        },
        {
          "type": "p",
          "text": "The app does not ask the crew for a Reynolds number. It uses measured or modeled friction on the wellbore cards. If a friction number on the ticket disagrees with the pressure chart, check rate, density, and ID before changing the fracture interpretation."
        }
      ]
    },
    {
      "id": "field-calc-seasoned-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example, Hydrostatic head of a 3.0 PPA slurry. The same 8.40 lb/gal base fluid and 3.0 PPA sand from the experienced handbook (slurry density 10.036 lb/gal) now fills 7,800 ft TVD. Find hydrostatic pressure."
        },
        {
          "type": "p",
          "text": "The relationship used is: Hydrostatic = slurry density × TVD × 0.05195"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Use the slurry density: 10.0360645 lb/gal from (8.40 + 3.0) ÷ 1.135903. Step 2 — Hydrostatic: 10.0360645 × 7,800 × 0.05195 = 4,066.7 psi."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 4,067 psi hydrostatic head on the 3.0 PPA slurry. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, ISIP after the well is loaded with heavier fluid. ISIP with 8.40 lb/gal fluid is 2,100 psi at 7,600 ft TVD. The well is later full of 9.40 lb/gal fluid. Estimate the new ISIP if BHTP is unchanged."
        },
        {
          "type": "p",
          "text": "The relationship used is: New ISIP = old ISIP + old hydrostatic − new hydrostatic"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Old hydrostatic: 8.40 × 7,600 × 0.05195 = 3,316.488 psi. Step 2 — New hydrostatic: 9.40 × 7,600 × 0.05195 = 3,711.308 psi. Step 3 — New ISIP: 2,100 + 3,316.488 − 3,711.308 = 1,705.18 psi."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: About 1,705 psi ISIP after the density change. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Example with new numbers: a stage at 55 BPM shows 820 psi of pipe friction. If rate rises to 70 BPM and the fluid is unchanged, friction will be higher than 820 times 70/55, because turbulent friction grows faster than rate. Do not assign all of the extra surface pressure to fracture net pressure."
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
          "text": "Safety check, A screen-out is a pressure event: Stay out of the line of fire during a rapid pressure climb. Follow the shut-down steps in the SOP."
        },
        {
          "type": "p",
          "text": "Safety check, Flush with the designed density: A different flush density changes hydrostatic head and can swing BHTP even when barrels look right."
        },
        {
          "type": "list",
          "items": [
            "Before the step, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step, call rate and pressure with the units attached.",
            "After the step, write what actually happened, including any reading that did not match the ticket."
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
          "text": "A seasoned calculation call names BHTP, friction, and density. On the handoff, the next hand hears ISIP, the fluid in the hole, and whether net pressure was rising, flat, or falling."
        }
      ]
    },
    {
      "id": "field-calc-seasoned-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "The Wellbore frac-gradient card uses ISIP ÷ TVD + 0.433. Net pressure on that card is ISIP + hydrostatic − closure. Those are the same numbers used in the fracture-diagnostics bulletin."
        },
        {
          "type": "p",
          "text": "Bottom-hole treating pressure while pumping is wellhead pressure plus hydrostatic, minus pipe friction and perforation friction. After shut-in, friction dies, and bottom-hole pressure is about ISIP plus hydrostatic if the well is static."
        },
        {
          "type": "p",
          "text": "ISIP is not closure. ISIP is the surface pressure right after the pumps stop. Closure is read later on the falloff. Using ISIP as closure makes net pressure look too high."
        },
        {
          "type": "p",
          "text": "A slurry column raises hydrostatic, so the same bottom-hole pressure needs less surface pressure. If density jumps and surface pressure does not, check whether the densometer or the friction estimate moved."
        },
        {
          "type": "p",
          "text": "Treating rates in casing and iron are turbulent. The usual circular-pipe transition is near a Reynolds number of 2100. Turbulent friction grows faster than rate and is very sensitive to inside diameter."
        },
        {
          "type": "p",
          "text": "The app does not ask the crew for a Reynolds number. It uses measured or modeled friction on the wellbore cards. If the friction number and the chart disagree, check rate, density, and ID before changing the fracture interpretation."
        },
        {
          "type": "p",
          "text": "Net pressure is bottom-hole pressure minus closure. A slow rise at steady rate can mean the fracture is extending. A steep rise can mean packing. A flat or falling net pressure can mean height growth."
        },
        {
          "type": "p",
          "text": "Frac gradient on this app is bottom-hole treating pressure divided by true vertical depth. Do not use measured depth on a horizontal well for that gradient."
        },
        {
          "type": "p",
          "text": "Example check with new numbers: a stage at 55 BPM shows 820 psi of pipe friction. If rate rises to 70 BPM and the fluid is unchanged, friction will be higher than 820 times 70/55, because turbulent friction grows faster than rate."
        },
        {
          "type": "p",
          "text": "Do not assign all of an extra surface-pressure rise to fracture net pressure. Split out hydrostatic, pipe friction, and perforation friction first."
        },
        {
          "type": "p",
          "text": "A screen-out is a pressure event. Stay out of the line of fire and follow the shut-down steps. The calculation can wait until the iron is safe."
        },
        {
          "type": "p",
          "text": "While pumping, bottom-hole treating pressure equals wellhead treating pressure plus hydrostatic, minus pipe friction and perforation friction. After shut-in, it is about ISIP plus hydrostatic if the well is static."
        },
        {
          "type": "p",
          "text": "The seasoned example uses slurry hydrostatic of 3,871 psi and a bottom-hole treating pressure of 8,621 psi. If your number disagrees, check density, TVD, and which friction terms were subtracted."
        },
        {
          "type": "p",
          "text": "Frac gradient is bottom-hole treating pressure divided by TVD. Net pressure is bottom-hole pressure minus closure. Rising net pressure at a steady rate can mean the fracture is packing off."
        },
        {
          "type": "p",
          "text": "Laminar flow is the slow, low-rate case. Frac treating rates in casing and iron are turbulent. Roughness can move the transition, but the crew still treats the job as turbulent flow."
        },
        {
          "type": "p",
          "text": "Pipe ID is a strong friction term. A smaller ID raises velocity and friction. Do not assign that extra surface pressure to the fracture."
        },
        {
          "type": "p",
          "text": "A slurry column is heavier than clean fluid, so the same bottom-hole pressure needs less surface pressure. Say which fluid is in the hole before the gradient is called."
        },
        {
          "type": "p",
          "text": "The app does not ask for a Reynolds number. Use the wellbore friction cards. If the card and the chart disagree, check rate, density, and ID first."
        },
        {
          "type": "p",
          "text": "Stay out of the line of fire during a rapid pressure climb. Follow the shut-down steps in the SOP."
        },
        {
          "type": "p",
          "text": "Split surface pressure into hydrostatic, pipe friction, perforation friction, and net pressure before the chart is interpreted. A rise in one term is not automatically a rise in another."
        },
        {
          "type": "p",
          "text": "If density rises and surface pressure falls while bottom-hole pressure stays flat, the hydrostatic term moved. Say that before anyone calls a fracture change."
        },
        {
          "type": "p",
          "text": "A step-down after shut-in planning still needs the same rate steps written down. An undocumented rate drop cannot separate perforation friction from pipe friction."
        },
        {
          "type": "p",
          "text": "Split surface pressure into hydrostatic, friction, and net pressure before the chart is interpreted."
        },
        {
          "type": "p",
          "text": "Write the friction terms next to BHTP. A bottom-hole number with no friction note cannot be compared with the next stage."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "What is the difference between BHTP and ISIP?",
      "answer": "BHTP is the pressure at the perforations while pumping. ISIP is the surface pressure right after the pumps stop, when friction has died and the fracture has not yet closed."
    },
    {
      "question": "While pumping, which terms turn wellhead treating pressure into BHTP?",
      "answer": "Add hydrostatic, then subtract pipe friction and perforation friction. After shut-in, BHTP is about ISIP plus hydrostatic if the well is static."
    },
    {
      "question": "The hole is full of slurry instead of clean fluid. What happens to the surface pressure needed for the same BHTP?",
      "answer": "It falls. A slurry column is heavier, so hydrostatic is higher and the same bottom-hole pressure needs less surface pressure. Hydrostatic still uses TVD and 0.05195."
    },
    {
      "question": "Treating flow in casing and iron is usually laminar or turbulent, and what does that mean for friction versus rate?",
      "answer": "Turbulent. The usual pipe transition is near a Reynolds number of 2100. Turbulent friction grows faster than rate, and it is very sensitive to pipe ID. The app uses measured or modeled friction; it does not ask the crew for a Reynolds number."
    },
    {
      "question": "A screen-out starts while you are watching BHTP. Where do you stand?",
      "answer": "Out of the line of fire. Follow the shut-down steps in the SOP."
    },
    {
      "question": "What hydrostatic and BHTP does the seasoned treating-pressure example produce?",
      "answer": "3,871 psi hydrostatic and 8,621 psi BHTP."
    }
  ],
  calculatorLinks: [
    { label: 'Bottom hole pressure', tab: 'wellbore', toolId: 'wellbore__bottom-hole-pressure-bhp' },
    { label: 'STP predictor', tab: 'wellbore', toolId: 'wellbore__surface-treating-pressure-stp-predictor' },
    { label: 'Frac gradient', tab: 'wellbore', toolId: 'wellbore__frac-gradient-related' },
    { label: 'Open Wellbore calculators', tab: 'wellbore' }
  ],
  keywords:
    'field calc seasoned bhtp isip friction hydrostatic slurry density frac gradient net pressure tvd',
};
