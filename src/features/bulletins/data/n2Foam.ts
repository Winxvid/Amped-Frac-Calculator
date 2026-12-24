import type { FieldBulletin } from '../types';

export const N2_FOAM_GREEN: FieldBulletin = {
  id: 'n2-foam-green',
  section: 'n2-foam',
  level: 'green',
  topic: 'n2-foam',
  sectionLabel: 'N2 / CO2',
  title: 'Nitrogen, CO2, and Foam for New Hands',
  subtitle: 'What the gases are, cryogenic burns, and why you never trap the liquid',
  readMinutes: 6,
  accent: '#155e75',
  accentSoft: '#cffafe',
  tldr: [
    'Nitrogen and CO2 arrive as very cold liquids. A splash can freeze skin and eyes.',
    'A trapped pocket of cryogenic liquid can turn into a huge volume of gas and burst the line.',
    'Nitrogen and CO2 can displace air. Low spots, pits, and tanks can become oxygen-deficient.',
  ],
  concepts: [
    'Nitrogen (N2) is an inert gas. It does not burn, but it can push oxygen out of a space. Breathing air needs enough oxygen; a nitrogen cloud can knock a person down with little warning.',
    'Carbon dioxide (CO2) is also an asphyxiant and is heavier than air, so it collects in low places. CO2 can also form dry ice plugs when it expands and cools.',
    'Cryogenic means extremely cold. Liquid nitrogen and liquid CO2 can freeze skin on contact. Wear the cryogenic gloves, face shield, and clothing the SOP requires.',
    'If cryogenic liquid hits skin or eyes, thaw the area with lukewarm water. Do not rub, and do not use hot water. Get medical help.',
    'A closed valve on both ends of a line can trap liquid. As the liquid warms, pressure climbs. Every section of cryogenic line needs a relief path.',
    'Foam is gas mixed with liquid and a foamer. Foam quality is the percent of the foam that is gas. Higher quality means less liquid in the same foam volume.',
  ],
  examples: [
    {
      id: 'n2-g-quality',
      title: 'What 70 quality means',
      scenario: 'A foam job is called 70 quality. What fraction of the foam volume is gas, and what fraction is liquid?',
      formula: 'Quality = gas volume ÷ foam volume. Liquid fraction = 1 − quality.',
      steps: [
        { label: 'Step 1 — Gas', detail: '70 quality means 70% gas.' },
        { label: 'Step 2 — Liquid', detail: '100% − 70% = 30% liquid.' },
      ],
      answer: '70% gas and 30% liquid by volume at the stated pressure and temperature',
    },
    {
      id: 'n2-g-burn',
      title: 'Cryogenic splash first aid',
      scenario: 'Liquid nitrogen splashes a worker’s forearm. What is the first aid?',
      formula: 'Thaw with lukewarm water. Do not rub. Get medical help.',
      steps: [
        { label: 'Step 1 — Water', detail: 'Flush or soak with lukewarm water. Do not use hot water.' },
        { label: 'Step 2 — Clothing', detail: 'Remove clothing that is not frozen to the skin. Do not rub the burn.' },
      ],
      answer: 'Lukewarm water, no rubbing, medical help',
    },
    {
      id: "n2-g-burn",
      title: "Cryogenic splash",
      scenario: "Liquid nitrogen splashes a forearm. What is the first aid?",
      formula: "Thaw with lukewarm water. Do not rub. Get medical help.",
      steps: [
        { label: "Step 1 — Water", detail: "Flush with lukewarm water. Do not use hot water." },
        { label: "Step 2 — Skin", detail: "Do not rub. Remove clothing that is not frozen to the skin." }
      ],
      answer: "Lukewarm water, no rubbing, medical help",
    },
  ],
  troubleshooting: [
    {
      see: 'White vapor cloud at a fitting',
      cause: 'A leak of cold gas or liquid',
      action: 'Stay upwind and uphill of CO2. Do not walk into the cloud. Tell the supervisor.',
    },
    {
      see: 'A line between two closed valves starting to frost and sweat',
      cause: 'Trapped cryogenic liquid warming up',
      action: 'Clear the area. Do not open a valve blindly. Follow the cryogenic SOP.',
    },
    {
      see: 'Someone feeling dizzy near a pit or tank after a nitrogen job',
      cause: 'Possible oxygen deficiency',
      action: 'Get people out, do not enter to rescue without supplied air and a plan, and call for help.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Asphyxiation',
      body: 'Nitrogen and CO2 can displace oxygen. Do not enter a pit, tank, or low spot after a gas job without the confined-space and atmospheric checks in the SOP. Rescue needs supplied air.',
    },
    {
      tone: 'red',
      title: 'Trapped liquid',
      body: 'Never close both ends of a cryogenic line without a relief path. Expanding liquid can burst the pipe.',
    },
    {
      tone: 'amber',
      title: 'Cryogenic PPE and first aid',
      body: 'Wear cryogenic gloves, face shield, and the clothing on the JSA. For a burn, use lukewarm water, do not rub, and get medical help.',
    },
  ],
  sections: [
    {
      "id": "n2-foam-green-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Nitrogen (N2) is an inert gas. It does not burn, but it can push oxygen out of a space. Breathing air needs enough oxygen; a nitrogen cloud can knock a person down with little warning."
        }
      ]
    },
    {
      "id": "n2-foam-green-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Carbon dioxide (CO2) is also an asphyxiant and is heavier than air, so it collects in low places. CO2 can also form dry ice plugs when it expands and cools."
        },
        {
          "type": "p",
          "text": "Cryogenic means extremely cold. Liquid nitrogen and liquid CO2 can freeze skin on contact. Wear the cryogenic gloves, face shield, and clothing the SOP requires."
        },
        {
          "type": "p",
          "text": "Worked example on n2-foam-green, What 70 quality means. A foam job is called 70 quality. What fraction of the foam volume is gas, and what fraction is liquid?"
        },
        {
          "type": "p",
          "text": "The relationship used on n2-foam-green is: Quality = gas volume ÷ foam volume. Liquid fraction = 1 − quality."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on n2-foam-green in order. Step 1 — Gas: 70 quality means 70% gas. Step 2 — Liquid: 100% − 70% = 30% liquid."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on n2-foam-green is: 70% gas and 30% liquid by volume at the stated pressure and temperature. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "n2-foam-green-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "If cryogenic liquid hits skin or eyes, thaw the area with lukewarm water. Do not rub, and do not use hot water. Get medical help."
        },
        {
          "type": "p",
          "text": "A closed valve on both ends of a line can trap liquid. As the liquid warms, pressure climbs. Every section of cryogenic line needs a relief path."
        }
      ]
    },
    {
      "id": "n2-foam-green-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1 on n2-foam-green: White vapor cloud at a fitting. A likely cause on n2-foam-green is A leak of cold gas or liquid. The action on n2-foam-green is Stay upwind and uphill of CO2. Do not walk into the cloud. Tell the supervisor."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on n2-foam-green: A line between two closed valves starting to frost and sweat. A likely cause on n2-foam-green is Trapped cryogenic liquid warming up. The action on n2-foam-green is Clear the area. Do not open a valve blindly. Follow the cryogenic SOP."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on n2-foam-green: Someone feeling dizzy near a pit or tank after a nitrogen job. A likely cause on n2-foam-green is Possible oxygen deficiency. The action on n2-foam-green is Get people out, do not enter to rescue without supplied air and a plan, and call for help."
        },
        {
          "type": "p",
          "text": "Foam is gas mixed with liquid and a foamer. Foam quality is the percent of the foam that is gas. Higher quality means less liquid in the same foam volume."
        }
      ]
    },
    {
      "id": "n2-foam-green-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example on n2-foam-green, Cryogenic splash first aid. Liquid nitrogen splashes a worker’s forearm. What is the first aid?"
        },
        {
          "type": "p",
          "text": "The relationship used on n2-foam-green is: Thaw with lukewarm water. Do not rub. Get medical help."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on n2-foam-green in order. Step 1 — Water: Flush or soak with lukewarm water. Do not use hot water. Step 2 — Clothing: Remove clothing that is not frozen to the skin. Do not rub the burn."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on n2-foam-green is: Lukewarm water, no rubbing, medical help. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on n2-foam-green, Cryogenic splash. Liquid nitrogen splashes a forearm. What is the first aid?"
        },
        {
          "type": "p",
          "text": "The relationship used on n2-foam-green is: Thaw with lukewarm water. Do not rub. Get medical help."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on n2-foam-green in order. Step 1 — Water: Flush with lukewarm water. Do not use hot water. Step 2 — Skin: Do not rub. Remove clothing that is not frozen to the skin."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on n2-foam-green is: Lukewarm water, no rubbing, medical help. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "n2-foam-green-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on n2-foam-green, Asphyxiation: Nitrogen and CO2 can displace oxygen. Do not enter a pit, tank, or low spot after a gas job without the confined-space and atmospheric checks in the SOP. Rescue needs supplied air."
        },
        {
          "type": "p",
          "text": "Safety check on n2-foam-green, Trapped liquid: Never close both ends of a cryogenic line without a relief path. Expanding liquid can burst the pipe."
        },
        {
          "type": "p",
          "text": "Safety check on n2-foam-green, Cryogenic PPE and first aid: Wear cryogenic gloves, face shield, and the clothing on the JSA. For a burn, use lukewarm water, do not rub, and get medical help."
        },
        {
          "type": "list",
          "items": [
            "Before the step on n2-foam-green, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on n2-foam-green, call rate and pressure with the units attached.",
            "After the step on n2-foam-green, write what actually happened, including any reading that did not match the ticket."
          ]
        }
      ]
    },
    {
      "id": "n2-foam-green-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call on n2-foam-green names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on n2-foam-green."
        },
        {
          "type": "p",
          "text": "Handoff on n2-foam-green: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "n2-foam-green-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss on n2-foam-green is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on n2-foam-green."
        },
        {
          "type": "p",
          "text": "Another miss on n2-foam-green is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on n2-foam-green."
        },
        {
          "type": "p",
          "text": "Nitrogen (N2) is an inert gas. It does not burn, but it can push oxygen out of a space. Breathing air needs enough oxygen; a nitrogen cloud can knock a person down with little warning. On n2-foam-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Carbon dioxide (CO2) is also an asphyxiant and is heavier than air, so it collects in low places. CO2 can also form dry ice plugs when it expands and cools. On n2-foam-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Cryogenic means extremely cold. Liquid nitrogen and liquid CO2 can freeze skin on contact. Wear the cryogenic gloves, face shield, and clothing the SOP requires. On n2-foam-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "If cryogenic liquid hits skin or eyes, thaw the area with lukewarm water. Do not rub, and do not use hot water. Get medical help. On n2-foam-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A closed valve on both ends of a line can trap liquid. As the liquid warms, pressure climbs. Every section of cryogenic line needs a relief path. On n2-foam-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Foam is gas mixed with liquid and a foamer. Foam quality is the percent of the foam that is gas. Higher quality means less liquid in the same foam volume. On n2-foam-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Nitrogen (N2) is an inert gas. It does not burn, but it can push oxygen out of a space. Breathing air needs enough oxygen; a nitrogen cloud can knock a person down with little warning. On n2-foam-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Carbon dioxide (CO2) is also an asphyxiant and is heavier than air, so it collects in low places. CO2 can also form dry ice plugs when it expands and cools. On n2-foam-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Cryogenic means extremely cold. Liquid nitrogen and liquid CO2 can freeze skin on contact. Wear the cryogenic gloves, face shield, and clothing the SOP requires. On n2-foam-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "If cryogenic liquid hits skin or eyes, thaw the area with lukewarm water. Do not rub, and do not use hot water. Get medical help. On n2-foam-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A closed valve on both ends of a line can trap liquid. As the liquid warms, pressure climbs. Every section of cryogenic line needs a relief path. On n2-foam-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Foam is gas mixed with liquid and a foamer. Foam quality is the percent of the foam that is gas. Higher quality means less liquid in the same foam volume. On n2-foam-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Nitrogen (N2) is an inert gas. It does not burn, but it can push oxygen out of a space. Breathing air needs enough oxygen; a nitrogen cloud can knock a person down with little warning. On n2-foam-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-green, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On n2-foam-green, what is the working rule in concept 1?",
      "answer": "Nitrogen (N2) is an inert gas. It does not burn, but it can push oxygen out of a space. Breathing air needs enough oxygen; a nitrogen cloud can knock a person down with little warning."
    },
    {
      "question": "On n2-foam-green, what is the working rule in concept 2?",
      "answer": "Carbon dioxide (CO2) is also an asphyxiant and is heavier than air, so it collects in low places. CO2 can also form dry ice plugs when it expands and cools."
    },
    {
      "question": "On n2-foam-green, what is the working rule in concept 3?",
      "answer": "Cryogenic means extremely cold. Liquid nitrogen and liquid CO2 can freeze skin on contact. Wear the cryogenic gloves, face shield, and clothing the SOP requires."
    },
    {
      "question": "On n2-foam-green, what is the working rule in concept 4?",
      "answer": "If cryogenic liquid hits skin or eyes, thaw the area with lukewarm water. Do not rub, and do not use hot water. Get medical help."
    },
    {
      "question": "On n2-foam-green, what is the working rule in concept 5?",
      "answer": "A closed valve on both ends of a line can trap liquid. As the liquid warms, pressure climbs. Every section of cryogenic line needs a relief path."
    },
    {
      "question": "On n2-foam-green, what answer does the example 'What 70 quality means' produce?",
      "answer": "70% gas and 30% liquid by volume at the stated pressure and temperature"
    }
  ],
  calculatorLinks: [
    { label: 'Open Wellbore calculators', tab: 'wellbore' },
    { label: 'Open HP calculators', tab: 'hp' },
  ],
  keywords: 'n2 co2 foam green hat cryogenic asphyxiation quality burn lukewarm water trapped liquid',
};

