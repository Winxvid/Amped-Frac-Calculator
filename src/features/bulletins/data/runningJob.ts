import type { FieldBulletin } from '../types';

export const RUNNING_JOB_GREEN: FieldBulletin = {
  id: 'running-job-green',
  section: 'running-job',
  level: 'green',
  topic: 'running-job',
  sectionLabel: 'Running Job',
  title: 'Running the Job for New Hands',
  subtitle: 'What happens from rig-up to rig-down, and when to stop and call',
  readMinutes: 5,
  accent: '#1f2937',
  accentSoft: '#e5e7eb',
  tldr: [
    'A frac job follows a set order: rig up, prime and flush, pressure test, pump, flush, rig down.',
    'During the pressure test, stay out of the exclusion zone. A leak found on the test is cheaper than a leak found while pumping.',
    'If treating pressure climbs fast or a kickout trips, get clear and call the supervisor. Do not reset a kickout on your own.'
  ],
  concepts: [
    'Before the job, the crew spots equipment, connects iron and hoses, and walks the lines. Missing restraints, mismatched unions, or a closed valve get fixed before anyone pumps.',
    'Prime and flush means filling pumps and lines with clean fluid and pushing air and leftover sand out. Dirty lines can plug perforations or wash a valve.',
    'The pressure test proves the surface iron and wellhead can hold the planned pressure. The test value comes from the job procedure. It stays at or below the lowest-rated piece in the system, including casing and tree limits.',
    'A kickout is an automatic pump shutdown at a set pressure. A pop-off is a relief valve that opens at a set pressure. Both settings come from the job procedure and stay below the lowest-rated component.',
    'During pumping, watch rate, pressure, and density. A sudden pressure climb with falling rate is a screen-out until proven otherwise.',
    'After the stage, the flush pushes the last slurry to the perforations. Then the well is shut in or handed to the next operation per the procedure.',
    'Rig-down starts only after lines are bled to zero and the supervisor releases the iron.'
  ],
  examples: [
    {
      id: 'rj-g-order',
      title: 'Put the job steps in order',
      scenario: 'A new hand is asked what comes first: pressure test, flush the lines, or pump the stage.',
      formula: 'Rig up, then prime and flush, then pressure test, then pump.',
      steps: [
        { label: 'Step 1 — Flush first', detail: 'Lines must be full and clean before the test, or the test can hide a problem.' },
        { label: 'Step 2 — Test before the stage', detail: 'The stage starts only after the test holds and the supervisor clears the pumps.' }
      ],
      answer: 'Flush, then pressure test, then pump the stage',
    },
    {
      id: 'rj-g-kickout',
      title: 'What a kickout trip means',
      scenario: 'During a stage, a pump kicks out and treating pressure is still high. What do you do?',
      formula: 'Get clear, tell the supervisor, and do not reset the kickout until the procedure allows it.',
      steps: [
        { label: 'Step 1 — Clear the area', detail: 'A kickout means pressure reached the shutdown setting. Stay out of the line of fire.' },
        { label: 'Step 2 — Report', detail: 'Tell the pump operator or supervisor. Do not raise the setting to keep pumping.' }
      ],
      answer: 'Clear the area and report the kickout. Do not raise the setting.',
    },
    {
      id: "rj-g-bleed",
      title: "Bleed before rig-down",
      scenario: "The stage is over and a joint needs to come apart. The gauge still shows 200 psi. What has to happen first?",
      formula: "Bleed off and confirm zero before breaking iron.",
      steps: [
        { label: "Step 1 — Bleed", detail: "Open the bleeder and watch the gauge fall." },
        { label: "Step 2 — Confirm", detail: "If pressure stays, stop and call the supervisor. Do not hammer a live union." }
      ],
      answer: "Zero pressure, confirmed, before rig-down",
    }
  ],
  troubleshooting: [
    {
      see: 'A union weeps during the pressure test',
      cause: 'Loose iron, a cut seal, or a mismatched half',
      action: 'Stay clear. The line is bled before anyone hammers a union.',
    },
    {
      see: 'Treating pressure jumps and rate falls',
      cause: 'Possible screen-out or packed perforations',
      action: 'Call the supervisor. Do not chase rate into a rising pressure.',
    },
    {
      see: 'Someone starts rig-down while a gauge still shows pressure',
      cause: 'The line was not bled, or a check valve trapped pressure',
      action: 'Stop the work. Bleed and confirm zero before iron is broken.',
    }
  ],
  safety: [
    {
      tone: 'red',
      title: 'Stay out during the test',
      body: 'The pressure test is when weak iron shows itself. Follow the exclusion zone until the test is over and the supervisor says otherwise.',
    },
    {
      tone: 'amber',
      title: 'Do not change a kickout or pop-off',
      body: 'Those settings protect the weakest piece of iron, casing, or tree. Only the job procedure and the supervisor change them.',
    }
  ],
  sections: [
    {
      "id": "running-job-green-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Before the job, the crew spots equipment, connects iron and hoses, and walks the lines. Missing restraints, mismatched unions, or a closed valve get fixed before anyone pumps."
        }
      ]
    },
    {
      "id": "running-job-green-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Prime and flush means filling pumps and lines with clean fluid and pushing air and leftover sand out. Dirty lines can plug perforations or wash a valve."
        },
        {
          "type": "p",
          "text": "The pressure test proves the surface iron and wellhead can hold the planned pressure. The test value comes from the job procedure. It stays at or below the lowest-rated piece in the system, including casing and tree limits."
        },
        {
          "type": "p",
          "text": "Worked example, Put the job steps in order. A new hand is asked what comes first: pressure test, flush the lines, or pump the stage."
        },
        {
          "type": "p",
          "text": "The relationship used is: Rig up, then prime and flush, then pressure test, then pump."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Flush first: Lines must be full and clean before the test, or the test can hide a problem. Step 2 — Test before the stage: The stage starts only after the test holds and the supervisor clears the pumps."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: Flush, then pressure test, then pump the stage. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "running-job-green-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "A kickout is an automatic pump shutdown at a set pressure. A pop-off is a relief valve that opens at a set pressure. Both settings come from the job procedure and stay below the lowest-rated component."
        },
        {
          "type": "p",
          "text": "During pumping, watch rate, pressure, and density. A sudden pressure climb with falling rate is a screen-out until proven otherwise."
        }
      ]
    },
    {
      "id": "running-job-green-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1: A union weeps during the pressure test. A likely cause is loose iron, a cut seal, or a mismatched half. The action is stay clear. The line is bled before anyone hammers a union."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Treating pressure jumps and rate falls. A likely cause is possible screen-out or packed perforations. The action is call the supervisor. Do not chase rate into a rising pressure."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Someone starts rig-down while a gauge still shows pressure. A likely cause is the line was not bled, or a check valve trapped pressure. The action is stop the work. Bleed and confirm zero before iron is broken."
        },
        {
          "type": "p",
          "text": "After the stage, the flush pushes the last slurry to the perforations. Then the well is shut in or handed to the next operation per the procedure."
        }
      ]
    },
    {
      "id": "running-job-green-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example, What a kickout trip means. During a stage, a pump kicks out and treating pressure is still high. What do you do?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Get clear, tell the supervisor, and do not reset the kickout until the procedure allows it."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Clear the area: A kickout means pressure reached the shutdown setting. Stay out of the line of fire. Step 2 — Report: Tell the pump operator or supervisor. Do not raise the setting to keep pumping."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: Clear the area and report the kickout. Do not raise the setting.. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Bleed before rig-down. The stage is over and a joint needs to come apart. The gauge still shows 200 psi. What has to happen first?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Bleed off and confirm zero before breaking iron."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Bleed: Open the bleeder and watch the gauge fall. Step 2 — Confirm: If pressure stays, stop and call the supervisor. Do not hammer a live union."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: Zero pressure, confirmed, before rig-down. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "running-job-green-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Stay out during the test: The pressure test is when weak iron shows itself. Follow the exclusion zone until the test is over and the supervisor says otherwise."
        },
        {
          "type": "p",
          "text": "Safety check, Do not change a kickout or pop-off: Those settings protect the weakest piece of iron, casing, or tree. Only the job procedure and the supervisor change them."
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
      "id": "running-job-green-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A job call names the step: flush, test, or pumping. On the handoff, the next hand hears test pressure, kickout, pop-off, and whether the iron is still live."
        }
      ]
    },
    {
      "id": "running-job-green-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "Rig-down starts only after lines are bled to zero and the supervisor releases the iron."
        },
        {
          "type": "p",
          "text": "Before the job, the crew spots equipment, connects iron and hoses, and walks the lines. Missing restraints, mismatched unions, or a closed valve get fixed before anyone pumps."
        },
        {
          "type": "p",
          "text": "Prime and flush means filling pumps and lines with clean fluid and pushing air and leftover sand out. Dirty lines can plug perforations or wash a valve."
        },
        {
          "type": "p",
          "text": "The pressure test proves the surface iron and wellhead can hold the planned pressure. The test value comes from the job procedure. It stays at or below the lowest-rated piece in the system."
        },
        {
          "type": "p",
          "text": "A kickout is an automatic pump shutdown at a set pressure. A pop-off is a relief valve that opens at a set pressure. Both settings come from the job procedure and stay below the lowest rating."
        },
        {
          "type": "p",
          "text": "The kickout stays below the pop-off so the pumps stop before the relief valve opens, unless the procedure sets a different tested order."
        },
        {
          "type": "p",
          "text": "During pumping, watch rate, pressure, and density. A sudden pressure climb with falling rate is a screen-out until proven otherwise."
        },
        {
          "type": "p",
          "text": "Stay out during the test. The pressure test is when weak iron shows itself. Follow the exclusion zone until the test is over and the supervisor says otherwise."
        },
        {
          "type": "p",
          "text": "The job order is flush, then pressure test, then pump the stage. Skipping the flush leaves air and debris in the iron."
        },
        {
          "type": "p",
          "text": "A radio call names the step, the pressure, and the rate. “Looks good” is not a test result."
        },
        {
          "type": "p",
          "text": "If a leak shows up on the test, the line is bled under the procedure before anyone touches it. Do not tighten a live union."
        },
        {
          "type": "p",
          "text": "Sand starts only when the pad and the procedure say so. The pad carries no proppant."
        },
        {
          "type": "p",
          "text": "If pressure climbs fast, get out of the iron and call it. A screen-out is a pressure event."
        },
        {
          "type": "p",
          "text": "Know who is the treater, who is on the pumps, and who can stop the job. A green hand stops and calls. The shutdown steps belong to the procedure."
        },
        {
          "type": "p",
          "text": "After the stage, the well and the iron stay under the procedure until they are bled. Rig-down does not start on a live gauge."
        },
        {
          "type": "p",
          "text": "Write the test pressure, the kickout, the pop-off, and any shutdown. The next stage starts from those numbers."
        },
        {
          "type": "p",
          "text": "Zipper and simul-frac pads have more than one well. Know which well is live before you walk the pad."
        },
        {
          "type": "p",
          "text": "The green-hand order is flush, then pressure test, then pump the stage."
        },
        {
          "type": "p",
          "text": "Missing restraints, mismatched unions, or a closed valve get fixed before anyone pumps."
        },
        {
          "type": "p",
          "text": "Dirty lines can plug perforations or wash a valve. Flush until the lines are clean."
        },
        {
          "type": "p",
          "text": "The test value comes from the job procedure and stays at or below the lowest-rated piece."
        },
        {
          "type": "p",
          "text": "A kickout stops the pumps. A pop-off opens and dumps pressure. The kickout stays below the pop-off."
        },
        {
          "type": "p",
          "text": "A sudden pressure climb with falling rate is a screen-out until proven otherwise."
        },
        {
          "type": "p",
          "text": "Stay out of the exclusion zone during the test."
        },
        {
          "type": "p",
          "text": "Do not tighten a live union. Bleed the line under the procedure first."
        },
        {
          "type": "p",
          "text": "The pad carries no proppant."
        },
        {
          "type": "p",
          "text": "If pressure climbs fast, get out of the iron and call it."
        },
        {
          "type": "p",
          "text": "Rig-down does not start on a live gauge."
        },
        {
          "type": "p",
          "text": "Know which well is live before you walk a zipper or simul-frac pad."
        },
        {
          "type": "p",
          "text": "Walk the lines before the flush. Fix mismatches and missing restraints first."
        },
        {
          "type": "p",
          "text": "Flush before the test. Air and leftover sand do not belong in the test or the stage."
        },
        {
          "type": "p",
          "text": "Test only to the procedure pressure, and never above the lowest rating."
        },
        {
          "type": "p",
          "text": "Know the kickout and the pop-off. The kickout is set below the pop-off."
        },
        {
          "type": "p",
          "text": "Stay out of the exclusion zone during the test."
        },
        {
          "type": "p",
          "text": "Call pressure, rate, and density with units during the stage."
        },
        {
          "type": "p",
          "text": "A fast pressure climb is a screen-out until proven otherwise. Get clear and call it."
        },
        {
          "type": "p",
          "text": "Do not start rig-down on a live gauge."
        },
        {
          "type": "p",
          "text": "Walk the lines before the flush."
        },
        {
          "type": "p",
          "text": "Flush before the pressure test."
        },
        {
          "type": "p",
          "text": "Test only to the procedure pressure."
        },
        {
          "type": "p",
          "text": "Keep the kickout below the pop-off."
        },
        {
          "type": "p",
          "text": "Stay out of the exclusion zone during the test."
        },
        {
          "type": "p",
          "text": "Call pressure, rate, and density with units."
        },
        {
          "type": "p",
          "text": "Get clear and call a fast pressure climb."
        },
        {
          "type": "p",
          "text": "Do not rig down on a live gauge."
        },
        {
          "type": "p",
          "text": "Before the flush, walk the lines and fix mismatches, missing restraints, and closed valves. The job does not start on a line that failed the walk."
        },
        {
          "type": "p",
          "text": "Flush before the pressure test. Air and leftover sand do not belong in the test or in the perforations."
        },
        {
          "type": "p",
          "text": "Test only to the pressure in the procedure, and never above the lowest-rated piece in the system."
        },
        {
          "type": "p",
          "text": "Know the kickout and the pop-off before the stage. The kickout is set below the pop-off, and both stay below the lowest rating."
        },
        {
          "type": "p",
          "text": "During the stage, call pressure, rate, and density with units. A fast pressure climb is a screen-out until proven otherwise."
        },
        {
          "type": "p",
          "text": "Stay out of the exclusion zone during the test and during a rapid pressure climb."
        },
        {
          "type": "p",
          "text": "Do not start rig-down while a gauge still shows pressure. The procedure says when the iron is safe."
        },
        {
          "type": "p",
          "text": "Before the flush, finish the line walk and fix anything that failed it."
        },
        {
          "type": "p",
          "text": "Test only to the procedure pressure and stay out of the exclusion zone."
        },
        {
          "type": "p",
          "text": "During the stage, call a fast pressure climb and get clear of the iron."
        },
        {
          "type": "p",
          "text": "Do not rig down until the procedure says the line is bled."
        },
        {
          "type": "p",
          "text": "Finish the line walk and fix anything that failed it before the flush."
        },
        {
          "type": "p",
          "text": "Test only to the procedure pressure, and stay out of the exclusion zone during the test."
        },
        {
          "type": "p",
          "text": "Call a fast pressure climb and get clear of the iron."
        },
        {
          "type": "p",
          "text": "Do not rig down until the procedure says the line is bled."
        },
        {
          "type": "p",
          "text": "Finish the line walk before the flush, test only to the procedure pressure, and stay out of the exclusion zone while the iron is under test."
        },
        {
          "type": "p",
          "text": "A fast pressure climb is called immediately. Rig-down waits until the procedure says the line is bled."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "What gets fixed on the walk-around before anyone pumps?",
      "answer": "Missing restraints, mismatched unions, or a closed valve. The crew spots equipment, connects iron and hoses, and walks the lines first."
    },
    {
      "question": "Why prime and flush before the pressure test and the stage?",
      "answer": "To fill pumps and lines with clean fluid and push air and leftover sand out. Dirty lines can plug perforations or wash a valve."
    },
    {
      "question": "Where does the pressure-test value come from, and what ceiling can it not exceed?",
      "answer": "The job procedure. It stays at or below the lowest-rated piece in the system."
    },
    {
      "question": "What is the difference between a kickout and a pop-off?",
      "answer": "A kickout is an automatic pump shutdown at a set pressure. A pop-off is a relief valve that opens at a set pressure. Both stay below the lowest rating, and the kickout stays below the pop-off."
    },
    {
      "question": "Where do you stand during the pressure test?",
      "answer": "Out of the exclusion zone until the test is over and the supervisor says otherwise. The test is when weak iron shows itself."
    },
    {
      "question": "What order does the green-hand example put flush, pressure test, and pumping the stage?",
      "answer": "Flush, then pressure test, then pump the stage."
    }
  ],
  calculatorLinks: [
    { label: 'Open HP calculators', tab: 'hp' },
    { label: 'Open Wellbore calculators', tab: 'wellbore' }
  ],
  keywords: 'running job green hat rig up flush pressure test kickout pop-off screenout rig down',
};

