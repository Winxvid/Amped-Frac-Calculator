import type { FieldBulletin } from '../types';

export const FRAC_FLUIDS_GREEN: FieldBulletin = {
  id: 'frac-fluids-green',
  section: 'frac-fluids',
  level: 'green',
  topic: 'frac-fluids',
  sectionLabel: 'Frac Fluids',
  title: 'Frac Fluids and Additives for New Hands',
  subtitle: 'What each additive family does, and how to handle it safely',
  readMinutes: 6,
  accent: '#3730a3',
  accentSoft: '#e0e7ff',
  tldr: [
    'Most land jobs today pump slickwater: water plus a friction reducer, often with high sand volumes.',
    'Gelled and crosslinked fluids are thicker and carry sand better. Breakers thin the fluid after the job.',
    'Read the SDS. Wear the PPE on the label. Biocides, oxidizers, methanol, and diesel each have their own hazards.'
  ],
  concepts: [
    'The treating fluid opens the fracture and carries proppant. Water is the usual base. Produced or recycled water is common and has to be checked for salt, iron, and bacteria.',
    'A friction reducer (FR) cuts pipe friction so the pumps can move more rate. A high-viscosity friction reducer (HVFR) also adds some sand-carrying ability.',
    'Guar and similar gelling agents thicken water. A crosslinker ties gel strands together and makes a much thicker fluid. A breaker later cuts that viscosity so the well can clean up.',
    'Clay-control salts or liquid clay stabilizers help keep formation clay from swelling. Fluid-loss additives slow leakoff into the rock. Surfactants help prevent emulsions and water blocks.',
    'Biocides kill bacteria that eat gel. They can also harm people. Use the SDS PPE, not a guess.',
    'Oxidizing breakers can intensify a fire. Keep them away from fuels, acids, and other incompatible chemicals.',
    'Methanol and hydrocarbon fluids are fire hazards. Methanol can burn with a flame that is hard to see.'
  ],
  examples: [
    {
      id: 'ff-g-fr',
      title: 'Friction-reducer gallons for a stage',
      scenario: 'A stage is 2,400 bbl of clean fluid. FR is set at 0.50 GPT. How many gallons of FR?',
      formula: 'Gallons = clean barrels × 0.042 × GPT',
      steps: [
        { label: 'Step 1 — Thousand gallons', detail: '2,400 × 0.042 = 100.8.' },
        { label: 'Step 2 — FR gallons', detail: '100.8 × 0.50 = 50.4 gal.' }
      ],
      answer: '50.4 gal of friction reducer',
    },
    {
      id: 'ff-g-sds',
      title: 'Where to look up PPE',
      scenario: 'A new tote of biocide arrives with a GHS label. Where do you find the required gloves and eye protection?',
      formula: 'Use the SDS and the label. Do not copy PPE from a different chemical.',
      steps: [
        { label: 'Step 1 — Label', detail: 'Read the signal word, pictograms, and hazard statements.' },
        { label: 'Step 2 — SDS', detail: 'Section 8 of the SDS lists exposure controls and PPE.' }
      ],
      answer: 'Use that product’s SDS and GHS label',
    },
    {
      id: "ff-g-sds",
      title: "PPE from the SDS",
      scenario: "A tote of biocide arrives with a GHS label. Where do you find the glove and eye protection?",
      formula: "Use that product SDS and label.",
      steps: [
        { label: "Step 1 — Label", detail: "Read the signal word and hazard statements." },
        { label: "Step 2 — SDS", detail: "Section 8 lists exposure controls and PPE." }
      ],
      answer: "Use that product SDS and GHS label",
    }
  ],
  troubleshooting: [
    {
      see: 'Gel never gains viscosity',
      cause: 'Wrong pH, cold water, bacteria, or the gel never hydrated',
      action: 'Tell the blender operator and the supervisor. Do not add extra gel on your own.',
    },
    {
      see: 'A chemical tote is unlabeled',
      cause: 'The GHS label is missing or unreadable',
      action: 'Do not use it. Quarantine the tote and call the supervisor.',
    },
    {
      see: 'Oxidizer stored next to diesel or acid',
      cause: 'Incompatible chemicals were staged together',
      action: 'Separate them per the SDS and tell the supervisor.',
    }
  ],
  safety: [
    {
      tone: 'red',
      title: 'Biocide PPE',
      body: 'Biocides can be toxic by skin contact or inhalation. Wear the gloves, goggles, face shield, and other PPE on the SDS. Latex exam gloves are not a substitute for the glove the SDS names.',
    },
    {
      tone: 'red',
      title: 'Oxidizers and fuels',
      body: 'Keep oxidizing breakers away from fuels, acids, and other incompatibles. Follow the SDS. An oxidizer can make a small fire much worse.',
    },
    {
      tone: 'amber',
      title: 'Methanol and hydrocarbons',
      body: 'Treat methanol, diesel, and gelled oil as fire hazards. Control ignition sources and wear flame-resistant clothing when the JSA requires it.',
    }
  ],
  sections: [
    {
      "id": "frac-fluids-green-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "The treating fluid opens the fracture and carries proppant. Water is the usual base. Produced or recycled water is common and has to be checked for salt, iron, and bacteria."
        }
      ]
    },
    {
      "id": "frac-fluids-green-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "A friction reducer (FR) cuts pipe friction so the pumps can move more rate. A high-viscosity friction reducer (HVFR) also adds some sand-carrying ability."
        },
        {
          "type": "p",
          "text": "Guar and similar gelling agents thicken water. A crosslinker ties gel strands together and makes a much thicker fluid. A breaker later cuts that viscosity so the well can clean up."
        },
        {
          "type": "p",
          "text": "Worked example, Friction-reducer gallons for a stage. A stage is 2,400 bbl of clean fluid. FR is set at 0.50 GPT. How many gallons of FR?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Gallons = clean barrels × 0.042 × GPT"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Thousand gallons: 2,400 × 0.042 = 100.8. Step 2 — FR gallons: 100.8 × 0.50 = 50.4 gal."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 50.4 gal of friction reducer. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "frac-fluids-green-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Clay-control salts or liquid clay stabilizers help keep formation clay from swelling. Fluid-loss additives slow leakoff into the rock. Surfactants help prevent emulsions and water blocks."
        },
        {
          "type": "p",
          "text": "Biocides kill bacteria that eat gel. They can also harm people. Use the SDS PPE, not a guess."
        }
      ]
    },
    {
      "id": "frac-fluids-green-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1: Gel never gains viscosity. A likely cause is wrong pH, cold water, bacteria, or the gel never hydrated. The action is tell the blender operator and the supervisor. Do not add extra gel on your own."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: A chemical tote is unlabeled. A likely cause is the GHS label is missing or unreadable. The action is do not use it. Quarantine the tote and call the supervisor."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Oxidizer stored next to diesel or acid. A likely cause is incompatible chemicals were staged together. The action is separate them per the SDS and tell the supervisor."
        },
        {
          "type": "p",
          "text": "Oxidizing breakers can intensify a fire. Keep them away from fuels, acids, and other incompatible chemicals."
        }
      ]
    },
    {
      "id": "frac-fluids-green-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example, Where to look up PPE. A new tote of biocide arrives with a GHS label. Where do you find the required gloves and eye protection?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Use the SDS and the label. Do not copy PPE from a different chemical."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Label: Read the signal word, pictograms, and hazard statements. Step 2 — SDS: Section 8 of the SDS lists exposure controls and PPE."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: Use that product’s SDS and GHS label. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, PPE from the SDS. A tote of biocide arrives with a GHS label. Where do you find the glove and eye protection?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Use that product SDS and label."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Label: Read the signal word and hazard statements. Step 2 — SDS: Section 8 lists exposure controls and PPE."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: Use that product SDS and GHS label. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "frac-fluids-green-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Biocide PPE: Biocides can be toxic by skin contact or inhalation. Wear the gloves, goggles, face shield, and other PPE on the SDS. Latex exam gloves are not a substitute for the glove the SDS names."
        },
        {
          "type": "p",
          "text": "Safety check, Oxidizers and fuels: Keep oxidizing breakers away from fuels, acids, and other incompatibles. Follow the SDS. An oxidizer can make a small fire much worse."
        },
        {
          "type": "p",
          "text": "Safety check, Methanol and hydrocarbons: Treat methanol, diesel, and gelled oil as fire hazards. Control ignition sources and wear flame-resistant clothing when the JSA requires it."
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
      "id": "frac-fluids-green-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A fluid call names water source, friction-reducer rate, and whether the pad is still clean. On the handoff, the next hand hears any water change and the GPT in use."
        }
      ]
    },
    {
      "id": "frac-fluids-green-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "On frac-fluids-green, the fluid on the ticket is the fluid the crew mixes. Check the product name, the concentration, and the water source before the first barrel leaves the tank. If the fluid looks wrong at the blender, the green hand stops and calls the supervisor instead of sending it to the pumps. Write the fluid name and the tank number on the ticket before the stage starts."
        },
        {
          "type": "p",
          "text": "Methanol and hydrocarbon fluids are fire hazards. Methanol can burn with a flame that is hard to see."
        },
        {
          "type": "p",
          "text": "The treating fluid opens the fracture and carries proppant. Water is the usual base. Produced or recycled water has to be checked for salt, iron, and bacteria."
        },
        {
          "type": "p",
          "text": "A friction reducer cuts pipe friction so the pumps can move more rate. A high-viscosity friction reducer also adds some sand-carrying ability."
        },
        {
          "type": "p",
          "text": "Guar and similar gelling agents thicken water. A crosslinker ties gel strands together and makes a much thicker fluid. A breaker later cuts that viscosity so the well can clean up."
        },
        {
          "type": "p",
          "text": "Clay-control salts or liquid clay stabilizers help keep formation clay from swelling. Fluid-loss additives slow leakoff. Surfactants help prevent emulsions and water blocks."
        },
        {
          "type": "p",
          "text": "Biocides kill bacteria that eat gel. They can also harm people. Use the SDS PPE, not a guess. Latex exam gloves are not enough."
        },
        {
          "type": "p",
          "text": "The pad is the first fluid in the fracture, and it carries no proppant. Sand starts after the pad, on the schedule."
        },
        {
          "type": "p",
          "text": "If the water source changes, say so. Salt, iron, and bacteria can change how friction reducer and gel behave even when the GPT stays the same."
        },
        {
          "type": "p",
          "text": "A slickwater job carries sand mainly by rate. If rate falls, sand can settle in the fracture and in the iron. Call a rate drop."
        },
        {
          "type": "p",
          "text": "Do not mix leftover chemical totes to finish a stage. Incompatible products can ruin the fluid and create a handling hazard."
        },
        {
          "type": "p",
          "text": "Sample the fluid the way the procedure says. A viscosity or pH check with no time and no source written down cannot be used later."
        },
        {
          "type": "p",
          "text": "Produced water can carry H2S or bacteria. Follow the site plan for sampling and for tank hatches. Do not assume recycled water is the same as fresh water."
        },
        {
          "type": "p",
          "text": "If a design still uses diesel or gelled oil, treat it as a fire hazard and confirm the permit status before pumping. Most current land work is water-based."
        },
        {
          "type": "p",
          "text": "Friction reducer that is overdosed can still leave the fluid unable to carry sand if the design needed viscosity. Dose to the procedure, not to a habit from the last pad."
        },
        {
          "type": "p",
          "text": "Keep chemical totes labeled and contained. A tote with no label is not pumped."
        },
        {
          "type": "p",
          "text": "Watch blender tub level and discharge density when the fluid system changes from pad to sand. A fluid change and a sand start can look alike on one gauge."
        },
        {
          "type": "p",
          "text": "After the stage, record water source, friction-reducer GPT, and any fluid problem. The next well on the pad may not have the same water."
        },
        {
          "type": "p",
          "text": "The friction-reducer example needs 50.4 gallons for the stage. That volume comes from clean fluid and GPT, not from slurry barrels."
        },
        {
          "type": "p",
          "text": "Water is the usual base. Produced or recycled water has to be checked for salt, iron, and bacteria."
        },
        {
          "type": "p",
          "text": "A friction reducer cuts pipe friction. A high-viscosity friction reducer also adds some sand-carrying ability."
        },
        {
          "type": "p",
          "text": "A breaker later cuts gel viscosity so the well can clean up."
        },
        {
          "type": "p",
          "text": "Biocides can harm people. Use the SDS PPE. Latex exam gloves are not enough."
        },
        {
          "type": "p",
          "text": "The pad carries no proppant. Sand starts after the pad, on the schedule."
        },
        {
          "type": "p",
          "text": "If the water source changes, say so. Salt and bacteria can change how the fluid behaves."
        },
        {
          "type": "p",
          "text": "A slickwater job carries sand mainly by rate. Call a rate drop."
        },
        {
          "type": "p",
          "text": "Do not mix leftover chemical totes to finish a stage."
        },
        {
          "type": "p",
          "text": "Most current land work is water-based. Diesel or gelled oil is a fire hazard and a permit question."
        },
        {
          "type": "p",
          "text": "Keep chemical totes labeled and contained."
        },
        {
          "type": "p",
          "text": "Record water source, friction-reducer GPT, and any fluid problem after the stage."
        },
        {
          "type": "p",
          "text": "Check the water source at the start of the pad. Salt, iron, and bacteria change the fluid."
        },
        {
          "type": "p",
          "text": "The pad is pumped before sand. Do not start proppant early to save time."
        },
        {
          "type": "p",
          "text": "Friction reducer is dosed to the procedure. More is not automatically better."
        },
        {
          "type": "p",
          "text": "Biocide PPE comes from the SDS. Exam gloves are not enough."
        },
        {
          "type": "p",
          "text": "Keep totes labeled. An unlabeled tote is not pumped."
        },
        {
          "type": "p",
          "text": "Call a water change. The last well’s water is not proof for this well."
        },
        {
          "type": "p",
          "text": "If rate falls on slickwater, sand can settle. Call the rate drop."
        },
        {
          "type": "p",
          "text": "Diesel or oil-based fluid is a fire and permit issue. Most land work is water-based."
        },
        {
          "type": "p",
          "text": "Check water source at the start of the pad."
        },
        {
          "type": "p",
          "text": "Keep the pad free of sand."
        },
        {
          "type": "p",
          "text": "Dose friction reducer to the procedure."
        },
        {
          "type": "p",
          "text": "Use SDS PPE for biocide."
        },
        {
          "type": "p",
          "text": "Do not pump an unlabeled tote."
        },
        {
          "type": "p",
          "text": "Call a water-source change."
        },
        {
          "type": "p",
          "text": "Call a slickwater rate drop because sand can settle."
        },
        {
          "type": "p",
          "text": "Treat diesel or oil fluid as a fire and permit issue."
        },
        {
          "type": "p",
          "text": "Watch density when the job changes from pad to sand."
        },
        {
          "type": "p",
          "text": "At the start of the pad, confirm the water source and the friction-reducer setpoint. A water change is a fluid change."
        },
        {
          "type": "p",
          "text": "Keep the pad free of sand. If sand shows up early, stop and call before the fracture is loaded with the wrong stage."
        },
        {
          "type": "p",
          "text": "Dose friction reducer to the procedure. Extra chemical is not a substitute for the designed rate."
        },
        {
          "type": "p",
          "text": "Wear the SDS PPE for biocide. Exam gloves are not enough."
        },
        {
          "type": "p",
          "text": "If slickwater rate falls, call it. Sand can settle in the iron and in the fracture when rate drops."
        },
        {
          "type": "p",
          "text": "At the end of the stage, record water source, GPT, and any fluid problem for the next well on the pad."
        },
        {
          "type": "p",
          "text": "Before the pad, confirm water source and friction-reducer setpoint with the treater."
        },
        {
          "type": "p",
          "text": "If sand appears in the pad, stop and call before the fracture is loaded."
        },
        {
          "type": "p",
          "text": "If rate falls on slickwater, call it so sand does not settle unnoticed."
        },
        {
          "type": "p",
          "text": "After the stage, record water source and GPT for the next well."
        },
        {
          "type": "p",
          "text": "Keep unlabeled totes out of the chemical lineup until the contents are identified."
        },
        {
          "type": "p",
          "text": "Confirm water source and friction-reducer setpoint with the treater before the pad."
        },
        {
          "type": "p",
          "text": "Stop and call if sand appears in the pad."
        },
        {
          "type": "p",
          "text": "Call a slickwater rate drop so settling sand is not missed."
        },
        {
          "type": "p",
          "text": "Record water source and GPT for the next well after the stage."
        },
        {
          "type": "p",
          "text": "Keep an unlabeled tote out of the lineup until the contents are identified."
        },
        {
          "type": "p",
          "text": "Before the pad, confirm the water source and the friction-reducer setpoint. If sand shows in the pad, stop and call before the fracture is loaded."
        },
        {
          "type": "p",
          "text": "After the stage, record the water source and the GPT so the next well is not started on an assumption from this one."
        },
        {
          "type": "p",
          "text": "An unlabeled chemical tote stays out of the lineup until someone identifies the contents from the label or the SDS."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "What two jobs does the treating fluid do?",
      "answer": "It opens the fracture and carries proppant. Water is the usual base. Produced or recycled water has to be checked for salt, iron, and bacteria."
    },
    {
      "question": "What is the difference between a friction reducer and a high-viscosity friction reducer?",
      "answer": "A friction reducer cuts pipe friction so the pumps can move more rate. An HVFR also adds some sand-carrying ability."
    },
    {
      "question": "What does a breaker do after a crosslinked gel has carried sand?",
      "answer": "It cuts viscosity so the well can clean up. Guar thickens water; a crosslinker ties those strands into a much thicker fluid."
    },
    {
      "question": "Why are biocides used, and why are they also a people hazard?",
      "answer": "They kill bacteria that eat gel. They can also harm people. Use the SDS PPE, not a guess."
    },
    {
      "question": "Are latex exam gloves enough for biocide handling?",
      "answer": "No. Wear the gloves, goggles, face shield, and other PPE on the SDS."
    },
    {
      "question": "How many gallons of friction reducer does the green-hand stage example need?",
      "answer": "50.4 gallons."
    }
  ],
  calculatorLinks: [
    { label: 'GPT ↔ GPM', tab: 'chem', toolId: 'chem__gpt-gpm-converter' },
    { label: 'Rules of Four', tab: 'hydration', toolId: 'hydration__rules-of-four-converter' },
    { label: 'Open Chem calculators', tab: 'chem' }
  ],
  keywords: 'frac fluids green hat slickwater friction reducer gel breaker biocide sds methanol',
};

