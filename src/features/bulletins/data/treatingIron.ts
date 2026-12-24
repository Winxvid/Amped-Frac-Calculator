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
    'Never hammer or work on pressured iron. Bleed off and confirm zero pressure before breaking out.'
  ],
  concepts: [
    'Treating iron includes straight joints, swivels, tees, valves, check valves, and the manifold at the wellhead. It is not the same as suction or discharge hose.',
    'A wing union (hammer union) is the common connection. Size and pressure figure are stamped on the nut or sub. Both halves must match.',
    'A plug valve opens and closes the line. A check valve lets flow go one way so the well cannot feed back through a failed line.',
    'Swivel joints let the iron change direction and flex. A leaking swivel comes out of service.',
    'The exclusion zone is the area around live iron. Only essential people enter, and only when the SOP allows it.',
    'Restraints and hobbles keep iron from whipping if a connection fails. If a restraint is missing, say so before the test.'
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
        { label: 'Step 2 — Decision', detail: 'Do not make them up. Get matching halves.' }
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
        { label: 'Step 2 — Confirm', detail: 'If pressure will not bleed, stop and call the supervisor. Do not hammer a live union.' }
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
    }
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
    }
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
    }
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
          "text": "Worked example, Matching a wing union. A 2\" line has a 1502 female half on one joint and a 602 male half on the next. Can you hammer them together?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Both halves must be the same size and the same figure."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Read the stamps: 1502 and 602 are different figures. Step 2 — Decision: Do not make them up. Get matching halves."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: No. Mismatched figures can hold for a moment and then separate under pressure.. If your number disagrees, check the unit on each line before you change the job."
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
          "text": "Trouble sign 1: A union weeps during the test. A likely cause is dirt, a cut seal, a mismatched half, or a loose wing. The action is bleed off first. Then clean, inspect, and remake with matching halves."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Iron jumping or walking during pumping. A likely cause is missing restraint, a long unsupported span, or a surge. The action is clear the area and tell the supervisor. Do not grab moving iron."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Someone starts hammering a union while the gauge still shows pressure. A likely cause is the line was not bled, or a check valve trapped pressure. The action is stop the work. Bleed and confirm zero before anyone swings a hammer."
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
          "text": "Worked example, Before breaking a union. The stage is over and a joint needs to come apart. What must be true first?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Bleed off, confirm zero pressure, then break out."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Isolate and bleed: Close the right valves and open the bleeder. Watch the gauge go to zero. Step 2 — Confirm: If pressure will not bleed, stop and call the supervisor. Do not hammer a live union."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: Zero pressure, confirmed, before any hammer work. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Before breaking a union. The stage is over and a union needs to come apart. What must be true first?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Bleed off, confirm zero, then break out."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Bleed: Open the bleeder and watch the gauge go to zero. Step 2 — Confirm: If pressure will not bleed, stop and call. Do not hammer a live union."
        }
      ]
    },
    {
      "id": "iron-green-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Mismatched wing unions: Parts of different size or pressure rating, such as 2\" 602 or 1002 with 1502, can appear to make up and then come apart under pressure. Never exceed the lowest-rated component in the line."
        },
        {
          "type": "p",
          "text": "Safety check, No hammering on live iron: Do not strike, tighten, or loosen a pressurized union. Serious injuries and fatalities have resulted. Bleed off and confirm zero first."
        },
        {
          "type": "p",
          "text": "Safety check, Stay out of the line of fire: Follow the company exclusion zone. Do not stand over, walk on, or straddle treating iron."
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
      "id": "iron-green-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "An iron radio call names the leak, the union figure, or the missing restraint. On the handoff, the next hand hears test pressure, hold time, and whether the line is still live."
        }
      ]
    },
    {
      "id": "iron-green-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "On iron-green, walk the treating line from the pumps to the wellhead before the test. A hammer union that is loose, a line that is not restrained, or a valve that is not in the planned position is fixed before pressure goes on the iron. The green hand does not stand in the line of fire during the test, and the radio call names the line and the pressure with the unit attached."
        },
        {
          "type": "p",
          "text": "Treating iron includes straight joints, swivels, tees, valves, check valves, and the manifold at the wellhead. It is not the same as suction or discharge hose."
        },
        {
          "type": "p",
          "text": "A wing union is the common connection. Size and pressure figure are stamped on the nut or sub. Both halves must match. Do not hammer on live iron."
        },
        {
          "type": "p",
          "text": "A plug valve opens and closes the line. A check valve lets flow go one way so the well cannot feed back through a failed line."
        },
        {
          "type": "p",
          "text": "Swivel joints let the iron change direction and flex. A leaking swivel comes out of service."
        },
        {
          "type": "p",
          "text": "The exclusion zone is the area around live iron. Only essential people enter, and only when the SOP allows it."
        },
        {
          "type": "p",
          "text": "Mismatched union figures can appear to make up and then separate under pressure. If the stamps do not match, the connection does not go in the line."
        },
        {
          "type": "p",
          "text": "Restraints and hobbles keep iron from whipping if a connection fails. If a restraint is missing, say so before the test."
        },
        {
          "type": "p",
          "text": "Walk the iron before the test. Look for missing pins, loose restraints, open bleeders that should be closed, and closed valves that should be open."
        },
        {
          "type": "p",
          "text": "A bleeder is how trapped pressure is released. Know which bleeder belongs to which section before anyone cracks a union."
        },
        {
          "type": "p",
          "text": "Do not stand in front of a plug valve or a bull plug during the test. The test is when weak iron shows itself."
        },
        {
          "type": "p",
          "text": "Hose and iron can look similar at a glance on a dark location. Confirm which line is suction, which is discharge, and which is high-pressure treating iron before the pumps start."
        },
        {
          "type": "p",
          "text": "If a union weeps during the test, the line is depressurized under the procedure before anyone touches it. A weep is not tightened on a live line."
        },
        {
          "type": "p",
          "text": "Radio the test pressure and the hold. A test that nobody heard is not a finished test."
        },
        {
          "type": "p",
          "text": "After the stage, iron stays live until the procedure says it is bled. Do not start rigging down on a gauge that still shows pressure."
        },
        {
          "type": "p",
          "text": "Keep spare seals and the right union halves identified. A mixed box of 602 and 1502 parts is how a mismatch gets into the line."
        },
        {
          "type": "p",
          "text": "The lowest-rated piece sets the ceiling. A strong joint does not raise the rating of a weaker swivel or valve in the same line."
        },
        {
          "type": "p",
          "text": "Mismatched union figures can hold for a moment and then separate under pressure. If the stamps do not match, the connection does not go in the line."
        },
        {
          "type": "p",
          "text": "Treating iron is not suction or discharge hose. Walk the high-pressure line as its own system."
        },
        {
          "type": "p",
          "text": "Both halves of a wing union must match in size and pressure figure. Do not hammer on live iron."
        },
        {
          "type": "p",
          "text": "A check valve lets flow go one way. A plug valve opens and closes the line."
        },
        {
          "type": "p",
          "text": "A leaking swivel comes out of service."
        },
        {
          "type": "p",
          "text": "Only essential people enter the exclusion zone, and only when the SOP allows it."
        },
        {
          "type": "p",
          "text": "If a restraint is missing, say so before the test."
        },
        {
          "type": "p",
          "text": "Know which bleeder belongs to which section before anyone cracks a union."
        },
        {
          "type": "p",
          "text": "Do not stand in front of a plug valve or a bull plug during the test."
        },
        {
          "type": "p",
          "text": "A weep is not tightened on a live line. Depressurize under the procedure first."
        },
        {
          "type": "p",
          "text": "The lowest-rated piece sets the ceiling."
        },
        {
          "type": "p",
          "text": "After the stage, iron stays live until the procedure says it is bled."
        },
        {
          "type": "p",
          "text": "Read the union stamp before the halves are brought together. Size and figure both have to match."
        },
        {
          "type": "p",
          "text": "Do not hammer a union that is under pressure."
        },
        {
          "type": "p",
          "text": "Walk every restraint before the test. A missing hobble is a stop-work item."
        },
        {
          "type": "p",
          "text": "Know the bleeder for the section you are about to open."
        },
        {
          "type": "p",
          "text": "Stay out of the exclusion zone during the test unless the SOP puts you there."
        },
        {
          "type": "p",
          "text": "A leaking swivel is removed from service. It is not wrapped and pumped."
        },
        {
          "type": "p",
          "text": "The lowest rating in the line is the ceiling, including valves and the tree."
        },
        {
          "type": "p",
          "text": "After the stage, confirm the line is bled before rig-down starts."
        },
        {
          "type": "p",
          "text": "Read both union stamps before makeup."
        },
        {
          "type": "p",
          "text": "Do not hammer a pressurized union."
        },
        {
          "type": "p",
          "text": "Treat a missing restraint as a stop-work item."
        },
        {
          "type": "p",
          "text": "Identify the bleeder before a section is opened."
        },
        {
          "type": "p",
          "text": "Stay out of the test exclusion zone unless the SOP assigns you there."
        },
        {
          "type": "p",
          "text": "Remove a leaking swivel from service."
        },
        {
          "type": "p",
          "text": "Use the lowest rating in the line as the ceiling."
        },
        {
          "type": "p",
          "text": "Confirm the line is bled before rig-down."
        },
        {
          "type": "p",
          "text": "Keep 602 and 1502 parts in separate, labeled storage."
        },
        {
          "type": "p",
          "text": "Before makeup, read both union stamps out loud. Size and figure both have to match, and the connection does not go in the line if they do not."
        },
        {
          "type": "p",
          "text": "Before the test, walk every restraint and every bleeder. A missing hobble or an unknown bleeder is a stop-work item."
        },
        {
          "type": "p",
          "text": "During the test, stay out of the exclusion zone unless the SOP assigns a named task. The test is when weak iron shows itself."
        },
        {
          "type": "p",
          "text": "If a union weeps, bleed the line under the procedure before anyone touches it. A live union is not tightened."
        },
        {
          "type": "p",
          "text": "After the stage, confirm the gauge is bled down before rig-down starts. A line that looks quiet can still be pressured."
        },
        {
          "type": "p",
          "text": "Keep mismatched union halves out of the working pile. A 602 half in a 1502 box is how a bad connection gets made up."
        },
        {
          "type": "p",
          "text": "Before the test, confirm every union stamp, every restraint, and every bleeder. The test does not start on an incomplete walk."
        },
        {
          "type": "p",
          "text": "If a connection weeps, bleed and repair under the procedure. Do not hammer or tighten a live union."
        },
        {
          "type": "p",
          "text": "After the stage, confirm pressure is bled before anyone starts breaking iron. A quiet line can still be loaded."
        },
        {
          "type": "p",
          "text": "Keep unmatched union halves out of the makeup pile so a wrong figure cannot be grabbed in a hurry."
        },
        {
          "type": "p",
          "text": "Confirm union stamps, restraints, and bleeders before the test starts."
        },
        {
          "type": "p",
          "text": "Bleed and repair a weeping connection under the procedure. Do not tighten a live union."
        },
        {
          "type": "p",
          "text": "Confirm the line is bled before iron is broken after the stage."
        },
        {
          "type": "p",
          "text": "Keep unmatched union halves out of the makeup pile."
        },
        {
          "type": "p",
          "text": "The pressure test does not start until union stamps, restraints, and bleeders have been walked and any miss has been fixed."
        },
        {
          "type": "p",
          "text": "After the stage, the gauge is confirmed bled before iron is broken, and unmatched union halves stay out of the makeup pile."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "Is treating iron the same equipment as suction or discharge hose?",
      "answer": "No. Treating iron includes straight joints, swivels, tees, valves, check valves, and the wellhead manifold."
    },
    {
      "question": "Two wing-union halves look close enough to hammer together. What has to match?",
      "answer": "Size and pressure figure, stamped on the nut or sub. Both halves must match. Do not hammer on live iron."
    },
    {
      "question": "What does a check valve do that a plug valve does not?",
      "answer": "A check valve lets flow go one way so the well cannot feed back through a failed line. A plug valve opens and closes the line."
    },
    {
      "question": "A swivel is leaking. Does it stay in the string?",
      "answer": "No. A leaking swivel comes out of service."
    },
    {
      "question": "Who may enter the exclusion zone around live iron?",
      "answer": "Only essential people, and only when the SOP allows it."
    },
    {
      "question": "Can mismatched wing-union figures be used if they seem to make up?",
      "answer": "No. Mismatched figures can hold for a moment and then separate under pressure."
    }
  ],
  calculatorLinks: [
    { label: 'Iron rate limit', tab: 'hp', toolId: 'hp__iron-rate-limit-max-pressure' },
    { label: 'Open HP calculators', tab: 'hp' }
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
    'Pressure-test to the company procedure, never above the lowest-rated component.'
  ],
  concepts: [
    'A rule of thumb for steel treating iron is max BPM ≈ 2 × ID × ID. That is about 34 ft/s by the app velocity formula and is meant to limit erosion in abrasive slurry. Company and manufacturer limits govern. This rule does not apply to suction or discharge hoses; hose rates stay at the owner standards.',
    'Standard iron is for ordinary frac service. Sour gas and severe acid service need the marked special-service iron. Do not mix the two.',
    'Long-sweep swivels erode less than sharp cast turns. Grease swivels with a hand gun; a power greaser can blow the seal.',
    'Plug valves need the right adjustment and lubrication for the model. A valve that has never leaked can still be washed out inside.',
    'Check valves belong as close to the wellhead as practical. A bleeder between the check and the master valve lets you relieve trapped pressure.',
    'Remote-operated valves keep people out of the iron during pumping. If a valve must be operated by hand, follow the exclusion zone.',
    'Test with the company procedure. Do not use a generic “working pressure plus 1,000 psi” body test as a job instruction.'
  ],
  referenceTables: [
    {
      caption: 'Rule-of-thumb max rate for steel treating iron (not hoses)',
      headers: ['ID', '2 × ID × ID', 'Velocity at that rate'],
      rows: [
        ['2.0 in', '8 BPM', 'about 34.3 ft/s'],
        ['3.0 in', '18 BPM', 'about 34.3 ft/s'],
        ['4.0 in', '32 BPM', 'about 34.3 ft/s']
      ],
    }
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
        { label: 'Step 2 — Velocity', detail: 'F.ironVel(8, 2.0) = 34.31 ft/s.' }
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
        { label: 'Step 2 — Count', detail: '28 ÷ 13.52 = 2.07, so 3 lines.' }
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
        { label: 'Step 2 — Limit', detail: 'The test cannot exceed 7,500 psi, and the company procedure still governs.' }
      ],
      answer: 'Do not test above 7,500 psi; follow the company test procedure',
    }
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
    }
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
    }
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
          "text": "Worked example, Velocity at the 2\" iron rule of thumb. A 2.0 in ID treating line is planned at 8 BPM. Check velocity with the app iron-velocity formula."
        },
        {
          "type": "p",
          "text": "The relationship used is: Max BPM ≈ 2 × ID × ID. Velocity from F.ironVel."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Rule of thumb: 2 × 2.0 × 2.0 = 8 BPM. Step 2 — Velocity: F.ironVel(8, 2.0) = 34.31 ft/s."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 8 BPM on 2.0 in iron is about 34.3 ft/s. If your number disagrees, check the unit on each line before you change the job."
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
          "text": "Trouble sign 1: Iron washing out at a swivel or tee. A likely cause is velocity too high, a sharp turn, or sand cutting a worn part. The action is add a line or drop rate, replace the washed piece, and inspect the rest of that run."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Check valve leaking backward. A likely cause is trash on the seat, a cut seal, or a dart that did not close. The action is isolate, bleed, and repair. Do not pump through a failed check."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Plug valve hard to turn or leaking at the stem. A likely cause is dry lubricant, worn inserts, or a packing leak. The action is take it out of service and repair per the valve procedure. Do not force a frozen valve under pressure."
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
          "text": "Worked example, Lines needed for 28 BPM. Treating iron ID is 2.60 in. Rate is 28 BPM. How many lines if each line is limited to 2 × ID × ID?"
        },
        {
          "type": "p",
          "text": "The relationship used is: BPM per line = 2 × ID × ID. Lines = ceil(rate ÷ BPM per line)."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Per line: 2 × 2.60 × 2.60 = 13.52 BPM. Step 2 — Count: 28 ÷ 13.52 = 2.07, so 3 lines."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 3 treating lines. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Test pressure versus the weakest piece. The job wants a 9,500 psi test. One swivel in the line is rated 7,500 psi. What is the highest test pressure you may use?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Never exceed the lowest-rated component."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Find the weak piece: The 7,500 psi swivel is the lowest rating. Step 2 — Limit: The test cannot exceed 7,500 psi, and the company procedure still governs."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: Do not test above 7,500 psi; follow the company test procedure. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "iron-experienced-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Lowest-rated component: The line is only as strong as its weakest union, swivel, valve, or hose. Never test or pump above that rating."
        },
        {
          "type": "p",
          "text": "Safety check, Hose rates are separate: The 2 × ID × ID rule is for steel treating iron. Suction and discharge hoses stay on 4\" 10/15, 6\" 22/30, and 8\" 40/55 BPM."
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
      "id": "iron-experienced-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "An iron-inspection call names the washed swivel, the valve, or the velocity concern. On the handoff, the next hand hears the lowest rating and any iron taken out of service."
        }
      ]
    },
    {
      "id": "iron-experienced-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "Test with the company procedure. Do not use a generic “working pressure plus 1,000 psi” body test as a job instruction."
        },
        {
          "type": "p",
          "text": "A rule of thumb for steel treating iron is maximum BPM about 2 times ID times ID. That is about 34 ft/s by the app velocity formula and is meant to limit erosion in abrasive slurry."
        },
        {
          "type": "p",
          "text": "Standard iron is for ordinary frac service. Sour gas and severe acid service need the marked special-service iron. Do not mix the two."
        },
        {
          "type": "p",
          "text": "Long-sweep swivels erode less than sharp cast turns. Grease swivels with a hand gun. A power greaser can blow the seal."
        },
        {
          "type": "p",
          "text": "Plug valves need the right adjustment and lubrication for the model. A valve that has never leaked can still be washed out inside."
        },
        {
          "type": "p",
          "text": "Check valves belong as close to the wellhead as practical. A bleeder between the check and the master valve lets you relieve trapped pressure."
        },
        {
          "type": "p",
          "text": "The line is only as strong as its weakest union, swivel, valve, or hose. Never test or pump above that rating."
        },
        {
          "type": "p",
          "text": "Erosion shows up first at turns, restrictions, and partially open valves. Inspect those points after high-sand stages, not only the straight joints."
        },
        {
          "type": "p",
          "text": "A larger outside diameter is not proof of a larger inside diameter. Wall thickness and rating change the bore. Confirm ID before you assign a rate."
        },
        {
          "type": "p",
          "text": "Restraints have to match the iron and the pressure. A strap that is fine for hose is not a treating-iron restraint."
        },
        {
          "type": "p",
          "text": "During zipper work, one well can be live while the other is being rigged. The exclusion zone covers every live line, not only the well that is pumping."
        },
        {
          "type": "p",
          "text": "If velocity is above the rule of thumb, erosion and pressure drop both rise. Add a line or drop rate. Do not ignore a washed swivel because the stage is almost done."
        },
        {
          "type": "p",
          "text": "Record which iron was washed, which swivel leaked, and which valve was hard to operate. The next rig-up starts from that list."
        },
        {
          "type": "p",
          "text": "Eight BPM on 2.0 inch iron is about 34.3 feet per second, which is the rule-of-thumb velocity in this handbook."
        },
        {
          "type": "p",
          "text": "Maximum BPM is about 2 times ID times ID. That limit is meant to limit erosion in abrasive slurry. Company and manufacturer limits still win."
        },
        {
          "type": "p",
          "text": "Sour gas and severe acid service need the marked special-service iron. Do not mix standard and special-service iron."
        },
        {
          "type": "p",
          "text": "Grease swivels with a hand gun. A power greaser can blow the seal."
        },
        {
          "type": "p",
          "text": "A valve that has never leaked can still be washed out inside."
        },
        {
          "type": "p",
          "text": "Check valves belong as close to the wellhead as practical. A bleeder between the check and the master valve lets you relieve trapped pressure."
        },
        {
          "type": "p",
          "text": "Never test or pump above the lowest-rated component."
        },
        {
          "type": "p",
          "text": "Erosion shows up first at turns, restrictions, and partially open valves."
        },
        {
          "type": "p",
          "text": "Confirm inside diameter before assigning a rate to a larger-looking line."
        },
        {
          "type": "p",
          "text": "On a zipper pad, the exclusion zone covers every live line."
        },
        {
          "type": "p",
          "text": "If velocity is above the rule of thumb, add a line or drop rate."
        },
        {
          "type": "p",
          "text": "Record washed iron, leaking swivels, and hard valves before the next rig-up."
        },
        {
          "type": "p",
          "text": "Check velocity against the iron rule of thumb before a high-rate stage. About 34 feet per second is the handbook anchor."
        },
        {
          "type": "p",
          "text": "Use special-service iron when the job is sour or severe acid. Standard iron is not a substitute."
        },
        {
          "type": "p",
          "text": "Inspect turns and swivels after abrasive stages. Straight joints are not the only wear points."
        },
        {
          "type": "p",
          "text": "Confirm ID, not just OD, before a line is given a rate."
        },
        {
          "type": "p",
          "text": "Grease swivels by hand. A power greaser can blow the seal."
        },
        {
          "type": "p",
          "text": "Put the check valve close to the wellhead and keep the bleeder usable."
        },
        {
          "type": "p",
          "text": "Do not test above the lowest-rated component."
        },
        {
          "type": "p",
          "text": "On zipper work, treat the idle well’s iron as live if it is still pressured."
        },
        {
          "type": "p",
          "text": "Check iron velocity before a high-rate stage."
        },
        {
          "type": "p",
          "text": "Use marked iron for sour or severe acid service."
        },
        {
          "type": "p",
          "text": "Inspect turns and swivels after abrasive stages."
        },
        {
          "type": "p",
          "text": "Confirm inside diameter before assigning rate."
        },
        {
          "type": "p",
          "text": "Grease swivels with a hand gun."
        },
        {
          "type": "p",
          "text": "Keep the wellhead bleeder usable."
        },
        {
          "type": "p",
          "text": "Do not test above the lowest rating."
        },
        {
          "type": "p",
          "text": "Treat a pressured idle well as live on a zipper pad."
        },
        {
          "type": "p",
          "text": "Add a line or drop rate if velocity is over the rule of thumb."
        },
        {
          "type": "p",
          "text": "Before a high-rate stage, check that each iron line is inside the velocity rule of thumb. About 34 feet per second is the handbook anchor, and company limits can be lower."
        },
        {
          "type": "p",
          "text": "If the job is sour or severe acid, confirm the iron is marked for that service. Standard iron is not a substitute."
        },
        {
          "type": "p",
          "text": "After an abrasive stage, inspect turns, swivels, and partially open valves. Those points wash before the straight joints do."
        },
        {
          "type": "p",
          "text": "Confirm inside diameter before a larger-looking line is given a higher rate. Outside diameter is not the bore."
        },
        {
          "type": "p",
          "text": "On a zipper pad, treat a pressured idle well as live. The exclusion zone covers that iron too."
        },
        {
          "type": "p",
          "text": "If velocity is over the rule, add a line or drop rate. Do not finish the stage on washed iron because the end is close."
        },
        {
          "type": "p",
          "text": "Before high rate, check velocity on each line against the rule of thumb and the company limit, whichever is lower."
        },
        {
          "type": "p",
          "text": "After abrasive sand, inspect swivels and turns before the next stage uses the same iron."
        },
        {
          "type": "p",
          "text": "If a line is washed or a swivel leaks, take it out of service and write it on the rig-up sheet."
        },
        {
          "type": "p",
          "text": "On zipper work, confirm the idle well is isolated or treated as live before anyone walks that iron."
        },
        {
          "type": "p",
          "text": "Check each line against the velocity rule and the company limit before high rate."
        },
        {
          "type": "p",
          "text": "Inspect swivels and turns after abrasive sand, before the next stage uses the same iron."
        },
        {
          "type": "p",
          "text": "Take washed or leaking iron out of service and write it on the rig-up sheet."
        },
        {
          "type": "p",
          "text": "On zipper work, treat a pressured idle well as live before anyone walks that iron."
        },
        {
          "type": "p",
          "text": "If a line is over the velocity rule or a swivel is washed, add a line, drop rate, or take the iron out of service before the next stage."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "What rate rule of thumb does this handbook use for steel treating iron, and what velocity is that about?",
      "answer": "Max BPM is about 2 times ID times ID. That is about 34 ft/s by the app velocity formula, meant to limit erosion in abrasive slurry."
    },
    {
      "question": "Can standard iron be mixed with sour or severe-acid iron on the same job?",
      "answer": "No. Sour gas and severe acid service need the marked special-service iron."
    },
    {
      "question": "Why grease a swivel with a hand gun instead of a power greaser?",
      "answer": "A power greaser can blow the seal. Long-sweep swivels also erode less than sharp cast turns."
    },
    {
      "question": "Where should check valves sit, and what is the bleeder between the check and the master valve for?",
      "answer": "As close to the wellhead as practical. The bleeder lets you relieve trapped pressure."
    },
    {
      "question": "The wellhead tree is rated lower than the iron. What pressure ceiling governs the test?",
      "answer": "The lowest-rated component. The line is only as strong as its weakest union, swivel, valve, hose, or tree limit."
    },
    {
      "question": "What velocity does 8 BPM on 2.0 inch iron produce in the rule-of-thumb example?",
      "answer": "About 34.3 ft/s."
    }
  ],
  calculatorLinks: [
    { label: 'Iron rate limit', tab: 'hp', toolId: 'hp__iron-rate-limit-max-pressure' },
    { label: 'Fluid velocity', tab: 'math', toolId: 'math__fluid-velocity-in-a-pipe' },
    { label: 'Open HP calculators', tab: 'hp' }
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
    'Ball sealers divert only if rate, density, and perforation size let the balls seat and later release.'
  ],
  concepts: [
    'Erosion rises quickly once abrasive velocity passes the iron rule of thumb. Large-bore or extra lines keep velocity down on high-rate pads. Zipper and simul-frac layouts add more live iron and more exclusion-zone control.',
    'A single large line can replace several smaller lines only if its ID, rating, and restraints match the rate and pressure. Do not assume a larger OD is a larger ID.',
    'Sour service iron is marked for H2S. Severe acid service, especially hot or poorly inhibited acid, needs acid-rated iron. Standard iron on those jobs is a corrosion and leak risk.',
    'Ball sealers ride the fluid to the perforations that are taking fluid, seat, and send later fluid elsewhere. If rate is too low, heavy balls fall and light balls float.',
    'A ball injector puts sealers into the line against pressure. Flapper-style checks pass balls more easily than some dart checks. Confirm the check valve will pass the ball size.',
    'After the job, balls may float to surface or fall to the rathole. Catch floating balls before they hit the choke. Do not swab through balls that can stick the tools.',
    'Remote valves, restraints, and a walked-down manifold matter more as pads add wells and simultaneous operations.'
  ],
  examples: [
    {
      id: 'iron-s-3in',
      title: 'Velocity on 3" iron at the rule-of-thumb rate',
      scenario: 'A 3.0 in ID line is planned at 18 BPM. Confirm the rule of thumb and the velocity.',
      formula: 'Max BPM ≈ 2 × ID × ID. Velocity from F.ironVel.',
      steps: [
        { label: 'Step 1 — Rule of thumb', detail: '2 × 3.0 × 3.0 = 18 BPM.' },
        { label: 'Step 2 — Velocity', detail: 'F.ironVel(18, 3.0) = 34.31 ft/s.' }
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
        { label: 'Step 2 — Pad', detail: '3 + 3 = 6 lines, unless a larger ID line is used and still stays inside its own limit.' }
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
        { label: 'Step 2 — Compare', detail: '10.00 > 8.60, so the balls sink when flow stops.' }
      ],
      answer: 'Balls are heavier than the fluid and will fall when pumping stops',
    }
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
    }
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
    }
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
          "text": "Worked example, Velocity on 3\" iron at the rule-of-thumb rate. A 3.0 in ID line is planned at 18 BPM. Confirm the rule of thumb and the velocity."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Rule of thumb: 2 × 3.0 × 3.0 = 18 BPM. Step 2 — Velocity: F.ironVel(18, 3.0) = 34.31 ft/s."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 18 BPM on 3.0 in iron is about 34.3 ft/s. If your number disagrees, check the unit on each line before you change the job."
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
          "text": "Trouble sign 1: Washouts concentrated on one well of a zipper pair. A likely cause is that well took more rate than its iron was sized for. The action is rebalance rate or add iron. Do not keep pumping a washed line."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Balls never seat. A likely cause is rate too low, balls too light or too heavy, or perforations washed out. The action is check density, rate, and ball size against the perforation size."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Standard iron on a sour well. A likely cause is the manifold was left from a sweet job. The action is stop and swap to marked sour-service iron before pumping."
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
          "text": "Worked example, Two wells on a simul-frac manifold. A simul-frac pad will pump 80 BPM, split across two wells at the same time. Each 3.0 in ID line is limited to 18 BPM by the iron rule of thumb. How many lines if the rate is split evenly and each well takes 40 BPM?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Lines per well = ceil(well rate ÷ 18). Total lines = twice that count."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Per well: 40 ÷ 18 = 2.22, so 3 lines per well. Step 2 — Pad: 3 + 3 = 6 lines, unless a larger ID line is used and still stays inside its own limit."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 3 lines per well, 6 lines on the pad, at this ID and rate. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Ball density versus fluid density. Ball sealers are 1.20 SG. The carrying fluid is 8.60 lb/gal. Will the balls sink in a static column?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Ball density (lb/gal) = SG × 8.33. Compare with fluid density."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Ball density: 1.20 × 8.33 = 10.00 lb/gal. Step 2 — Compare: 10.00 > 8.60, so the balls sink when flow stops."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: Balls are heavier than the fluid and will fall when pumping stops. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "iron-seasoned-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Simultaneous operations: Zipper and simul-frac pads have more live iron and more people. Exclusion zones, restraints, and radio discipline have to cover every live line."
        },
        {
          "type": "p",
          "text": "Safety check, Balls in the flowback: Catch floating ball sealers before the choke. A ball in a choke or a swab cup is a stuck-tool and pressure problem."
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
      "id": "iron-seasoned-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A manifold call names which well is live, which valves isolate it, and the rate on each line. On the handoff, the next hand hears zipper or simul-frac status and any iron inspection due."
        }
      ]
    },
    {
      "id": "iron-seasoned-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "Remote valves, restraints, and a walked-down manifold matter more as pads add wells and simultaneous operations."
        },
        {
          "type": "p",
          "text": "Erosion rises quickly once abrasive velocity passes the iron rule of thumb. Large-bore or extra lines keep velocity down on high-rate pads. Zipper and simul-frac layouts add more live iron."
        },
        {
          "type": "p",
          "text": "A single large line can replace several smaller lines only if its ID, rating, and restraints match the rate and pressure. Do not assume a larger OD is a larger ID."
        },
        {
          "type": "p",
          "text": "Sour service iron is marked for H2S. Severe acid service needs acid-rated iron. Standard iron on those jobs is a corrosion and leak risk."
        },
        {
          "type": "p",
          "text": "Ball sealers ride the fluid to the perforations that are taking fluid, seat, and send later fluid elsewhere. If rate is too low, heavy balls fall and light balls float."
        },
        {
          "type": "p",
          "text": "A ball injector puts sealers into the line against pressure. Flapper-style checks pass balls more easily than some dart checks. Confirm the check valve will pass the ball size."
        },
        {
          "type": "p",
          "text": "Simul-frac means two wells are pumped at the same time. Zipper alternates stages. The iron, the exclusion zones, and the radio calls are different for those two layouts."
        },
        {
          "type": "p",
          "text": "Eighty barrels a minute split across two wells at the same time is simul-frac, not zipper. Each well’s iron still has to carry its share of the rate without exceeding velocity and rating."
        },
        {
          "type": "p",
          "text": "Limited-entry perforating and ball diversion both try to spread fluid. They do not replace iron that is washed out or a check valve that will not pass the ball."
        },
        {
          "type": "p",
          "text": "On a multi-well pad, a leak or a failed restraint on one well’s iron can stop both wells. The manifold layout has to show which valves isolate which well."
        },
        {
          "type": "p",
          "text": "Simultaneous operations need radio discipline. A valve change on a live well is called before it is made."
        },
        {
          "type": "p",
          "text": "After a high-rate, high-sand stage, inspect turns and swivels before the next well is pumped through the same iron. Wash that was acceptable at the end of one stage can fail the next test."
        },
        {
          "type": "p",
          "text": "The pressure ceiling is still the lowest-rated component, including casing and tree limits. A manifold upgrade does not raise a tree rating."
        },
        {
          "type": "p",
          "text": "Eighteen BPM on 3.0 inch iron is about 34.3 feet per second. The same velocity rule applies as the bore grows, and the rate limit rises with ID squared."
        },
        {
          "type": "p",
          "text": "Zipper and simul-frac layouts add more live iron. Large-bore or extra lines keep velocity down on high-rate pads."
        },
        {
          "type": "p",
          "text": "Do not assume a larger outside diameter is a larger inside diameter."
        },
        {
          "type": "p",
          "text": "Sour service iron is marked for H2S. Severe acid service needs acid-rated iron."
        },
        {
          "type": "p",
          "text": "If ball-sealer rate is too low, heavy balls fall and light balls float."
        },
        {
          "type": "p",
          "text": "Confirm the check valve will pass the ball size. Flapper-style checks pass balls more easily than some dart checks."
        },
        {
          "type": "p",
          "text": "Eighty barrels a minute split across two wells at the same time is simul-frac. Zipper alternates stages."
        },
        {
          "type": "p",
          "text": "Each well’s iron still has to carry its share of the rate without exceeding velocity and rating."
        },
        {
          "type": "p",
          "text": "A leak or a failed restraint on one well’s iron can stop both wells on a multi-well pad."
        },
        {
          "type": "p",
          "text": "A valve change on a live well is called on the radio before it is made."
        },
        {
          "type": "p",
          "text": "Inspect turns and swivels after a high-sand stage before the same iron is used again."
        },
        {
          "type": "p",
          "text": "A manifold upgrade does not raise a tree rating. The lowest-rated component still sets the ceiling."
        },
        {
          "type": "p",
          "text": "Lay out simul-frac iron so each well can be isolated. A shared line with no isolation plan is a shutdown problem."
        },
        {
          "type": "p",
          "text": "Split rate across lines so no line exceeds the velocity rule or the rating."
        },
        {
          "type": "p",
          "text": "Confirm ball size against every check valve in the path before sealers are pumped."
        },
        {
          "type": "p",
          "text": "Low rate can drop heavy balls and float light balls. Diversion needs the design rate."
        },
        {
          "type": "p",
          "text": "Inspect shared iron between wells. Wash from the first well is already in the line for the second."
        },
        {
          "type": "p",
          "text": "Radio every live-valve change. Simultaneous operations fail when two crews move iron without a call."
        },
        {
          "type": "p",
          "text": "A larger OD line still needs its ID, rating, and restraints checked."
        },
        {
          "type": "p",
          "text": "The tree and casing limits still cap the manifold, even after an iron upgrade."
        },
        {
          "type": "p",
          "text": "Give each simul-frac well an isolation plan."
        },
        {
          "type": "p",
          "text": "Split rate so no line exceeds velocity or rating."
        },
        {
          "type": "p",
          "text": "Check every check valve for ball passage before sealers are pumped."
        },
        {
          "type": "p",
          "text": "Hold the design rate so balls can seat."
        },
        {
          "type": "p",
          "text": "Inspect shared iron between wells."
        },
        {
          "type": "p",
          "text": "Call every live-valve change on the radio."
        },
        {
          "type": "p",
          "text": "Check ID, rating, and restraints on a larger line."
        },
        {
          "type": "p",
          "text": "Before simul-frac, write how each well is isolated. A shared line with no isolation plan turns one leak into a two-well shutdown."
        },
        {
          "type": "p",
          "text": "Split the rate so no line exceeds its velocity rule or its pressure rating. The pad rate is not the rate on every joint."
        },
        {
          "type": "p",
          "text": "Before ball sealers are pumped, confirm every check valve in the path will pass that ball size."
        },
        {
          "type": "p",
          "text": "Hold the design rate while balls are pumped. Low rate lets heavy balls fall and light balls float."
        },
        {
          "type": "p",
          "text": "Between wells, inspect shared iron. Wash from the first well is already in the line when the second well starts."
        },
        {
          "type": "p",
          "text": "Call every live-valve change on the radio. Simultaneous operations fail when two crews move iron without a call."
        },
        {
          "type": "p",
          "text": "Before simul-frac, confirm each well can be isolated and that the split rate keeps every line inside velocity and rating."
        },
        {
          "type": "p",
          "text": "After the first well, inspect shared iron before the second well is pumped through it."
        },
        {
          "type": "p",
          "text": "Write ball size and check-valve passage on the diversion plan before sealers are loaded."
        },
        {
          "type": "p",
          "text": "Confirm each simul-frac well can be isolated and that the split rate keeps every line inside velocity and rating."
        },
        {
          "type": "p",
          "text": "Inspect shared iron after the first well, before the second well is pumped through it."
        },
        {
          "type": "p",
          "text": "Write ball size and check-valve passage on the diversion plan before sealers are loaded."
        },
        {
          "type": "p",
          "text": "Simul-frac does not start until each well can be isolated and the split rate keeps every line inside its velocity and pressure limits."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "Zipper and simul-frac pads add more lines. What happens to erosion once abrasive velocity passes the iron rule of thumb?",
      "answer": "Erosion rises quickly. Large-bore or extra lines keep velocity down on high-rate pads."
    },
    {
      "question": "A larger outside diameter is on the rack. Can you assume it has a larger inside diameter?",
      "answer": "No. A single large line can replace smaller lines only if its ID, rating, and restraints match the rate and pressure."
    },
    {
      "question": "When do ball sealers fail to divert?",
      "answer": "If rate is too low, heavy balls fall and light balls float. The balls have to reach the perforations that are taking fluid."
    },
    {
      "question": "What should you confirm before pumping balls through a check valve?",
      "answer": "That the check will pass the ball size. Flapper-style checks pass balls more easily than some dart checks."
    },
    {
      "question": "On a simul-frac pad, what has to cover every live line?",
      "answer": "Exclusion zones, restraints, and radio discipline. One well can be pumping while the other is being rigged."
    },
    {
      "question": "What velocity does 18 BPM on 3.0 inch iron produce?",
      "answer": "About 34.3 ft/s."
    }
  ],
  calculatorLinks: [
    { label: 'Iron rate limit', tab: 'hp', toolId: 'hp__iron-rate-limit-max-pressure' },
    { label: 'Fluid velocity', tab: 'math', toolId: 'math__fluid-velocity-in-a-pipe' },
    { label: 'Open HP calculators', tab: 'hp' }
  ],
  keywords:
    'iron seasoned zipper simul-frac sour acid ball sealer diversion manifold erosion large bore',
};
