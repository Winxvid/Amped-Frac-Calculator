import type { FieldBulletin } from '../types';

export const IRON_GREEN: FieldBulletin = {
  id: 'iron-green',
  section: 'iron',
  level: 'green',
  topic: 'iron',
  sectionLabel: 'Iron',
  title: 'Treating Iron, Valves, and Manifolds for New Hands',
  subtitle: 'What the iron is, matching wing unions, and staying out of the line of fire',
  readMinutes: 5,
  accent: '#0f4c5c',
  accentSoft: '#cffafe',
  tldr: [
    'Treating iron carries high-pressure fluid from the pumps to the well. Stay out of the line of fire.',
    'Match wing-union size and figure. A 2" 602 or 1002 half can appear to make up with a 1502 and then blow apart.',
    'Never hammer or work on pressured iron. Bleed off and confirm zero pressure before breaking out.',
  ],
  concepts: [
    'Treating iron includes straight joints, swivels, tees, valves, check valves, and the manifold at the wellhead. It is not the same as suction or discharge hose.',
    'A wing union (hammer union) is the common connection. Size and pressure figure are stamped on the nut or sub. Both halves must match.',
    'A plug valve opens and closes the line. A check valve lets flow go one way so the well cannot feed back through a failed line.',
    'Swivel joints let the iron change direction and flex. A leaking swivel comes out of service.',
    'The exclusion zone is the area around live iron. Only essential people enter, and only when the SOP allows it.',
    'Restraints and hobbles keep iron from whipping if a connection fails. If a restraint is missing, say so before the test.',
  ],
  examples: [
    {
      id: 'iron-g-match',
      title: 'Matching a wing union',
      scenario:
        'A 2" line has a 1502 female half on one joint and a 602 male half on the next. Can you hammer them together?',
      formula: 'Both halves must be the same size and the same figure.',
      steps: [
        { label: 'Step 1 — Read the stamps', detail: '1502 and 602 are different figures.' },
        { label: 'Step 2 — Decision', detail: 'Do not make them up. Get matching halves.' },
      ],
      answer: 'No. Mismatched figures can hold for a moment and then separate under pressure.',
    },
    {
      id: 'iron-g-bleed',
      title: 'Before breaking a union',
      scenario: 'The stage is over and a joint needs to come apart. What must be true first?',
      formula: 'Bleed off, confirm zero pressure, then break out.',
      steps: [
        { label: 'Step 1 — Isolate and bleed', detail: 'Close the right valves and open the bleeder. Watch the gauge go to zero.' },
        { label: 'Step 2 — Confirm', detail: 'If pressure will not bleed, stop and call the supervisor. Do not hammer a live union.' },
      ],
      answer: 'Zero pressure, confirmed, before any hammer work',
    },
    {
      id: "iron-g-bleed",
      title: "Before breaking a union",
      scenario: "The stage is over and a union needs to come apart. What must be true first?",
      formula: "Bleed off, confirm zero, then break out.",
      steps: [
        { label: "Step 1 — Bleed", detail: "Open the bleeder and watch the gauge go to zero." },
        { label: "Step 2 — Confirm", detail: "If pressure will not bleed, stop and call. Do not hammer a live union." }
      ],
      answer: "Zero pressure, confirmed, before any hammer work",
    },
  ],
  troubleshooting: [
    {
      see: 'A union weeps during the test',
      cause: 'Dirt, a cut seal, a mismatched half, or a loose wing',
      action: 'Bleed off first. Then clean, inspect, and remake with matching halves.',
    },
    {
      see: 'Iron jumping or walking during pumping',
      cause: 'Missing restraint, a long unsupported span, or a surge',
      action: 'Clear the area and tell the supervisor. Do not grab moving iron.',
    },
    {
      see: 'Someone starts hammering a union while the gauge still shows pressure',
      cause: 'The line was not bled, or a check valve trapped pressure',
      action: 'Stop the work. Bleed and confirm zero before anyone swings a hammer.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Mismatched wing unions',
      body: 'Parts of different size or pressure rating, such as 2" 602 or 1002 with 1502, can appear to make up and then come apart under pressure. Never exceed the lowest-rated component in the line.',
    },
    {
      tone: 'red',
      title: 'No hammering on live iron',
      body: 'Do not strike, tighten, or loosen a pressurized union. Serious injuries and fatalities have resulted. Bleed off and confirm zero first.',
    },
    {
      tone: 'amber',
      title: 'Stay out of the line of fire',
      body: 'Follow the company exclusion zone. Do not stand over, walk on, or straddle treating iron.',
    },
  ],
  sections: [
    {
      "id": "iron-green-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Treating iron includes straight joints, swivels, tees, valves, check valves, and the manifold at the wellhead. It is not the same as suction or discharge hose."
        }
      ]
    },
    {
      "id": "iron-green-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "A wing union (hammer union) is the common connection. Size and pressure figure are stamped on the nut or sub. Both halves must match."
        },
        {
          "type": "p",
          "text": "A plug valve opens and closes the line. A check valve lets flow go one way so the well cannot feed back through a failed line."
        },
        {
          "type": "p",
          "text": "Worked example on iron-green, Matching a wing union. A 2\" line has a 1502 female half on one joint and a 602 male half on the next on iron-green. Can you hammer them together?"
        },
        {
          "type": "p",
          "text": "The relationship used on iron-green is: Both halves must be the same size and the same figure."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on iron-green in order. Step 1 — Read the stamps: 1502 and 602 are different figures. Step 2 — Decision: Do not make them up. Get matching halves."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on iron-green is: No. Mismatched figures can hold for a moment and then separate under pressure.. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "iron-green-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Swivel joints let the iron change direction and flex. A leaking swivel comes out of service."
        },
        {
          "type": "p",
          "text": "The exclusion zone is the area around live iron. Only essential people enter, and only when the SOP allows it."
        }
      ]
    },
    {
      "id": "iron-green-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1 on iron-green: A union weeps during the test. A likely cause on iron-green is Dirt, a cut seal, a mismatched half, or a loose wing. The action on iron-green is Bleed off first. Then clean, inspect, and remake with matching halves."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on iron-green: Iron jumping or walking during pumping. A likely cause on iron-green is Missing restraint, a long unsupported span, or a surge. The action on iron-green is Clear the area and tell the supervisor. Do not grab moving iron."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on iron-green: Someone starts hammering a union while the gauge still shows pressure. A likely cause on iron-green is The line was not bled, or a check valve trapped pressure. The action on iron-green is Stop the work. Bleed and confirm zero before anyone swings a hammer."
        },
        {
          "type": "p",
          "text": "Restraints and hobbles keep iron from whipping if a connection fails. If a restraint is missing, say so before the test."
        }
      ]
    },
    {
      "id": "iron-green-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example on iron-green, Before breaking a union. The stage is over and a joint needs to come apart. What must be true first?"
        },
        {
          "type": "p",
          "text": "The relationship used on iron-green is: Bleed off, confirm zero pressure, then break out."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on iron-green in order. Step 1 — Isolate and bleed: Close the right valves and open the bleeder. Watch the gauge go to zero. Step 2 — Confirm: If pressure will not bleed, stop and call the supervisor. Do not hammer a live union."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on iron-green is: Zero pressure, confirmed, before any hammer work. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on iron-green, Before breaking a union. The stage is over and a union needs to come apart. What must be true first?"
        },
        {
          "type": "p",
          "text": "The relationship used on iron-green is: Bleed off, confirm zero, then break out."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on iron-green in order. Step 1 — Bleed: Open the bleeder and watch the gauge go to zero. Step 2 — Confirm: If pressure will not bleed, stop and call. Do not hammer a live union."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on iron-green is: Zero pressure, confirmed, before any hammer work. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "iron-green-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on iron-green, Mismatched wing unions: Parts of different size or pressure rating, such as 2\" 602 or 1002 with 1502, can appear to make up and then come apart under pressure. Never exceed the lowest-rated component in the line."
        },
        {
          "type": "p",
          "text": "Safety check on iron-green, No hammering on live iron: Do not strike, tighten, or loosen a pressurized union. Serious injuries and fatalities have resulted. Bleed off and confirm zero first."
        },
        {
          "type": "p",
          "text": "Safety check on iron-green, Stay out of the line of fire: Follow the company exclusion zone. Do not stand over, walk on, or straddle treating iron."
        },
        {
          "type": "list",
          "items": [
            "Before the step on iron-green, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on iron-green, call rate and pressure with the units attached.",
            "After the step on iron-green, write what actually happened, including any reading that did not match the ticket."
          ]
        }
      ]
    },
    {
      "id": "iron-green-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call on iron-green names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on iron-green."
        },
        {
          "type": "p",
          "text": "Handoff on iron-green: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained on iron-green."
        }
      ]
    },
    {
      "id": "iron-green-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "On iron-green, walk the treating line from the pumps to the wellhead before the test. A hammer union that is loose, a line that is not restrained, or a valve that is not in the planned position is fixed before pressure goes on the iron. The green hand on iron-green does not stand in the line of fire during the test, and the radio call names the line and the pressure with the unit attached."
        },
        {
          "type": "p",
          "text": "A common miss on iron-green is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on iron-green."
        },
        {
          "type": "p",
          "text": "Another miss on iron-green is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on iron-green."
        },
        {
          "type": "p",
          "text": "Treating iron includes straight joints, swivels, tees, valves, check valves, and the manifold at the wellhead. It is not the same as suction or discharge hose. On iron-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A wing union (hammer union) is the common connection. Size and pressure figure are stamped on the nut or sub. Both halves must match. On iron-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A plug valve opens and closes the line. A check valve lets flow go one way so the well cannot feed back through a failed line. On iron-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Swivel joints let the iron change direction and flex. A leaking swivel comes out of service. On iron-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "The exclusion zone is the area around live iron. Only essential people enter, and only when the SOP allows it. On iron-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Restraints and hobbles keep iron from whipping if a connection fails. If a restraint is missing, say so before the test. On iron-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Treating iron includes straight joints, swivels, tees, valves, check valves, and the manifold at the wellhead. It is not the same as suction or discharge hose. On iron-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A wing union (hammer union) is the common connection. Size and pressure figure are stamped on the nut or sub. Both halves must match. On iron-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A plug valve opens and closes the line. A check valve lets flow go one way so the well cannot feed back through a failed line. On iron-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Swivel joints let the iron change direction and flex. A leaking swivel comes out of service. On iron-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "The exclusion zone is the area around live iron. Only essential people enter, and only when the SOP allows it. On iron-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Restraints and hobbles keep iron from whipping if a connection fails. If a restraint is missing, say so before the test. On iron-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-green, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Treating iron includes straight joints, swivels, tees, valves, check valves, and the manifold at the wellhead. It is not the same as suction or discharge hose. On iron-green, the green hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-green, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On iron-green, what is the working rule in concept 1?",
      "answer": "Treating iron includes straight joints, swivels, tees, valves, check valves, and the manifold at the wellhead. It is not the same as suction or discharge hose."
    },
    {
      "question": "On iron-green, what is the working rule in concept 2?",
      "answer": "A wing union (hammer union) is the common connection. Size and pressure figure are stamped on the nut or sub. Both halves must match."
    },
    {
      "question": "On iron-green, what is the working rule in concept 3?",
      "answer": "A plug valve opens and closes the line. A check valve lets flow go one way so the well cannot feed back through a failed line."
    },
    {
      "question": "On iron-green, what is the working rule in concept 4?",
      "answer": "Swivel joints let the iron change direction and flex. A leaking swivel comes out of service."
    },
    {
      "question": "On iron-green, what is the working rule in concept 5?",
      "answer": "The exclusion zone is the area around live iron. Only essential people enter, and only when the SOP allows it."
    },
    {
      "question": "On iron-green, what answer does the example 'Matching a wing union' produce?",
      "answer": "No. Mismatched figures can hold for a moment and then separate under pressure."
    }
  ],
  calculatorLinks: [
    { label: 'Iron rate limit', tab: 'hp', toolId: 'hp__iron-rate-limit-max-pressure' },
    { label: 'Open HP calculators', tab: 'hp' },
  ],
  keywords: 'iron green hat wing union 1502 602 bleed exclusion zone plug valve check valve',
};

