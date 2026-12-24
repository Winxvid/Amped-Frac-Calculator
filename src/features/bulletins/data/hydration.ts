import type { FieldBulletin } from '../types';

export const HYDRATION_BULLETIN: FieldBulletin = {
  id: 'hydration',
  section: 'hydration',
  level: 'experienced',
  topic: 'hydration',
  sectionLabel: 'Hydration',
  title: 'Rules of Four, LGA Automation & Tub Hydration',
  subtitle: 'LGA, PPT, viscosity, tub residence time, and mid-stage gel tote swaps',
  readMinutes: 5,
  accent: '#3730a3',
  accentSoft: '#e0e7ff',
  tldr: [
    'Rules of Four: PPT = LGA GPT × 4, and lb system ≈ viscosity (cP) + 4.',
    'LGA GPM = clean BPM × 0.042 × LGA setpoint. Guar auger RPM = (BPM × 0.042 × PPT) ÷ PPR.',
    'Residence time (min) = working tub volume ÷ clean rate. A short tub at high rate never fully hydrates.'
  ],
  concepts: [
    'Liquid gel additive (LGA) carries about 4 lb of guar per gallon. That is the Rules of Four: a 6.0 GPT LGA setpoint is a 24 PPT (24 lb/1,000 gal) system.',
    'A common viscosity rule of thumb is lb system ≈ target viscosity + 4. An 18 cP target is about a 22 lb system. Treat this as a field check, not a lab rheology report.',
    'Dry gel pounds to pre-gel a tub = tub barrels × 0.042 × PPT. LGA gallons for the same job = dry pounds ÷ 4.',
    'Hydration time in minutes = working tub volume ÷ clean rate. Working volume = tub capacity × level %. At 65 BPM a 170 bbl tub turns over in about 2.6 minutes.',
    'To raise tub viscosity, gel needed (lb) ≈ tub bbl × 0.042 × (target cP − current cP), using the same +4 / −4 rule of thumb.',
    'A 750-gal gel tote straps at 12.33 gal/in. Mid-stage swaps use the same two-tote arithmetic as chemical totes.'
  ],
  examples: [
    {
      id: 'hyd-rules-of-four',
      title: 'Rules of Four: LGA, PPT, and viscosity',
      scenario:
        'The LGA setpoint is 6.0 GPT. Separately, the treater wants 18 cP gel. Convert both with the Rules of Four.',
      formula: 'PPT = LGA GPT × 4. Lb system ≈ target cP + 4. LGA GPT = PPT ÷ 4.',
      steps: [
        { label: 'Step 1 — PPT from LGA', detail: '6.0 GPT × 4 = 24 PPT.' },
        { label: 'Step 2 — Lb system from viscosity', detail: '18 cP + 4 = 22 lb system.' },
        { label: 'Step 3 — LGA for a 16 lb system', detail: '16 ÷ 4 = 4.0 GPT LGA.' }
      ],
      answer: '6.0 GPT LGA = 24 PPT; 18 cP ≈ 22 lb; 16 lb = 4.0 GPT LGA',
    },
    {
      id: 'hyd-tub-pregel',
      title: 'Pre-gel a hydration tub',
      scenario:
        'A 180 bbl tub must be pre-gelled to a 24 lb system. How many pounds of dry gel, and how many gallons of LGA, does that take?',
      formula: 'Dry gel (lb) = Tub bbl × 0.042 × PPT. LGA (gal) = dry lb ÷ 4.',
      steps: [
        { label: 'Step 1 — Thousand gallons in the tub', detail: '180 × 0.042 = 7.56.' },
        { label: 'Step 2 — Dry gel', detail: '7.56 × 24 = 181.44 lb.' },
        { label: 'Step 3 — LGA equivalent', detail: '181.44 ÷ 4 = 45.36 gal LGA.' }
      ],
      answer: '181.44 lb dry gel, or 45.36 gal LGA',
    },
    {
      id: 'hyd-residence-lga',
      title: 'Residence time and LGA GPM',
      scenario:
        'The tub holds 170 bbl and the job is pumping 65 BPM clean. LGA is set at 6.0 GPT. Find hydration time and the LGA pump rate.',
      formula: 'Time (min) = Tub bbl ÷ Clean BPM. LGA GPM = BPM × 0.042 × GPT.',
      steps: [
        { label: 'Step 1 — Residence time', detail: '170 ÷ 65 = 2.615 min.' },
        { label: 'Step 2 — LGA rate', detail: '65 × 0.042 × 6.0 = 16.38 GPM.' }
      ],
      answer: '2.62 min residence time; 16.38 GPM LGA',
    },
    {
      id: 'hyd-auger-visc',
      title: 'Guar auger RPM and viscing up a tub',
      scenario:
        'Hydration rate is 35 BPM on a 24 lb system with guar PPR of 3.0 lb/rev. Later, a 150 bbl tub must rise from 12 cP to 20 cP. Find auger RPM and gel to add.',
      formula:
        'Auger RPM = (BPM × 0.042 × PPT) ÷ PPR. Gel to add (lb) ≈ tub bbl × 0.042 × ΔcP.',
      steps: [
        { label: 'Step 1 — Dry gel rate', detail: '35 × 0.042 × 24 = 35.28 lb/min.' },
        { label: 'Step 2 — Auger RPM', detail: '35.28 ÷ 3.0 = 11.76 RPM.' },
        { label: 'Step 3 — Viscosity gap', detail: '20 − 12 = 8 cP.' },
        { label: 'Step 4 — Gel to add', detail: '150 × 0.042 × 8 = 50.4 lb.' }
      ],
      answer: '11.76 RPM guar auger; add about 50.4 lb gel to the tub',
    }
  ],
  troubleshooting: [
    {
      see: 'Viscosity is low at the blender while LGA GPM looks right',
      cause: 'Residence time too short, tub level too low, cold water, or guar not wetting',
      action: 'Raise working tub level if the design allows, confirm water temperature, and check that LGA is actually entering the tub.',
    },
    {
      see: 'Guar auger RPM is hunting',
      cause: 'PPR not calibrated, bridging in the hopper, or hydration rate swinging',
      action: 'Hold a steady hydration rate, confirm PPR, and watch lb/min against BPM × 0.042 × PPT.',
    },
    {
      see: 'Gel tote strap drops faster than LGA GPM predicts',
      cause: 'Wrong tote factor, leak, or the pump is pulling two totes at once',
      action: 'Re-strap, isolate one tote, and compare gallons used to GPM × minutes.',
    }
  ],
  safety: [
    {
      tone: 'amber',
      title: 'Dust and slips around dry gel',
      body: 'Guar dust is a slip and inhalation hazard. Keep hopper lids closed and clean spills before they get wet.',
    },
    {
      tone: 'red',
      title: 'Do not run a dry tub at rate',
      body: 'A low tub at high clean rate collapses residence time and can send unhydrated gel to the pumps. Hold rate or stop and rebuild level per the SOP.',
    }
  ],
  sections: [
    {
      "id": "hydration-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Liquid gel additive (LGA) carries about 4 lb of guar per gallon. That is the Rules of Four: a 6.0 GPT LGA setpoint is a 24 PPT (24 lb/1,000 gal) system."
        }
      ]
    },
    {
      "id": "hydration-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "A common viscosity rule of thumb is lb system ≈ target viscosity + 4. An 18 cP target is about a 22 lb system. Treat this as a field check, not a lab rheology report."
        },
        {
          "type": "p",
          "text": "Dry gel pounds to pre-gel a tub = tub barrels × 0.042 × PPT. LGA gallons for the same job = dry pounds ÷ 4."
        },
        {
          "type": "p",
          "text": "Worked example, Rules of Four: LGA, PPT, and viscosity. The LGA setpoint is 6.0 GPT. Separately, the treater wants 18 cP gel. Convert both with the Rules of Four."
        },
        {
          "type": "p",
          "text": "The relationship used is: PPT = LGA GPT × 4. Lb system ≈ target cP + 4. LGA GPT = PPT ÷ 4."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — PPT from LGA: 6.0 GPT × 4 = 24 PPT. Step 2 — Lb system from viscosity: 18 cP + 4 = 22 lb system. Step 3 — LGA for a 16 lb system: 16 ÷ 4 = 4.0 GPT LGA."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 6.0 GPT LGA = 24 PPT; 18 cP ≈ 22 lb; 16 lb = 4.0 GPT LGA. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "hydration-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Hydration time in minutes = working tub volume ÷ clean rate. Working volume = tub capacity × level %. At 65 BPM a 170 bbl tub turns over in about 2.6 minutes."
        },
        {
          "type": "p",
          "text": "To raise tub viscosity, gel needed (lb) ≈ tub bbl × 0.042 × (target cP − current cP), using the same +4 / −4 rule of thumb."
        }
      ]
    },
    {
      "id": "hydration-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1: Viscosity is low at the blender while LGA GPM looks right. A likely cause is residence time too short, tub level too low, cold water, or guar not wetting. The action is raise working tub level if the design allows, confirm water temperature, and check that LGA is actually entering the tub."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Guar auger RPM is hunting. A likely cause is pPR not calibrated, bridging in the hopper, or hydration rate swinging. The action is hold a steady hydration rate, confirm PPR, and watch lb/min against BPM × 0.042 × PPT."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Gel tote strap drops faster than LGA GPM predicts. A likely cause is wrong tote factor, leak, or the pump is pulling two totes at once. The action is re-strap, isolate one tote, and compare gallons used to GPM × minutes."
        },
        {
          "type": "p",
          "text": "A 750-gal gel tote straps at 12.33 gal/in. Mid-stage swaps use the same two-tote arithmetic as chemical totes."
        }
      ]
    },
    {
      "id": "hydration-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example, Pre-gel a hydration tub. A 180 bbl tub must be pre-gelled to a 24 lb system. How many pounds of dry gel, and how many gallons of LGA, does that take?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Dry gel (lb) = Tub bbl × 0.042 × PPT. LGA (gal) = dry lb ÷ 4."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Thousand gallons in the tub: 180 × 0.042 = 7.56. Step 2 — Dry gel: 7.56 × 24 = 181.44 lb. Step 3 — LGA equivalent: 181.44 ÷ 4 = 45.36 gal LGA."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 181.44 lb dry gel, or 45.36 gal LGA. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Residence time and LGA GPM. The tub holds 170 bbl and the job is pumping 65 BPM clean. LGA is set at 6.0 GPT. Find hydration time and the LGA pump rate."
        },
        {
          "type": "p",
          "text": "The relationship used is: Time (min) = Tub bbl ÷ Clean BPM. LGA GPM = BPM × 0.042 × GPT."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Residence time: 170 ÷ 65 = 2.615 min. Step 2 — LGA rate: 65 × 0.042 × 6.0 = 16.38 GPM."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 2.62 min residence time; 16.38 GPM LGA. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Guar auger RPM and viscing up a tub. Hydration rate is 35 BPM on a 24 lb system with guar PPR of 3.0 lb/rev. Later, a 150 bbl tub must rise from 12 cP to 20 cP. Find auger RPM and gel to add."
        },
        {
          "type": "p",
          "text": "The relationship used is: Auger RPM = (BPM × 0.042 × PPT) ÷ PPR. Gel to add (lb) ≈ tub bbl × 0.042 × ΔcP."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Dry gel rate: 35 × 0.042 × 24 = 35.28 lb/min. Step 2 — Auger RPM: 35.28 ÷ 3.0 = 11.76 RPM. Step 3 — Viscosity gap: 20 − 12 = 8 cP. Step 4 — Gel to add: 150 × 0.042 × 8 = 50.4 lb."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 11.76 RPM guar auger; add about 50.4 lb gel to the tub. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "hydration-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Dust and slips around dry gel: Guar dust is a slip and inhalation hazard. Keep hopper lids closed and clean spills before they get wet."
        },
        {
          "type": "p",
          "text": "Safety check, Do not run a dry tub at rate: A low tub at high clean rate collapses residence time and can send unhydrated gel to the pumps. Hold rate or stop and rebuild level per the SOP."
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
      "id": "hydration-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A hydration radio call names GPT or PPT, tub level, and viscosity. On the handoff, the next hand hears the last viscosity, the water temperature if it changed, and whether the tub is turning over as planned."
        }
      ]
    },
    {
      "id": "hydration-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "Liquid gel at 4 pounds of guar per gallon is the Rules of Four used on this app. A 5.0 GPT setpoint is a 20 pound system. If the tote is a different concentration, the rule does not apply until the factor is confirmed."
        },
        {
          "type": "p",
          "text": "The viscosity-plus-four check is a field screen. Cold water, high salt, and short hydration time can leave the tub thin even when the pound system looks right."
        },
        {
          "type": "p",
          "text": "Working tub volume is capacity times level, not the painted barrel mark. A tub run at half level turns over twice as fast and gives the gel less time to hydrate."
        },
        {
          "type": "p",
          "text": "To raise viscosity, add gel against the current reading, not against zero. The plus-four rule estimates the extra pounds. Confirm with a viscosity check after the tub turns over."
        },
        {
          "type": "p",
          "text": "Dry gel and liquid gel are not interchangeable gallons. Convert dry pounds to LGA gallons by dividing by 4 only when the liquid additive really carries 4 pounds per gallon."
        },
        {
          "type": "p",
          "text": "Guar dust on a wet deck becomes a slip. Keep lids closed, and do not wash a dry spill into a walkway."
        },
        {
          "type": "p",
          "text": "Dry gel pounds to pre-gel a tub equal tub barrels times 0.042 times PPT. LGA gallons for the same job equal those dry pounds divided by 4, when the liquid additive carries 4 pounds per gallon."
        },
        {
          "type": "p",
          "text": "Hydration time in minutes equals working tub volume divided by clean rate. At 65 BPM, a 170 barrel tub turns over in about 2.6 minutes if the tub is full. A half-full tub turns over faster and hydrates less."
        },
        {
          "type": "p",
          "text": "To raise tub viscosity, gel needed is about tub barrels times 0.042 times the viscosity gap, using the plus-four field check. Confirm with a viscosity reading after the tub turns over."
        },
        {
          "type": "p",
          "text": "A 6.0 GPT liquid-gel setpoint is a 24 pound system. An 18 cP target is about a 22 pound system. A 16 pound system is 4.0 GPT. Keep those three conversions on the same worksheet."
        },
        {
          "type": "p",
          "text": "Guar dust is a slip and inhalation hazard. Keep hopper lids closed and clean spills before they get wet."
        },
        {
          "type": "p",
          "text": "Give the gel time to hydrate before the viscosity is judged. A sample pulled as soon as LGA hits the tub will read thin even when the pound system is right."
        },
        {
          "type": "p",
          "text": "If the tub is bypassed, the fluid going to the pumps may not be the fluid that was hydrated. Confirm the path before a thin sample is blamed on the gel loading."
        },
        {
          "type": "p",
          "text": "Cold morning water and afternoon water are not the same hydration job. Recheck viscosity when the water temperature changes, even if the GPT did not."
        },
        {
          "type": "p",
          "text": "A gel system that never reaches the target viscosity should stop the stage plan, not get a guessed extra tote. Call the supervisor with the viscosity, the loading, and the hydration time."
        },
        {
          "type": "p",
          "text": "Sample viscosity after the tub has turned over, not as soon as the gel hits the water."
        },
        {
          "type": "p",
          "text": "If hydration is slow, check water temperature and salt before adding more polymer."
        },
        {
          "type": "p",
          "text": "Keep the gel path open. A bypassed tub sends thin fluid to the pumps."
        },
        {
          "type": "p",
          "text": "Pull the viscosity sample from the flowing tub, not from a dead corner. A corner sample can read thick while the pumps are seeing thin fluid."
        },
        {
          "type": "p",
          "text": "If the gel loading and the viscosity disagree after a full turnover, stop and check water, temperature, and the additive concentration before the sand stages start."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "A liquid gel setpoint is 6.0 GPT. What polymer loading does the Rules of Four give you?",
      "answer": "24 lb per 1,000 gallons. Liquid gel additive carries about 4 lb of guar per gallon, so GPT times 4 is the pound system."
    },
    {
      "question": "The viscosity target is 18 cP. What pound system is the field check, and what is that check not?",
      "answer": "About a 22 lb system, using target viscosity plus 4. It is a field check, not a lab rheology report."
    },
    {
      "question": "How do you convert dry gel pounds for a tub into LGA gallons?",
      "answer": "Dry pounds equal tub barrels times 0.042 times PPT. LGA gallons are those dry pounds divided by 4."
    },
    {
      "question": "At 65 BPM, about how long does a 170 bbl tub take to turn over, and what volume do you use?",
      "answer": "About 2.6 minutes. Use working volume, which is tub capacity times the level percent, divided by clean rate."
    },
    {
      "question": "What hazard do you control around dry gel on the hopper?",
      "answer": "Guar dust is a slip and inhalation hazard. Keep hopper lids closed and clean spills before they get wet."
    },
    {
      "question": "What three numbers does the Rules of Four example lock together?",
      "answer": "6.0 GPT LGA is 24 PPT. An 18 cP target is about a 22 lb system. A 16 lb system is 4.0 GPT LGA."
    }
  ],
  calculatorLinks: [
    { label: 'Open Hydration calculators', tab: 'hydration' },
    { label: 'Rules of Four Converter', tab: 'hydration', toolId: 'hydration__rules-of-four-converter' },
    { label: 'LGA Rate', tab: 'hydration', toolId: 'hydration__liquid-gel-automation-lga-rate' }
  ],
  keywords:
    'hydration lga ppt rules of four viscosity tub residence guar auger rpm tote swap gel',
};