export const RUNNING_JOB_EXPERIENCED: FieldBulletin = {
  id: 'running-job-experienced',
  section: 'running-job',
  level: 'experienced',
  topic: 'running-job',
  sectionLabel: 'Running Job',
  title: 'Executing the Frac Job',
  subtitle: 'Pre-job checks, prime and flush, pressure test, pumping, flush, and post-job review',
  readMinutes: 6,
  accent: '#1f2937',
  accentSoft: '#e5e7eb',
  tldr: [
    'Walk the iron, confirm valve positions, and flush until returns are clean before the pressure test.',
    'Test pressure, kickouts, and pop-offs all stay at or below the lowest-rated component. The job procedure sets the numbers.',
    'A screen-out is a shutdown event. Stop sand and shut down in the order the job procedure gives.'
  ],
  concepts: [
    'Pre-job: confirm the procedure, fluid, sand, and chemical on location match the design. Check radios, gauges, and the data van before the safety meeting ends.',
    'Rig-up: match union figures, restrain treating iron, and keep suction hoses short and flooded. A long unsupported span is a whip hazard.',
    'Prime and flush: fill the pumps, displace air, and flush treating lines until returns are free of sand and debris. Record the flush on the job log.',
    'Pressure test: bring the system to the test pressure in the procedure and hold it. Watch for leaks. Do not test above the lowest-rated component, including the casing and tree limits named on the procedure.',
    'Kickouts and pop-offs: set and function-test them before the stage. A kickout stops the pumps. A pop-off opens and dumps pressure. Both must trip below the lowest rating.',
    'Pumping: follow the rate and sand schedule. Call out rate, pressure, and density changes. If pressure climbs and rate falls, stop the sand and follow the screen-out procedure.',
    'Flush: pump the designed flush volume so sand does not sit in the casing. Then shut in or move to the next stage as directed.',
    'Post-job: bleed off, rig down only after zero pressure, and review what the charts showed against the design.'
  ],
  examples: [
    {
      id: 'rj-e-limit',
      title: 'Lowest-rated component sets the ceiling',
      scenario:
        'The procedure lists a 9,200 psi treating line, a 10,000 psi wellhead, and a casing limit of 8,600 psi. What is the highest pressure any test, kickout, or pop-off may use?',
      formula: 'Ceiling = the lowest rating among iron, wellhead, casing, and tree.',
      steps: [
        { label: 'Step 1 — Compare', detail: '8,600 psi is lower than 9,200 and 10,000.' },
        { label: 'Step 2 — Apply', detail: 'No test or relief setting may exceed 8,600 psi. The procedure may set a lower value.' }
      ],
      answer: '8,600 psi is the ceiling; the job procedure may set the working values lower',
    },
    {
      id: 'rj-e-flush',
      title: 'Flush volume from casing capacity',
      scenario:
        'Casing capacity to the top perforation is 186 bbl. Surface iron holds 8 bbl. The procedure calls for flush to the top perforation with no overflush. Find flush volume.',
      formula: 'Flush = casing capacity + surface iron',
      steps: [
        { label: 'Step 1 — Add', detail: '186 + 8 = 194 bbl.' },
        { label: 'Step 2 — Confirm', detail: 'Use the tally if the ticket disagrees. Do not invent a capacity.' }
      ],
      answer: '194 bbl flush',
    },
    {
      id: 'rj-e-hhp',
      title: 'HHP check before the stage',
      scenario: 'The stage plan is 78 BPM at 8,900 psi. Find required hydraulic horsepower with the app constant.',
      formula: 'HHP = BPM × psi ÷ 40.8',
      steps: [
        { label: 'Step 1 — Multiply', detail: '78 × 8,900 = 694,200.' },
        { label: 'Step 2 — Divide', detail: '694,200 ÷ 40.8 = 17,014.7 HHP.' }
      ],
      answer: 'About 17,015 HHP',
    }
  ],
  troubleshooting: [
    {
      see: 'Pressure will not hold on the test',
      cause: 'A leak, an open valve, or a check valve passing',
      action: 'Bleed off, find the leak, and retest. Do not start the stage on a failed test.',
    },
    {
      see: 'Pop-off opens below the planned treating pressure',
      cause: 'Setting too low, a weak spring, or treating pressure higher than planned',
      action: 'Shut down. Reset only to the procedure value, and only after the cause is known.',
    },
    {
      see: 'Flush ends and casing still shows sand on the densometer trend',
      cause: 'Short flush, wrong capacity, or sand left above the perforations',
      action: 'Stop and call the treater. Do not guess an extra flush.',
    }
  ],
  safety: [
    {
      tone: 'red',
      title: 'Test and relief settings',
      body: 'Pressure test, kickout, and pop-off values all stay at or below the lowest-rated component, including casing and tree limits. The job procedure sets the actual numbers.',
    },
    {
      tone: 'amber',
      title: 'Pickle and acid returns',
      body: 'If the job includes a pickle or acid spearhead, treat returns as live acid. Follow the SDS, PPE, and flush plan.',
    }
  ],
  sections: [
    {
      "id": "running-job-experienced-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Pre-job: confirm the procedure, fluid, sand, and chemical on location match the design. Check radios, gauges, and the data van before the safety meeting ends."
        },
        {
          "type": "p",
          "text": "A pressure change during the stage can come from rate, density, sand, or the fracture. Say which of those just changed when you call the pressure. A number with no context is hard to use."
        }
      ]
    },
    {
      "id": "running-job-experienced-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Rig-up: match union figures, restrain treating iron, and keep suction hoses short and flooded. A long unsupported span is a whip hazard."
        },
        {
          "type": "p",
          "text": "Prime and flush: fill the pumps, displace air, and flush treating lines until returns are free of sand and debris. Record the flush on the job log."
        },
        {
          "type": "p",
          "text": "Worked example, Lowest-rated component sets the ceiling. The procedure lists a 9,200 psi treating line, a 10,000 psi wellhead, and a casing limit of 8,600 psi. What is the highest pressure any test, kickout, or pop-off may use?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Ceiling = the lowest rating among iron, wellhead, casing, and tree."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Compare: 8,600 psi is lower than 9,200 and 10,000. Step 2 — Apply: No test or relief setting may exceed 8,600 psi. The procedure may set a lower value."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 8,600 psi is the ceiling; the job procedure may set the working values lower. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "running-job-experienced-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Pressure test: bring the system to the test pressure in the procedure and hold it. Watch for leaks. Do not test above the lowest-rated component, including the casing and tree limits named on the procedure."
        },
        {
          "type": "p",
          "text": "Kickouts and pop-offs: set and function-test them before the stage. A kickout stops the pumps. A pop-off opens and dumps pressure. Both must trip below the lowest rating."
        }
      ]
    },
    {
      "id": "running-job-experienced-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1: Pressure will not hold on the test. A likely cause is a leak, an open valve, or a check valve passing. The action is bleed off, find the leak, and retest. Do not start the stage on a failed test."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Pop-off opens below the planned treating pressure. A likely cause is setting too low, a weak spring, or treating pressure higher than planned. The action is shut down. Reset only to the procedure value, and only after the cause is known."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Flush ends and casing still shows sand on the densometer trend. A likely cause is short flush, wrong capacity, or sand left above the perforations. The action is stop and call the treater. Do not guess an extra flush."
        },
        {
          "type": "p",
          "text": "Pumping: follow the rate and sand schedule. Call out rate, pressure, and density changes. If pressure climbs and rate falls, stop the sand and follow the screen-out procedure."
        }
      ]
    },
    {
      "id": "running-job-experienced-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example, Flush volume from casing capacity. Casing capacity to the top perforation is 186 bbl. Surface iron holds 8 bbl. The procedure calls for flush to the top perforation with no overflush. Find flush volume."
        },
        {
          "type": "p",
          "text": "The relationship used is: Flush = casing capacity + surface iron"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Add: 186 + 8 = 194 bbl. Step 2 — Confirm: Use the tally if the ticket disagrees. Do not invent a capacity."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 194 bbl flush. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, HHP check before the stage. The stage plan is 78 BPM at 8,900 psi. Find required hydraulic horsepower with the app constant."
        },
        {
          "type": "p",
          "text": "The relationship used is: HHP = BPM × psi ÷ 40.8"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Multiply: 78 × 8,900 = 694,200. Step 2 — Divide: 694,200 ÷ 40.8 = 17,014.7 HHP."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: About 17,015 HHP. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "running-job-experienced-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Test and relief settings: Pressure test, kickout, and pop-off values all stay at or below the lowest-rated component, including casing and tree limits. The job procedure sets the actual numbers."
        },
        {
          "type": "p",
          "text": "Safety check, Pickle and acid returns: If the job includes a pickle or acid spearhead, treat returns as live acid. Follow the SDS, PPE, and flush plan."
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
      "id": "running-job-experienced-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "An execution call names rate, pressure, density, and the lowest rating. On the handoff, the next hand hears any shutdown and whether sand was stopped."
        }
      ]
    },
    {
      "id": "running-job-experienced-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "Flush: pump the designed flush volume so sand does not sit in the casing. Then shut in or move to the next stage as directed."
        },
        {
          "type": "p",
          "text": "Post-job: bleed off, rig down only after zero pressure, and review what the charts showed against the design."
        },
        {
          "type": "p",
          "text": "Pre-job: confirm the procedure, fluid, sand, and chemical on location match the design. Check radios, gauges, and the data van before the safety meeting ends."
        },
        {
          "type": "p",
          "text": "Rig-up: match union figures, restrain treating iron, and keep suction hoses short and flooded. A long unsupported span is a whip hazard."
        },
        {
          "type": "p",
          "text": "Prime and flush: fill the pumps, displace air, and flush treating lines until returns are free of sand and debris. Record the flush on the job log."
        },
        {
          "type": "p",
          "text": "Pressure test: bring the system to the test pressure in the procedure and hold it. Watch for leaks. Do not test above the lowest-rated component, including the casing and tree limits."
        },
        {
          "type": "p",
          "text": "Kickouts and pop-offs: set and function-test them before the stage. A kickout stops the pumps. A pop-off opens and dumps pressure. Both must trip below the lowest rating."
        },
        {
          "type": "p",
          "text": "The kickout is set below the pop-off. If the relief valve opens first, stop and check the settings."
        },
        {
          "type": "p",
          "text": "If unions are rated 10,000 psi, the tree 9,200, and the casing 8,600, the ceiling is 8,600 psi. The procedure may set the working values lower."
        },
        {
          "type": "p",
          "text": "A screen-out shows up as rising pressure and falling rate after sand is in the formation. Stop sand and shut down per the procedure."
        },
        {
          "type": "p",
          "text": "Do not keep pumping into a packed fracture to “finish the sand.” That raises pressure and can pack the casing."
        },
        {
          "type": "p",
          "text": "On a zipper pad, one well can be pumping while the other is being plugged or perforated. Exclusion zones cover both wells."
        },
        {
          "type": "p",
          "text": "Watch density when sand starts and when the ramp changes. A density miss is a sand or fluid problem, not a reason to ignore pressure."
        },
        {
          "type": "p",
          "text": "After the stage, compare design rate, pressure, sand, and chemical with what was actually pumped. The review is part of the job, not paperwork for later."
        },
        {
          "type": "p",
          "text": "If unions are 10,000 psi, the tree is 9,200, and the casing is 8,600, the ceiling is 8,600 psi. The procedure may set working values lower."
        },
        {
          "type": "p",
          "text": "Confirm that fluid, sand, and chemical on location match the design before the safety meeting ends."
        },
        {
          "type": "p",
          "text": "Match union figures, restrain treating iron, and keep suction hoses short and flooded."
        },
        {
          "type": "p",
          "text": "Do not test above the lowest-rated component, including casing and tree limits."
        },
        {
          "type": "p",
          "text": "Function-test kickouts and pop-offs before the stage. Both must trip below the lowest rating."
        },
        {
          "type": "p",
          "text": "If the relief valve opens before the kickout, stop and check the settings."
        },
        {
          "type": "p",
          "text": "Stop sand and shut down per the procedure on a screen-out. Do not keep pumping to finish the sand."
        },
        {
          "type": "p",
          "text": "On a zipper pad, exclusion zones cover both wells."
        },
        {
          "type": "p",
          "text": "Watch density when sand starts and when the ramp changes."
        },
        {
          "type": "p",
          "text": "Compare design rate, pressure, sand, and chemical with what was actually pumped."
        },
        {
          "type": "p",
          "text": "A long unsupported iron span is a whip hazard."
        },
        {
          "type": "p",
          "text": "Record the flush on the job log."
        },
        {
          "type": "p",
          "text": "Match the on-location fluid, sand, and chemical to the design before the meeting ends."
        },
        {
          "type": "p",
          "text": "Restrain iron and keep suction flooded during rig-up."
        },
        {
          "type": "p",
          "text": "Hold the test pressure and watch for leaks. Do not exceed the lowest rating."
        },
        {
          "type": "p",
          "text": "Function-test the kickout and the pop-off before the stage."
        },
        {
          "type": "p",
          "text": "If the pop-off opens first, stop and check the settings."
        },
        {
          "type": "p",
          "text": "On a screen-out, stop sand and shut down per the procedure."
        },
        {
          "type": "p",
          "text": "Cover both wells with the exclusion zone on a zipper pad."
        },
        {
          "type": "p",
          "text": "Review actual rate, pressure, sand, and chemical against the design after the stage."
        },
        {
          "type": "p",
          "text": "The casing or tree can be the lowest rating even when the iron is stronger."
        },
        {
          "type": "p",
          "text": "Match fluid, sand, and chemical to the design before the meeting ends."
        },
        {
          "type": "p",
          "text": "Restrain iron and keep suction flooded."
        },
        {
          "type": "p",
          "text": "Hold the test and watch for leaks."
        },
        {
          "type": "p",
          "text": "Function-test kickout and pop-off before the stage."
        },
        {
          "type": "p",
          "text": "Stop and check settings if the pop-off opens first."
        },
        {
          "type": "p",
          "text": "Stop sand and shut down on a screen-out."
        },
        {
          "type": "p",
          "text": "Cover both wells on a zipper pad."
        },
        {
          "type": "p",
          "text": "Review actual rate, pressure, sand, and chemical after the stage."
        },
        {
          "type": "p",
          "text": "Use the casing or tree limit if it is lower than the iron."
        },
        {
          "type": "p",
          "text": "Before the safety meeting ends, confirm fluid, sand, chemical, radios, and gauges match the design and the procedure."
        },
        {
          "type": "p",
          "text": "During rig-up, match union figures, restrain iron, and keep suction hoses short and flooded."
        },
        {
          "type": "p",
          "text": "Hold the test pressure and watch for leaks. Do not test above the lowest rating, including casing and tree limits."
        },
        {
          "type": "p",
          "text": "Function-test the kickout and the pop-off before the stage. If the pop-off opens first, stop and check the settings."
        },
        {
          "type": "p",
          "text": "On a screen-out, stop sand and shut down per the procedure. Do not keep pumping to finish the sand."
        },
        {
          "type": "p",
          "text": "On a zipper pad, keep the exclusion zone over both wells. One well can be pumping while the other is being worked."
        },
        {
          "type": "p",
          "text": "After the stage, compare actual rate, pressure, sand, and chemical with the design while the log is still open."
        },
        {
          "type": "p",
          "text": "Before the meeting ends, confirm the design materials and the gauges are ready."
        },
        {
          "type": "p",
          "text": "Function-test kickout and pop-off before the stage starts."
        },
        {
          "type": "p",
          "text": "On a screen-out, stop sand and shut down per the procedure."
        },
        {
          "type": "p",
          "text": "After the stage, compare actual rate, pressure, sand, and chemical with the design."
        },
        {
          "type": "p",
          "text": "On a zipper pad, keep both wells inside the exclusion-zone plan."
        },
        {
          "type": "p",
          "text": "Confirm design materials and gauges are ready before the meeting ends."
        },
        {
          "type": "p",
          "text": "Function-test the kickout and the pop-off before the stage starts."
        },
        {
          "type": "p",
          "text": "Stop sand and shut down per the procedure on a screen-out."
        },
        {
          "type": "p",
          "text": "Compare actual rate, pressure, sand, and chemical with the design after the stage."
        },
        {
          "type": "p",
          "text": "Keep both wells inside the exclusion-zone plan on a zipper pad."
        },
        {
          "type": "p",
          "text": "Function-test the kickout and the pop-off before the stage. On a screen-out, stop sand and shut down per the procedure."
        },
        {
          "type": "p",
          "text": "After the stage, compare actual rate, pressure, sand, and chemical with the design, and keep both wells inside the exclusion zone on a zipper pad."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "What has to match the design before the safety meeting ends?",
      "answer": "The procedure, fluid, sand, and chemical on location. Check radios, gauges, and the data van as well."
    },
    {
      "question": "A treating-iron span is long and unsupported. What is the hazard?",
      "answer": "Whip. Restrain treating iron, match union figures, and keep suction hoses short and flooded."
    },
    {
      "question": "The procedure test pressure is above the casing or tree limit. Do you test to the procedure number anyway?",
      "answer": "No. Do not test above the lowest-rated component, including the casing and tree limit."
    },
    {
      "question": "When do kickouts and pop-offs get set and function-tested?",
      "answer": "Before the stage. A kickout stops the pumps. A pop-off opens and dumps pressure. Both must trip below the lowest rating."
    },
    {
      "question": "Pressure climbs and rate falls after sand is in the formation. What is the first shutdown action?",
      "answer": "Treat it as a screen-out. Stop sand and shut down per the procedure. Stay out of the iron."
    },
    {
      "question": "Unions are rated 10,000 psi, the tree 9,200, and the casing 8,600. What is the ceiling?",
      "answer": "8,600 psi. The job procedure may set the working values lower."
    }
  ],
  calculatorLinks: [
    { label: 'Stage energy / HHP', tab: 'hp', toolId: 'hp__stage-energy-analysis' },
    { label: 'Wellbore capacity', tab: 'wellbore', toolId: 'wellbore__wellbore-capacity-multi-section' },
    { label: 'Open HP calculators', tab: 'hp' }
  ],
  keywords: 'running job experienced pressure test kickout pop-off flush screenout rig up post job',
};