export const N2_FOAM_EXPERIENCED: FieldBulletin = {
  id: 'n2-foam-experienced',
  section: 'n2-foam',
  level: 'experienced',
  topic: 'n2-foam',
  sectionLabel: 'N2 / CO2',
  title: 'Pumping Nitrogen, CO2, and Foam',
  subtitle: 'Foam quality, gas rates, cooldown, and flowback rules',
  readMinutes: 7,
  accent: '#155e75',
  accentSoft: '#cffafe',
  tldr: [
    'Foam rate = liquid rate ÷ (1 − quality). Gas volume = foam volume × quality.',
    'Sand per gallon of foam is lower than sand per gallon of liquid at the same PPA on the liquid.',
    'Do not flow back energized fluid through rubber hose. Use rigid iron and the flowback SOP.',
  ],
  concepts: [
    'Foam quality is usually stated at a pressure and temperature. Quality at the wellhead is not the same as quality at the perforations because gas compresses.',
    'If liquid rate and quality are known, foam rate = liquid rate ÷ (1 − quality). Nitrogen or CO2 rate is then foam rate minus liquid rate.',
    'PPA on the foam is PPA on the liquid times (1 − quality), if sand is added only to the liquid phase.',
    'Cooldown of the cryogenic pump and lines comes before the job. Frost, leaks, and a stable pump temperature are part of the pre-job check.',
    'CO2 can form dry ice when pressure drops. A plugged line or choke is a CO2 hazard as well as a rate problem.',
    'Energized returns can surge. Flow back through rigid iron, not rubber hose. Keep people out of the line of fire.',
    'Gas-energized jobs still need the same iron ratings, restraints, and exclusion zone as a conventional frac.',
  ],
  examples: [
    {
      id: 'n2-e-foam-rate',
      title: 'Foam rate at 80 quality',
      scenario: 'Liquid rate is 12 BPM and foam quality is 80%. Find foam rate and gas rate at that quality.',
      formula: 'Foam rate = liquid rate ÷ (1 − quality). Gas rate = foam rate − liquid rate.',
      steps: [
        { label: 'Step 1 — Foam rate', detail: '1 − 0.80 = 0.20. Then 12 ÷ 0.20 = 60 BPM foam.' },
        { label: 'Step 2 — Gas rate', detail: '60 − 12 = 48 BPM of gas at that quality.' },
      ],
      answer: '60 BPM foam; 48 BPM gas at 80 quality',
    },
    {
      id: 'n2-e-ppa',
      title: 'PPA on the foam',
      scenario: 'Sand is added at 2.0 PPA on the liquid. Foam quality is 70%. What is PPA on the foam?',
      formula: 'PPA on foam = PPA on liquid × (1 − quality)',
      steps: [
        { label: 'Step 1 — Liquid fraction', detail: '1 − 0.70 = 0.30.' },
        { label: 'Step 2 — Foam PPA', detail: '2.0 × 0.30 = 0.60 PPA on the foam.' },
      ],
      answer: '0.60 PPA on the foam',
    },
    {
      id: 'n2-e-volume',
      title: 'Foam volume from 120 bbl of liquid at 80 quality',
      scenario: '120 bbl of liquid is foamed to 80 quality. Find foam volume and gas volume at that quality.',
      formula: 'Foam volume = liquid volume ÷ (1 − quality). Gas volume = foam × quality.',
      steps: [
        { label: 'Step 1 — Foam', detail: '120 ÷ 0.20 = 600 bbl foam.' },
        { label: 'Step 2 — Gas', detail: '600 × 0.80 = 480 bbl gas at that quality.' },
      ],
      answer: '600 bbl foam; 480 bbl gas at 80 quality',
    },
  ],
  troubleshooting: [
    {
      see: 'Foam quality swinging',
      cause: 'Liquid rate or gas rate drifting, or a foamer problem',
      action: 'Hold one rate steady, check the other, and confirm foamer delivery.',
    },
    {
      see: 'CO2 pump icing or losing prime',
      cause: 'Cooldown incomplete, vapor lock, or a supply problem',
      action: 'Follow the CO2 unit procedure. Do not force a pump that is not cooled down.',
    },
    {
      see: 'Flowback hose jumping',
      cause: 'Energized fluid in a hose that should not be in that service',
      action: 'Shut in per the SOP. Flow back through rigid iron.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'No rubber hose on energized flowback',
      body: 'Gas-cut returns can surge and whip hose. Use rigid iron, restraints, and the flowback exclusion zone.',
    },
    {
      tone: 'amber',
      title: 'CO2 dry ice plugs',
      body: 'A sudden pressure drop can freeze CO2 into a plug. Treat a plugged CO2 line as pressurized until it is proven otherwise.',
    },
  ],
  sections: [
    {
      "id": "n2-foam-experienced-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Foam quality is usually stated at a pressure and temperature. Quality at the wellhead is not the same as quality at the perforations because gas compresses."
        }
      ]
    },
    {
      "id": "n2-foam-experienced-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "If liquid rate and quality are known, foam rate = liquid rate ÷ (1 − quality). Nitrogen or CO2 rate is then foam rate minus liquid rate."
        },
        {
          "type": "p",
          "text": "PPA on the foam is PPA on the liquid times (1 − quality), if sand is added only to the liquid phase."
        },
        {
          "type": "p",
          "text": "Worked example on n2-foam-experienced, Foam rate at 80 quality. Liquid rate is 12 BPM and foam quality is 80%. Find foam rate and gas rate at that quality."
        },
        {
          "type": "p",
          "text": "The relationship used on n2-foam-experienced is: Foam rate = liquid rate ÷ (1 − quality). Gas rate = foam rate − liquid rate."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on n2-foam-experienced in order. Step 1 — Foam rate: 1 − 0.80 = 0.20. Then 12 ÷ 0.20 = 60 BPM foam. Step 2 — Gas rate: 60 − 12 = 48 BPM of gas at that quality."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on n2-foam-experienced is: 60 BPM foam; 48 BPM gas at 80 quality. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "n2-foam-experienced-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Cooldown of the cryogenic pump and lines comes before the job. Frost, leaks, and a stable pump temperature are part of the pre-job check."
        },
        {
          "type": "p",
          "text": "CO2 can form dry ice when pressure drops. A plugged line or choke is a CO2 hazard as well as a rate problem."
        }
      ]
    },
    {
      "id": "n2-foam-experienced-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1 on n2-foam-experienced: Foam quality swinging. A likely cause on n2-foam-experienced is Liquid rate or gas rate drifting, or a foamer problem. The action on n2-foam-experienced is Hold one rate steady, check the other, and confirm foamer delivery."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on n2-foam-experienced: CO2 pump icing or losing prime. A likely cause on n2-foam-experienced is Cooldown incomplete, vapor lock, or a supply problem. The action on n2-foam-experienced is Follow the CO2 unit procedure. Do not force a pump that is not cooled down."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on n2-foam-experienced: Flowback hose jumping. A likely cause on n2-foam-experienced is Energized fluid in a hose that should not be in that service. The action on n2-foam-experienced is Shut in per the SOP. Flow back through rigid iron."
        },
        {
          "type": "p",
          "text": "Energized returns can surge. Flow back through rigid iron, not rubber hose. Keep people out of the line of fire."
        }
      ]
    },
    {
      "id": "n2-foam-experienced-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example on n2-foam-experienced, PPA on the foam. Sand is added at 2.0 PPA on the liquid. Foam quality is 70%. What is PPA on the foam?"
        },
        {
          "type": "p",
          "text": "The relationship used on n2-foam-experienced is: PPA on foam = PPA on liquid × (1 − quality)"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on n2-foam-experienced in order. Step 1 — Liquid fraction: 1 − 0.70 = 0.30. Step 2 — Foam PPA: 2.0 × 0.30 = 0.60 PPA on the foam."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on n2-foam-experienced is: 0.60 PPA on the foam. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on n2-foam-experienced, Foam volume from 120 bbl of liquid at 80 quality. 120 bbl of liquid is foamed to 80 quality. Find foam volume and gas volume at that quality."
        },
        {
          "type": "p",
          "text": "The relationship used on n2-foam-experienced is: Foam volume = liquid volume ÷ (1 − quality). Gas volume = foam × quality."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on n2-foam-experienced in order. Step 1 — Foam: 120 ÷ 0.20 = 600 bbl foam. Step 2 — Gas: 600 × 0.80 = 480 bbl gas at that quality."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on n2-foam-experienced is: 600 bbl foam; 480 bbl gas at 80 quality. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "n2-foam-experienced-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on n2-foam-experienced, No rubber hose on energized flowback: Gas-cut returns can surge and whip hose. Use rigid iron, restraints, and the flowback exclusion zone."
        },
        {
          "type": "p",
          "text": "Safety check on n2-foam-experienced, CO2 dry ice plugs: A sudden pressure drop can freeze CO2 into a plug. Treat a plugged CO2 line as pressurized until it is proven otherwise."
        },
        {
          "type": "list",
          "items": [
            "Before the step on n2-foam-experienced, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on n2-foam-experienced, call rate and pressure with the units attached.",
            "After the step on n2-foam-experienced, write what actually happened, including any reading that did not match the ticket."
          ]
        }
      ]
    },
    {
      "id": "n2-foam-experienced-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call on n2-foam-experienced names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on n2-foam-experienced."
        },
        {
          "type": "p",
          "text": "Handoff on n2-foam-experienced: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "n2-foam-experienced-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "On n2-foam-experienced, nitrogen rate and liquid rate together set foam quality. A change in either one changes what the well sees. The experienced hand on n2-foam-experienced calls both rates with units, watches returns, and does not raise nitrogen on a guess when the foam at the sample point does not match the ticket."
        },
        {
          "type": "p",
          "text": "A common miss on n2-foam-experienced is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on n2-foam-experienced."
        },
        {
          "type": "p",
          "text": "Another miss on n2-foam-experienced is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on n2-foam-experienced."
        },
        {
          "type": "p",
          "text": "Gas-energized jobs still need the same iron ratings, restraints, and exclusion zone as a conventional frac."
        },
        {
          "type": "p",
          "text": "Foam quality is usually stated at a pressure and temperature. Quality at the wellhead is not the same as quality at the perforations because gas compresses. On n2-foam-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "If liquid rate and quality are known, foam rate = liquid rate ÷ (1 − quality). Nitrogen or CO2 rate is then foam rate minus liquid rate. On n2-foam-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "PPA on the foam is PPA on the liquid times (1 − quality), if sand is added only to the liquid phase. On n2-foam-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Cooldown of the cryogenic pump and lines comes before the job. Frost, leaks, and a stable pump temperature are part of the pre-job check. On n2-foam-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "CO2 can form dry ice when pressure drops. A plugged line or choke is a CO2 hazard as well as a rate problem. On n2-foam-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Energized returns can surge. Flow back through rigid iron, not rubber hose. Keep people out of the line of fire. On n2-foam-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Gas-energized jobs still need the same iron ratings, restraints, and exclusion zone as a conventional frac. On n2-foam-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Foam quality is usually stated at a pressure and temperature. Quality at the wellhead is not the same as quality at the perforations because gas compresses. On n2-foam-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "If liquid rate and quality are known, foam rate = liquid rate ÷ (1 − quality). Nitrogen or CO2 rate is then foam rate minus liquid rate. On n2-foam-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "PPA on the foam is PPA on the liquid times (1 − quality), if sand is added only to the liquid phase. On n2-foam-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Cooldown of the cryogenic pump and lines comes before the job. Frost, leaks, and a stable pump temperature are part of the pre-job check. On n2-foam-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "CO2 can form dry ice when pressure drops. A plugged line or choke is a CO2 hazard as well as a rate problem. On n2-foam-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Energized returns can surge. Flow back through rigid iron, not rubber hose. Keep people out of the line of fire. On n2-foam-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Gas-energized jobs still need the same iron ratings, restraints, and exclusion zone as a conventional frac. On n2-foam-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-experienced, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On n2-foam-experienced, what is the working rule in concept 1?",
      "answer": "Foam quality is usually stated at a pressure and temperature. Quality at the wellhead is not the same as quality at the perforations because gas compresses."
    },
    {
      "question": "On n2-foam-experienced, what is the working rule in concept 2?",
      "answer": "If liquid rate and quality are known, foam rate = liquid rate ÷ (1 − quality). Nitrogen or CO2 rate is then foam rate minus liquid rate."
    },
    {
      "question": "On n2-foam-experienced, what is the working rule in concept 3?",
      "answer": "PPA on the foam is PPA on the liquid times (1 − quality), if sand is added only to the liquid phase."
    },
    {
      "question": "On n2-foam-experienced, what is the working rule in concept 4?",
      "answer": "Cooldown of the cryogenic pump and lines comes before the job. Frost, leaks, and a stable pump temperature are part of the pre-job check."
    },
    {
      "question": "On n2-foam-experienced, what is the working rule in concept 5?",
      "answer": "CO2 can form dry ice when pressure drops. A plugged line or choke is a CO2 hazard as well as a rate problem."
    },
    {
      "question": "On n2-foam-experienced, what answer does the example 'Foam rate at 80 quality' produce?",
      "answer": "60 BPM foam; 48 BPM gas at 80 quality"
    }
  ],
  calculatorLinks: [
    { label: 'Open HP calculators', tab: 'hp' },
    { label: 'Iron rate limit', tab: 'hp', toolId: 'hp__iron-rate-limit-max-pressure' },
  ],
  keywords: 'n2 co2 foam experienced quality foam rate ppa cooldown flowback rigid iron dry ice',
};

