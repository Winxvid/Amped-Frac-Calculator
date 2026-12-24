import type { FieldBulletin } from '../types';

const ACID_PPE =
  'Wear chemical splash goggles plus a face shield, acid-resistant gloves, a suit or apron, and boots. Follow the SDS and company SOP. Safety glasses alone are not enough around acid.';

const ACID_FIRST_AID =
  'If acid contacts skin or eyes, start flushing right away with plenty of clean, gentle, low-pressure water. Remove contaminated clothing while flushing. Get medical help and follow the SDS. Do not put baking soda or any other neutralizer on the body. If HF contacts skin or eyes, start flushing with water immediately and remove contaminated clothing, call for emergency medical help, then apply calcium gluconate gel to skin only, never in the eyes, per the site HF procedure.';

export const ACID_STIM_GREEN: FieldBulletin = {
  id: 'acid-stim-green',
  section: 'acid-stim',
  level: 'green',
  topic: 'acid-stim',
  sectionLabel: 'Acid',
  title: 'Acid and Chemical Stimulation for New Hands',
  subtitle: 'What the acids do, how to stay out of them, and when to stop',
  readMinutes: 6,
  accent: '#065f46',
  accentSoft: '#d1fae5',
  tldr: [
    'Hydrochloric acid (HCl) dissolves carbonate rock and many scales. Hydrofluoric acid (HF) is used on sandstone and can kill even when the burn does not hurt at first.',
    'Always add acid to water. Never add water to acid.',
    'Flush acid off skin and eyes with water right away. Do not neutralize acid on the body. On acid-stim-green, if HF contacts skin or eyes, start flushing with water immediately and remove contaminated clothing, call for emergency medical help, then apply calcium gluconate gel to skin only, never in the eyes, per the site HF procedure.',
  ],
  concepts: [
    'Acid jobs dissolve rock, scale, or damage so the well can flow. The common mineral acid is hydrochloric acid. Organic acids such as acetic and formic are weaker and are used where corrosion or chrome parts are a concern.',
    'HF mixtures are for sandstone damage. HF burns may not hurt at first and can be fatal. Calcium gluconate gel must be on location before anyone handles HF. Any exposure is a medical emergency.',
    'Acid on steel can make hydrogen gas. Tanks that have held acid can hold explosive vapor. No smoking, no sparks, and keep people back when lines are broken.',
    'Acid on sulfide scale can release hydrogen sulfide (H2S). H2S can knock a person down with little warning. Follow the H2S plan and monitors.',
    ACID_PPE,
    'Read the Safety Data Sheet (SDS) and the GHS label before you handle a chemical. Older jobs may still have a Material Safety Data Sheet (MSDS); use the current SDS.',
  ],
  examples: [
    {
      id: 'acid-g-water',
      title: 'Water first, then acid',
      scenario:
        'You are helping mix a dilute acid tank. The tank is empty. What goes in first?',
      formula: 'Add water first, then add concentrated acid to the water.',
      steps: [
        { label: 'Step 1 — Water', detail: 'Put the planned water volume in the tank first.' },
        { label: 'Step 2 — Acid', detail: 'Add the concentrated acid to the water, with agitation, per the mix procedure.' },
      ],
      answer: 'Water first, then acid. Never pour water into concentrated acid.',
    },
    {
      id: 'acid-g-flush',
      title: 'First aid clock',
      scenario: 'A splash of acid hits a glove and soaks through to the wrist. What is the first action?',
      formula: 'Flush with water, remove contaminated clothing while flushing, get medical help, follow the SDS.',
      steps: [
        { label: 'Step 1 — Flush', detail: 'Get to water immediately and flush with gentle flow. Do not wait to see if it stings.' },
        { label: 'Step 2 — Clothing and help', detail: 'Remove contaminated clothing while flushing. Do not apply soda or cream. Get medical help and follow the SDS.' },
      ],
      answer: 'Flush with water, remove contaminated clothing, get medical help, and follow the SDS.',
    },
    {
      id: "acid-g-hf",
      title: "HF splash first aid",
      scenario: "A splash of HF hits a glove and reaches the wrist. The burn does not hurt yet. What is the first aid order?",
      formula: "Flush immediately, remove clothing, call emergency help, then calcium gluconate on skin only.",
      steps: [
        { label: "Step 1 — Flush", detail: "Start flushing with water immediately and remove contaminated clothing." },
        { label: "Step 2 — Help and gel", detail: "Call for emergency medical help, then apply calcium gluconate gel to skin only, never in the eyes, per the site HF procedure." }
      ],
      answer: "Flush, remove clothing, call emergency help, then skin gel only",
    },
  ],
  troubleshooting: [
    {
      see: 'A hose or union weeping during an acid job',
      cause: 'Loose iron, a cut seal, or leftover acid in the line',
      action: 'Stay clear, tell the supervisor, and do not hammer a pressurized union.',
    },
    {
      see: 'Rotten-egg odor or an H2S alarm',
      cause: 'Sour fluids or acid reacting with sulfide scale',
      action: 'Leave the area upwind, follow the H2S plan, and do not re-enter without clearance.',
    },
    {
      see: 'Someone says the HF splash “does not hurt”',
      cause: 'HF burns can be delayed',
      action: 'Start flushing with water immediately and remove contaminated clothing. Call for emergency medical help. Then apply calcium gluconate gel to skin only, never in the eyes, per the site HF procedure.',
    },
  ],
  safety: [
    { tone: 'red', title: 'Acid first aid', body: ACID_FIRST_AID },
    {
      tone: 'red',
      title: 'HF is a medical emergency',
      body: 'HF burns may not hurt at first and can be fatal. On acid-stim-green, if HF contacts skin or eyes, start flushing with water immediately and remove contaminated clothing, call for emergency medical help, then apply calcium gluconate gel to skin only, never in the eyes, per the site HF procedure. Calcium gluconate must be on location before HF is handled.',
    },
    {
      tone: 'red',
      title: 'Hydrogen and H2S',
      body: 'No smoking or sparks around acid tanks. Acid on sulfide scale can release H2S. Follow monitors, exclusion zones, and the SDS.',
    },
  ],
  sections: [
    {
      "id": "acid-stim-green-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Acid jobs dissolve rock, scale, or damage so the well can flow. The common mineral acid is hydrochloric acid. Organic acids such as acetic and formic are weaker and are used where corrosion or chrome parts are a concern."
        }
      ]
    },
    {
      "id": "acid-stim-green-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "HF mixtures are for sandstone damage. HF burns may not hurt at first and can be fatal. Calcium gluconate gel must be on location before anyone handles HF. Any exposure is a medical emergency."
        },
        {
          "type": "p",
          "text": "Acid on steel can make hydrogen gas. Tanks that have held acid can hold explosive vapor. No smoking, no sparks, and keep people back when lines are broken."
        },
        {
          "type": "p",
          "text": "Worked example on acid-stim-green, Water first, then acid. You are helping mix a dilute acid tank. The tank is empty. What goes in first?"
        },
        {
          "type": "p",
          "text": "The relationship used on acid-stim-green is: Add water first, then add concentrated acid to the water."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on acid-stim-green in order. Step 1 — Water: Put the planned water volume in the tank first. Step 2 — Acid: Add the concentrated acid to the water, with agitation, per the mix procedure."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on acid-stim-green is: Water first, then acid. Never pour water into concentrated acid.. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "acid-stim-green-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Acid on sulfide scale can release hydrogen sulfide (H2S). H2S can knock a person down with little warning. Follow the H2S plan and monitors."
        },
        {
          "type": "p",
          "text": "Wear chemical splash goggles plus a face shield, acid-resistant gloves, a suit or apron, and boots. Follow the SDS and company SOP. Safety glasses alone are not enough around acid."
        }
      ]
    },
    {
      "id": "acid-stim-green-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1 on acid-stim-green: A hose or union weeping during an acid job. A likely cause on acid-stim-green is Loose iron, a cut seal, or leftover acid in the line. The action on acid-stim-green is Stay clear, tell the supervisor, and do not hammer a pressurized union."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on acid-stim-green: Rotten-egg odor or an H2S alarm. A likely cause on acid-stim-green is Sour fluids or acid reacting with sulfide scale. The action on acid-stim-green is Leave the area upwind, follow the H2S plan, and do not re-enter without clearance."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on acid-stim-green: Someone says the HF splash “does not hurt”. A likely cause on acid-stim-green is HF burns can be delayed. The action on acid-stim-green is Start flushing with water immediately and remove contaminated clothing. Call for emergency medical help. Then apply calcium gluconate gel to skin only, never in the eyes, per the site HF procedure."
        },
        {
          "type": "p",
          "text": "Read the Safety Data Sheet (SDS) and the GHS label before you handle a chemical. Older jobs may still have a Material Safety Data Sheet (MSDS); use the current SDS."
        }
      ]
    },
    {
      "id": "acid-stim-green-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example on acid-stim-green, First aid clock. A splash of acid hits a glove and soaks through to the wrist. What is the first action?"
        },
        {
          "type": "p",
          "text": "The relationship used on acid-stim-green is: Flush with water, remove contaminated clothing while flushing, get medical help, follow the SDS."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on acid-stim-green in order. Step 1 — Flush: Get to water immediately and flush with gentle flow. Do not wait to see if it stings. Step 2 — Clothing and help: Remove contaminated clothing while flushing. Do not apply soda or cream. Get medical help and follow the SDS."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on acid-stim-green is: Flush with water, remove contaminated clothing, get medical help, and follow the SDS.. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on acid-stim-green, HF splash first aid. A splash of HF hits a glove and reaches the wrist. The burn does not hurt yet. What is the first aid order?"
        },
        {
          "type": "p",
          "text": "The relationship used on acid-stim-green is: Flush immediately, remove clothing, call emergency help, then calcium gluconate on skin only."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on acid-stim-green in order. Step 1 — Flush: Start flushing with water immediately and remove contaminated clothing. Step 2 — Help and gel: Call for emergency medical help, then apply calcium gluconate gel to skin only, never in the eyes, per the site HF procedure."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on acid-stim-green is: Flush, remove clothing, call emergency help, then skin gel only. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "acid-stim-green-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on acid-stim-green, Acid first aid: If acid contacts skin or eyes, start flushing right away with plenty of clean, gentle, low-pressure water. Remove contaminated clothing while flushing. Get medical help and follow the SDS. Do not put baking soda or any other neutralizer on the body. If HF contacts skin or eyes, start flushing with water immediately and remove contaminated clothing, call for emergency medical help, then apply calcium gluconate gel to skin only, never in the eyes, per the site HF procedure."
        },
        {
          "type": "p",
          "text": "Safety check on acid-stim-green, HF is a medical emergency: HF burns may not hurt at first and can be fatal. On acid-stim-green, if HF contacts skin or eyes, start flushing with water immediately and remove contaminated clothing, call for emergency medical help, then apply calcium gluconate gel to skin only, never in the eyes, per the site HF procedure. Calcium gluconate must be on location before HF is handled."
        },
        {
          "type": "p",
          "text": "Safety check on acid-stim-green, Hydrogen and H2S: No smoking or sparks around acid tanks. Acid on sulfide scale can release H2S. Follow monitors, exclusion zones, and the SDS."
        },
        {
          "type": "list",
          "items": [
            "Before the step on acid-stim-green, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on acid-stim-green, call rate and pressure with the units attached.",
            "After the step on acid-stim-green, write what actually happened, including any reading that did not match the ticket."
          ]
        }
      ]
    },
    {
      "id": "acid-stim-green-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call on acid-stim-green names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on acid-stim-green."
        },
        {
          "type": "p",
          "text": "Handoff on acid-stim-green: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "acid-stim-green-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss on acid-stim-green is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on acid-stim-green."
        },
        {
          "type": "p",
          "text": "Another miss on acid-stim-green is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on acid-stim-green."
        },
        {
          "type": "p",
          "text": "Acid jobs dissolve rock, scale, or damage so the well can flow. The common mineral acid is hydrochloric acid. Organic acids such as acetic and formic are weaker and are used where corrosion or chrome parts are a concern. On acid-stim-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on acid-stim-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "HF mixtures are for sandstone damage. HF burns may not hurt at first and can be fatal. Calcium gluconate gel must be on location before anyone handles HF. Any exposure is a medical emergency. On acid-stim-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on acid-stim-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Acid on steel can make hydrogen gas. Tanks that have held acid can hold explosive vapor. No smoking, no sparks, and keep people back when lines are broken. On acid-stim-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on acid-stim-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Acid on sulfide scale can release hydrogen sulfide (H2S). H2S can knock a person down with little warning. Follow the H2S plan and monitors. On acid-stim-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on acid-stim-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Wear chemical splash goggles plus a face shield, acid-resistant gloves, a suit or apron, and boots. Follow the SDS and company SOP. Safety glasses alone are not enough around acid. On acid-stim-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on acid-stim-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Read the Safety Data Sheet (SDS) and the GHS label before you handle a chemical. Older jobs may still have a Material Safety Data Sheet (MSDS); use the current SDS. On acid-stim-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on acid-stim-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Acid jobs dissolve rock, scale, or damage so the well can flow. The common mineral acid is hydrochloric acid. Organic acids such as acetic and formic are weaker and are used where corrosion or chrome parts are a concern. On acid-stim-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on acid-stim-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "HF mixtures are for sandstone damage. HF burns may not hurt at first and can be fatal. Calcium gluconate gel must be on location before anyone handles HF. Any exposure is a medical emergency. On acid-stim-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on acid-stim-green, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On acid-stim-green, what is the working rule in concept 1?",
      "answer": "Acid jobs dissolve rock, scale, or damage so the well can flow. The common mineral acid is hydrochloric acid. Organic acids such as acetic and formic are weaker and are used where corrosion or chrome parts are a concern."
    },
    {
      "question": "On acid-stim-green, what is the working rule in concept 2?",
      "answer": "HF mixtures are for sandstone damage. HF burns may not hurt at first and can be fatal. Calcium gluconate gel must be on location before anyone handles HF. Any exposure is a medical emergency."
    },
    {
      "question": "On acid-stim-green, what is the working rule in concept 3?",
      "answer": "Acid on steel can make hydrogen gas. Tanks that have held acid can hold explosive vapor. No smoking, no sparks, and keep people back when lines are broken."
    },
    {
      "question": "On acid-stim-green, what is the working rule in concept 4?",
      "answer": "Acid on sulfide scale can release hydrogen sulfide (H2S). H2S can knock a person down with little warning. Follow the H2S plan and monitors."
    },
    {
      "question": "On acid-stim-green, what is the working rule in concept 5?",
      "answer": "Wear chemical splash goggles plus a face shield, acid-resistant gloves, a suit or apron, and boots. Follow the SDS and company SOP. Safety glasses alone are not enough around acid."
    },
    {
      "question": "On acid-stim-green, what answer does the example 'Water first, then acid' produce?",
      "answer": "Water first, then acid. Never pour water into concentrated acid."
    }
  ],
  calculatorLinks: [
    { label: 'Acid dilution (HCl)', tab: 'chem', toolId: 'chem__acid-dilution-hcl' },
    { label: 'Open Chem calculators', tab: 'chem' },
  ],
  keywords: 'acid green hat hcl hf safety flush sds hydrogen h2s ppe calcium gluconate',
};

