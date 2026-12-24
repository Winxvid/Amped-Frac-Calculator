import type { FieldBulletin } from '../types';

const SILICA_GREEN =
  'Sand dust can carry respirable crystalline silica. OSHA’s limit is 50 µg/m³ as an 8-hour average, with an action level of 25 µg/m³. Stay upwind of sand movers, belts, and the blender hopper, and wear the respirator on the JSA when the exposure plan requires it.';

export const AUX_EQUIP_GREEN: FieldBulletin = {
  id: 'aux-equip-green',
  section: 'aux-equip',
  level: 'green',
  topic: 'aux-equip',
  sectionLabel: 'Blender Aux',
  title: 'Blender and Auxiliary Equipment for New Hands',
  subtitle: 'What the blender, hoses, screws, and meters do, and when to stop and call',
  readMinutes: 6,
  accent: '#5b21b6',
  accentSoft: '#ede9fe',
  tldr: [
    'The blender pulls fluid from the tanks, adds chemical and sand, and feeds the high-pressure pumps.',
    'Suction hoses must stay flooded. Owner rates: 4" 10 BPM, 6" 22 BPM, 8" 40 BPM on suction.',
    'Never put a hand on a hydraulic leak, and never open a radioactive densometer source.',
  ],
  concepts: [
    'A blender, sometimes called a proportioner, is the truck or trailer that mixes the frac fluid. Fluid comes in on the clean side, sand and additives go in, and slurry leaves on the dirty side.',
    'Suction hoses bring fluid from the frac tanks. They are wire-reinforced so they do not collapse under vacuum. Discharge hoses carry slurry from the blender to the pumps and run under boost pressure.',
    'A centrifugal pump moves fluid by spinning an impeller. Fluid enters at the center (the eye) and leaves at the rim. These pumps handle sand better than many other pump types, but they hate air.',
    'Sand screws, also called augers, carry proppant into the mixing tub. Belts or boxes may feed those screws on modern locations. Stay clear of rotating equipment.',
    'The tub agitator keeps sand suspended. Too slow and sand piles up; too fast and the tub pulls air, which drops boost pressure.',
    'Flow meters, pressure sensors, a densometer, and a pH probe tell the blender computer what the fluid is doing. If a reading jumps and you cannot explain it, call the supervisor.',
    SILICA_GREEN,
  ],
  referenceTables: [
    {
      caption: 'Owner hose rates (suction / discharge). These win over older course charts.',
      headers: ['Hose', 'Suction', 'Discharge'],
      rows: [
        ['4"', '10 BPM', '15 BPM'],
        ['6"', '22 BPM', '30 BPM'],
        ['8"', '40 BPM', '55 BPM'],
      ],
    },
  ],
  examples: [
    {
      id: 'aux-g-suction',
      title: '4" suction hoses for a 55 BPM job',
      scenario:
        'The blender has only 4" suction ports. Clean rate will be 55 BPM on water. How many 4" suction hoses are required at the owner’s 10 BPM suction rate?',
      formula: 'Hose count = rate ÷ BPM per hose, rounded up',
      steps: [
        { label: 'Step 1 — Divide', detail: '55 ÷ 10 = 5.5.' },
        { label: 'Step 2 — Round up', detail: 'A partial hose is not a hose, so use 6 × 4" suction hoses.' },
      ],
      answer: '6 × 4" suction hoses',
    },
    {
      id: 'aux-g-discharge',
      title: '4" discharge hoses for the same rate',
      scenario:
        'Slurry rate is also 55 BPM. Discharge on 4" hose is rated 15 BPM. How many 4" discharge hoses?',
      formula: 'Hose count = rate ÷ 15, rounded up',
      steps: [
        { label: 'Step 1 — Divide', detail: '55 ÷ 15 = 3.67.' },
        { label: 'Step 2 — Round up', detail: 'Use 4 × 4" discharge hoses.' },
      ],
      answer: '4 × 4" discharge hoses',
    },
    {
      id: "aux-g-discharge",
      title: "4 inch discharge hoses",
      scenario: "Slurry rate is 55 BPM. Owner discharge rate on 4 inch hose is 15 BPM. How many 4 inch discharge hoses?",
      formula: "Count = rate divided by 15, rounded up.",
      steps: [
        { label: "Step 1 — Divide", detail: "55 divided by 15 = 3.67." },
        { label: "Step 2 — Round up", detail: "Use 4 discharge hoses." }
      ],
      answer: "4 by 4 inch discharge hoses",
    },
  ],
  troubleshooting: [
    {
      see: 'Suction hose flattening or blender shaking',
      cause: 'Not enough suction hoses, a kink, low tank head, or a plugged hose',
      action: 'Tell the blender operator. Do not keep pumping a starving blender.',
    },
    {
      see: 'Hydraulic oil spraying or a wet hose',
      cause: 'A pressurized hydraulic leak',
      action: 'Do not touch it. Hydraulic fluid can inject through skin. Shut down and call the supervisor.',
    },
    {
      see: 'Visible sand dust around the belt or hopper',
      cause: 'Open transfer points, wind, or a missing dust control',
      action: 'Stay upwind, keep unnecessary people out, and report it. Silica dust is a health hazard.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Radioactive densometer',
      body: 'Only authorized, trained people handle or service the source. Do not remove covers, stand against the housing, or try to “fix” a density reading by opening the gauge.',
    },
    {
      tone: 'amber',
      title: 'Hose care',
      body: 'Do not drag hoses by the coupling, drive over them, or stretch a short hose to reach. Inspect couplings, covers, and the inner tube when hoses are loaded or unloaded.',
    },
    {
      tone: 'amber',
      title: 'Gelled or gassy fluids need more suction',
      body: 'Thick gel and high-vapor-pressure fluids are harder to pull. If suction looks poor, add hoses or drop rate and call the supervisor. Do not use an old hose chart that fights the owner rates.',
    },
  ],
  sections: [
    {
      "id": "aux-equip-green-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "A blender, sometimes called a proportioner, is the truck or trailer that mixes the frac fluid. Fluid comes in on the clean side, sand and additives go in, and slurry leaves on the dirty side."
        }
      ]
    },
    {
      "id": "aux-equip-green-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Suction hoses bring fluid from the frac tanks. They are wire-reinforced so they do not collapse under vacuum. Discharge hoses carry slurry from the blender to the pumps and run under boost pressure."
        },
        {
          "type": "p",
          "text": "A centrifugal pump moves fluid by spinning an impeller. Fluid enters at the center (the eye) and leaves at the rim. These pumps handle sand better than many other pump types, but they hate air."
        },
        {
          "type": "p",
          "text": "Worked example on aux-equip-green, 4\" suction hoses for a 55 BPM job. The blender has only 4\" suction ports. Clean rate will be 55 BPM on water. How many 4\" suction hoses are required at the owner’s 10 BPM suction rate?"
        },
        {
          "type": "p",
          "text": "The relationship used on aux-equip-green is: Hose count = rate ÷ BPM per hose, rounded up"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on aux-equip-green in order. Step 1 — Divide: 55 ÷ 10 = 5.5. Step 2 — Round up: A partial hose is not a hose, so use 6 × 4\" suction hoses on aux-equip-green."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on aux-equip-green is: 6 × 4\" suction hoses. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "aux-equip-green-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Sand screws, also called augers, carry proppant into the mixing tub. Belts or boxes may feed those screws on modern locations. Stay clear of rotating equipment."
        },
        {
          "type": "p",
          "text": "The tub agitator keeps sand suspended. Too slow and sand piles up; too fast and the tub pulls air, which drops boost pressure."
        }
      ]
    },
    {
      "id": "aux-equip-green-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1 on aux-equip-green: Suction hose flattening or blender shaking. A likely cause on aux-equip-green is Not enough suction hoses, a kink, low tank head, or a plugged hose. The action on aux-equip-green is Tell the blender operator. Do not keep pumping a starving blender."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on aux-equip-green: Hydraulic oil spraying or a wet hose. A likely cause on aux-equip-green is A pressurized hydraulic leak. The action on aux-equip-green is Do not touch it. Hydraulic fluid can inject through skin. Shut down and call the supervisor."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on aux-equip-green: Visible sand dust around the belt or hopper. A likely cause on aux-equip-green is Open transfer points, wind, or a missing dust control. The action on aux-equip-green is Stay upwind, keep unnecessary people out, and report it. Silica dust is a health hazard."
        },
        {
          "type": "p",
          "text": "Flow meters, pressure sensors, a densometer, and a pH probe tell the blender computer what the fluid is doing. If a reading jumps and you cannot explain it, call the supervisor."
        }
      ]
    },
    {
      "id": "aux-equip-green-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example on aux-equip-green, 4\" discharge hoses for the same rate. Slurry rate is also 55 BPM. Discharge on 4\" hose is rated 15 BPM. How many 4\" discharge hoses?"
        },
        {
          "type": "p",
          "text": "The relationship used on aux-equip-green is: Hose count = rate ÷ 15, rounded up"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on aux-equip-green in order. Step 1 — Divide: 55 ÷ 15 = 3.67. Step 2 — Round up: Use 4 × 4\" discharge hoses."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on aux-equip-green is: 4 × 4\" discharge hoses. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on aux-equip-green, 4 inch discharge hoses. Slurry rate is 55 BPM. Owner discharge rate on 4 inch hose is 15 BPM. How many 4 inch discharge hoses?"
        },
        {
          "type": "p",
          "text": "The relationship used on aux-equip-green is: Count = rate divided by 15, rounded up."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on aux-equip-green in order. Step 1 — Divide: 55 divided by 15 = 3.67. Step 2 — Round up: Use 4 discharge hoses."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on aux-equip-green is: 4 by 4 inch discharge hoses. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "aux-equip-green-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on aux-equip-green, Radioactive densometer: Only authorized, trained people handle or service the source. Do not remove covers, stand against the housing, or try to “fix” a density reading by opening the gauge."
        },
        {
          "type": "p",
          "text": "Safety check on aux-equip-green, Hose care: Do not drag hoses by the coupling, drive over them, or stretch a short hose to reach. Inspect couplings, covers, and the inner tube when hoses are loaded or unloaded."
        },
        {
          "type": "p",
          "text": "Safety check on aux-equip-green, Gelled or gassy fluids need more suction: Thick gel and high-vapor-pressure fluids are harder to pull. If suction looks poor, add hoses or drop rate and call the supervisor. Do not use an old hose chart that fights the owner rates."
        },
        {
          "type": "list",
          "items": [
            "Before the step on aux-equip-green, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on aux-equip-green, call rate and pressure with the units attached.",
            "After the step on aux-equip-green, write what actually happened, including any reading that did not match the ticket."
          ]
        }
      ]
    },
    {
      "id": "aux-equip-green-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call on aux-equip-green names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on aux-equip-green."
        },
        {
          "type": "p",
          "text": "Handoff on aux-equip-green: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "aux-equip-green-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss on aux-equip-green is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on aux-equip-green."
        },
        {
          "type": "p",
          "text": "Another miss on aux-equip-green is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on aux-equip-green."
        },
        {
          "type": "p",
          "text": "Sand dust can carry respirable crystalline silica. OSHA’s limit is 50 µg/m³ as an 8-hour average, with an action level of 25 µg/m³. Stay upwind of sand movers, belts, and the blender hopper, and wear the respirator on the JSA when the exposure plan requires it."
        },
        {
          "type": "p",
          "text": "A blender, sometimes called a proportioner, is the truck or trailer that mixes the frac fluid. Fluid comes in on the clean side, sand and additives go in, and slurry leaves on the dirty side. On aux-equip-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Suction hoses bring fluid from the frac tanks. They are wire-reinforced so they do not collapse under vacuum. Discharge hoses carry slurry from the blender to the pumps and run under boost pressure. On aux-equip-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A centrifugal pump moves fluid by spinning an impeller. Fluid enters at the center (the eye) and leaves at the rim. These pumps handle sand better than many other pump types, but they hate air. On aux-equip-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Sand screws, also called augers, carry proppant into the mixing tub. Belts or boxes may feed those screws on modern locations. Stay clear of rotating equipment. On aux-equip-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "The tub agitator keeps sand suspended. Too slow and sand piles up; too fast and the tub pulls air, which drops boost pressure. On aux-equip-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Flow meters, pressure sensors, a densometer, and a pH probe tell the blender computer what the fluid is doing. If a reading jumps and you cannot explain it, call the supervisor. On aux-equip-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Sand dust can carry respirable crystalline silica. OSHA’s limit is 50 µg/m³ as an 8-hour average, with an action level of 25 µg/m³. Stay upwind of sand movers, belts, and the blender hopper, and wear the respirator on the JSA when the exposure plan requires it. On aux-equip-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A blender, sometimes called a proportioner, is the truck or trailer that mixes the frac fluid. Fluid comes in on the clean side, sand and additives go in, and slurry leaves on the dirty side. On aux-equip-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Suction hoses bring fluid from the frac tanks. They are wire-reinforced so they do not collapse under vacuum. Discharge hoses carry slurry from the blender to the pumps and run under boost pressure. On aux-equip-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A centrifugal pump moves fluid by spinning an impeller. Fluid enters at the center (the eye) and leaves at the rim. These pumps handle sand better than many other pump types, but they hate air. On aux-equip-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-green, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On aux-equip-green, what is the working rule in concept 1?",
      "answer": "A blender, sometimes called a proportioner, is the truck or trailer that mixes the frac fluid. Fluid comes in on the clean side, sand and additives go in, and slurry leaves on the dirty side."
    },
    {
      "question": "On aux-equip-green, what is the working rule in concept 2?",
      "answer": "Suction hoses bring fluid from the frac tanks. They are wire-reinforced so they do not collapse under vacuum. Discharge hoses carry slurry from the blender to the pumps and run under boost pressure."
    },
    {
      "question": "On aux-equip-green, what is the working rule in concept 3?",
      "answer": "A centrifugal pump moves fluid by spinning an impeller. Fluid enters at the center (the eye) and leaves at the rim. These pumps handle sand better than many other pump types, but they hate air."
    },
    {
      "question": "On aux-equip-green, what is the working rule in concept 4?",
      "answer": "Sand screws, also called augers, carry proppant into the mixing tub. Belts or boxes may feed those screws on modern locations. Stay clear of rotating equipment."
    },
    {
      "question": "On aux-equip-green, what is the working rule in concept 5?",
      "answer": "The tub agitator keeps sand suspended. Too slow and sand piles up; too fast and the tub pulls air, which drops boost pressure."
    },
    {
      "question": "On aux-equip-green, what answer does the example '4\" suction hoses for a 55 BPM job' produce?",
      "answer": "6 × 4\" suction hoses"
    }
  ],
  calculatorLinks: [
    { label: 'Suction / discharge hose count', tab: 'hp', toolId: 'hp__suction-discharge-hose-count' },
    { label: 'Open Blender calculators', tab: 'blender' },
    { label: 'Open HP calculators', tab: 'hp' },
  ],
  keywords:
    'blender aux green hat suction discharge hose centrifugal densometer silica sand screw tub agitator',
};