export const N2_FOAM_SEASONED: FieldBulletin = {
  id: 'n2-foam-seasoned',
  section: 'n2-foam',
  level: 'seasoned',
  topic: 'n2-foam',
  sectionLabel: 'N2 / CO2',
  title: 'Energized Fluid Design and Well Control',
  subtitle: 'Hydrostatic of foam, gas volumes, cooldown, and energized flowback',
  readMinutes: 7,
  accent: '#155e75',
  accentSoft: '#cffafe',
  tldr: [
    'Foam hydrostatic is much lower than the liquid hydrostatic because gas takes up volume.',
    'Nitrogen volume depends on pressure and temperature. Use the gas tables or the job model. Do not invent a standard-cubic-foot factor on the deck.',
    'Energized wells can unload suddenly. Flowback design, chokes, and iron matter as much as the pump schedule.',
  ],
  concepts: [
    'A 70 quality foam is about 30% liquid, so its density and hydrostatic head are far below the base liquid. Surface pressure and BHP calculations have to use the foam, not the water.',
    'Nitrogen volume depends on pressure and temperature. A simple scf-per-barrel factor is only a planning estimate. Use the gas tables or the job model for the real rate.',
    'CO2 is denser and more soluble than nitrogen. It can help hydrostatic and can also create more severe cold and plug hazards.',
    'Cooldown volume is the liquid needed to bring the pump and lines to operating temperature before the job. Skipping cooldown wastes gas and can damage equipment.',
    'After the job, energized fluid in the wellbore can flow back at high rate. Choke size, iron, and the exclusion zone have to be ready before the well is opened.',
    'Do not use rubber hose on energized flowback. Debris, plugs, and gas slugs make hose a poor choice.',
    'Low spots around the wellhead and tanks can hold nitrogen or CO2 after the job. Atmospheric checks still apply after the pumps stop.',
  ],
  examples: [
    {
      id: 'n2-s-hydro',
      title: 'Approximate foam hydrostatic',
      scenario:
        'Base liquid is 8.40 lb/gal. Foam quality is 70%, so liquid fraction is 0.30. Ignore gas density and estimate foam density and hydrostatic at 6,000 ft TVD.',
      formula: 'Foam density ≈ liquid density × (1 − quality). Hydrostatic = density × TVD × 0.05195.',
      steps: [
        { label: 'Step 1 — Foam density', detail: '8.40 × 0.30 = 2.52 lb/gal.' },
        { label: 'Step 2 — Hydrostatic', detail: '2.52 × 6,000 × 0.05195 = 785.5 psi.' },
      ],
      answer: 'About 2.52 lb/gal and 786 psi hydrostatic, ignoring gas density',
    },
    {
      id: 'n2-s-gas-vol',
      title: 'Gas volume at the stated quality',
      scenario:
        'A job will pump 180 bbl of liquid as 70 quality foam. Find foam volume and gas volume at that quality. This is a volume balance, not a standard-cubic-foot conversion.',
      formula: 'Foam volume = liquid ÷ (1 − quality). Gas volume = foam × quality.',
      steps: [
        { label: 'Step 1 — Foam volume', detail: '180 ÷ 0.30 = 600 bbl of foam.' },
        { label: 'Step 2 — Gas volume', detail: '600 × 0.70 = 420 bbl of gas at the stated pressure and temperature.' },
      ],
      answer: '600 bbl foam; 420 bbl gas at 70 quality',
    },
    {
      id: 'n2-s-liquid-hydro',
      title: 'Compare with the liquid column',
      scenario: 'The same 8.40 lb/gal liquid fills 6,000 ft TVD with no gas. Find hydrostatic and compare with the foam case.',
      formula: 'Hydrostatic = density × TVD × 0.05195',
      steps: [
        { label: 'Step 1 — Liquid hydrostatic', detail: '8.40 × 6,000 × 0.05195 = 2,618.3 psi.' },
        { label: 'Step 2 — Difference', detail: '2,618 − 786 = 1,832 psi less hydrostatic on the foam estimate.' },
      ],
      answer: '2,618 psi liquid hydrostatic versus about 786 psi on the 70 quality foam estimate',
    },
  ],
  troubleshooting: [
    {
      see: 'Wellhead pressure lower than the model on a foam job',
      cause: 'Quality higher than planned, or hydrostatic overestimated',
      action: 'Recheck liquid and gas rates, then recompute foam density.',
    },
    {
      see: 'Sudden unload during flowback',
      cause: 'Gas breaking out of the foam or the liquid',
      action: 'Follow the flowback SOP. Keep people off the iron and off rubber hose.',
    },
    {
      see: 'CO2 job with a frozen choke',
      cause: 'Joule-Thomson cooling and dry ice',
      action: 'Treat the choke as a pressure and cold hazard. Follow the CO2 flowback procedure.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Energized flowback',
      body: 'Open the well only with the flowback iron, choke, and exclusion zone in place. Do not use rubber hose on energized returns.',
    },
    {
      tone: 'amber',
      title: 'After the pumps stop',
      body: 'Gas can still collect in low spots. Keep atmospheric checks and ignition control in place until the location is clear.',
    },
  ],
  sections: [
    {
      "id": "n2-foam-seasoned-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "A 70 quality foam is about 30% liquid, so its density and hydrostatic head are far below the base liquid. Surface pressure and BHP calculations have to use the foam, not the water."
        }
      ]
    },
    {
      "id": "n2-foam-seasoned-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Nitrogen volume depends on pressure and temperature. A simple scf-per-barrel factor is only a planning estimate. Use the gas tables or the job model for the real rate."
        },
        {
          "type": "p",
          "text": "CO2 is denser and more soluble than nitrogen. It can help hydrostatic and can also create more severe cold and plug hazards."
        },
        {
          "type": "p",
          "text": "Worked example on n2-foam-seasoned, Approximate foam hydrostatic. Base liquid is 8.40 lb/gal. Foam quality is 70%, so liquid fraction is 0.30. Ignore gas density and estimate foam density and hydrostatic at 6,000 ft TVD."
        },
        {
          "type": "p",
          "text": "The relationship used on n2-foam-seasoned is: Foam density ≈ liquid density × (1 − quality). Hydrostatic = density × TVD × 0.05195."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on n2-foam-seasoned in order. Step 1 — Foam density: 8.40 × 0.30 = 2.52 lb/gal. Step 2 — Hydrostatic: 2.52 × 6,000 × 0.05195 = 785.5 psi."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on n2-foam-seasoned is: About 2.52 lb/gal and 786 psi hydrostatic, ignoring gas density. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "n2-foam-seasoned-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Cooldown volume is the liquid needed to bring the pump and lines to operating temperature before the job. Skipping cooldown wastes gas and can damage equipment."
        },
        {
          "type": "p",
          "text": "After the job, energized fluid in the wellbore can flow back at high rate. Choke size, iron, and the exclusion zone have to be ready before the well is opened."
        }
      ]
    },
    {
      "id": "n2-foam-seasoned-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1 on n2-foam-seasoned: Wellhead pressure lower than the model on a foam job. A likely cause on n2-foam-seasoned is Quality higher than planned, or hydrostatic overestimated. The action on n2-foam-seasoned is Recheck liquid and gas rates, then recompute foam density."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on n2-foam-seasoned: Sudden unload during flowback. A likely cause on n2-foam-seasoned is Gas breaking out of the foam or the liquid. The action on n2-foam-seasoned is Follow the flowback SOP. Keep people off the iron and off rubber hose."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on n2-foam-seasoned: CO2 job with a frozen choke. A likely cause on n2-foam-seasoned is Joule-Thomson cooling and dry ice. The action on n2-foam-seasoned is Treat the choke as a pressure and cold hazard. Follow the CO2 flowback procedure."
        },
        {
          "type": "p",
          "text": "Do not use rubber hose on energized flowback. Debris, plugs, and gas slugs make hose a poor choice."
        }
      ]
    },
    {
      "id": "n2-foam-seasoned-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example on n2-foam-seasoned, Gas volume at the stated quality. A job will pump 180 bbl of liquid as 70 quality foam. Find foam volume and gas volume at that quality. This is a volume balance, not a standard-cubic-foot conversion."
        },
        {
          "type": "p",
          "text": "The relationship used on n2-foam-seasoned is: Foam volume = liquid ÷ (1 − quality). Gas volume = foam × quality."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on n2-foam-seasoned in order. Step 1 — Foam volume: 180 ÷ 0.30 = 600 bbl of foam. Step 2 — Gas volume: 600 × 0.70 = 420 bbl of gas at the stated pressure and temperature."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on n2-foam-seasoned is: 600 bbl foam; 420 bbl gas at 70 quality. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on n2-foam-seasoned, Compare with the liquid column. The same 8.40 lb/gal liquid fills 6,000 ft TVD with no gas. Find hydrostatic and compare with the foam case."
        },
        {
          "type": "p",
          "text": "The relationship used on n2-foam-seasoned is: Hydrostatic = density × TVD × 0.05195"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on n2-foam-seasoned in order. Step 1 — Liquid hydrostatic: 8.40 × 6,000 × 0.05195 = 2,618.3 psi. Step 2 — Difference: 2,618 − 786 = 1,832 psi less hydrostatic on the foam estimate."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on n2-foam-seasoned is: 2,618 psi liquid hydrostatic versus about 786 psi on the 70 quality foam estimate. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "n2-foam-seasoned-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on n2-foam-seasoned, Energized flowback: Open the well only with the flowback iron, choke, and exclusion zone in place. Do not use rubber hose on energized returns."
        },
        {
          "type": "p",
          "text": "Safety check on n2-foam-seasoned, After the pumps stop: Gas can still collect in low spots. Keep atmospheric checks and ignition control in place until the location is clear."
        },
        {
          "type": "list",
          "items": [
            "Before the step on n2-foam-seasoned, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on n2-foam-seasoned, call rate and pressure with the units attached.",
            "After the step on n2-foam-seasoned, write what actually happened, including any reading that did not match the ticket."
          ]
        }
      ]
    },
    {
      "id": "n2-foam-seasoned-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call on n2-foam-seasoned names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on n2-foam-seasoned."
        },
        {
          "type": "p",
          "text": "Handoff on n2-foam-seasoned: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "n2-foam-seasoned-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss on n2-foam-seasoned is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on n2-foam-seasoned."
        },
        {
          "type": "p",
          "text": "Another miss on n2-foam-seasoned is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on n2-foam-seasoned."
        },
        {
          "type": "p",
          "text": "Low spots around the wellhead and tanks can hold nitrogen or CO2 after the job. Atmospheric checks still apply after the pumps stop."
        },
        {
          "type": "p",
          "text": "A 70 quality foam is about 30% liquid, so its density and hydrostatic head are far below the base liquid. Surface pressure and BHP calculations have to use the foam, not the water. On n2-foam-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Nitrogen volume depends on pressure and temperature. A simple scf-per-barrel factor is only a planning estimate. Use the gas tables or the job model for the real rate. On n2-foam-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "CO2 is denser and more soluble than nitrogen. It can help hydrostatic and can also create more severe cold and plug hazards. On n2-foam-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Cooldown volume is the liquid needed to bring the pump and lines to operating temperature before the job. Skipping cooldown wastes gas and can damage equipment. On n2-foam-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "After the job, energized fluid in the wellbore can flow back at high rate. Choke size, iron, and the exclusion zone have to be ready before the well is opened. On n2-foam-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Do not use rubber hose on energized flowback. Debris, plugs, and gas slugs make hose a poor choice. On n2-foam-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Low spots around the wellhead and tanks can hold nitrogen or CO2 after the job. Atmospheric checks still apply after the pumps stop. On n2-foam-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A 70 quality foam is about 30% liquid, so its density and hydrostatic head are far below the base liquid. Surface pressure and BHP calculations have to use the foam, not the water. On n2-foam-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Nitrogen volume depends on pressure and temperature. A simple scf-per-barrel factor is only a planning estimate. Use the gas tables or the job model for the real rate. On n2-foam-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "CO2 is denser and more soluble than nitrogen. It can help hydrostatic and can also create more severe cold and plug hazards. On n2-foam-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Cooldown volume is the liquid needed to bring the pump and lines to operating temperature before the job. Skipping cooldown wastes gas and can damage equipment. On n2-foam-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "After the job, energized fluid in the wellbore can flow back at high rate. Choke size, iron, and the exclusion zone have to be ready before the well is opened. On n2-foam-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on n2-foam-seasoned, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On n2-foam-seasoned, what is the working rule in concept 1?",
      "answer": "A 70 quality foam is about 30% liquid, so its density and hydrostatic head are far below the base liquid. Surface pressure and BHP calculations have to use the foam, not the water."
    },
    {
      "question": "On n2-foam-seasoned, what is the working rule in concept 2?",
      "answer": "Nitrogen volume depends on pressure and temperature. A simple scf-per-barrel factor is only a planning estimate. Use the gas tables or the job model for the real rate."
    },
    {
      "question": "On n2-foam-seasoned, what is the working rule in concept 3?",
      "answer": "CO2 is denser and more soluble than nitrogen. It can help hydrostatic and can also create more severe cold and plug hazards."
    },
    {
      "question": "On n2-foam-seasoned, what is the working rule in concept 4?",
      "answer": "Cooldown volume is the liquid needed to bring the pump and lines to operating temperature before the job. Skipping cooldown wastes gas and can damage equipment."
    },
    {
      "question": "On n2-foam-seasoned, what is the working rule in concept 5?",
      "answer": "After the job, energized fluid in the wellbore can flow back at high rate. Choke size, iron, and the exclusion zone have to be ready before the well is opened."
    },
    {
      "question": "On n2-foam-seasoned, what answer does the example 'Approximate foam hydrostatic' produce?",
      "answer": "About 2.52 lb/gal and 786 psi hydrostatic, ignoring gas density"
    }
  ],
  calculatorLinks: [
    { label: 'Bottom hole pressure', tab: 'wellbore', toolId: 'wellbore__bottom-hole-pressure-bhp' },
    { label: 'Open Wellbore calculators', tab: 'wellbore' },
  ],
  keywords: 'n2 co2 foam seasoned hydrostatic quality cooldown energized flowback dry ice well control',
};
