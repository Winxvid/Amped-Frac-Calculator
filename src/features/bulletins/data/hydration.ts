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
    'Residence time (min) = working tub volume ÷ clean rate. A short tub at high rate never fully hydrates.',
  ],
  concepts: [
    'Liquid gel additive (LGA) carries about 4 lb of guar per gallon. That is the Rules of Four: a 6.0 GPT LGA setpoint is a 24 PPT (24 lb/1,000 gal) system.',
    'A common viscosity rule of thumb is lb system ≈ target viscosity + 4. An 18 cP target is about a 22 lb system. Treat this as a field check, not a lab rheology report.',
    'Dry gel pounds to pre-gel a tub = tub barrels × 0.042 × PPT. LGA gallons for the same job = dry pounds ÷ 4.',
    'Hydration time in minutes = working tub volume ÷ clean rate. Working volume = tub capacity × level %. At 65 BPM a 170 bbl tub turns over in about 2.6 minutes.',
    'To raise tub viscosity, gel needed (lb) ≈ tub bbl × 0.042 × (target cP − current cP), using the same +4 / −4 rule of thumb.',
    'A 750-gal gel tote straps at 12.33 gal/in. Mid-stage swaps use the same two-tote arithmetic as chemical totes.',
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
        { label: 'Step 3 — LGA for a 16 lb system', detail: '16 ÷ 4 = 4.0 GPT LGA.' },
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
        { label: 'Step 3 — LGA equivalent', detail: '181.44 ÷ 4 = 45.36 gal LGA.' },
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
        { label: 'Step 2 — LGA rate', detail: '65 × 0.042 × 6.0 = 16.38 GPM.' },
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
        { label: 'Step 4 — Gel to add', detail: '150 × 0.042 × 8 = 50.4 lb.' },
      ],
      answer: '11.76 RPM guar auger; add about 50.4 lb gel to the tub',
    },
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
    },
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
    },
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
          "text": "Worked example on hydration, Rules of Four: LGA, PPT, and viscosity. The LGA setpoint is 6.0 GPT. Separately, the treater wants 18 cP gel. Convert both with the Rules of Four."
        },
        {
          "type": "p",
          "text": "The relationship used on hydration is: PPT = LGA GPT × 4. Lb system ≈ target cP + 4. LGA GPT = PPT ÷ 4."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on hydration in order. Step 1 — PPT from LGA: 6.0 GPT × 4 = 24 PPT. Step 2 — Lb system from viscosity: 18 cP + 4 = 22 lb system. Step 3 — LGA for a 16 lb system: 16 ÷ 4 = 4.0 GPT LGA."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on hydration is: 6.0 GPT LGA = 24 PPT; 18 cP ≈ 22 lb; 16 lb = 4.0 GPT LGA. If your number disagrees, check the unit on each line before you change the job."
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
          "text": "Trouble sign 1 on hydration: Viscosity is low at the blender while LGA GPM looks right. A likely cause on hydration is Residence time too short, tub level too low, cold water, or guar not wetting. The action on hydration is Raise working tub level if the design allows, confirm water temperature, and check that LGA is actually entering the tub."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on hydration: Guar auger RPM is hunting. A likely cause on hydration is PPR not calibrated, bridging in the hopper, or hydration rate swinging. The action on hydration is Hold a steady hydration rate, confirm PPR, and watch lb/min against BPM × 0.042 × PPT."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on hydration: Gel tote strap drops faster than LGA GPM predicts. A likely cause on hydration is Wrong tote factor, leak, or the pump is pulling two totes at once. The action on hydration is Re-strap, isolate one tote, and compare gallons used to GPM × minutes."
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
          "text": "Worked example on hydration, Pre-gel a hydration tub. A 180 bbl tub must be pre-gelled to a 24 lb system. How many pounds of dry gel, and how many gallons of LGA, does that take?"
        },
        {
          "type": "p",
          "text": "The relationship used on hydration is: Dry gel (lb) = Tub bbl × 0.042 × PPT. LGA (gal) = dry lb ÷ 4."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on hydration in order. Step 1 — Thousand gallons in the tub: 180 × 0.042 = 7.56. Step 2 — Dry gel: 7.56 × 24 = 181.44 lb. Step 3 — LGA equivalent: 181.44 ÷ 4 = 45.36 gal LGA."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on hydration is: 181.44 lb dry gel, or 45.36 gal LGA. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on hydration, Residence time and LGA GPM. The tub holds 170 bbl and the job is pumping 65 BPM clean. LGA is set at 6.0 GPT. Find hydration time and the LGA pump rate."
        },
        {
          "type": "p",
          "text": "The relationship used on hydration is: Time (min) = Tub bbl ÷ Clean BPM. LGA GPM = BPM × 0.042 × GPT."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on hydration in order. Step 1 — Residence time: 170 ÷ 65 = 2.615 min. Step 2 — LGA rate: 65 × 0.042 × 6.0 = 16.38 GPM."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on hydration is: 2.62 min residence time; 16.38 GPM LGA. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on hydration, Guar auger RPM and viscing up a tub. Hydration rate is 35 BPM on a 24 lb system with guar PPR of 3.0 lb/rev. Later, a 150 bbl tub must rise from 12 cP to 20 cP. Find auger RPM and gel to add."
        },
        {
          "type": "p",
          "text": "The relationship used on hydration is: Auger RPM = (BPM × 0.042 × PPT) ÷ PPR. Gel to add (lb) ≈ tub bbl × 0.042 × ΔcP."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on hydration in order. Step 1 — Dry gel rate: 35 × 0.042 × 24 = 35.28 lb/min. Step 2 — Auger RPM: 35.28 ÷ 3.0 = 11.76 RPM. Step 3 — Viscosity gap: 20 − 12 = 8 cP. Step 4 — Gel to add: 150 × 0.042 × 8 = 50.4 lb."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on hydration is: 11.76 RPM guar auger; add about 50.4 lb gel to the tub. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "hydration-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on hydration, Dust and slips around dry gel: Guar dust is a slip and inhalation hazard. Keep hopper lids closed and clean spills before they get wet."
        },
        {
          "type": "p",
          "text": "Safety check on hydration, Do not run a dry tub at rate: A low tub at high clean rate collapses residence time and can send unhydrated gel to the pumps. Hold rate or stop and rebuild level per the SOP."
        },
        {
          "type": "list",
          "items": [
            "Before the step on hydration, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on hydration, call rate and pressure with the units attached.",
            "After the step on hydration, write what actually happened, including any reading that did not match the ticket."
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
          "text": "A radio call on hydration names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on hydration."
        },
        {
          "type": "p",
          "text": "Handoff on hydration: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained on hydration."
        }
      ]
    },
    {
      "id": "hydration-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss on hydration is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on hydration."
        },
        {
          "type": "p",
          "text": "Another miss on hydration is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on hydration."
        },
        {
          "type": "p",
          "text": "Liquid gel additive (LGA) carries about 4 lb of guar per gallon. That is the Rules of Four: a 6.0 GPT LGA setpoint is a 24 PPT (24 lb/1,000 gal) system. On hydration, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on hydration, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A common viscosity rule of thumb is lb system ≈ target viscosity + 4. An 18 cP target is about a 22 lb system. Treat this as a field check, not a lab rheology report. On hydration, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on hydration, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Dry gel pounds to pre-gel a tub = tub barrels × 0.042 × PPT. LGA gallons for the same job = dry pounds ÷ 4. On hydration, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on hydration, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Hydration time in minutes = working tub volume ÷ clean rate. Working volume = tub capacity × level %. At 65 BPM a 170 bbl tub turns over in about 2.6 minutes. On hydration, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on hydration, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "To raise tub viscosity, gel needed (lb) ≈ tub bbl × 0.042 × (target cP − current cP), using the same +4 / −4 rule of thumb. On hydration, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on hydration, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A 750-gal gel tote straps at 12.33 gal/in. Mid-stage swaps use the same two-tote arithmetic as chemical totes. On hydration, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on hydration, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On hydration, what is the working rule in concept 1?",
      "answer": "Liquid gel additive (LGA) carries about 4 lb of guar per gallon. That is the Rules of Four: a 6.0 GPT LGA setpoint is a 24 PPT (24 lb/1,000 gal) system."
    },
    {
      "question": "On hydration, what is the working rule in concept 2?",
      "answer": "A common viscosity rule of thumb is lb system ≈ target viscosity + 4. An 18 cP target is about a 22 lb system. Treat this as a field check, not a lab rheology report."
    },
    {
      "question": "On hydration, what is the working rule in concept 3?",
      "answer": "Dry gel pounds to pre-gel a tub = tub barrels × 0.042 × PPT. LGA gallons for the same job = dry pounds ÷ 4."
    },
    {
      "question": "On hydration, what is the working rule in concept 4?",
      "answer": "Hydration time in minutes = working tub volume ÷ clean rate. Working volume = tub capacity × level %. At 65 BPM a 170 bbl tub turns over in about 2.6 minutes."
    },
    {
      "question": "On hydration, what is the working rule in concept 5?",
      "answer": "To raise tub viscosity, gel needed (lb) ≈ tub bbl × 0.042 × (target cP − current cP), using the same +4 / −4 rule of thumb."
    },
    {
      "question": "On hydration, what answer does the example 'Rules of Four: LGA, PPT, and viscosity' produce?",
      "answer": "6.0 GPT LGA = 24 PPT; 18 cP ≈ 22 lb; 16 lb = 4.0 GPT LGA"
    }
  ],
  calculatorLinks: [
    { label: 'Open Hydration calculators', tab: 'hydration' },
    { label: 'Rules of Four Converter', tab: 'hydration', toolId: 'hydration__rules-of-four-converter' },
    { label: 'LGA Rate', tab: 'hydration', toolId: 'hydration__liquid-gel-automation-lga-rate' },
  ],
  keywords:
    'hydration lga ppt rules of four viscosity tub residence guar auger rpm tote swap gel',
};