export const AUX_EQUIP_EXPERIENCED: FieldBulletin = {
  id: 'aux-equip-experienced',
  section: 'aux-equip',
  level: 'experienced',
  topic: 'aux-equip',
  sectionLabel: 'Blender Aux',
  title: 'Running the Blender and Auxiliary Systems',
  subtitle: 'Rig-up, suction head, additive QC, screw calibration, and symptom checks',
  readMinutes: 7,
  accent: '#5b21b6',
  accentSoft: '#ede9fe',
  tldr: [
    'Size suction and discharge independently with the owner hose rates, then derate long or low-head suction runs.',
    'Centrifugal cavitation shows up as falling boost, noise, and air to the frac pumps. Restore suction before you chase rate.',
    'Calibrate screws and additive pumps for the material actually on location. A bucket test beats a guessed fine-adjust.',
  ],
  concepts: [
    'Available suction head must stay above what the centrifugal needs. Short, straight suction hoses, good O-rings, and no high spots keep air and vapor out of the impeller.',
    'Owner hose rates stay in force: 4" 10/15 BPM, 6" 22/30, 8" 40/55. Long runs, tight bends, and low tank level steal suction; the hose-count card uses an 18% suction derate for that case.',
    'Gelled fluids and high-vapor-pressure fluids need more suction capacity than thin water. Add hoses or drop rate rather than pulling a vacuum.',
    'Liquid additive pumps are often progressive-cavity units. Running one dry destroys the stator. Keep the chemical tank above the pump suction and the suction hose large enough to free-flow.',
    'A Coriolis meter is accurate on many liquid additives, but air in the line makes the rate jump. Size the meter for the GPM you actually pump.',
    'Sand-screw pounds per revolution change with proppant bulk density. Recalibrate when the sand type changes. Belt or box delivery still has to match the blender’s sand demand.',
    'Hydraulic oil that is too hot, dirty, or low will slow screws, centrifugals, and the agitator together. Never feel for a leak with your hand.',
    'Turbine meters are calibrated on a reference fluid. Gel, oil, and debris change the reading. A magnetic meter has no rotor but will not read non-conductive fluids such as diesel.',
  ],
  examples: [
    {
      id: 'aux-e-suction-derate',
      title: 'Derated 4" suction count on a long run',
      scenario:
        'Clean rate is 48 BPM. The suction run is long and the tanks are low, so apply the 18% derate to the 4" suction standard of 10 BPM.',
      formula: 'Derated BPM per hose = 10 × 0.82. Count = ceil(rate ÷ derated BPM).',
      steps: [
        { label: 'Step 1 — Derate', detail: '10 × 0.82 = 8.2 BPM per 4" hose.' },
        { label: 'Step 2 — Count', detail: '48 ÷ 8.2 = 5.85, so 6 × 4" suction hoses.' },
      ],
      answer: '6 × 4" suction hoses after the 18% derate',
    },
    {
      id: 'aux-e-additive',
      title: 'Crosslinker GPM from GPT',
      scenario:
        'Clean rate is 62 BPM and crosslinker is set at 1.8 GPT. Find the additive pump rate.',
      formula: 'GPM = BPM × 0.042 × GPT',
      steps: [
        { label: 'Step 1 — Thousand gallons per minute', detail: '62 × 0.042 = 2.604.' },
        { label: 'Step 2 — Apply GPT', detail: '2.604 × 1.8 = 4.687 GPM.' },
      ],
      answer: '4.69 GPM of crosslinker',
    },
    {
      id: 'aux-e-screw',
      title: 'Screw RPM from PPA and pounds per revolution',
      scenario:
        'Clean rate is 50 BPM, concentration is 1.5 PPA, and the calibrated screw delivers 42 lb/rev. Find sand rate and total screw RPM.',
      formula: 'lb/min = BPM × 42 × PPA. RPM = lb/min ÷ lb/rev.',
      steps: [
        { label: 'Step 1 — Sand rate', detail: '50 × 42 × 1.5 = 3,150 lb/min.' },
        { label: 'Step 2 — RPM', detail: '3,150 ÷ 42 = 75 RPM.' },
      ],
      answer: '3,150 lb/min; 75 RPM total screw speed',
    },
  ],
  troubleshooting: [
    {
      see: 'Boost pressure falling and dirty rate noisy',
      cause: 'Cavitation from poor suction, air in the tub, or an overspeed agitator',
      action: 'Restore suction, lower agitator speed if the tub is aerated, and drop rate if needed.',
    },
    {
      see: 'Additive GPM on target but tote strap barely moves',
      cause: 'Air lock, closed valve, collapsed suction, or the pump is on the wrong tote',
      action: 'Stop the additive, confirm lineup and prime, then re-strap.',
    },
    {
      see: 'Densometer PPA low while screws are at RPM',
      cause: 'Bridging, wet sand, worn flights, or lb/rev set too high',
      action: 'Watch the tub. If sand is not entering, stop the ramp and clear the restriction.',
    },
    {
      see: 'Turbine clean-side rate disagrees with tank straps',
      cause: 'Wrong meter size, gel or oil effect, or debris on the rotor',
      action: 'Confirm the meter in service matches the rate range, then compare to a strap over a timed interval.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Hydraulic injection injury',
      body: 'A pinhole leak can inject oil under the skin. Do not cover a leak with your hand. Isolate, depressurize, and get medical care for any suspected injection.',
    },
    {
      tone: 'amber',
      title: 'Discharge hoses under boost',
      body: 'Cover discharge hoses when the SOP requires it, especially on flammable fluids. Do not stand on or straddle a hose under pressure.',
    },
    {
      tone: 'amber',
      title: 'Silica controls stay in place',
      body: 'Engineering controls come first: enclosed transfer points, dust collection, and wet methods where they work. Respirators supplement controls; they do not replace them.',
    },
  ],
  sections: [
    {
      "id": "aux-equip-experienced-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Available suction head must stay above what the centrifugal needs. Short, straight suction hoses, good O-rings, and no high spots keep air and vapor out of the impeller."
        }
      ]
    },
    {
      "id": "aux-equip-experienced-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Owner hose rates stay in force: 4\" 10/15 BPM, 6\" 22/30, 8\" 40/55. Long runs, tight bends, and low tank level steal suction; the hose-count card uses an 18% suction derate for that case."
        },
        {
          "type": "p",
          "text": "Gelled fluids and high-vapor-pressure fluids need more suction capacity than thin water. Add hoses or drop rate rather than pulling a vacuum."
        },
        {
          "type": "p",
          "text": "Worked example on aux-equip-experienced, Derated 4\" suction count on a long run. Clean rate is 48 BPM. The suction run is long and the tanks are low, so apply the 18% derate to the 4\" suction standard of 10 BPM on aux-equip-experienced."
        },
        {
          "type": "p",
          "text": "The relationship used on aux-equip-experienced is: Derated BPM per hose = 10 × 0.82. Count = ceil(rate ÷ derated BPM)."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on aux-equip-experienced in order. Step 1 — Derate: 10 × 0.82 = 8.2 BPM per 4\" hose. Step 2 — Count: 48 ÷ 8.2 = 5.85, so 6 × 4\" suction hoses."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on aux-equip-experienced is: 6 × 4\" suction hoses after the 18% derate. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "aux-equip-experienced-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Liquid additive pumps are often progressive-cavity units. Running one dry destroys the stator. Keep the chemical tank above the pump suction and the suction hose large enough to free-flow."
        },
        {
          "type": "p",
          "text": "A Coriolis meter is accurate on many liquid additives, but air in the line makes the rate jump. Size the meter for the GPM you actually pump."
        }
      ]
    },
    {
      "id": "aux-equip-experienced-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1 on aux-equip-experienced: Boost pressure falling and dirty rate noisy. A likely cause on aux-equip-experienced is Cavitation from poor suction, air in the tub, or an overspeed agitator. The action on aux-equip-experienced is Restore suction, lower agitator speed if the tub is aerated, and drop rate if needed."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on aux-equip-experienced: Additive GPM on target but tote strap barely moves. A likely cause on aux-equip-experienced is Air lock, closed valve, collapsed suction, or the pump is on the wrong tote. The action on aux-equip-experienced is Stop the additive, confirm lineup and prime, then re-strap."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on aux-equip-experienced: Densometer PPA low while screws are at RPM. A likely cause on aux-equip-experienced is Bridging, wet sand, worn flights, or lb/rev set too high. The action on aux-equip-experienced is Watch the tub. If sand is not entering, stop the ramp and clear the restriction."
        },
        {
          "type": "p",
          "text": "Trouble sign 4 on aux-equip-experienced: Turbine clean-side rate disagrees with tank straps. A likely cause on aux-equip-experienced is Wrong meter size, gel or oil effect, or debris on the rotor. The action on aux-equip-experienced is Confirm the meter in service matches the rate range, then compare to a strap over a timed interval."
        },
        {
          "type": "p",
          "text": "Sand-screw pounds per revolution change with proppant bulk density. Recalibrate when the sand type changes. Belt or box delivery still has to match the blender’s sand demand."
        }
      ]
    },
    {
      "id": "aux-equip-experienced-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example on aux-equip-experienced, Crosslinker GPM from GPT. Clean rate is 62 BPM and crosslinker is set at 1.8 GPT. Find the additive pump rate."
        },
        {
          "type": "p",
          "text": "The relationship used on aux-equip-experienced is: GPM = BPM × 0.042 × GPT"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on aux-equip-experienced in order. Step 1 — Thousand gallons per minute: 62 × 0.042 = 2.604. Step 2 — Apply GPT: 2.604 × 1.8 = 4.687 GPM."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on aux-equip-experienced is: 4.69 GPM of crosslinker. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on aux-equip-experienced, Screw RPM from PPA and pounds per revolution. Clean rate is 50 BPM, concentration is 1.5 PPA, and the calibrated screw delivers 42 lb/rev. Find sand rate and total screw RPM."
        },
        {
          "type": "p",
          "text": "The relationship used on aux-equip-experienced is: lb/min = BPM × 42 × PPA. RPM = lb/min ÷ lb/rev."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on aux-equip-experienced in order. Step 1 — Sand rate: 50 × 42 × 1.5 = 3,150 lb/min. Step 2 — RPM: 3,150 ÷ 42 = 75 RPM."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on aux-equip-experienced is: 3,150 lb/min; 75 RPM total screw speed. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "aux-equip-experienced-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on aux-equip-experienced, Hydraulic injection injury: A pinhole leak can inject oil under the skin. Do not cover a leak with your hand. Isolate, depressurize, and get medical care for any suspected injection."
        },
        {
          "type": "p",
          "text": "Safety check on aux-equip-experienced, Discharge hoses under boost: Cover discharge hoses when the SOP requires it, especially on flammable fluids. Do not stand on or straddle a hose under pressure."
        },
        {
          "type": "p",
          "text": "Safety check on aux-equip-experienced, Silica controls stay in place: Engineering controls come first: enclosed transfer points, dust collection, and wet methods where they work. Respirators supplement controls; they do not replace them."
        },
        {
          "type": "list",
          "items": [
            "Before the step on aux-equip-experienced, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on aux-equip-experienced, call rate and pressure with the units attached.",
            "After the step on aux-equip-experienced, write what actually happened, including any reading that did not match the ticket."
          ]
        }
      ]
    },
    {
      "id": "aux-equip-experienced-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call on aux-equip-experienced names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on aux-equip-experienced."
        },
        {
          "type": "p",
          "text": "Handoff on aux-equip-experienced: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "aux-equip-experienced-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss on aux-equip-experienced is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on aux-equip-experienced."
        },
        {
          "type": "p",
          "text": "Another miss on aux-equip-experienced is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on aux-equip-experienced."
        },
        {
          "type": "p",
          "text": "Hydraulic oil that is too hot, dirty, or low will slow screws, centrifugals, and the agitator together. Never feel for a leak with your hand."
        },
        {
          "type": "p",
          "text": "Turbine meters are calibrated on a reference fluid. Gel, oil, and debris change the reading. A magnetic meter has no rotor but will not read non-conductive fluids such as diesel."
        },
        {
          "type": "p",
          "text": "Available suction head must stay above what the centrifugal needs. Short, straight suction hoses, good O-rings, and no high spots keep air and vapor out of the impeller. On aux-equip-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Owner hose rates stay in force: 4\" 10/15 BPM, 6\" 22/30, 8\" 40/55. Long runs, tight bends, and low tank level steal suction; the hose-count card uses an 18% suction derate for that case. On aux-equip-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Gelled fluids and high-vapor-pressure fluids need more suction capacity than thin water. Add hoses or drop rate rather than pulling a vacuum. On aux-equip-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Liquid additive pumps are often progressive-cavity units. Running one dry destroys the stator. Keep the chemical tank above the pump suction and the suction hose large enough to free-flow. On aux-equip-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A Coriolis meter is accurate on many liquid additives, but air in the line makes the rate jump. Size the meter for the GPM you actually pump. On aux-equip-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Sand-screw pounds per revolution change with proppant bulk density. Recalibrate when the sand type changes. Belt or box delivery still has to match the blender’s sand demand. On aux-equip-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Hydraulic oil that is too hot, dirty, or low will slow screws, centrifugals, and the agitator together. Never feel for a leak with your hand. On aux-equip-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Turbine meters are calibrated on a reference fluid. Gel, oil, and debris change the reading. A magnetic meter has no rotor but will not read non-conductive fluids such as diesel. On aux-equip-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Available suction head must stay above what the centrifugal needs. Short, straight suction hoses, good O-rings, and no high spots keep air and vapor out of the impeller. On aux-equip-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-experienced, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On aux-equip-experienced, what is the working rule in concept 1?",
      "answer": "Available suction head must stay above what the centrifugal needs. Short, straight suction hoses, good O-rings, and no high spots keep air and vapor out of the impeller."
    },
    {
      "question": "On aux-equip-experienced, what is the working rule in concept 2?",
      "answer": "Owner hose rates stay in force: 4\" 10/15 BPM, 6\" 22/30, 8\" 40/55. Long runs, tight bends, and low tank level steal suction; the hose-count card uses an 18% suction derate for that case."
    },
    {
      "question": "On aux-equip-experienced, what is the working rule in concept 3?",
      "answer": "Gelled fluids and high-vapor-pressure fluids need more suction capacity than thin water. Add hoses or drop rate rather than pulling a vacuum."
    },
    {
      "question": "On aux-equip-experienced, what is the working rule in concept 4?",
      "answer": "Liquid additive pumps are often progressive-cavity units. Running one dry destroys the stator. Keep the chemical tank above the pump suction and the suction hose large enough to free-flow."
    },
    {
      "question": "On aux-equip-experienced, what is the working rule in concept 5?",
      "answer": "A Coriolis meter is accurate on many liquid additives, but air in the line makes the rate jump. Size the meter for the GPM you actually pump."
    },
    {
      "question": "On aux-equip-experienced, what answer does the example 'Derated 4\" suction count on a long run' produce?",
      "answer": "6 × 4\" suction hoses after the 18% derate"
    }
  ],
  calculatorLinks: [
    { label: 'Hose count', tab: 'hp', toolId: 'hp__suction-discharge-hose-count' },
    { label: 'Bucket test adjustments', tab: 'blender', toolId: 'blender__bucket-test-time-adjustments' },
    { label: 'Screw concentration', tab: 'blender', toolId: 'blender__screw-concentration-total-auger-rpm' },
    { label: 'Open Blender calculators', tab: 'blender' },
  ],
  keywords:
    'blender experienced suction derate cavitation bucket test screw ppr coriolis turbine hydraulic silica',
};