export const ACID_STIM_EXPERIENCED: FieldBulletin = {
  id: 'acid-stim-experienced',
  section: 'acid-stim',
  level: 'experienced',
  topic: 'acid-stim',
  sectionLabel: 'Acid',
  title: 'Running Acid Jobs',
  subtitle: 'Matrix versus fracture acid, spotting math, scale types, and mix QC',
  readMinutes: 7,
  accent: '#065f46',
  accentSoft: '#d1fae5',
  tldr: [
    'Matrix acidizing stays below fracture pressure. Fracture acidizing creates or opens a crack and etches the faces.',
    'Spot acid with tubing capacity, then flush so live acid does not sit on the pipe.',
    'Identify the scale before you pick the acid. Iron sulfide plus HCl can make H2S.',
  ],
  concepts: [
    'HCl is the workhorse for limestone, dolomite, and acid-soluble scale. Strength is chosen for the job, not by habit. Dilute by mass balance with the Chem calculator, and always add acid to water.',
    'Corrosion inhibitors slow the attack on steel; they do not stop it. Temperature, time, acid type, and steel grade all matter. Mix inhibitor into the water before the concentrated acid, then agitate. Driving the transport is not mixing.',
    'Matrix treatments pump below fracture pressure to clean near-wellbore damage. Fracture acidizing uses rate and pressure to create a conductive etched fracture, usually in carbonates.',
    'Sandstone jobs often use an HCl preflush to remove carbonate, then an HF stage, then an overflush. Do not displace HF with potassium chloride or formation brine; sodium and potassium can drop damaging precipitates.',
    'Scale is water-soluble (salt), acid-soluble (carbonate, iron compounds), or acid-insoluble (many sulfates). Test or get a lab ID before you pump.',
    'Spotting to the end of the tubing is tubing capacity minus the acid volume. A balanced spot uses tubing plus annulus capacity so the acid column stands at the same height inside and outside the tubing, assuming equal fluid weights.',
  ],
  examples: [
    {
      id: 'acid-e-dilute',
      title: 'Dilute 32% HCl to 15% by mass balance',
      scenario:
        'You have 600 gal of 32% HCl at 9.67 lb/gal and need 15% acid. Use the same mass-balance formula as the Chem calculator.',
      formula:
        'Water (gal) = raw gal × raw density × (raw% ÷ target% − 1) ÷ 8.34. Final volume = raw + water.',
      steps: [
        { label: 'Step 1 — Raw mass', detail: '600 × 9.67 = 5,802 lb.' },
        { label: 'Step 2 — Water', detail: '5,802 × (32/15 − 1) ÷ 8.34 = 788.44 gal.' },
        { label: 'Step 3 — Final volume', detail: '600 + 788.44 = 1,388.44 gal of 15% acid.' },
      ],
      answer: 'Add 788.4 gal water; final volume 1,388.4 gal of 15% HCl',
    },
    {
      id: 'acid-e-spot',
      title: 'Spot acid to the end of the tubing',
      scenario:
        '2-7/8 in 6.5# tubing (0.2431 gal/ft) is 6,800 ft. Spot 220 gal of acid to the end of the tubing. How much flush is needed?',
      formula: 'Flush = tubing capacity − acid volume. Capacity = gal/ft × length.',
      steps: [
        { label: 'Step 1 — Tubing capacity', detail: '0.2431 × 6,800 = 1,653.08 gal.' },
        { label: 'Step 2 — Flush', detail: '1,653.08 − 220 = 1,433.08 gal.' },
      ],
      answer: '1,433 gal of flush to spot 220 gal at the end of the tubing',
    },
    {
      id: 'acid-e-scale',
      title: '15% HCl for a carbonate scale film',
      scenario:
        'A 2.875 in ID pipe has 0.25 in of calcium carbonate scale over 800 ft. Scale volume per foot is 0.0218 × thickness × (ID − thickness). For this planning example, treat the scale as pure calcite at 169 lb/ft³ and use 92 gal of 15% HCl per cubic foot. Confirm the real factor with the job design.',
      formula: 'V (ft³/ft) = 0.0218 × t × (ID − t). Acid gal = ft³ × gal per ft³.',
      steps: [
        { label: 'Step 1 — Volume per foot', detail: '0.0218 × 0.25 × (2.875 − 0.25) = 0.014306 ft³/ft.' },
        { label: 'Step 2 — Total scale', detail: '0.014306 × 800 = 11.445 ft³.' },
        { label: 'Step 3 — Acid', detail: '11.445 × 92 = 1,053 gal of 15% HCl as a planning volume.' },
      ],
      answer: 'About 11.45 ft³ of scale; about 1,053 gal of 15% HCl as a planning volume',
    },
  ],
  troubleshooting: [
    {
      see: 'Acid returns look spent but the well does not clean up',
      cause: 'Incomplete coverage, emulsion, or fines left in place',
      action: 'Check rates, diversion, and whether the flush actually cleared the tubing.',
    },
    {
      see: 'H2S alarm when acid hits the well',
      cause: 'Acid reacting with sulfide scale',
      action: 'Shut down per the H2S plan. Do not treat this as a normal acid smell.',
    },
    {
      see: 'Mix sample density does not match the planned percent',
      cause: 'Wrong water or acid volume, or the tank was not mixed',
      action: 'Stop, remeasure, and remix. Do not pump an unverified blend.',
    },
  ],
  safety: [
    { tone: 'red', title: 'Acid PPE and first aid', body: `${ACID_PPE} ${ACID_FIRST_AID}` },
    {
      tone: 'red',
      title: 'HF on sandstone jobs',
      body: 'Calcium gluconate must be on location before HF is handled. Any HF exposure is a medical emergency.',
    },
    {
      tone: 'amber',
      title: 'Pickle and returns',
      body: 'Tubing pickle and acid returns can carry iron, H2S, and live acid. Keep the SDS, eyewash, and exclusion zone in place until lines are flushed.',
    },
  ],
  sections: [
    {
      "id": "acid-stim-experienced-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "HCl is the workhorse for limestone, dolomite, and acid-soluble scale. Strength is chosen for the job, not by habit. Dilute by mass balance with the Chem calculator, and always add acid to water."
        },
        {
          "type": "p",
          "text": "On a carbonate, acid makes wormholes rather than a smooth dissolved ring. Returns and pressure tell you the acid is reacting. They do not tell you how far the channels reached."
        }
      ]
    },
    {
      "id": "acid-stim-experienced-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Corrosion inhibitors slow the attack on steel; they do not stop it. Temperature, time, acid type, and steel grade all matter. Mix inhibitor into the water before the concentrated acid, then agitate. Driving the transport is not mixing."
        },
        {
          "type": "p",
          "text": "Matrix treatments pump below fracture pressure to clean near-wellbore damage. Fracture acidizing uses rate and pressure to create a conductive etched fracture, usually in carbonates."
        },
        {
          "type": "p",
          "text": "Worked example on acid-stim-experienced, Dilute 32% HCl to 15% by mass balance. You have 600 gal of 32% HCl at 9.67 lb/gal and need 15% acid. Use the same mass-balance formula as the Chem calculator."
        },
        {
          "type": "p",
          "text": "The relationship used on acid-stim-experienced is: Water (gal) = raw gal × raw density × (raw% ÷ target% − 1) ÷ 8.34. Final volume = raw + water."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on acid-stim-experienced in order. Step 1 — Raw mass: 600 × 9.67 = 5,802 lb. Step 2 — Water: 5,802 × (32/15 − 1) ÷ 8.34 = 788.44 gal. Step 3 — Final volume: 600 + 788.44 = 1,388.44 gal of 15% acid."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on acid-stim-experienced is: Add 788.4 gal water; final volume 1,388.4 gal of 15% HCl. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "On a sandstone, the HCl preflush comes before the HF stage. Skipping it lets HF meet carbonate and drop solids that can plug the rock the job was meant to clean on acid-stim-experienced."
        }
      ]
    },
    {
      "id": "acid-stim-experienced-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Sandstone jobs often use an HCl preflush to remove carbonate, then an HF stage, then an overflush. Do not displace HF with potassium chloride or formation brine; sodium and potassium can drop damaging precipitates."
        },
        {
          "type": "p",
          "text": "Scale is water-soluble (salt), acid-soluble (carbonate, iron compounds), or acid-insoluble (many sulfates). Test or get a lab ID before you pump."
        }
      ]
    },
    {
      "id": "acid-stim-experienced-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1 on acid-stim-experienced: Acid returns look spent but the well does not clean up. A likely cause on acid-stim-experienced is Incomplete coverage, emulsion, or fines left in place. The action on acid-stim-experienced is Check rates, diversion, and whether the flush actually cleared the tubing."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on acid-stim-experienced: H2S alarm when acid hits the well. A likely cause on acid-stim-experienced is Acid reacting with sulfide scale. The action on acid-stim-experienced is Shut down per the H2S plan. Do not treat this as a normal acid smell."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on acid-stim-experienced: Mix sample density does not match the planned percent. A likely cause on acid-stim-experienced is Wrong water or acid volume, or the tank was not mixed. The action on acid-stim-experienced is Stop, remeasure, and remix. Do not pump an unverified blend."
        },
        {
          "type": "p",
          "text": "Spotting to the end of the tubing is tubing capacity minus the acid volume. A balanced spot uses tubing plus annulus capacity so the acid column stands at the same height inside and outside the tubing, assuming equal fluid weights."
        }
      ]
    },
    {
      "id": "acid-stim-experienced-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example on acid-stim-experienced, Spot acid to the end of the tubing. 2-7/8 in 6.5# tubing (0.2431 gal/ft) is 6,800 ft. Spot 220 gal of acid to the end of the tubing. How much flush is needed?"
        },
        {
          "type": "p",
          "text": "The relationship used on acid-stim-experienced is: Flush = tubing capacity − acid volume. Capacity = gal/ft × length."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on acid-stim-experienced in order. Step 1 — Tubing capacity: 0.2431 × 6,800 = 1,653.08 gal. Step 2 — Flush: 1,653.08 − 220 = 1,433.08 gal."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on acid-stim-experienced is: 1,433 gal of flush to spot 220 gal at the end of the tubing. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on acid-stim-experienced, 15% HCl for a carbonate scale film. A 2.875 in ID pipe has 0.25 in of calcium carbonate scale over 800 ft. Scale volume per foot is 0.0218 × thickness × (ID − thickness). For this planning example, treat the scale as pure calcite at 169 lb/ft³ and use 92 gal of 15% HCl per cubic foot. Confirm the real factor with the job design."
        },
        {
          "type": "p",
          "text": "The relationship used on acid-stim-experienced is: V (ft³/ft) = 0.0218 × t × (ID − t). Acid gal = ft³ × gal per ft³."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on acid-stim-experienced in order. Step 1 — Volume per foot: 0.0218 × 0.25 × (2.875 − 0.25) = 0.014306 ft³/ft. Step 2 — Total scale: 0.014306 × 800 = 11.445 ft³. Step 3 — Acid: 11.445 × 92 = 1,053 gal of 15% HCl as a planning volume."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on acid-stim-experienced is: About 11.45 ft³ of scale; about 1,053 gal of 15% HCl as a planning volume. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "acid-stim-experienced-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on acid-stim-experienced, Acid PPE and first aid: Wear chemical splash goggles plus a face shield, acid-resistant gloves, a suit or apron, and boots. Follow the SDS and company SOP. Safety glasses alone are not enough around acid. If acid contacts skin or eyes, start flushing right away with plenty of clean, gentle, low-pressure water. Remove contaminated clothing while flushing. Get medical help and follow the SDS. Do not put baking soda or any other neutralizer on the body. If HF contacts skin or eyes, start flushing with water immediately and remove contaminated clothing, call for emergency medical help, then apply calcium gluconate gel to skin only, never in the eyes, per the site HF procedure."
        },
        {
          "type": "p",
          "text": "Safety check on acid-stim-experienced, HF on sandstone jobs: Calcium gluconate must be on location before HF is handled. Any HF exposure is a medical emergency."
        },
        {
          "type": "p",
          "text": "Safety check on acid-stim-experienced, Pickle and returns: Tubing pickle and acid returns can carry iron, H2S, and live acid. Keep the SDS, eyewash, and exclusion zone in place until lines are flushed."
        },
        {
          "type": "list",
          "items": [
            "Before the step on acid-stim-experienced, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on acid-stim-experienced, call rate and pressure with the units attached.",
            "After the step on acid-stim-experienced, write what actually happened, including any reading that did not match the ticket."
          ]
        }
      ]
    },
    {
      "id": "acid-stim-experienced-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call on acid-stim-experienced names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on acid-stim-experienced."
        },
        {
          "type": "p",
          "text": "Handoff on acid-stim-experienced: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "acid-stim-experienced-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss on acid-stim-experienced is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on acid-stim-experienced."
        },
        {
          "type": "p",
          "text": "Another miss on acid-stim-experienced is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on acid-stim-experienced."
        },
        {
          "type": "p",
          "text": "HCl is the workhorse for limestone, dolomite, and acid-soluble scale. Strength is chosen for the job, not by habit. Dilute by mass balance with the Chem calculator, and always add acid to water. On acid-stim-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on acid-stim-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Corrosion inhibitors slow the attack on steel; they do not stop it. Temperature, time, acid type, and steel grade all matter. Mix inhibitor into the water before the concentrated acid, then agitate. Driving the transport is not mixing. On acid-stim-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on acid-stim-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Matrix treatments pump below fracture pressure to clean near-wellbore damage. Fracture acidizing uses rate and pressure to create a conductive etched fracture, usually in carbonates. On acid-stim-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on acid-stim-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Sandstone jobs often use an HCl preflush to remove carbonate, then an HF stage, then an overflush. Do not displace HF with potassium chloride or formation brine; sodium and potassium can drop damaging precipitates. On acid-stim-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on acid-stim-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Scale is water-soluble (salt), acid-soluble (carbonate, iron compounds), or acid-insoluble (many sulfates). Test or get a lab ID before you pump. On acid-stim-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on acid-stim-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Spotting to the end of the tubing is tubing capacity minus the acid volume. A balanced spot uses tubing plus annulus capacity so the acid column stands at the same height inside and outside the tubing, assuming equal fluid weights. On acid-stim-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on acid-stim-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "HCl is the workhorse for limestone, dolomite, and acid-soluble scale. Strength is chosen for the job, not by habit. Dilute by mass balance with the Chem calculator, and always add acid to water. On acid-stim-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on acid-stim-experienced, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On acid-stim-experienced, what is the working rule in concept 1?",
      "answer": "HCl is the workhorse for limestone, dolomite, and acid-soluble scale. Strength is chosen for the job, not by habit. Dilute by mass balance with the Chem calculator, and always add acid to water."
    },
    {
      "question": "On acid-stim-experienced, what is the working rule in concept 2?",
      "answer": "Corrosion inhibitors slow the attack on steel; they do not stop it. Temperature, time, acid type, and steel grade all matter. Mix inhibitor into the water before the concentrated acid, then agitate. Driving the transport is not mixing."
    },
    {
      "question": "On acid-stim-experienced, what is the working rule in concept 3?",
      "answer": "Matrix treatments pump below fracture pressure to clean near-wellbore damage. Fracture acidizing uses rate and pressure to create a conductive etched fracture, usually in carbonates."
    },
    {
      "question": "On acid-stim-experienced, what is the working rule in concept 4?",
      "answer": "Sandstone jobs often use an HCl preflush to remove carbonate, then an HF stage, then an overflush. Do not displace HF with potassium chloride or formation brine; sodium and potassium can drop damaging precipitates."
    },
    {
      "question": "On acid-stim-experienced, what is the working rule in concept 5?",
      "answer": "Scale is water-soluble (salt), acid-soluble (carbonate, iron compounds), or acid-insoluble (many sulfates). Test or get a lab ID before you pump."
    },
    {
      "question": "On acid-stim-experienced, what answer does the example 'Dilute 32% HCl to 15% by mass balance' produce?",
      "answer": "Add 788.4 gal water; final volume 1,388.4 gal of 15% HCl"
    }
  ],
  calculatorLinks: [
    { label: 'Acid dilution (HCl)', tab: 'chem', toolId: 'chem__acid-dilution-hcl' },
    { label: 'HCl density converter', tab: 'chem', toolId: 'chem__hcl-density-converter' },
    { label: 'Wellbore capacity', tab: 'wellbore', toolId: 'wellbore__wellbore-capacity-multi-section' },
  ],
  keywords:
    'acid experienced matrix fracture spot flush scale hcl dilution inhibitor sandstone preflush h2s',
};

