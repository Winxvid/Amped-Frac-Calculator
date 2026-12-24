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
    'Add every casing string and every stick of iron — then back-calculate capacity factor if the ticket disagrees.'
  ],
  concepts: [
    'Field math is unit discipline. A clean tank ticket in gallons, a flush in barrels, and a casing table in gal/ft only agree after you convert. Keep 1 bbl = 42 gal in your head, and write the unit on every line.',
    'A rectangular tank is length × width × height. Convert every side to the same unit first. Cubic inches become gallons by dividing by 231. Cubic feet become gallons by multiplying by 7.48.',
    'A circle’s area is π × (diameter ÷ 2)². Pipe, hose, and plunger math all start there. Cylinder volume is that area times length.',
    'The field shortcut for internal capacity is Volume (bbl) = ID² × 0.0009714 × Length (ft). The same relationship is ID² × Length ÷ 1,029.4. Use one form and stick with it so you do not mix constants mid-calculation.',
    'Casing capacity is usually taken from a capacity-factor table (gal/ft) for a given OD and weight, because wall thickness changes the ID. Multi-string wells are just the sum of each interval.',
    'If a well holds a known volume at a known depth, capacity factor (gal/ft) = (barrels × 42) ÷ depth. Match that factor to the casing table before you trust a flush.'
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
        { label: 'Step 3 — Divide', detail: '25,200 ÷ 42 = 600.' }
      ],
      answer: '600 bbl of clean fluid',
    },
    {
      id: 'math-tank-gal',
      title: 'Rectangular tank capacity',
      scenario:
        'A square-cornered frac-tank trailer measures 10 ft wide, 22 ft long, and 12 ft high. Find the gallon capacity if the tank is filled to the roof line.',
      formula: 'Gallons = Length (ft) × Width (ft) × Height (ft) × 7.48',
      steps: [
        { label: 'Step 1 — Cubic feet', detail: '10 ft × 22 ft = 220 ft². Then 220 ft² × 12 ft = 2,640 ft³.' },
        { label: 'Step 2 — Convert to gallons', detail: '1 ft³ = 7.48 gal, so 2,640 × 7.48.' },
        { label: 'Step 3 — Multiply', detail: '2,640 × 7.48 = 19,747.2.' }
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
        { label: 'Step 3 — Multiply by depth', detail: '0.024285 × 5,000 = 121.425.' }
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
        }
      ],
      answer: '5,296.28 gal in the two-string well; 0.6392 gal/ft on the check well',
    }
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
    }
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
    }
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
          "text": "Worked example, Clean fluid: gallons to barrels. The pit report shows 25,200 gallons of clean fluid ready for the pad. Convert that ticket to barrels before you compare it to the design."
        },
        {
          "type": "p",
          "text": "The relationship used is: Volume (bbl) = gallons ÷ 42"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Write the conversion: 1 barrel = 42 gallons, so barrels = gallons ÷ 42. Step 2 — Plug in the ticket: 25,200 gal ÷ 42 gal/bbl. Step 3 — Divide: 25,200 ÷ 42 = 600."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 600 bbl of clean fluid. If your number disagrees, check the unit on each line before you change the job."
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
          "text": "Trouble sign 1: Flush barrels on the ticket do not match the casing table. A likely cause is wrong weight/ID, missed a liner top, or surface iron left out of the total. The action is rebuild the string from the tally, add blender-to-wellhead iron, then recompute."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Tank gallons jump after a unit conversion. A likely cause is feet mixed with inches, or 231 in³/gal used on a cubic-foot volume. The action is convert every dimension to one unit, then apply 231 or 7.48 — never both."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Capacity factor back-calc lands between two casing sizes. A likely cause is depth is MD vs TVD mix-up, or the well is not full. The action is confirm the measured depth used for the fill, then match the nearest table factor."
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
          "text": "Worked example, Rectangular tank capacity. A square-cornered frac-tank trailer measures 10 ft wide, 22 ft long, and 12 ft high. Find the gallon capacity if the tank is filled to the roof line."
        },
        {
          "type": "p",
          "text": "The relationship used is: Gallons = Length (ft) × Width (ft) × Height (ft) × 7.48"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Cubic feet: 10 ft × 22 ft = 220 ft². Then 220 ft² × 12 ft = 2,640 ft³. Step 2 — Convert to gallons: 1 ft³ = 7.48 gal, so 2,640 × 7.48. Step 3 — Multiply: 2,640 × 7.48 = 19,747.2."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 19,747.2 gal. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Single-string wellbore capacity. A vertical well has a 5.00 in inner diameter and is 5,000 ft deep. Estimate barrel capacity with the field shortcut."
        },
        {
          "type": "p",
          "text": "The relationship used is: Volume (bbl) = ID² × 0.0009714 × Depth (ft)"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Square the ID: 5² = 25. Step 2 — Apply the constant: 25 × 0.0009714 = 0.024285 bbl/ft. Step 3 — Multiply by depth: 0.024285 × 5,000 = 121.425."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 121.4 bbl (report 121.425 bbl before rounding). If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Two-string casing plus a capacity-factor check. Casing is 7 in 23# from 0–400 ft (1.6535 gal/ft) and 4.5 in 11.6# from 400–7,500 ft (0.6528 gal/ft). After the job, a well holds 205 bbl at 13,470 ft. Find the gallons in the two-string well, then the capacity factor of the second well."
        },
        {
          "type": "p",
          "text": "The relationship used is: Gallons = Σ (capacity factor × interval length). Capacity factor (gal/ft) = (bbl × 42) ÷ depth."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Top interval: 1.6535 gal/ft × 400 ft = 661.4 gal. Step 2 — Bottom interval: Length = 7,500 − 400 = 7,100 ft. Then 0.6528 × 7,100 = 4,634.88 gal. Step 3 — Add the strings: 661.4 + 4,634.88 = 5,296.28 gal. Step 4 — Back-calculate the second well: 205 bbl × 42 = 8,610 gal. Then 8,610 ÷ 13,470 ft = 0.6392 gal/ft, which matches 4.5 in 12.75# casing."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 5,296.28 gal in the two-string well; 0.6392 gal/ft on the check well. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "math-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Sanity-check every flush: A 10% capacity error is hundreds of gallons of sand left in the casing or pumped into the formation. Recalculate before you call flush complete."
        },
        {
          "type": "p",
          "text": "Safety check, Do not invent an ID: Never assume a nominal OD is the inner diameter. Use the tally, the capacity-factor table, or a measured ID."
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
      "id": "math-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A math radio call names the number and the unit. Say 600 barrels, not 600. On the handoff, the next hand hears the last conversion, the depth or strap used, and whether the flush matched the ticket."
        }
      ]
    },
    {
      "id": "math-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A tank strap that was read in inches cannot be compared with a flush called in barrels until both numbers carry a unit. Write gal, bbl, ft, or in on the same line as the figure. A bare number is not a ticket."
        },
        {
          "type": "p",
          "text": "If the pit report and the blender total disagree by more than a strap error, stop and find the unit before you add water. The usual miss is treating 1,000 gallons as 1,000 barrels, or the reverse, on a night ticket."
        },
        {
          "type": "p",
          "text": "Pipe capacity uses inside diameter, not the painted outside diameter. A 4.5 inch casing string is not a 4.5 inch hole. Use the capacity table for that weight, or measure the ID if the table is missing."
        },
        {
          "type": "p",
          "text": "Iron from the blender to the wellhead holds fluid too. Leaving that iron out of the flush makes the displacement look finished while sand is still in the surface line."
        },
        {
          "type": "p",
          "text": "When a multi-string well is flushed, add each interval separately. A short top string with a large ID can hold as much as a long bottom string with a small ID. Do not average the two factors."
        },
        {
          "type": "p",
          "text": "The 0.0009714 shortcut is for a circular hole. It is not a tank formula and it is not a hose-count formula. If the shape is a box, use length times width times height."
        },
        {
          "type": "p",
          "text": "Round only at the end. Rounding each interval to a whole barrel and then adding them can move a flush by several barrels on a long lateral."
        },
        {
          "type": "p",
          "text": "A sanity check is a second method, not a second guess. If the shortcut and the capacity table disagree, find which ID or which unit was wrong before the flush is called complete."
        },
        {
          "type": "p",
          "text": "A capacity-factor check after the job uses gallons divided by depth. If a well holds 205 barrels at 13,470 feet, the factor is 205 times 42 divided by 13,470. Match that result to the casing table before the next flush is trusted."
        },
        {
          "type": "p",
          "text": "Cubic feet become gallons by multiplying by 7.48. A 10 by 22 by 12 foot tank holds 2,640 cubic feet, which is 19,747.2 gallons if it is filled to the roof line. Leave freeboard out of that number unless the strap says otherwise."
        },
        {
          "type": "p",
          "text": "The wellbore shortcut for a 5.00 inch ID and 5,000 feet is 25 times 0.0009714 times 5,000, or 121.425 barrels. Report the unrounded figure on the worksheet, then round only when the procedure asks for a called volume."
        },
        {
          "type": "p",
          "text": "When two strings are in the well, compute each interval and add. Do not use the bottom-string factor for the top string. A short large-ID interval can hold more fluid than its length suggests."
        },
        {
          "type": "p",
          "text": "If the flush is called complete and the well still takes fluid with no pressure, the volume or the shot depth is the first check. Recalculate before anyone adds another barrel from memory."
        },
        {
          "type": "p",
          "text": "Write the conversion on the same line as the answer. A flush called as 195 barrels should also show the gallons if the ticket was built in gallons, so the next hand can check the 42 without rebuilding the sheet."
        },
        {
          "type": "p",
          "text": "If two people get different capacities, compare IDs and units before comparing arithmetic. Most misses are a nominal OD, a missed iron joint, or a gallons-versus-barrels swap."
        },
        {
          "type": "p",
          "text": "Keep the worksheet with the ticket. The next stage should be able to see the ID, the depth, and the conversion without asking who did the math."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "A tank ticket is in gallons and the flush is in barrels. What has to happen before those two numbers can be compared?",
      "answer": "Convert them to the same unit first. One barrel is 42 gallons. Write the unit on every line so a gallon figure is never added to a barrel figure."
    },
    {
      "question": "How do you turn the volume of a rectangular tank into gallons, and what unit mistake shows up most often?",
      "answer": "Measure length, width, and height in the same unit, multiply to get cubic feet, then multiply by 7.48. Mixing inches and feet before that multiply is the usual error. Cubic inches become gallons by dividing by 231."
    },
    {
      "question": "Why does pipe, hose, and plunger math start with the area of a circle?",
      "answer": "Capacity and force both depend on the open area. Area is pi times the radius squared. Cylinder volume is that area times length."
    },
    {
      "question": "Which two forms of the wellbore shortcut are the same calculation, and why should you not mix them mid-job?",
      "answer": "Barrels equal ID squared times 0.0009714 times length in feet. The same math is ID squared times length divided by 1,029.4. Switching constants halfway through makes the flush look wrong even when the pipe did not change."
    },
    {
      "question": "Why is casing capacity usually taken from a gal/ft table instead of the nominal outside diameter?",
      "answer": "Wall thickness changes the inside diameter. A multi-string well is the sum of each interval, using the factor for that OD and weight."
    },
    {
      "question": "The pit report shows 25,200 gallons of clean fluid. How many barrels is that?",
      "answer": "600 barrels. Divide gallons by 42."
    }
  ],
  calculatorLinks: [
    { label: 'Open Math calculators', tab: 'math' },
    { label: 'Wellbore capacity tools', tab: 'wellbore' }
  ],
  keywords:
    'math conversion 42 gal bbl tank pipe iron 0.0009714 capacity factor casing wellbore gallons cubic',
};
