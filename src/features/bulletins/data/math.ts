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
  sections: [
    {
      "id": "math-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Field math is unit discipline. A clean tank ticket in gallons, a flush in barrels, and a casing table in gal/ft only agree after you convert. Keep 1 bbl = 42 gal in your head, and write the unit on every line."
        }
      ]
    },
    {
      "id": "math-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "A rectangular tank is length × width × height. Convert every side to the same unit first. Cubic inches become gallons by dividing by 231. Cubic feet become gallons by multiplying by 7.48."
        },
        {
          "type": "p",
          "text": "A circle’s area is π × (diameter ÷ 2)². Pipe, hose, and plunger math all start there. Cylinder volume is that area times length."
        },
        {
          "type": "p",
          "text": "Worked example on math, Clean fluid: gallons to barrels. The pit report shows 25,200 gallons of clean fluid ready for the pad. Convert that ticket to barrels before you compare it to the design."
        },
        {
          "type": "p",
          "text": "The relationship used on math is: Volume (bbl) = gallons ÷ 42"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on math in order. Step 1 — Write the conversion: 1 barrel = 42 gallons, so barrels = gallons ÷ 42. Step 2 — Plug in the ticket: 25,200 gal ÷ 42 gal/bbl. Step 3 — Divide: 25,200 ÷ 42 = 600."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on math is: 600 bbl of clean fluid. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "math-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "The field shortcut for internal capacity is Volume (bbl) = ID² × 0.0009714 × Length (ft). The same relationship is ID² × Length ÷ 1,029.4. Use one form and stick with it so you do not mix constants mid-calculation."
        },
        {
          "type": "p",
          "text": "Casing capacity is usually taken from a capacity-factor table (gal/ft) for a given OD and weight, because wall thickness changes the ID. Multi-string wells are just the sum of each interval."
        }
      ]
    },
    {
      "id": "math-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1 on math: Flush barrels on the ticket do not match the casing table. A likely cause on math is Wrong weight/ID, missed a liner top, or surface iron left out of the total. The action on math is Rebuild the string from the tally, add blender-to-wellhead iron, then recompute."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on math: Tank gallons jump after a unit conversion. A likely cause on math is Feet mixed with inches, or 231 in³/gal used on a cubic-foot volume. The action on math is Convert every dimension to one unit, then apply 231 or 7.48 — never both."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on math: Capacity factor back-calc lands between two casing sizes. A likely cause on math is Depth is MD vs TVD mix-up, or the well is not full. The action on math is Confirm the measured depth used for the fill, then match the nearest table factor."
        },
        {
          "type": "p",
          "text": "If a well holds a known volume at a known depth, capacity factor (gal/ft) = (barrels × 42) ÷ depth. Match that factor to the casing table before you trust a flush."
        }
      ]
    },
    {
      "id": "math-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example on math, Rectangular tank capacity. A frac tank measures 10 ft wide, 22 ft long, and 12 ft high. Find the gallon capacity if the tank is filled to the roof line."
        },
        {
          "type": "p",
          "text": "The relationship used on math is: Gallons = Length (ft) × Width (ft) × Height (ft) × 7.48"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on math in order. Step 1 — Cubic feet: 10 ft × 22 ft = 220 ft². Then 220 ft² × 12 ft = 2,640 ft³. Step 2 — Convert to gallons: 1 ft³ = 7.48 gal, so 2,640 × 7.48. Step 3 — Multiply: 2,640 × 7.48 = 19,747.2."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on math is: 19,747.2 gal. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on math, Single-string wellbore capacity. A vertical well has a 5.00 in inner diameter and is 5,000 ft deep. Estimate barrel capacity with the field shortcut."
        },
        {
          "type": "p",
          "text": "The relationship used on math is: Volume (bbl) = ID² × 0.0009714 × Depth (ft)"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on math in order. Step 1 — Square the ID: 5² = 25. Step 2 — Apply the constant: 25 × 0.0009714 = 0.024285 bbl/ft. Step 3 — Multiply by depth: 0.024285 × 5,000 = 121.425."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on math is: 121.4 bbl (report 121.425 bbl before rounding). If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on math, Two-string casing plus a capacity-factor check. Casing is 7 in 23# from 0–400 ft (1.6535 gal/ft) and 4.5 in 11.6# from 400–7,500 ft (0.6528 gal/ft). After the job, a well holds 205 bbl at 13,470 ft. Find the gallons in the two-string well, then the capacity factor of the second well."
        },
        {
          "type": "p",
          "text": "The relationship used on math is: Gallons = Σ (capacity factor × interval length). Capacity factor (gal/ft) = (bbl × 42) ÷ depth."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on math in order. Step 1 — Top interval: 1.6535 gal/ft × 400 ft = 661.4 gal. Step 2 — Bottom interval: Length = 7,500 − 400 = 7,100 ft. Then 0.6528 × 7,100 = 4,634.88 gal. Step 3 — Add the strings: 661.4 + 4,634.88 = 5,296.28 gal. Step 4 — Back-calculate the second well: 205 bbl × 42 = 8,610 gal. Then 8,610 ÷ 13,470 ft = 0.6392 gal/ft, which matches 4.5 in 12.75# casing."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on math is: 5,296.28 gal in the two-string well; 0.6392 gal/ft on the check well. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "math-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on math, Sanity-check every flush: A 10% capacity error is hundreds of gallons of sand left in the casing or pumped into the formation. Recalculate before you call flush complete."
        },
        {
          "type": "p",
          "text": "Safety check on math, Do not invent an ID: Never assume a nominal OD is the inner diameter. Use the tally, the capacity-factor table, or a measured ID."
        },
        {
          "type": "list",
          "items": [
            "Before the step on math, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on math, call rate and pressure with the units attached.",
            "After the step on math, write what actually happened, including any reading that did not match the ticket."
          ]
        }
      ]
    },
    {
      "id": "math-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call on math names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on math."
        },
        {
          "type": "p",
          "text": "Handoff on math: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained on math."
        }
      ]
    },
    {
      "id": "math-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss on math is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on math."
        },
        {
          "type": "p",
          "text": "Another miss on math is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on math."
        },
        {
          "type": "p",
          "text": "Field math is unit discipline. A clean tank ticket in gallons, a flush in barrels, and a casing table in gal/ft only agree after you convert. Keep 1 bbl = 42 gal in your head, and write the unit on every line. On math, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on math, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A rectangular tank is length × width × height. Convert every side to the same unit first. Cubic inches become gallons by dividing by 231. Cubic feet become gallons by multiplying by 7.48. On math, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on math, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A circle’s area is π × (diameter ÷ 2)². Pipe, hose, and plunger math all start there. Cylinder volume is that area times length. On math, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on math, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "The field shortcut for internal capacity is Volume (bbl) = ID² × 0.0009714 × Length (ft). The same relationship is ID² × Length ÷ 1,029.4. Use one form and stick with it so you do not mix constants mid-calculation. On math, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on math, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Casing capacity is usually taken from a capacity-factor table (gal/ft) for a given OD and weight, because wall thickness changes the ID. Multi-string wells are just the sum of each interval. On math, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on math, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "If a well holds a known volume at a known depth, capacity factor (gal/ft) = (barrels × 42) ÷ depth. Match that factor to the casing table before you trust a flush. On math, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on math, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On math, what is the working rule in concept 1?",
      "answer": "Field math is unit discipline. A clean tank ticket in gallons, a flush in barrels, and a casing table in gal/ft only agree after you convert. Keep 1 bbl = 42 gal in your head, and write the unit on every line."
    },
    {
      "question": "On math, what is the working rule in concept 2?",
      "answer": "A rectangular tank is length × width × height. Convert every side to the same unit first. Cubic inches become gallons by dividing by 231. Cubic feet become gallons by multiplying by 7.48."
    },
    {
      "question": "On math, what is the working rule in concept 3?",
      "answer": "A circle’s area is π × (diameter ÷ 2)². Pipe, hose, and plunger math all start there. Cylinder volume is that area times length."
    },
    {
      "question": "On math, what is the working rule in concept 4?",
      "answer": "The field shortcut for internal capacity is Volume (bbl) = ID² × 0.0009714 × Length (ft). The same relationship is ID² × Length ÷ 1,029.4. Use one form and stick with it so you do not mix constants mid-calculation."
    },
    {
      "question": "On math, what is the working rule in concept 5?",
      "answer": "Casing capacity is usually taken from a capacity-factor table (gal/ft) for a given OD and weight, because wall thickness changes the ID. Multi-string wells are just the sum of each interval."
    },
    {
      "question": "On math, what answer does the example 'Clean fluid: gallons to barrels' produce?",
      "answer": "600 bbl of clean fluid"
    }
  ],
  calculatorLinks: [
    { label: 'Open Math calculators', tab: 'math' },
    { label: 'Wellbore capacity tools', tab: 'wellbore' },
  ],
  keywords:
    'math conversion 42 gal bbl tank pipe iron 0.0009714 capacity factor casing wellbore gallons cubic',
};
