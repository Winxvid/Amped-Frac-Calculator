import type { FieldBulletin } from '../types';

export const HP_BULLETIN: FieldBulletin = {
  id: 'hp',
  section: 'hp',
  level: 'experienced',
  topic: 'hp',
  sectionLabel: 'HP',
  title: 'Frac Pump Ops, Rod Loads, Fluid Ends & Gear Selection',
  subtitle: 'HHP, plunger area, max PSI, gears, and deck watch-outs',
  readMinutes: 6,
  accent: '#065f46',
  accentSoft: '#d1fae5',
  tldr: [
    'Hydraulic horsepower = BPM × PSI ÷ 40.8. Rod load (lbf) = plunger area × treating PSI.',
    'A larger plunger hits max rod load at a lower pressure. Always check both rod load and fluid-end PSI.',
    'Keep most pumps in the 4th–6th gear band so the deck can trim rate without living on the limiters.',
  ],
  concepts: [
    'Hydraulic horsepower is the power delivered to the fluid: HHP = rate (BPM) × treating pressure (PSI) ÷ 40.8. Engine BHP is higher because of mechanical efficiency.',
    'Plunger area (in²) = π × (bore ÷ 2)². A 4.5 in plunger is 15.90 in²; a 5.0 in plunger is 19.63 in².',
    'Rod load is the force trying to push the plunger back into the power end: rod load (lbf) = area × PSI. Compare that force to the pump’s max rod-load rating from the OEM datasheet.',
    'Max pressure from rod load = max rod load ÷ plunger area. The governing limit is the lower of that value and the fluid-end max PSI. Bigger plungers make more rate and hit the rod-load ceiling sooner.',
    'Workbook fluid-end defaults used by the Rod Load & Pump Curve calculator: CAT WS255 4.5 in / 12,100 psi / 238,000 lbf; TWS 2250 4.5 in / 15,000 psi / 238,750 lbf; TWS 2500 4.5 in / 15,000 psi / 273,000 lbf; GD 2500 Q 4.5 in / 12,400 psi / 225,000 lbf; QWS 2500 4.0 or 4.5 in / 13,015 psi / 207,000 lbf; HD3000 5.0 in / 14,006 psi / 350,000 lbf. Verify the exact pump on location.',
    'Displacement uses bbl/rev = plungers × π × bore² × stroke / 38,808. Pump rate = engine RPM / (gear ratio × pinion ratio) × bbl/rev × efficiency. Pressure limit = MIN(fluid-end max PSI, available HHP × 40.8 / rate). Available HHP = engine BHP × (1 − 0.15 driveline loss).',
    'Hose count = ceil(rate ÷ BPM per hose). 4" standards are 10 BPM suction / 15 BPM discharge. 6" is 22 / 30 BPM (2.25× area). 8" is 40 / 55 BPM (4.0× area). Derate suction 15–20% on long or low-head runs. Max rate per iron line ≈ 2 × ID² BPM. See the Suction & Discharge Hoses bulletin for velocity limits.',
    'Gear ratio = engine RPM ÷ pinion RPM. Mid-band 4th–6th gear gives the deck room to add or drop a tenth without jumping to extreme gears.',
    'Watch valve washouts (rate fade, wash noise, falling efficiency), cavitation (knock, suction collapse, erratic rate), and lube-oil temperature/pressure on every pump, every stage.',
  ],
  examples: [
    {
      id: 'hp-hhp',
      title: 'Hydraulic horsepower for a high-pressure stage',
      scenario:
        'The fleet is pumping 110 BPM slurry at 12,500 psi. How much HHP is required?',
      formula: 'HHP = BPM × PSI ÷ 40.8',
      steps: [
        { label: 'Step 1 — Multiply rate and pressure', detail: '110 × 12,500 = 1,375,000.' },
        { label: 'Step 2 — Divide by 40.8', detail: '1,375,000 ÷ 40.8 = 33,700.98.' },
      ],
      answer: '33,701 HHP',
    },
    {
      id: 'hp-rod-load-compare',
      title: 'Rod load on 4.5 in vs 5.0 in plungers at 10,000 psi',
      scenario:
        'Two pumps see 10,000 psi treating pressure. One has 4.5 in plungers and one has 5.0 in plungers. Compare plunger area and rod load.',
      formula: 'Area = π × (bore ÷ 2)². Rod load = Area × PSI.',
      steps: [
        { label: 'Step 1 — 4.5 in area', detail: 'Radius = 2.25 in. Area = π × 2.25² = 15.904 in².' },
        { label: 'Step 2 — 4.5 in rod load', detail: '15.904 × 10,000 = 159,043 lbf.' },
        { label: 'Step 3 — 5.0 in area', detail: 'Radius = 2.50 in. Area = π × 2.50² = 19.635 in².' },
        { label: 'Step 4 — 5.0 in rod load', detail: '19.635 × 10,000 = 196,350 lbf.' },
      ],
      answer: '159,043 lbf on 4.5 in; 196,350 lbf on 5.0 in — the larger plunger carries 37,306 lbf more at the same PSI',
    },
    {
      id: 'hp-max-psi',
      title: 'Max safe PSI: rod load vs fluid-end rating',
      scenario:
        'A TWS 2250 power end is rated 238,750 lbf with a 15,000 psi fluid end. Compare 4.5 in and 5.0 in plungers. Then check a GD 2500 Q (225,000 lbf, 12,400 psi fluid end) on 4.5 in plungers.',
      formula: 'Rod-load PSI = max rod load ÷ area. Governing PSI = the lower of rod-load PSI and fluid-end PSI.',
      steps: [
        { label: 'Step 1 — TWS 2250 with 4.5 in', detail: '238,750 ÷ 15.904 = 15,011.7 psi from rod load. Fluid end is 15,000 psi, so the fluid end governs at 15,000 psi.' },
        { label: 'Step 2 — TWS 2250 with 5.0 in', detail: '238,750 ÷ 19.635 = 12,159 psi from rod load. That is below 15,000, so rod load governs at 12,159 psi.' },
        { label: 'Step 3 — GD 2500 Q with 4.5 in', detail: '225,000 ÷ 15.904 = 14,147 psi from rod load. Fluid end is 12,400 psi, so the fluid end governs at 12,400 psi.' },
      ],
      answer: '4.5 in TWS 2250: 15,000 psi (fluid end). 5.0 in TWS 2250: 12,159 psi (rod load). GD 2500 Q 4.5 in: 12,400 psi (fluid end).',
    },
    {
      id: 'hp-gear-rate-curve',
      title: 'Gear rate and pressure limit from the pump curve',
      scenario:
        'A GD 2500 Q with 4.5 in plungers, 8 in stroke, and 5 plungers is in 1st gear of a CX48 transmission (3.34:1) at 1,400 RPM lockup. Pinion ratio is 6.353 and efficiency is 95%. Engine rating is 2,500 BHP with 15% driveline loss. Find bbl/rev, pump rate, available HHP, and the pressure limit.',
      formula:
        'bbl/rev = plungers × π × bore² × stroke / 38,808. Rate = RPM / (gear × pinion) × bbl/rev × eff. HHP = BHP × 0.85. PSI limit = MIN(max PSI, HHP × 40.8 / rate).',
      steps: [
        { label: 'Step 1 — Displacement', detail: '5 × π × 4.5² × 8 / 38,808 = 0.06557 bbl/rev.' },
        { label: 'Step 2 — Crank RPM', detail: '1,400 / (3.34 × 6.353) = 65.98 RPM.' },
        { label: 'Step 3 — Pump rate', detail: '65.98 × 0.06557 × 0.95 = 4.11 BPM.' },
        { label: 'Step 4 — Available HHP', detail: 'At 1,400 RPM the 2,500 BHP curve is 1,953.14 BHP. HHP = 1,953.14 × 0.85 = 1,660.17.' },
        { label: 'Step 5 — Pressure limit', detail: '1,660.17 × 40.8 / 4.11 = 16,482 psi, capped by the 12,400 psi fluid end.' },
      ],
      answer: '4.11 BPM at lockup in 1st gear; pressure limit 12,400 psi (fluid end governs)',
    },
  ],
  troubleshooting: [
    {
      see: 'Rod-load percent in the amber or red band',
      cause: 'Pressure climbed, a larger plunger is installed, or the rating in the calculator is wrong',
      action: 'Confirm bore and OEM rod-load rating. Come down on pressure or rate before the power end is overloaded.',
    },
    {
      see: 'Pump knocking with suction pressure low',
      cause: 'Cavitation from a starving blender, too few suction hoses, or a packed suction strainer',
      action: 'Restore suction, drop rate if needed, and inspect valves after the stage.',
    },
    {
      see: 'One pump fading rate while RPM is steady',
      cause: 'Washed valve or seat, leaking packing, or a failing discharge valve',
      action: 'Isolate per SOP, compare displacement to the rest of the fleet, and schedule a fluid-end check.',
    },
    {
      see: 'Lube oil hot or pressure low',
      cause: 'Cooler fouling, low oil, or a power-end problem',
      action: 'Stay inside the power-end oil window, typically 60–180 psi and 40–175°F on these fluid ends. Do not keep pumping a dry or overheating power end.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Never exceed rod load or fluid-end PSI',
      body: 'Overloading the power end or fluid end can crack iron and injure the deck. The pump-curve calculator is a field aid — the OEM datasheet and company limits win.',
    },
    {
      tone: 'amber',
      title: 'Stay out of the iron',
      body: 'Treat every discharge line as live. Use the exclusion zone on the JSA during pressure tests and stage start-up.',
    },
  ],
  sections: [
    {
      "id": "hp-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Hydraulic horsepower is the power delivered to the fluid: HHP = rate (BPM) × treating pressure (PSI) ÷ 40.8. Engine BHP is higher because of mechanical efficiency."
        }
      ]
    },
    {
      "id": "hp-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Plunger area (in²) = π × (bore ÷ 2)². A 4.5 in plunger is 15.90 in²; a 5.0 in plunger is 19.63 in²."
        },
        {
          "type": "p",
          "text": "Rod load is the force trying to push the plunger back into the power end: rod load (lbf) = area × PSI. Compare that force to the pump’s max rod-load rating from the OEM datasheet."
        },
        {
          "type": "p",
          "text": "Worked example on hp, Hydraulic horsepower for a high-pressure stage. The fleet is pumping 110 BPM slurry at 12,500 psi. How much HHP is required?"
        },
        {
          "type": "p",
          "text": "The relationship used on hp is: HHP = BPM × PSI ÷ 40.8"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on hp in order. Step 1 — Multiply rate and pressure: 110 × 12,500 = 1,375,000. Step 2 — Divide by 40.8: 1,375,000 ÷ 40.8 = 33,700.98."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on hp is: 33,701 HHP. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "hp-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Max pressure from rod load = max rod load ÷ plunger area. The governing limit is the lower of that value and the fluid-end max PSI. Bigger plungers make more rate and hit the rod-load ceiling sooner."
        },
        {
          "type": "p",
          "text": "Workbook fluid-end defaults used by the Rod Load & Pump Curve calculator: CAT WS255 4.5 in / 12,100 psi / 238,000 lbf; TWS 2250 4.5 in / 15,000 psi / 238,750 lbf; TWS 2500 4.5 in / 15,000 psi / 273,000 lbf; GD 2500 Q 4.5 in / 12,400 psi / 225,000 lbf; QWS 2500 4.0 or 4.5 in / 13,015 psi / 207,000 lbf; HD3000 5.0 in / 14,006 psi / 350,000 lbf. Verify the exact pump on location."
        }
      ]
    },
    {
      "id": "hp-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1 on hp: Rod-load percent in the amber or red band. A likely cause on hp is Pressure climbed, a larger plunger is installed, or the rating in the calculator is wrong. The action on hp is Confirm bore and OEM rod-load rating. Come down on pressure or rate before the power end is overloaded."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on hp: Pump knocking with suction pressure low. A likely cause on hp is Cavitation from a starving blender, too few suction hoses, or a packed suction strainer. The action on hp is Restore suction, drop rate if needed, and inspect valves after the stage."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on hp: One pump fading rate while RPM is steady. A likely cause on hp is Washed valve or seat, leaking packing, or a failing discharge valve. The action on hp is Isolate per SOP, compare displacement to the rest of the fleet, and schedule a fluid-end check."
        },
        {
          "type": "p",
          "text": "Trouble sign 4 on hp: Lube oil hot or pressure low. A likely cause on hp is Cooler fouling, low oil, or a power-end problem. The action on hp is Stay inside the power-end oil window, typically 60–180 psi and 40–175°F on these fluid ends. Do not keep pumping a dry or overheating power end."
        },
        {
          "type": "p",
          "text": "Displacement uses bbl/rev = plungers × π × bore² × stroke / 38,808. Pump rate = engine RPM / (gear ratio × pinion ratio) × bbl/rev × efficiency. Pressure limit = MIN(fluid-end max PSI, available HHP × 40.8 / rate). Available HHP = engine BHP × (1 − 0.15 driveline loss)."
        }
      ]
    },
    {
      "id": "hp-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example on hp, Rod load on 4.5 in vs 5.0 in plungers at 10,000 psi. Two pumps see 10,000 psi treating pressure. One has 4.5 in plungers and one has 5.0 in plungers. Compare plunger area and rod load."
        },
        {
          "type": "p",
          "text": "The relationship used on hp is: Area = π × (bore ÷ 2)². Rod load = Area × PSI."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on hp in order. Step 1 — 4.5 in area: Radius = 2.25 in. Area = π × 2.25² = 15.904 in². Step 2 — 4.5 in rod load: 15.904 × 10,000 = 159,043 lbf. Step 3 — 5.0 in area: Radius = 2.50 in. Area = π × 2.50² = 19.635 in². Step 4 — 5.0 in rod load: 19.635 × 10,000 = 196,350 lbf."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on hp is: 159,043 lbf on 4.5 in; 196,350 lbf on 5.0 in — the larger plunger carries 37,306 lbf more at the same PSI. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on hp, Max safe PSI: rod load vs fluid-end rating. A TWS 2250 power end is rated 238,750 lbf with a 15,000 psi fluid end. Compare 4.5 in and 5.0 in plungers. Then check a GD 2500 Q (225,000 lbf, 12,400 psi fluid end) on 4.5 in plungers."
        },
        {
          "type": "p",
          "text": "The relationship used on hp is: Rod-load PSI = max rod load ÷ area. Governing PSI = the lower of rod-load PSI and fluid-end PSI."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on hp in order. Step 1 — TWS 2250 with 4.5 in: 238,750 ÷ 15.904 = 15,011.7 psi from rod load. Fluid end is 15,000 psi, so the fluid end governs at 15,000 psi. Step 2 — TWS 2250 with 5.0 in: 238,750 ÷ 19.635 = 12,159 psi from rod load. That is below 15,000, so rod load governs at 12,159 psi. Step 3 — GD 2500 Q with 4.5 in: 225,000 ÷ 15.904 = 14,147 psi from rod load. Fluid end is 12,400 psi, so the fluid end governs at 12,400 psi."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on hp is: 4.5 in TWS 2250: 15,000 psi (fluid end). 5.0 in TWS 2250: 12,159 psi (rod load). GD 2500 Q 4.5 in: 12,400 psi (fluid end).. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on hp, Gear rate and pressure limit from the pump curve. A GD 2500 Q with 4.5 in plungers, 8 in stroke, and 5 plungers is in 1st gear of a CX48 transmission (3.34:1) at 1,400 RPM lockup. Pinion ratio is 6.353 and efficiency is 95%. Engine rating is 2,500 BHP with 15% driveline loss. Find bbl/rev, pump rate, available HHP, and the pressure limit."
        },
        {
          "type": "p",
          "text": "The relationship used on hp is: bbl/rev = plungers × π × bore² × stroke / 38,808. Rate = RPM / (gear × pinion) × bbl/rev × eff. HHP = BHP × 0.85. PSI limit = MIN(max PSI, HHP × 40.8 / rate)."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on hp in order. Step 1 — Displacement: 5 × π × 4.5² × 8 / 38,808 = 0.06557 bbl/rev. Step 2 — Crank RPM: 1,400 / (3.34 × 6.353) = 65.98 RPM. Step 3 — Pump rate: 65.98 × 0.06557 × 0.95 = 4.11 BPM. Step 4 — Available HHP: At 1,400 RPM the 2,500 BHP curve is 1,953.14 BHP. HHP = 1,953.14 × 0.85 = 1,660.17. Step 5 — Pressure limit: 1,660.17 × 40.8 / 4.11 = 16,482 psi, capped by the 12,400 psi fluid end."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on hp is: 4.11 BPM at lockup in 1st gear; pressure limit 12,400 psi (fluid end governs). If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "hp-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on hp, Never exceed rod load or fluid-end PSI: Overloading the power end or fluid end can crack iron and injure the deck. The pump-curve calculator is a field aid — the OEM datasheet and company limits win."
        },
        {
          "type": "p",
          "text": "Safety check on hp, Stay out of the iron: Treat every discharge line as live. Use the exclusion zone on the JSA during pressure tests and stage start-up."
        },
        {
          "type": "list",
          "items": [
            "Before the step on hp, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on hp, call rate and pressure with the units attached.",
            "After the step on hp, write what actually happened, including any reading that did not match the ticket."
          ]
        }
      ]
    },
    {
      "id": "hp-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call on hp names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on hp."
        },
        {
          "type": "p",
          "text": "Handoff on hp: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained on hp."
        }
      ]
    },
    {
      "id": "hp-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss on hp is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on hp."
        },
        {
          "type": "p",
          "text": "Another miss on hp is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on hp."
        },
        {
          "type": "p",
          "text": "Hose count = ceil(rate ÷ BPM per hose). 4\" standards are 10 BPM suction / 15 BPM discharge. 6\" is 22 / 30 BPM (2.25× area). 8\" is 40 / 55 BPM (4.0× area). Derate suction 15–20% on long or low-head runs. Max rate per iron line ≈ 2 × ID² BPM. See the Suction & Discharge Hoses bulletin for velocity limits."
        },
        {
          "type": "p",
          "text": "Gear ratio = engine RPM ÷ pinion RPM. Mid-band 4th–6th gear gives the deck room to add or drop a tenth without jumping to extreme gears."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On hp, what is the working rule in concept 1?",
      "answer": "Hydraulic horsepower is the power delivered to the fluid: HHP = rate (BPM) × treating pressure (PSI) ÷ 40.8. Engine BHP is higher because of mechanical efficiency."
    },
    {
      "question": "On hp, what is the working rule in concept 2?",
      "answer": "Plunger area (in²) = π × (bore ÷ 2)². A 4.5 in plunger is 15.90 in²; a 5.0 in plunger is 19.63 in²."
    },
    {
      "question": "On hp, what is the working rule in concept 3?",
      "answer": "Rod load is the force trying to push the plunger back into the power end: rod load (lbf) = area × PSI. Compare that force to the pump’s max rod-load rating from the OEM datasheet."
    },
    {
      "question": "On hp, what is the working rule in concept 4?",
      "answer": "Max pressure from rod load = max rod load ÷ plunger area. The governing limit is the lower of that value and the fluid-end max PSI. Bigger plungers make more rate and hit the rod-load ceiling sooner."
    },
    {
      "question": "On hp, what is the working rule in concept 5?",
      "answer": "Workbook fluid-end defaults used by the Rod Load & Pump Curve calculator: CAT WS255 4.5 in / 12,100 psi / 238,000 lbf; TWS 2250 4.5 in / 15,000 psi / 238,750 lbf; TWS 2500 4.5 in / 15,000 psi / 273,000 lbf; GD 2500 Q 4.5 in / 12,400 psi / 225,000 lbf; QWS 2500 4.0 or 4.5 in / 13,015 psi / 207,000 lbf; HD3000 5.0 in / 14,006 psi / 350,000 lbf. Verify the exact pump on location."
    },
    {
      "question": "On hp, what answer does the example 'Hydraulic horsepower for a high-pressure stage' produce?",
      "answer": "33,701 HHP"
    }
  ],
  calculatorLinks: [
    { label: 'Open HP calculators', tab: 'hp' },
    { label: 'Rod Load & Pump Curve Calculator', tab: 'hp', toolId: 'hp__rod-load-pump-curve-calculator' },
    { label: 'Stage Energy Analysis', tab: 'hp', toolId: 'hp__stage-energy-analysis' },
    { label: 'Suction / Discharge Hose Count', tab: 'hp', toolId: 'hp__suction-discharge-hose-count' },
  ],
  keywords:
    'hp hhp rod load plunger psi fluid end gear torque cavitation valve washout lube tws ws255 2500q suction discharge hose 6 inch 8 inch',
};