export const FRAC_FLUIDS_EXPERIENCED: FieldBulletin = {
  id: 'frac-fluids-experienced',
  section: 'frac-fluids',
  level: 'experienced',
  topic: 'frac-fluids',
  sectionLabel: 'Frac Fluids',
  title: 'QC and Troubleshooting Frac Fluids',
  subtitle: 'pH, crosslink, breaker timing, bucket tests, and produced-water checks',
  readMinutes: 7,
  accent: '#3730a3',
  accentSoft: '#e0e7ff',
  tldr: [
    'Borate crosslink wants alkaline pH. A low pH gel may never crosslink.',
    'Breaker timing has to match temperature. Too much breaker early drops sand; too little leaves gel in the pack.',
    'Bucket-test every additive that matters. A meter reading is not a substitute for a timed catch.'
  ],
  concepts: [
    'pH controls hydration, crosslink, clay behavior, and break. Measure it; do not assume the last well’s water is the same.',
    'Guar hydrates across a wider pH range than some cellulose gels. Cold water and high salt slow hydration.',
    'Crosslink depends on polymer, metal or borate type, pH, temperature, and shear. Delayed crosslinkers keep viscosity down in the pipe and build it in the fracture.',
    'Enzyme breakers work in a narrower temperature and pH window. Oxidizing breakers such as persulfates work hotter and become unstable at high temperature. Encapsulated breakers delay the release.',
    'A stabilizer can protect gel at high temperature. Some stabilizers fight oxidizing breakers. Do not mix concentrates of incompatible products.',
    'Produced water can carry salt, iron, bacteria, and oil. HVFRs are often chosen because they tolerate higher salt than older freshwater FRs. Still run the compatibility checks the design requires.',
    'Diesel in a frac fluid is not a casual choice. Underground injection of diesel fuels for hydraulic fracturing needs a UIC permit. Most current land jobs stay on water-based fluids.'
  ],
  examples: [
    {
      id: 'ff-e-bucket',
      title: 'Bucket-test GPM',
      scenario: 'You catch 1.50 gal of FR in 22 seconds. What is the actual GPM?',
      formula: 'GPM = gallons × 60 ÷ seconds',
      steps: [
        { label: 'Step 1 — Multiply', detail: '1.50 × 60 = 90.' },
        { label: 'Step 2 — Divide', detail: '90 ÷ 22 = 4.091 GPM.' }
      ],
      answer: '4.09 GPM',
    },
    {
      id: 'ff-e-gpt',
      title: 'GPT from that catch',
      scenario: 'The same 4.091 GPM is going into 78 BPM clean. What GPT is that?',
      formula: 'GPT = GPM ÷ (BPM × 0.042)',
      steps: [
        { label: 'Step 1 — Clean thousand-gal/min', detail: '78 × 0.042 = 3.276.' },
        { label: 'Step 2 — GPT', detail: '4.091 ÷ 3.276 = 1.249 GPT.' }
      ],
      answer: '1.25 GPT',
    },
    {
      id: 'ff-e-gel',
      title: 'Dry gel pounds for a 20 lb system',
      scenario: 'A 160 bbl tub will be gelled to 20 lb per thousand gallons. How many pounds of dry gel?',
      formula: 'Pounds = tub barrels × 0.042 × lb per thousand gallons',
      steps: [
        { label: 'Step 1 — Thousand gallons', detail: '160 × 0.042 = 6.72.' },
        { label: 'Step 2 — Pounds', detail: '6.72 × 20 = 134.4 lb.' }
      ],
      answer: '134.4 lb of dry gel',
    }
  ],
  troubleshooting: [
    {
      see: 'Crosslink never shows up at the wellhead sample',
      cause: 'pH out of range, wrong crosslinker rate, cold fluid, or a missed additive',
      action: 'Check pH, rates, and lineup. Do not keep pumping a fluid that will not carry sand.',
    },
    {
      see: 'Gel breaks in the tanks overnight',
      cause: 'Bacteria, leftover enzyme, or heat',
      action: 'Check biocide, tank cleanliness, and viscosity before the next stage.',
    },
    {
      see: 'FR bucket test disagrees with the meter',
      cause: 'Wrong K-factor, air, or a bad catch',
      action: 'Repeat the catch, then recalibrate. Do not “fix” a bad meter by changing GPT.',
    }
  ],
  safety: [
    {
      tone: 'amber',
      title: 'pH chemicals are corrosives',
      body: 'Caustic, acids, and buffers need the SDS PPE. Add chemicals in the order the mix procedure gives.',
    },
    {
      tone: 'red',
      title: 'Do not mix oxidizer concentrates with stabilizers or fuels',
      body: 'Keep incompatible concentrates apart. Follow the SDS for storage and spill response.',
    }
  ],
  sections: [
    {
      "id": "frac-fluids-experienced-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "pH controls hydration, crosslink, clay behavior, and break. Measure it; do not assume the last well’s water is the same."
        },
        {
          "type": "p",
          "text": "The pad is pumped with no sand so the fracture has width before the first sand arrives. If the first sand hits and pressure turns up hard, the fracture may not have been wide enough yet. Call it. Do not add rate on your own."
        }
      ]
    },
    {
      "id": "frac-fluids-experienced-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Guar hydrates across a wider pH range than some cellulose gels. Cold water and high salt slow hydration."
        },
        {
          "type": "p",
          "text": "Crosslink depends on polymer, metal or borate type, pH, temperature, and shear. Delayed crosslinkers keep viscosity down in the pipe and build it in the fracture."
        },
        {
          "type": "p",
          "text": "Worked example, Bucket-test GPM. You catch 1.50 gal of FR in 22 seconds. What is the actual GPM?"
        },
        {
          "type": "p",
          "text": "The relationship used is: GPM = gallons × 60 ÷ seconds"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Multiply: 1.50 × 60 = 90. Step 2 — Divide: 90 ÷ 22 = 4.091 GPM."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 4.09 GPM. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "frac-fluids-experienced-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Enzyme breakers work in a narrower temperature and pH window. Oxidizing breakers such as persulfates work hotter and become unstable at high temperature. Encapsulated breakers delay the release."
        },
        {
          "type": "p",
          "text": "A stabilizer can protect gel at high temperature. Some stabilizers fight oxidizing breakers. Do not mix concentrates of incompatible products."
        }
      ]
    },
    {
      "id": "frac-fluids-experienced-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1: Crosslink never shows up at the wellhead sample. A likely cause is pH out of range, wrong crosslinker rate, cold fluid, or a missed additive. The action is check pH, rates, and lineup. Do not keep pumping a fluid that will not carry sand."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Gel breaks in the tanks overnight. A likely cause is bacteria, leftover enzyme, or heat. The action is check biocide, tank cleanliness, and viscosity before the next stage."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: FR bucket test disagrees with the meter. A likely cause is wrong K-factor, air, or a bad catch. The action is repeat the catch, then recalibrate. Do not “fix” a bad meter by changing GPT."
        },
        {
          "type": "p",
          "text": "Produced water can carry salt, iron, bacteria, and oil. HVFRs are often chosen because they tolerate higher salt than older freshwater FRs. Still run the compatibility checks the design requires."
        }
      ]
    },
    {
      "id": "frac-fluids-experienced-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example, GPT from that catch. The same 4.091 GPM is going into 78 BPM clean. What GPT is that?"
        },
        {
          "type": "p",
          "text": "The relationship used is: GPT = GPM ÷ (BPM × 0.042)"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Clean thousand-gal/min: 78 × 0.042 = 3.276. Step 2 — GPT: 4.091 ÷ 3.276 = 1.249 GPT."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 1.25 GPT. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Dry gel pounds for a 20 lb system. A 160 bbl tub will be gelled to 20 lb per thousand gallons. How many pounds of dry gel?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Pounds = tub barrels × 0.042 × lb per thousand gallons"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Thousand gallons: 160 × 0.042 = 6.72. Step 2 — Pounds: 6.72 × 20 = 134.4 lb."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 134.4 lb of dry gel. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "frac-fluids-experienced-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, pH chemicals are corrosives: Caustic, acids, and buffers need the SDS PPE. Add chemicals in the order the mix procedure gives."
        },
        {
          "type": "p",
          "text": "Safety check, Do not mix oxidizer concentrates with stabilizers or fuels: Keep incompatible concentrates apart. Follow the SDS for storage and spill response."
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
      "id": "frac-fluids-experienced-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A fluid-QC call names pH, viscosity, and chemical rate. On the handoff, the next hand hears the last sample and any water or temperature change."
        }
      ]
    },
    {
      "id": "frac-fluids-experienced-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "On frac-fluids-experienced, a fluid change during the job changes friction and sand transport together. Call the change, watch treating pressure and density, and do not treat the next pressure reading as if the old fluid were still in the pipe. The experienced hand confirms the new fluid matches the ticket before the sand schedule continues."
        },
        {
          "type": "p",
          "text": "Diesel in a frac fluid is not a casual choice. Underground injection of diesel fuels for hydraulic fracturing needs a UIC permit. Most current land jobs stay on water-based fluids."
        },
        {
          "type": "p",
          "text": "pH controls hydration, crosslink, clay behavior, and break. Measure it. Do not assume the last well’s water is the same."
        },
        {
          "type": "p",
          "text": "Guar hydrates across a wider pH range than some cellulose gels. Cold water and high salt slow hydration."
        },
        {
          "type": "p",
          "text": "Crosslink depends on polymer, metal or borate type, pH, temperature, and shear. Delayed crosslinkers keep viscosity down in the pipe and build it in the fracture."
        },
        {
          "type": "p",
          "text": "Enzyme breakers work in a narrower temperature and pH window. Oxidizing breakers such as persulfates work hotter and become unstable at high temperature. Encapsulated breakers delay the break."
        },
        {
          "type": "p",
          "text": "A stabilizer can protect gel at high temperature. Some stabilizers fight oxidizing breakers. Do not mix concentrates of incompatible products."
        },
        {
          "type": "p",
          "text": "Caustic, acids, and buffers need the SDS PPE. Add chemicals in the order the mix procedure gives."
        },
        {
          "type": "p",
          "text": "A bucket test or a viscosity check is how the crew knows the fluid matches the design. A screen setpoint is not proof that the chemical pump delivered the dose."
        },
        {
          "type": "p",
          "text": "If hydration time is short because the tub is turning over fast, the gel can reach the pumps thin. Call viscosity, not just GPT."
        },
        {
          "type": "p",
          "text": "High iron or high salt in produced water can change crosslink and friction-reducer performance. A water change in the middle of a pad is a fluid change."
        },
        {
          "type": "p",
          "text": "Breaker that is too aggressive can drop viscosity before the sand is placed. Breaker that is too weak leaves residue in the pack. Both show up later as a conductivity problem."
        },
        {
          "type": "p",
          "text": "Do not add a second breaker or a second crosslinker because the first sample looked thin. Find whether the miss is dose, pH, temperature, or water quality."
        },
        {
          "type": "p",
          "text": "Record pH, viscosity, water source, and chemical lots. Those four items explain most fluid calls on the next stage."
        },
        {
          "type": "p",
          "text": "The bucket-test example produces 4.09 gallons per minute. Compare that catch with the theoretical rate for the clean BPM and GPT."
        },
        {
          "type": "p",
          "text": "Measure pH. It controls hydration, crosslink, clay behavior, and break."
        },
        {
          "type": "p",
          "text": "Cold water and high salt slow guar hydration."
        },
        {
          "type": "p",
          "text": "Delayed crosslinkers keep viscosity down in the pipe and build it in the fracture."
        },
        {
          "type": "p",
          "text": "Enzyme breakers work in a narrower temperature and pH window than many oxidizing breakers."
        },
        {
          "type": "p",
          "text": "Do not mix concentrates of incompatible products. Some stabilizers fight oxidizing breakers."
        },
        {
          "type": "p",
          "text": "Add chemicals in the order the mix procedure gives. Caustic, acids, and buffers need the SDS PPE."
        },
        {
          "type": "p",
          "text": "A screen setpoint is not proof that the chemical pump delivered the dose."
        },
        {
          "type": "p",
          "text": "If the tub turns over fast, the gel can reach the pumps thin. Call viscosity, not just GPT."
        },
        {
          "type": "p",
          "text": "A water change in the middle of a pad is a fluid change."
        },
        {
          "type": "p",
          "text": "Breaker that is too aggressive can drop viscosity before sand is placed. Breaker that is too weak leaves residue."
        },
        {
          "type": "p",
          "text": "Do not add a second breaker because the first sample looked thin. Find whether the miss is dose, pH, temperature, or water."
        },
        {
          "type": "p",
          "text": "Record pH, viscosity, water source, and chemical lots."
        },
        {
          "type": "p",
          "text": "High iron in produced water can change crosslink and friction-reducer performance even when the GPT is unchanged."
        },
        {
          "type": "p",
          "text": "Measure pH on the water that is actually being pumped, not on a sample from the last well."
        },
        {
          "type": "p",
          "text": "Give guar time and the right pH to hydrate. Cold or salty water slows that."
        },
        {
          "type": "p",
          "text": "A delayed crosslink should stay thin in the pipe and build viscosity in the fracture. A sample that is already fully crosslinked at the blender needs a second look."
        },
        {
          "type": "p",
          "text": "Match the breaker to temperature and pH. An enzyme and an oxidizer are not interchangeable."
        },
        {
          "type": "p",
          "text": "Do not mix leftover concentrates. Incompatible stabilizers and breakers ruin the fluid."
        },
        {
          "type": "p",
          "text": "Add chemicals in the procedure order."
        },
        {
          "type": "p",
          "text": "Prove chemical rate with a catch when the fluid does not match the design."
        },
        {
          "type": "p",
          "text": "If viscosity is low, check dose, hydration time, pH, and water before adding a second product."
        },
        {
          "type": "p",
          "text": "Record the sample time with the viscosity. A number with no time cannot be compared with the next sample."
        },
        {
          "type": "p",
          "text": "High iron in produced water is a fluid-design issue. Call it before the crosslinker is blamed."
        },
        {
          "type": "p",
          "text": "Measure pH on the water being pumped now."
        },
        {
          "type": "p",
          "text": "Give guar time to hydrate in cold or salty water."
        },
        {
          "type": "p",
          "text": "Check whether delayed crosslink is staying thin in the pipe."
        },
        {
          "type": "p",
          "text": "Match breaker type to temperature and pH."
        },
        {
          "type": "p",
          "text": "Do not mix leftover concentrates."
        },
        {
          "type": "p",
          "text": "Follow the chemical addition order."
        },
        {
          "type": "p",
          "text": "Prove chemical rate with a catch when the fluid misses the design."
        },
        {
          "type": "p",
          "text": "Check dose, time, pH, and water before adding a second product."
        },
        {
          "type": "p",
          "text": "Write the sample time next to the viscosity."
        },
        {
          "type": "p",
          "text": "Call high iron in produced water before blaming the crosslinker."
        },
        {
          "type": "p",
          "text": "A thin sample at the blender is not automatically a crosslinker failure."
        },
        {
          "type": "p",
          "text": "Keep the mix-water tank identified when the source changes mid-pad."
        },
        {
          "type": "p",
          "text": "Measure pH on the water that is going to the blender now. The last well’s water is not this well’s water."
        },
        {
          "type": "p",
          "text": "Give guar the hydration time and the pH it needs. Cold or salty water can leave the fluid thin even at the right GPT."
        },
        {
          "type": "p",
          "text": "Check a delayed crosslink at the blender and, if the procedure says so, after the delay. The fluid should stay pumpable in the pipe and build viscosity later."
        },
        {
          "type": "p",
          "text": "Match the breaker to temperature and pH. Do not swap an enzyme for an oxidizer because the tote is closer."
        },
        {
          "type": "p",
          "text": "If viscosity misses the design, check dose, hydration time, pH, and water before a second product is added."
        },
        {
          "type": "p",
          "text": "Write sample time next to every viscosity. A number with no time cannot be compared with the next sample."
        },
        {
          "type": "p",
          "text": "If produced water carries high iron, call it before the crosslinker is blamed for a weak fluid."
        },
        {
          "type": "p",
          "text": "Before the job, measure pH on the mix water that will actually be used."
        },
        {
          "type": "p",
          "text": "If viscosity is low, check dose, hydration time, pH, and water before adding another product."
        },
        {
          "type": "p",
          "text": "Write the time of every fluid sample so the next sample can be compared with it."
        },
        {
          "type": "p",
          "text": "If the water source changes mid-pad, treat it as a new fluid and recheck pH and viscosity."
        },
        {
          "type": "p",
          "text": "Do not swap breaker types without the procedure. Temperature and pH decide which breaker can work."
        },
        {
          "type": "p",
          "text": "Measure pH on the mix water that will actually be used, before the job starts."
        },
        {
          "type": "p",
          "text": "If viscosity is low, check dose, hydration time, pH, and water before another product is added."
        },
        {
          "type": "p",
          "text": "Write the time of every fluid sample."
        },
        {
          "type": "p",
          "text": "If the water source changes mid-pad, recheck pH and viscosity as a new fluid."
        },
        {
          "type": "p",
          "text": "Do not swap breaker types without the procedure."
        },
        {
          "type": "p",
          "text": "Measure pH on the mix water that will actually be pumped, and recheck pH and viscosity if the water source changes during the pad."
        },
        {
          "type": "p",
          "text": "If viscosity misses the design, check dose, hydration time, pH, and water before another product is added. Write the sample time next to the result."
        },
        {
          "type": "p",
          "text": "Before the stage starts, confirm the mix-water pH, the hydration check, and the breaker type on the job sheet. A fluid that was right on the last well is checked again on this one."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "Why do you measure pH instead of assuming the last well’s water is the same?",
      "answer": "pH controls hydration, crosslink, clay behavior, and break."
    },
    {
      "question": "What slows guar hydration even when the polymer is the right one?",
      "answer": "Cold water and high salt. Guar hydrates across a wider pH range than some cellulose gels."
    },
    {
      "question": "What is a delayed crosslinker trying to do in the pipe versus in the fracture?",
      "answer": "Keep viscosity down in the pipe and build it in the fracture. Crosslink still depends on polymer, metal or borate type, pH, temperature, and shear."
    },
    {
      "question": "When do enzyme breakers struggle compared with oxidizing breakers?",
      "answer": "Enzymes work in a narrower temperature and pH window. Oxidizing breakers such as persulfates work hotter and become unstable at high temperature."
    },
    {
      "question": "Can you mix leftover concentrates of a stabilizer and an oxidizing breaker to save a trip?",
      "answer": "No. Some stabilizers fight oxidizing breakers. Do not mix concentrates of incompatible products. Add chemicals in the order the mix procedure gives."
    },
    {
      "question": "What chemical rate does the experienced bucket-test example produce?",
      "answer": "4.09 GPM."
    }
  ],
  calculatorLinks: [
    { label: 'Bucket test adjustments', tab: 'blender', toolId: 'blender__bucket-test-time-adjustments' },
    { label: 'LGA rate', tab: 'hydration', toolId: 'hydration__liquid-gel-automation-lga-rate' },
    { label: 'Open Hydration calculators', tab: 'hydration' }
  ],
  keywords: 'frac fluids experienced ph crosslink breaker bucket test produced water hvfr diesel uic',
};

