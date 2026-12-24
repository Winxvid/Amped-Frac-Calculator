import type { FieldBulletin } from '../types';

export const HP_PUMPS_GREEN: FieldBulletin = {
  id: 'hp-pumps-green',
  section: 'hp-pumps',
  level: 'green',
  topic: 'hp-pumps',
  sectionLabel: 'HP Pumps',
  title: 'High-Pressure Pumps for New Hands',
  subtitle: 'Power end, fluid end, what HHP means, and when to stay clear',
  readMinutes: 5,
  accent: '#065f46',
  accentSoft: '#d1fae5',
  tldr: [
    'A frac pump has a power end that turns rotation into plunger strokes, and a fluid end that moves the slurry.',
    'Hydraulic horsepower = barrels per minute × pressure ÷ 40.8.',
    'Stay out of the iron. If a pump knocks, loses oil pressure, or the rate fades, call the supervisor.',
  ],
  concepts: [
    'Land fleets today commonly run high-horsepower pumps in the 2,250–2,500 hp class. Some are quintuplex (five plungers) and some are triplex. Some fleets are diesel, some dual-fuel, and some electric. The data plate on the pump in front of you is what counts.',
    'The power end houses the crank, rods, and lubrication. The fluid end holds the plungers, suction valves, and discharge valves. A spacer or stay-rod section keeps slurry out of the power end.',
    'Plungers pull fluid in on the suction stroke and push it out on the discharge stroke. Valves make that flow go one way.',
    'Hydraulic horsepower (HHP) is the power put into the fluid. It is not the same as engine horsepower.',
    'Pumps need a flooded suction from the blender. A starving pump knocks, loses rate, and can damage the fluid end.',
    'Pressure, rate, and rod-load limits vary by model and fluid end. Read the data plate or the manufacturer chart. Do not use a number from a different pump.',
  ],
  examples: [
    {
      id: 'hpp-g-hhp',
      title: 'HHP for one pump',
      scenario: 'One pump is making 8.5 BPM at 9,200 psi. How much hydraulic horsepower is that?',
      formula: 'HHP = BPM × psi ÷ 40.8',
      steps: [
        { label: 'Step 1 — Multiply', detail: '8.5 × 9,200 = 78,200.' },
        { label: 'Step 2 — Divide', detail: '78,200 ÷ 40.8 = 1,916.7 HHP.' },
      ],
      answer: '1,917 HHP',
    },
    {
      id: 'hpp-g-fleet',
      title: 'Fleet HHP from total rate',
      scenario: 'The spread is pumping 72 BPM at 8,400 psi. Find total HHP.',
      formula: 'HHP = BPM × psi ÷ 40.8',
      steps: [
        { label: 'Step 1 — Multiply', detail: '72 × 8,400 = 604,800.' },
        { label: 'Step 2 — Divide', detail: '604,800 ÷ 40.8 = 14,823.5 HHP.' },
      ],
      answer: '14,824 HHP',
    },
    {
      id: "hpp-g-hhp2",
      title: "HHP at a second rate",
      scenario: "One pump is making 6 BPM at 8,160 psi. Find hydraulic horsepower.",
      formula: "HHP = BPM times psi divided by 40.8.",
      steps: [
        { label: "Step 1 — Multiply", detail: "6 times 8,160 = 48,960." },
        { label: "Step 2 — Divide", detail: "48,960 divided by 40.8 = 1,200 HHP." }
      ],
      answer: "1,200 HHP",
    },
  ],
  troubleshooting: [
    {
      see: 'Pump knocking with low suction pressure',
      cause: 'The blender is not keeping up, or a suction hose is collapsed',
      action: 'Get clear of the iron and tell the pump operator. Do not walk up to a knocking pump.',
    },
    {
      see: 'Oil pressure low or oil temperature high',
      cause: 'Lube problem, cooler problem, or low oil',
      action: 'Call the supervisor. A dry power end can destroy itself quickly.',
    },
    {
      see: 'One pump making less rate than the others at the same throttle',
      cause: 'Washed valve, leaking packing, or a suction problem on that pump',
      action: 'Report it. Do not try to open a fluid end while the line is pressured.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Stay out of the line of fire',
      body: 'Treat every discharge line as live. Follow the exclusion zone on the JSA during tests and stage start-up.',
    },
    {
      tone: 'amber',
      title: 'Use the pump in front of you',
      body: 'Limits from another model or an old course chart do not apply. Use the data plate, the manufacturer chart, and the Rod Load checker.',
    },
  ],
  sections: [
    {
      "id": "hp-pumps-green-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Land fleets today commonly run high-horsepower pumps in the 2,250–2,500 hp class. Some are quintuplex (five plungers) and some are triplex. Some fleets are diesel, some dual-fuel, and some electric. The data plate on the pump in front of you is what counts."
        }
      ]
    },
    {
      "id": "hp-pumps-green-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "The power end houses the crank, rods, and lubrication. The fluid end holds the plungers, suction valves, and discharge valves. A spacer or stay-rod section keeps slurry out of the power end."
        },
        {
          "type": "p",
          "text": "Plungers pull fluid in on the suction stroke and push it out on the discharge stroke. Valves make that flow go one way."
        },
        {
          "type": "p",
          "text": "Worked example, HHP for one pump. One pump is making 8.5 BPM at 9,200 psi. How much hydraulic horsepower is that?"
        },
        {
          "type": "p",
          "text": "The relationship used is: HHP = BPM × psi ÷ 40.8"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Multiply: 8.5 × 9,200 = 78,200. Step 2 — Divide: 78,200 ÷ 40.8 = 1,916.7 HHP."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 1,917 HHP. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "hp-pumps-green-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Hydraulic horsepower (HHP) is the power put into the fluid. It is not the same as engine horsepower."
        },
        {
          "type": "p",
          "text": "Pumps need a flooded suction from the blender. A starving pump knocks, loses rate, and can damage the fluid end."
        }
      ]
    },
    {
      "id": "hp-pumps-green-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1: Pump knocking with low suction pressure. A likely cause is the blender is not keeping up, or a suction hose is collapsed. The action is get clear of the iron and tell the pump operator. Do not walk up to a knocking pump."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Oil pressure low or oil temperature high. A likely cause is lube problem, cooler problem, or low oil. The action is call the supervisor. A dry power end can destroy itself quickly."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: One pump making less rate than the others at the same throttle. A likely cause is washed valve, leaking packing, or a suction problem on that pump. The action is report it. Do not try to open a fluid end while the line is pressured."
        },
        {
          "type": "p",
          "text": "Pressure, rate, and rod-load limits vary by model and fluid end. Read the data plate or the manufacturer chart. Do not use a number from a different pump."
        }
      ]
    },
    {
      "id": "hp-pumps-green-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example, Fleet HHP from total rate. The spread is pumping 72 BPM at 8,400 psi. Find total HHP."
        },
        {
          "type": "p",
          "text": "The relationship used is: HHP = BPM × psi ÷ 40.8"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Multiply: 72 × 8,400 = 604,800. Step 2 — Divide: 604,800 ÷ 40.8 = 14,823.5 HHP."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 14,824 HHP. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, HHP at a second rate. One pump is making 6 BPM at 8,160 psi. Find hydraulic horsepower."
        },
        {
          "type": "p",
          "text": "The relationship used is: HHP = BPM times psi divided by 40.8."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Multiply: 6 times 8,160 = 48,960. Step 2 — Divide: 48,960 divided by 40.8 = 1,200 HHP."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 1,200 HHP. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "hp-pumps-green-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Stay out of the line of fire: Treat every discharge line as live. Follow the exclusion zone on the JSA during tests and stage start-up."
        },
        {
          "type": "p",
          "text": "Safety check, Use the pump in front of you: Limits from another model or an old course chart do not apply. Use the data plate, the manufacturer chart, and the Rod Load checker."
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
      "id": "hp-pumps-green-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call names the reading, the unit, and the step in progress. On the HP Pumps Green Hat handbook, a call that only says something looks wrong is not enough for the person who has to act."
        },
        {
          "type": "p",
          "text": "On the HP Pumps Green Hat handoff, the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "hp-pumps-green-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss is fixing the symptom. On the HP Pumps Green Hat job, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse."
        },
        {
          "type": "p",
          "text": "Another miss is trusting a number copied from the last well. The HP Pumps Green Hat ticket is the limit for this job, and the job procedure wins when the two disagree."
        },
        {
          "type": "p",
          "text": "Land fleets today commonly run high-horsepower pumps in the 2,250–2,500 hp class. Some are quintuplex (five plungers) and some are triplex. Some fleets are diesel, some dual-fuel, and some electric. The data plate on the pump in front of you is what counts. On hp-pumps-green, the green hand applies that HP Pumps Green Hat point before the next ticket line is accepted. On the HP Pumps Green Hat ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "The power end houses the crank, rods, and lubrication. The fluid end holds the plungers, suction valves, and discharge valves. A spacer or stay-rod section keeps slurry out of the power end. On hp-pumps-green, the green hand applies that HP Pumps Green Hat point before the next ticket line is accepted. On the HP Pumps Green Hat ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Plungers pull fluid in on the suction stroke and push it out on the discharge stroke. Valves make that flow go one way. On hp-pumps-green, the green hand applies that HP Pumps Green Hat point before the next ticket line is accepted. On the HP Pumps Green Hat ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Hydraulic horsepower (HHP) is the power put into the fluid. It is not the same as engine horsepower. On hp-pumps-green, the green hand applies that HP Pumps Green Hat point before the next ticket line is accepted. On the HP Pumps Green Hat ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Pumps need a flooded suction from the blender. A starving pump knocks, loses rate, and can damage the fluid end. On hp-pumps-green, the green hand applies that HP Pumps Green Hat point before the next ticket line is accepted. On the HP Pumps Green Hat ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Pressure, rate, and rod-load limits vary by model and fluid end. Read the data plate or the manufacturer chart. Do not use a number from a different pump. On hp-pumps-green, the green hand applies that HP Pumps Green Hat point before the next ticket line is accepted. On the HP Pumps Green Hat ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Land fleets today commonly run high-horsepower pumps in the 2,250–2,500 hp class. Some are quintuplex (five plungers) and some are triplex. Some fleets are diesel, some dual-fuel, and some electric. The data plate on the pump in front of you is what counts. On hp-pumps-green, the green hand applies that HP Pumps Green Hat point before the next ticket line is accepted. On the HP Pumps Green Hat ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "The power end houses the crank, rods, and lubrication. The fluid end holds the plungers, suction valves, and discharge valves. A spacer or stay-rod section keeps slurry out of the power end. On hp-pumps-green, the green hand applies that HP Pumps Green Hat point before the next ticket line is accepted. On the HP Pumps Green Hat ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Plungers pull fluid in on the suction stroke and push it out on the discharge stroke. Valves make that flow go one way. On hp-pumps-green, the green hand applies that HP Pumps Green Hat point before the next ticket line is accepted. On the HP Pumps Green Hat ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Hydraulic horsepower (HHP) is the power put into the fluid. It is not the same as engine horsepower. On hp-pumps-green, the green hand applies that HP Pumps Green Hat point before the next ticket line is accepted. On the HP Pumps Green Hat ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Pumps need a flooded suction from the blender. A starving pump knocks, loses rate, and can damage the fluid end. On hp-pumps-green, the green hand applies that HP Pumps Green Hat point before the next ticket line is accepted. On the HP Pumps Green Hat ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Pressure, rate, and rod-load limits vary by model and fluid end. Read the data plate or the manufacturer chart. Do not use a number from a different pump. On hp-pumps-green, the green hand applies that HP Pumps Green Hat point before the next ticket line is accepted. On the HP Pumps Green Hat ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Land fleets today commonly run high-horsepower pumps in the 2,250–2,500 hp class. Some are quintuplex (five plungers) and some are triplex. Some fleets are diesel, some dual-fuel, and some electric. The data plate on the pump in front of you is what counts. On hp-pumps-green, the green hand applies that HP Pumps Green Hat point before the next ticket line is accepted. On the HP Pumps Green Hat ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "The power end houses the crank, rods, and lubrication. The fluid end holds the plungers, suction valves, and discharge valves. A spacer or stay-rod section keeps slurry out of the power end. On hp-pumps-green, the green hand applies that HP Pumps Green Hat point before the next ticket line is accepted. On the HP Pumps Green Hat ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Plungers pull fluid in on the suction stroke and push it out on the discharge stroke. Valves make that flow go one way. On hp-pumps-green, the green hand applies that HP Pumps Green Hat point before the next ticket line is accepted. On the HP Pumps Green Hat ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "What should the crew remember from point 1 of this HP Pumps handbook?",
      "answer": "Land fleets today commonly run high-horsepower pumps in the 2,250–2,500 hp class. Some are quintuplex (five plungers) and some are triplex. Some fleets are diesel, some dual-fuel, and some electric. The data plate on the pump in front of you is what counts."
    },
    {
      "question": "What should the crew remember from point 2 of this HP Pumps handbook?",
      "answer": "The power end houses the crank, rods, and lubrication. The fluid end holds the plungers, suction valves, and discharge valves. A spacer or stay-rod section keeps slurry out of the power end."
    },
    {
      "question": "What should the crew remember from point 3 of this HP Pumps handbook?",
      "answer": "Plungers pull fluid in on the suction stroke and push it out on the discharge stroke. Valves make that flow go one way."
    },
    {
      "question": "What should the crew remember from point 4 of this HP Pumps handbook?",
      "answer": "Hydraulic horsepower (HHP) is the power put into the fluid. It is not the same as engine horsepower."
    },
    {
      "question": "What should the crew remember from point 5 of this HP Pumps handbook?",
      "answer": "Pumps need a flooded suction from the blender. A starving pump knocks, loses rate, and can damage the fluid end."
    },
    {
      "question": "What answer does the HP Pumps example HHP for one pump produce?",
      "answer": "1,917 HHP"
    }
  ],
  calculatorLinks: [
    { label: 'Stage energy / HHP', tab: 'hp', toolId: 'hp__stage-energy-analysis' },
    { label: 'Rod load checker', tab: 'hp', toolId: 'hp__rod-load-pump-curve-calculator' },
    { label: 'Open HP calculators', tab: 'hp' },
  ],
  keywords: 'hp pumps green hat quintuplex power end fluid end hhp suction knock data plate',
};