export const ACID_STIM_SEASONED: FieldBulletin = {
  id: 'acid-stim-seasoned',
  section: 'acid-stim',
  level: 'seasoned',
  topic: 'acid-stim',
  sectionLabel: 'Acid',
  title: 'Acid System Selection and Placement',
  subtitle: 'Carbonate versus sandstone systems, precipitation, diverters, and balanced spots',
  readMinutes: 7,
  accent: '#065f46',
  accentSoft: '#d1fae5',
  tldr: [
    'Pick the acid system from mineralogy, temperature, and the damage, not from a product nickname.',
    'HF can drop sodium, potassium, calcium, and aluminum precipitates if the preflush, mix water, or flush is wrong.',
    'A balanced spot needs equal fluid weights. An overflush pushes live acid and precipitates away from the wellbore.',
  ],
  concepts: [
    'Carbonate jobs may use straight HCl, gelled acid, emulsified acid, or foamed acid to slow leakoff and deepen live-acid penetration. Fracture conductivity comes from uneven etching, not from acid leaking into the rock.',
    'Sandstone HF jobs fail when carbonate is left in place, when mix water contains sodium or potassium, or when spent acid meets incompatible brine. Ammonium chloride brine is the usual compatible flush; confirm with the design.',
    'High-carbonate sandstones need enough HCl ahead of HF to strip carbonate, or aluminum and fluoride precipitates form. If you cannot remove the carbonate, do not pump HF.',
    'HCl-sensitive minerals such as some zeolites and chlorite can leave a silica gel. Organic-acid systems are used when HCl itself damages the rock.',
    'Diverters — ball sealers, graded particles, or viscous pills — send acid to the zones that are not taking fluid. Match solubility to the well: a water-soluble ball needs water to clean up; an oil-soluble ball needs oil.',
    'Iron dissolved by acid can precipitate as the acid spends and pH rises. Iron-control agents keep iron in solution. Spent acid left in the tubing still needs a flush.',
    'Paraffin and asphaltene can drop out when cold fluid or acid contacts crude. Emulsion and sludge tests with the actual crude belong in the design, not after the job.',
    'Acid can be mixed at a plant and shipped, or mixed on the fly. Either way, titrate or otherwise confirm strength before pumping. A job fails when the wrong acid hits the wrong damage, diversion never happens, or returns are not checked.',
  ],
  examples: [
    {
      id: 'acid-s-balance',
      title: 'Balanced acid spot',
      scenario:
        'Spot 220 gal of acid as a balanced column in 2-3/8 in 4.7# tubing (0.1624 gal/ft) inside 4.5 in 11.6# casing. Annulus capacity is 0.4227 gal/ft. Tubing is 6,500 ft. Assume equal fluid weights.',
      formula:
        'Height = gallons ÷ (tubing gal/ft + annulus gal/ft). Flush = (tubing length − height) × tubing gal/ft.',
      steps: [
        { label: 'Step 1 — Combined capacity', detail: '0.1624 + 0.4227 = 0.5851 gal/ft.' },
        { label: 'Step 2 — Acid height', detail: '220 ÷ 0.5851 = 376.0 ft.' },
        { label: 'Step 3 — Flush', detail: '6,500 − 376.0 = 6,124.0 ft. Then 6,124.0 × 0.1624 = 994.5 gal.' },
      ],
      answer: '376 ft balanced column; about 995 gal of flush',
    },
    {
      id: 'acid-s-overflush',
      title: 'Tubing, casing, and overflush',
      scenario:
        'Tubing is 6,400 ft of 2-7/8 in 6.5# (0.2431 gal/ft). Casing from tubing end to bottom perforation is 280 ft of 4.5 in 11.6# (0.6528 gal/ft). Overflush is 0.75 bbl per foot of a 90 ft perforated interval.',
      formula: 'Pump volume = tubing + casing below tubing + overflush.',
      steps: [
        { label: 'Step 1 — Tubing', detail: '0.2431 × 6,400 = 1,555.84 gal.' },
        { label: 'Step 2 — Casing', detail: '0.6528 × 280 = 182.78 gal.' },
        { label: 'Step 3 — Overflush', detail: '0.75 × 90 × 42 = 2,835 gal.' },
        { label: 'Step 4 — Total', detail: '1,555.84 + 182.78 + 2,835 = 4,573.62 gal.' },
      ],
      answer: '4,574 gal to flush and overflush this acid job',
    },
    {
      id: 'acid-s-preflush',
      title: 'HCl preflush volume from gallons per foot',
      scenario:
        'A sandstone interval is 40 ft thick. The design calls for 75 gal/ft of HCl preflush ahead of HF. Find preflush volume.',
      formula: 'Volume = gal/ft × interval thickness',
      steps: [
        { label: 'Step 1 — Multiply', detail: '75 × 40 = 3,000 gal.' },
        { label: 'Step 2 — Check the design', detail: 'This volume is only the preflush. The HF stage and the overflush are separate volumes on the procedure.' },
      ],
      answer: '3,000 gal of HCl preflush',
    },
  ],
  troubleshooting: [
    {
      see: 'Well damaged after an HF job that looked clean on paper',
      cause: 'Secondary precipitation from leftover carbonate, Na/K brine, or calcium in the mix water',
      action: 'Review preflush volume, mix water, and displacement fluid before the next well.',
    },
    {
      see: 'Balls seat but pressure does not rise',
      cause: 'Balls floating or falling because density and rate are wrong, or the perforations are washed out',
      action: 'Check ball density versus fluid density and keep rate high enough to carry the balls.',
    },
    {
      see: 'Emulsion in returns after acid',
      cause: 'No emulsion test, wrong surfactant, or spent acid mixed with crude',
      action: 'Stop and review the compatibility tests. Do not swap surfactants on the fly without a test.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'HF and incompatible flushes',
      body: 'HF exposure is a medical emergency. Do not displace HF with KCl or untreated produced water. Follow the design and the SDS.',
    },
    {
      tone: 'amber',
      title: 'Acid on sour scale',
      body: 'HCl on iron sulfide can release H2S in the wellbore or in a tank. Monitor, ventilate, and keep people off open tanks.',
    },
  ],
  sections: [
    {
      "id": "acid-stim-seasoned-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Carbonate jobs may use straight HCl, gelled acid, emulsified acid, or foamed acid to slow leakoff and deepen live-acid penetration. Fracture conductivity comes from uneven etching, not from acid leaking into the rock."
        },
        {
          "type": "p",
          "text": "Hydrochloric acid dissolves calcite on a fixed balance: two acid molecules are consumed for each carbonate unit dissolved on acid-stim-seasoned. Dolomite consumes more acid for the same amount of rock, because the reaction uses four acid molecules for each dolomite unit on acid-stim-seasoned. Strength checks matter. A weak batch dissolves less rock than the design assumed."
        }
      ]
    },
    {
      "id": "acid-stim-seasoned-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Sandstone HF jobs fail when carbonate is left in place, when mix water contains sodium or potassium, or when spent acid meets incompatible brine. Ammonium chloride brine is the usual compatible flush; confirm with the design."
        },
        {
          "type": "p",
          "text": "High-carbonate sandstones need enough HCl ahead of HF to strip carbonate, or aluminum and fluoride precipitates form. If you cannot remove the carbonate, do not pump HF."
        },
        {
          "type": "p",
          "text": "Worked example on acid-stim-seasoned, Balanced acid spot. Spot 220 gal of acid as a balanced column in 2-3/8 in 4.7# tubing (0.1624 gal/ft) inside 4.5 in 11.6# casing. Annulus capacity is 0.4227 gal/ft. Tubing is 6,500 ft. Assume equal fluid weights."
        },
        {
          "type": "p",
          "text": "The relationship used on acid-stim-seasoned is: Height = gallons ÷ (tubing gal/ft + annulus gal/ft). Flush = (tubing length − height) × tubing gal/ft."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on acid-stim-seasoned in order. Step 1 — Combined capacity: 0.1624 + 0.4227 = 0.5851 gal/ft. Step 2 — Acid height: 220 ÷ 0.5851 = 376.0 ft. Step 3 — Flush: 6,500 − 376.0 = 6,124.0 ft. Then 6,124.0 × 0.1624 = 994.5 gal."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on acid-stim-seasoned is: 376 ft balanced column; about 995 gal of flush. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Hydrofluoric acid attacks silica and clay. The first reaction with quartz consumes four HF molecules per silica unit, and a follow-on reaction can consume more on acid-stim-seasoned. That is why HF jobs are designed around mineralogy, not around a product nickname."
        }
      ]
    },
    {
      "id": "acid-stim-seasoned-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "HCl-sensitive minerals such as some zeolites and chlorite can leave a silica gel. Organic-acid systems are used when HCl itself damages the rock."
        },
        {
          "type": "p",
          "text": "Diverters — ball sealers, graded particles, or viscous pills — send acid to the zones that are not taking fluid. Match solubility to the well: a water-soluble ball needs water to clean up; an oil-soluble ball needs oil."
        },
        {
          "type": "p",
          "text": "In a carbonate, matrix acid does not dissolve a neat cylinder around the well. It follows the easiest paths and leaves wormholes. The job succeeds when those channels reach past the damage. Pressure and returns show that acid is reacting. They do not measure wormhole length."
        }
      ]
    },
    {
      "id": "acid-stim-seasoned-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1 on acid-stim-seasoned: Well damaged after an HF job that looked clean on paper. A likely cause on acid-stim-seasoned is Secondary precipitation from leftover carbonate, Na/K brine, or calcium in the mix water. The action on acid-stim-seasoned is Review preflush volume, mix water, and displacement fluid before the next well."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on acid-stim-seasoned: Balls seat but pressure does not rise. A likely cause on acid-stim-seasoned is Balls floating or falling because density and rate are wrong, or the perforations are washed out. The action on acid-stim-seasoned is Check ball density versus fluid density and keep rate high enough to carry the balls."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on acid-stim-seasoned: Emulsion in returns after acid. A likely cause on acid-stim-seasoned is No emulsion test, wrong surfactant, or spent acid mixed with crude. The action on acid-stim-seasoned is Stop and review the compatibility tests. Do not swap surfactants on the fly without a test."
        },
        {
          "type": "p",
          "text": "Iron dissolved by acid can precipitate as the acid spends and pH rises. Iron-control agents keep iron in solution. Spent acid left in the tubing still needs a flush."
        },
        {
          "type": "p",
          "text": "Sandstone acidizing is a sequence. An HCl preflush removes carbonate that would otherwise react with HF and drop damaging solids. The HF stage attacks clay and silica damage. A flush then displaces spent acid away from the wellbore. If carbonate cannot be removed, do not pump HF."
        }
      ]
    },
    {
      "id": "acid-stim-seasoned-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example on acid-stim-seasoned, Tubing, casing, and overflush. Tubing is 6,400 ft of 2-7/8 in 6.5# (0.2431 gal/ft). Casing from tubing end to bottom perforation is 280 ft of 4.5 in 11.6# (0.6528 gal/ft). Overflush is 0.75 bbl per foot of a 90 ft perforated interval."
        },
        {
          "type": "p",
          "text": "The relationship used on acid-stim-seasoned is: Pump volume = tubing + casing below tubing + overflush."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on acid-stim-seasoned in order. Step 1 — Tubing: 0.2431 × 6,400 = 1,555.84 gal. Step 2 — Casing: 0.6528 × 280 = 182.78 gal. Step 3 — Overflush: 0.75 × 90 × 42 = 2,835 gal. Step 4 — Total: 1,555.84 + 182.78 + 2,835 = 4,573.62 gal."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on acid-stim-seasoned is: 4,574 gal to flush and overflush this acid job. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on acid-stim-seasoned, HCl preflush volume from gallons per foot. A sandstone interval is 40 ft thick. The design calls for 75 gal/ft of HCl preflush ahead of HF. Find preflush volume."
        },
        {
          "type": "p",
          "text": "The relationship used on acid-stim-seasoned is: Volume = gal/ft × interval thickness"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on acid-stim-seasoned in order. Step 1 — Multiply: 75 × 40 = 3,000 gal. Step 2 — Check the design: This volume is only the preflush. The HF stage and the overflush are separate volumes on the procedure."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on acid-stim-seasoned is: 3,000 gal of HCl preflush. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Older sandstone practice often used a 15 percent HCl preflush and a relatively strong HF mixture. Current designs often use lower HF strength. The job procedure is the authority for the blend on this well. Do not mix a remembered blend because it sounds familiar."
        },
        {
          "type": "p",
          "text": "Acid fracturing is used in carbonates when the design wants an etched fracture rather than wormholes alone. Conductivity comes from uneven etching of the fracture faces after the acid spends. Leakoff and reaction rate decide how far live acid travels. Do not treat an acid frac like a proppant frac."
        },
        {
          "type": "p",
          "text": "Skin is the extra pressure drop, or the reduced pressure drop, near the well. Positive skin means the well is harder to flow than undamaged rock would be. Damage, a short perforated interval, and too few open perforations can all add skin. Acid is aimed at the part of that skin that acid can dissolve."
        }
      ]
    },
    {
      "id": "acid-stim-seasoned-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on acid-stim-seasoned, HF and incompatible flushes: HF exposure is a medical emergency. Do not displace HF with KCl or untreated produced water. Follow the design and the SDS."
        },
        {
          "type": "p",
          "text": "Safety check on acid-stim-seasoned, Acid on sour scale: HCl on iron sulfide can release H2S in the wellbore or in a tank. Monitor, ventilate, and keep people off open tanks."
        },
        {
          "type": "list",
          "items": [
            "Before the step on acid-stim-seasoned, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on acid-stim-seasoned, call rate and pressure with the units attached.",
            "After the step on acid-stim-seasoned, write what actually happened, including any reading that did not match the ticket."
          ]
        },
        {
          "type": "p",
          "text": "Matrix acidizing is for damage near the well. Acid fracturing is a different job, used when the design needs a conductive etched fracture. Choosing the wrong one spends acid without fixing the restriction the well actually has."
        },
        {
          "type": "p",
          "text": "HF first aid does not change because the chemistry is deeper. If HF contacts skin or eyes, start flushing with water immediately and remove contaminated clothing, call for emergency medical help, then apply calcium gluconate gel to skin only, never in the eyes, per the site HF procedure."
        }
      ]
    },
    {
      "id": "acid-stim-seasoned-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call on acid-stim-seasoned names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on acid-stim-seasoned."
        },
        {
          "type": "p",
          "text": "Handoff on acid-stim-seasoned: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "acid-stim-seasoned-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss on acid-stim-seasoned is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on acid-stim-seasoned."
        },
        {
          "type": "p",
          "text": "Another miss on acid-stim-seasoned is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on acid-stim-seasoned."
        },
        {
          "type": "p",
          "text": "Paraffin and asphaltene can drop out when cold fluid or acid contacts crude. Emulsion and sludge tests with the actual crude belong in the design, not after the job."
        },
        {
          "type": "p",
          "text": "Acid can be mixed at a plant and shipped, or mixed on the fly. Either way, titrate or otherwise confirm strength before pumping. A job fails when the wrong acid hits the wrong damage, diversion never happens, or returns are not checked."
        },
        {
          "type": "p",
          "text": "Carbonate jobs may use straight HCl, gelled acid, emulsified acid, or foamed acid to slow leakoff and deepen live-acid penetration. Fracture conductivity comes from uneven etching, not from acid leaking into the rock. On acid-stim-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on acid-stim-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Sandstone HF jobs fail when carbonate is left in place, when mix water contains sodium or potassium, or when spent acid meets incompatible brine. Ammonium chloride brine is the usual compatible flush; confirm with the design. On acid-stim-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on acid-stim-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "High-carbonate sandstones need enough HCl ahead of HF to strip carbonate, or aluminum and fluoride precipitates form. If you cannot remove the carbonate, do not pump HF. On acid-stim-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on acid-stim-seasoned, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On acid-stim-seasoned, what is the working rule in concept 1?",
      "answer": "Carbonate jobs may use straight HCl, gelled acid, emulsified acid, or foamed acid to slow leakoff and deepen live-acid penetration. Fracture conductivity comes from uneven etching, not from acid leaking into the rock."
    },
    {
      "question": "On acid-stim-seasoned, what is the working rule in concept 2?",
      "answer": "Sandstone HF jobs fail when carbonate is left in place, when mix water contains sodium or potassium, or when spent acid meets incompatible brine. Ammonium chloride brine is the usual compatible flush; confirm with the design."
    },
    {
      "question": "On acid-stim-seasoned, what is the working rule in concept 3?",
      "answer": "High-carbonate sandstones need enough HCl ahead of HF to strip carbonate, or aluminum and fluoride precipitates form. If you cannot remove the carbonate, do not pump HF."
    },
    {
      "question": "On acid-stim-seasoned, what is the working rule in concept 4?",
      "answer": "HCl-sensitive minerals such as some zeolites and chlorite can leave a silica gel. Organic-acid systems are used when HCl itself damages the rock."
    },
    {
      "question": "On acid-stim-seasoned, what is the working rule in concept 5?",
      "answer": "Diverters — ball sealers, graded particles, or viscous pills — send acid to the zones that are not taking fluid. Match solubility to the well: a water-soluble ball needs water to clean up; an oil-soluble ball needs oil."
    },
    {
      "question": "On acid-stim-seasoned, what answer does the example 'Balanced acid spot' produce?",
      "answer": "376 ft balanced column; about 995 gal of flush"
    }
  ],
  calculatorLinks: [
    { label: 'Wellbore capacity', tab: 'wellbore', toolId: 'wellbore__wellbore-capacity-multi-section' },
    { label: 'Acid dilution (HCl)', tab: 'chem', toolId: 'chem__acid-dilution-hcl' },
    { label: 'Open Chem calculators', tab: 'chem' },
  ],
  keywords:
    'acid seasoned hf precipitation diverter balanced spot overflush sandstone carbonate iron control',
};