export const FRAC_FLUIDS_SEASONED: FieldBulletin = {
  id: 'frac-fluids-seasoned',
  section: 'frac-fluids',
  level: 'seasoned',
  topic: 'frac-fluids',
  sectionLabel: 'Frac Fluids',
  title: 'Fluid System Selection',
  subtitle: 'Temperature, pH, breaker loading, fluid loss, compatibility, and residue',
  readMinutes: 7,
  accent: '#3730a3',
  accentSoft: '#e0e7ff',
  tldr: [
    'Pick the fluid from temperature, water quality, sand schedule, and the need for conductivity after the break.',
    'More breaker cleans the pack and can also drop viscosity too soon. Loading is a design tradeoff.',
    'Residue, unbroken gel, and incompatible produced water damage the well even when the pump chart looks fine.'
  ],
  concepts: [
    'Slickwater and HVFR fluids dominate many US land shale jobs because they place large sand volumes at high rate. They carry sand by rate more than by viscosity.',
    'Linear and crosslinked gels are used when the design needs more viscosity, more width, or better sand transport at lower rate. Temperature and pH decide which crosslinker family fits.',
    'Fluid loss controls fracture size. Too much leakoff shortens the fracture; too much residue from a fluid-loss additive can hurt conductivity.',
    'Breaker loading versus conductivity: enough breaker to clean the pack, not so much that the fluid dies before the sand is placed. Encapsulated breakers help put breaker in the fracture without killing the fluid in the pipe.',
    'Guar leaves more residue than derivatized guar or cellulose. Residue and filter cake are conductivity problems, not just viscosity problems.',
    'Compatibility means the fluid, the crude, the clay, and the produced water can meet without emulsion, sludge, or scale. Test live and spent fluids when the design calls for it.',
    'Foam and emulsion fluids cut water volume and help leakoff control. They bring their own rate, quality, and flowback rules.',
    'Viscoelastic surfactant fluids thicken without a polymer residue. They still need a compatibility check with the water and the crude. A field viscometer reading is a QC check, not a substitute for the lab design.',
    'Filter-cake cleanup volume can be estimated from proppant void space. A common planning form is about 3/7 of proppant pounds times absolute volume factor.'
  ],
  examples: [
    {
      id: 'ff-s-cake',
      title: 'Planning volume to treat a proppant pack',
      scenario:
        'A stage placed 80,000 lb of sand with AVF 0.0453 gal/lb. Estimate a pack-void treatment volume with the 3/7 planning factor.',
      formula: 'Volume (gal) ≈ 3/7 × proppant lb × AVF',
      steps: [
        { label: 'Step 1 — Proppant volume', detail: '80,000 × 0.0453 = 3,624 gal.' },
        { label: 'Step 2 — Void estimate', detail: '3/7 × 3,624 = 1,553 gal.' }
      ],
      answer: 'About 1,553 gal as a pack-void planning volume',
    },
    {
      id: 'ff-s-temp',
      title: 'Bottom-hole static temperature',
      scenario:
        'Surface temperature for the estimate is 80°F. Thermal gradient is 1.2°F per 100 ft. Mid-perf depth is 7,200 ft. Estimate BHST.',
      formula: 'BHST = surface temperature + (gradient ÷ 100) × depth',
      steps: [
        { label: 'Step 1 — Temperature rise', detail: '1.2 × 7,200 / 100 = 86.4°F.' },
        { label: 'Step 2 — BHST', detail: '80 + 86.4 = 166.4°F.' }
      ],
      answer: '166.4°F estimated BHST',
    },
    {
      id: 'ff-s-breaker',
      title: 'Breaker gallons from a GPT setpoint',
      scenario: 'Clean volume is 3,200 bbl. Breaker is designed at 0.40 GPT on the fly.',
      formula: 'Gallons = bbl × 0.042 × GPT',
      steps: [
        { label: 'Step 1 — Thousand gallons', detail: '3,200 × 0.042 = 134.4.' },
        { label: 'Step 2 — Breaker', detail: '134.4 × 0.40 = 53.76 gal.' }
      ],
      answer: '53.76 gal of breaker',
    }
  ],
  troubleshooting: [
    {
      see: 'High treating pressure on a slickwater stage with produced water',
      cause: 'FR not inverted, salt killing friction reduction, or iron/oil in the water',
      action: 'Check water quality and FR hydration. Do not assume freshwater FR performance.',
    },
    {
      see: 'Good pump chart, poor production',
      cause: 'Residue, unbroken gel, or fluid-loss additive left in the pack',
      action: 'Review breaker, shut-in, and cleanup. Conductivity is a fluid problem as well as a sand problem.',
    },
    {
      see: 'Crosslinked fluid dies early on a hot well',
      cause: 'Breaker too aggressive, stabilizer missing, or temperature higher than the design',
      action: 'Compare BHST, breaker type, and stabilizer with the design before the next stage.',
    }
  ],
  safety: [
    {
      tone: 'amber',
      title: 'Diesel and hydrocarbon fluids',
      body: 'If a design still uses diesel or gelled oil, treat it as a fire hazard and confirm the UIC / permit status before pumping. Most current land work is water-based.',
    },
    {
      tone: 'red',
      title: 'Do not swap fluid systems on the fly',
      body: 'A last-minute change in FR, gel, or water source can drop sand or damage the well. Get the design change from the treater.',
    }
  ],
  sections: [
    {
      "id": "frac-fluids-seasoned-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Slickwater and HVFR fluids dominate many US land shale jobs because they place large sand volumes at high rate. They carry sand by rate more than by viscosity."
        },
        {
          "type": "p",
          "text": "Fluid choice trades leakoff control, sand transport, pipe friction, and the residue left in the pack. A thin fluid leaks off faster and needs rate to carry sand. A thicker fluid carries sand at lower rate and can leave more residue if the breaker does not finish."
        }
      ]
    },
    {
      "id": "frac-fluids-seasoned-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Linear and crosslinked gels are used when the design needs more viscosity, more width, or better sand transport at lower rate. Temperature and pH decide which crosslinker family fits."
        },
        {
          "type": "p",
          "text": "Fluid loss controls fracture size. Too much leakoff shortens the fracture; too much residue from a fluid-loss additive can hurt conductivity."
        },
        {
          "type": "p",
          "text": "Worked example, Planning volume to treat a proppant pack. A stage placed 80,000 lb of sand with AVF 0.0453 gal/lb. Estimate a pack-void treatment volume with the 3/7 planning factor."
        },
        {
          "type": "p",
          "text": "The relationship used is: Volume (gal) ≈ 3/7 × proppant lb × AVF"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Proppant volume: 80,000 × 0.0453 = 3,624 gal. Step 2 — Void estimate: 3/7 × 3,624 = 1,553 gal."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: About 1,553 gal as a pack-void planning volume. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "The pad has to make the fracture wide enough to accept the first sand. Too little pad lets sand bridge early. Too much pad can leave a long, narrow fracture where sand settles before the faces close. The design sets the pad. The crew watches the first sand and the pressure together."
        }
      ]
    },
    {
      "id": "frac-fluids-seasoned-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Breaker loading versus conductivity: enough breaker to clean the pack, not so much that the fluid dies before the sand is placed. Encapsulated breakers help put breaker in the fracture without killing the fluid in the pipe."
        },
        {
          "type": "p",
          "text": "Guar leaves more residue than derivatized guar or cellulose. Residue and filter cake are conductivity problems, not just viscosity problems."
        },
        {
          "type": "p",
          "text": "Fluid efficiency is the share of pumped fluid still in the fracture when pumping stops. Low efficiency means high leakoff. The deck does not compute that share from a chart. When the procedure calls for a mini-frac or DFIT, that pump is the field leakoff check."
        }
      ]
    },
    {
      "id": "frac-fluids-seasoned-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1: High treating pressure on a slickwater stage with produced water. A likely cause is fR not inverted, salt killing friction reduction, or iron/oil in the water. The action is check water quality and FR hydration. Do not assume freshwater FR performance."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Good pump chart, poor production. A likely cause is residue, unbroken gel, or fluid-loss additive left in the pack. The action is review breaker, shut-in, and cleanup. Conductivity is a fluid problem as well as a sand problem."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Crosslinked fluid dies early on a hot well. A likely cause is breaker too aggressive, stabilizer missing, or temperature higher than the design. The action is compare BHST, breaker type, and stabilizer with the design before the next stage."
        },
        {
          "type": "p",
          "text": "Compatibility means the fluid, the crude, the clay, and the produced water can meet without emulsion, sludge, or scale. Test live and spent fluids when the design calls for it."
        },
        {
          "type": "p",
          "text": "A fluid that looked slick on fresh water can lose friction reduction when produced water brings salt and iron. Check the water source before blaming the pumps for a treating-pressure increase."
        }
      ]
    },
    {
      "id": "frac-fluids-seasoned-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example, Bottom-hole static temperature. Surface temperature for the estimate is 80°F. Thermal gradient is 1.2°F per 100 ft. Mid-perf depth is 7,200 ft. Estimate BHST."
        },
        {
          "type": "p",
          "text": "The relationship used is: BHST = surface temperature + (gradient ÷ 100) × depth"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Temperature rise: 1.2 × 7,200 / 100 = 86.4°F. Step 2 — BHST: 80 + 86.4 = 166.4°F."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 166.4°F estimated BHST. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Breaker gallons from a GPT setpoint. Clean volume is 3,200 bbl. Breaker is designed at 0.40 GPT on the fly."
        },
        {
          "type": "p",
          "text": "The relationship used is: Gallons = bbl × 0.042 × GPT"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Thousand gallons: 3,200 × 0.042 = 134.4. Step 2 — Breaker: 134.4 × 0.40 = 53.76 gal."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 53.76 gal of breaker. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Proppant transport and fracture width are linked. If the fluid cannot hold sand until the fracture closes, sand settles and the propped height is less than the created height. Watch density and the sand schedule together when the fluid system changes mid-job."
        }
      ]
    },
    {
      "id": "frac-fluids-seasoned-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Diesel and hydrocarbon fluids: If a design still uses diesel or gelled oil, treat it as a fire hazard and confirm the UIC / permit status before pumping. Most current land work is water-based."
        },
        {
          "type": "p",
          "text": "Safety check, Do not swap fluid systems on the fly: A last-minute change in FR, gel, or water source can drop sand or damage the well. Get the design change from the treater."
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
      "id": "frac-fluids-seasoned-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A fluid-selection call names the system, the pad status, and the pressure response. On the handoff, the next hand hears breaker, water source, and any leakoff or height-growth concern."
        }
      ]
    },
    {
      "id": "frac-fluids-seasoned-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "Foam and emulsion fluids cut water volume and help leakoff control. They bring their own rate, quality, and flowback rules."
        },
        {
          "type": "p",
          "text": "Viscoelastic surfactant fluids thicken without a polymer residue. They still need a compatibility check with the water and the crude. A field viscometer reading is a QC check, not a substitute for the lab design."
        },
        {
          "type": "p",
          "text": "Filter-cake cleanup volume can be estimated from proppant void space. A common planning form is about 3/7 of proppant pounds times absolute volume factor."
        },
        {
          "type": "p",
          "text": "Slickwater and HVFR fluids dominate many US land shale jobs because they place large sand volumes at high rate. They carry sand by rate more than by viscosity."
        },
        {
          "type": "p",
          "text": "Linear and crosslinked gels are used when the design needs more viscosity, more width, or better sand transport at lower rate. Temperature and pH decide which crosslinker family fits."
        },
        {
          "type": "p",
          "text": "Fluid loss controls fracture size. Too much leakoff shortens the fracture. Too much residue from a fluid-loss additive can hurt conductivity."
        },
        {
          "type": "p",
          "text": "The pad is proppant-free fluid that creates width and length before sand arrives. Pad volume has to cover leakoff. Too little pad lets later slurry dehydrate and screen out."
        },
        {
          "type": "p",
          "text": "Breaker loading is a conductivity tradeoff: enough breaker to clean the pack, not so much that the fluid dies before the sand is placed. Encapsulated breakers help put breaker in the fracture."
        },
        {
          "type": "p",
          "text": "Guar leaves more residue than derivatized guar or cellulose. Residue and filter cake are conductivity problems, not just viscosity problems."
        },
        {
          "type": "p",
          "text": "Net pressure and width depend on fluid viscosity, rate, and leakoff. A thin slickwater fracture is usually narrower than a gel fracture at the same net pressure. Sand still has to fit."
        },
        {
          "type": "p",
          "text": "On a multi-stage horizontal, fluid choice also has to fit zipper or simul-frac logistics. A gel system that needs long hydration can become the bottleneck even when the rock would accept it."
        },
        {
          "type": "p",
          "text": "Height growth can show up as flat or falling net pressure. Fluid viscosity and rate both affect whether the fracture stays in zone. Do not treat every pressure change as a fluid-dose problem."
        },
        {
          "type": "p",
          "text": "If a design still uses diesel or gelled oil, treat it as a fire hazard and confirm the UIC or permit status before pumping. Most current land work is water-based."
        },
        {
          "type": "p",
          "text": "Produced-water compatibility is now part of fluid selection. Salt, iron, and bacteria can defeat a friction reducer or a gel that worked on fresh water."
        },
        {
          "type": "p",
          "text": "After the job, compare designed fluid, actual GPT, breaker, and any screen-out or pressure anomaly. Fluid performance is judged with the pressure chart, not only with a viscosity cup."
        },
        {
          "type": "p",
          "text": "The pack-void planning volume in the example is about 1,553 gallons. It is a planning check, not a substitute for the job design."
        },
        {
          "type": "p",
          "text": "Slickwater and HVFR fluids place large sand volumes at high rate. They carry sand by rate more than by viscosity."
        },
        {
          "type": "p",
          "text": "Gels are used when the design needs more viscosity, more width, or better sand transport at lower rate."
        },
        {
          "type": "p",
          "text": "Too much leakoff shortens the fracture. Too much fluid-loss residue can hurt conductivity."
        },
        {
          "type": "p",
          "text": "The pad creates width and length before sand arrives. Too little pad lets later slurry dehydrate and screen out."
        },
        {
          "type": "p",
          "text": "Use enough breaker to clean the pack, not so much that the fluid dies before the sand is placed."
        },
        {
          "type": "p",
          "text": "Guar leaves more residue than derivatized guar or cellulose."
        },
        {
          "type": "p",
          "text": "A thin slickwater fracture is usually narrower than a gel fracture at the same net pressure. Sand still has to fit."
        },
        {
          "type": "p",
          "text": "Flat or falling net pressure can mean height growth. Do not treat every pressure change as a fluid-dose problem."
        },
        {
          "type": "p",
          "text": "Confirm permit status before pumping diesel or gelled oil. Most current land work is water-based."
        },
        {
          "type": "p",
          "text": "Produced-water salt, iron, and bacteria can defeat a fluid that worked on fresh water."
        },
        {
          "type": "p",
          "text": "Judge fluid performance with the pressure chart, not only with a viscosity cup."
        },
        {
          "type": "p",
          "text": "Size the pad for leakoff, not only for hole fill. A short pad shows up as an early screen-out when sand arrives."
        },
        {
          "type": "p",
          "text": "Slickwater width is usually smaller than gel width at the same net pressure. The sand schedule has to fit that width."
        },
        {
          "type": "p",
          "text": "Breaker and residue decide retained conductivity after the pumps stop. A clean viscosity cup during the job is not the whole fluid result."
        },
        {
          "type": "p",
          "text": "Produced water has to be compatible with the friction reducer or gel on this well, not on the last pad."
        },
        {
          "type": "p",
          "text": "If net pressure goes flat, consider height growth and leakoff before changing chemical dose."
        },
        {
          "type": "p",
          "text": "Size the pad for leakoff, not only for filling the hole."
        },
        {
          "type": "p",
          "text": "Fit the sand schedule to slickwater width."
        },
        {
          "type": "p",
          "text": "Judge residue and breaker after the pumps stop, not only with a viscosity cup."
        },
        {
          "type": "p",
          "text": "Size the pad for leakoff and hole fill. A pad that only fills the pipe can leave the first sand slurry dehydrated."
        },
        {
          "type": "p",
          "text": "Fit the sand schedule to the width the fluid can make. Slickwater usually makes a narrower fracture than gel at the same net pressure."
        },
        {
          "type": "p",
          "text": "After the pumps stop, judge breaker and residue with cleanup and conductivity, not only with the viscosity cup from the job."
        },
        {
          "type": "p",
          "text": "In the review, compare pad volume, leakoff signs, and any early screen-out. A short pad shows up when sand arrives."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "Why do slickwater and HVFR fluids dominate many US land shale jobs?",
      "answer": "They place large sand volumes at high rate. They carry sand by rate more than by viscosity."
    },
    {
      "question": "When does a design still need linear or crosslinked gel?",
      "answer": "When it needs more viscosity, more width, or better sand transport at lower rate. Temperature and pH decide which crosslinker family fits."
    },
    {
      "question": "The pad is sized only to fill the hole. What fracture problem does that miss?",
      "answer": "Leakoff. The pad is proppant-free fluid that creates width and length before sand arrives. Too little pad lets the later slurry dehydrate and screen out."
    },
    {
      "question": "What is the breaker tradeoff against pack conductivity?",
      "answer": "Enough breaker to clean the pack, not so much that the fluid dies before the sand is placed. Encapsulated breakers help put breaker in the fracture."
    },
    {
      "question": "A design still uses diesel or gelled oil. What do you confirm before pumping?",
      "answer": "Fire hazard controls and UIC or permit status. Most current land work is water-based."
    },
    {
      "question": "What pack-void planning volume does the seasoned fluid example produce?",
      "answer": "About 1,553 gallons."
    }
  ],
  calculatorLinks: [
    { label: 'Rules of Four', tab: 'hydration', toolId: 'hydration__rules-of-four-converter' },
    { label: 'AVF / yield', tab: 'sand', toolId: 'sand__avf-cfr-yield-slurry-density' },
    { label: 'Open Hydration calculators', tab: 'hydration' }
  ],
  keywords:
    'frac fluids seasoned slickwater hvfr produced water breaker residue fluid loss temperature compatibility',
};