export const IRON_EXPERIENCED: FieldBulletin = {
  id: 'iron-experienced',
  section: 'iron',
  level: 'experienced',
  topic: 'iron',
  sectionLabel: 'Iron',
  title: 'Rigging and Inspecting Treating Iron',
  subtitle: 'Rate and pressure selection, check valves, plug valves, and the test sequence',
  readMinutes: 6,
  accent: '#0f4c5c',
  accentSoft: '#cffafe',
  tldr: [
    'Pick iron by rate, pressure, and service. The lowest-rated piece in the line sets the limit.',
    'Put a check valve near the wellhead, with a bleeder between the check and the master valve.',
    'Pressure-test to the company procedure, never above the lowest-rated component.',
  ],
  concepts: [
    'A rule of thumb for steel treating iron is max BPM ≈ 2 × ID × ID. That is about 34 ft/s by the app velocity formula and is meant to limit erosion in abrasive slurry. Company and manufacturer limits govern. This rule does not apply to suction or discharge hoses; hose rates stay at the owner standards.',
    'Standard iron is for ordinary frac service. Sour gas and severe acid service need the marked special-service iron. Do not mix the two.',
    'Long-sweep swivels erode less than sharp cast turns. Grease swivels with a hand gun; a power greaser can blow the seal.',
    'Plug valves need the right adjustment and lubrication for the model. A valve that has never leaked can still be washed out inside.',
    'Check valves belong as close to the wellhead as practical. A bleeder between the check and the master valve lets you relieve trapped pressure.',
    'Remote-operated valves keep people out of the iron during pumping. If a valve must be operated by hand, follow the exclusion zone.',
    'Test with the company procedure. Do not use a generic “working pressure plus 1,000 psi” body test as a job instruction.',
  ],
  referenceTables: [
    {
      caption: 'Rule-of-thumb max rate for steel treating iron (not hoses)',
      headers: ['ID', '2 × ID × ID', 'Velocity at that rate'],
      rows: [
        ['2.0 in', '8 BPM', 'about 34.3 ft/s'],
        ['3.0 in', '18 BPM', 'about 34.3 ft/s'],
        ['4.0 in', '32 BPM', 'about 34.3 ft/s'],
      ],
    },
  ],
  examples: [
    {
      id: 'iron-e-velocity',
      title: 'Velocity at the 2" iron rule of thumb',
      scenario:
        'A 2.0 in ID treating line is planned at 8 BPM. Check velocity with the app iron-velocity formula.',
      formula: 'Max BPM ≈ 2 × ID × ID. Velocity from F.ironVel.',
      steps: [
        { label: 'Step 1 — Rule of thumb', detail: '2 × 2.0 × 2.0 = 8 BPM.' },
        { label: 'Step 2 — Velocity', detail: 'F.ironVel(8, 2.0) = 34.31 ft/s.' },
      ],
      answer: '8 BPM on 2.0 in iron is about 34.3 ft/s',
    },
    {
      id: 'iron-e-lines',
      title: 'Lines needed for 28 BPM',
      scenario:
        'Treating iron ID is 2.60 in. Rate is 28 BPM. How many lines if each line is limited to 2 × ID × ID?',
      formula: 'BPM per line = 2 × ID × ID. Lines = ceil(rate ÷ BPM per line).',
      steps: [
        { label: 'Step 1 — Per line', detail: '2 × 2.60 × 2.60 = 13.52 BPM.' },
        { label: 'Step 2 — Count', detail: '28 ÷ 13.52 = 2.07, so 3 lines.' },
      ],
      answer: '3 treating lines',
    },
    {
      id: 'iron-e-test',
      title: 'Test pressure versus the weakest piece',
      scenario:
        'The job wants a 9,500 psi test. One swivel in the line is rated 7,500 psi. What is the highest test pressure you may use?',
      formula: 'Never exceed the lowest-rated component.',
      steps: [
        { label: 'Step 1 — Find the weak piece', detail: 'The 7,500 psi swivel is the lowest rating.' },
        { label: 'Step 2 — Limit', detail: 'The test cannot exceed 7,500 psi, and the company procedure still governs.' },
      ],
      answer: 'Do not test above 7,500 psi; follow the company test procedure',
    },
  ],
  troubleshooting: [
    {
      see: 'Iron washing out at a swivel or tee',
      cause: 'Velocity too high, a sharp turn, or sand cutting a worn part',
      action: 'Add a line or drop rate, replace the washed piece, and inspect the rest of that run.',
    },
    {
      see: 'Check valve leaking backward',
      cause: 'Trash on the seat, a cut seal, or a dart that did not close',
      action: 'Isolate, bleed, and repair. Do not pump through a failed check.',
    },
    {
      see: 'Plug valve hard to turn or leaking at the stem',
      cause: 'Dry lubricant, worn inserts, or a packing leak',
      action: 'Take it out of service and repair per the valve procedure. Do not force a frozen valve under pressure.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Lowest-rated component',
      body: 'The line is only as strong as its weakest union, swivel, valve, or hose. Never test or pump above that rating.',
    },
    {
      tone: 'amber',
      title: 'Hose rates are separate',
      body: 'The 2 × ID × ID rule is for steel treating iron. Suction and discharge hoses stay on 4" 10/15, 6" 22/30, and 8" 40/55 BPM.',
    },
  ],
  sections: [
    {
      "id": "iron-experienced-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "A rule of thumb for steel treating iron is max BPM ≈ 2 × ID × ID. That is about 34 ft/s by the app velocity formula and is meant to limit erosion in abrasive slurry. Company and manufacturer limits govern. This rule does not apply to suction or discharge hoses; hose rates stay at the owner standards."
        }
      ]
    },
    {
      "id": "iron-experienced-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Standard iron is for ordinary frac service. Sour gas and severe acid service need the marked special-service iron. Do not mix the two."
        },
        {
          "type": "p",
          "text": "Long-sweep swivels erode less than sharp cast turns. Grease swivels with a hand gun; a power greaser can blow the seal."
        },
        {
          "type": "p",
          "text": "Worked example on iron-experienced, Velocity at the 2\" iron rule of thumb. A 2.0 in ID treating line is planned at 8 BPM. Check velocity with the app iron-velocity formula."
        },
        {
          "type": "p",
          "text": "The relationship used on iron-experienced is: Max BPM ≈ 2 × ID × ID. Velocity from F.ironVel."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on iron-experienced in order. Step 1 — Rule of thumb: 2 × 2.0 × 2.0 = 8 BPM. Step 2 — Velocity: F.ironVel(8, 2.0) = 34.31 ft/s."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on iron-experienced is: 8 BPM on 2.0 in iron is about 34.3 ft/s. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "iron-experienced-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Plug valves need the right adjustment and lubrication for the model. A valve that has never leaked can still be washed out inside."
        },
        {
          "type": "p",
          "text": "Check valves belong as close to the wellhead as practical. A bleeder between the check and the master valve lets you relieve trapped pressure."
        }
      ]
    },
    {
      "id": "iron-experienced-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1 on iron-experienced: Iron washing out at a swivel or tee. A likely cause on iron-experienced is Velocity too high, a sharp turn, or sand cutting a worn part. The action on iron-experienced is Add a line or drop rate, replace the washed piece, and inspect the rest of that run."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on iron-experienced: Check valve leaking backward. A likely cause on iron-experienced is Trash on the seat, a cut seal, or a dart that did not close. The action on iron-experienced is Isolate, bleed, and repair. Do not pump through a failed check."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on iron-experienced: Plug valve hard to turn or leaking at the stem. A likely cause on iron-experienced is Dry lubricant, worn inserts, or a packing leak. The action on iron-experienced is Take it out of service and repair per the valve procedure. Do not force a frozen valve under pressure."
        },
        {
          "type": "p",
          "text": "Remote-operated valves keep people out of the iron during pumping. If a valve must be operated by hand, follow the exclusion zone."
        }
      ]
    },
    {
      "id": "iron-experienced-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example on iron-experienced, Lines needed for 28 BPM. Treating iron ID is 2.60 in. Rate is 28 BPM. How many lines if each line is limited to 2 × ID × ID?"
        },
        {
          "type": "p",
          "text": "The relationship used on iron-experienced is: BPM per line = 2 × ID × ID. Lines = ceil(rate ÷ BPM per line)."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on iron-experienced in order. Step 1 — Per line: 2 × 2.60 × 2.60 = 13.52 BPM. Step 2 — Count: 28 ÷ 13.52 = 2.07, so 3 lines."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on iron-experienced is: 3 treating lines. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on iron-experienced, Test pressure versus the weakest piece. The job wants a 9,500 psi test. One swivel in the line is rated 7,500 psi. What is the highest test pressure you may use?"
        },
        {
          "type": "p",
          "text": "The relationship used on iron-experienced is: Never exceed the lowest-rated component."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on iron-experienced in order. Step 1 — Find the weak piece: The 7,500 psi swivel is the lowest rating. Step 2 — Limit: The test cannot exceed 7,500 psi, and the company procedure still governs."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on iron-experienced is: Do not test above 7,500 psi; follow the company test procedure. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "iron-experienced-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on iron-experienced, Lowest-rated component: The line is only as strong as its weakest union, swivel, valve, or hose. Never test or pump above that rating."
        },
        {
          "type": "p",
          "text": "Safety check on iron-experienced, Hose rates are separate: The 2 × ID × ID rule is for steel treating iron. Suction and discharge hoses stay on 4\" 10/15, 6\" 22/30, and 8\" 40/55 BPM."
        },
        {
          "type": "list",
          "items": [
            "Before the step on iron-experienced, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on iron-experienced, call rate and pressure with the units attached.",
            "After the step on iron-experienced, write what actually happened, including any reading that did not match the ticket."
          ]
        }
      ]
    },
    {
      "id": "iron-experienced-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call on iron-experienced names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on iron-experienced."
        },
        {
          "type": "p",
          "text": "Handoff on iron-experienced: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "iron-experienced-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss on iron-experienced is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on iron-experienced."
        },
        {
          "type": "p",
          "text": "Another miss on iron-experienced is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on iron-experienced."
        },
        {
          "type": "p",
          "text": "Test with the company procedure. Do not use a generic “working pressure plus 1,000 psi” body test as a job instruction."
        },
        {
          "type": "p",
          "text": "A rule of thumb for steel treating iron is max BPM ≈ 2 × ID × ID. That is about 34 ft/s by the app velocity formula and is meant to limit erosion in abrasive slurry. Company and manufacturer limits govern. This rule does not apply to suction or discharge hoses; hose rates stay at the owner standards. On iron-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Standard iron is for ordinary frac service. Sour gas and severe acid service need the marked special-service iron. Do not mix the two. On iron-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Long-sweep swivels erode less than sharp cast turns. Grease swivels with a hand gun; a power greaser can blow the seal. On iron-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Plug valves need the right adjustment and lubrication for the model. A valve that has never leaked can still be washed out inside. On iron-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Check valves belong as close to the wellhead as practical. A bleeder between the check and the master valve lets you relieve trapped pressure. On iron-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Remote-operated valves keep people out of the iron during pumping. If a valve must be operated by hand, follow the exclusion zone. On iron-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Test with the company procedure. Do not use a generic “working pressure plus 1,000 psi” body test as a job instruction. On iron-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A rule of thumb for steel treating iron is max BPM ≈ 2 × ID × ID. That is about 34 ft/s by the app velocity formula and is meant to limit erosion in abrasive slurry. Company and manufacturer limits govern. This rule does not apply to suction or discharge hoses; hose rates stay at the owner standards. On iron-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Standard iron is for ordinary frac service. Sour gas and severe acid service need the marked special-service iron. Do not mix the two. On iron-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Long-sweep swivels erode less than sharp cast turns. Grease swivels with a hand gun; a power greaser can blow the seal. On iron-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Plug valves need the right adjustment and lubrication for the model. A valve that has never leaked can still be washed out inside. On iron-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-experienced, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Check valves belong as close to the wellhead as practical. A bleeder between the check and the master valve lets you relieve trapped pressure. On iron-experienced, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-experienced, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On iron-experienced, what is the working rule in concept 1?",
      "answer": "A rule of thumb for steel treating iron is max BPM ≈ 2 × ID × ID. That is about 34 ft/s by the app velocity formula and is meant to limit erosion in abrasive slurry. Company and manufacturer limits govern. This rule does not apply to suction or discharge hoses; hose rates stay at the owner standards."
    },
    {
      "question": "On iron-experienced, what is the working rule in concept 2?",
      "answer": "Standard iron is for ordinary frac service. Sour gas and severe acid service need the marked special-service iron. Do not mix the two."
    },
    {
      "question": "On iron-experienced, what is the working rule in concept 3?",
      "answer": "Long-sweep swivels erode less than sharp cast turns. Grease swivels with a hand gun; a power greaser can blow the seal."
    },
    {
      "question": "On iron-experienced, what is the working rule in concept 4?",
      "answer": "Plug valves need the right adjustment and lubrication for the model. A valve that has never leaked can still be washed out inside."
    },
    {
      "question": "On iron-experienced, what is the working rule in concept 5?",
      "answer": "Check valves belong as close to the wellhead as practical. A bleeder between the check and the master valve lets you relieve trapped pressure."
    },
    {
      "question": "On iron-experienced, what answer does the example 'Velocity at the 2\" iron rule of thumb' produce?",
      "answer": "8 BPM on 2.0 in iron is about 34.3 ft/s"
    }
  ],
  calculatorLinks: [
    { label: 'Iron rate limit', tab: 'hp', toolId: 'hp__iron-rate-limit-max-pressure' },
    { label: 'Fluid velocity', tab: 'math', toolId: 'math__fluid-velocity-in-a-pipe' },
    { label: 'Open HP calculators', tab: 'hp' },
  ],
  keywords: 'iron experienced velocity 2 id check valve plug valve pressure test lowest rated',
};