export const HP_PUMPS_EXPERIENCED: FieldBulletin = {
  id: 'hp-pumps-experienced',
  section: 'hp-pumps',
  level: 'experienced',
  topic: 'hp-pumps',
  sectionLabel: 'HP Pumps',
  title: 'Running High-Pressure Pumps',
  subtitle: 'Rod load, fluid-end limits, gears, suction, and deck inspection',
  readMinutes: 6,
  accent: '#065f46',
  accentSoft: '#d1fae5',
  tldr: [
    'Rod load = plunger area × treating pressure. A larger plunger hits the rod-load limit at a lower pressure.',
    'The governing pressure is the lower of the rod-load limit and the fluid-end rating.',
    'Keep suction flooded and stay inside the power-end oil window on the pump you are running.',
  ],
  concepts: [
    'The Rod Load checker lists the pumps this app is built around: SPM TWS 2250 and TWS 2500, CAT WS255, and GD 2500 Q. CAT WS255 and GD 2500 Q are quintuplex. The SPM TWS rows in this app are triplex. Use the row that matches the pump on location.',
    'Plunger area (in²) = π × (bore ÷ 2)². Rod load (lbf) = area × psi. Compare that force to the power-end rating.',
    'Max pressure from rod load = max rod load ÷ plunger area. Then take the lower of that value and the fluid-end max psi.',
    'Displacement uses bbl/rev = plungers × π × bore² × stroke / 38,808. Rate also depends on gear, pinion ratio, and volumetric efficiency.',
    'A higher crank speed and a higher rate make a pump less forgiving of low suction. Boost from the blender has to fill the fluid end on every suction stroke.',
    'Watch valve washouts (rate fade, wash noise), packing leaks, and lube-oil pressure and temperature every stage.',
    'Older course pumps such as the HT-400, HQ-2000, and HT-2000 may still be on a location. Treat them as background. Their limits are model-specific and are not the app defaults.',
  ],
  examples: [
    {
      id: 'hpp-e-rod',
      title: 'Rod load on a 4.5 in plunger at 9,000 psi',
      scenario:
        'A pump with 4.5 in plungers is at 9,000 psi. Find plunger area and rod load. Compare with the Rod Load checker.',
      formula: 'Area = π × (bore ÷ 2)². Rod load = area × psi.',
      steps: [
        { label: 'Step 1 — Area', detail: 'Radius = 2.25 in. Area = π × 2.25² = 15.904 in².' },
        { label: 'Step 2 — Rod load', detail: '15.904 × 9,000 = 143,139 lbf.' },
      ],
      answer: '15.904 in² and 143,139 lbf rod load',
    },
    {
      id: 'hpp-e-maxpsi',
      title: 'Governing max psi on a GD 2500 Q',
      scenario:
        'The Rod Load checker lists a GD 2500 Q at 225,000 lbf and a 12,400 psi fluid end on 4.5 in plungers. Which limit governs?',
      formula: 'Rod-load psi = max rod load ÷ area. Governing psi = the lower of rod-load psi and fluid-end psi.',
      steps: [
        { label: 'Step 1 — Rod-load psi', detail: '225,000 ÷ 15.904 = 14,147 psi.' },
        { label: 'Step 2 — Compare', detail: 'Fluid end is 12,400 psi, which is lower, so the fluid end governs.' },
      ],
      answer: '12,400 psi; the fluid end governs on this GD 2500 Q setup',
    },
    {
      id: 'hpp-e-rate',
      title: 'Pump rate from displacement',
      scenario:
        'A quintuplex with 4.5 in plungers and 8 in stroke turns at 70 crank rpm. Volumetric efficiency is 95%. Find bbl/rev and rate.',
      formula: 'bbl/rev = plungers × π × bore² × stroke / 38,808. Rate = rpm × bbl/rev × efficiency.',
      steps: [
        { label: 'Step 1 — Displacement', detail: '5 × π × 4.5² × 8 / 38,808 = 0.06557 bbl/rev.' },
        { label: 'Step 2 — Rate', detail: '70 × 0.06557 × 0.95 = 4.36 BPM.' },
      ],
      answer: '0.0656 bbl/rev; about 4.36 BPM at 70 rpm and 95% efficiency',
    },
  ],
  troubleshooting: [
    {
      see: 'Rod-load percent in the amber or red band',
      cause: 'Pressure climbed, a larger plunger is installed, or the rating in the calculator is wrong',
      action: 'Confirm bore and OEM rating. Come down on pressure or rate.',
    },
    {
      see: 'Pump knocking with suction pressure low',
      cause: 'Starving blender, too few suction hoses, or a packed strainer',
      action: 'Restore suction, drop rate if needed, and inspect valves after the stage.',
    },
    {
      see: 'Lube oil hot or pressure low',
      cause: 'Cooler fouling, low oil, or a power-end problem',
      action: 'Stay inside the oil window on that pump’s chart. Do not keep pumping a dry or overheating power end.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Never exceed rod load or fluid-end psi',
      body: 'The Rod Load checker is a field aid. The OEM datasheet and company limits win.',
    },
    {
      tone: 'amber',
      title: 'Do not open a fluid end under pressure',
      body: 'Bleed off, lock out, and follow the SOP before any packing or valve work.',
    },
  ],
  sections: [
    {
      "id": "hp-pumps-experienced-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "The Rod Load checker lists the pumps this app is built around: SPM TWS 2250 and TWS 2500, CAT WS255, and GD 2500 Q. CAT WS255 and GD 2500 Q are quintuplex. The SPM TWS rows in this app are triplex. Use the row that matches the pump on location."
        }
      ]
    },
    {
      "id": "hp-pumps-experienced-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Plunger area (in²) = π × (bore ÷ 2)². Rod load (lbf) = area × psi. Compare that force to the power-end rating."
        },
        {
          "type": "p",
          "text": "Max pressure from rod load = max rod load ÷ plunger area. Then take the lower of that value and the fluid-end max psi."
        },
        {
          "type": "p",
          "text": "Worked example, Rod load on a 4.5 in plunger at 9,000 psi. A pump with 4.5 in plungers is at 9,000 psi. Find plunger area and rod load. Compare with the Rod Load checker."
        },
        {
          "type": "p",
          "text": "The relationship used is: Area = π × (bore ÷ 2)². Rod load = area × psi."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Area: Radius = 2.25 in. Area = π × 2.25² = 15.904 in². Step 2 — Rod load: 15.904 × 9,000 = 143,139 lbf."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 15.904 in² and 143,139 lbf rod load. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "hp-pumps-experienced-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Displacement uses bbl/rev = plungers × π × bore² × stroke / 38,808. Rate also depends on gear, pinion ratio, and volumetric efficiency."
        },
        {
          "type": "p",
          "text": "A higher crank speed and a higher rate make a pump less forgiving of low suction. Boost from the blender has to fill the fluid end on every suction stroke."
        }
      ]
    },
    {
      "id": "hp-pumps-experienced-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1: Rod-load percent in the amber or red band. On this Experienced Hand pump check, a likely cause is that pressure climbed, a larger plunger is installed, or the calculator rating is wrong. The action is confirm bore and OEM rating. Come down on pressure or rate."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Pump knocking with suction pressure low. A likely cause is starving blender, too few suction hoses, or a packed strainer. The action is restore suction, drop rate if needed, and inspect valves after the stage."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Lube oil hot or pressure low. A likely cause is cooler fouling, low oil, or a power-end problem. The action is stay inside the oil window on that pump’s chart. Do not keep pumping a dry or overheating power end."
        },
        {
          "type": "p",
          "text": "Watch valve washouts (rate fade, wash noise), packing leaks, and lube-oil pressure and temperature every stage."
        }
      ]
    },
    {
      "id": "hp-pumps-experienced-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example, Governing max psi on a GD 2500 Q. The Rod Load checker lists a GD 2500 Q at 225,000 lbf and a 12,400 psi fluid end on 4.5 in plungers. Which limit governs?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Rod-load psi = max rod load ÷ area. Governing psi = the lower of rod-load psi and fluid-end psi."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Rod-load psi: 225,000 ÷ 15.904 = 14,147 psi. Step 2 — Compare: Fluid end is 12,400 psi, which is lower, so the fluid end governs."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 12,400 psi; the fluid end governs on this GD 2500 Q setup. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Pump rate from displacement. A quintuplex with 4.5 in plungers and 8 in stroke turns at 70 crank rpm. Volumetric efficiency is 95%. Find bbl/rev and rate."
        },
        {
          "type": "p",
          "text": "The relationship used is: bbl/rev = plungers × π × bore² × stroke / 38,808. Rate = rpm × bbl/rev × efficiency."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Displacement: 5 × π × 4.5² × 8 / 38,808 = 0.06557 bbl/rev. Step 2 — Rate: 70 × 0.06557 × 0.95 = 4.36 BPM."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 0.0656 bbl/rev; about 4.36 BPM at 70 rpm and 95% efficiency. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "hp-pumps-experienced-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Never exceed rod load or fluid-end psi: The Rod Load checker is a field aid. The OEM datasheet and company limits win."
        },
        {
          "type": "p",
          "text": "Safety check, Do not open a fluid end under pressure: Bleed off, lock out, and follow the SOP before any packing or valve work."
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
      "id": "hp-pumps-experienced-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call names the reading, the unit, and the step in progress. On the HP Pumps Experienced Hand handbook, a call that only says something looks wrong is not enough for the person who has to act."
        },
        {
          "type": "p",
          "text": "On the HP Pumps Experienced Hand handoff, the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "hp-pumps-experienced-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss is fixing the symptom. On the HP Pumps Experienced Hand job, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse."
        },
        {
          "type": "p",
          "text": "Another miss is trusting a number copied from the last well. The HP Pumps Experienced Hand ticket is the limit for this job, and the job procedure wins when the two disagree."
        },
        {
          "type": "p",
          "text": "Older course pumps such as the HT-400, HQ-2000, and HT-2000 may still be on a location. Treat them as background. Their limits are model-specific and are not the app defaults."
        },
        {
          "type": "p",
          "text": "The Rod Load checker lists the pumps this app is built around: SPM TWS 2250 and TWS 2500, CAT WS255, and GD 2500 Q. CAT WS255 and GD 2500 Q are quintuplex. The SPM TWS rows in this app are triplex. Use the row that matches the pump on location. On hp-pumps-experienced, the experienced hand applies that HP Pumps Experienced Hand point before the next ticket line is accepted. On the HP Pumps Experienced Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Plunger area (in²) = π × (bore ÷ 2)². Rod load (lbf) = area × psi. Compare that force to the power-end rating. On hp-pumps-experienced, the experienced hand applies that HP Pumps Experienced Hand point before the next ticket line is accepted. On the HP Pumps Experienced Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Max pressure from rod load = max rod load ÷ plunger area. Then take the lower of that value and the fluid-end max psi. On hp-pumps-experienced, the experienced hand applies that HP Pumps Experienced Hand point before the next ticket line is accepted. On the HP Pumps Experienced Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Displacement uses bbl/rev = plungers × π × bore² × stroke / 38,808. Rate also depends on gear, pinion ratio, and volumetric efficiency. On hp-pumps-experienced, the experienced hand applies that HP Pumps Experienced Hand point before the next ticket line is accepted. On the HP Pumps Experienced Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A higher crank speed and a higher rate make a pump less forgiving of low suction. Boost from the blender has to fill the fluid end on every suction stroke. On hp-pumps-experienced, the experienced hand applies that HP Pumps Experienced Hand point before the next ticket line is accepted. On the HP Pumps Experienced Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Watch valve washouts (rate fade, wash noise), packing leaks, and lube-oil pressure and temperature every stage. On hp-pumps-experienced, the experienced hand applies that HP Pumps Experienced Hand point before the next ticket line is accepted. On the HP Pumps Experienced Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Older course pumps such as the HT-400, HQ-2000, and HT-2000 may still be on a location. Treat them as background. Their limits are model-specific and are not the app defaults. On hp-pumps-experienced, the experienced hand applies that HP Pumps Experienced Hand point before the next ticket line is accepted. On the HP Pumps Experienced Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "The Rod Load checker lists the pumps this app is built around: SPM TWS 2250 and TWS 2500, CAT WS255, and GD 2500 Q. CAT WS255 and GD 2500 Q are quintuplex. The SPM TWS rows in this app are triplex. Use the row that matches the pump on location. On hp-pumps-experienced, the experienced hand applies that HP Pumps Experienced Hand point before the next ticket line is accepted. On the HP Pumps Experienced Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Plunger area (in²) = π × (bore ÷ 2)². Rod load (lbf) = area × psi. Compare that force to the power-end rating. On hp-pumps-experienced, the experienced hand applies that HP Pumps Experienced Hand point before the next ticket line is accepted. On the HP Pumps Experienced Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Max pressure from rod load = max rod load ÷ plunger area. Then take the lower of that value and the fluid-end max psi. On hp-pumps-experienced, the experienced hand applies that HP Pumps Experienced Hand point before the next ticket line is accepted. On the HP Pumps Experienced Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Displacement uses bbl/rev = plungers × π × bore² × stroke / 38,808. Rate also depends on gear, pinion ratio, and volumetric efficiency. On hp-pumps-experienced, the experienced hand applies that HP Pumps Experienced Hand point before the next ticket line is accepted. On the HP Pumps Experienced Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A higher crank speed and a higher rate make a pump less forgiving of low suction. Boost from the blender has to fill the fluid end on every suction stroke. On hp-pumps-experienced, the experienced hand applies that HP Pumps Experienced Hand point before the next ticket line is accepted. On the HP Pumps Experienced Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "What should the crew remember from point 1 of this HP Pumps handbook?",
      "answer": "The Rod Load checker lists the pumps this app is built around: SPM TWS 2250 and TWS 2500, CAT WS255, and GD 2500 Q. CAT WS255 and GD 2500 Q are quintuplex. The SPM TWS rows in this app are triplex. Use the row that matches the pump on location."
    },
    {
      "question": "What should the crew remember from point 2 of this HP Pumps handbook?",
      "answer": "Plunger area (in²) = π × (bore ÷ 2)². Rod load (lbf) = area × psi. Compare that force to the power-end rating."
    },
    {
      "question": "What should the crew remember from point 3 of this HP Pumps handbook?",
      "answer": "Max pressure from rod load = max rod load ÷ plunger area. Then take the lower of that value and the fluid-end max psi."
    },
    {
      "question": "What should the crew remember from point 4 of this HP Pumps handbook?",
      "answer": "Displacement uses bbl/rev = plungers × π × bore² × stroke / 38,808. Rate also depends on gear, pinion ratio, and volumetric efficiency."
    },
    {
      "question": "What should the crew remember from point 5 of this HP Pumps handbook?",
      "answer": "A higher crank speed and a higher rate make a pump less forgiving of low suction. Boost from the blender has to fill the fluid end on every suction stroke."
    },
    {
      "question": "What answer does the HP Pumps example Rod load on a 4.5 in plunger at 9,000 psi produce?",
      "answer": "15.904 in² and 143,139 lbf rod load"
    }
  ],
  calculatorLinks: [
    { label: 'Rod load checker', tab: 'hp', toolId: 'hp__rod-load-pump-curve-calculator' },
    { label: 'Pump displacement', tab: 'hp', toolId: 'hp__pump-displacement-crank-speed-calculator' },
    { label: 'Open HP calculators', tab: 'hp' },
  ],
  keywords: 'hp pumps experienced rod load fluid end quintuplex gd 2500q gear suction lube',
};