export const RUNNING_JOB_SEASONED: FieldBulletin = {
  id: 'running-job-seasoned',
  section: 'running-job',
  level: 'seasoned',
  topic: 'running-job',
  sectionLabel: 'Running Job',
  title: 'Job Control, Shutdowns, and Review',
  subtitle: 'Kickout and pop-off logic, screen-out response, zipper timing, and the post-job chart',
  readMinutes: 7,
  accent: '#1f2937',
  accentSoft: '#e5e7eb',
  tldr: [
    'Kickouts, pop-offs, and the pressure test share one ceiling: the lowest-rated component, including casing and tree limits.',
    'A screen-out response is stop sand, follow the shutdown, and protect the well from a packed casing.',
    'The post-job review compares rate, pressure, sand, and flush against the design before the next stage.'
  ],
  concepts: [
    'The pressure test proves the system before sand is in the line. The test pressure is at least the maximum expected treating pressure and never above the lowest-rated component. The job procedure sets the exact value.',
    'An electronic kickout shuts pumps down at a set surface pressure. A pop-off opens a relief path. Both are backups, not operating targets. Function-test them before the stage.',
    'If a pop-off is set above the kickout, the kickout should stop the pumps first. If the pop-off opens first, something is wrong with the shutdown or the setting. Stop and check.',
    'Screen-out signs: treating pressure rises while rate falls, sand reaches the perforations and bridges, or the well packs off. Stop sand, follow the SOP, and do not keep pumping into a rising pressure.',
    'On a zipper or simul-frac pad, one well can be pumping while the other is being plugged or perforated. Exclusion zones and radio calls have to cover both wells.',
    'A step-rate or mini-frac, when the procedure calls for one, is a diagnostic pump, not the main stage. Watch the chart and hand the numbers to the treater. Do not reinterpret closure on the fly.',
    'After the job, compare design versus actual sand, fluid, flush, and pressures. A short flush or a missed sand cut is easier to fix before the next stage than after the well is flowed back.'
  ],
  examples: [
    {
      id: 'rj-s-settings',
      title: 'Order of test, kickout, and pop-off',
      scenario:
        'Lowest-rated component is 9,000 psi. The procedure sets kickouts at 8,300 psi, pop-offs at 8,600 psi, and the pressure test at 8,800 psi. Do these settings respect the ceiling?',
      formula: 'Test, kickout, and pop-off must each be ≤ lowest-rated component.',
      steps: [
        { label: 'Step 1 — Compare each setting', detail: '8,300, 8,600, and 8,800 are all below 9,000, and each step is higher than the one before it.' },
        { label: 'Step 2 — Check the order', detail: 'Kickout is below pop-off, so the pumps should shut down before the relief opens, if both are set and working.' }
      ],
      answer: 'Yes. Kickout 8,300, pop-off 8,600, test 8,800, lowest rating 9,000.',
    },
    {
      id: 'rj-s-hydro',
      title: 'Surface pressure versus bottom-hole pressure',
      scenario:
        'Bottom-hole treating pressure is 7,400 psi. Fluid density is 8.60 lb/gal at 8,400 ft TVD. Friction is 1,180 psi. Find hydrostatic head and expected surface treating pressure. Use the app constant 0.05195.',
      formula: 'Hydrostatic = density × TVD × 0.05195. Surface = BHTP − hydrostatic + friction.',
      steps: [
        { label: 'Step 1 — Hydrostatic', detail: '8.60 × 8,400 × 0.05195 = 3,752.868 psi.' },
        { label: 'Step 2 — Surface pressure', detail: '7,400 − 3,752.868 + 1,180 = 4,827.132 psi.' }
      ],
      answer: 'About 3,753 psi hydrostatic; about 4,827 psi surface treating pressure',
    },
    {
      id: 'rj-s-isip',
      title: 'ISIP right after shutdown',
      scenario:
        'Pumps stop at the end of the flush. Surface pressure falls quickly, then levels. The first stable reading after the pumps stop is 2,350 psi. What is that reading called, and what do you do with it?',
      formula: 'ISIP is the surface pressure right after shut-in, after friction has died.',
      steps: [
        { label: 'Step 1 — Name it', detail: 'The 2,350 psi reading is the instantaneous shut-in pressure.' },
        { label: 'Step 2 — Use it', detail: 'Record it. Do not bleed it off just to make the chart look quiet. The treater uses it with hydrostatic head.' }
      ],
      answer: 'ISIP is 2,350 psi; record it and leave the well as the procedure directs',
    }
  ],
  troubleshooting: [
    {
      see: 'Pop-off opens while pumps are still running',
      cause: 'Kickout failed, kickout set too high, or pop-off set too low',
      action: 'Shut down. Do not keep pumping against an open relief. Recheck settings against the procedure.',
    },
    {
      see: 'Offset well pressure jumps during the stage',
      cause: 'Possible frac hit or pressure communication',
      action: 'Tell the treater. Follow the pad procedure for rate, diverter, or shutdown.',
    },
    {
      see: 'Chart shows sand still rising when flush starts',
      cause: 'Late sand cut or a blender lag',
      action: 'Confirm the flush volume with the treater before calling the stage complete.',
    }
  ],
  safety: [
    {
      tone: 'red',
      title: 'Screen-out shutdown',
      body: 'Stay out of the iron during a rapid pressure climb. Follow the shutdown steps. Do not hammer a pressurized union to clear a packed line.',
    },
    {
      tone: 'amber',
      title: 'Simultaneous operations',
      body: 'Zipper and simul-frac pads have more than one live well. Exclusion zones apply to every live line, not only the well being pumped.',
    }
  ],
  sections: [
    {
      "id": "running-job-seasoned-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "The pressure test proves the system before sand is in the line. The test pressure is at least the maximum expected treating pressure and never above the lowest-rated component. The job procedure sets the exact value."
        },
        {
          "type": "p",
          "text": "Surface pressure alone does not say what the fracture is doing. Density changes hydrostatic head, rate changes friction, and sand changes both. The useful comparison is the trend after those effects are accounted for. The crew calls the changes as they happen."
        }
      ]
    },
    {
      "id": "running-job-seasoned-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "An electronic kickout shuts pumps down at a set surface pressure. A pop-off opens a relief path. Both are backups, not operating targets. Function-test them before the stage."
        },
        {
          "type": "p",
          "text": "If a pop-off is set above the kickout, the kickout should stop the pumps first. If the pop-off opens first, something is wrong with the shutdown or the setting. Stop and check."
        },
        {
          "type": "p",
          "text": "Worked example, Order of test, kickout, and pop-off. Lowest-rated component is 9,000 psi. The procedure sets kickouts at 8,300 psi, pop-offs at 8,600 psi, and the pressure test at 8,800 psi. Do these settings respect the ceiling?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Test, kickout, and pop-off must each be ≤ lowest-rated component."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Compare each setting: 8,300, 8,600, and 8,800 are all below 9,000, and each step is higher than the one before it. Step 2 — Check the order: Kickout is below pop-off, so the pumps should shut down before the relief opens, if both are set and working."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: Yes. Kickout 8,300, pop-off 8,600, test 8,800, lowest rating 9,000.. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "If net pressure is being watched and it flattens while rate and density are steady, say so. That can be height growth. If it turns up steeply while sand is in the fracture, say so. That can be packing. Do not wait for the kickout to make the call."
        }
      ]
    },
    {
      "id": "running-job-seasoned-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Screen-out signs: treating pressure rises while rate falls, sand reaches the perforations and bridges, or the well packs off. Stop sand, follow the SOP, and do not keep pumping into a rising pressure."
        },
        {
          "type": "p",
          "text": "On a zipper or simul-frac pad, one well can be pumping while the other is being plugged or perforated. Exclusion zones and radio calls have to cover both wells."
        },
        {
          "type": "p",
          "text": "The pad, the sand ramp, and the flush are one schedule. Starting sand early, or cutting the flush short, changes propped width even if the total pounds match the design."
        }
      ]
    },
    {
      "id": "running-job-seasoned-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1: Pop-off opens while pumps are still running. A likely cause is kickout failed, kickout set too high, or pop-off set too low. The action is shut down. Do not keep pumping against an open relief. Recheck settings against the procedure."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Offset well pressure jumps during the stage. A likely cause is possible frac hit or pressure communication. The action is tell the treater. Follow the pad procedure for rate, diverter, or shutdown."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Chart shows sand still rising when flush starts. A likely cause is late sand cut or a blender lag. The action is confirm the flush volume with the treater before calling the stage complete."
        },
        {
          "type": "p",
          "text": "A step-rate or mini-frac, when the procedure calls for one, is a diagnostic pump, not the main stage. Watch the chart and hand the numbers to the treater. Do not reinterpret closure on the fly."
        },
        {
          "type": "p",
          "text": "Kickout stays below the pop-off, the pop-off stays below the tested pressure, and the tested pressure stays at or below the lowest-rated component. One example set is 8,300 psi kickout, 8,600 psi pop-off, 8,800 psi test, and 9,000 psi lowest rating. The job procedure sets the actual values."
        }
      ]
    },
    {
      "id": "running-job-seasoned-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example, Surface pressure versus bottom-hole pressure. Bottom-hole treating pressure is 7,400 psi. Fluid density is 8.60 lb/gal at 8,400 ft TVD. Friction is 1,180 psi. Find hydrostatic head and expected surface treating pressure. Use the app constant 0.05195."
        },
        {
          "type": "p",
          "text": "The relationship used is: Hydrostatic = density × TVD × 0.05195. Surface = BHTP − hydrostatic + friction."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Hydrostatic: 8.60 × 8,400 × 0.05195 = 3,752.868 psi. Step 2 — Surface pressure: 7,400 − 3,752.868 + 1,180 = 4,827.132 psi."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: About 3,753 psi hydrostatic; about 4,827 psi surface treating pressure. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, ISIP right after shutdown. Pumps stop at the end of the flush. Surface pressure falls quickly, then levels. The first stable reading after the pumps stop is 2,350 psi. What is that reading called, and what do you do with it?"
        },
        {
          "type": "p",
          "text": "The relationship used is: ISIP is the surface pressure right after shut-in, after friction has died."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Name it: The 2,350 psi reading is the instantaneous shut-in pressure. Step 2 — Use it: Record it. Do not bleed it off just to make the chart look quiet. The treater uses it with hydrostatic head."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: ISIP is 2,350 psi; record it and leave the well as the procedure directs. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "running-job-seasoned-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Screen-out shutdown: Stay out of the iron during a rapid pressure climb. Follow the shutdown steps. Do not hammer a pressurized union to clear a packed line."
        },
        {
          "type": "p",
          "text": "Safety check, Simultaneous operations: Zipper and simul-frac pads have more than one live well. Exclusion zones apply to every live line, not only the well being pumped."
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
      "id": "running-job-seasoned-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A seasoned job call names net pressure trend, offset-well pressure, and which well is live. On the handoff, the next hand hears kickout, pop-off, test, and any screen-out action."
        }
      ]
    },
    {
      "id": "running-job-seasoned-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "After the job, compare design versus actual sand, fluid, flush, and pressures. A short flush or a missed sand cut is easier to fix before the next stage than after the well is flowed back."
        },
        {
          "type": "p",
          "text": "The pressure test proves the system before sand is in the line. The test pressure is at least the maximum expected treating pressure and never above the lowest-rated component."
        },
        {
          "type": "p",
          "text": "An electronic kickout shuts pumps down at a set surface pressure. A pop-off opens a relief path. Both are backups, not operating targets. Function-test them before the stage."
        },
        {
          "type": "p",
          "text": "Kickout stays below the pop-off, the pop-off stays below the tested pressure, and the tested pressure stays at or below the lowest-rated component. One accepted set is kickout 8,300, pop-off 8,600, test 8,800, and lowest rating 9,000 psi."
        },
        {
          "type": "p",
          "text": "If a pop-off is set above the kickout, the kickout should stop the pumps first. If the pop-off opens first, something is wrong with the shutdown or the setting. Stop and check."
        },
        {
          "type": "p",
          "text": "Screen-out signs: treating pressure rises while rate falls, sand reaches the perforations and bridges, or the well packs off. Stop sand, follow the SOP, and do not keep pumping into a packed fracture."
        },
        {
          "type": "p",
          "text": "If net pressure is being watched and it flattens while rate and density are steady, say so. That can be height growth. If it turns up steeply while sand is in the fracture, that can be packing."
        },
        {
          "type": "p",
          "text": "On a zipper or simul-frac pad, one well can be pumping while the other is being plugged or perforated. Exclusion zones and radio calls have to cover both wells."
        },
        {
          "type": "p",
          "text": "Simul-frac pumps two wells at the same time. Zipper alternates. A rate split, an iron layout, and a shutdown on one well have to be planned before the first stage."
        },
        {
          "type": "p",
          "text": "A frac hit is a pressure jump on an offset well. Tell the treater. The offset well can become live even if its own pumps are down."
        },
        {
          "type": "p",
          "text": "Do not hammer a pressurized union to clear a packed line. Stay out of the iron during a rapid pressure climb and follow the shutdown steps."
        },
        {
          "type": "p",
          "text": "Step-down and ISIP belong in the stage review with sand, rate, and any offset-well response. A chart with no notes cannot support the next stage’s design change."
        },
        {
          "type": "p",
          "text": "The app constants and the owner hose limits still win when a remembered rule disagrees. Hydrostatic uses 0.05195. Hose rates stay at the owner standards."
        },
        {
          "type": "p",
          "text": "The accepted order example is kickout 8,300, pop-off 8,600, test 8,800, and lowest rating 9,000 psi."
        },
        {
          "type": "p",
          "text": "The test pressure is at least the maximum expected treating pressure and never above the lowest-rated component."
        },
        {
          "type": "p",
          "text": "Kickout and pop-off are backups, not operating targets. Function-test them before the stage."
        },
        {
          "type": "p",
          "text": "If the pop-off opens first, stop and check the shutdown or the setting."
        },
        {
          "type": "p",
          "text": "Stop sand on a screen-out and follow the SOP. Do not keep pumping into a packed fracture."
        },
        {
          "type": "p",
          "text": "Flat net pressure at steady rate and density can be height growth. A steep rise with sand in the fracture can be packing."
        },
        {
          "type": "p",
          "text": "Simul-frac pumps two wells at the same time. Zipper alternates stages."
        },
        {
          "type": "p",
          "text": "A frac hit is a pressure jump on an offset well. Tell the treater."
        },
        {
          "type": "p",
          "text": "Do not hammer a pressurized union to clear a packed line."
        },
        {
          "type": "p",
          "text": "Hydrostatic uses 0.05195. Hose rates stay at the owner standards."
        },
        {
          "type": "p",
          "text": "Keep kickout below pop-off, pop-off below the test, and the test at or below the lowest rating."
        },
        {
          "type": "p",
          "text": "Call height growth or packing from the net-pressure trend before the kickout trips."
        },
        {
          "type": "p",
          "text": "On simul-frac, both wells are live at once. The shutdown plan has to cover both."
        },
        {
          "type": "p",
          "text": "Keep kickout, pop-off, test, and lowest rating in that order."
        },
        {
          "type": "p",
          "text": "Call the net-pressure trend before the kickout trips."
        },
        {
          "type": "p",
          "text": "Before the stage, write kickout, pop-off, test pressure, and the lowest rating in that order. If the order is wrong, the stage does not start."
        },
        {
          "type": "p",
          "text": "During the stage, call a flat or steep net-pressure trend while rate and density are steady. Do not wait for the kickout to name height growth or packing."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "The expected treating pressure is 8,500 psi and the lowest rating is 9,000 psi. Can the test be 9,200 psi?",
      "answer": "No. The test is at least the maximum expected treating pressure and never above the lowest-rated component."
    },
    {
      "question": "Kickout is 8,300, pop-off is 8,600, test is 8,800, and the lowest rating is 9,000. Is that order acceptable?",
      "answer": "Yes. Kickout stays below the pop-off, the pop-off stays below the tested pressure, and the tested pressure stays at or below the lowest rating."
    },
    {
      "question": "The pop-off opens before the kickout trips. What does that tell you?",
      "answer": "Something is wrong with the shutdown or the setting. Stop and check. If the pop-off is set above the kickout, the kickout should stop the pumps first."
    },
    {
      "question": "Net pressure flattens while rate and density stay steady. What can that mean, and what do you do?",
      "answer": "Height growth. Say so. If net pressure turns up steeply while sand is in the fracture, that can be packing. Do not wait for the kickout to make the call."
    },
    {
      "question": "A packed line needs clearing. Do you hammer a pressurized union?",
      "answer": "No. Stay out of the iron during a rapid pressure climb and follow the shutdown steps."
    },
    {
      "question": "What test, kickout, pop-off, and rating set does the seasoned order example accept?",
      "answer": "Kickout 8,300, pop-off 8,600, test 8,800, lowest rating 9,000."
    }
  ],
  calculatorLinks: [
    { label: 'Bottom hole pressure', tab: 'wellbore', toolId: 'wellbore__bottom-hole-pressure-bhp' },
    { label: 'STP predictor', tab: 'wellbore', toolId: 'wellbore__surface-treating-pressure-stp-predictor' },
    { label: 'Frac gradient', tab: 'wellbore', toolId: 'wellbore__frac-gradient-related' }
  ],
  keywords:
    'running job seasoned kickout pop-off screenout isip zipper simul-frac pressure test shutdown review',
  relatedBulletinIds: ['frac-diagnostics-seasoned', 'field-calc-seasoned'],
};