export const IRON_SEASONED: FieldBulletin = {
  id: 'iron-seasoned',
  section: 'iron',
  level: 'seasoned',
  topic: 'iron',
  sectionLabel: 'Iron',
  title: 'Manifold Layout, Service, and Diversion',
  subtitle: 'Erosion velocity, sour and acid iron, zipper manifolds, and ball sealers',
  readMinutes: 7,
  accent: '#0f4c5c',
  accentSoft: '#cffafe',
  tldr: [
    'Layout the manifold so rate stays inside the iron limit and people stay outside the exclusion zone.',
    'Sour and severe-acid service need marked special iron. Standard iron does not belong on those jobs.',
    'Ball sealers divert only if rate, density, and perforation size let the balls seat and later release.',
  ],
  concepts: [
    'Erosion rises quickly once abrasive velocity passes the iron rule of thumb. Large-bore or extra lines keep velocity down on high-rate pads. Zipper and simul-frac layouts add more live iron and more exclusion-zone control.',
    'A single large line can replace several smaller lines only if its ID, rating, and restraints match the rate and pressure. Do not assume a larger OD is a larger ID.',
    'Sour service iron is marked for H2S. Severe acid service, especially hot or poorly inhibited acid, needs acid-rated iron. Standard iron on those jobs is a corrosion and leak risk.',
    'Ball sealers ride the fluid to the perforations that are taking fluid, seat, and send later fluid elsewhere. If rate is too low, heavy balls fall and light balls float.',
    'A ball injector puts sealers into the line against pressure. Flapper-style checks pass balls more easily than some dart checks. Confirm the check valve will pass the ball size.',
    'After the job, balls may float to surface or fall to the rathole. Catch floating balls before they hit the choke. Do not swab through balls that can stick the tools.',
    'Remote valves, restraints, and a walked-down manifold matter more as pads add wells and simultaneous operations.',
  ],
  examples: [
    {
      id: 'iron-s-3in',
      title: 'Velocity on 3" iron at the rule-of-thumb rate',
      scenario: 'A 3.0 in ID line is planned at 18 BPM. Confirm the rule of thumb and the velocity.',
      formula: 'Max BPM ≈ 2 × ID × ID. Velocity from F.ironVel.',
      steps: [
        { label: 'Step 1 — Rule of thumb', detail: '2 × 3.0 × 3.0 = 18 BPM.' },
        { label: 'Step 2 — Velocity', detail: 'F.ironVel(18, 3.0) = 34.31 ft/s.' },
      ],
      answer: '18 BPM on 3.0 in iron is about 34.3 ft/s',
    },
    {
      id: 'iron-s-split',
      title: 'Two wells on a simul-frac manifold',
      scenario:
        'A simul-frac pad will pump 80 BPM, split across two wells at the same time. Each 3.0 in ID line is limited to 18 BPM by the iron rule of thumb. How many lines if the rate is split evenly and each well takes 40 BPM?',
      formula: 'Lines per well = ceil(well rate ÷ 18). Total lines = twice that count.',
      steps: [
        { label: 'Step 1 — Per well', detail: '40 ÷ 18 = 2.22, so 3 lines per well.' },
        { label: 'Step 2 — Pad', detail: '3 + 3 = 6 lines, unless a larger ID line is used and still stays inside its own limit.' },
      ],
      answer: '3 lines per well, 6 lines on the pad, at this ID and rate',
    },
    {
      id: 'iron-s-balls',
      title: 'Ball density versus fluid density',
      scenario:
        'Ball sealers are 1.20 SG. The carrying fluid is 8.60 lb/gal. Will the balls sink in a static column?',
      formula: 'Ball density (lb/gal) = SG × 8.33. Compare with fluid density.',
      steps: [
        { label: 'Step 1 — Ball density', detail: '1.20 × 8.33 = 10.00 lb/gal.' },
        { label: 'Step 2 — Compare', detail: '10.00 > 8.60, so the balls sink when flow stops.' },
      ],
      answer: 'Balls are heavier than the fluid and will fall when pumping stops',
    },
  ],
  troubleshooting: [
    {
      see: 'Washouts concentrated on one well of a zipper pair',
      cause: 'That well took more rate than its iron was sized for',
      action: 'Rebalance rate or add iron. Do not keep pumping a washed line.',
    },
    {
      see: 'Balls never seat',
      cause: 'Rate too low, balls too light or too heavy, or perforations washed out',
      action: 'Check density, rate, and ball size against the perforation size.',
    },
    {
      see: 'Standard iron on a sour well',
      cause: 'The manifold was left from a sweet job',
      action: 'Stop and swap to marked sour-service iron before pumping.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Simultaneous operations',
      body: 'Zipper and simul-frac pads have more live iron and more people. Exclusion zones, restraints, and radio discipline have to cover every live line.',
    },
    {
      tone: 'amber',
      title: 'Balls in the flowback',
      body: 'Catch floating ball sealers before the choke. A ball in a choke or a swab cup is a stuck-tool and pressure problem.',
    },
  ],
  sections: [
    {
      "id": "iron-seasoned-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Erosion rises quickly once abrasive velocity passes the iron rule of thumb. Large-bore or extra lines keep velocity down on high-rate pads. Zipper and simul-frac layouts add more live iron and more exclusion-zone control."
        }
      ]
    },
    {
      "id": "iron-seasoned-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "A single large line can replace several smaller lines only if its ID, rating, and restraints match the rate and pressure. Do not assume a larger OD is a larger ID."
        },
        {
          "type": "p",
          "text": "Sour service iron is marked for H2S. Severe acid service, especially hot or poorly inhibited acid, needs acid-rated iron. Standard iron on those jobs is a corrosion and leak risk."
        },
        {
          "type": "p",
          "text": "Worked example on iron-seasoned, Velocity on 3\" iron at the rule-of-thumb rate. A 3.0 in ID line is planned at 18 BPM. Confirm the rule of thumb and the velocity."
        },
        {
          "type": "p",
          "text": "The relationship used on iron-seasoned is: Max BPM ≈ 2 × ID × ID. Velocity from F.ironVel."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on iron-seasoned in order. Step 1 — Rule of thumb: 2 × 3.0 × 3.0 = 18 BPM. Step 2 — Velocity: F.ironVel(18, 3.0) = 34.31 ft/s."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on iron-seasoned is: 18 BPM on 3.0 in iron is about 34.3 ft/s. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "iron-seasoned-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Ball sealers ride the fluid to the perforations that are taking fluid, seat, and send later fluid elsewhere. If rate is too low, heavy balls fall and light balls float."
        },
        {
          "type": "p",
          "text": "A ball injector puts sealers into the line against pressure. Flapper-style checks pass balls more easily than some dart checks. Confirm the check valve will pass the ball size."
        }
      ]
    },
    {
      "id": "iron-seasoned-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1 on iron-seasoned: Washouts concentrated on one well of a zipper pair. A likely cause on iron-seasoned is That well took more rate than its iron was sized for. The action on iron-seasoned is Rebalance rate or add iron. Do not keep pumping a washed line."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on iron-seasoned: Balls never seat. A likely cause on iron-seasoned is Rate too low, balls too light or too heavy, or perforations washed out. The action on iron-seasoned is Check density, rate, and ball size against the perforation size."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on iron-seasoned: Standard iron on a sour well. A likely cause on iron-seasoned is The manifold was left from a sweet job. The action on iron-seasoned is Stop and swap to marked sour-service iron before pumping."
        },
        {
          "type": "p",
          "text": "After the job, balls may float to surface or fall to the rathole. Catch floating balls before they hit the choke. Do not swab through balls that can stick the tools."
        }
      ]
    },
    {
      "id": "iron-seasoned-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example on iron-seasoned, Two wells on a simul-frac manifold. A simul-frac pad will pump 80 BPM, split across two wells at the same time. Each 3.0 in ID line is limited to 18 BPM by the iron rule of thumb. How many lines if the rate is split evenly and each well takes 40 BPM?"
        },
        {
          "type": "p",
          "text": "The relationship used on iron-seasoned is: Lines per well = ceil(well rate ÷ 18). Total lines = twice that count."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on iron-seasoned in order. Step 1 — Per well: 40 ÷ 18 = 2.22, so 3 lines per well. Step 2 — Pad: 3 + 3 = 6 lines, unless a larger ID line is used and still stays inside its own limit."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on iron-seasoned is: 3 lines per well, 6 lines on the pad, at this ID and rate. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on iron-seasoned, Ball density versus fluid density. Ball sealers are 1.20 SG. The carrying fluid is 8.60 lb/gal. Will the balls sink in a static column?"
        },
        {
          "type": "p",
          "text": "The relationship used on iron-seasoned is: Ball density (lb/gal) = SG × 8.33. Compare with fluid density."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on iron-seasoned in order. Step 1 — Ball density: 1.20 × 8.33 = 10.00 lb/gal. Step 2 — Compare: 10.00 > 8.60, so the balls sink when flow stops."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on iron-seasoned is: Balls are heavier than the fluid and will fall when pumping stops. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "iron-seasoned-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on iron-seasoned, Simultaneous operations: Zipper and simul-frac pads have more live iron and more people. Exclusion zones, restraints, and radio discipline have to cover every live line."
        },
        {
          "type": "p",
          "text": "Safety check on iron-seasoned, Balls in the flowback: Catch floating ball sealers before the choke. A ball in a choke or a swab cup is a stuck-tool and pressure problem."
        },
        {
          "type": "list",
          "items": [
            "Before the step on iron-seasoned, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on iron-seasoned, call rate and pressure with the units attached.",
            "After the step on iron-seasoned, write what actually happened, including any reading that did not match the ticket."
          ]
        }
      ]
    },
    {
      "id": "iron-seasoned-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call on iron-seasoned names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on iron-seasoned."
        },
        {
          "type": "p",
          "text": "Handoff on iron-seasoned: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "iron-seasoned-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss on iron-seasoned is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on iron-seasoned."
        },
        {
          "type": "p",
          "text": "Another miss on iron-seasoned is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on iron-seasoned."
        },
        {
          "type": "p",
          "text": "Remote valves, restraints, and a walked-down manifold matter more as pads add wells and simultaneous operations."
        },
        {
          "type": "p",
          "text": "Erosion rises quickly once abrasive velocity passes the iron rule of thumb. Large-bore or extra lines keep velocity down on high-rate pads. Zipper and simul-frac layouts add more live iron and more exclusion-zone control. On iron-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A single large line can replace several smaller lines only if its ID, rating, and restraints match the rate and pressure. Do not assume a larger OD is a larger ID. On iron-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Sour service iron is marked for H2S. Severe acid service, especially hot or poorly inhibited acid, needs acid-rated iron. Standard iron on those jobs is a corrosion and leak risk. On iron-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Ball sealers ride the fluid to the perforations that are taking fluid, seat, and send later fluid elsewhere. If rate is too low, heavy balls fall and light balls float. On iron-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A ball injector puts sealers into the line against pressure. Flapper-style checks pass balls more easily than some dart checks. Confirm the check valve will pass the ball size. On iron-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "After the job, balls may float to surface or fall to the rathole. Catch floating balls before they hit the choke. Do not swab through balls that can stick the tools. On iron-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Remote valves, restraints, and a walked-down manifold matter more as pads add wells and simultaneous operations. On iron-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Erosion rises quickly once abrasive velocity passes the iron rule of thumb. Large-bore or extra lines keep velocity down on high-rate pads. Zipper and simul-frac layouts add more live iron and more exclusion-zone control. On iron-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A single large line can replace several smaller lines only if its ID, rating, and restraints match the rate and pressure. Do not assume a larger OD is a larger ID. On iron-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Sour service iron is marked for H2S. Severe acid service, especially hot or poorly inhibited acid, needs acid-rated iron. Standard iron on those jobs is a corrosion and leak risk. On iron-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Ball sealers ride the fluid to the perforations that are taking fluid, seat, and send later fluid elsewhere. If rate is too low, heavy balls fall and light balls float. On iron-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on iron-seasoned, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On iron-seasoned, what is the working rule in concept 1?",
      "answer": "Erosion rises quickly once abrasive velocity passes the iron rule of thumb. Large-bore or extra lines keep velocity down on high-rate pads. Zipper and simul-frac layouts add more live iron and more exclusion-zone control."
    },
    {
      "question": "On iron-seasoned, what is the working rule in concept 2?",
      "answer": "A single large line can replace several smaller lines only if its ID, rating, and restraints match the rate and pressure. Do not assume a larger OD is a larger ID."
    },
    {
      "question": "On iron-seasoned, what is the working rule in concept 3?",
      "answer": "Sour service iron is marked for H2S. Severe acid service, especially hot or poorly inhibited acid, needs acid-rated iron. Standard iron on those jobs is a corrosion and leak risk."
    },
    {
      "question": "On iron-seasoned, what is the working rule in concept 4?",
      "answer": "Ball sealers ride the fluid to the perforations that are taking fluid, seat, and send later fluid elsewhere. If rate is too low, heavy balls fall and light balls float."
    },
    {
      "question": "On iron-seasoned, what is the working rule in concept 5?",
      "answer": "A ball injector puts sealers into the line against pressure. Flapper-style checks pass balls more easily than some dart checks. Confirm the check valve will pass the ball size."
    },
    {
      "question": "On iron-seasoned, what answer does the example 'Velocity on 3\" iron at the rule-of-thumb rate' produce?",
      "answer": "18 BPM on 3.0 in iron is about 34.3 ft/s"
    }
  ],
  calculatorLinks: [
    { label: 'Iron rate limit', tab: 'hp', toolId: 'hp__iron-rate-limit-max-pressure' },
    { label: 'Fluid velocity', tab: 'math', toolId: 'math__fluid-velocity-in-a-pipe' },
    { label: 'Open HP calculators', tab: 'hp' },
  ],
  keywords:
    'iron seasoned zipper simul-frac sour acid ball sealer diversion manifold erosion large bore',
};
