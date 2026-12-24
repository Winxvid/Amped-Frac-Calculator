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
    'Nitrogen and CO2 can displace air. Low spots, pits, and tanks can become oxygen-deficient.'
  ],
  concepts: [
    'Nitrogen (N2) is an inert gas. It does not burn, but it can push oxygen out of a space. Breathing air needs enough oxygen; a nitrogen cloud can knock a person down with little warning.',
    'Carbon dioxide (CO2) is also an asphyxiant and is heavier than air, so it collects in low places. CO2 can also form dry ice plugs when it expands and cools.',
    'Cryogenic means extremely cold. Liquid nitrogen and liquid CO2 can freeze skin on contact. Wear the cryogenic gloves, face shield, and clothing the SOP requires.',
    'If cryogenic liquid hits skin or eyes, thaw the area with lukewarm water. Do not rub, and do not use hot water. Get medical help.',
    'A closed valve on both ends of a line can trap liquid. As the liquid warms, pressure climbs. Every section of cryogenic line needs a relief path.',
    'Foam is gas mixed with liquid and a foamer. Foam quality is the percent of the foam that is gas. Higher quality means less liquid in the same foam volume.'
  ],
  examples: [
    {
      id: 'n2-g-quality',
      title: 'What 70 quality means',
      scenario: 'A foam job is called 70 quality. What fraction of the foam volume is gas, and what fraction is liquid?',
      formula: 'Quality = gas volume ÷ foam volume. Liquid fraction = 1 − quality.',
      steps: [
        { label: 'Step 1 — Gas', detail: '70 quality means 70% gas.' },
        { label: 'Step 2 — Liquid', detail: '100% − 70% = 30% liquid.' }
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
        { label: 'Step 2 — Clothing', detail: 'Remove clothing that is not frozen to the skin. Do not rub the burn.' }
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
    }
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
    }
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
    }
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
          "text": "Worked example, What 70 quality means. A foam job is called 70 quality. What fraction of the foam volume is gas, and what fraction is liquid?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Quality = gas volume ÷ foam volume. Liquid fraction = 1 − quality."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Gas: 70 quality means 70% gas. Step 2 — Liquid: 100% − 70% = 30% liquid."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 70% gas and 30% liquid by volume at the stated pressure and temperature. If your number disagrees, check the unit on each line before you change the job."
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
          "text": "Trouble sign 1: White vapor cloud at a fitting. A likely cause is a leak of cold gas or liquid. The action is stay upwind and uphill of CO2. Do not walk into the cloud. Tell the supervisor."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: A line between two closed valves starting to frost and sweat. A likely cause is trapped cryogenic liquid warming up. The action is clear the area. Do not open a valve blindly. Follow the cryogenic SOP."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Someone feeling dizzy near a pit or tank after a nitrogen job. A likely cause is possible oxygen deficiency. The action is get people out, do not enter to rescue without supplied air and a plan, and call for help."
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
          "text": "Worked example, Cryogenic splash first aid. Liquid nitrogen splashes a worker’s forearm. What is the first aid?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Thaw with lukewarm water. Do not rub. Get medical help."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Water: Flush or soak with lukewarm water. Do not use hot water. Step 2 — Clothing: Remove clothing that is not frozen to the skin. Do not rub the burn."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: Lukewarm water, no rubbing, medical help. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Cryogenic splash. Liquid nitrogen splashes a forearm. What is the first aid?"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Water: Flush with lukewarm water. Do not use hot water. Step 2 — Skin: Do not rub. Remove clothing that is not frozen to the skin."
        }
      ]
    },
    {
      "id": "n2-foam-green-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Asphyxiation: Nitrogen and CO2 can displace oxygen. Do not enter a pit, tank, or low spot after a gas job without the confined-space and atmospheric checks in the SOP. Rescue needs supplied air."
        },
        {
          "type": "p",
          "text": "Safety check, Trapped liquid: Never close both ends of a cryogenic line without a relief path. Expanding liquid can burst the pipe."
        },
        {
          "type": "p",
          "text": "Safety check, Cryogenic PPE and first aid: Wear cryogenic gloves, face shield, and the clothing on the JSA. For a burn, use lukewarm water, do not rub, and get medical help."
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
      "id": "n2-foam-green-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A gas-job call names a leak, a relief lift, or an oxygen alarm. On the handoff, the next hand hears whether lines are cold, whether the area is monitored, and whether flowback iron is ready."
        }
      ]
    },
    {
      "id": "n2-foam-green-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "Nitrogen is an inert gas. It does not burn, but it can push oxygen out of a space. A nitrogen cloud can knock a person down with little warning."
        },
        {
          "type": "p",
          "text": "Carbon dioxide is also an asphyxiant and is heavier than air, so it collects in low places. CO2 can also form dry ice plugs when it expands and cools."
        },
        {
          "type": "p",
          "text": "Cryogenic means extremely cold. Liquid nitrogen and liquid CO2 can freeze skin on contact. Wear the cryogenic gloves, face shield, and clothing the SOP requires."
        },
        {
          "type": "p",
          "text": "If cryogenic liquid hits skin or eyes, thaw the area with lukewarm water. Do not rub, and do not use hot water. Get medical help."
        },
        {
          "type": "p",
          "text": "A closed valve on both ends of a line can trap liquid. As the liquid warms, pressure climbs. Every section of cryogenic line needs a relief path."
        },
        {
          "type": "p",
          "text": "Do not enter a pit, tank, or low spot after a gas job without the confined-space and atmospheric check."
        },
        {
          "type": "p",
          "text": "Foam quality is the gas fraction. Seventy quality means about 70 percent gas and 30 percent liquid at the stated pressure and temperature."
        },
        {
          "type": "p",
          "text": "Gas-cut returns can surge. Do not use rubber hose on energized flowback. Use rigid iron, restraints, and the flowback exclusion zone."
        },
        {
          "type": "p",
          "text": "Frost on a line is a clue that cryogenic fluid is present. It is not proof that the line is safe to touch or to open."
        },
        {
          "type": "p",
          "text": "Keep people away from relief outlets. A relief valve that lifts can discharge cold gas or liquid without a long warning."
        },
        {
          "type": "p",
          "text": "Oxygen monitors are part of the gas job, not an optional extra. A normal-looking pit can still be short of oxygen."
        },
        {
          "type": "p",
          "text": "If a line plugs with dry ice, stay clear and follow the procedure. Do not heat a plugged cryogenic line with an open flame."
        },
        {
          "type": "p",
          "text": "Report a leak, a relief lift, or a low oxygen alarm immediately. Gas hazards do not wait for the end of the stage."
        },
        {
          "type": "p",
          "text": "After the job, energized fluid can still be in the well and the iron. The well is opened only when flowback iron and the exclusion zone are ready."
        },
        {
          "type": "p",
          "text": "Cryogenic PPE is different from acid PPE. Use the gear the SOP names for cold liquid, including face and hand protection."
        },
        {
          "type": "p",
          "text": "A green hand does not operate the nitrogen or CO2 pump. The job is to stay clear, watch for leaks, and call what you see."
        },
        {
          "type": "p",
          "text": "Seventy quality means 70 percent gas and 30 percent liquid by volume at the stated pressure and temperature."
        },
        {
          "type": "p",
          "text": "Nitrogen can push oxygen out of a space. Do not enter a pit, tank, or low spot after a gas job without the atmospheric check."
        },
        {
          "type": "p",
          "text": "CO2 is heavier than air and collects in low places. It can also form dry ice plugs."
        },
        {
          "type": "p",
          "text": "Cryogenic liquid can freeze skin. Wear the gloves, face shield, and clothing the SOP requires."
        },
        {
          "type": "p",
          "text": "Thaw a cold injury with lukewarm water. Do not rub, and do not use hot water."
        },
        {
          "type": "p",
          "text": "Every section of cryogenic line needs a relief path. Trapped liquid builds pressure as it warms."
        },
        {
          "type": "p",
          "text": "Do not use rubber hose on energized flowback."
        },
        {
          "type": "p",
          "text": "Frost on a line is a clue, not proof that the line is safe to touch."
        },
        {
          "type": "p",
          "text": "Keep people away from relief outlets."
        },
        {
          "type": "p",
          "text": "Oxygen monitors are part of the gas job."
        },
        {
          "type": "p",
          "text": "Do not heat a plugged cryogenic line with an open flame."
        },
        {
          "type": "p",
          "text": "A green hand stays clear, watches for leaks, and calls what they see."
        },
        {
          "type": "p",
          "text": "Stay out of low spots after a nitrogen or CO2 job until the air is checked."
        },
        {
          "type": "p",
          "text": "Wear cryogenic PPE when cold liquid or cold iron may be touched."
        },
        {
          "type": "p",
          "text": "Do not rub a frozen area or use hot water."
        },
        {
          "type": "p",
          "text": "Never trap cryogenic liquid between two closed valves."
        },
        {
          "type": "p",
          "text": "Keep clear of relief outlets."
        },
        {
          "type": "p",
          "text": "Use an oxygen monitor. A pit can be short of oxygen and still look normal."
        },
        {
          "type": "p",
          "text": "Do not use rubber hose on gas-cut returns."
        },
        {
          "type": "p",
          "text": "Report frost, leaks, and alarms immediately."
        },
        {
          "type": "p",
          "text": "Do not heat a plugged cold line with a flame."
        },
        {
          "type": "p",
          "text": "A new hand does not operate the gas pump. Stay clear and call what you see."
        },
        {
          "type": "p",
          "text": "Stay out of low spots until the air is checked."
        },
        {
          "type": "p",
          "text": "Wear cryogenic PPE around cold liquid and cold iron."
        },
        {
          "type": "p",
          "text": "Do not rub a frozen injury or use hot water."
        },
        {
          "type": "p",
          "text": "Do not trap cryogenic liquid between closed valves."
        },
        {
          "type": "p",
          "text": "Keep clear of relief outlets."
        },
        {
          "type": "p",
          "text": "Use the oxygen monitor."
        },
        {
          "type": "p",
          "text": "Keep rubber hose off gas-cut returns."
        },
        {
          "type": "p",
          "text": "Report frost, leaks, and alarms immediately."
        },
        {
          "type": "p",
          "text": "Do not flame-heat a plugged cold line."
        },
        {
          "type": "p",
          "text": "Stay clear of the gas pump and call what you see."
        },
        {
          "type": "p",
          "text": "Before the gas job, confirm oxygen monitors, cryogenic PPE, and the exclusion zone. A gas job is not started on a verbal “it should be fine.”"
        },
        {
          "type": "p",
          "text": "Stay out of pits and low spots until the air is checked. Nitrogen and CO2 can displace oxygen without a strong warning smell."
        },
        {
          "type": "p",
          "text": "If cold liquid contacts skin, use lukewarm water and get medical help. Do not rub the area and do not use hot water."
        },
        {
          "type": "p",
          "text": "Never leave cryogenic liquid trapped between two closed valves. Warming liquid builds pressure."
        },
        {
          "type": "p",
          "text": "Keep rubber hose off energized returns. Gas-cut fluid can surge and whip a hose."
        },
        {
          "type": "p",
          "text": "Report frost, a leak, a relief lift, or an oxygen alarm as soon as it is seen."
        },
        {
          "type": "p",
          "text": "A new hand stays clear of the gas pump and calls what they see. Operating that pump is not a green-hand task."
        },
        {
          "type": "p",
          "text": "Before the gas job, confirm monitors, PPE, and the exclusion zone are in place."
        },
        {
          "type": "p",
          "text": "Stay out of low spots until oxygen is checked."
        },
        {
          "type": "p",
          "text": "Report frost, leaks, relief lifts, and alarms immediately."
        },
        {
          "type": "p",
          "text": "Keep rubber hose off energized returns."
        },
        {
          "type": "p",
          "text": "If a cold line is plugged, stay clear and follow the procedure. Do not use a flame."
        },
        {
          "type": "p",
          "text": "Confirm monitors, cryogenic PPE, and the exclusion zone before the gas job starts."
        },
        {
          "type": "p",
          "text": "Stay out of low spots until oxygen is checked."
        },
        {
          "type": "p",
          "text": "Report frost, leaks, relief lifts, and alarms as soon as they are seen."
        },
        {
          "type": "p",
          "text": "Keep rubber hose off energized returns, and do not flame-heat a plugged cold line."
        },
        {
          "type": "p",
          "text": "A new hand stays clear of the gas pump and calls what they see."
        },
        {
          "type": "p",
          "text": "The gas job does not start until oxygen monitors, cryogenic PPE, and the exclusion zone are in place. Low spots stay closed until the air is checked."
        },
        {
          "type": "p",
          "text": "Frost, a leak, a relief lift, or an oxygen alarm is called immediately. Rubber hose stays off energized returns."
        },
        {
          "type": "p",
          "text": "Before anyone opens a cryogenic line, confirm the relief path is open and the oxygen monitor is reading. A closed relief path is a stop-work item."
        },
        {
          "type": "p",
          "text": "Keep the oxygen reading and the exclusion zone in place until the gas job is finished and the air has been checked again."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "Nitrogen does not burn. Why is a nitrogen cloud still deadly?",
      "answer": "It can push oxygen out of a space. Breathing air needs enough oxygen, and a nitrogen cloud can knock a person down with little warning."
    },
    {
      "question": "Why is CO2 a particular hazard in pits and low spots?",
      "answer": "It is an asphyxiant and heavier than air, so it collects low. It can also form dry ice plugs when it expands and cools."
    },
    {
      "question": "Cryogenic liquid hits skin. How do you thaw the area?",
      "answer": "With lukewarm water. Do not rub, and do not use hot water. Get medical help."
    },
    {
      "question": "A cryogenic line is valved closed on both ends. What happens as the trapped liquid warms?",
      "answer": "Pressure climbs. Every section of cryogenic line needs a relief path."
    },
    {
      "question": "May you enter a pit or tank after a gas job without a check?",
      "answer": "No. Do not enter a pit, tank, or low spot after a gas job without the confined-space and atmospheric check."
    },
    {
      "question": "What does 70 quality mean in the green-hand example?",
      "answer": "70 percent gas and 30 percent liquid by volume at the stated pressure and temperature."
    }
  ],
  calculatorLinks: [
    { label: 'Open Wellbore calculators', tab: 'wellbore' },
    { label: 'Open HP calculators', tab: 'hp' }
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
    'Do not flow back energized fluid through rubber hose. Use rigid iron and the flowback SOP.'
  ],
  concepts: [
    'Foam quality is usually stated at a pressure and temperature. Quality at the wellhead is not the same as quality at the perforations because gas compresses.',
    'If liquid rate and quality are known, foam rate = liquid rate ÷ (1 − quality). Nitrogen or CO2 rate is then foam rate minus liquid rate.',
    'PPA on the foam is PPA on the liquid times (1 − quality), if sand is added only to the liquid phase.',
    'Cooldown of the cryogenic pump and lines comes before the job. Frost, leaks, and a stable pump temperature are part of the pre-job check.',
    'CO2 can form dry ice when pressure drops. A plugged line or choke is a CO2 hazard as well as a rate problem.',
    'Energized returns can surge. Flow back through rigid iron, not rubber hose. Keep people out of the line of fire.',
    'Gas-energized jobs still need the same iron ratings, restraints, and exclusion zone as a conventional frac.'
  ],
  examples: [
    {
      id: 'n2-e-foam-rate',
      title: 'Foam rate at 80 quality',
      scenario: 'Liquid rate is 12 BPM and foam quality is 80%. Find foam rate and gas rate at that quality.',
      formula: 'Foam rate = liquid rate ÷ (1 − quality). Gas rate = foam rate − liquid rate.',
      steps: [
        { label: 'Step 1 — Foam rate', detail: '1 − 0.80 = 0.20. Then 12 ÷ 0.20 = 60 BPM foam.' },
        { label: 'Step 2 — Gas rate', detail: '60 − 12 = 48 BPM of gas at that quality.' }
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
        { label: 'Step 2 — Foam PPA', detail: '2.0 × 0.30 = 0.60 PPA on the foam.' }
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
        { label: 'Step 2 — Gas', detail: '600 × 0.80 = 480 bbl gas at that quality.' }
      ],
      answer: '600 bbl foam; 480 bbl gas at 80 quality',
    }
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
    }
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
    }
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
          "text": "Worked example, Foam rate at 80 quality. Liquid rate is 12 BPM and foam quality is 80%. Find foam rate and gas rate at that quality."
        },
        {
          "type": "p",
          "text": "The relationship used is: Foam rate = liquid rate ÷ (1 − quality). Gas rate = foam rate − liquid rate."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Foam rate: 1 − 0.80 = 0.20. Then 12 ÷ 0.20 = 60 BPM foam. Step 2 — Gas rate: 60 − 12 = 48 BPM of gas at that quality."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 60 BPM foam; 48 BPM gas at 80 quality. If your number disagrees, check the unit on each line before you change the job."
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
          "text": "Trouble sign 1: Foam quality swinging. A likely cause is liquid rate or gas rate drifting, or a foamer problem. The action is hold one rate steady, check the other, and confirm foamer delivery."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: CO2 pump icing or losing prime. A likely cause is cooldown incomplete, vapor lock, or a supply problem. The action is follow the CO2 unit procedure. Do not force a pump that is not cooled down."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Flowback hose jumping. A likely cause is energized fluid in a hose that should not be in that service. The action is shut in per the SOP. Flow back through rigid iron."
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
          "text": "Worked example, PPA on the foam. Sand is added at 2.0 PPA on the liquid. Foam quality is 70%. What is PPA on the foam?"
        },
        {
          "type": "p",
          "text": "The relationship used is: PPA on foam = PPA on liquid × (1 − quality)"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Liquid fraction: 1 − 0.70 = 0.30. Step 2 — Foam PPA: 2.0 × 0.30 = 0.60 PPA on the foam."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 0.60 PPA on the foam. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Foam volume from 120 bbl of liquid at 80 quality. 120 bbl of liquid is foamed to 80 quality. Find foam volume and gas volume at that quality."
        },
        {
          "type": "p",
          "text": "The relationship used is: Foam volume = liquid volume ÷ (1 − quality). Gas volume = foam × quality."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Foam: 120 ÷ 0.20 = 600 bbl foam. Step 2 — Gas: 600 × 0.80 = 480 bbl gas at that quality."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 600 bbl foam; 480 bbl gas at 80 quality. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "n2-foam-experienced-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, No rubber hose on energized flowback: Gas-cut returns can surge and whip hose. Use rigid iron, restraints, and the flowback exclusion zone."
        },
        {
          "type": "p",
          "text": "Safety check, CO2 dry ice plugs: A sudden pressure drop can freeze CO2 into a plug. Treat a plugged CO2 line as pressurized until it is proven otherwise."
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
      "id": "n2-foam-experienced-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A foam call names liquid rate, gas rate, and quality. On the handoff, the next hand hears cooldown status and any plug or surge."
        }
      ]
    },
    {
      "id": "n2-foam-experienced-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "On n2-foam-experienced, nitrogen rate and liquid rate together set foam quality. A change in either one changes what the well sees. The experienced hand calls both rates with units, watches returns, and does not raise nitrogen on a guess when the foam at the sample point does not match the ticket."
        },
        {
          "type": "p",
          "text": "Gas-energized jobs still need the same iron ratings, restraints, and exclusion zone as a conventional frac."
        },
        {
          "type": "p",
          "text": "Foam quality is stated at a pressure and temperature. Quality at the wellhead is not the same as quality at the perforations because gas compresses."
        },
        {
          "type": "p",
          "text": "If liquid rate and quality are known, foam rate equals liquid rate divided by 1 minus quality. Gas rate is then foam rate minus liquid rate."
        },
        {
          "type": "p",
          "text": "PPA on the foam is PPA on the liquid times 1 minus quality, if sand is added only to the liquid phase."
        },
        {
          "type": "p",
          "text": "Cooldown of the cryogenic pump and lines comes before the job. Frost, leaks, and a stable pump temperature are part of the pre-job check."
        },
        {
          "type": "p",
          "text": "CO2 can form dry ice when pressure drops. A plugged line or choke is a CO2 hazard as well as a rate problem."
        },
        {
          "type": "p",
          "text": "Do not flow back energized fluid through rubber hose. Use rigid iron, restraints, and the flowback exclusion zone."
        },
        {
          "type": "p",
          "text": "A quality change at constant liquid rate changes foam rate and hydrostatic. Call the new quality and the new rates. Do not leave the chart to explain itself."
        },
        {
          "type": "p",
          "text": "Sand concentration on the foam is lower than sand concentration on the liquid. A densometer on the liquid side is not the foam density."
        },
        {
          "type": "p",
          "text": "Cooldown wastes gas if it is rushed, and it can damage the pump if it is skipped. Follow the cooldown volume and the temperature check."
        },
        {
          "type": "p",
          "text": "Gas rate and liquid rate have to stay in the ratio the quality requires. If one pump drifts, quality drifts, and the well sees a different fluid."
        },
        {
          "type": "p",
          "text": "Energized jobs still need iron ratings, restraints, and an exclusion zone. Gas does not make a weak union acceptable."
        },
        {
          "type": "p",
          "text": "Record liquid rate, gas rate, quality, and any plug or surge. Those numbers are the handoff for flowback."
        },
        {
          "type": "p",
          "text": "At 80 quality and 12 BPM liquid, foam rate is 60 BPM and gas rate is 48 BPM. Quality is a fraction, so 1 minus 0.80 is 0.20."
        },
        {
          "type": "p",
          "text": "Foam quality at the wellhead is not the same as quality at the perforations because gas compresses."
        },
        {
          "type": "p",
          "text": "PPA on the foam is PPA on the liquid times 1 minus quality, if sand is added only to the liquid."
        },
        {
          "type": "p",
          "text": "Cooldown comes before the job. Frost, leaks, and a stable pump temperature are part of the pre-job check."
        },
        {
          "type": "p",
          "text": "A plugged CO2 line or choke is a hazard as well as a rate problem."
        },
        {
          "type": "p",
          "text": "Gas-cut returns can surge and whip hose. Use rigid iron and the flowback exclusion zone."
        },
        {
          "type": "p",
          "text": "A quality change at constant liquid rate changes foam rate and hydrostatic. Call the new rates."
        },
        {
          "type": "p",
          "text": "A densometer on the liquid side is not the foam density."
        },
        {
          "type": "p",
          "text": "If one pump drifts, quality drifts, and the well sees a different fluid."
        },
        {
          "type": "p",
          "text": "Energized jobs still need iron ratings, restraints, and an exclusion zone."
        },
        {
          "type": "p",
          "text": "Record liquid rate, gas rate, quality, and any plug or surge."
        },
        {
          "type": "p",
          "text": "Sand concentration on the foam is lower than sand concentration on the liquid at the same liquid PPA."
        },
        {
          "type": "p",
          "text": "Calculate foam rate from liquid rate and quality before the pumps start. At 80 quality, foam rate is liquid rate divided by 0.20."
        },
        {
          "type": "p",
          "text": "Remember that quality changes with pressure. Wellhead quality is not bottom-hole quality."
        },
        {
          "type": "p",
          "text": "Sand added to the liquid is diluted by the gas. Foam PPA is lower than liquid PPA."
        },
        {
          "type": "p",
          "text": "Finish cooldown before the job rate is called. A warm pump is not ready."
        },
        {
          "type": "p",
          "text": "Watch for CO2 plugs at chokes and pressure drops."
        },
        {
          "type": "p",
          "text": "Keep liquid rate and gas rate in the ratio the quality requires."
        },
        {
          "type": "p",
          "text": "Flow back through rigid iron only."
        },
        {
          "type": "p",
          "text": "Write quality, liquid rate, and gas rate on the same line of the log."
        },
        {
          "type": "p",
          "text": "A densometer on the liquid does not read foam density."
        },
        {
          "type": "p",
          "text": "Energized iron still needs ratings, restraints, and an exclusion zone."
        },
        {
          "type": "p",
          "text": "Calculate foam rate from liquid rate and quality before pumping."
        },
        {
          "type": "p",
          "text": "Do not treat wellhead quality as bottom-hole quality."
        },
        {
          "type": "p",
          "text": "Remember that foam PPA is lower than liquid PPA."
        },
        {
          "type": "p",
          "text": "Finish cooldown before the job rate is called."
        },
        {
          "type": "p",
          "text": "Watch CO2 chokes for plugs."
        },
        {
          "type": "p",
          "text": "Hold liquid and gas rates in the quality ratio."
        },
        {
          "type": "p",
          "text": "Flow back through rigid iron only."
        },
        {
          "type": "p",
          "text": "Log quality, liquid rate, and gas rate together."
        },
        {
          "type": "p",
          "text": "Do not read foam density from a liquid densometer."
        },
        {
          "type": "p",
          "text": "Keep ratings, restraints, and the exclusion zone on energized iron."
        },
        {
          "type": "p",
          "text": "If quality drifts, call both pump rates."
        },
        {
          "type": "p",
          "text": "A warm cryogenic pump is not ready for the job rate."
        },
        {
          "type": "p",
          "text": "Before pumping, calculate foam rate from liquid rate and quality. At 80 quality, divide liquid rate by 0.20."
        },
        {
          "type": "p",
          "text": "Write wellhead quality and remember that bottom-hole quality will differ because gas compresses."
        },
        {
          "type": "p",
          "text": "If sand is added only to the liquid, foam PPA is lower than liquid PPA. Do not set the densometer target from the liquid PPA alone."
        },
        {
          "type": "p",
          "text": "Finish cooldown and confirm a stable pump temperature before the job rate is called."
        },
        {
          "type": "p",
          "text": "Hold liquid rate and gas rate in the ratio the quality requires. If one drifts, call both."
        },
        {
          "type": "p",
          "text": "Watch CO2 chokes and pressure drops for plugs. A plug is a rate problem and a cold-fluid hazard."
        },
        {
          "type": "p",
          "text": "Flow back through rigid iron, restraints, and the exclusion zone. Rubber hose stays off energized returns."
        },
        {
          "type": "p",
          "text": "Log quality, liquid rate, and gas rate on the same line so the handoff can rebuild the stage."
        },
        {
          "type": "p",
          "text": "Before pumping, write liquid rate, gas rate, and quality on the job sheet."
        },
        {
          "type": "p",
          "text": "Confirm cooldown is finished before the job rate is called."
        },
        {
          "type": "p",
          "text": "If quality drifts, call both pump rates and correct the ratio."
        },
        {
          "type": "p",
          "text": "Watch CO2 chokes for plugs during pressure changes."
        },
        {
          "type": "p",
          "text": "Flow back only through rigid iron and the exclusion zone."
        },
        {
          "type": "p",
          "text": "Do not set a foam density target from the liquid densometer alone."
        },
        {
          "type": "p",
          "text": "Write liquid rate, gas rate, and quality on the job sheet before pumping."
        },
        {
          "type": "p",
          "text": "Confirm cooldown is finished before the job rate is called."
        },
        {
          "type": "p",
          "text": "If quality drifts, call both pump rates and correct the ratio."
        },
        {
          "type": "p",
          "text": "Watch CO2 chokes for plugs when pressure changes."
        },
        {
          "type": "p",
          "text": "Flow back only through rigid iron and the exclusion zone."
        },
        {
          "type": "p",
          "text": "Do not set a foam density target from the liquid densometer alone."
        },
        {
          "type": "p",
          "text": "Write liquid rate, gas rate, and quality before pumping, and confirm cooldown is finished before the job rate is called."
        },
        {
          "type": "p",
          "text": "If quality drifts, call both pump rates and correct the ratio. Flow back only through rigid iron and the exclusion zone."
        },
        {
          "type": "p",
          "text": "Do not set a foam density target from the liquid densometer, and watch CO2 chokes for plugs when pressure changes."
        },
        {
          "type": "p",
          "text": "Before the foam rate is called, write the liquid rate, the gas rate, and the quality, and confirm those three numbers match the design ratio."
        },
        {
          "type": "p",
          "text": "If the design quality changes during the stage, recalculate foam rate and gas rate before the pumps are moved to the new setpoint."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "Why is foam quality at the wellhead not the same as quality at the perforations?",
      "answer": "Gas compresses. Quality is stated at a pressure and temperature."
    },
    {
      "question": "Liquid rate and quality are known. How do you get foam rate?",
      "answer": "Foam rate equals liquid rate divided by 1 minus quality. Gas rate is then foam rate minus liquid rate."
    },
    {
      "question": "Sand is added only to the liquid phase. How does foam PPA compare with liquid PPA?",
      "answer": "Foam PPA is liquid PPA times 1 minus quality."
    },
    {
      "question": "What has to happen to the cryogenic pump and lines before the job?",
      "answer": "Cooldown. Frost, leaks, and a stable pump temperature are part of the pre-job check."
    },
    {
      "question": "May rubber hose be used on energized flowback?",
      "answer": "No. Gas-cut returns can surge and whip hose. Use rigid iron, restraints, and the flowback exclusion zone."
    },
    {
      "question": "What foam and gas rates does the 80 quality example produce?",
      "answer": "60 BPM foam and 48 BPM gas."
    }
  ],
  calculatorLinks: [
    { label: 'Open HP calculators', tab: 'hp' },
    { label: 'Iron rate limit', tab: 'hp', toolId: 'hp__iron-rate-limit-max-pressure' }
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
    'Energized wells can unload suddenly. Flowback design, chokes, and iron matter as much as the pump schedule.'
  ],
  concepts: [
    'A 70 quality foam is about 30% liquid, so its density and hydrostatic head are far below the base liquid. Surface pressure and BHP calculations have to use the foam, not the water.',
    'Nitrogen volume depends on pressure and temperature. A simple scf-per-barrel factor is only a planning estimate. Use the gas tables or the job model for the real rate.',
    'CO2 is denser and more soluble than nitrogen. It can help hydrostatic and can also create more severe cold and plug hazards.',
    'Cooldown volume is the liquid needed to bring the pump and lines to operating temperature before the job. Skipping cooldown wastes gas and can damage equipment.',
    'After the job, energized fluid in the wellbore can flow back at high rate. Choke size, iron, and the exclusion zone have to be ready before the well is opened.',
    'Do not use rubber hose on energized flowback. Debris, plugs, and gas slugs make hose a poor choice.',
    'Low spots around the wellhead and tanks can hold nitrogen or CO2 after the job. Atmospheric checks still apply after the pumps stop.'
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
        { label: 'Step 2 — Hydrostatic', detail: '2.52 × 6,000 × 0.05195 = 785.5 psi.' }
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
        { label: 'Step 2 — Gas volume', detail: '600 × 0.70 = 420 bbl of gas at the stated pressure and temperature.' }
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
        { label: 'Step 2 — Difference', detail: '2,618 − 786 = 1,832 psi less hydrostatic on the foam estimate.' }
      ],
      answer: '2,618 psi liquid hydrostatic versus about 786 psi on the 70 quality foam estimate',
    }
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
    }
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
    }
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
          "text": "Worked example, Approximate foam hydrostatic. Base liquid is 8.40 lb/gal. Foam quality is 70%, so liquid fraction is 0.30. Ignore gas density and estimate foam density and hydrostatic at 6,000 ft TVD."
        },
        {
          "type": "p",
          "text": "The relationship used is: Foam density ≈ liquid density × (1 − quality). Hydrostatic = density × TVD × 0.05195."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Foam density: 8.40 × 0.30 = 2.52 lb/gal. Step 2 — Hydrostatic: 2.52 × 6,000 × 0.05195 = 785.5 psi."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: About 2.52 lb/gal and 786 psi hydrostatic, ignoring gas density. If your number disagrees, check the unit on each line before you change the job."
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
          "text": "Trouble sign 1: Wellhead pressure lower than the model on a foam job. A likely cause is quality higher than planned, or hydrostatic overestimated. The action is recheck liquid and gas rates, then recompute foam density."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Sudden unload during flowback. A likely cause is gas breaking out of the foam or the liquid. The action is follow the flowback SOP. Keep people off the iron and off rubber hose."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: CO2 job with a frozen choke. A likely cause is joule-Thomson cooling and dry ice. The action is treat the choke as a pressure and cold hazard. Follow the CO2 flowback procedure."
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
          "text": "Worked example, Gas volume at the stated quality. A job will pump 180 bbl of liquid as 70 quality foam. Find foam volume and gas volume at that quality. This is a volume balance, not a standard-cubic-foot conversion."
        },
        {
          "type": "p",
          "text": "The relationship used is: Foam volume = liquid ÷ (1 − quality). Gas volume = foam × quality."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Foam volume: 180 ÷ 0.30 = 600 bbl of foam. Step 2 — Gas volume: 600 × 0.70 = 420 bbl of gas at the stated pressure and temperature."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 600 bbl foam; 420 bbl gas at 70 quality. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Compare with the liquid column. The same 8.40 lb/gal liquid fills 6,000 ft TVD with no gas. Find hydrostatic and compare with the foam case."
        },
        {
          "type": "p",
          "text": "The relationship used is: Hydrostatic = density × TVD × 0.05195"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Liquid hydrostatic: 8.40 × 6,000 × 0.05195 = 2,618.3 psi. Step 2 — Difference: 2,618 − 786 = 1,832 psi less hydrostatic on the foam estimate."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 2,618 psi liquid hydrostatic versus about 786 psi on the 70 quality foam estimate. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "n2-foam-seasoned-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Energized flowback: Open the well only with the flowback iron, choke, and exclusion zone in place. Do not use rubber hose on energized returns."
        },
        {
          "type": "p",
          "text": "Safety check, After the pumps stop: Gas can still collect in low spots. Keep atmospheric checks and ignition control in place until the location is clear."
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
      "id": "n2-foam-seasoned-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A seasoned energized-fluid call names quality, bottom-hole density assumption, and flowback readiness. On the handoff, the next hand hears gas and liquid totals and any CO2 plug concern."
        }
      ]
    },
    {
      "id": "n2-foam-seasoned-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "Low spots around the wellhead and tanks can hold nitrogen or CO2 after the job. Atmospheric checks still apply after the pumps stop."
        },
        {
          "type": "p",
          "text": "A 70 quality foam is about 30 percent liquid, so its density and hydrostatic head are far below the base liquid. Surface pressure and bottom-hole calculations have to use the foam, not the water."
        },
        {
          "type": "p",
          "text": "Nitrogen volume depends on pressure and temperature. A simple standard-cubic-feet-per-barrel factor is only a planning estimate. Use the gas tables or the job model for the real rate."
        },
        {
          "type": "p",
          "text": "CO2 is denser and more soluble than nitrogen. It can help hydrostatic and can also create more severe cold and plug hazards."
        },
        {
          "type": "p",
          "text": "Cooldown volume is the liquid needed to bring the pump and lines to operating temperature before the job. Skipping cooldown wastes gas and can damage equipment."
        },
        {
          "type": "p",
          "text": "After the job, energized fluid in the wellbore can flow back at high rate. Choke size, iron, and the exclusion zone have to be ready before the well is opened."
        },
        {
          "type": "p",
          "text": "Foam friction and foam hydrostatic both change with quality and pressure. A water friction number cannot be pasted onto a foam stage."
        },
        {
          "type": "p",
          "text": "On a horizontal well, foam quality at the perforations depends on bottom-hole pressure and temperature. Wellhead quality is the wrong input for a bottom-hole density."
        },
        {
          "type": "p",
          "text": "A sudden choke or a sudden pressure drop can flash CO2 and form plugs. Rate control on an energized job is also a plug-control job."
        },
        {
          "type": "p",
          "text": "If the design uses foam to lower hydrostatic, the surface treating pressure will look different from a water job at the same bottom-hole pressure. Do not chase a water-job pressure target."
        },
        {
          "type": "p",
          "text": "Flowback of energized fluid can unload liquid slugs. The iron, the choke, and the exclusion zone have to handle that surge."
        },
        {
          "type": "p",
          "text": "Gas volume, liquid volume, and sand all have to be reconciled after the stage. A quality miss changes both the foam volume and the sand concentration in the fracture."
        },
        {
          "type": "p",
          "text": "Older energized-fluid charts do not replace the current job model, the SDS, or the flowback procedure. Use them only as background if the procedure allows."
        },
        {
          "type": "p",
          "text": "The foam hydrostatic example is about 2.52 lb/gal and 786 psi, ignoring gas density. Use the foam, not the base water, in that calculation."
        },
        {
          "type": "p",
          "text": "A 70 quality foam is about 30 percent liquid, so hydrostatic head is far below the base liquid."
        },
        {
          "type": "p",
          "text": "A simple nitrogen volume factor is only a planning estimate. Use the gas tables or the job model for the real rate."
        },
        {
          "type": "p",
          "text": "CO2 is denser and more soluble than nitrogen, and it can create more severe cold and plug hazards."
        },
        {
          "type": "p",
          "text": "Skipping cooldown wastes gas and can damage equipment."
        },
        {
          "type": "p",
          "text": "Open the well only with flowback iron, choke, and exclusion zone in place."
        },
        {
          "type": "p",
          "text": "A water friction number cannot be pasted onto a foam stage."
        },
        {
          "type": "p",
          "text": "Wellhead quality is the wrong input for a bottom-hole foam density on a horizontal well."
        },
        {
          "type": "p",
          "text": "A sudden pressure drop can flash CO2 and form plugs."
        },
        {
          "type": "p",
          "text": "Do not chase a water-job surface pressure target on a foam job."
        },
        {
          "type": "p",
          "text": "Flowback of energized fluid can unload liquid slugs. The iron and choke have to handle that surge."
        },
        {
          "type": "p",
          "text": "Reconcile gas volume, liquid volume, and sand after the stage. A quality miss changes both foam volume and sand concentration."
        },
        {
          "type": "p",
          "text": "Use foam density, not water density, for hydrostatic on an energized job."
        },
        {
          "type": "p",
          "text": "Do not use a single nitrogen volume factor as the pump rate. Pressure and temperature change the volume."
        },
        {
          "type": "p",
          "text": "CO2 needs extra attention at cold spots and chokes because it can form plugs."
        },
        {
          "type": "p",
          "text": "Cooldown volume is part of the job plan. Skipping it damages equipment and wastes gas."
        },
        {
          "type": "p",
          "text": "Have the choke and flowback iron ready before the well is opened."
        },
        {
          "type": "p",
          "text": "A foam stage will not match a water-job surface pressure at the same bottom-hole pressure."
        },
        {
          "type": "p",
          "text": "On a horizontal well, estimate bottom-hole quality from bottom-hole pressure and temperature."
        },
        {
          "type": "p",
          "text": "Reconcile gas, liquid, and sand after the stage. Quality error moves both volume and sand concentration."
        },
        {
          "type": "p",
          "text": "Expect slugs on energized flowback. The exclusion zone stays in place."
        },
        {
          "type": "p",
          "text": "Follow the current procedure and SDS. An old chart does not replace them."
        },
        {
          "type": "p",
          "text": "Use foam density for hydrostatic."
        },
        {
          "type": "p",
          "text": "Do not pump a single nitrogen volume factor as the real rate."
        },
        {
          "type": "p",
          "text": "Watch CO2 cold spots and chokes for plugs."
        },
        {
          "type": "p",
          "text": "Include cooldown volume in the plan."
        },
        {
          "type": "p",
          "text": "Have choke and flowback iron ready before opening the well."
        },
        {
          "type": "p",
          "text": "Do not chase a water-job surface pressure on a foam stage."
        },
        {
          "type": "p",
          "text": "Estimate bottom-hole quality from bottom-hole conditions."
        },
        {
          "type": "p",
          "text": "Reconcile gas, liquid, and sand after the stage."
        },
        {
          "type": "p",
          "text": "Keep the exclusion zone up for energized flowback slugs."
        },
        {
          "type": "p",
          "text": "Use foam density for hydrostatic and bottom-hole pressure. Water density will overstate the fluid column on a high-quality foam."
        },
        {
          "type": "p",
          "text": "Use the gas tables or the job model for nitrogen rate. A single volume factor is only a planning estimate."
        },
        {
          "type": "p",
          "text": "On CO2, watch cold spots and chokes. A pressure drop can flash the fluid and form a plug."
        },
        {
          "type": "p",
          "text": "Have the choke, rigid iron, and exclusion zone ready before the well is opened. Energized flowback can unload slugs."
        },
        {
          "type": "p",
          "text": "After the stage, reconcile gas volume, liquid volume, and sand. A quality miss changes both the foam volume and the sand concentration in the fracture."
        },
        {
          "type": "p",
          "text": "Do not chase a water-job surface pressure on a foam stage. The lighter column changes the surface pressure for the same bottom-hole pressure."
        },
        {
          "type": "p",
          "text": "Before the stage, confirm the hydrostatic calculation uses foam density, not water density."
        },
        {
          "type": "p",
          "text": "Have flowback iron and the choke ready before the well is opened."
        },
        {
          "type": "p",
          "text": "After the stage, reconcile gas, liquid, and sand against the quality that was actually held."
        },
        {
          "type": "p",
          "text": "On a horizontal well, do not use wellhead quality as the bottom-hole quality."
        },
        {
          "type": "p",
          "text": "Confirm the hydrostatic calculation uses foam density before the stage."
        },
        {
          "type": "p",
          "text": "Have flowback iron and the choke ready before the well is opened."
        },
        {
          "type": "p",
          "text": "Reconcile gas, liquid, and sand against the quality that was actually held."
        },
        {
          "type": "p",
          "text": "On a horizontal well, do not use wellhead quality as bottom-hole quality."
        },
        {
          "type": "p",
          "text": "Use foam density for hydrostatic, have the choke and flowback iron ready before the well is opened, and reconcile gas, liquid, and sand after the stage."
        },
        {
          "type": "p",
          "text": "On a horizontal well, bottom-hole quality is not the same as wellhead quality, because pressure and temperature change the gas volume."
        },
        {
          "type": "p",
          "text": "Before the well is opened after an energized stage, confirm the choke, the rigid iron, and the exclusion zone are ready for slugs."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "A 70 quality foam is about 30 percent liquid. What does that do to hydrostatic calculations?",
      "answer": "Density and hydrostatic head are far below the base liquid. Surface pressure and BHP calculations have to use the foam, not the water."
    },
    {
      "question": "Is a simple scf-per-barrel nitrogen factor enough for the real pump rate?",
      "answer": "No. It is only a planning estimate. Nitrogen volume depends on pressure and temperature. Use the gas tables or the job model."
    },
    {
      "question": "How does CO2 differ from nitrogen on density, solubility, and plug risk?",
      "answer": "CO2 is denser and more soluble. It can help hydrostatic and can also create more severe cold and plug hazards."
    },
    {
      "question": "What is cooldown volume, and what happens if it is skipped?",
      "answer": "It is the liquid needed to bring the pump and lines to operating temperature. Skipping it wastes gas and can damage equipment."
    },
    {
      "question": "When may the well be opened after an energized job?",
      "answer": "Only with the flowback iron, choke, and exclusion zone in place. Do not use rubber hose on energized returns."
    },
    {
      "question": "What foam density and hydrostatic does the seasoned example produce?",
      "answer": "About 2.52 lb/gal and 786 psi hydrostatic, ignoring gas density."
    }
  ],
  calculatorLinks: [
    { label: 'Bottom hole pressure', tab: 'wellbore', toolId: 'wellbore__bottom-hole-pressure-bhp' },
    { label: 'Open Wellbore calculators', tab: 'wellbore' }
  ],
  keywords: 'n2 co2 foam seasoned hydrostatic quality cooldown energized flowback dry ice well control',
};
