import type { FieldBulletin } from '../types';

export const SAND_BULLETIN: FieldBulletin = {
  id: 'sand',
  section: 'sand',
  level: 'experienced',
  topic: 'sand',
  sectionLabel: 'Sand',
  title: 'Proppant Ops, PPA, Slurry Rate & Auger Control',
  subtitle: 'Clean vs slurry rate, yield, auger RPM, and design-vs-actual sand',
  readMinutes: 6,
  accent: '#92400e',
  accentSoft: '#fef3c7',
  tldr: [
    'PPA is pounds of sand per gallon of clean fluid. Slurry rate climbs faster than clean rate as PPA rises.',
    'Sand pounds = clean barrels × 42 × PPA. Auger RPM = clean BPM × PPA × 42 ÷ PPR.',
    'If actual sand and design sand disagree, correct PPR before the next stage — do not wait for a weight-up.',
  ],
  concepts: [
    'Proppant concentration is pounds of sand added to one gallon of clean fluid (PPA or lb/gal). A 2.0 PPA stage puts 2 lb of sand in every clean gallon, not every slurry gallon.',
    'Absolute volume factor (AVF) is the gallons of space one pound of sand occupies: AVF = 1 ÷ (SG × water density). This handbook uses 8.33 lb/gal to match the Sand calculators. Natural sand at SG 2.65 has AVF ≈ 0.0453 gal/lb.',
    'Slurry yield = (PPA × AVF) + 1. Clean-fluid ratio (CFR) = 1 ÷ yield. Slurry rate = clean rate × yield. Clean rate = slurry rate × CFR.',
    'As PPA climbs, yield climbs, so the dirty-side rate jumps even if the clean-side rate is held. Watch blender tub level and discharge hoses when the ramp steepens.',
    'Slurry density by mass balance is (carrier density + PPA) ÷ yield. A densometer reading that drifts from this number is a concentration or meter problem, not a rounding issue.',
    'Total auger RPM = (clean BPM × PPA × 42) ÷ PPR. Sand rate in lb/min = total auger RPM × PPR. If the screws lag the design PPA, the tub will starve or the dirty meter will fall behind.',
    'After a stage, new PPR = old PPR × (actual sand ÷ design sand) when the miss is a calibration error rather than a missed cut or a plug.',
  ],
  examples: [
    {
      id: 'sand-needed',
      title: 'Sand needed for a constant-PPA stage',
      scenario:
        'The design calls for 2,581 bbl of clean fluid at 1.25 PPA. How many pounds of proppant should leave the sand equipment?',
      formula: 'Sand (lb) = Clean volume (bbl) × 42 × PPA',
      steps: [
        { label: 'Step 1 — Clean gallons', detail: '2,581 bbl × 42 gal/bbl = 108,402 gal.' },
        { label: 'Step 2 — Apply concentration', detail: '108,402 gal × 1.25 lb/gal = 135,502.5 lb.' },
      ],
      answer: '135,502.5 lb of proppant',
    },
    {
      id: 'sand-clean-slurry',
      title: 'Clean rate from a slurry meter at 4.0 PPA',
      scenario:
        'Dirty-side rate is 105 BPM. You are pumping natural sand (SG 2.65) at 4.0 PPA. Find AVF, yield, CFR, and the clean rate. Use 8.33 lb/gal water.',
      formula: 'AVF = 1 ÷ (SG × 8.33); Yield = PPA × AVF + 1; Clean = Slurry ÷ Yield',
      steps: [
        { label: 'Step 1 — AVF', detail: '2.65 × 8.33 = 22.0745. AVF = 1 ÷ 22.0745 = 0.045301 gal/lb.' },
        { label: 'Step 2 — Yield', detail: '4.0 × 0.045301 = 0.181204. Yield = 1.181204 gal slurry / gal clean.' },
        { label: 'Step 3 — Clean rate', detail: '105 BPM ÷ 1.181204 = 88.89 BPM clean.' },
      ],
      answer: '88.89 BPM clean (slurry is 105 BPM at 4.0 PPA)',
    },
    {
      id: 'sand-auger-rpm',
      title: 'Total auger RPM for a 2.0 PPA cut',
      scenario:
        'Clean rate is 55 BPM, concentration is 2.0 PPA, and the calibrated PPR is 46 lb/rev. What total screw RPM should the blender hold?',
      formula: 'Total auger RPM = (Clean BPM × PPA × 42) ÷ PPR',
      steps: [
        { label: 'Step 1 — Sand rate', detail: '55 × 2.0 × 42 = 4,620 lb/min.' },
        { label: 'Step 2 — Divide by PPR', detail: '4,620 ÷ 46 = 100.43 RPM total.' },
      ],
      answer: '100.4 RPM total auger speed',
    },
    {
      id: 'sand-ramp-ppr',
      title: 'Ramp sand total and a PPR correction',
      scenario:
        'A 900 bbl clean ramp runs from 0.25 to 1.50 PPA. Separately, last stage pumped 225,000 lb against a 215,000 lb design with PPR set at 45. Find ramp sand and the next-stage PPR.',
      formula:
        'Ramp average PPA = (start + end) ÷ 2. New PPR = Old PPR × (Actual lb ÷ Design lb).',
      steps: [
        { label: 'Step 1 — Average PPA', detail: '(0.25 + 1.50) ÷ 2 = 0.875 PPA.' },
        { label: 'Step 2 — Ramp sand', detail: '900 bbl × 42 × 0.875 = 33,075 lb.' },
        { label: 'Step 3 — PPR ratio', detail: '225,000 ÷ 215,000 = 1.04651.' },
        { label: 'Step 4 — New PPR', detail: '45 × 1.04651 = 47.09 lb/rev.' },
      ],
      answer: '33,075 lb on the ramp; set PPR to 47.1 lb/rev if the miss was calibration',
    },
  ],
  troubleshooting: [
    {
      see: 'Dirty rate climbs while clean rate is flat',
      cause: 'PPA is ramping, or slurry yield is higher than the last cut',
      action: 'Confirm design PPA, then check that clean + sand volume matches the dirty meter.',
    },
    {
      see: 'Auger RPM is at target but densometer PPA is low',
      cause: 'Bridging, wet sand, worn flights, or PPR set too high',
      action: 'Watch the tub. If sand is not entering, stop the ramp and clear the restriction before adding RPM.',
    },
    {
      see: 'Stage sand is long versus design after a good densometer',
      cause: 'PPR drifted, extra sand left in the wellbore from a late cut, or a missed early cut',
      action: 'Reconcile design vs actual pounds, then correct PPR only if the screws themselves over-delivered.',
    },
    {
      see: 'Clean rate calculated from slurry does not match the suction meter',
      cause: 'Wrong SG, wrong water density, or the dirty meter is on a different cut than the screws',
      action: 'Recalculate yield with the proppant actually in the tub, then compare both meters at a steady PPA.',
    },
  ],
  safety: [
    {
      tone: 'amber',
      title: 'Do not chase a plugged tub with more RPM',
      body: 'If sand is bridging, extra auger speed packs the restriction. Stop, isolate, and clear it under the JSA.',
    },
    {
      tone: 'red',
      title: 'Lag hides a screen-out',
      body: 'If screws, densometer, and dirty rate disagree for more than a few seconds at high PPA, treat it as a sand-delivery emergency and call the treater.',
    },
  ],
  sections: [
    {
      "id": "sand-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Proppant concentration is pounds of sand added to one gallon of clean fluid (PPA or lb/gal). A 2.0 PPA stage puts 2 lb of sand in every clean gallon, not every slurry gallon."
        }
      ]
    },
    {
      "id": "sand-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Absolute volume factor (AVF) is the gallons of space one pound of sand occupies: AVF = 1 ÷ (SG × water density). This handbook uses 8.33 lb/gal to match the Sand calculators. Natural sand at SG 2.65 has AVF ≈ 0.0453 gal/lb."
        },
        {
          "type": "p",
          "text": "Slurry yield = (PPA × AVF) + 1. Clean-fluid ratio (CFR) = 1 ÷ yield. Slurry rate = clean rate × yield. Clean rate = slurry rate × CFR."
        },
        {
          "type": "p",
          "text": "Worked example on sand, Sand needed for a constant-PPA stage. The design calls for 2,581 bbl of clean fluid at 1.25 PPA. How many pounds of proppant should leave the sand equipment?"
        },
        {
          "type": "p",
          "text": "The relationship used on sand is: Sand (lb) = Clean volume (bbl) × 42 × PPA"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on sand in order. Step 1 — Clean gallons: 2,581 bbl × 42 gal/bbl = 108,402 gal. Step 2 — Apply concentration: 108,402 gal × 1.25 lb/gal = 135,502.5 lb."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on sand is: 135,502.5 lb of proppant. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "sand-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "As PPA climbs, yield climbs, so the dirty-side rate jumps even if the clean-side rate is held. Watch blender tub level and discharge hoses when the ramp steepens."
        },
        {
          "type": "p",
          "text": "Slurry density by mass balance is (carrier density + PPA) ÷ yield. A densometer reading that drifts from this number is a concentration or meter problem, not a rounding issue."
        }
      ]
    },
    {
      "id": "sand-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1 on sand: Dirty rate climbs while clean rate is flat. A likely cause on sand is PPA is ramping, or slurry yield is higher than the last cut. The action on sand is Confirm design PPA, then check that clean + sand volume matches the dirty meter."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on sand: Auger RPM is at target but densometer PPA is low. A likely cause on sand is Bridging, wet sand, worn flights, or PPR set too high. The action on sand is Watch the tub. If sand is not entering, stop the ramp and clear the restriction before adding RPM."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on sand: Stage sand is long versus design after a good densometer. A likely cause on sand is PPR drifted, extra sand left in the wellbore from a late cut, or a missed early cut. The action on sand is Reconcile design vs actual pounds, then correct PPR only if the screws themselves over-delivered."
        },
        {
          "type": "p",
          "text": "Trouble sign 4 on sand: Clean rate calculated from slurry does not match the suction meter. A likely cause on sand is Wrong SG, wrong water density, or the dirty meter is on a different cut than the screws. The action on sand is Recalculate yield with the proppant actually in the tub, then compare both meters at a steady PPA."
        },
        {
          "type": "p",
          "text": "Total auger RPM = (clean BPM × PPA × 42) ÷ PPR. Sand rate in lb/min = total auger RPM × PPR. If the screws lag the design PPA, the tub will starve or the dirty meter will fall behind."
        }
      ]
    },
    {
      "id": "sand-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example on sand, Clean rate from a slurry meter at 4.0 PPA. Dirty-side rate is 105 BPM. You are pumping natural sand (SG 2.65) at 4.0 PPA. Find AVF, yield, CFR, and the clean rate. Use 8.33 lb/gal water."
        },
        {
          "type": "p",
          "text": "The relationship used on sand is: AVF = 1 ÷ (SG × 8.33); Yield = PPA × AVF + 1; Clean = Slurry ÷ Yield"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on sand in order. Step 1 — AVF: 2.65 × 8.33 = 22.0745. AVF = 1 ÷ 22.0745 = 0.045301 gal/lb. Step 2 — Yield: 4.0 × 0.045301 = 0.181204. Yield = 1.181204 gal slurry / gal clean. Step 3 — Clean rate: 105 BPM ÷ 1.181204 = 88.89 BPM clean."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on sand is: 88.89 BPM clean (slurry is 105 BPM at 4.0 PPA). If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on sand, Total auger RPM for a 2.0 PPA cut. Clean rate is 55 BPM, concentration is 2.0 PPA, and the calibrated PPR is 46 lb/rev. What total screw RPM should the blender hold?"
        },
        {
          "type": "p",
          "text": "The relationship used on sand is: Total auger RPM = (Clean BPM × PPA × 42) ÷ PPR"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on sand in order. Step 1 — Sand rate: 55 × 2.0 × 42 = 4,620 lb/min. Step 2 — Divide by PPR: 4,620 ÷ 46 = 100.43 RPM total."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on sand is: 100.4 RPM total auger speed. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on sand, Ramp sand total and a PPR correction. A 900 bbl clean ramp runs from 0.25 to 1.50 PPA. Separately, last stage pumped 225,000 lb against a 215,000 lb design with PPR set at 45. Find ramp sand and the next-stage PPR."
        },
        {
          "type": "p",
          "text": "The relationship used on sand is: Ramp average PPA = (start + end) ÷ 2. New PPR = Old PPR × (Actual lb ÷ Design lb)."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on sand in order. Step 1 — Average PPA: (0.25 + 1.50) ÷ 2 = 0.875 PPA. Step 2 — Ramp sand: 900 bbl × 42 × 0.875 = 33,075 lb. Step 3 — PPR ratio: 225,000 ÷ 215,000 = 1.04651. Step 4 — New PPR: 45 × 1.04651 = 47.09 lb/rev."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on sand is: 33,075 lb on the ramp; set PPR to 47.1 lb/rev if the miss was calibration. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "sand-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on sand, Do not chase a plugged tub with more RPM: If sand is bridging, extra auger speed packs the restriction. Stop, isolate, and clear it under the JSA."
        },
        {
          "type": "p",
          "text": "Safety check on sand, Lag hides a screen-out: If screws, densometer, and dirty rate disagree for more than a few seconds at high PPA, treat it as a sand-delivery emergency and call the treater."
        },
        {
          "type": "list",
          "items": [
            "Before the step on sand, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on sand, call rate and pressure with the units attached.",
            "After the step on sand, write what actually happened, including any reading that did not match the ticket."
          ]
        }
      ]
    },
    {
      "id": "sand-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call on sand names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on sand."
        },
        {
          "type": "p",
          "text": "Handoff on sand: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained on sand."
        }
      ]
    },
    {
      "id": "sand-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss on sand is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on sand."
        },
        {
          "type": "p",
          "text": "Another miss on sand is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on sand."
        },
        {
          "type": "p",
          "text": "After a stage, new PPR = old PPR × (actual sand ÷ design sand) when the miss is a calibration error rather than a missed cut or a plug."
        },
        {
          "type": "p",
          "text": "Proppant concentration is pounds of sand added to one gallon of clean fluid (PPA or lb/gal). A 2.0 PPA stage puts 2 lb of sand in every clean gallon, not every slurry gallon. On sand, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on sand, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Absolute volume factor (AVF) is the gallons of space one pound of sand occupies: AVF = 1 ÷ (SG × water density). This handbook uses 8.33 lb/gal to match the Sand calculators. Natural sand at SG 2.65 has AVF ≈ 0.0453 gal/lb. On sand, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on sand, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Slurry yield = (PPA × AVF) + 1. Clean-fluid ratio (CFR) = 1 ÷ yield. Slurry rate = clean rate × yield. Clean rate = slurry rate × CFR. On sand, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on sand, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "As PPA climbs, yield climbs, so the dirty-side rate jumps even if the clean-side rate is held. Watch blender tub level and discharge hoses when the ramp steepens. On sand, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on sand, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On sand, what is the working rule in concept 1?",
      "answer": "Proppant concentration is pounds of sand added to one gallon of clean fluid (PPA or lb/gal). A 2.0 PPA stage puts 2 lb of sand in every clean gallon, not every slurry gallon."
    },
    {
      "question": "On sand, what is the working rule in concept 2?",
      "answer": "Absolute volume factor (AVF) is the gallons of space one pound of sand occupies: AVF = 1 ÷ (SG × water density). This handbook uses 8.33 lb/gal to match the Sand calculators. Natural sand at SG 2.65 has AVF ≈ 0.0453 gal/lb."
    },
    {
      "question": "On sand, what is the working rule in concept 3?",
      "answer": "Slurry yield = (PPA × AVF) + 1. Clean-fluid ratio (CFR) = 1 ÷ yield. Slurry rate = clean rate × yield. Clean rate = slurry rate × CFR."
    },
    {
      "question": "On sand, what is the working rule in concept 4?",
      "answer": "As PPA climbs, yield climbs, so the dirty-side rate jumps even if the clean-side rate is held. Watch blender tub level and discharge hoses when the ramp steepens."
    },
    {
      "question": "On sand, what is the working rule in concept 5?",
      "answer": "Slurry density by mass balance is (carrier density + PPA) ÷ yield. A densometer reading that drifts from this number is a concentration or meter problem, not a rounding issue."
    },
    {
      "question": "On sand, what answer does the example 'Sand needed for a constant-PPA stage' produce?",
      "answer": "135,502.5 lb of proppant"
    }
  ],
  calculatorLinks: [
    { label: 'Open Sand calculators', tab: 'sand' },
    { label: 'AVF / yield / slurry density', tab: 'sand', toolId: 'sand__avf-cfr-yield-slurry-density' },
    { label: 'PPR recalibration', tab: 'sand', toolId: 'sand__ppr-recalibration-post-stage-adjustment' },
  ],
  keywords:
    'sand proppant ppa slurry clean rate yield avf auger rpm ppr ramp densometer bridging lag',
};