export const HP_PUMPS_SEASONED: FieldBulletin = {
  id: 'hp-pumps-seasoned',
  section: 'hp-pumps',
  level: 'seasoned',
  topic: 'hp-pumps',
  sectionLabel: 'HP Pumps',
  title: 'Pump Horsepower, Gears, and Plunger Tradeoffs',
  subtitle: 'HHP versus rate and pressure, plunger size, and fleet power choices',
  readMinutes: 7,
  accent: '#065f46',
  accentSoft: '#d1fae5',
  tldr: [
    'The same HHP can be spent as high rate at lower pressure, or lower rate at higher pressure.',
    'A larger plunger makes more rate and hits rod load sooner. A smaller plunger holds more pressure and less rate.',
    'Diesel, dual-fuel, and electric fleets change fuel and maintenance, not the HHP formula.',
  ],
  concepts: [
    'HHP = rate × pressure ÷ 40.8. If pressure rises and HHP is fixed, rate must fall. If the well needs more rate, the fleet needs more HHP or a lower treating pressure.',
    'Gear selection is a rate-and-pressure compromise. Mid-band gears leave room to trim. Living on the top or bottom gear leaves the deck no place to go.',
    'Rod load rises with plunger area. Moving from 4.5 in to 5.0 in plungers raises area from 15.90 in² to 19.63 in², so the same pressure is a higher rod load.',
    'Fluid-end fatigue and packing life suffer when pumps run near limits for long duty cycles. Modern pads often pump many more hours per day than older 8–12 hour jobs.',
    'Electric and dual-fuel fleets still have to make the same HHP at the wellhead. Fuel choice does not raise a fluid-end rating.',
    'Older course pumps such as the HT-400 had their own fluid-end charts. Those figures belong to that model only. Do not paste them onto a current pump.',
    'Stay consistent with the Rod Load checker: governing psi is the lower of rod-load psi and fluid-end psi for the selected pump.',
    'Electronic kickouts shut the pump down at a set pressure. That setting stays at or below the lowest-rated component and is set by the job procedure, not by the pump curve.',
  ],
  examples: [
    {
      id: 'hpp-s-tradeoff',
      title: 'Same HHP, two operating points',
      scenario:
        'A pump can deliver 1,800 HHP. Compare the rate it can make at 9,000 psi with the pressure it can hold at 6.0 BPM.',
      formula: 'Rate = HHP × 40.8 ÷ psi. Pressure = HHP × 40.8 ÷ rate.',
      steps: [
        { label: 'Step 1 — Rate at 9,000 psi', detail: '1,800 × 40.8 = 73,440. Then 73,440 ÷ 9,000 = 8.16 BPM.' },
        { label: 'Step 2 — Pressure at 6.0 BPM', detail: '73,440 ÷ 6.0 = 12,240 psi.' },
      ],
      answer: '8.16 BPM at 9,000 psi, or 12,240 psi at 6.0 BPM, from 1,800 HHP',
    },
    {
      id: 'hpp-s-plunger',
      title: 'Rod load on 4.5 in versus 5.0 in at 10,000 psi',
      scenario:
        'Two pumps see 10,000 psi. One has 4.5 in plungers and one has 5.0 in plungers. Compare rod load. These are the same numbers the HP handbook and Rod Load checker use.',
      formula: 'Rod load = π × (bore ÷ 2)² × psi',
      steps: [
        { label: 'Step 1 — 4.5 in', detail: '15.904 × 10,000 = 159,043 lbf.' },
        { label: 'Step 2 — 5.0 in', detail: '19.635 × 10,000 = 196,350 lbf.' },
      ],
      answer: '159,043 lbf on 4.5 in; 196,350 lbf on 5.0 in',
    },
    {
      id: 'hpp-s-fleet',
      title: 'Pumps needed for a rate and pressure',
      scenario:
        'The stage needs 90 BPM at 8,800 psi. Each pump is planned at 1,700 HHP. How many pumps, ignoring a spare?',
      formula: 'Total HHP = BPM × psi ÷ 40.8. Pumps = total HHP ÷ HHP per pump, rounded up.',
      steps: [
        { label: 'Step 1 — Total HHP', detail: '90 × 8,800 = 792,000. Then 792,000 ÷ 40.8 = 19,411.8 HHP.' },
        { label: 'Step 2 — Pump count', detail: '19,411.8 ÷ 1,700 = 11.42, so 12 pumps, plus whatever spare the SOP requires.' },
      ],
      answer: '19,412 HHP; 12 pumps at 1,700 HHP each, before spare units',
    },
  ],
  troubleshooting: [
    {
      see: 'Fleet cannot hold rate when pressure climbs',
      cause: 'HHP limit, a pump offline, or gear/rpm already at the top of the curve',
      action: 'Recalculate HHP, confirm how many pumps are actually loaded, and talk to the treater before chasing rate.',
    },
    {
      see: 'Rod load high after a fluid-end swap',
      cause: 'A larger plunger was installed on a power end rated for a smaller bore',
      action: 'Re-run the Rod Load checker with the new bore before the next stage.',
    },
    {
      see: 'Electric or dual-fuel unit dropping power',
      cause: 'Fuel, power, or cooling limit — not a change in the HHP formula',
      action: 'Treat it as a prime-mover problem. Confirm available HHP, then re-plan rate and pressure.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Do not borrow another pump’s rating',
      body: 'A pressure figure from a different model or an old course chart does not apply to the pump on location. Use the data plate and the Rod Load checker.',
    },
    {
      tone: 'amber',
      title: 'Long duty cycles heat the iron',
      body: 'Watch packing, valves, and power-end oil on long stages. A pump that was fine at hour two can wash out at hour twelve.',
    },
  ],
  sections: [
    {
      "id": "hp-pumps-seasoned-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "HHP = rate × pressure ÷ 40.8. If pressure rises and HHP is fixed, rate must fall. If the well needs more rate, the fleet needs more HHP or a lower treating pressure."
        }
      ]
    },
    {
      "id": "hp-pumps-seasoned-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Gear selection is a rate-and-pressure compromise. Mid-band gears leave room to trim. Living on the top or bottom gear leaves the deck no place to go."
        },
        {
          "type": "p",
          "text": "Rod load rises with plunger area. Moving from 4.5 in to 5.0 in plungers raises area from 15.90 in² to 19.63 in², so the same pressure is a higher rod load."
        },
        {
          "type": "p",
          "text": "Worked example, Same HHP, two operating points. A pump can deliver 1,800 HHP. Compare the rate it can make at 9,000 psi with the pressure it can hold at 6.0 BPM."
        },
        {
          "type": "p",
          "text": "The relationship used is: Rate = HHP × 40.8 ÷ psi. Pressure = HHP × 40.8 ÷ rate."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Rate at 9,000 psi: 1,800 × 40.8 = 73,440. Then 73,440 ÷ 9,000 = 8.16 BPM. Step 2 — Pressure at 6.0 BPM: 73,440 ÷ 6.0 = 12,240 psi."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 8.16 BPM at 9,000 psi, or 12,240 psi at 6.0 BPM, from 1,800 HHP. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "hp-pumps-seasoned-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Fluid-end fatigue and packing life suffer when pumps run near limits for long duty cycles. Modern pads often pump many more hours per day than older 8–12 hour jobs."
        },
        {
          "type": "p",
          "text": "Electric and dual-fuel fleets still have to make the same HHP at the wellhead. Fuel choice does not raise a fluid-end rating."
        }
      ]
    },
    {
      "id": "hp-pumps-seasoned-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1: Fleet cannot hold rate when pressure climbs. A likely cause is hHP limit, a pump offline, or gear/rpm already at the top of the curve. The action is recalculate HHP, confirm how many pumps are actually loaded, and talk to the treater before chasing rate."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Rod load high after a fluid-end swap. A likely cause is a larger plunger was installed on a power end rated for a smaller bore. The action is re-run the Rod Load checker with the new bore before the next stage."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Electric or dual-fuel unit dropping power. A likely cause is fuel, power, or cooling limit — not a change in the HHP formula. The action is treat it as a prime-mover problem. Confirm available HHP, then re-plan rate and pressure."
        },
        {
          "type": "p",
          "text": "Older course pumps such as the HT-400 had their own fluid-end charts. Those figures belong to that model only. Do not paste them onto a current pump."
        }
      ]
    },
    {
      "id": "hp-pumps-seasoned-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example, Rod load on 4.5 in versus 5.0 in at 10,000 psi. Two pumps see 10,000 psi. One has 4.5 in plungers and one has 5.0 in plungers. Compare rod load. These are the same numbers the HP handbook and Rod Load checker use."
        },
        {
          "type": "p",
          "text": "The relationship used is: Rod load = π × (bore ÷ 2)² × psi"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — 4.5 in: 15.904 × 10,000 = 159,043 lbf. Step 2 — 5.0 in: 19.635 × 10,000 = 196,350 lbf."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 159,043 lbf on 4.5 in; 196,350 lbf on 5.0 in. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Pumps needed for a rate and pressure. The stage needs 90 BPM at 8,800 psi. Each pump is planned at 1,700 HHP. How many pumps, ignoring a spare?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Total HHP = BPM × psi ÷ 40.8. Pumps = total HHP ÷ HHP per pump, rounded up."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Total HHP: 90 × 8,800 = 792,000. Then 792,000 ÷ 40.8 = 19,411.8 HHP. Step 2 — Pump count: 19,411.8 ÷ 1,700 = 11.42, so 12 pumps, plus whatever spare the SOP requires."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 19,412 HHP; 12 pumps at 1,700 HHP each, before spare units. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "hp-pumps-seasoned-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Do not borrow another pump’s rating: A pressure figure from a different model or an old course chart does not apply to the pump on location. Use the data plate and the Rod Load checker."
        },
        {
          "type": "p",
          "text": "Safety check, Long duty cycles heat the iron: Watch packing, valves, and power-end oil on long stages. A pump that was fine at hour two can wash out at hour twelve."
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
      "id": "hp-pumps-seasoned-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call names the reading, the unit, and the step in progress. On the HP Pumps Seasoned Hand handbook, a call that only says something looks wrong is not enough for the person who has to act."
        },
        {
          "type": "p",
          "text": "On the HP Pumps Seasoned Hand handoff, the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "hp-pumps-seasoned-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss is fixing the symptom. On the HP Pumps Seasoned Hand job, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse."
        },
        {
          "type": "p",
          "text": "Another miss is trusting a number copied from the last well. The HP Pumps Seasoned Hand ticket is the limit for this job, and the job procedure wins when the two disagree."
        },
        {
          "type": "p",
          "text": "Stay consistent with the Rod Load checker: governing psi is the lower of rod-load psi and fluid-end psi for the selected pump."
        },
        {
          "type": "p",
          "text": "Electronic kickouts shut the pump down at a set pressure. That setting stays at or below the lowest-rated component and is set by the job procedure, not by the pump curve."
        },
        {
          "type": "p",
          "text": "HHP = rate × pressure ÷ 40.8. If pressure rises and HHP is fixed, rate must fall. If the well needs more rate, the fleet needs more HHP or a lower treating pressure. On hp-pumps-seasoned, the seasoned hand applies that HP Pumps Seasoned Hand point before the next ticket line is accepted. On the HP Pumps Seasoned Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Gear selection is a rate-and-pressure compromise. Mid-band gears leave room to trim. Living on the top or bottom gear leaves the deck no place to go. On hp-pumps-seasoned, the seasoned hand applies that HP Pumps Seasoned Hand point before the next ticket line is accepted. On the HP Pumps Seasoned Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Rod load rises with plunger area. Moving from 4.5 in to 5.0 in plungers raises area from 15.90 in² to 19.63 in², so the same pressure is a higher rod load. On hp-pumps-seasoned, the seasoned hand applies that HP Pumps Seasoned Hand point before the next ticket line is accepted. On the HP Pumps Seasoned Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Fluid-end fatigue and packing life suffer when pumps run near limits for long duty cycles. Modern pads often pump many more hours per day than older 8–12 hour jobs. On hp-pumps-seasoned, the seasoned hand applies that HP Pumps Seasoned Hand point before the next ticket line is accepted. On the HP Pumps Seasoned Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Electric and dual-fuel fleets still have to make the same HHP at the wellhead. Fuel choice does not raise a fluid-end rating. On hp-pumps-seasoned, the seasoned hand applies that HP Pumps Seasoned Hand point before the next ticket line is accepted. On the HP Pumps Seasoned Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Older course pumps such as the HT-400 had their own fluid-end charts. Those figures belong to that model only. Do not paste them onto a current pump. On hp-pumps-seasoned, the seasoned hand applies that HP Pumps Seasoned Hand point before the next ticket line is accepted. On the HP Pumps Seasoned Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Stay consistent with the Rod Load checker: governing psi is the lower of rod-load psi and fluid-end psi for the selected pump. On hp-pumps-seasoned, the seasoned hand applies that HP Pumps Seasoned Hand point before the next ticket line is accepted. On the HP Pumps Seasoned Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Electronic kickouts shut the pump down at a set pressure. That setting stays at or below the lowest-rated component and is set by the job procedure, not by the pump curve. On hp-pumps-seasoned, the seasoned hand applies that HP Pumps Seasoned Hand point before the next ticket line is accepted. On the HP Pumps Seasoned Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "HHP = rate × pressure ÷ 40.8. If pressure rises and HHP is fixed, rate must fall. If the well needs more rate, the fleet needs more HHP or a lower treating pressure. On hp-pumps-seasoned, the seasoned hand applies that HP Pumps Seasoned Hand point before the next ticket line is accepted. On the HP Pumps Seasoned Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Gear selection is a rate-and-pressure compromise. Mid-band gears leave room to trim. Living on the top or bottom gear leaves the deck no place to go. On hp-pumps-seasoned, the seasoned hand applies that HP Pumps Seasoned Hand point before the next ticket line is accepted. On the HP Pumps Seasoned Hand ticket, the unit stays on the same line as the number, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "What should the crew remember from point 1 of this HP Pumps handbook?",
      "answer": "HHP = rate × pressure ÷ 40.8. If pressure rises and HHP is fixed, rate must fall. If the well needs more rate, the fleet needs more HHP or a lower treating pressure."
    },
    {
      "question": "What should the crew remember from point 2 of this HP Pumps handbook?",
      "answer": "Gear selection is a rate-and-pressure compromise. Mid-band gears leave room to trim. Living on the top or bottom gear leaves the deck no place to go."
    },
    {
      "question": "What should the crew remember from point 3 of this HP Pumps handbook?",
      "answer": "Rod load rises with plunger area. Moving from 4.5 in to 5.0 in plungers raises area from 15.90 in² to 19.63 in², so the same pressure is a higher rod load."
    },
    {
      "question": "What should the crew remember from point 4 of this HP Pumps handbook?",
      "answer": "Fluid-end fatigue and packing life suffer when pumps run near limits for long duty cycles. Modern pads often pump many more hours per day than older 8–12 hour jobs."
    },
    {
      "question": "What should the crew remember from point 5 of this HP Pumps handbook?",
      "answer": "Electric and dual-fuel fleets still have to make the same HHP at the wellhead. Fuel choice does not raise a fluid-end rating."
    },
    {
      "question": "What answer does the HP Pumps example Same HHP, two operating points produce?",
      "answer": "8.16 BPM at 9,000 psi, or 12,240 psi at 6.0 BPM, from 1,800 HHP"
    }
  ],
  calculatorLinks: [
    { label: 'Rod load checker', tab: 'hp', toolId: 'hp__rod-load-pump-curve-calculator' },
    { label: 'Fleet capacity', tab: 'hp', toolId: 'hp__fleet-capacity-load-factor-engine-bhp' },
    { label: 'Stage energy / HHP', tab: 'hp', toolId: 'hp__stage-energy-analysis' },
  ],
  keywords:
    'hp pumps seasoned hhp gear plunger rod load quintuplex electric dual fuel fleet horsepower',
};
