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
    'Stay out of the iron. If a pump knocks, loses oil pressure, or the rate fades, call the supervisor.'
  ],
  concepts: [
    'Land fleets today commonly run high-horsepower pumps in the 2,250–2,500 hp class. Some are quintuplex (five plungers) and some are triplex. Some fleets are diesel, some dual-fuel, and some electric. The data plate on the pump in front of you is what counts.',
    'The power end houses the crank, rods, and lubrication. The fluid end holds the plungers, suction valves, and discharge valves. A spacer or stay-rod section keeps slurry out of the power end.',
    'Plungers pull fluid in on the suction stroke and push it out on the discharge stroke. Valves make that flow go one way.',
    'Hydraulic horsepower (HHP) is the power put into the fluid. It is not the same as engine horsepower.',
    'Pumps need a flooded suction from the blender. A starving pump knocks, loses rate, and can damage the fluid end.',
    'Pressure, rate, and rod-load limits vary by model and fluid end. Read the data plate or the manufacturer chart. Do not use a number from a different pump.'
  ],
  examples: [
    {
      id: 'hpp-g-hhp',
      title: 'HHP for one pump',
      scenario: 'One pump is making 8.5 BPM at 9,200 psi. How much hydraulic horsepower is that?',
      formula: 'HHP = BPM × psi ÷ 40.8',
      steps: [
        { label: 'Step 1 — Multiply', detail: '8.5 × 9,200 = 78,200.' },
        { label: 'Step 2 — Divide', detail: '78,200 ÷ 40.8 = 1,916.7 HHP.' }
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
        { label: 'Step 2 — Divide', detail: '604,800 ÷ 40.8 = 14,823.5 HHP.' }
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
    }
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
    }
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
    }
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
          "text": "A new-hand pump call names which pump, the noise, and the suction. On the handoff, the next hand hears any knock, leak, or rate loss and whether the exclusion zone is still clear."
        }
      ]
    },
    {
      "id": "hp-pumps-green-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "Many land fleets run pumps in the 2,250 to 2,500 horsepower class. Some have five plungers and some have three. The data plate on the pump in front of you is what counts."
        },
        {
          "type": "p",
          "text": "The power end holds the crank, rods, and oil. The fluid end holds the plungers and the valves. A spacer keeps slurry out of the power end. A leak at the spacer is not a small drip to ignore."
        },
        {
          "type": "p",
          "text": "On the suction stroke the plunger pulls fluid in. On the discharge stroke it pushes fluid out. The valves make that flow go one way. A washed valve shows up as lost rate and a rough discharge."
        },
        {
          "type": "p",
          "text": "Hydraulic horsepower is the power put into the fluid. Engine horsepower is higher because some power is lost in the driveline. Do not compare the two as if they were the same number."
        },
        {
          "type": "p",
          "text": "A frac pump needs a flooded suction from the blender. If suction is starved, the pump knocks, rate falls, and the fluid end can be damaged."
        },
        {
          "type": "p",
          "text": "Stay out of the line of fire. Treat every discharge line as live during the test and at stage start-up. Follow the exclusion zone on the JSA."
        },
        {
          "type": "p",
          "text": "Pressure, rate, and rod-load limits vary by model and fluid end. Read the data plate or the manufacturer chart. A number from a different pump does not apply."
        },
        {
          "type": "p",
          "text": "Watch suction pressure, discharge pressure, and rate together. A pump that is knocking with low suction is telling you the blender is not filling it."
        },
        {
          "type": "p",
          "text": "Do not walk between pumps and the missile while the iron is live. The exclusion zone is there because a failed connection moves faster than a person."
        },
        {
          "type": "p",
          "text": "If one pump drops offline, the remaining pumps see more rate or more pressure. Call the change. Do not quietly push the other pumps past their limits."
        },
        {
          "type": "p",
          "text": "Packing leaks and valve covers are inspected when the pump is isolated and the procedure allows it. A leak on a live pump is reported, not tightened under pressure."
        },
        {
          "type": "p",
          "text": "The Rod Load checker in this app is the place to compare the pump on location. Older course pumps are background only."
        },
        {
          "type": "p",
          "text": "A cold start and a hot fluid end do not sound the same. Report a new knock, a new leak, or a sudden rate loss. Do not wait for the end of the stage to mention it."
        },
        {
          "type": "p",
          "text": "Gear and rate belong to the pump operator and the treater. A green hand reports the reading and the unit. The decision to change gear stays with the person running the pump."
        },
        {
          "type": "p",
          "text": "After the stage, write which pumps ran, any shutdown, and any leak. The next crew cannot see a chart mark that nobody explained."
        },
        {
          "type": "p",
          "text": "If suction hoses are jumping or flattening, call it. That is a blender and hose problem that will become a pump problem if the rate stays up."
        },
        {
          "type": "p",
          "text": "The one-pump example produces 1,917 hydraulic horsepower. That is rate times pressure divided by 40.8, not the engine rating painted on the hood."
        },
        {
          "type": "p",
          "text": "Land fleets today commonly run high-horsepower pumps in the 2,250 to 2,500 hp class. Some are quintuplex and some are triplex. Some fleets are diesel, some dual-fuel, and some electric."
        },
        {
          "type": "p",
          "text": "The power end houses the crank, rods, and lubrication. The fluid end holds the plungers, suction valves, and discharge valves. A spacer keeps slurry out of the power end."
        },
        {
          "type": "p",
          "text": "Plungers pull fluid in on the suction stroke and push it out on the discharge stroke. Valves make that flow go one way."
        },
        {
          "type": "p",
          "text": "Pumps need a flooded suction from the blender. A starving pump knocks, loses rate, and can damage the fluid end."
        },
        {
          "type": "p",
          "text": "Treat every discharge line as live. Follow the exclusion zone on the JSA during tests and stage start-up."
        },
        {
          "type": "p",
          "text": "Pressure, rate, and rod-load limits vary by model and fluid end. Read the data plate. Do not use a number from a different pump."
        },
        {
          "type": "p",
          "text": "If one pump drops offline, call it. The remaining pumps can be pushed past their limits if nobody says the rate changed."
        },
        {
          "type": "p",
          "text": "A new knock, a new leak, or a sudden rate loss is reported when it happens. Do not wait for the end of the stage."
        },
        {
          "type": "p",
          "text": "If suction hoses are jumping or flattening, call it. That hose problem becomes a pump problem if the rate stays up."
        },
        {
          "type": "p",
          "text": "Read the data plate before the stage. Horsepower class and plunger size are not guessed from the paint."
        },
        {
          "type": "p",
          "text": "A flooded suction means the blender is keeping fluid at the pump. Low boost and a knocking pump belong in the same radio call."
        },
        {
          "type": "p",
          "text": "Do not walk behind a pump or across a discharge line during the test."
        },
        {
          "type": "p",
          "text": "If a pump is taken offline, the treater and the pump operator both need to hear it. Rate and pressure will change."
        },
        {
          "type": "p",
          "text": "Packing drips and oil leaks are reported. A small leak on a live pump is not tightened by a new hand."
        },
        {
          "type": "p",
          "text": "The spacer or stay-rod area is checked for slurry. Slurry there means the fluid end is leaking toward the power end."
        },
        {
          "type": "p",
          "text": "Engine horsepower and hydraulic horsepower are different numbers. The well sees hydraulic horsepower."
        },
        {
          "type": "p",
          "text": "After shutdown, pumps are not approached until the procedure says the iron is safe."
        },
        {
          "type": "p",
          "text": "Read the data plate before the stage."
        },
        {
          "type": "p",
          "text": "Call low boost and a knocking pump together."
        },
        {
          "type": "p",
          "text": "Stay clear of discharge lines during the test."
        },
        {
          "type": "p",
          "text": "Tell the treater when a pump comes offline."
        },
        {
          "type": "p",
          "text": "Report packing and oil leaks. Do not tighten a live pump."
        },
        {
          "type": "p",
          "text": "Look for slurry at the spacer."
        },
        {
          "type": "p",
          "text": "Do not approach pumps after shutdown until the iron is safe."
        },
        {
          "type": "p",
          "text": "The well sees hydraulic horsepower, not the engine rating."
        },
        {
          "type": "p",
          "text": "Before the test, read the data plate and tell the pump operator the plunger size and the posted limit. A guessed limit is not a limit."
        },
        {
          "type": "p",
          "text": "During the stage, if a pump knocks, call the pump number, the suction pressure, and the rate. Those three facts start the right check."
        },
        {
          "type": "p",
          "text": "Stay outside the exclusion zone unless the JSA puts you on a named task. A live discharge line is not a shortcut across the pad."
        },
        {
          "type": "p",
          "text": "If a pump is shut down, say which pump and why. The remaining pumps may need a rate or pressure change."
        },
        {
          "type": "p",
          "text": "After the stage, write any knock, leak, or rate loss. The next crew cannot see a problem that was only noticed and not recorded."
        },
        {
          "type": "p",
          "text": "Do not use a pressure number from another pump on the location. The plate on this pump is the starting point, and the procedure can set a lower limit."
        },
        {
          "type": "p",
          "text": "Before the pumps start, confirm the exclusion zone is clear and the suction is flooded. A pump that starts dry can knock before anyone is ready to call it."
        },
        {
          "type": "p",
          "text": "If you hear a new knock or see a new leak, call the pump number immediately. Do not wait to see if it gets worse during the ramp."
        },
        {
          "type": "p",
          "text": "At the end of the stage, tell the next hand which pumps ran and whether any pump was shut down. That is the start of the next pre-job check."
        },
        {
          "type": "p",
          "text": "Confirm the exclusion zone is clear and the suction is flooded before the pumps start. A dry start can knock before anyone is ready to call it."
        },
        {
          "type": "p",
          "text": "Call a new knock or a new leak with the pump number immediately. Do not wait to see whether it gets worse during the ramp."
        },
        {
          "type": "p",
          "text": "At the end of the stage, tell the next hand which pumps ran and whether any pump was shut down."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "What horsepower class do many land fleets run today, and are the pumps all the same layout?",
      "answer": "Commonly 2,250 to 2,500 hp. Some are quintuplex and some are triplex. Fleets may be diesel, dual-fuel, or electric."
    },
    {
      "question": "What lives in the power end, and what lives in the fluid end?",
      "answer": "The power end houses the crank, rods, and lubrication. The fluid end holds the plungers, suction valves, and discharge valves."
    },
    {
      "question": "Is hydraulic horsepower the same as engine horsepower?",
      "answer": "No. HHP is the power put into the fluid. Engine horsepower is higher because of driveline losses."
    },
    {
      "question": "A pump is knocking and losing rate. What suction condition should you check first?",
      "answer": "Whether the suction is flooded. A starving pump knocks, loses rate, and can damage the fluid end."
    },
    {
      "question": "Where do you stand during a pressure test or stage start-up?",
      "answer": "Out of the line of fire. Treat every discharge line as live and follow the exclusion zone on the JSA."
    },
    {
      "question": "What HHP does the one-pump green-hand example produce?",
      "answer": "1,917 HHP."
    }
  ],
  calculatorLinks: [
    { label: 'Stage energy / HHP', tab: 'hp', toolId: 'hp__stage-energy-analysis' },
    { label: 'Rod load checker', tab: 'hp', toolId: 'hp__rod-load-pump-curve-calculator' },
    { label: 'Open HP calculators', tab: 'hp' }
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
    'Keep suction flooded and stay inside the power-end oil window on the pump you are running.'
  ],
  concepts: [
    'The Rod Load checker lists the pumps this app is built around: SPM TWS 2250 and TWS 2500, CAT WS255, and GD 2500 Q. CAT WS255 and GD 2500 Q are quintuplex. The SPM TWS rows in this app are triplex. Use the row that matches the pump on location.',
    'Plunger area (in²) = π × (bore ÷ 2)². Rod load (lbf) = area × psi. Compare that force to the power-end rating.',
    'Max pressure from rod load = max rod load ÷ plunger area. Then take the lower of that value and the fluid-end max psi.',
    'Displacement uses bbl/rev = plungers × π × bore² × stroke / 38,808. Rate also depends on gear, pinion ratio, and volumetric efficiency.',
    'A higher crank speed and a higher rate make a pump less forgiving of low suction. Boost from the blender has to fill the fluid end on every suction stroke.',
    'Watch valve washouts (rate fade, wash noise), packing leaks, and lube-oil pressure and temperature every stage.',
    'Older course pumps such as the HT-400, HQ-2000, and HT-2000 may still be on a location. Treat them as background. Their limits are model-specific and are not the app defaults.'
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
        { label: 'Step 2 — Rod load', detail: '15.904 × 9,000 = 143,139 lbf.' }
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
        { label: 'Step 2 — Compare', detail: 'Fluid end is 12,400 psi, which is lower, so the fluid end governs.' }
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
        { label: 'Step 2 — Rate', detail: '70 × 0.06557 × 0.95 = 4.36 BPM.' }
      ],
      answer: '0.0656 bbl/rev; about 4.36 BPM at 70 rpm and 95% efficiency',
    }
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
    }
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
    }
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
          "text": "A pump-operator call names gear, rate, pressure, and rod-load margin. On the handoff, the next operator hears the fluid-end limit and any pump that is suction-limited."
        }
      ]
    },
    {
      "id": "hp-pumps-experienced-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "Older course pumps such as the HT-400, HQ-2000, and HT-2000 may still be on a location. Treat them as background. Their limits are model-specific and are not the app defaults."
        },
        {
          "type": "p",
          "text": "The Rod Load checker lists the pumps this app is built around: SPM TWS 2250 and TWS 2500, CAT WS255, and GD 2500 Q. Use the row for the pump on location."
        },
        {
          "type": "p",
          "text": "Plunger area is pi times the radius squared. Rod load is that area times pressure. A 4.5 inch plunger at 9,000 psi is about 143,139 pounds of rod load."
        },
        {
          "type": "p",
          "text": "Maximum pressure from rod load is the rod-load rating divided by plunger area. Then take the lower of that value and the fluid-end maximum. The lower limit governs."
        },
        {
          "type": "p",
          "text": "Displacement depends on plunger count, bore, and stroke. Rate also depends on gear, pinion ratio, and volumetric efficiency. A worn fluid end can show the same RPM and less rate."
        },
        {
          "type": "p",
          "text": "A higher crank speed and a higher rate make a pump less forgiving of low suction. Boost from the blender has to fill the fluid end on every suction stroke."
        },
        {
          "type": "p",
          "text": "Never exceed rod load or fluid-end psi. The checker is a field aid. The OEM datasheet and company limits win."
        },
        {
          "type": "p",
          "text": "If treating pressure rises and the gear cannot hold rate, the fleet is horsepower-limited or pressure-limited. Call which one it is. Adding pumps and raising pressure are different decisions."
        },
        {
          "type": "p",
          "text": "Suction pulsation and a knocking fluid end often travel together. Check blender boost and suction hose before you condemn a valve."
        },
        {
          "type": "p",
          "text": "A fluid end that is near its pressure rating for a long stage wears packing and valves faster. Modern pads often pump more hours per day than older short jobs."
        },
        {
          "type": "p",
          "text": "When a pump is shut down for a leak, isolate it and bleed it under the procedure. Do not open a fluid-end cover on trapped pressure."
        },
        {
          "type": "p",
          "text": "Compare rod load with the rating before the stage, not after a pressure spike. The check uses the planned maximum pressure and the plunger size actually installed."
        },
        {
          "type": "p",
          "text": "If two pumps of different models are on the same missile, each one keeps its own limit. The lower fluid-end or rod-load limit on either pump still has to be respected for that pump."
        },
        {
          "type": "p",
          "text": "A 4.5 inch plunger is 15.904 square inches. At 9,000 psi the rod load is 143,139 pounds. Compare that force with the power-end rating before the stage."
        },
        {
          "type": "p",
          "text": "Maximum pressure from rod load is maximum rod load divided by plunger area. Then take the lower of that value and the fluid-end maximum psi."
        },
        {
          "type": "p",
          "text": "Displacement uses barrels per revolution from plunger count, bore, and stroke. Rate also depends on gear, pinion ratio, and volumetric efficiency."
        },
        {
          "type": "p",
          "text": "A higher crank speed and a higher rate make a pump less forgiving of low suction. Boost from the blender has to fill the fluid end on every suction stroke."
        },
        {
          "type": "p",
          "text": "The Rod Load checker is a field aid. The OEM datasheet and company limits win."
        },
        {
          "type": "p",
          "text": "CAT WS255 and GD 2500 Q are quintuplex. The SPM TWS rows in this app are the pumps the checker is built around. Use the pump that is actually on location."
        },
        {
          "type": "p",
          "text": "If treating pressure rises and the gear cannot hold rate, say whether the fleet is horsepower-limited or pressure-limited."
        },
        {
          "type": "p",
          "text": "Suction pulsation and a knocking fluid end often travel together. Check blender boost before condemning a valve."
        },
        {
          "type": "p",
          "text": "Isolate and bleed a pump under the procedure before a cover is opened. Do not open a fluid end on trapped pressure."
        },
        {
          "type": "p",
          "text": "If two pump models share a missile, each pump keeps its own limit."
        },
        {
          "type": "p",
          "text": "Calculate rod load at the planned maximum pressure, not at the average treating pressure. The spike is what loads the power end."
        },
        {
          "type": "p",
          "text": "If plunger size changed since the last well, the old maximum pressure does not carry over."
        },
        {
          "type": "p",
          "text": "Volumetric efficiency belongs in the rate check. A pump can turn at the planned RPM and still deliver less fluid."
        },
        {
          "type": "p",
          "text": "Low suction at high crank speed is a shutdown clue, not a reason to raise blender RPM without looking at the hoses."
        },
        {
          "type": "p",
          "text": "Function-check the pump’s overpressure protection with the rest of the iron test. A pump limit that is higher than the iron limit does not raise the iron limit."
        },
        {
          "type": "p",
          "text": "Write plunger size, gear, and maximum pressure on the pump sheet before the stage."
        },
        {
          "type": "p",
          "text": "A washed valve often shows as lost rate and a hotter fluid end. Call both."
        },
        {
          "type": "p",
          "text": "Calculate rod load at the planned maximum pressure."
        },
        {
          "type": "p",
          "text": "A plunger change voids the old maximum pressure."
        },
        {
          "type": "p",
          "text": "Check delivered rate against RPM. Efficiency can fall while the tachometer looks right."
        },
        {
          "type": "p",
          "text": "Low suction at high crank speed is a shutdown clue."
        },
        {
          "type": "p",
          "text": "Write plunger size, gear, and maximum pressure before the stage."
        },
        {
          "type": "p",
          "text": "A washed valve often shows as lost rate and a hotter fluid end."
        },
        {
          "type": "p",
          "text": "Before the stage, compute rod load at the maximum pressure the procedure allows, using the plunger that is actually installed."
        },
        {
          "type": "p",
          "text": "If the fluid end was changed, throw out the old maximum pressure and use the new end’s rating and the new rod-load limit."
        },
        {
          "type": "p",
          "text": "Compare commanded rate with delivered rate. A pump that is turning and not moving fluid has a valve, packing, or suction problem."
        },
        {
          "type": "p",
          "text": "If suction falls as crank speed rises, call it before the fluid end is damaged. Boost has to fill every suction stroke."
        },
        {
          "type": "p",
          "text": "Write the governing limit on the pump sheet: rod load or fluid end, whichever is lower."
        },
        {
          "type": "p",
          "text": "If rod load or fluid-end pressure is the governing limit, write that limit on the pump sheet and keep the stage at or below it."
        },
        {
          "type": "p",
          "text": "After a suction-related knock, check hose count and blender boost before a valve is condemned. The fluid end cannot fill if the suction side is short."
        },
        {
          "type": "p",
          "text": "When a pump is isolated for a leak, confirm it is bled before a cover is opened. Trapped pressure is still pressure."
        },
        {
          "type": "p",
          "text": "Write whether rod load or fluid-end pressure is the governing limit, and keep the stage at or below that limit."
        },
        {
          "type": "p",
          "text": "After a suction knock, check hose count and blender boost before a valve is condemned."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "Which pumps does the Rod Load checker in this app list?",
      "answer": "SPM TWS 2250 and TWS 2500, CAT WS255, and GD 2500 Q. Use the pump that is actually on location."
    },
    {
      "question": "How do you get rod load from plunger size and pressure?",
      "answer": "Plunger area is pi times the radius squared. Rod load is that area times psi. Compare the force with the power-end rating."
    },
    {
      "question": "After you compute max pressure from rod load, what second limit do you still check?",
      "answer": "The fluid-end max psi. The lower of the two limits governs."
    },
    {
      "question": "Why does a higher crank speed make low suction more dangerous?",
      "answer": "The fluid end has less time to fill on each suction stroke. Boost from the blender has to keep up with that higher rate."
    },
    {
      "question": "The Rod Load checker and the OEM datasheet disagree. Which limit wins?",
      "answer": "The OEM datasheet and company limits win. The checker is a field aid."
    },
    {
      "question": "What rod load does the 4.5 inch plunger example produce at 9,000 psi?",
      "answer": "15.904 square inches and 143,139 lbf."
    }
  ],
  calculatorLinks: [
    { label: 'Rod load checker', tab: 'hp', toolId: 'hp__rod-load-pump-curve-calculator' },
    { label: 'Pump displacement', tab: 'hp', toolId: 'hp__pump-displacement-crank-speed-calculator' },
    { label: 'Open HP calculators', tab: 'hp' }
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
    'Diesel, dual-fuel, and electric fleets change fuel and maintenance, not the HHP formula.'
  ],
  concepts: [
    'HHP = rate × pressure ÷ 40.8. If pressure rises and HHP is fixed, rate must fall. If the well needs more rate, the fleet needs more HHP or a lower treating pressure.',
    'Gear selection is a rate-and-pressure compromise. Mid-band gears leave room to trim. Living on the top or bottom gear leaves the deck no place to go.',
    'Rod load rises with plunger area. Moving from 4.5 in to 5.0 in plungers raises area from 15.90 in² to 19.63 in², so the same pressure is a higher rod load.',
    'Fluid-end fatigue and packing life suffer when pumps run near limits for long duty cycles. Modern pads often pump many more hours per day than older 8–12 hour jobs.',
    'Electric and dual-fuel fleets still have to make the same HHP at the wellhead. Fuel choice does not raise a fluid-end rating.',
    'Older course pumps such as the HT-400 had their own fluid-end charts. Those figures belong to that model only. Do not paste them onto a current pump.',
    'Stay consistent with the Rod Load checker: governing psi is the lower of rod-load psi and fluid-end psi for the selected pump.',
    'Electronic kickouts shut the pump down at a set pressure. That setting stays at or below the lowest-rated component and is set by the job procedure, not by the pump curve.'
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
        { label: 'Step 2 — Pressure at 6.0 BPM', detail: '73,440 ÷ 6.0 = 12,240 psi.' }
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
        { label: 'Step 2 — 5.0 in', detail: '19.635 × 10,000 = 196,350 lbf.' }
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
        { label: 'Step 2 — Pump count', detail: '19,411.8 ÷ 1,700 = 11.42, so 12 pumps, plus whatever spare the SOP requires.' }
      ],
      answer: '19,412 HHP; 12 pumps at 1,700 HHP each, before spare units',
    }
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
    }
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
    }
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
          "text": "A seasoned pump call names horsepower, gear, and pressure limit. On the handoff, the next hand hears which limit is governing and whether crank speed is inside the suction capability."
        }
      ]
    },
    {
      "id": "hp-pumps-seasoned-s8",
      "heading": "Common mistakes",
      "blocks": [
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
          "text": "Hydraulic horsepower equals rate times pressure divided by 40.8. If pressure rises and horsepower is fixed, rate must fall. More rate needs more horsepower or a lower treating pressure."
        },
        {
          "type": "p",
          "text": "Gear selection is a rate-and-pressure compromise. Mid-band gears leave room to trim. Living on the top or bottom gear leaves the deck no place to go."
        },
        {
          "type": "p",
          "text": "Rod load rises with plunger area. Moving from 4.5 inch to 5.0 inch plungers raises area from 15.90 to 19.63 square inches, so the same pressure is a higher rod load."
        },
        {
          "type": "p",
          "text": "Fluid-end fatigue and packing life suffer when pumps run near limits for long duty cycles. A pad that pumps many hours a day needs the inspection interval that matches that duty."
        },
        {
          "type": "p",
          "text": "Electric and dual-fuel fleets still have to make the same hydraulic horsepower at the wellhead. Fuel choice does not raise a fluid-end rating."
        },
        {
          "type": "p",
          "text": "Do not borrow another pump’s rating. Use the data plate and the Rod Load checker for the pump on location."
        },
        {
          "type": "p",
          "text": "From 1,800 hydraulic horsepower, the same power can be 8.16 BPM at 9,000 psi or 6.0 BPM at 12,240 psi. The well and the fluid end decide which point is allowed."
        },
        {
          "type": "p",
          "text": "Volumetric efficiency falls when valves or packing leak. The tachometer can look right while the well receives less rate than the displacement math promised."
        },
        {
          "type": "p",
          "text": "On a zipper or simul-frac pad, pumps may be split or shared by the procedure. Know which pumps are committed to which well before a rate change on one well loads the other."
        },
        {
          "type": "p",
          "text": "A pressure climb with falling rate is a screen-out until proven otherwise. The pump response is to follow the shutdown, not to add horsepower into a packed fracture."
        },
        {
          "type": "p",
          "text": "Suction limits tighten as crank speed rises. A rate increase that the horsepower can support can still fail if blender boost cannot fill the fluid ends."
        },
        {
          "type": "p",
          "text": "After the stage, compare planned rod load, actual maximum pressure, and any pump that ran hot or knocked. That review is what changes the next stage’s gear and rate plan."
        },
        {
          "type": "p",
          "text": "From 1,800 hydraulic horsepower, the same power is 8.16 BPM at 9,000 psi, or 12,240 psi at 6.0 BPM. The fluid end and the well decide which point is allowed."
        },
        {
          "type": "p",
          "text": "If pressure rises and horsepower is fixed, rate must fall. If the well needs more rate, the fleet needs more horsepower or a lower treating pressure."
        },
        {
          "type": "p",
          "text": "Moving from 4.5 inch to 5.0 inch plungers raises area from 15.90 to 19.63 square inches, so the same pressure is a higher rod load."
        },
        {
          "type": "p",
          "text": "Modern pads often pump many more hours per day than older 8 to 12 hour jobs. Packing and fluid-end inspections have to match that duty."
        },
        {
          "type": "p",
          "text": "Electric and dual-fuel fleets still have to make the same hydraulic horsepower at the wellhead. Fuel choice does not raise a fluid-end rating."
        },
        {
          "type": "p",
          "text": "A pressure figure from a different model or an old course chart does not apply to the pump on location."
        },
        {
          "type": "p",
          "text": "Volumetric efficiency falls when valves or packing leak. The tachometer can look right while the well receives less rate."
        },
        {
          "type": "p",
          "text": "A rate increase the horsepower can support can still fail if blender boost cannot fill the fluid ends at the higher crank speed."
        },
        {
          "type": "p",
          "text": "A pressure climb with falling rate is a screen-out until proven otherwise. Do not add horsepower into a packed fracture."
        },
        {
          "type": "p",
          "text": "After the stage, compare planned rod load, actual maximum pressure, and any pump that ran hot or knocked."
        },
        {
          "type": "p",
          "text": "Plan the gear so the stage can move rate without jumping to an extreme gear. A pump that starts on the top gear has no trim left."
        },
        {
          "type": "p",
          "text": "Long duty cycles change the inspection, not the fluid-end rating. More hours do not make a higher pressure allowable."
        },
        {
          "type": "p",
          "text": "If the well needs a pressure the rod load cannot support at the installed plunger, the plunger or the pressure plan has to change. Do not borrow another pump’s chart."
        },
        {
          "type": "p",
          "text": "Shared or split fleets on a multi-well pad need a written pump assignment. A rate change on one well must not silently overload the pumps left on that well."
        },
        {
          "type": "p",
          "text": "After a screen-out shutdown, do not restart into a packed well to recover rate. Follow the procedure."
        },
        {
          "type": "p",
          "text": "Start the stage in a gear that still has trim left."
        },
        {
          "type": "p",
          "text": "More pumping hours change inspection frequency, not the pressure rating."
        },
        {
          "type": "p",
          "text": "Write which pumps are assigned to which well on a multi-well pad."
        },
        {
          "type": "p",
          "text": "Choose a starting gear that leaves room to add or drop rate. A stage that begins on the limit gear has no trim when the well changes."
        },
        {
          "type": "p",
          "text": "On a multi-well pad, write the pump assignment before the first stage. A later rate split has to respect each pump’s own limit."
        },
        {
          "type": "p",
          "text": "After a long pumping day, inspect packing and fluid ends on the interval the duty requires. The rating does not rise because the pumps ran longer."
        },
        {
          "type": "p",
          "text": "Write the starting gear and the trim that is left. The next rate change should not require a jump to an extreme gear."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "HHP is fixed and treating pressure rises. What happens to rate?",
      "answer": "Rate must fall. HHP equals rate times pressure divided by 40.8. More rate needs more HHP or a lower treating pressure."
    },
    {
      "question": "Why is living on the top or bottom gear a problem for the deck?",
      "answer": "Mid-band gears leave room to trim. The top or bottom gear leaves no place to go when the well or the rate changes."
    },
    {
      "question": "Moving from 4.5 inch to 5.0 inch plungers, what happens to rod load at the same pressure?",
      "answer": "It rises. Area goes from 15.90 to 19.63 square inches, so the same pressure is a higher rod load."
    },
    {
      "question": "Does switching a fleet to electric or dual-fuel raise the fluid-end rating?",
      "answer": "No. Those fleets still have to make the same HHP at the wellhead. Fuel choice does not raise a fluid-end rating."
    },
    {
      "question": "Can you use another pump’s pressure rating because the old chart is handy?",
      "answer": "No. Use the data plate and the Rod Load checker for the pump on location."
    },
    {
      "question": "From 1,800 HHP, what two operating points does the seasoned example give?",
      "answer": "8.16 BPM at 9,000 psi, or 12,240 psi at 6.0 BPM."
    }
  ],
  calculatorLinks: [
    { label: 'Rod load checker', tab: 'hp', toolId: 'hp__rod-load-pump-curve-calculator' },
    { label: 'Fleet capacity', tab: 'hp', toolId: 'hp__fleet-capacity-load-factor-engine-bhp' },
    { label: 'Stage energy / HHP', tab: 'hp', toolId: 'hp__stage-energy-analysis' }
  ],
  keywords:
    'hp pumps seasoned hhp gear plunger rod load quintuplex electric dual fuel fleet horsepower',
};
