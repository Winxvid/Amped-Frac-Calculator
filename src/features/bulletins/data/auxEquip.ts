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
    'Never put a hand on a hydraulic leak, and never open a radioactive densometer source.'
  ],
  concepts: [
    'A blender, sometimes called a proportioner, is the truck or trailer that mixes the frac fluid. Fluid comes in on the clean side, sand and additives go in, and slurry leaves on the dirty side.',
    'Suction hoses bring fluid from the frac tanks. They are wire-reinforced so they do not collapse under vacuum. Discharge hoses carry slurry from the blender to the pumps and run under boost pressure.',
    'A centrifugal pump moves fluid by spinning an impeller. Fluid enters at the center (the eye) and leaves at the rim. These pumps handle sand better than many other pump types, but they hate air.',
    'Sand screws, also called augers, carry proppant into the mixing tub. Belts or boxes may feed those screws on modern locations. Stay clear of rotating equipment.',
    'The tub agitator keeps sand suspended. Too slow and sand piles up; too fast and the tub pulls air, which drops boost pressure.',
    'Flow meters, pressure sensors, a densometer, and a pH probe tell the blender computer what the fluid is doing. If a reading jumps and you cannot explain it, call the supervisor.',
    SILICA_GREEN
  ],
  referenceTables: [
    {
      caption: 'Hose rates (suction / discharge). These win over older course charts.',
      headers: ['Hose', 'Suction', 'Discharge'],
      rows: [
        ['4"', '10 BPM', '15 BPM'],
        ['6"', '22 BPM', '30 BPM'],
        ['8"', '40 BPM', '55 BPM']
      ],
    }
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
        { label: 'Step 2 — Round up', detail: 'A partial hose is not a hose, so use 6 × 4" suction hoses.' }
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
        { label: 'Step 2 — Round up', detail: 'Use 4 × 4" discharge hoses.' }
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
    }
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
    }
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
    }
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
          "text": "Worked example, 4\" suction hoses for a 55 BPM job. The blender has only 4\" suction ports. Clean rate will be 55 BPM on water. How many 4\" suction hoses are required at the owner’s 10 BPM suction rate?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Hose count = rate ÷ BPM per hose, rounded up"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Divide: 55 ÷ 10 = 5.5. Step 2 — Round up: A partial hose is not a hose, so use 6 × 4\" suction hoses."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 6 × 4\" suction hoses. If your number disagrees, check the unit on each line before you change the job."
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
          "text": "Trouble sign 1: Suction hose flattening or blender shaking. A likely cause is not enough suction hoses, a kink, low tank head, or a plugged hose. The action is tell the blender operator. Do not keep pumping a starving blender."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Hydraulic oil spraying or a wet hose. A likely cause is a pressurized hydraulic leak. The action is do not touch it. Hydraulic fluid can inject through skin. Shut down and call the supervisor."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Visible sand dust around the belt or hopper. A likely cause is open transfer points, wind, or a missing dust control. The action is stay upwind, keep unnecessary people out, and report it. Silica dust is a health hazard."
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
          "text": "Worked example, 4\" discharge hoses for the same rate. Slurry rate is also 55 BPM. Discharge on 4\" hose is rated 15 BPM. How many 4\" discharge hoses?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Hose count = rate ÷ 15, rounded up"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Divide: 55 ÷ 15 = 3.67. Step 2 — Round up: Use 4 × 4\" discharge hoses."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 4 × 4\" discharge hoses. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, 4 inch discharge hoses. Slurry rate is 55 BPM. Owner discharge rate on 4 inch hose is 15 BPM. How many 4 inch discharge hoses?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Count = rate divided by 15, rounded up."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Divide: 55 divided by 15 = 3.67. Step 2 — Round up: Use 4 discharge hoses."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 4 by 4 inch discharge hoses. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "aux-equip-green-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Radioactive densometer: Only authorized, trained people handle or service the source. Do not remove covers, stand against the housing, or try to “fix” a density reading by opening the gauge."
        },
        {
          "type": "p",
          "text": "Safety check, Hose care: Do not drag hoses by the coupling, drive over them, or stretch a short hose to reach. Inspect couplings, covers, and the inner tube when hoses are loaded or unloaded."
        },
        {
          "type": "p",
          "text": "Safety check, Gelled or gassy fluids need more suction: Thick gel and high-vapor-pressure fluids are harder to pull. If suction looks poor, add hoses or drop rate and call the supervisor. Do not use an old hose chart that fights the owner rates."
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
      "id": "aux-equip-green-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A blender-aux call names suction pressure, tub level, and boost. On the handoff, the next hand hears hose count, agitator behavior, and whether the densometer reading is trusted."
        }
      ]
    },
    {
      "id": "aux-equip-green-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "Sand dust can carry respirable crystalline silica. OSHA’s limit is 50 µg/m³ as an 8-hour average, with an action level of 25 µg/m³. Stay upwind of sand movers, belts, and the blender hopper, and wear the respirator on the JSA when the exposure plan requires it."
        },
        {
          "type": "p",
          "text": "The blender takes clean fluid in, adds sand and chemicals, and sends slurry to the frac pumps. If the clean side is starved, the dirty side cannot stay steady."
        },
        {
          "type": "p",
          "text": "Suction hose is built to resist collapse. Discharge hose carries slurry under pressure. They are not interchangeable just because the diameter matches."
        },
        {
          "type": "p",
          "text": "A centrifugal pump needs fluid at the eye. Air, a low tank, or a kinked suction hose drops boost and can send a slug of air to the high-pressure pumps."
        },
        {
          "type": "p",
          "text": "Sand screws and belts move proppant into the tub. Stay clear of the rotating parts. A jam is cleared under the JSA, not by reaching into a turning screw."
        },
        {
          "type": "p",
          "text": "The tub agitator keeps sand suspended. Too slow and sand piles up. Too fast and the tub pulls air, which drops boost pressure."
        },
        {
          "type": "p",
          "text": "A radioactive densometer is serviced only by authorized people. Do not remove covers or stand against the housing to chase a density reading."
        },
        {
          "type": "p",
          "text": "Hose count is a velocity problem. The owner standards are 4 inch 10 BPM suction and 15 BPM discharge, 6 inch 22 and 30, and 8 inch 40 and 55."
        },
        {
          "type": "p",
          "text": "On a 55 BPM clean job with only 4 inch hose, suction needs six hoses because each 4 inch suction hose is rated at 10 BPM. Discharge needs fewer hoses because each 4 inch discharge hose is rated at 15 BPM."
        },
        {
          "type": "p",
          "text": "Long suction runs and low tank level steal the head the blender needs. Add hose or drop rate rather than pulling a vacuum."
        },
        {
          "type": "p",
          "text": "Watch tub level, suction pressure, and discharge density together. One gauge moving alone is a clue. All three moving together is a rate or supply problem."
        },
        {
          "type": "p",
          "text": "Prime the blender before sand. Air left in the suction shows up as a boost swing when the first sand hits the tub."
        },
        {
          "type": "p",
          "text": "If boost falls and the tub is full, look at suction hose, tank valves, and agitator speed before you blame the high-pressure pumps."
        },
        {
          "type": "p",
          "text": "A centrifugal pump moves fluid by spinning an impeller. Fluid enters at the eye and leaves at the rim. These pumps handle sand better than many other types, but they still need a flooded suction."
        },
        {
          "type": "p",
          "text": "Suction hoses bring fluid from the frac tanks. They are wire-reinforced so they do not collapse under vacuum. Discharge hoses carry slurry from the blender to the pumps."
        },
        {
          "type": "p",
          "text": "The 55 BPM suction example needs six 4 inch hoses because each 4 inch suction hose is rated at 10 BPM. Discharge at the same rate needs fewer hoses."
        },
        {
          "type": "p",
          "text": "Only authorized, trained people handle or service a radioactive densometer. Do not remove covers, stand against the housing, or try to fix a density reading."
        },
        {
          "type": "p",
          "text": "Too slow an agitator lets sand pile up. Too fast an agitator pulls air and drops boost. Call both the tub and the boost when either one moves."
        },
        {
          "type": "p",
          "text": "Prime the blender before sand. Air left in the suction shows up as a boost swing when the first sand hits the tub."
        },
        {
          "type": "p",
          "text": "If boost falls and the tub is full, look at suction hose, tank valves, and agitator speed before blaming the high-pressure pumps."
        },
        {
          "type": "p",
          "text": "Hose standards stay in force on every rig-up. Do not invent a higher rate for a hose because the job is behind."
        },
        {
          "type": "p",
          "text": "Walk the suction hoses before the job. A soft hose, a missing gasket, or a high spot is a boost problem waiting for rate."
        },
        {
          "type": "p",
          "text": "Keep the tub level in the planned band. A tub that runs dry starves the discharge pumps. A tub that overflows is a spill and a density problem."
        },
        {
          "type": "p",
          "text": "Do not stand on a hose or use a hose as a step. Suction hose can collapse, and discharge hose can move when rate changes."
        },
        {
          "type": "p",
          "text": "If the densometer reading jumps, call it. Do not assume the sand screws changed unless the blender operator confirms it."
        },
        {
          "type": "p",
          "text": "Prime with clean fluid. Sand in a dry or air-filled blender is how plugs start."
        },
        {
          "type": "p",
          "text": "Know which hoses are suction and which are discharge before anyone starts a pump."
        },
        {
          "type": "p",
          "text": "Walk suction hoses for soft spots, missing gaskets, and high spots before rate comes up."
        },
        {
          "type": "p",
          "text": "Keep the tub in the planned level band."
        },
        {
          "type": "p",
          "text": "Do not step on hoses."
        },
        {
          "type": "p",
          "text": "Call a densometer jump. Do not assume the screws changed."
        },
        {
          "type": "p",
          "text": "Prime with clean fluid before sand."
        },
        {
          "type": "p",
          "text": "Before rate comes up, confirm tank valves are open, suction hoses are full, and the tub is at the planned level."
        },
        {
          "type": "p",
          "text": "If boost falls, call suction pressure and tub level in the same sentence. Those two readings tell the blender operator where to look."
        },
        {
          "type": "p",
          "text": "Keep people off the hose runs. A discharge hose can jump when the pumps change rate, and a suction hose can flatten without much warning."
        },
        {
          "type": "p",
          "text": "At the end of the stage, write hose count, any boost problem, and the density the crew trusted."
        },
        {
          "type": "p",
          "text": "If the tub, the suction pressure, and the boost all move at once, call all three. A single gauge reading hides whether the problem is supply, hose, or sand."
        },
        {
          "type": "p",
          "text": "At shift change, walk the suction path with the next hand and point out any hose that ran soft or any valve that was hard to open."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "What goes into the blender on the clean side, and what leaves on the dirty side?",
      "answer": "Fluid comes in on the clean side. Sand and additives go in. Slurry leaves on the dirty side toward the frac pumps."
    },
    {
      "question": "Why are suction hoses wire-reinforced?",
      "answer": "So they do not collapse under vacuum. Discharge hoses carry slurry from the blender to the pumps and run under pressure."
    },
    {
      "question": "Where does fluid enter a centrifugal pump, and why does that matter on a sand job?",
      "answer": "Fluid enters at the eye and leaves at the rim. These pumps handle sand better than many other types, but they still need a flooded suction."
    },
    {
      "question": "The tub agitator is running too fast. What can that do to boost pressure?",
      "answer": "The tub can pull air, which drops boost pressure. Too slow and sand piles up."
    },
    {
      "question": "Who may service a radioactive densometer?",
      "answer": "Only authorized, trained people. Do not remove covers, stand against the housing, or try to fix a density reading yourself."
    },
    {
      "question": "How many 4 inch suction hoses does the 55 BPM example need?",
      "answer": "Six 4 inch suction hoses."
    }
  ],
  calculatorLinks: [
    { label: 'Suction / discharge hose count', tab: 'hp', toolId: 'hp__suction-discharge-hose-count' },
    { label: 'Open Blender calculators', tab: 'blender' },
    { label: 'Open HP calculators', tab: 'hp' }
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
    'Size suction and discharge independently with the hose rates, then derate long or low-head suction runs.',
    'Centrifugal cavitation shows up as falling boost, noise, and air to the frac pumps. Restore suction before you chase rate.',
    'Calibrate screws and additive pumps for the material actually on location. A bucket test beats a guessed fine-adjust.'
  ],
  concepts: [
    'Available suction head must stay above what the centrifugal needs. Short, straight suction hoses, good O-rings, and no high spots keep air and vapor out of the impeller.',
    'Hose rates stay in force: 4" 10/15 BPM, 6" 22/30, 8" 40/55. Long runs, tight bends, and low tank level steal suction; the hose-count card uses an 18% suction derate for that case.',
    'Gelled fluids and high-vapor-pressure fluids need more suction capacity than thin water. Add hoses or drop rate rather than pulling a vacuum.',
    'Liquid additive pumps are often progressive-cavity units. Running one dry destroys the stator. Keep the chemical tank above the pump suction and the suction hose large enough to free-flow.',
    'A Coriolis meter is accurate on many liquid additives, but air in the line makes the rate jump. Size the meter for the GPM you actually pump.',
    'Sand-screw pounds per revolution change with proppant bulk density. Recalibrate when the sand type changes. Belt or box delivery still has to match the blender’s sand demand.',
    'Hydraulic oil that is too hot, dirty, or low will slow screws, centrifugals, and the agitator together. Never feel for a leak with your hand.',
    'Turbine meters are calibrated on a reference fluid. Gel, oil, and debris change the reading. A magnetic meter has no rotor but will not read non-conductive fluids such as diesel.'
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
        { label: 'Step 2 — Count', detail: '48 ÷ 8.2 = 5.85, so 6 × 4" suction hoses.' }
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
        { label: 'Step 2 — Apply GPT', detail: '2.604 × 1.8 = 4.687 GPM.' }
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
        { label: 'Step 2 — RPM', detail: '3,150 ÷ 42 = 75 RPM.' }
      ],
      answer: '3,150 lb/min; 75 RPM total screw speed',
    }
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
    }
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
    }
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
          "text": "Hose rates stay in force: 4\" 10/15 BPM, 6\" 22/30, 8\" 40/55. Long runs, tight bends, and low tank level steal suction; the hose-count card uses an 18% suction derate for that case."
        },
        {
          "type": "p",
          "text": "Gelled fluids and high-vapor-pressure fluids need more suction capacity than thin water. Add hoses or drop rate rather than pulling a vacuum."
        },
        {
          "type": "p",
          "text": "Worked example, Derated 4\" suction count on a long run. Clean rate is 48 BPM. The suction run is long and the tanks are low, so apply the 18% derate to the 4\" suction standard of 10 BPM."
        },
        {
          "type": "p",
          "text": "The relationship used is: Derated BPM per hose = 10 × 0.82. Count = ceil(rate ÷ derated BPM)."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Derate: 10 × 0.82 = 8.2 BPM per 4\" hose. Step 2 — Count: 48 ÷ 8.2 = 5.85, so 6 × 4\" suction hoses."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 6 × 4\" suction hoses after the 18% derate. If your number disagrees, check the unit on each line before you change the job."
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
          "text": "Trouble sign 1: Boost pressure falling and dirty rate noisy. A likely cause is cavitation from poor suction, air in the tub, or an overspeed agitator. The action is restore suction, lower agitator speed if the tub is aerated, and drop rate if needed."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Additive GPM on target but tote strap barely moves. A likely cause is air lock, closed valve, collapsed suction, or the pump is on the wrong tote. The action is stop the additive, confirm lineup and prime, then re-strap."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Densometer PPA low while screws are at RPM. A likely cause is bridging, wet sand, worn flights, or lb/rev set too high. The action is watch the tub. If sand is not entering, stop the ramp and clear the restriction."
        },
        {
          "type": "p",
          "text": "Trouble sign 4: Turbine clean-side rate disagrees with tank straps. A likely cause is wrong meter size, gel or oil effect, or debris on the rotor. The action is confirm the meter in service matches the rate range, then compare to a strap over a timed interval."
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
          "text": "Worked example, Crosslinker GPM from GPT. Clean rate is 62 BPM and crosslinker is set at 1.8 GPT. Find the additive pump rate."
        },
        {
          "type": "p",
          "text": "The relationship used is: GPM = BPM × 0.042 × GPT"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Thousand gallons per minute: 62 × 0.042 = 2.604. Step 2 — Apply GPT: 2.604 × 1.8 = 4.687 GPM."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 4.69 GPM of crosslinker. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Screw RPM from PPA and pounds per revolution. Clean rate is 50 BPM, concentration is 1.5 PPA, and the calibrated screw delivers 42 lb/rev. Find sand rate and total screw RPM."
        },
        {
          "type": "p",
          "text": "The relationship used is: lb/min = BPM × 42 × PPA. RPM = lb/min ÷ lb/rev."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Sand rate: 50 × 42 × 1.5 = 3,150 lb/min. Step 2 — RPM: 3,150 ÷ 42 = 75 RPM."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 3,150 lb/min; 75 RPM total screw speed. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "aux-equip-experienced-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Hydraulic injection injury: A pinhole leak can inject oil under the skin. Do not cover a leak with your hand. Isolate, depressurize, and get medical care for any suspected injection."
        },
        {
          "type": "p",
          "text": "Safety check, Discharge hoses under boost: Cover discharge hoses when the SOP requires it, especially on flammable fluids. Do not stand on or straddle a hose under pressure."
        },
        {
          "type": "p",
          "text": "Safety check, Silica controls stay in place: Engineering controls come first: enclosed transfer points, dust collection, and wet methods where they work. Respirators supplement controls; they do not replace them."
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
      "id": "aux-equip-experienced-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "An auxiliary-systems call names suction pressure, boost, and chemical rate. On the handoff, the next hand hears any derate, any dry tote, and whether the meter is seeing air."
        }
      ]
    },
    {
      "id": "aux-equip-experienced-s8",
      "heading": "Common mistakes",
      "blocks": [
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
          "text": "Available suction head must stay above what the centrifugal needs. Short, straight hoses, good O-rings, and no high spots keep air and vapor out of the impeller."
        },
        {
          "type": "p",
          "text": "Hose rates stay in force: 4 inch 10/15 BPM, 6 inch 22/30, 8 inch 40/55. The hose-count card uses an 18 percent suction derate for long runs, tight bends, and low tank level."
        },
        {
          "type": "p",
          "text": "Gelled fluid and high-vapor-pressure fluid need more suction capacity than thin water. Add hoses or drop rate. Do not pull a vacuum to hold the design rate."
        },
        {
          "type": "p",
          "text": "Progressive-cavity additive pumps fail if they run dry. Keep the chemical tank above the pump suction and the suction hose large enough to feed the GPM."
        },
        {
          "type": "p",
          "text": "A Coriolis meter is accurate on many liquids, but air in the line makes the rate jump. Size the meter for the gallons per minute you actually pump."
        },
        {
          "type": "p",
          "text": "A pinhole hydraulic leak can inject oil under the skin. Do not cover it with a hand. Isolate, depressurize, and get medical care."
        },
        {
          "type": "p",
          "text": "At 2 pounds of sand per gallon and above, stay on the lower end of the discharge standard so liners and couplings are not washed out."
        },
        {
          "type": "p",
          "text": "If the blender boost is low and suction pressure is low, the problem is on the clean side. If suction is healthy and boost is low, look at impeller wear, air, or a restriction on the discharge."
        },
        {
          "type": "p",
          "text": "Chemical totes, hydration, and the blender have to stay in step. A tote that runs dry shows up as a GPT miss even when the pump calibration is right."
        },
        {
          "type": "p",
          "text": "Record boost, suction pressure, tub level, and density at the start of sand and at the top of the ramp. Those four readings explain most blender calls."
        },
        {
          "type": "p",
          "text": "The long-run suction example still needs six 4 inch hoses after the 18 percent derate. A derate that is ignored shows up as low boost, not as extra rate."
        },
        {
          "type": "p",
          "text": "Gelled fluids and high-vapor-pressure fluids need more suction capacity than thin water. Add hoses or drop rate rather than pulling a vacuum."
        },
        {
          "type": "p",
          "text": "Running a progressive-cavity additive pump dry destroys the stator. Keep the chemical tank above the pump suction."
        },
        {
          "type": "p",
          "text": "Air in a Coriolis meter line makes the rate jump. Size the meter for the gallons per minute you actually pump."
        },
        {
          "type": "p",
          "text": "A pinhole leak can inject oil under the skin. Do not cover a leak with your hand. Isolate, depressurize, and get medical care."
        },
        {
          "type": "p",
          "text": "If suction pressure is low, the problem is on the clean side. If suction is healthy and boost is low, look at air, wear, or a discharge restriction."
        },
        {
          "type": "p",
          "text": "Record boost, suction pressure, tub level, and density at the start of sand and at the top of the ramp."
        },
        {
          "type": "p",
          "text": "At high sand concentration, stay on the lower end of the discharge hose standard so liners and couplings are not washed out."
        },
        {
          "type": "p",
          "text": "Derate suction on long runs before the job, not after boost falls. The hose-count card’s 18 percent derate is the planning number on this app."
        },
        {
          "type": "p",
          "text": "A chemical pump that loses prime will show up as a GPT miss. Check tote level and suction before changing fine adjust."
        },
        {
          "type": "p",
          "text": "High-vapor-pressure fluid needs more NPSH. If the tanks are warm and the suction is long, add hose or drop rate."
        },
        {
          "type": "p",
          "text": "Keep meter runs full. Air makes both Coriolis and paddle readings jump."
        },
        {
          "type": "p",
          "text": "If boost recovers when rate is dropped, the suction side was the limit. Write that down before the next stage is rigged the same way."
        },
        {
          "type": "p",
          "text": "Hydraulic leaks are isolated, not wiped. Injection injuries need medical care even if the skin mark looks small."
        },
        {
          "type": "p",
          "text": "Apply the suction derate before the job, not after boost falls."
        },
        {
          "type": "p",
          "text": "Check tote level and chemical suction before changing fine adjust."
        },
        {
          "type": "p",
          "text": "Warm, gassy, or gelled fluid needs more suction capacity than cold water."
        },
        {
          "type": "p",
          "text": "If boost recovers when rate drops, the suction side was the limit."
        },
        {
          "type": "p",
          "text": "Isolate a hydraulic leak. Do not wipe it with a hand."
        },
        {
          "type": "p",
          "text": "Write the derated suction capacity on the rig-up sheet. A long run that was counted as a short run will starve the blender at the design rate."
        },
        {
          "type": "p",
          "text": "If a chemical pump loses prime, stop and refill the suction before fine adjust is changed. A dry pump is not a calibration problem."
        },
        {
          "type": "p",
          "text": "On warm or gelled fluid, recheck suction before the rate is raised to the design. The water-job hose count may not be enough."
        },
        {
          "type": "p",
          "text": "After a boost problem, write whether rate had to be dropped to recover suction. That note changes the next rig-up."
        },
        {
          "type": "p",
          "text": "If suction had to be derated, write the reason: long run, low tank, tight bend, or gelled fluid. The next rig-up should not rediscover the same limit."
        },
        {
          "type": "p",
          "text": "After a chemical-prime loss, record tote level and the time the pump was dry. That note separates a supply miss from a calibration miss."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "What suction layout helps a centrifugal keep a flooded eye?",
      "answer": "Short, straight suction hoses, good O-rings, and no high spots. Available suction head must stay above what the pump needs."
    },
    {
      "question": "Which hose rates stay in force on this app, and when does the hose-count card derate suction?",
      "answer": "4 inch 10/15 BPM, 6 inch 22/30, and 8 inch 40/55. The card uses an 18 percent suction derate for long runs, tight bends, and low tank level."
    },
    {
      "question": "A progressive-cavity additive pump is run dry. What fails?",
      "answer": "The stator. Keep the chemical tank above the pump suction and the suction hose large enough to feed it."
    },
    {
      "question": "A Coriolis meter rate starts jumping. What is a common cause?",
      "answer": "Air in the line. Size the meter for the GPM you actually pump."
    },
    {
      "question": "You see a pinhole leak on a hydraulic line. Do you cover it with your hand?",
      "answer": "No. A pinhole can inject oil under the skin. Isolate, depressurize, and get medical care for any suspected injection."
    },
    {
      "question": "How many 4 inch suction hoses does the long-run derate example need?",
      "answer": "Six 4 inch suction hoses after the 18 percent derate."
    }
  ],
  calculatorLinks: [
    { label: 'Hose count', tab: 'hp', toolId: 'hp__suction-discharge-hose-count' },
    { label: 'Bucket test adjustments', tab: 'blender', toolId: 'blender__bucket-test-time-adjustments' },
    { label: 'Screw concentration', tab: 'blender', toolId: 'blender__screw-concentration-total-auger-rpm' },
    { label: 'Open Blender calculators', tab: 'blender' }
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
    'At the same head, heavier fluid makes more discharge pressure and needs more horsepower. Sand and viscosity cut head and efficiency, so slurry boost falls.'
  ],
  concepts: [
    'Centrifugal head is feet of fluid, not a fixed psi. At the same head, heavier fluid makes more discharge pressure and needs more horsepower. Sand and viscosity cut the head the pump can make, so slurry boost falls.',
    'In parallel, two similar pumps discharge into a common header. Rate adds; head stays near one pump’s head. Keep suctions from starving one pump, and do not run them at high head and very low rate or one pump can push fluid back through the other.',
    'In series, the second pump takes the first pump’s discharge. Head adds; rate stays near one pump’s rate. Know the case pressure rating of the second pump so the added head does not burst it.',
    'Water hammer is a pressure spike when a moving column is stopped suddenly. The pump case is often the weak point. A surge bottle can reduce the spike; it does not make a slam-shut valve safe.',
    'Net positive suction head (NPSH) available must stay above NPSH required. Friction in long suction hose is the term you can change most easily by adding hoses or shortening the run.',
    'A densometer infers sand concentration from slurry density. Air, the wrong base-fluid density, or an unauthorized source adjustment will fake a PPA error. Only licensed, trained people work on the source.',
    'Modern blender control still depends on honest meters. If clean rate, dirty rate, screw RPM, and density disagree, believe the disagreement and find the bad instrument.',
    'Some jobs filter the base fluid before the blender. Dirty water plugs meters and perforations. If the procedure calls for filtration, do not bypass the filters to save time.'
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
        { label: 'Step 2 — Head', detail: 'Head stays about 110 ft, not 220 ft.' }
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
        { label: 'Step 2 — Head', detail: '110 + 110 = 220 ft of head, before manifold friction.' }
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
        }
      ],
      answer: '90 ft of head is about 39.3 psi on 8.40 lb/gal and 52.4 psi on 11.2 lb/gal',
    }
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
    }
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
    }
  ],
  sections: [
    {
      "id": "aux-equip-seasoned-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Centrifugal head is feet of fluid, not a fixed psi. At the same head, heavier fluid makes more discharge pressure and needs more horsepower. Sand and viscosity cut the head the pump can make, so slurry boost falls."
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
          "text": "Worked example, Two centrifugals in parallel. Each pump can deliver 420 gal/min at 110 ft of head. They are lined up in parallel into one tank. Estimate combined rate and head."
        },
        {
          "type": "p",
          "text": "The relationship used is: Parallel: rate adds, head stays about the same."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Rate: 420 + 420 = 840 gal/min. Step 2 — Head: Head stays about 110 ft, not 220 ft."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: About 840 gal/min at 110 ft of head. If your number disagrees, check the unit on each line before you change the job."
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
          "text": "Trouble sign 1: One of two parallel pumps takes all the flow. A likely cause is unequal suction, a stuck check, or one pump running at a very different speed. The action is balance suctions and speeds. Do not leave one pump dead-headed against the other."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Second-stage series pump leaking at the packing or case. A likely cause is added head exceeded the case or seal rating, or the discharge valve was closed against the pair. The action is come down on speed, confirm case rating, and inspect before restarting."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: A bang and a cracked centrifugal case after a valve move. A likely cause is water hammer from a fast valve closure. The action is take the pump out of service, inspect the case, and change the valve procedure."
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
          "text": "Worked example, The same pumps in series. The same two pumps are lined up in series, with the first feeding the second. Estimate combined rate and head, ignoring manifold friction."
        },
        {
          "type": "p",
          "text": "The relationship used is: Series: head adds, rate stays about one pump’s rate."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Rate: Rate stays about 420 gal/min. Step 2 — Head: 110 + 110 = 220 ft of head, before manifold friction."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: About 420 gal/min at 220 ft of head, less manifold friction. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Why slurry boost falls. A centrifugal is making 90 ft of head on 8.40 lb/gal fluid. Slurry density later is 11.2 lb/gal. If the pump still makes 90 ft of head, what discharge pressure does that head represent on each fluid?."
        },
        {
          "type": "p",
          "text": "The relationship used is: psi ≈ head (ft) × density (lb/gal) × 0.05195"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Water-like fluid: 90 × 8.40 × 0.05195 = 39.27 psi. Step 2 — Slurry: 90 × 11.2 × 0.05195 = 52.36 psi. Step 3 — What this means: The same feet of head is more psi on heavier fluid, but a centrifugal often cannot hold the same feet of head as density and viscosity rise. Watch actual boost, not the clean-fluid curve."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 90 ft of head is about 39.3 psi on 8.40 lb/gal and 52.4 psi on 11.2 lb/gal. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "aux-equip-seasoned-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Do not slam a discharge valve: A sudden stop can rupture the pump case and send iron and fluid across the deck. Reduce speed and close valves gradually."
        },
        {
          "type": "p",
          "text": "Safety check, Welding near blender electronics: Welding can damage sensors and controllers. Follow the company welding permit and tell the supervisor before anyone strikes an arc on or near the blender."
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
      "id": "aux-equip-seasoned-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A blender-hydraulics call names boost, density, and whether pumps are in parallel or series. On the handoff, the next hand hears head, rate, and any suction limit that is close."
        }
      ]
    },
    {
      "id": "aux-equip-seasoned-s8",
      "heading": "Common mistakes",
      "blocks": [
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
          "text": "Centrifugal head is feet of fluid, not a fixed psi. At constant head, heavier fluid makes higher discharge psi and needs more horsepower. Sand and viscosity cut head and efficiency, which is why slurry boost falls."
        },
        {
          "type": "p",
          "text": "Two similar pumps in parallel add rate. Head stays near one pump’s head. If one suction is starved, that pump contributes less and the header rate falls."
        },
        {
          "type": "p",
          "text": "Two pumps in series add head. Rate stays near one pump’s rate. The second pump case has to be rated for the added pressure."
        },
        {
          "type": "p",
          "text": "Water hammer is a pressure spike when a moving column stops suddenly. The pump case is often the weak point. A surge bottle can reduce the spike. It does not make a slam-shut safe."
        },
        {
          "type": "p",
          "text": "NPSH available must stay above NPSH required. Friction in a long suction hose is the term the crew can change most easily by adding hoses or shortening the run."
        },
        {
          "type": "p",
          "text": "A denser slurry changes both hydrostatic in the well and the boost the blender can make. Do not treat a boost drop on sand as the same event as a boost drop on water."
        },
        {
          "type": "p",
          "text": "Parallel pumps need matched speed and open suctions. Running one pump at high head against a closed or restricted discharge wastes power and heats the fluid."
        },
        {
          "type": "p",
          "text": "On a high-rate pad, manifold losses between the tanks and the blender can be as important as the hose count. A half-closed valve is a restriction, not a spare hose."
        },
        {
          "type": "p",
          "text": "If slurry boost falls while water boost was healthy, check density, viscosity, and air before changing the impeller story. Those three move head and efficiency."
        },
        {
          "type": "p",
          "text": "Do not slam a discharge valve. Reduce speed and close valves gradually so the column does not hammer the case."
        },
        {
          "type": "p",
          "text": "The parallel-pump example is about 840 gallons per minute at 110 feet of head. Rate adds in parallel. Head stays near one pump’s head."
        },
        {
          "type": "p",
          "text": "In series, head adds and rate stays near one pump’s rate. Know the case pressure rating of the second pump so the added head does not exceed it."
        },
        {
          "type": "p",
          "text": "At constant head, heavier fluid makes higher discharge psi and needs more horsepower. Sand and viscosity cut head and efficiency, which is why slurry boost falls."
        },
        {
          "type": "p",
          "text": "Water hammer is a pressure spike when a moving column is stopped suddenly. The pump case is often the weak point. Reduce speed and close valves gradually."
        },
        {
          "type": "p",
          "text": "NPSH available must stay above NPSH required. Friction in long suction hose is the term you can change most easily by adding hoses or shortening the run."
        },
        {
          "type": "p",
          "text": "A half-closed valve between the tanks and the blender is a restriction. It is not spare capacity."
        },
        {
          "type": "p",
          "text": "If slurry boost falls while water boost was healthy, check density, viscosity, and air before changing the impeller story."
        },
        {
          "type": "p",
          "text": "Do not slam a discharge valve. A sudden stop can rupture the pump case and send iron and fluid across the deck."
        },
        {
          "type": "p",
          "text": "Check whether the blender pumps are actually sharing suction. A parallel pair with one starved suction behaves like a single weak pump."
        },
        {
          "type": "p",
          "text": "Series boost is limited by the second case rating. Do not add a booster because the first pump is short of head without checking that rating."
        },
        {
          "type": "p",
          "text": "Slurry boost falls because head and efficiency fall, even though heavier fluid raises the psi that a given head can make. Watch both density and boost."
        },
        {
          "type": "p",
          "text": "A sudden valve closure is a water-hammer risk. Ramp speed down before the discharge path is shut."
        },
        {
          "type": "p",
          "text": "NPSH margin shrinks when fluid is hot, viscous, or gassy. Those jobs need more suction capacity than a cold-water job at the same rate."
        },
        {
          "type": "p",
          "text": "Confirm both parallel pumps have open suction."
        },
        {
          "type": "p",
          "text": "Check the second pump case rating before series boost is added."
        },
        {
          "type": "p",
          "text": "Ramp speed down before a discharge path is shut."
        },
        {
          "type": "p",
          "text": "Before a parallel pair is brought online, confirm both suctions are open and both pumps are at a speed that can share the header."
        },
        {
          "type": "p",
          "text": "If series boost is used, write the second pump case rating next to the planned discharge pressure."
        },
        {
          "type": "p",
          "text": "On slurry, watch boost and density together. A boost drop with a density rise is a different problem from a boost drop on clean water."
        },
        {
          "type": "p",
          "text": "After a slurry boost drop, write density, viscosity if it was checked, and whether air was seen. Those notes decide whether the next stage needs more suction or a fluid change."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "Centrifugal head is in feet of fluid. What happens to discharge pressure and horsepower when the fluid gets heavier, and why can slurry boost still fall?",
      "answer": "At the same head, heavier fluid makes more discharge pressure and needs more horsepower. Sand and viscosity cut the head the pump can make, so slurry boost can still fall."
    },
    {
      "question": "Two similar centrifugals run in parallel. What adds, rate or head?",
      "answer": "Rate adds. Head stays near one pump’s head. Keep both suctions from starving."
    },
    {
      "question": "Two pumps run in series. What adds, rate or head?",
      "answer": "Head adds. Rate stays near one pump’s rate. Check the case pressure rating of the second pump."
    },
    {
      "question": "A discharge valve is slammed shut. What is the hazard, and does a surge bottle make that safe?",
      "answer": "Water hammer can rupture the pump case. A surge bottle can reduce the spike. It does not make a slam-shut safe."
    },
    {
      "question": "Which suction term can the crew change most easily when NPSH is tight?",
      "answer": "Friction in the suction hose. Add hoses or shorten the run so NPSH available stays above NPSH required."
    },
    {
      "question": "What rate and head does the two-centrifugal parallel example produce?",
      "answer": "About 840 gal/min at 110 ft of head."
    }
  ],
  calculatorLinks: [
    { label: 'Hose count', tab: 'hp', toolId: 'hp__suction-discharge-hose-count' },
    { label: 'Clean / slurry conversion', tab: 'blender', toolId: 'blender__clean-slurry-rate-conversion-cfr-yield' },
    { label: 'Open Blender calculators', tab: 'blender' }
  ],
  keywords:
    'blender seasoned parallel series centrifugal water hammer npsh slurry head densometer boost',
};
