import type { FieldBulletin } from '../types';

export const PROPPANTS_GREEN: FieldBulletin = {
  id: 'proppants-green',
  section: 'proppants',
  level: 'green',
  topic: 'proppants',
  sectionLabel: 'Proppants',
  title: 'Proppants for New Hands',
  subtitle: 'What proppant does, the main types, and silica dust',
  readMinutes: 5,
  accent: '#92400e',
  accentSoft: '#fef3c7',
  tldr: [
    'Proppant holds the fracture open after the pumps stop so oil and gas can flow to the well.',
    'Common types are sand, resin-coated sand, and manufactured ceramic. Mesh size is on the ticket.',
    'Sand dust can carry respirable crystalline silica. Stay upwind and follow the silica plan.'
  ],
  concepts: [
    'Without proppant, many fractures close and lose flow capacity. The proppant pack is the highway from the rock to the wellbore.',
    'Sand is the most common proppant on US land jobs. Regional sand and finer mesh sizes such as 40/70 and 100 mesh are widely used, especially with slickwater. Northern white sand is still used where the design calls for it.',
    'Resin-coated sand has a coating that can help the grains stick or resist crush. Ceramic proppant is manufactured and is used where stress is high.',
    'Mesh numbers describe grain size. 20/40 is coarser than 40/70. Finer sand is easier to carry in thin fluid and can enter narrower cracks.',
    'Sand arrives by truck and is moved with sand screws, belts, or boxes into the blender. Stay clear of belts, augers, and dump points.',
    'OSHA’s respirable crystalline silica limit is 50 µg/m³ as an 8-hour average, with an action level of 25 µg/m³. Dust from sand movers, belts, and blender hoppers is the usual source.'
  ],
  examples: [
    {
      id: 'prop-g-pounds',
      title: 'Sand pounds for a constant cut',
      scenario: 'A stage is 1,800 bbl of clean fluid at 1.5 lb of sand per gallon of clean fluid. How many pounds of sand?',
      formula: 'Pounds = clean barrels × 42 × PPA',
      steps: [
        { label: 'Step 1 — Clean gallons', detail: '1,800 × 42 = 75,600 gal.' },
        { label: 'Step 2 — Pounds', detail: '75,600 × 1.5 = 113,400 lb.' }
      ],
      answer: '113,400 lb of proppant',
    },
    {
      id: 'prop-g-mesh',
      title: 'Which sand is finer?',
      scenario: 'The ticket lists a proppant-free pad, then 100 mesh, then 40/70. Which sand is finer, and which one goes first?',
      formula: 'A higher mesh number means a smaller opening and finer sand.',
      steps: [
        { label: 'Step 1 — Compare', detail: '100 mesh is finer than 40/70. 40/70 is finer than 20/40.' },
        { label: 'Step 2 — Why it matters', detail: 'Finer sand is easier to carry in thin fluid. Confirm the mesh on the ticket before the sand goes to the blender.' }
      ],
      answer: '100 mesh is finer, and it goes ahead of 40/70. The pad itself carries no proppant.',
    },
    {
      id: "prop-g-pounds2",
      title: "Sand pounds at 2.0 PPA",
      scenario: "A stage is 900 bbl of clean fluid at 2.0 PPA. How many pounds of sand?",
      formula: "Pounds = clean barrels times 42 times PPA.",
      steps: [
        { label: "Step 1 — Gallons", detail: "900 times 42 = 37,800 gal." },
        { label: "Step 2 — Pounds", detail: "37,800 times 2.0 = 75,600 lb." }
      ],
      answer: "75,600 lb of proppant",
    }
  ],
  troubleshooting: [
    {
      see: 'Visible dust at the sand belt or blender hopper',
      cause: 'Open transfer points, wind, or a missing dust control',
      action: 'Stay upwind, keep people out of the dust, and tell the supervisor.',
    },
    {
      see: 'Wrong sand on the ticket versus the box',
      cause: 'A delivery mix-up or a leftover load',
      action: 'Stop and confirm mesh and type before the sand goes to the blender.',
    },
    {
      see: 'Wet or frozen sand bridging in the hopper',
      cause: 'Moisture, ice, or a rat-hole in the sand',
      action: 'Do not climb into a sand bin. Report the bridge and follow the SOP.',
    }
  ],
  safety: [
    {
      tone: 'red',
      title: 'Silica dust',
      body: 'Respirable crystalline silica causes silicosis, lung cancer, and other disease. Use the engineering controls on the exposure plan. Wear the required respirator. Do not dry-sweep sand dust.',
    },
    {
      tone: 'amber',
      title: 'Sand equipment',
      body: 'Stay clear of belts, screws, and dump hatches. Never enter a sand mover or bin.',
    }
  ],
  sections: [
    {
      "id": "proppants-green-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Without proppant, many fractures close and lose flow capacity. The proppant pack is the highway from the rock to the wellbore."
        }
      ]
    },
    {
      "id": "proppants-green-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Sand is the most common proppant on US land jobs. Regional sand and finer mesh sizes such as 40/70 and 100 mesh are widely used, especially with slickwater. Northern white sand is still used where the design calls for it."
        },
        {
          "type": "p",
          "text": "Resin-coated sand has a coating that can help the grains stick or resist crush. Ceramic proppant is manufactured and is used where stress is high."
        },
        {
          "type": "p",
          "text": "Worked example, Sand pounds for a constant cut. A stage is 1,800 bbl of clean fluid at 1.5 lb of sand per gallon of clean fluid. How many pounds of sand?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Pounds = clean barrels × 42 × PPA"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Clean gallons: 1,800 × 42 = 75,600 gal. Step 2 — Pounds: 75,600 × 1.5 = 113,400 lb."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 113,400 lb of proppant. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "proppants-green-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Mesh numbers describe grain size. 20/40 is coarser than 40/70. Finer sand is easier to carry in thin fluid and can enter narrower cracks."
        },
        {
          "type": "p",
          "text": "Sand arrives by truck and is moved with sand screws, belts, or boxes into the blender. Stay clear of belts, augers, and dump points."
        }
      ]
    },
    {
      "id": "proppants-green-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1: Visible dust at the sand belt or blender hopper. A likely cause is open transfer points, wind, or a missing dust control. The action is stay upwind, keep people out of the dust, and tell the supervisor."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Wrong sand on the ticket versus the box. A likely cause is a delivery mix-up or a leftover load. The action is stop and confirm mesh and type before the sand goes to the blender."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Wet or frozen sand bridging in the hopper. A likely cause is moisture, ice, or a rat-hole in the sand. The action is do not climb into a sand bin. Report the bridge and follow the SOP."
        },
        {
          "type": "p",
          "text": "OSHA’s respirable crystalline silica limit is 50 µg/m³ as an 8-hour average, with an action level of 25 µg/m³. Dust from sand movers, belts, and blender hoppers is the usual source."
        }
      ]
    },
    {
      "id": "proppants-green-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example, Which sand is finer?. The ticket lists a proppant-free pad, then 100 mesh, then 40/70. Which sand is finer, and which one goes first?"
        },
        {
          "type": "p",
          "text": "The relationship used is: A higher mesh number means a smaller opening and finer sand."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Compare: 100 mesh is finer than 40/70. 40/70 is finer than 20/40. Step 2 — Why it matters: Finer sand is easier to carry in thin fluid. Confirm the mesh on the ticket before the sand goes to the blender."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 100 mesh is finer, and it goes ahead of 40/70. The pad itself carries no proppant.. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Sand pounds at 2.0 PPA. A stage is 900 bbl of clean fluid at 2.0 PPA. How many pounds of sand?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Pounds = clean barrels times 42 times PPA."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Gallons: 900 times 42 = 37,800 gal. Step 2 — Pounds: 37,800 times 2.0 = 75,600 lb."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 75,600 lb of proppant. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "proppants-green-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Silica dust: Respirable crystalline silica causes silicosis, lung cancer, and other disease. Use the engineering controls on the exposure plan. Wear the required respirator. Do not dry-sweep sand dust."
        },
        {
          "type": "p",
          "text": "Safety check, Sand equipment: Stay clear of belts, screws, and dump hatches. Never enter a sand mover or bin."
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
      "id": "proppants-green-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A proppant call names mesh, sand rate, and dust controls. On the handoff, the next hand hears which silo is feeding and whether the pad is still clean."
        }
      ]
    },
    {
      "id": "proppants-green-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "Without proppant, many fractures close and lose flow capacity. The sand pack is the path from the rock back to the wellbore."
        },
        {
          "type": "p",
          "text": "Sand is the most common proppant on US land jobs. Finer mesh sizes such as 40/70 and 100 mesh are widely used with slickwater. Ceramic is used where stress is high."
        },
        {
          "type": "p",
          "text": "The pad is proppant-free. Sand does not go in the pad. When both meshes are used, 100 mesh goes ahead of 40/70."
        },
        {
          "type": "p",
          "text": "Mesh numbers describe grain size. 20/40 is coarser than 40/70. Finer sand is easier to carry in thin fluid and can enter narrower cracks."
        },
        {
          "type": "p",
          "text": "Sand arrives by truck and moves with screws, belts, or boxes into the blender. Stay clear of belts, augers, and dump points."
        },
        {
          "type": "p",
          "text": "Respirable crystalline silica causes silicosis, lung cancer, and other disease. Use the engineering controls on the exposure plan. Wear the respirator the plan requires."
        },
        {
          "type": "p",
          "text": "A sand ticket names mesh, tons, and sometimes coating. If the truck ticket and the design disagree, stop and call. Do not dump the wrong mesh into the first silo."
        },
        {
          "type": "p",
          "text": "Wet sand bridges and changes screw output. Report moisture and clumps. Do not hide a wet load by raising auger speed without a calibration check."
        },
        {
          "type": "p",
          "text": "Dust is highest at transfer points. Keep water sprays, enclosures, and housekeeping working while sand is moving."
        },
        {
          "type": "p",
          "text": "Do not stand under a sand can or a belt discharge. A plug that lets go drops a load, and the dust cloud is part of the same hazard."
        },
        {
          "type": "p",
          "text": "If the blender loses sand rate, call it before the density falls off the design. A late sand call leaves a clean slug in the fracture."
        },
        {
          "type": "p",
          "text": "After the stage, record tons delivered, mesh, and any rejected load. The design sand and the actual sand have to be compared while the tickets are still on location."
        },
        {
          "type": "p",
          "text": "The constant-cut example needs 113,400 pounds of proppant. That is clean barrels times 42 times the PPA on the ticket."
        },
        {
          "type": "p",
          "text": "Without proppant, many fractures close and lose flow capacity. The proppant pack is the path from the rock to the wellbore."
        },
        {
          "type": "p",
          "text": "The pad is proppant-free. When both are used, 100 mesh goes ahead of 40/70."
        },
        {
          "type": "p",
          "text": "20/40 is coarser than 40/70. Finer sand is easier to carry in thin fluid and can enter narrower cracks."
        },
        {
          "type": "p",
          "text": "Stay clear of belts, augers, and dump points. Sand arrives by truck and is moved into the blender."
        },
        {
          "type": "p",
          "text": "Respirable crystalline silica causes silicosis, lung cancer, and other disease. Use the engineering controls on the exposure plan."
        },
        {
          "type": "p",
          "text": "If the truck ticket and the design mesh disagree, stop and call. Do not dump the wrong mesh into the first silo."
        },
        {
          "type": "p",
          "text": "Wet sand bridges and changes screw output. Report moisture. Do not hide a wet load by raising auger speed without a calibration check."
        },
        {
          "type": "p",
          "text": "Dust is highest at transfer points. Keep sprays, enclosures, and housekeeping working while sand is moving."
        },
        {
          "type": "p",
          "text": "If the blender loses sand rate, call it before the density falls off the design."
        },
        {
          "type": "p",
          "text": "Check the mesh on the ticket against the design before the truck is unloaded."
        },
        {
          "type": "p",
          "text": "The pad stays clean. If sand shows up in the pad, stop and call."
        },
        {
          "type": "p",
          "text": "When 100 mesh and 40/70 are both on the schedule, 100 mesh goes first."
        },
        {
          "type": "p",
          "text": "Stay out from under belts and dump points. Dust and falling sand are both hazards."
        },
        {
          "type": "p",
          "text": "Wet sand is reported. It changes how the screws feed."
        },
        {
          "type": "p",
          "text": "If dust controls are down, sand transfer stops until the exposure plan is back in place."
        },
        {
          "type": "p",
          "text": "Do not mix leftover sand from a different mesh into the silo that is feeding the stage."
        },
        {
          "type": "p",
          "text": "Call a sand-rate loss as soon as density falls. A late call leaves clean fluid in the fracture."
        },
        {
          "type": "p",
          "text": "Keep walkways clear of spilled sand. Wet sand is a slip."
        },
        {
          "type": "p",
          "text": "After the stage, match tons delivered to the tickets before the trucks leave."
        },
        {
          "type": "p",
          "text": "Match truck mesh to the design before unloading."
        },
        {
          "type": "p",
          "text": "Stop if sand shows up in the pad."
        },
        {
          "type": "p",
          "text": "Pump 100 mesh ahead of 40/70 when both are scheduled."
        },
        {
          "type": "p",
          "text": "Stay out from under belts and dump points."
        },
        {
          "type": "p",
          "text": "Report wet sand before the screws are recalibrated by guess."
        },
        {
          "type": "p",
          "text": "Stop sand transfer if dust controls are down."
        },
        {
          "type": "p",
          "text": "Do not mix a different mesh into the feeding silo."
        },
        {
          "type": "p",
          "text": "Call density loss as soon as sand rate falls."
        },
        {
          "type": "p",
          "text": "Clear spilled sand from walkways."
        },
        {
          "type": "p",
          "text": "Match delivered tons to tickets before trucks leave."
        },
        {
          "type": "p",
          "text": "Keep the silica plan in force for the whole transfer, not only the first truck."
        },
        {
          "type": "p",
          "text": "A wrong mesh in the first silo contaminates the start of the sand schedule."
        },
        {
          "type": "p",
          "text": "Before the first truck is unloaded, read the mesh on the ticket and compare it with the design. A wrong mesh at the start of the job contaminates the silo."
        },
        {
          "type": "p",
          "text": "During the pad, watch for sand in the fluid. The pad is supposed to be clean. Sand in the pad is a stop-and-call event."
        },
        {
          "type": "p",
          "text": "When the schedule changes from 100 mesh to 40/70, confirm the screws and the silo actually changed. A leftover heel of fine sand is not the next mesh."
        },
        {
          "type": "p",
          "text": "While sand is moving, keep dust controls running and keep people clear of dump points. The exposure does not wait for a convenient break."
        },
        {
          "type": "p",
          "text": "If density falls, call sand rate, clean rate, and screw speed together. One of those three usually explains the miss."
        },
        {
          "type": "p",
          "text": "At the end of the stage, match tons, mesh, and rejected loads to the tickets before the trucks leave the location."
        },
        {
          "type": "p",
          "text": "Wet sand gets reported before anyone raises auger speed. Moisture changes feed rate, and a guessed RPM hides the miss until the densometer moves."
        },
        {
          "type": "p",
          "text": "Before unloading, match mesh, ticket, and silo. A wrong first load is hard to remove once sand is in the system."
        },
        {
          "type": "p",
          "text": "During the pad, if any sand shows in the clean fluid, stop and call. The pad is the clean stage that opens the fracture."
        },
        {
          "type": "p",
          "text": "When mesh changes, confirm the silo and the screws changed with it. The schedule is not followed if the old mesh is still feeding."
        },
        {
          "type": "p",
          "text": "If dust controls stop, stop the sand transfer. Silica exposure is not paused because the stage is behind."
        },
        {
          "type": "p",
          "text": "At the end of the job, keep the sand tickets with the log until tons and mesh have been reviewed."
        },
        {
          "type": "p",
          "text": "Match mesh, ticket, and silo before the first truck is unloaded. A wrong first load is hard to remove once it is in the system."
        },
        {
          "type": "p",
          "text": "If sand shows in the pad, stop and call. The pad is the clean fluid that opens the fracture."
        },
        {
          "type": "p",
          "text": "If dust controls stop, stop the sand transfer until the exposure plan is back in place."
        },
        {
          "type": "p",
          "text": "Keep sand tickets with the log until tons and mesh have been reviewed."
        },
        {
          "type": "p",
          "text": "If the mesh on the truck ticket does not match the design, do not unload that truck into the feeding silo. Call the supervisor and keep the ticket with the stage log."
        },
        {
          "type": "p",
          "text": "A clean pad, the scheduled mesh order, and working dust controls are checked again at the sand start, not only at the morning meeting."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "What happens to many fractures if no proppant is placed?",
      "answer": "They close and lose flow capacity. The proppant pack is the path from the rock to the wellbore."
    },
    {
      "question": "The pad is pumping. Is that when 100 mesh or 40/70 goes in the hole?",
      "answer": "No. The pad is proppant-free. When both meshes are used, 100 mesh goes ahead of 40/70."
    },
    {
      "question": "Which is coarser, 20/40 or 40/70, and why does finer sand show up on slickwater jobs?",
      "answer": "20/40 is coarser. Finer sand is easier to carry in thin fluid and can enter narrower cracks."
    },
    {
      "question": "Where do you stand while sand is moving on belts, augers, or dump points?",
      "answer": "Clear of that equipment. Sand arrives by truck and is moved with sand screws, belts, or boxes into the blender."
    },
    {
      "question": "What disease does respirable crystalline silica cause, and what controls come first?",
      "answer": "Silicosis, lung cancer, and other disease. Use the engineering controls on the exposure plan, then the respirator the plan requires."
    },
    {
      "question": "How many pounds of proppant does the constant-cut green-hand example need?",
      "answer": "113,400 lb."
    }
  ],
  calculatorLinks: [
    { label: 'Sand needed', tab: 'sand', toolId: 'sand__sand-needed-clean-volume' },
    { label: 'Open Sand calculators', tab: 'sand' }
  ],
  keywords: 'proppant green hat sand mesh ceramic resin silica dust 100 mesh regional',
};

