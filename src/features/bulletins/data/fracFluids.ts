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
    'Read the SDS. Wear the PPE on the label. Biocides, oxidizers, methanol, and diesel each have their own hazards.',
  ],
  concepts: [
    'The treating fluid opens the fracture and carries proppant. Water is the usual base. Produced or recycled water is common and has to be checked for salt, iron, and bacteria.',
    'A friction reducer (FR) cuts pipe friction so the pumps can move more rate. A high-viscosity friction reducer (HVFR) also adds some sand-carrying ability.',
    'Guar and similar gelling agents thicken water. A crosslinker ties gel strands together and makes a much thicker fluid. A breaker later cuts that viscosity so the well can clean up.',
    'Clay-control salts or liquid clay stabilizers help keep formation clay from swelling. Fluid-loss additives slow leakoff into the rock. Surfactants help prevent emulsions and water blocks.',
    'Biocides kill bacteria that eat gel. They can also harm people. Use the SDS PPE, not a guess.',
    'Oxidizing breakers can intensify a fire. Keep them away from fuels, acids, and other incompatible chemicals.',
    'Methanol and hydrocarbon fluids are fire hazards. Methanol can burn with a flame that is hard to see.',
  ],
  examples: [
    {
      id: 'ff-g-fr',
      title: 'Friction-reducer gallons for a stage',
      scenario: 'A stage is 2,400 bbl of clean fluid. FR is set at 0.50 GPT. How many gallons of FR?',
      formula: 'Gallons = clean barrels × 0.042 × GPT',
      steps: [
        { label: 'Step 1 — Thousand gallons', detail: '2,400 × 0.042 = 100.8.' },
        { label: 'Step 2 — FR gallons', detail: '100.8 × 0.50 = 50.4 gal.' },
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
        { label: 'Step 2 — SDS', detail: 'Section 8 of the SDS lists exposure controls and PPE.' },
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
    },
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
    },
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
    },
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
          "text": "Worked example on frac-fluids-green, Friction-reducer gallons for a stage. A stage is 2,400 bbl of clean fluid. FR is set at 0.50 GPT. How many gallons of FR?"
        },
        {
          "type": "p",
          "text": "The relationship used on frac-fluids-green is: Gallons = clean barrels × 0.042 × GPT"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on frac-fluids-green in order. Step 1 — Thousand gallons: 2,400 × 0.042 = 100.8. Step 2 — FR gallons: 100.8 × 0.50 = 50.4 gal."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on frac-fluids-green is: 50.4 gal of friction reducer. If your number disagrees, check the unit on each line before you change the job."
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
          "text": "Trouble sign 1 on frac-fluids-green: Gel never gains viscosity. A likely cause on frac-fluids-green is Wrong pH, cold water, bacteria, or the gel never hydrated. The action on frac-fluids-green is Tell the blender operator and the supervisor. Do not add extra gel on your own."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on frac-fluids-green: A chemical tote is unlabeled. A likely cause on frac-fluids-green is The GHS label is missing or unreadable. The action on frac-fluids-green is Do not use it. Quarantine the tote and call the supervisor."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on frac-fluids-green: Oxidizer stored next to diesel or acid. A likely cause on frac-fluids-green is Incompatible chemicals were staged together. The action on frac-fluids-green is Separate them per the SDS and tell the supervisor."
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
          "text": "Worked example on frac-fluids-green, Where to look up PPE. A new tote of biocide arrives with a GHS label. Where do you find the required gloves and eye protection?"
        },
        {
          "type": "p",
          "text": "The relationship used on frac-fluids-green is: Use the SDS and the label. Do not copy PPE from a different chemical."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on frac-fluids-green in order. Step 1 — Label: Read the signal word, pictograms, and hazard statements. Step 2 — SDS: Section 8 of the SDS lists exposure controls and PPE."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on frac-fluids-green is: Use that product’s SDS and GHS label. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on frac-fluids-green, PPE from the SDS. A tote of biocide arrives with a GHS label. Where do you find the glove and eye protection?"
        },
        {
          "type": "p",
          "text": "The relationship used on frac-fluids-green is: Use that product SDS and label."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on frac-fluids-green in order. Step 1 — Label: Read the signal word and hazard statements. Step 2 — SDS: Section 8 lists exposure controls and PPE."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on frac-fluids-green is: Use that product SDS and GHS label. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "frac-fluids-green-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on frac-fluids-green, Biocide PPE: Biocides can be toxic by skin contact or inhalation. Wear the gloves, goggles, face shield, and other PPE on the SDS. Latex exam gloves are not a substitute for the glove the SDS names."
        },
        {
          "type": "p",
          "text": "Safety check on frac-fluids-green, Oxidizers and fuels: Keep oxidizing breakers away from fuels, acids, and other incompatibles. Follow the SDS. An oxidizer can make a small fire much worse."
        },
        {
          "type": "p",
          "text": "Safety check on frac-fluids-green, Methanol and hydrocarbons: Treat methanol, diesel, and gelled oil as fire hazards. Control ignition sources and wear flame-resistant clothing when the JSA requires it."
        },
        {
          "type": "list",
          "items": [
            "Before the step on frac-fluids-green, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on frac-fluids-green, call rate and pressure with the units attached.",
            "After the step on frac-fluids-green, write what actually happened, including any reading that did not match the ticket."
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
          "text": "A radio call on frac-fluids-green names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on frac-fluids-green."
        },
        {
          "type": "p",
          "text": "Handoff on frac-fluids-green: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "frac-fluids-green-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "On frac-fluids-green, the fluid on the ticket is the fluid the crew mixes. Check the product name, the concentration, and the water source before the first barrel leaves the tank. If the fluid looks wrong at the blender, the green hand on frac-fluids-green stops and calls the supervisor instead of sending it to the pumps. Write the fluid name and the tank number on the ticket before the stage starts."
        },
        {
          "type": "p",
          "text": "A common miss on frac-fluids-green is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on frac-fluids-green."
        },
        {
          "type": "p",
          "text": "Another miss on frac-fluids-green is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on frac-fluids-green."
        },
        {
          "type": "p",
          "text": "Methanol and hydrocarbon fluids are fire hazards. Methanol can burn with a flame that is hard to see."
        },
        {
          "type": "p",
          "text": "The treating fluid opens the fracture and carries proppant. Water is the usual base. Produced or recycled water is common and has to be checked for salt, iron, and bacteria. On frac-fluids-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A friction reducer (FR) cuts pipe friction so the pumps can move more rate. A high-viscosity friction reducer (HVFR) also adds some sand-carrying ability. On frac-fluids-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Guar and similar gelling agents thicken water. A crosslinker ties gel strands together and makes a much thicker fluid. A breaker later cuts that viscosity so the well can clean up. On frac-fluids-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Clay-control salts or liquid clay stabilizers help keep formation clay from swelling. Fluid-loss additives slow leakoff into the rock. Surfactants help prevent emulsions and water blocks. On frac-fluids-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Biocides kill bacteria that eat gel. They can also harm people. Use the SDS PPE, not a guess. On frac-fluids-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Oxidizing breakers can intensify a fire. Keep them away from fuels, acids, and other incompatible chemicals. On frac-fluids-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Methanol and hydrocarbon fluids are fire hazards. Methanol can burn with a flame that is hard to see. On frac-fluids-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "The treating fluid opens the fracture and carries proppant. Water is the usual base. Produced or recycled water is common and has to be checked for salt, iron, and bacteria. On frac-fluids-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A friction reducer (FR) cuts pipe friction so the pumps can move more rate. A high-viscosity friction reducer (HVFR) also adds some sand-carrying ability. On frac-fluids-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Guar and similar gelling agents thicken water. A crosslinker ties gel strands together and makes a much thicker fluid. A breaker later cuts that viscosity so the well can clean up. On frac-fluids-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Clay-control salts or liquid clay stabilizers help keep formation clay from swelling. Fluid-loss additives slow leakoff into the rock. Surfactants help prevent emulsions and water blocks. On frac-fluids-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Biocides kill bacteria that eat gel. They can also harm people. Use the SDS PPE, not a guess. On frac-fluids-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Oxidizing breakers can intensify a fire. Keep them away from fuels, acids, and other incompatible chemicals. On frac-fluids-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-green, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On frac-fluids-green, what is the working rule in concept 1?",
      "answer": "The treating fluid opens the fracture and carries proppant. Water is the usual base. Produced or recycled water is common and has to be checked for salt, iron, and bacteria."
    },
    {
      "question": "On frac-fluids-green, what is the working rule in concept 2?",
      "answer": "A friction reducer (FR) cuts pipe friction so the pumps can move more rate. A high-viscosity friction reducer (HVFR) also adds some sand-carrying ability."
    },
    {
      "question": "On frac-fluids-green, what is the working rule in concept 3?",
      "answer": "Guar and similar gelling agents thicken water. A crosslinker ties gel strands together and makes a much thicker fluid. A breaker later cuts that viscosity so the well can clean up."
    },
    {
      "question": "On frac-fluids-green, what is the working rule in concept 4?",
      "answer": "Clay-control salts or liquid clay stabilizers help keep formation clay from swelling. Fluid-loss additives slow leakoff into the rock. Surfactants help prevent emulsions and water blocks."
    },
    {
      "question": "On frac-fluids-green, what is the working rule in concept 5?",
      "answer": "Biocides kill bacteria that eat gel. They can also harm people. Use the SDS PPE, not a guess."
    },
    {
      "question": "On frac-fluids-green, what answer does the example 'Friction-reducer gallons for a stage' produce?",
      "answer": "50.4 gal of friction reducer"
    }
  ],
  calculatorLinks: [
    { label: 'GPT ↔ GPM', tab: 'chem', toolId: 'chem__gpt-gpm-converter' },
    { label: 'Rules of Four', tab: 'hydration', toolId: 'hydration__rules-of-four-converter' },
    { label: 'Open Chem calculators', tab: 'chem' },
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
    'Bucket-test every additive that matters. A meter reading is not a substitute for a timed catch.',
  ],
  concepts: [
    'pH controls hydration, crosslink, clay behavior, and break. Measure it; do not assume the last well’s water is the same.',
    'Guar hydrates across a wider pH range than some cellulose gels. Cold water and high salt slow hydration.',
    'Crosslink depends on polymer, metal or borate type, pH, temperature, and shear. Delayed crosslinkers keep viscosity down in the pipe and build it in the fracture.',
    'Enzyme breakers work in a narrower temperature and pH window. Oxidizing breakers such as persulfates work hotter and become unstable at high temperature. Encapsulated breakers delay the release.',
    'A stabilizer can protect gel at high temperature. Some stabilizers fight oxidizing breakers. Do not mix concentrates of incompatible products.',
    'Produced water can carry salt, iron, bacteria, and oil. HVFRs are often chosen because they tolerate higher salt than older freshwater FRs. Still run the compatibility checks the design requires.',
    'Diesel in a frac fluid is not a casual choice. Underground injection of diesel fuels for hydraulic fracturing needs a UIC permit. Most current land jobs stay on water-based fluids.',
  ],
  examples: [
    {
      id: 'ff-e-bucket',
      title: 'Bucket-test GPM',
      scenario: 'You catch 1.50 gal of FR in 22 seconds. What is the actual GPM?',
      formula: 'GPM = gallons × 60 ÷ seconds',
      steps: [
        { label: 'Step 1 — Multiply', detail: '1.50 × 60 = 90.' },
        { label: 'Step 2 — Divide', detail: '90 ÷ 22 = 4.091 GPM.' },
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
        { label: 'Step 2 — GPT', detail: '4.091 ÷ 3.276 = 1.249 GPT.' },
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
        { label: 'Step 2 — Pounds', detail: '6.72 × 20 = 134.4 lb.' },
      ],
      answer: '134.4 lb of dry gel',
    },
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
    },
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
    },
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
          "text": "The pad is pumped with no sand so the fracture has width before the first sand arrives. If the first sand hits and pressure turns up hard, the fracture may not have been wide enough yet on frac-fluids-experienced. Call it. Do not add rate on your own."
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
          "text": "Worked example on frac-fluids-experienced, Bucket-test GPM. You catch 1.50 gal of FR in 22 seconds. What is the actual GPM?"
        },
        {
          "type": "p",
          "text": "The relationship used on frac-fluids-experienced is: GPM = gallons × 60 ÷ seconds"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on frac-fluids-experienced in order. Step 1 — Multiply: 1.50 × 60 = 90. Step 2 — Divide: 90 ÷ 22 = 4.091 GPM."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on frac-fluids-experienced is: 4.09 GPM. If your number disagrees, check the unit on each line before you change the job."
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
          "text": "Trouble sign 1 on frac-fluids-experienced: Crosslink never shows up at the wellhead sample. A likely cause on frac-fluids-experienced is pH out of range, wrong crosslinker rate, cold fluid, or a missed additive. The action on frac-fluids-experienced is Check pH, rates, and lineup. Do not keep pumping a fluid that will not carry sand."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on frac-fluids-experienced: Gel breaks in the tanks overnight. A likely cause on frac-fluids-experienced is Bacteria, leftover enzyme, or heat. The action on frac-fluids-experienced is Check biocide, tank cleanliness, and viscosity before the next stage."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on frac-fluids-experienced: FR bucket test disagrees with the meter. A likely cause on frac-fluids-experienced is Wrong K-factor, air, or a bad catch. The action on frac-fluids-experienced is Repeat the catch, then recalibrate. Do not “fix” a bad meter by changing GPT."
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
          "text": "Worked example on frac-fluids-experienced, GPT from that catch. The same 4.091 GPM is going into 78 BPM clean. What GPT is that?"
        },
        {
          "type": "p",
          "text": "The relationship used on frac-fluids-experienced is: GPT = GPM ÷ (BPM × 0.042)"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on frac-fluids-experienced in order. Step 1 — Clean thousand-gal/min: 78 × 0.042 = 3.276. Step 2 — GPT: 4.091 ÷ 3.276 = 1.249 GPT."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on frac-fluids-experienced is: 1.25 GPT. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on frac-fluids-experienced, Dry gel pounds for a 20 lb system. A 160 bbl tub will be gelled to 20 lb per thousand gallons. How many pounds of dry gel?"
        },
        {
          "type": "p",
          "text": "The relationship used on frac-fluids-experienced is: Pounds = tub barrels × 0.042 × lb per thousand gallons"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on frac-fluids-experienced in order. Step 1 — Thousand gallons: 160 × 0.042 = 6.72. Step 2 — Pounds: 6.72 × 20 = 134.4 lb."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on frac-fluids-experienced is: 134.4 lb of dry gel. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "frac-fluids-experienced-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on frac-fluids-experienced, pH chemicals are corrosives: Caustic, acids, and buffers need the SDS PPE. Add chemicals in the order the mix procedure gives."
        },
        {
          "type": "p",
          "text": "Safety check on frac-fluids-experienced, Do not mix oxidizer concentrates with stabilizers or fuels: Keep incompatible concentrates apart. Follow the SDS for storage and spill response."
        },
        {
          "type": "list",
          "items": [
            "Before the step on frac-fluids-experienced, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on frac-fluids-experienced, call rate and pressure with the units attached.",
            "After the step on frac-fluids-experienced, write what actually happened, including any reading that did not match the ticket."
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
          "text": "A radio call on frac-fluids-experienced names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on frac-fluids-experienced."
        },
        {
          "type": "p",
          "text": "Handoff on frac-fluids-experienced: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "frac-fluids-experienced-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "On frac-fluids-experienced, a fluid change during the job changes friction and sand transport together. Call the change, watch treating pressure and density, and do not treat the next pressure reading as if the old fluid were still in the pipe. The experienced hand on frac-fluids-experienced confirms the new fluid matches the ticket before the sand schedule continues."
        },
        {
          "type": "p",
          "text": "A common miss on frac-fluids-experienced is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on frac-fluids-experienced."
        },
        {
          "type": "p",
          "text": "Another miss on frac-fluids-experienced is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on frac-fluids-experienced."
        },
        {
          "type": "p",
          "text": "Diesel in a frac fluid is not a casual choice. Underground injection of diesel fuels for hydraulic fracturing needs a UIC permit. Most current land jobs stay on water-based fluids."
        },
        {
          "type": "p",
          "text": "pH controls hydration, crosslink, clay behavior, and break. Measure it; do not assume the last well’s water is the same. On frac-fluids-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Guar hydrates across a wider pH range than some cellulose gels. Cold water and high salt slow hydration. On frac-fluids-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Crosslink depends on polymer, metal or borate type, pH, temperature, and shear. Delayed crosslinkers keep viscosity down in the pipe and build it in the fracture. On frac-fluids-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Enzyme breakers work in a narrower temperature and pH window. Oxidizing breakers such as persulfates work hotter and become unstable at high temperature. Encapsulated breakers delay the release. On frac-fluids-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A stabilizer can protect gel at high temperature. Some stabilizers fight oxidizing breakers. Do not mix concentrates of incompatible products. On frac-fluids-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Produced water can carry salt, iron, bacteria, and oil. HVFRs are often chosen because they tolerate higher salt than older freshwater FRs. Still run the compatibility checks the design requires. On frac-fluids-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Diesel in a frac fluid is not a casual choice. Underground injection of diesel fuels for hydraulic fracturing needs a UIC permit. Most current land jobs stay on water-based fluids. On frac-fluids-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "pH controls hydration, crosslink, clay behavior, and break. Measure it; do not assume the last well’s water is the same. On frac-fluids-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Guar hydrates across a wider pH range than some cellulose gels. Cold water and high salt slow hydration. On frac-fluids-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Crosslink depends on polymer, metal or borate type, pH, temperature, and shear. Delayed crosslinkers keep viscosity down in the pipe and build it in the fracture. On frac-fluids-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Enzyme breakers work in a narrower temperature and pH window. Oxidizing breakers such as persulfates work hotter and become unstable at high temperature. Encapsulated breakers delay the release. On frac-fluids-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A stabilizer can protect gel at high temperature. Some stabilizers fight oxidizing breakers. Do not mix concentrates of incompatible products. On frac-fluids-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Produced water can carry salt, iron, bacteria, and oil. HVFRs are often chosen because they tolerate higher salt than older freshwater FRs. Still run the compatibility checks the design requires. On frac-fluids-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Diesel in a frac fluid is not a casual choice. Underground injection of diesel fuels for hydraulic fracturing needs a UIC permit. Most current land jobs stay on water-based fluids. On frac-fluids-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "pH controls hydration, crosslink, clay behavior, and break. Measure it; do not assume the last well’s water is the same. On frac-fluids-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-experienced, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On frac-fluids-experienced, what is the working rule in concept 1?",
      "answer": "pH controls hydration, crosslink, clay behavior, and break. Measure it; do not assume the last well’s water is the same."
    },
    {
      "question": "On frac-fluids-experienced, what is the working rule in concept 2?",
      "answer": "Guar hydrates across a wider pH range than some cellulose gels. Cold water and high salt slow hydration."
    },
    {
      "question": "On frac-fluids-experienced, what is the working rule in concept 3?",
      "answer": "Crosslink depends on polymer, metal or borate type, pH, temperature, and shear. Delayed crosslinkers keep viscosity down in the pipe and build it in the fracture."
    },
    {
      "question": "On frac-fluids-experienced, what is the working rule in concept 4?",
      "answer": "Enzyme breakers work in a narrower temperature and pH window. Oxidizing breakers such as persulfates work hotter and become unstable at high temperature. Encapsulated breakers delay the release."
    },
    {
      "question": "On frac-fluids-experienced, what is the working rule in concept 5?",
      "answer": "A stabilizer can protect gel at high temperature. Some stabilizers fight oxidizing breakers. Do not mix concentrates of incompatible products."
    },
    {
      "question": "On frac-fluids-experienced, what answer does the example 'Bucket-test GPM' produce?",
      "answer": "4.09 GPM"
    }
  ],
  calculatorLinks: [
    { label: 'Bucket test adjustments', tab: 'blender', toolId: 'blender__bucket-test-time-adjustments' },
    { label: 'LGA rate', tab: 'hydration', toolId: 'hydration__liquid-gel-automation-lga-rate' },
    { label: 'Open Hydration calculators', tab: 'hydration' },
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
    'Residue, unbroken gel, and incompatible produced water damage the well even when the pump chart looks fine.',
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
    'Filter-cake cleanup volume can be estimated from proppant void space. A common planning form is about 3/7 of proppant pounds times absolute volume factor.',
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
        { label: 'Step 2 — Void estimate', detail: '3/7 × 3,624 = 1,553 gal.' },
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
        { label: 'Step 2 — BHST', detail: '80 + 86.4 = 166.4°F.' },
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
        { label: 'Step 2 — Breaker', detail: '134.4 × 0.40 = 53.76 gal.' },
      ],
      answer: '53.76 gal of breaker',
    },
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
    },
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
    },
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
          "text": "Fluid choice trades leakoff control, sand transport, pipe friction, and the residue left in the pack. A thin fluid leaks off faster and needs rate to carry sand. A thicker fluid carries sand at lower rate and can leave more residue if the breaker does not finish on frac-fluids-seasoned."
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
          "text": "Worked example on frac-fluids-seasoned, Planning volume to treat a proppant pack. A stage placed 80,000 lb of sand with AVF 0.0453 gal/lb. Estimate a pack-void treatment volume with the 3/7 planning factor."
        },
        {
          "type": "p",
          "text": "The relationship used on frac-fluids-seasoned is: Volume (gal) ≈ 3/7 × proppant lb × AVF"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on frac-fluids-seasoned in order. Step 1 — Proppant volume: 80,000 × 0.0453 = 3,624 gal. Step 2 — Void estimate: 3/7 × 3,624 = 1,553 gal."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on frac-fluids-seasoned is: About 1,553 gal as a pack-void planning volume. If your number disagrees, check the unit on each line before you change the job."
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
          "text": "Trouble sign 1 on frac-fluids-seasoned: High treating pressure on a slickwater stage with produced water. A likely cause on frac-fluids-seasoned is FR not inverted, salt killing friction reduction, or iron/oil in the water. The action on frac-fluids-seasoned is Check water quality and FR hydration. Do not assume freshwater FR performance."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on frac-fluids-seasoned: Good pump chart, poor production. A likely cause on frac-fluids-seasoned is Residue, unbroken gel, or fluid-loss additive left in the pack. The action on frac-fluids-seasoned is Review breaker, shut-in, and cleanup. Conductivity is a fluid problem as well as a sand problem."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on frac-fluids-seasoned: Crosslinked fluid dies early on a hot well. A likely cause on frac-fluids-seasoned is Breaker too aggressive, stabilizer missing, or temperature higher than the design. The action on frac-fluids-seasoned is Compare BHST, breaker type, and stabilizer with the design before the next stage."
        },
        {
          "type": "p",
          "text": "Compatibility means the fluid, the crude, the clay, and the produced water can meet without emulsion, sludge, or scale. Test live and spent fluids when the design calls for it."
        },
        {
          "type": "p",
          "text": "A fluid that looked slick on fresh water can lose friction reduction when produced water brings salt and iron on frac-fluids-seasoned. Check the water source before blaming the pumps for a treating-pressure increase."
        }
      ]
    },
    {
      "id": "frac-fluids-seasoned-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example on frac-fluids-seasoned, Bottom-hole static temperature. Surface temperature for the estimate is 80°F. Thermal gradient is 1.2°F per 100 ft. Mid-perf depth is 7,200 ft. Estimate BHST."
        },
        {
          "type": "p",
          "text": "The relationship used on frac-fluids-seasoned is: BHST = surface temperature + (gradient ÷ 100) × depth"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on frac-fluids-seasoned in order. Step 1 — Temperature rise: 1.2 × 7,200 / 100 = 86.4°F. Step 2 — BHST: 80 + 86.4 = 166.4°F."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on frac-fluids-seasoned is: 166.4°F estimated BHST. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on frac-fluids-seasoned, Breaker gallons from a GPT setpoint. Clean volume is 3,200 bbl. Breaker is designed at 0.40 GPT on the fly."
        },
        {
          "type": "p",
          "text": "The relationship used on frac-fluids-seasoned is: Gallons = bbl × 0.042 × GPT"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on frac-fluids-seasoned in order. Step 1 — Thousand gallons: 3,200 × 0.042 = 134.4. Step 2 — Breaker: 134.4 × 0.40 = 53.76 gal."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on frac-fluids-seasoned is: 53.76 gal of breaker. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Proppant transport and fracture width are linked. If the fluid cannot hold sand until the fracture closes, sand settles and the propped height is less than the created height on frac-fluids-seasoned. Watch density and the sand schedule together when the fluid system changes mid-job."
        }
      ]
    },
    {
      "id": "frac-fluids-seasoned-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on frac-fluids-seasoned, Diesel and hydrocarbon fluids: If a design still uses diesel or gelled oil, treat it as a fire hazard and confirm the UIC / permit status before pumping. Most current land work is water-based."
        },
        {
          "type": "p",
          "text": "Safety check on frac-fluids-seasoned, Do not swap fluid systems on the fly: A last-minute change in FR, gel, or water source can drop sand or damage the well. Get the design change from the treater."
        },
        {
          "type": "list",
          "items": [
            "Before the step on frac-fluids-seasoned, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on frac-fluids-seasoned, call rate and pressure with the units attached.",
            "After the step on frac-fluids-seasoned, write what actually happened, including any reading that did not match the ticket."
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
          "text": "A radio call on frac-fluids-seasoned names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on frac-fluids-seasoned."
        },
        {
          "type": "p",
          "text": "Handoff on frac-fluids-seasoned: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "frac-fluids-seasoned-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss on frac-fluids-seasoned is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on frac-fluids-seasoned."
        },
        {
          "type": "p",
          "text": "Another miss on frac-fluids-seasoned is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on frac-fluids-seasoned."
        },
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
          "text": "Slickwater and HVFR fluids dominate many US land shale jobs because they place large sand volumes at high rate. They carry sand by rate more than by viscosity. On frac-fluids-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Linear and crosslinked gels are used when the design needs more viscosity, more width, or better sand transport at lower rate. Temperature and pH decide which crosslinker family fits. On frac-fluids-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Fluid loss controls fracture size. Too much leakoff shortens the fracture; too much residue from a fluid-loss additive can hurt conductivity. On frac-fluids-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Breaker loading versus conductivity: enough breaker to clean the pack, not so much that the fluid dies before the sand is placed. Encapsulated breakers help put breaker in the fracture without killing the fluid in the pipe. On frac-fluids-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Guar leaves more residue than derivatized guar or cellulose. Residue and filter cake are conductivity problems, not just viscosity problems. On frac-fluids-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Compatibility means the fluid, the crude, the clay, and the produced water can meet without emulsion, sludge, or scale. Test live and spent fluids when the design calls for it. On frac-fluids-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Foam and emulsion fluids cut water volume and help leakoff control. They bring their own rate, quality, and flowback rules. On frac-fluids-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Viscoelastic surfactant fluids thicken without a polymer residue. They still need a compatibility check with the water and the crude. A field viscometer reading is a QC check, not a substitute for the lab design. On frac-fluids-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Filter-cake cleanup volume can be estimated from proppant void space. A common planning form is about 3/7 of proppant pounds times absolute volume factor. On frac-fluids-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Slickwater and HVFR fluids dominate many US land shale jobs because they place large sand volumes at high rate. They carry sand by rate more than by viscosity. On frac-fluids-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on frac-fluids-seasoned, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On frac-fluids-seasoned, what is the working rule in concept 1?",
      "answer": "Slickwater and HVFR fluids dominate many US land shale jobs because they place large sand volumes at high rate. They carry sand by rate more than by viscosity."
    },
    {
      "question": "On frac-fluids-seasoned, what is the working rule in concept 2?",
      "answer": "Linear and crosslinked gels are used when the design needs more viscosity, more width, or better sand transport at lower rate. Temperature and pH decide which crosslinker family fits."
    },
    {
      "question": "On frac-fluids-seasoned, what is the working rule in concept 3?",
      "answer": "Fluid loss controls fracture size. Too much leakoff shortens the fracture; too much residue from a fluid-loss additive can hurt conductivity."
    },
    {
      "question": "On frac-fluids-seasoned, what is the working rule in concept 4?",
      "answer": "Breaker loading versus conductivity: enough breaker to clean the pack, not so much that the fluid dies before the sand is placed. Encapsulated breakers help put breaker in the fracture without killing the fluid in the pipe."
    },
    {
      "question": "On frac-fluids-seasoned, what is the working rule in concept 5?",
      "answer": "Guar leaves more residue than derivatized guar or cellulose. Residue and filter cake are conductivity problems, not just viscosity problems."
    },
    {
      "question": "On frac-fluids-seasoned, what answer does the example 'Planning volume to treat a proppant pack' produce?",
      "answer": "About 1,553 gal as a pack-void planning volume"
    }
  ],
  calculatorLinks: [
    { label: 'Rules of Four', tab: 'hydration', toolId: 'hydration__rules-of-four-converter' },
    { label: 'AVF / yield', tab: 'sand', toolId: 'sand__avf-cfr-yield-slurry-density' },
    { label: 'Open Hydration calculators', tab: 'hydration' },
  ],
  keywords:
    'frac fluids seasoned slickwater hvfr produced water breaker residue fluid loss temperature compatibility',
};
