import type { FieldBulletin } from '../types';

export const WELLBORE_BULLETIN: FieldBulletin = {
  id: 'wellbore',
  section: 'wellbore',
  level: 'seasoned',
  topic: 'wellbore',
  sectionLabel: 'Wellbore',
  title: 'Wellbore Capacity, Flush/Displacement, BHTP & Treating Pressure',
  subtitle: 'Multi-string displacement, hydrostatic head, frac gradient, and screen-out signs',
  readMinutes: 6,
  accent: '#374151',
  accentSoft: '#e5e7eb',
  tldr: [
    'Flush volume is casing capacity plus surface iron. Underflush leaves sand in the pipe; overflush pushes the stage past the perfs.',
    'Hydrostatic psi = density (ppg) × TVD (ft) × 0.05195. BHTP = treating pressure + hydrostatic − friction.',
    'A sudden treating-pressure climb with falling rate is a screen-out until proven otherwise.'
  ],
  concepts: [
    'Wellbore capacity is the barrels required to fill the casing from surface to the flush depth, plus the iron from blender to wellhead. Multi-section strings are the sum of each interval.',
    'Use capacity factors (gal/ft) from the casing table, or ID² × 0.0009714 × length for bare pipe and iron. Convert gallons to barrels with 42.',
    'Flush to the designed shot (top, mid, or bottom) — not automatically to plug-back depth. The wrong shot depth is a systematic flush error.',
    'Underflush leaves proppant in the casing, which can stick the plug or contaminate the next stage. Overflush displaces the slurry past the perfs and can leave the near-wellbore under-propped.',
    'Hydrostatic head uses true vertical depth, not measured depth. A 9.25 ppg fluid at 9,985 ft TVD exerts 4,798 psi.',
    'Bottom-hole treating pressure (BHTP) = surface treating pressure + hydrostatic − friction. Frac gradient (psi/ft) = fracture pressure ÷ TVD. After shut-in, ISIP ÷ TVD is the instantaneous shut-in gradient.',
    'Net pressure = BHTP − closure stress. Rising net pressure with stable rate can mean the fracture is packing off.'
  ],
  examples: [
    {
      id: 'wb-three-string',
      title: 'Three-string flush volume',
      scenario:
        'Casing: 0–800 ft of 7 in 23# (1.6535 gal/ft), 800–1,500 ft of 5.5 in 23# (0.8898 gal/ft), and 1,500–12,000 ft of 4.5 in 15.1# (0.5972 gal/ft). Find flush volume in gallons and barrels.',
      formula: 'Gallons = Σ (capacity factor × interval length). Barrels = gallons ÷ 42.',
      steps: [
        { label: 'Step 1 — Top string', detail: '1.6535 × 800 = 1,322.8 gal.' },
        { label: 'Step 2 — Middle string', detail: 'Length = 700 ft. 0.8898 × 700 = 622.86 gal.' },
        { label: 'Step 3 — Bottom string', detail: 'Length = 10,500 ft. 0.5972 × 10,500 = 6,270.6 gal.' },
        { label: 'Step 4 — Totals', detail: '1,322.8 + 622.86 + 6,270.6 = 8,216.26 gal. 8,216.26 ÷ 42 = 195.63 bbl.' }
      ],
      answer: '8,216.26 gal, or 195.63 bbl of flush',
    },
    {
      id: 'wb-iron-plus-well',
      title: 'Surface iron plus casing',
      scenario:
        'Blender to wellhead is 450 ft of 4.00 in iron. The well is 9,800 ft of 4.5 in 13.5# casing (0.6269 gal/ft). Find total displacement in barrels.',
      formula:
        'Iron bbl = ID² × 0.0009714 × length. Casing bbl = (factor × depth) ÷ 42.',
      steps: [
        { label: 'Step 1 — Iron', detail: '4² × 0.0009714 × 450 = 6.994 bbl.' },
        { label: 'Step 2 — Casing gallons', detail: '0.6269 × 9,800 = 6,143.62 gal.' },
        { label: 'Step 3 — Casing barrels', detail: '6,143.62 ÷ 42 = 146.277 bbl.' },
        { label: 'Step 4 — Add', detail: '146.277 + 6.994 = 153.271 bbl.' }
      ],
      answer: '153.27 bbl total displacement',
    },
    {
      id: 'wb-hydro-bhtp',
      title: 'Hydrostatic head and BHTP',
      scenario:
        'A well with 9,985 ft TVD is loaded with 9.25 ppg fluid. Later, treating pressure is 7,950 psi, slurry density is 12.2 ppg, TVD is 5,808 ft, and friction is 250 psi. Find hydrostatic and BHTP.',
      formula:
        'Hydrostatic = ppg × TVD × 0.05195. BHTP = treating + hydrostatic − friction.',
      steps: [
        { label: 'Step 1 — First hydrostatic', detail: '9.25 × 9,985 × 0.05195 = 4,798.17 psi.' },
        { label: 'Step 2 — Slurry hydrostatic', detail: '12.2 × 5,808 × 0.05195 = 3,681.05 psi.' },
        { label: 'Step 3 — BHTP', detail: '7,950 + 3,681.05 − 250 = 11,381.05 psi.' }
      ],
      answer: '4,798 psi hydrostatic on the first well; BHTP 11,381 psi on the treating example',
    },
    {
      id: 'wb-frac-gradient',
      title: 'Frac gradient, fracture pressure, and ISIP check',
      scenario:
        'Frac gradient is 0.821 psi/ft at 7,800 ft TVD. After another stage, ISIP is 3,411 psi at 8,893 ft TVD. Find fracture pressure and the shut-in gradient.',
      formula: 'Fracture pressure = gradient × TVD. Shut-in gradient = ISIP ÷ TVD.',
      steps: [
        { label: 'Step 1 — Fracture pressure', detail: '0.821 × 7,800 = 6,403.8 psi.' },
        { label: 'Step 2 — ISIP gradient', detail: '3,411 ÷ 8,893 = 0.384 psi/ft.' }
      ],
      answer: '6,403.8 psi fracture pressure; 0.384 psi/ft shut-in gradient',
    }
  ],
  troubleshooting: [
    {
      see: 'Treating pressure climbing while rate falls',
      cause: 'Near-wellbore screen-out, packed perforations, or a sudden PPA spike',
      action: 'Call the treater, stop sand if directed, and do not chase rate into a rising pressure.',
    },
    {
      see: 'Flush complete but the next plug run tags sand',
      cause: 'Underflush, wrong flush depth, or capacity that ignored a liner or iron',
      action: 'Recalculate displacement from the tally and compare pumped flush barrels to the plan.',
    },
    {
      see: 'BHTP calculation disagrees with the model',
      cause: 'MD used instead of TVD, wrong slurry density, or friction left out',
      action: 'Rebuild hydrostatic with TVD and current density, then add treating and subtract friction.',
    }
  ],
  safety: [
    {
      tone: 'red',
      title: 'A screen-out is a pressure event',
      body: 'Do not stand in the line of fire of iron or a wellhead during a rapid pressure climb. Follow the shut-down steps in the SOP.',
    },
    {
      tone: 'amber',
      title: 'Flush with the designed fluid',
      body: 'Displacing with the wrong density changes hydrostatic and can swing BHTP even if barrels look right.',
    }
  ],
  sections: [
    {
      "id": "wellbore-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Wellbore capacity is the barrels required to fill the casing from surface to the flush depth, plus the iron from blender to wellhead. Multi-section strings are the sum of each interval."
        }
      ]
    },
    {
      "id": "wellbore-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Use capacity factors (gal/ft) from the casing table, or ID² × 0.0009714 × length for bare pipe and iron. Convert gallons to barrels with 42."
        },
        {
          "type": "p",
          "text": "Flush to the designed shot (top, mid, or bottom) — not automatically to plug-back depth. The wrong shot depth is a systematic flush error."
        },
        {
          "type": "p",
          "text": "Worked example, Three-string flush volume. Casing: 0–800 ft of 7 in 23# (1.6535 gal/ft), 800–1,500 ft of 5.5 in 23# (0.8898 gal/ft), and 1,500–12,000 ft of 4.5 in 15.1# (0.5972 gal/ft). Find flush volume in gallons and barrels."
        },
        {
          "type": "p",
          "text": "The relationship used is: Gallons = Σ (capacity factor × interval length). Barrels = gallons ÷ 42."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Top string: 1.6535 × 800 = 1,322.8 gal. Step 2 — Middle string: Length = 700 ft. 0.8898 × 700 = 622.86 gal. Step 3 — Bottom string: Length = 10,500 ft. 0.5972 × 10,500 = 6,270.6 gal. Step 4 — Totals: 1,322.8 + 622.86 + 6,270.6 = 8,216.26 gal. 8,216.26 ÷ 42 = 195.63 bbl."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 8,216.26 gal, or 195.63 bbl of flush. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "wellbore-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Underflush leaves proppant in the casing, which can stick the plug or contaminate the next stage. Overflush displaces the slurry past the perfs and can leave the near-wellbore under-propped."
        },
        {
          "type": "p",
          "text": "Hydrostatic head uses true vertical depth, not measured depth. A 9.25 ppg fluid at 9,985 ft TVD exerts 4,798 psi."
        }
      ]
    },
    {
      "id": "wellbore-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1: Treating pressure climbing while rate falls. A likely cause is near-wellbore screen-out, packed perforations, or a sudden PPA spike. The action is call the treater, stop sand if directed, and do not chase rate into a rising pressure."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Flush complete but the next plug run tags sand. A likely cause is underflush, wrong flush depth, or capacity that ignored a liner or iron. The action is recalculate displacement from the tally and compare pumped flush barrels to the plan."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: BHTP calculation disagrees with the model. A likely cause is mD used instead of TVD, wrong slurry density, or friction left out. The action is rebuild hydrostatic with TVD and current density, then add treating and subtract friction."
        },
        {
          "type": "p",
          "text": "Bottom-hole treating pressure (BHTP) = surface treating pressure + hydrostatic − friction. Frac gradient (psi/ft) = fracture pressure ÷ TVD. After shut-in, ISIP ÷ TVD is the instantaneous shut-in gradient."
        }
      ]
    },
    {
      "id": "wellbore-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example, Surface iron plus casing. Blender to wellhead is 450 ft of 4.00 in iron. The well is 9,800 ft of 4.5 in 13.5# casing (0.6269 gal/ft). Find total displacement in barrels."
        },
        {
          "type": "p",
          "text": "The relationship used is: Iron bbl = ID² × 0.0009714 × length. Casing bbl = (factor × depth) ÷ 42."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Iron: 4² × 0.0009714 × 450 = 6.994 bbl. Step 2 — Casing gallons: 0.6269 × 9,800 = 6,143.62 gal. Step 3 — Casing barrels: 6,143.62 ÷ 42 = 146.277 bbl. Step 4 — Add: 146.277 + 6.994 = 153.271 bbl."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 153.27 bbl total displacement. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Hydrostatic head and BHTP. A well with 9,985 ft TVD is loaded with 9.25 ppg fluid. Later, treating pressure is 7,950 psi, slurry density is 12.2 ppg, TVD is 5,808 ft, and friction is 250 psi. Find hydrostatic and BHTP."
        },
        {
          "type": "p",
          "text": "The relationship used is: Hydrostatic = ppg × TVD × 0.05195. BHTP = treating + hydrostatic − friction."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — First hydrostatic: 9.25 × 9,985 × 0.05195 = 4,798.17 psi. Step 2 — Slurry hydrostatic: 12.2 × 5,808 × 0.05195 = 3,681.05 psi. Step 3 — BHTP: 7,950 + 3,681.05 − 250 = 11,381.05 psi."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 4,798 psi hydrostatic on the first well; BHTP 11,381 psi on the treating example. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Frac gradient, fracture pressure, and ISIP check. Frac gradient is 0.821 psi/ft at 7,800 ft TVD. After another stage, ISIP is 3,411 psi at 8,893 ft TVD. Find fracture pressure and the shut-in gradient."
        },
        {
          "type": "p",
          "text": "The relationship used is: Fracture pressure = gradient × TVD. Shut-in gradient = ISIP ÷ TVD."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Fracture pressure: 0.821 × 7,800 = 6,403.8 psi. Step 2 — ISIP gradient: 3,411 ÷ 8,893 = 0.384 psi/ft."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 6,403.8 psi fracture pressure; 0.384 psi/ft shut-in gradient. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "wellbore-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, A screen-out is a pressure event: Do not stand in the line of fire of iron or a wellhead during a rapid pressure climb. Follow the shut-down steps in the SOP."
        },
        {
          "type": "p",
          "text": "Safety check, Flush with the designed fluid: Displacing with the wrong density changes hydrostatic and can swing BHTP even if barrels look right."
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
      "id": "wellbore-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A wellbore radio call names the flush volume, the shot depth, and the pressure. On the handoff, the next hand hears barrels pumped, barrels remaining, and whether the displacement is on the designed shot."
        }
      ]
    },
    {
      "id": "wellbore-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "Net pressure = BHTP − closure stress. Rising net pressure with stable rate can mean the fracture is packing off."
        },
        {
          "type": "p",
          "text": "Flush volume is casing plus surface iron to the designed shot. Plug-back depth is not the flush depth unless the procedure says the shot is there."
        },
        {
          "type": "p",
          "text": "Hydrostatic uses true vertical depth. A long lateral adds measured depth and friction, but it does not add hydrostatic once the well is horizontal."
        },
        {
          "type": "p",
          "text": "Underflush leaves proppant in the casing. That sand can stick the plug or show up as a dirty start on the next stage. Overflush can leave the near-wellbore short of proppant."
        },
        {
          "type": "p",
          "text": "A slurry column is heavier than clean fluid. The same bottom-hole pressure then needs less surface pressure. Do not carry a clean-fluid hydrostatic into a slurry displacement without saying so."
        },
        {
          "type": "p",
          "text": "If the capacity table and the ID-squared shortcut disagree, the casing weight or the iron ID is the first suspect. Do not split the difference and call the flush good."
        },
        {
          "type": "p",
          "text": "During a rapid pressure climb, stay out of the line of fire. A flush or a screen-out is a pressure event, not a reason to stand at the wellhead."
        },
        {
          "type": "p",
          "text": "Hydrostatic head uses true vertical depth. A 9.25 ppg fluid at 9,985 feet TVD exerts about 4,798 psi with the app constant. Measured depth on a lateral is the wrong depth for that pressure."
        },
        {
          "type": "p",
          "text": "Flush to the designed shot, top, mid, or bottom. The wrong shot depth is a systematic flush error even when the capacity math is perfect."
        },
        {
          "type": "p",
          "text": "Underflush leaves proppant in the casing, which can stick the plug or contaminate the next stage. Overflush can leave the near-wellbore under-propped."
        },
        {
          "type": "p",
          "text": "Multi-section strings are the sum of each interval. Use gal/ft from the casing table, or ID squared times 0.0009714 times length for bare pipe and iron. Convert gallons to barrels with 42."
        },
        {
          "type": "p",
          "text": "A screen-out is a pressure event. Do not stand in the line of fire of iron or a wellhead during a rapid pressure climb."
        },
        {
          "type": "p",
          "text": "Add surface iron to the flush. A long missile and a long treating line can hold enough fluid to leave sand in the casing if that volume is ignored."
        },
        {
          "type": "p",
          "text": "On a tapered string, use each ID for its own length. One average ID will miss the flush."
        },
        {
          "type": "p",
          "text": "If the well is shut in after the flush, watch pressure. A well that goes on vacuum or builds pressure is telling you the displacement or the perforations need a second look."
        },
        {
          "type": "p",
          "text": "Do not flush past the designed shot to “make sure.” Overflush is a completion problem, not extra safety."
        },
        {
          "type": "p",
          "text": "Record TVD and MD separately on a horizontal well. Hydrostatic uses TVD. Volume uses the pipe length."
        },
        {
          "type": "p",
          "text": "If the capacity table is missing a weight, stop and get the tally. A guessed gal/ft is a guessed flush."
        },
        {
          "type": "p",
          "text": "Include missile and treating-line volume in the flush."
        },
        {
          "type": "p",
          "text": "Use each casing ID for its own interval on a tapered string."
        },
        {
          "type": "p",
          "text": "Do not overflush to feel safer. Stop at the designed shot."
        },
        {
          "type": "p",
          "text": "Keep TVD and MD on separate lines for a horizontal well."
        },
        {
          "type": "p",
          "text": "If the tally is missing, get it before the flush is calculated."
        },
        {
          "type": "p",
          "text": "Call the flush in barrels and gallons, with the shot depth named. A flush called only as “bottoms up” does not say which depth was used."
        },
        {
          "type": "p",
          "text": "If the well takes the flush and pressure does not respond as expected, stop and check volume, depth, and whether the perforations are open."
        },
        {
          "type": "p",
          "text": "A slurry flush needs the slurry density on the worksheet. Clean-fluid hydrostatic will not match the pressure the pumps see."
        },
        {
          "type": "p",
          "text": "After the flush, write the actual barrels and the pressure. The next plug or the next stage starts from that record."
        },
        {
          "type": "p",
          "text": "If measured flush barrels and calculated capacity disagree by more than the procedure allows, stop the displacement and recheck depth, ID, and iron volume before more fluid is pumped."
        },
        {
          "type": "p",
          "text": "Write the actual flush barrels, the shot depth, and the ending pressure on the log before the next plug or the next stage starts."
        },
        {
          "type": "p",
          "text": "If those three numbers are missing, the next hand cannot tell whether the displacement finished on the designed shot."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "What volumes belong in a flush, besides the casing from surface to the shot?",
      "answer": "The iron from the blender to the wellhead. Multi-section strings are the sum of each interval."
    },
    {
      "question": "When do you use a casing capacity factor, and when do you use the ID-squared shortcut?",
      "answer": "Use gal/ft from the casing table for casing. Use ID squared times 0.0009714 times length for bare pipe and iron. Convert gallons to barrels with 42."
    },
    {
      "question": "The ticket says flush to the top shot. Why is plug-back depth the wrong target?",
      "answer": "Flush goes to the designed shot, not automatically to plug-back depth. The wrong depth is a systematic flush error."
    },
    {
      "question": "What goes wrong if you underflush, and what goes wrong if you overflush?",
      "answer": "Underflush leaves proppant in the casing, which can stick the plug or contaminate the next stage. Overflush can leave the near-wellbore under-propped."
    },
    {
      "question": "A rapid pressure climb starts during the flush. Where do you stand?",
      "answer": "Out of the line of fire of iron and the wellhead. Follow the shut-down steps in the SOP."
    },
    {
      "question": "What flush volume does the three-string example produce?",
      "answer": "8,216.26 gallons, or 195.63 barrels."
    }
  ],
  calculatorLinks: [
    { label: 'Open Wellbore calculators', tab: 'wellbore' },
    { label: 'Multi-section wellbore capacity', tab: 'wellbore', toolId: 'wellbore__wellbore-capacity-multi-section' },
    { label: 'Overflush / underflush', tab: 'wellbore', toolId: 'wellbore__overflush-underflush-top-of-proppant-pbtd' }
  ],
  keywords:
    'wellbore capacity flush displacement hydrostatic bhtp treating pressure frac gradient isip screen-out casing iron',
};