export const PROPPANTS_EXPERIENCED: FieldBulletin = {
  id: 'proppants-experienced',
  section: 'proppants',
  level: 'experienced',
  topic: 'proppants',
  sectionLabel: 'Proppants',
  title: 'Proppant QC and Delivery',
  subtitle: 'Sampling, mesh checks, slurry yield, and sand-system inspection',
  readMinutes: 6,
  accent: '#92400e',
  accentSoft: '#fef3c7',
  tldr: [
    'Current proppant tests follow API Standard 19C, which replaced the older API RP 56 / 58 / 60 practices.',
    'Sample from a flowing stream, not from the top of a pile.',
    'If design sand and actual sand disagree, fix the delivery calibration before the next stage.'
  ],
  concepts: [
    'API Standard 19C (aligned with ISO 13503-2) is the current measurement standard for frac and gravel-pack proppants. It covers sieve analysis, shape, acid solubility, turbidity, density, crush, and loss on ignition for resin-coated products.',
    'A useful field check is still mesh, dust, moisture, and whether the load matches the ticket. Lab crush and conductivity numbers belong to the design, not to a guess on location.',
    'Absolute volume factor uses specific gravity. The Sand calculators use AVF = 1 ÷ (SG × 8.33). Slurry yield = 1 + PPA × AVF.',
    'Sand screws, belts, and boxes all have to deliver the pounds the blender is calling for. Recalibrate pounds per revolution when sand type or moisture changes.',
    'Finer sand and higher stage volumes mean more dust and more transfer time. Silica controls have to keep up with the sand rate.',
    'Do not mix leftover sand of unknown mesh into a designed stage.'
  ],
  examples: [
    {
      id: 'prop-e-yield',
      title: 'Slurry yield at 2.0 PPA',
      scenario: 'Natural sand SG is 2.65. Concentration is 2.0 PPA. Find AVF and yield with 8.33 lb/gal water.',
      formula: 'AVF = 1 ÷ (SG × 8.33). Yield = PPA × AVF + 1.',
      steps: [
        { label: 'Step 1 — AVF', detail: '2.65 × 8.33 = 22.0745. AVF = 0.045301 gal/lb.' },
        { label: 'Step 2 — Yield', detail: '2.0 × 0.045301 + 1 = 1.090602.' }
      ],
      answer: 'AVF 0.0453 gal/lb; yield 1.091 gal slurry per gal clean',
    },
    {
      id: 'prop-e-rate',
      title: 'Clean rate from slurry at 2.0 PPA',
      scenario: 'Slurry rate is 80 BPM on the same 2.0 PPA sand. Find clean rate.',
      formula: 'Clean rate = slurry rate ÷ yield',
      steps: [
        { label: 'Step 1 — Yield', detail: 'Yield = 1.090602 from the previous example.' },
        { label: 'Step 2 — Clean rate', detail: '80 ÷ 1.090602 = 73.35 BPM.' }
      ],
      answer: '73.35 BPM clean at 80 BPM slurry and 2.0 PPA',
    },
    {
      id: 'prop-e-ppr',
      title: 'Screw RPM for a 1.25 PPA cut',
      scenario: 'Clean rate is 70 BPM, PPA is 1.25, and the screw is calibrated at 38 lb/rev.',
      formula: 'RPM = (BPM × 42 × PPA) ÷ lb/rev',
      steps: [
        { label: 'Step 1 — lb/min', detail: '70 × 42 × 1.25 = 3,675 lb/min.' },
        { label: 'Step 2 — RPM', detail: '3,675 ÷ 38 = 96.71 RPM.' }
      ],
      answer: '96.7 RPM total screw speed',
    }
  ],
  troubleshooting: [
    {
      see: 'Sieve sample looks dusty or off-mesh',
      cause: 'Poor sample, crushed sand, or the wrong load',
      action: 'Resample from a flowing stream and hold the load until QC clears it.',
    },
    {
      see: 'Densometer PPA lags the screw command',
      cause: 'Calibration drift, bridging, or wet sand',
      action: 'Check the tub and the lb/rev. Do not just raise RPM into a bridge.',
    },
    {
      see: 'Stage sand long versus design',
      cause: 'PPR error, a late cut, or sand left in the wellbore',
      action: 'Reconcile pounds, then correct calibration only if the screws over-delivered.',
    }
  ],
  safety: [
    {
      tone: 'red',
      title: 'Silica exposure plan',
      body: 'Engineering controls are required to keep exposures at or below the PEL where feasible. Respirators supplement those controls. Follow the written silica plan.',
    },
    {
      tone: 'amber',
      title: 'Sample from a flowing stream',
      body: 'A scoop from the top of a pile is not a representative sample. Use the sampling method in the QC procedure.',
    }
  ],
  sections: [
    {
      "id": "proppants-experienced-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "API Standard 19C (aligned with ISO 13503-2) is the current measurement standard for frac and gravel-pack proppants. It covers sieve analysis, shape, acid solubility, turbidity, density, crush, and loss on ignition for resin-coated products."
        },
        {
          "type": "p",
          "text": "Sand only helps if it stays in a pack the well can flow through. A schedule that jumps to a high concentration before the fracture has width is a common way to screen out."
        }
      ]
    },
    {
      "id": "proppants-experienced-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "A useful field check is still mesh, dust, moisture, and whether the load matches the ticket. Lab crush and conductivity numbers belong to the design, not to a guess on location."
        },
        {
          "type": "p",
          "text": "Absolute volume factor uses specific gravity. The Sand calculators use AVF = 1 ÷ (SG × 8.33). Slurry yield = 1 + PPA × AVF."
        },
        {
          "type": "p",
          "text": "Worked example, Slurry yield at 2.0 PPA. Natural sand SG is 2.65. Concentration is 2.0 PPA. Find AVF and yield with 8.33 lb/gal water."
        },
        {
          "type": "p",
          "text": "The relationship used is: AVF = 1 ÷ (SG × 8.33). Yield = PPA × AVF + 1."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — AVF: 2.65 × 8.33 = 22.0745. AVF = 0.045301 gal/lb. Step 2 — Yield: 2.0 × 0.045301 + 1 = 1.090602."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: AVF 0.0453 gal/lb; yield 1.091 gal slurry per gal clean. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "proppants-experienced-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Sand screws, belts, and boxes all have to deliver the pounds the blender is calling for. Recalibrate pounds per revolution when sand type or moisture changes."
        },
        {
          "type": "p",
          "text": "Finer sand and higher stage volumes mean more dust and more transfer time. Silica controls have to keep up with the sand rate."
        }
      ]
    },
    {
      "id": "proppants-experienced-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1: Sieve sample looks dusty or off-mesh. A likely cause is poor sample, crushed sand, or the wrong load. The action is resample from a flowing stream and hold the load until QC clears it."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Densometer PPA lags the screw command. A likely cause is calibration drift, bridging, or wet sand. The action is check the tub and the lb/rev. Do not just raise RPM into a bridge."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Stage sand long versus design. A likely cause is pPR error, a late cut, or sand left in the wellbore. The action is reconcile pounds, then correct calibration only if the screws over-delivered."
        },
        {
          "type": "p",
          "text": "Do not mix leftover sand of unknown mesh into a designed stage."
        }
      ]
    },
    {
      "id": "proppants-experienced-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example, Clean rate from slurry at 2.0 PPA. Slurry rate is 80 BPM on the same 2.0 PPA sand. Find clean rate."
        },
        {
          "type": "p",
          "text": "The relationship used is: Clean rate = slurry rate ÷ yield"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Yield: Yield = 1.090602 from the previous example. Step 2 — Clean rate: 80 ÷ 1.090602 = 73.35 BPM."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 73.35 BPM clean at 80 BPM slurry and 2.0 PPA. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Screw RPM for a 1.25 PPA cut. Clean rate is 70 BPM, PPA is 1.25, and the screw is calibrated at 38 lb/rev."
        },
        {
          "type": "p",
          "text": "The relationship used is: RPM = (BPM × 42 × PPA) ÷ lb/rev"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — lb/min: 70 × 42 × 1.25 = 3,675 lb/min. Step 2 — RPM: 3,675 ÷ 38 = 96.71 RPM."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 96.7 RPM total screw speed. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "proppants-experienced-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Silica exposure plan: Engineering controls are required to keep exposures at or below the PEL where feasible. Respirators supplement those controls. Follow the written silica plan."
        },
        {
          "type": "p",
          "text": "Safety check, Sample from a flowing stream: A scoop from the top of a pile is not a representative sample. Use the sampling method in the QC procedure."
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
      "id": "proppants-experienced-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A proppant-QC call names mesh, moisture, and pounds per revolution. On the handoff, the next hand hears any rejected load and the last calibration."
        }
      ]
    },
    {
      "id": "proppants-experienced-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "API Standard 19C is the current measurement standard for frac and gravel-pack proppants. It covers sieve analysis, shape, acid solubility, turbidity, density, and crush."
        },
        {
          "type": "p",
          "text": "On location, still check mesh, dust, moisture, and whether the load matches the ticket. Lab crush and conductivity numbers belong to the design."
        },
        {
          "type": "p",
          "text": "Absolute volume factor uses specific gravity. The Sand calculators use AVF equal to 1 divided by specific gravity times 8.33. Slurry yield is 1 plus PPA times AVF."
        },
        {
          "type": "p",
          "text": "Sand screws, belts, and boxes have to deliver the pounds the blender is calling for. Recalibrate pounds per revolution when sand type or moisture changes."
        },
        {
          "type": "p",
          "text": "Finer sand and higher stage volumes mean more dust and more transfer time. Silica controls have to keep up with the sand rate."
        },
        {
          "type": "p",
          "text": "Engineering controls are required to keep exposures at or below the PEL where feasible. Respirators supplement those controls. They do not replace them."
        },
        {
          "type": "p",
          "text": "A sieve check that shows the wrong mesh is a load rejection, not a blender adjustment. The fracture design assumed a grain size."
        },
        {
          "type": "p",
          "text": "Acid solubility matters when the sand will see acid later, or when the rock and the sand are both being treated. A high-solubility sand can lose strength."
        },
        {
          "type": "p",
          "text": "Turbidity and dust are not the same complaint. Dust is an exposure and a handling problem. High fines also hurt pack conductivity."
        },
        {
          "type": "p",
          "text": "If two sand types are on location, keep them in separate equipment paths. A 100 mesh heel left in a 40/70 screw shows up as a density and placement miss."
        },
        {
          "type": "p",
          "text": "Record the calibration pounds per revolution at the start of the stage and after any sand change. A mid-stage moisture change can move delivered sand without a blender alarm."
        },
        {
          "type": "p",
          "text": "High sand rates wear iron and raise dust. Match hose, iron inspection, and silica controls to the tons actually being moved."
        },
        {
          "type": "p",
          "text": "At 2.0 PPA the example absolute volume factor is 0.0453 gallons per pound and the yield is 1.091 gallons of slurry per gallon of clean fluid."
        },
        {
          "type": "p",
          "text": "API Standard 19C is the current measurement standard for frac and gravel-pack proppants."
        },
        {
          "type": "p",
          "text": "On location, check mesh, dust, moisture, and whether the load matches the ticket. Lab crush numbers belong to the design."
        },
        {
          "type": "p",
          "text": "Recalibrate pounds per revolution when sand type or moisture changes."
        },
        {
          "type": "p",
          "text": "Engineering controls come first. Respirators supplement those controls."
        },
        {
          "type": "p",
          "text": "A sieve check that shows the wrong mesh is a load rejection, not a blender adjustment."
        },
        {
          "type": "p",
          "text": "Keep 100 mesh and 40/70 in separate equipment paths. A leftover heel of the wrong mesh shows up as a placement miss."
        },
        {
          "type": "p",
          "text": "High sand rates wear iron and raise dust. Match inspections and silica controls to the tons being moved."
        },
        {
          "type": "p",
          "text": "Acid solubility matters when the sand will see acid later. A high-solubility sand can lose strength."
        },
        {
          "type": "p",
          "text": "Record the screw calibration at the start of the stage and after any sand change."
        },
        {
          "type": "p",
          "text": "Fines hurt pack conductivity and also raise dust. A dirty load is both a quality problem and an exposure problem."
        },
        {
          "type": "p",
          "text": "If delivered tons and design tons disagree, find whether the miss is clean volume, PPA, or screw calibration before the next stage."
        },
        {
          "type": "p",
          "text": "Reject a load that fails mesh, moisture, or ticket match. Do not blend a bad load into a good silo to save time."
        },
        {
          "type": "p",
          "text": "Recalibrate screws when the sand changes from dry to wet or from one mesh to another."
        },
        {
          "type": "p",
          "text": "API Standard 19C is the lab measurement standard. The location check is still mesh, dust, moisture, and ticket match."
        },
        {
          "type": "p",
          "text": "Keep silica controls matched to the transfer rate. A higher sand rate is a higher dust rate."
        },
        {
          "type": "p",
          "text": "Fines and dust are recorded. A dirty load hurts the pack and the crew."
        },
        {
          "type": "p",
          "text": "If two meshes are on location, mark the screws and the silos. A crossed feed is a design miss."
        },
        {
          "type": "p",
          "text": "Acid solubility and crush numbers come from the design package, not from a guess at the sand pile."
        },
        {
          "type": "p",
          "text": "Record delivered tons by mesh. A stage that used the right total tons of the wrong mesh is not on design."
        },
        {
          "type": "p",
          "text": "Inspect iron after high-sand stages. Erosion follows the sand, not only the pressure."
        },
        {
          "type": "p",
          "text": "If the densometer and the screw totals disagree, stop and find which measurement is wrong."
        },
        {
          "type": "p",
          "text": "Reject a load that fails mesh, moisture, or ticket match."
        },
        {
          "type": "p",
          "text": "Recalibrate when sand goes from dry to wet or from one mesh to another."
        },
        {
          "type": "p",
          "text": "Use API Standard 19C for lab measurements and the location check for mesh, dust, moisture, and ticket match."
        },
        {
          "type": "p",
          "text": "Raise silica controls when the sand transfer rate rises."
        },
        {
          "type": "p",
          "text": "Record fines and dust. A dirty load hurts the pack and the crew."
        },
        {
          "type": "p",
          "text": "Mark silos and screws when two meshes are on location."
        },
        {
          "type": "p",
          "text": "Take crush and solubility numbers from the design package."
        },
        {
          "type": "p",
          "text": "Record delivered tons by mesh, not only the total tons."
        },
        {
          "type": "p",
          "text": "Inspect iron after high-sand stages."
        },
        {
          "type": "p",
          "text": "If densometer and screw totals disagree, find which measurement is wrong."
        },
        {
          "type": "p",
          "text": "Do not blend a rejected load into a good silo."
        },
        {
          "type": "p",
          "text": "A mid-stage moisture change needs a new pounds-per-revolution check."
        },
        {
          "type": "p",
          "text": "Reject the load if mesh, moisture, or the ticket does not match. Do not blend a bad load into a good silo to keep the stage moving."
        },
        {
          "type": "p",
          "text": "When sand changes from dry to wet, or from one mesh to another, recalibrate pounds per revolution before the blender is asked to hold PPA."
        },
        {
          "type": "p",
          "text": "Use the location checks during the job and leave crush and conductivity to the design package. A bottle of sand on the hood is not a lab test."
        },
        {
          "type": "p",
          "text": "If two meshes are on location, mark every silo and every screw. A crossed feed puts the wrong grain size in the fracture."
        },
        {
          "type": "p",
          "text": "Record tons by mesh. A stage can hit the total tonnage and still miss the design if the mesh order was wrong."
        },
        {
          "type": "p",
          "text": "After a high-sand stage, inspect turns and iron for wash. Sand volume and erosion travel together."
        },
        {
          "type": "p",
          "text": "If the densometer and the screw totals disagree, stop and find the bad measurement before the next ramp step."
        },
        {
          "type": "p",
          "text": "Before the stage, confirm the screw calibration matches the sand that is actually in the silo, including moisture."
        },
        {
          "type": "p",
          "text": "If a load is rejected, keep it out of the feeding silo and write the reason on the ticket."
        },
        {
          "type": "p",
          "text": "During the ramp, compare densometer, screw totals, and design PPA. A miss in one of those three is found before the next step."
        },
        {
          "type": "p",
          "text": "After the stage, record tons by mesh and any iron wash. The next stage starts from that inspection."
        },
        {
          "type": "p",
          "text": "If two meshes were on location, confirm the leftover sand is still labeled. Unlabeled leftover sand is not used on the next well."
        },
        {
          "type": "p",
          "text": "Confirm screw calibration matches the sand in the silo, including moisture, before the stage starts."
        },
        {
          "type": "p",
          "text": "Keep a rejected load out of the feeding silo and write the reason on the ticket."
        },
        {
          "type": "p",
          "text": "Compare densometer, screw totals, and design PPA during the ramp, and stop if those three disagree."
        },
        {
          "type": "p",
          "text": "Record tons by mesh and any iron wash before the next stage uses the same equipment."
        },
        {
          "type": "p",
          "text": "If moisture or mesh changes during the stage, stop and recalibrate pounds per revolution before the blender is asked to hold the next PPA step."
        },
        {
          "type": "p",
          "text": "Write rejected loads, tons by mesh, and any iron wash on the stage log before the equipment is released to the next well."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "Which measurement standard does this handbook use for frac and gravel-pack proppants?",
      "answer": "API Standard 19C. It covers sieve analysis, shape, acid solubility, turbidity, density, and crush."
    },
    {
      "question": "What can you still check on location even when lab crush numbers belong to the design?",
      "answer": "Mesh, dust, moisture, and whether the load matches the ticket."
    },
    {
      "question": "Sand type or moisture changes. What delivery number do you recalibrate?",
      "answer": "Pounds per revolution on the screws, belts, or boxes. They have to deliver the pounds the blender is calling for."
    },
    {
      "question": "Finer sand and higher stage volumes raise which exposure, and what has to keep up?",
      "answer": "Dust and transfer time. Silica controls have to keep up with the sand rate."
    },
    {
      "question": "Respirators are available. Do they replace engineering controls?",
      "answer": "No. Engineering controls are required to keep exposures at or below the PEL where feasible. Respirators supplement those controls."
    },
    {
      "question": "What AVF and slurry yield does the 2.0 PPA example produce?",
      "answer": "AVF 0.0453 gal/lb, and yield 1.091 gallons of slurry per gallon of clean fluid."
    }
  ],
  calculatorLinks: [
    { label: 'AVF / yield', tab: 'sand', toolId: 'sand__avf-cfr-yield-slurry-density' },
    { label: 'PPR recalibration', tab: 'sand', toolId: 'sand__ppr-recalibration-post-stage-adjustment' },
    { label: 'Open Sand calculators', tab: 'sand' }
  ],
  keywords: 'proppant experienced api 19c sieve qc ppr belt box sand yield slurry silica',
};