export const AUX_EQUIP_SEASONED: FieldBulletin = {
  id: 'aux-equip-seasoned',
  section: 'aux-equip',
  level: 'seasoned',
  topic: 'aux-equip',
  sectionLabel: 'Blender Aux',
  title: 'Blender Hydraulics and Manifold Behavior',
  subtitle: 'Parallel and series centrifugals, water hammer, slurry head, and meter diagnosis',
  readMinutes: 7,
  accent: '#5b21b6',
  accentSoft: '#ede9fe',
  tldr: [
    'Parallel centrifugals add rate at about the same head. Series centrifugals add head at about the same rate.',
    'Closing a discharge valve too fast can split a pump case. Slow the pump and close valves gradually.',
    'At the same head, heavier fluid makes more discharge pressure and needs more horsepower. Sand and viscosity cut head and efficiency, so slurry boost falls.',
  ],
  concepts: [
    'Centrifugal head is feet of fluid, not a fixed psi. The same pump makes less boost on heavy slurry than on water because head is a height of fluid.',
    'In parallel, two similar pumps discharge into a common header. Rate adds; head stays near one pump’s head. Keep suctions from starving one pump, and do not run them at high head and very low rate or one pump can push fluid back through the other.',
    'In series, the second pump takes the first pump’s discharge. Head adds; rate stays near one pump’s rate. Know the case pressure rating of the second pump so the added head does not burst it.',
    'Water hammer is a pressure spike when a moving column is stopped suddenly. The pump case is often the weak point. A surge bottle can reduce the spike; it does not make a slam-shut valve safe.',
    'Net positive suction head (NPSH) available must stay above NPSH required. Friction in long suction hose is the term you can change most easily by adding hoses or shortening the run.',
    'A densometer infers sand concentration from slurry density. Air, the wrong base-fluid density, or an unauthorized source adjustment will fake a PPA error. Only licensed, trained people work on the source.',
    'Modern blender control still depends on honest meters. If clean rate, dirty rate, screw RPM, and density disagree, believe the disagreement and find the bad instrument.',
    'Some jobs filter the base fluid before the blender. Dirty water plugs meters and perforations. If the procedure calls for filtration, do not bypass the filters to save time.',
  ],
  examples: [
    {
      id: 'aux-s-parallel',
      title: 'Two centrifugals in parallel',
      scenario:
        'Each pump can deliver 420 gal/min at 110 ft of head. They are lined up in parallel into one tank. Estimate combined rate and head.',
      formula: 'Parallel: rate adds, head stays about the same.',
      steps: [
        { label: 'Step 1 — Rate', detail: '420 + 420 = 840 gal/min.' },
        { label: 'Step 2 — Head', detail: 'Head stays about 110 ft, not 220 ft.' },
      ],
      answer: 'About 840 gal/min at 110 ft of head',
    },
    {
      id: 'aux-s-series',
      title: 'The same pumps in series',
      scenario:
        'The same two pumps are lined up in series, with the first feeding the second. Estimate combined rate and head, ignoring manifold friction.',
      formula: 'Series: head adds, rate stays about one pump’s rate.',
      steps: [
        { label: 'Step 1 — Rate', detail: 'Rate stays about 420 gal/min.' },
        { label: 'Step 2 — Head', detail: '110 + 110 = 220 ft of head, before manifold friction.' },
      ],
      answer: 'About 420 gal/min at 220 ft of head, less manifold friction',
    },
    {
      id: 'aux-s-slurry-head',
      title: 'Why slurry boost falls',
      scenario:
        'A centrifugal is making 90 ft of head on 8.40 lb/gal fluid. Slurry density later is 11.2 lb/gal. If the pump still makes 90 ft of head, what discharge pressure does that head represent on each fluid?',
      formula: 'psi ≈ head (ft) × density (lb/gal) × 0.05195',
      steps: [
        { label: 'Step 1 — Water-like fluid', detail: '90 × 8.40 × 0.05195 = 39.27 psi.' },
        { label: 'Step 2 — Slurry', detail: '90 × 11.2 × 0.05195 = 52.36 psi.' },
        {
          label: 'Step 3 — What this means',
          detail:
            'The same feet of head is more psi on heavier fluid, but a centrifugal often cannot hold the same feet of head as density and viscosity rise. Watch actual boost, not the clean-fluid curve.',
        },
      ],
      answer: '90 ft of head is about 39.3 psi on 8.40 lb/gal and 52.4 psi on 11.2 lb/gal',
    },
  ],
  troubleshooting: [
    {
      see: 'One of two parallel pumps takes all the flow',
      cause: 'Unequal suction, a stuck check, or one pump running at a very different speed',
      action: 'Balance suctions and speeds. Do not leave one pump dead-headed against the other.',
    },
    {
      see: 'Second-stage series pump leaking at the packing or case',
      cause: 'Added head exceeded the case or seal rating, or the discharge valve was closed against the pair',
      action: 'Come down on speed, confirm case rating, and inspect before restarting.',
    },
    {
      see: 'A bang and a cracked centrifugal case after a valve move',
      cause: 'Water hammer from a fast valve closure',
      action: 'Take the pump out of service, inspect the case, and change the valve procedure.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Do not slam a discharge valve',
      body: 'A sudden stop can rupture the pump case and send iron and fluid across the deck. Reduce speed and close valves gradually.',
    },
    {
      tone: 'amber',
      title: 'Welding near blender electronics',
      body: 'Welding can damage sensors and controllers. Follow the company welding permit and tell the supervisor before anyone strikes an arc on or near the blender.',
    },
  ],
  sections: [
    {
      "id": "aux-equip-seasoned-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Centrifugal head is feet of fluid, not a fixed psi. The same pump makes less boost on heavy slurry than on water because head is a height of fluid."
        }
      ]
    },
    {
      "id": "aux-equip-seasoned-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "In parallel, two similar pumps discharge into a common header. Rate adds; head stays near one pump’s head. Keep suctions from starving one pump, and do not run them at high head and very low rate or one pump can push fluid back through the other."
        },
        {
          "type": "p",
          "text": "In series, the second pump takes the first pump’s discharge. Head adds; rate stays near one pump’s rate. Know the case pressure rating of the second pump so the added head does not burst it."
        },
        {
          "type": "p",
          "text": "Worked example on aux-equip-seasoned, Two centrifugals in parallel. Each pump can deliver 420 gal/min at 110 ft of head. They are lined up in parallel into one tank. Estimate combined rate and head."
        },
        {
          "type": "p",
          "text": "The relationship used on aux-equip-seasoned is: Parallel: rate adds, head stays about the same."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on aux-equip-seasoned in order. Step 1 — Rate: 420 + 420 = 840 gal/min. Step 2 — Head: Head stays about 110 ft, not 220 ft."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on aux-equip-seasoned is: About 840 gal/min at 110 ft of head. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "aux-equip-seasoned-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Water hammer is a pressure spike when a moving column is stopped suddenly. The pump case is often the weak point. A surge bottle can reduce the spike; it does not make a slam-shut valve safe."
        },
        {
          "type": "p",
          "text": "Net positive suction head (NPSH) available must stay above NPSH required. Friction in long suction hose is the term you can change most easily by adding hoses or shortening the run."
        }
      ]
    },
    {
      "id": "aux-equip-seasoned-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1 on aux-equip-seasoned: One of two parallel pumps takes all the flow. A likely cause on aux-equip-seasoned is Unequal suction, a stuck check, or one pump running at a very different speed. The action on aux-equip-seasoned is Balance suctions and speeds. Do not leave one pump dead-headed against the other."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on aux-equip-seasoned: Second-stage series pump leaking at the packing or case. A likely cause on aux-equip-seasoned is Added head exceeded the case or seal rating, or the discharge valve was closed against the pair. The action on aux-equip-seasoned is Come down on speed, confirm case rating, and inspect before restarting."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on aux-equip-seasoned: A bang and a cracked centrifugal case after a valve move. A likely cause on aux-equip-seasoned is Water hammer from a fast valve closure. The action on aux-equip-seasoned is Take the pump out of service, inspect the case, and change the valve procedure."
        },
        {
          "type": "p",
          "text": "A densometer infers sand concentration from slurry density. Air, the wrong base-fluid density, or an unauthorized source adjustment will fake a PPA error. Only licensed, trained people work on the source."
        }
      ]
    },
    {
      "id": "aux-equip-seasoned-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example on aux-equip-seasoned, The same pumps in series. The same two pumps are lined up in series, with the first feeding the second. Estimate combined rate and head, ignoring manifold friction."
        },
        {
          "type": "p",
          "text": "The relationship used on aux-equip-seasoned is: Series: head adds, rate stays about one pump’s rate."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on aux-equip-seasoned in order. Step 1 — Rate: Rate stays about 420 gal/min. Step 2 — Head: 110 + 110 = 220 ft of head, before manifold friction."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on aux-equip-seasoned is: About 420 gal/min at 220 ft of head, less manifold friction. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on aux-equip-seasoned, Why slurry boost falls. A centrifugal is making 90 ft of head on 8.40 lb/gal fluid. Slurry density later is 11.2 lb/gal. If the pump still makes 90 ft of head, what discharge pressure does that head represent on each fluid? on aux-equip-seasoned."
        },
        {
          "type": "p",
          "text": "The relationship used on aux-equip-seasoned is: psi ≈ head (ft) × density (lb/gal) × 0.05195"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on aux-equip-seasoned in order. Step 1 — Water-like fluid: 90 × 8.40 × 0.05195 = 39.27 psi. Step 2 — Slurry: 90 × 11.2 × 0.05195 = 52.36 psi. Step 3 — What this means: The same feet of head is more psi on heavier fluid, but a centrifugal often cannot hold the same feet of head as density and viscosity rise. Watch actual boost, not the clean-fluid curve."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on aux-equip-seasoned is: 90 ft of head is about 39.3 psi on 8.40 lb/gal and 52.4 psi on 11.2 lb/gal. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "aux-equip-seasoned-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on aux-equip-seasoned, Do not slam a discharge valve: A sudden stop can rupture the pump case and send iron and fluid across the deck. Reduce speed and close valves gradually."
        },
        {
          "type": "p",
          "text": "Safety check on aux-equip-seasoned, Welding near blender electronics: Welding can damage sensors and controllers. Follow the company welding permit and tell the supervisor before anyone strikes an arc on or near the blender."
        },
        {
          "type": "list",
          "items": [
            "Before the step on aux-equip-seasoned, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on aux-equip-seasoned, call rate and pressure with the units attached.",
            "After the step on aux-equip-seasoned, write what actually happened, including any reading that did not match the ticket."
          ]
        }
      ]
    },
    {
      "id": "aux-equip-seasoned-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call on aux-equip-seasoned names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on aux-equip-seasoned."
        },
        {
          "type": "p",
          "text": "Handoff on aux-equip-seasoned: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "aux-equip-seasoned-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss on aux-equip-seasoned is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on aux-equip-seasoned."
        },
        {
          "type": "p",
          "text": "Another miss on aux-equip-seasoned is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on aux-equip-seasoned."
        },
        {
          "type": "p",
          "text": "Modern blender control still depends on honest meters. If clean rate, dirty rate, screw RPM, and density disagree, believe the disagreement and find the bad instrument."
        },
        {
          "type": "p",
          "text": "Some jobs filter the base fluid before the blender. Dirty water plugs meters and perforations. If the procedure calls for filtration, do not bypass the filters to save time."
        },
        {
          "type": "p",
          "text": "Centrifugal head is feet of fluid, not a fixed psi. The same pump makes less boost on heavy slurry than on water because head is a height of fluid. On aux-equip-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "In parallel, two similar pumps discharge into a common header. Rate adds; head stays near one pump’s head. Keep suctions from starving one pump, and do not run them at high head and very low rate or one pump can push fluid back through the other. On aux-equip-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "In series, the second pump takes the first pump’s discharge. Head adds; rate stays near one pump’s rate. Know the case pressure rating of the second pump so the added head does not burst it. On aux-equip-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Water hammer is a pressure spike when a moving column is stopped suddenly. The pump case is often the weak point. A surge bottle can reduce the spike; it does not make a slam-shut valve safe. On aux-equip-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Net positive suction head (NPSH) available must stay above NPSH required. Friction in long suction hose is the term you can change most easily by adding hoses or shortening the run. On aux-equip-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A densometer infers sand concentration from slurry density. Air, the wrong base-fluid density, or an unauthorized source adjustment will fake a PPA error. Only licensed, trained people work on the source. On aux-equip-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Modern blender control still depends on honest meters. If clean rate, dirty rate, screw RPM, and density disagree, believe the disagreement and find the bad instrument. On aux-equip-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Some jobs filter the base fluid before the blender. Dirty water plugs meters and perforations. If the procedure calls for filtration, do not bypass the filters to save time. On aux-equip-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on aux-equip-seasoned, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On aux-equip-seasoned, what is the working rule in concept 1?",
      "answer": "Centrifugal head is feet of fluid, not a fixed psi. The same pump makes less boost on heavy slurry than on water because head is a height of fluid."
    },
    {
      "question": "On aux-equip-seasoned, what is the working rule in concept 2?",
      "answer": "In parallel, two similar pumps discharge into a common header. Rate adds; head stays near one pump’s head. Keep suctions from starving one pump, and do not run them at high head and very low rate or one pump can push fluid back through the other."
    },
    {
      "question": "On aux-equip-seasoned, what is the working rule in concept 3?",
      "answer": "In series, the second pump takes the first pump’s discharge. Head adds; rate stays near one pump’s rate. Know the case pressure rating of the second pump so the added head does not burst it."
    },
    {
      "question": "On aux-equip-seasoned, what is the working rule in concept 4?",
      "answer": "Water hammer is a pressure spike when a moving column is stopped suddenly. The pump case is often the weak point. A surge bottle can reduce the spike; it does not make a slam-shut valve safe."
    },
    {
      "question": "On aux-equip-seasoned, what is the working rule in concept 5?",
      "answer": "Net positive suction head (NPSH) available must stay above NPSH required. Friction in long suction hose is the term you can change most easily by adding hoses or shortening the run."
    },
    {
      "question": "On aux-equip-seasoned, what answer does the example 'Two centrifugals in parallel' produce?",
      "answer": "About 840 gal/min at 110 ft of head"
    }
  ],
  calculatorLinks: [
    { label: 'Hose count', tab: 'hp', toolId: 'hp__suction-discharge-hose-count' },
    { label: 'Clean / slurry conversion', tab: 'blender', toolId: 'blender__clean-slurry-rate-conversion-cfr-yield' },
    { label: 'Open Blender calculators', tab: 'blender' },
  ],
  keywords:
    'blender seasoned parallel series centrifugal water hammer npsh slurry head densometer boost',
};