export const PROPPANTS_SEASONED: FieldBulletin = {
  id: 'proppants-seasoned',
  section: 'proppants',
  level: 'seasoned',
  topic: 'proppants',
  sectionLabel: 'Proppants',
  title: 'Proppant Conductivity and Pack Damage',
  subtitle: 'Stress, embedment, crush, fines, gel residue, and mesh selection',
  readMinutes: 7,
  accent: '#92400e',
  accentSoft: '#fef3c7',
  tldr: [
    'Fracture flow capacity is pack permeability times propped width. Stress, crush, and embedment all cut that product.',
    'Fines, unbroken gel, and filter cake can destroy conductivity even when the sand itself is strong enough.',
    'Mesh and type are design choices: finer sand carries farther in thin fluid; coarser or stronger proppant holds conductivity at higher stress.'
  ],
  concepts: [
    'Conductivity (md-ft) is the pack’s ability to flow fluid. Lab tests at closure stress are the comparison tool. A sand that looks clean in a bottle can still crush or embed downhole.',
    'If the rock is soft and the grain is strong, grains embed and the fracture loses width. If the rock is hard and stress is high, grains crush and fines fill the pack.',
    'A partial monolayer can lose almost all conductivity if grains embed. A multilayer pack loses the outer layer to embedment and keeps a thinner effective width.',
    'Formation fines and crushed proppant plug pore throats. Unbroken gel and polymer residue can cut retained conductivity sharply. Breaker performance is part of proppant performance.',
    '100 mesh and regional sands are common in slickwater designs because they travel farther and cost less to deliver. They usually show lower lab conductivity than coarser northern white at the same stress. The design has to accept that tradeoff.',
    'High proppant volumes and concentrations on modern pads raise both conductivity opportunity and silica and logistics risk. Delivery method (screws, belts, boxes) has to match the rate.',
    'Resin coating can reduce flowback and change pack strength. It is not a substitute for matching stress and conductivity.'
  ],
  examples: [
    {
      id: 'prop-s-width',
      title: 'Flow capacity from permeability and width',
      scenario:
        'A lab reports 80 darcies pack permeability. Propped width is 0.20 in. Find conductivity in md-ft. Convert width to feet first.',
      formula: 'Conductivity (md-ft) = permeability (md) × width (ft). 1 darcy = 1,000 md.',
      steps: [
        { label: 'Step 1 — Permeability', detail: '80 darcies = 80,000 md.' },
        { label: 'Step 2 — Width', detail: '0.20 in ÷ 12 = 0.01667 ft.' },
        { label: 'Step 3 — Conductivity', detail: '80,000 × 0.01667 = 1,333 md-ft.' }
      ],
      answer: 'About 1,333 md-ft',
    },
    {
      id: 'prop-s-embed',
      title: 'Width left after embedment',
      scenario:
        'A multilayer pack is 0.24 in wide. Closure embeds 0.03 in into each face. What effective width remains?',
      formula: 'Effective width = original width − embedment on both faces',
      steps: [
        { label: 'Step 1 — Total embedment', detail: '0.03 × 2 = 0.06 in.' },
        { label: 'Step 2 — Remaining width', detail: '0.24 − 0.06 = 0.18 in.' }
      ],
      answer: '0.18 in effective width after embedment',
    },
    {
      id: 'prop-s-residue',
      title: 'Conductivity left after gel damage',
      scenario:
        'Undamaged conductivity is 1,200 md-ft. Gel residue leaves 35% of that conductivity. What remains?',
      formula: 'Retained = undamaged × retained fraction',
      steps: [
        { label: 'Step 1 — Multiply', detail: '1,200 × 0.35 = 420 md-ft.' },
        { label: 'Step 2 — What it means', detail: 'The pack lost 780 md-ft even though the sand itself did not change. Breaker and cleanup are part of conductivity.' }
      ],
      answer: '420 md-ft retained if only 35% survives gel damage',
    }
  ],
  troubleshooting: [
    {
      see: 'Good sand QC but poor well cleanup',
      cause: 'Gel residue, unbroken gel, or fines in the pack',
      action: 'Review breaker loading, shut-in, and flowback. Conductivity is not only a crush problem.',
    },
    {
      see: 'Rapid production decline after a high-stress well',
      cause: 'Crush, embedment, or fines plugging',
      action: 'Compare the design stress to the proppant’s tested conductivity, not just to a mesh name.',
    },
    {
      see: 'Screen-out when switching to coarser sand',
      cause: 'Width, rate, or fluid cannot carry the larger grains',
      action: 'Check rate, viscosity, and perforation size before forcing a coarser cut.',
    }
  ],
  safety: [
    {
      tone: 'amber',
      title: 'High sand rates raise dust and line wear',
      body: 'More tons per stage means more transfer dust and more erosion in iron. Keep silica controls and iron inspections matched to the sand volume.',
    },
    {
      tone: 'red',
      title: 'Do not enter sand equipment',
      body: ' Bridging and engulfment kill. Use the SOP for clearing a bin or screw. Never climb in.',
    }
  ],
  sections: [
    {
      "id": "proppants-seasoned-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Conductivity (md-ft) is the pack’s ability to flow fluid. Lab tests at closure stress are the comparison tool. A sand that looks clean in a bottle can still crush or embed downhole."
        },
        {
          "type": "p",
          "text": "The useful result is a conductive path, not merely a crack. Conductivity is pack permeability times propped width. A wide pack of crushed or residue-filled sand can conduct less than a narrower pack of clean, strong proppant."
        }
      ]
    },
    {
      "id": "proppants-seasoned-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "If the rock is soft and the grain is strong, grains embed and the fracture loses width. If the rock is hard and stress is high, grains crush and fines fill the pack."
        },
        {
          "type": "p",
          "text": "A partial monolayer can lose almost all conductivity if grains embed. A multilayer pack loses the outer layer to embedment and keeps a thinner effective width."
        },
        {
          "type": "p",
          "text": "Worked example, Flow capacity from permeability and width. A lab reports 80 darcies pack permeability. Propped width is 0.20 in. Find conductivity in md-ft. Convert width to feet first."
        },
        {
          "type": "p",
          "text": "The relationship used is: Conductivity (md-ft) = permeability (md) × width (ft). 1 darcy = 1,000 md."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Permeability: 80 darcies = 80,000 md. Step 2 — Width: 0.20 in ÷ 12 = 0.01667 ft. Step 3 — Conductivity: 80,000 × 0.01667 = 1,333 md-ft."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: About 1,333 md-ft. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "In a low-permeability reservoir, extra fracture length usually matters more than chasing the highest conductivity. In a higher-permeability reservoir, a short fracture with poor conductivity wastes the job. The design picks that balance. The crew places the sand the design named, at the concentration the design named."
        }
      ]
    },
    {
      "id": "proppants-seasoned-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Formation fines and crushed proppant plug pore throats. Unbroken gel and polymer residue can cut retained conductivity sharply. Breaker performance is part of proppant performance."
        },
        {
          "type": "p",
          "text": "100 mesh and regional sands are common in slickwater designs because they travel farther and cost less to deliver. They usually show lower lab conductivity than coarser northern white at the same stress. The design has to accept that tradeoff."
        },
        {
          "type": "p",
          "text": "A proppant schedule usually starts low and ramps up. Early sand sees the narrow tip. Later sand fills the wider fracture near the well. Jumping to a high concentration before the fracture has width is a common screen-out path."
        }
      ]
    },
    {
      "id": "proppants-seasoned-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1: Good sand QC but poor well cleanup. A likely cause is gel residue, unbroken gel, or fines in the pack. The action is review breaker loading, shut-in, and flowback. Conductivity is not only a crush problem."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Rapid production decline after a high-stress well. A likely cause is crush, embedment, or fines plugging. The action is compare the design stress to the proppant’s tested conductivity, not just to a mesh name."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Screen-out when switching to coarser sand. A likely cause is width, rate, or fluid cannot carry the larger grains. The action is check rate, viscosity, and perforation size before forcing a coarser cut."
        },
        {
          "type": "p",
          "text": "High proppant volumes and concentrations on modern pads raise both conductivity opportunity and silica and logistics risk. Delivery method (screws, belts, boxes) has to match the rate."
        },
        {
          "type": "p",
          "text": "Propped width is less than the hydraulic width at the end of pumping, because leakoff continues and the fracture closes onto the pack. Sand left in the casing is not propped width. The flush has to put the last slurry where the design wants it."
        }
      ]
    },
    {
      "id": "proppants-seasoned-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example, Width left after embedment. A multilayer pack is 0.24 in wide. Closure embeds 0.03 in into each face. What effective width remains?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Effective width = original width − embedment on both faces"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Total embedment: 0.03 × 2 = 0.06 in. Step 2 — Remaining width: 0.24 − 0.06 = 0.18 in."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 0.18 in effective width after embedment. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Conductivity left after gel damage. Undamaged conductivity is 1,200 md-ft. Gel residue leaves 35% of that conductivity. What remains?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Retained = undamaged × retained fraction"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Multiply: 1,200 × 0.35 = 420 md-ft. Step 2 — What it means: The pack lost 780 md-ft even though the sand itself did not change. Breaker and cleanup are part of conductivity."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 420 md-ft retained if only 35% survives gel damage. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Example with new numbers: a design calls for 180,000 lb of 40/70 after a proppant-free pad and a 100-mesh lead stage. If the blender only delivers 150,000 lb before the flush, the missing 30,000 lb is not recovered by pumping the flush faster. Report the short placement."
        }
      ]
    },
    {
      "id": "proppants-seasoned-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, High sand rates raise dust and line wear: More tons per stage means more transfer dust and more erosion in iron. Keep silica controls and iron inspections matched to the sand volume."
        },
        {
          "type": "p",
          "text": "Safety check, Do not enter sand equipment:  Bridging and engulfment kill. Use the SOP for clearing a bin or screw. Never climb in."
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
      "id": "proppants-seasoned-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A seasoned proppant call names mesh order, rate, and any pressure response when sand hits the formation. On the handoff, the next hand hears tons placed and any screen-out or rate drop."
        }
      ]
    },
    {
      "id": "proppants-seasoned-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "Resin coating can reduce flowback and change pack strength. It is not a substitute for matching stress and conductivity."
        },
        {
          "type": "p",
          "text": "Conductivity is the pack’s ability to flow fluid, often compared in millidarcy-feet at closure stress. A sand that looks clean in a bottle can still crush or embed downhole."
        },
        {
          "type": "p",
          "text": "If the rock is soft and the grain is strong, grains embed and the fracture loses width. If the rock is hard and stress is high, grains crush and fines fill the pack."
        },
        {
          "type": "p",
          "text": "A partial monolayer can lose almost all conductivity if grains embed. A multilayer pack loses the outer layer to embedment and keeps a thinner effective width."
        },
        {
          "type": "p",
          "text": "Formation fines and crushed proppant plug pore throats. Unbroken gel and polymer residue can cut retained conductivity. Breaker performance is part of proppant performance."
        },
        {
          "type": "p",
          "text": "100 mesh and regional sands are common in slickwater designs because they travel farther and cost less to deliver. They usually show lower lab conductivity than coarser northern white sand."
        },
        {
          "type": "p",
          "text": "Propped width is less than the hydraulic width during pumping. Leakoff and closure leave the pack thinner than the open fracture. Do not treat a wide hydraulic fracture as a wide propped fracture."
        },
        {
          "type": "p",
          "text": "A proppant schedule still ramps. The pad creates width. Early fine sand can enter narrower parts of the fracture. Later coarser sand builds conductivity near the well if the design calls for it."
        },
        {
          "type": "p",
          "text": "On a multi-stage horizontal, mesh order and rate matter more than a vertical-well schedule copied from an older design. Slickwater carries sand by rate. A rate drop can drop sand out."
        },
        {
          "type": "p",
          "text": "Face damage and unbroken gel can make a well look like a short fracture even when the pack is long. Cleanup and retained conductivity belong in the same review as tons placed."
        },
        {
          "type": "p",
          "text": "High sand rates raise transfer dust and erosion in iron. Keep silica controls and iron inspections matched to the sand volume."
        },
        {
          "type": "p",
          "text": "Closure stress on the pack is not the same as treating pressure. Lab conductivity at a low stress does not describe a deep, high-stress well."
        },
        {
          "type": "p",
          "text": "If offset wells and production both disappoint after a full sand volume, look at cluster efficiency, choked perforations, and pack damage before blaming the mesh alone."
        },
        {
          "type": "p",
          "text": "The flow-capacity example is about 1,333 millidarcy-feet. Conductivity is permeability times width, compared at closure stress."
        },
        {
          "type": "p",
          "text": "Soft rock embeds strong grains. Hard rock at high stress crushes grains and fills the pack with fines."
        },
        {
          "type": "p",
          "text": "A partial monolayer can lose almost all conductivity if grains embed. A multilayer pack can lose the outer layer and keep a thinner width."
        },
        {
          "type": "p",
          "text": "Unbroken gel and polymer residue cut retained conductivity. Breaker performance is part of proppant performance."
        },
        {
          "type": "p",
          "text": "Propped width is less than hydraulic width after leakoff and closure."
        },
        {
          "type": "p",
          "text": "Slickwater carries sand by rate. A rate drop can drop sand out of the fracture and out of the iron."
        },
        {
          "type": "p",
          "text": "100 mesh and regional sands travel farther in slickwater and usually show lower lab conductivity than coarser sand."
        },
        {
          "type": "p",
          "text": "Face damage can make a well look like a short fracture even when the pack is long."
        },
        {
          "type": "p",
          "text": "Closure stress on the pack is not treating pressure. A low-stress lab test does not describe a deep well."
        },
        {
          "type": "p",
          "text": "If production disappoints after a full sand volume, look at cluster efficiency, choked perforations, and pack damage before blaming mesh alone."
        },
        {
          "type": "p",
          "text": "Judge the pack at closure stress, not at the treating pressure on the chart. Conductivity falls as stress rises."
        },
        {
          "type": "p",
          "text": "Embedment and crush are different failures. Soft rock embeds. High stress on hard rock crushes."
        },
        {
          "type": "p",
          "text": "A monolayer design has little spare width. Embedment can take most of the conductivity."
        },
        {
          "type": "p",
          "text": "Gel residue is a proppant problem after the job, even if the sand itself was clean."
        },
        {
          "type": "p",
          "text": "Propped width is the width that remains after closure. Design sand volume against that width, not against the hydraulic width during pumping."
        },
        {
          "type": "p",
          "text": "On slickwater, rate holds the sand up. A rate cut during the sand stages can drop a bank."
        },
        {
          "type": "p",
          "text": "Compare conductivity at closure stress, not at treating pressure."
        },
        {
          "type": "p",
          "text": "Name the failure: embedment in soft rock, crush in hard high-stress rock."
        },
        {
          "type": "p",
          "text": "A monolayer has little spare width if grains embed."
        },
        {
          "type": "p",
          "text": "Gel residue can ruin a clean sand pack after the job."
        },
        {
          "type": "p",
          "text": "Hold rate on slickwater so sand stays suspended."
        },
        {
          "type": "p",
          "text": "In the stage review, compare tons placed, mesh order, and the pressure response when sand reached the formation. Conductivity after closure is a different question from tons on the ticket."
        },
        {
          "type": "p",
          "text": "If the well produces poorly after a full sand volume, look at embedment, crush, residue, and cluster efficiency before the mesh is blamed alone."
        },
        {
          "type": "p",
          "text": "On slickwater, write any rate cut during the sand stages. A rate cut can leave a sand bank that the later flush does not fully recover."
        },
        {
          "type": "p",
          "text": "Propped width after closure is the width that matters for flow. A wide fracture during pumping can still close on a thin pack."
        },
        {
          "type": "p",
          "text": "In the review, separate tons placed from how the pack will flow after closure. Residue, crush, and embedment can cut conductivity even when the ticket tons were met."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "What does conductivity in md-ft describe?",
      "answer": "The pack’s ability to flow fluid. Lab tests at closure stress are the comparison tool. Clean-looking sand can still crush or embed downhole."
    },
    {
      "question": "Soft rock with a strong grain, versus hard rock at high stress: which failure is embedment, and which is crush?",
      "answer": "Soft rock embeds the grains and the fracture loses width. Hard rock at high stress crushes the grains and fines fill the pack."
    },
    {
      "question": "Why is a partial monolayer more fragile than a multilayer pack?",
      "answer": "If those few grains embed, almost all conductivity can disappear. A multilayer pack can lose the outer layer and still keep a thinner effective width."
    },
    {
      "question": "The hydraulic fracture was wide. Why is propped width smaller after leakoff and closure?",
      "answer": "Fluid leaks off and the faces close on the pack. Propped width is the width that remains, not the hydraulic width during pumping."
    },
    {
      "question": "High sand rates raise which two field risks besides placement?",
      "answer": "Transfer dust and erosion in iron. Keep silica controls and iron inspections matched to the sand volume."
    },
    {
      "question": "What flow capacity does the permeability-and-width example produce?",
      "answer": "About 1,333 md-ft."
    }
  ],
  calculatorLinks: [
    { label: 'Proppant left in wellbore', tab: 'wellbore', toolId: 'wellbore__proppant-left-in-wellbore' },
    { label: 'AVF / yield', tab: 'sand', toolId: 'sand__avf-cfr-yield-slurry-density' },
    { label: 'Open Sand calculators', tab: 'sand' }
  ],
  keywords:
    'proppant seasoned conductivity stress embedment crush fines gel residue 100 mesh regional sand',
};
