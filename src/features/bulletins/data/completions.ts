import type { FieldBulletin } from '../types';

export const COMPLETIONS_SEASONED: FieldBulletin = {
  id: 'completions-seasoned',
  section: 'completions',
  level: 'seasoned',
  topic: 'completions',
  sectionLabel: 'Completions',
  title: 'Perforating, Completions, and Sand Control',
  subtitle: 'Limited entry, plug-and-perf, perforation erosion, casing limits, and gravel or frac packs',
  readMinutes: 8,
  accent: '#3f3f46',
  accentSoft: '#f4f4f5',
  tldr: [
    'Limited entry uses perforation friction to push fluid into more than one cluster. Too little friction lets the heel clusters take most of the slurry.',
    'Perforations erode as sand passes. A hole that grows larger loses friction, so later slurry can shift toward the clusters that eroded first.',
    'Casing, tree, and packer limits still cap surface pressure. Gravel-pack and frac-pack tool positions change what the pump operator sees at surface.'
  ],
  concepts: [
    'Plug-and-perf isolates a stage with a plug, then perforates several clusters. Cluster efficiency means how many of those clusters actually take fluid and sand. Fiber and production logs often show that some clusters take little.',
    'Limited entry leaves fewer or smaller holes so the pressure drop across the perforations is high enough to force fluid into the harder clusters. The design rate and hole count come from the completion design, not from a rule of thumb on the deck.',
    'Perforation friction in this app is f_perf × rate². If holes erode, the real friction falls even if the coefficient on the ticket stays the same. Watch treating pressure during the sand ramp.',
    'Heel clusters often erode first because they see sand first and for longer. A late-stage pressure drop with steady rate can mean holes have washed out and slurry is no longer split evenly.',
    'Casing burst, collapse, and the tree rating are load cases, not suggestions. Surface treating pressure plus hydrostatic differences can load the casing even when the wellhead gauge looks acceptable. The job procedure names the limits.',
    'A gravel pack places sized gravel around a screen to hold formation sand. A frac pack combines a short fracture with a gravel pack. The crossover tool has squeeze, circulate, and reverse positions. The pump operator sees returns, circulating pressure, and whether the annulus is taking fluid.',
    'In squeeze, fluid goes into the formation and returns stop or slow. In circulate, fluid goes down the work string and back up the annulus. In reverse, fluid goes down the annulus and up the work string to clean leftover slurry. Exact tool movements belong to the tool hand and the procedure.',
    'Open-hole gravel packs need the filter cake and hydrostatic overbalance kept in place. A sudden pressure surge or swab while moving the work string can drop that overbalance. Watch annulus pressure when the procedure says the hole is open.'
  ],
  examples: [
    {
      id: 'cp-s-perf',
      title: 'Perforation friction from the app formula',
      scenario: 'f_perf is 0.090 and the stage rate is 70 BPM. Find perforation friction.',
      formula: 'Perf friction = f_perf × rate²',
      steps: [
        { label: 'Step 1 — Square the rate', detail: '70² = 4,900.' },
        { label: 'Step 2 — Multiply', detail: '0.090 × 4,900 = 441 psi.' }
      ],
      answer: '441 psi perforation friction',
    },
    {
      id: 'cp-s-rate-share',
      title: 'Rate per cluster if every cluster takes fluid',
      scenario: 'A stage has 6 clusters and the pump rate is 84 BPM. If every cluster takes the same share, what is the rate per cluster?',
      formula: 'Rate per cluster = total rate ÷ cluster count',
      steps: [
        { label: 'Step 1 — Divide', detail: '84 ÷ 6 = 14 BPM per cluster.' },
        { label: 'Step 2 — What it means', detail: 'If only 3 clusters are open, those 3 would each see about 28 BPM, and friction and erosion would rise on those holes.' }
      ],
      answer: '14 BPM per cluster if all 6 take fluid evenly',
    },
    {
      id: 'cp-s-casing',
      title: 'Surface pressure ceiling from the casing limit',
      scenario:
        'The procedure lists a casing burst limit of 8,200 psi at surface equivalent, a tree rating of 10,000 psi, and treating iron rated 9,500 psi. What is the surface-pressure ceiling?',
      formula: 'Ceiling = the lowest of the listed limits',
      steps: [
        { label: 'Step 1 — Compare', detail: '8,200 is lower than 10,000 and 9,500.' },
        { label: 'Step 2 — Apply', detail: 'Treating pressure, test pressure, kickouts, and pop-offs stay at or below 8,200 psi, or lower if the procedure says so.' }
      ],
      answer: '8,200 psi, unless the job procedure sets a lower limit',
    }
  ],
  troubleshooting: [
    {
      see: 'Treating pressure falls during the sand ramp while rate holds',
      cause: 'Perforations eroding, a cluster opening up, or friction reducer improving',
      action: 'Tell the treater. Do not assume the well is breaking down in a useful way.',
    },
    {
      see: 'Returns stop while circulating a gravel pack',
      cause: 'Tool moved out of circulate, a plug, or fluid going to the formation',
      action: 'Stop and confirm tool position with the tool hand. Do not keep pumping blind.',
    },
    {
      see: 'Annulus pressure drops while moving pipe on an open-hole pack',
      cause: 'Swab or loss of hydrostatic overbalance',
      action: 'Stop moving pipe and follow the gravel-pack procedure. Protect the filter cake.',
    }
  ],
  safety: [
    {
      tone: 'red',
      title: 'Casing and tree limits',
      body: 'Do not exceed the casing, tree, or packer limits on the job procedure. A surface gauge below the iron rating can still be above a casing limit.',
    },
    {
      tone: 'amber',
      title: 'Tool positions',
      body: 'Squeeze, circulate, and reverse change where the fluid goes. Confirm the position before changing rate. Do not reverse without the returns path the procedure requires.',
    }
  ],
  sections: [
    {
      "id": "completions-seasoned-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Plug-and-perf isolates a stage with a plug, then perforates several clusters. Cluster efficiency means how many of those clusters actually take fluid and sand. Fiber and production logs often show that some clusters take little."
        },
        {
          "type": "p",
          "text": "Skin collects every near-wellbore restriction into one number. Positive skin means extra pressure drop. Partial completion, too few open perforations, crushed zones around the holes, and formation damage can all add skin. A frac or an acid job is aimed at part of that restriction, not at the whole well history."
        }
      ]
    },
    {
      "id": "completions-seasoned-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Limited entry leaves fewer or smaller holes so the pressure drop across the perforations is high enough to force fluid into the harder clusters. The design rate and hole count come from the completion design, not from a rule of thumb on the deck."
        },
        {
          "type": "p",
          "text": "Perforation friction in this app is f_perf × rate². If holes erode, the real friction falls even if the coefficient on the ticket stays the same. Watch treating pressure during the sand ramp."
        },
        {
          "type": "p",
          "text": "Worked example, Perforation friction from the app formula. f_perf is 0.090 and the stage rate is 70 BPM. Find perforation friction."
        },
        {
          "type": "p",
          "text": "The relationship used is: Perf friction = f_perf × rate²"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Square the rate: 70² = 4,900. Step 2 — Multiply: 0.090 × 4,900 = 441 psi."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 441 psi perforation friction. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Perforations are not an open pipe. Flow has to turn into each hole, so a short perforated interval or too few open holes adds skin even when the rock itself is clean. On a frac, those same holes also set the perforation friction the step-down test is trying to measure."
        }
      ]
    },
    {
      "id": "completions-seasoned-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Heel clusters often erode first because they see sand first and for longer. A late-stage pressure drop with steady rate can mean holes have washed out and slurry is no longer split evenly."
        },
        {
          "type": "p",
          "text": "Casing burst, collapse, and the tree rating are load cases, not suggestions. Surface treating pressure plus hydrostatic differences can load the casing even when the wellhead gauge looks acceptable. The job procedure names the limits."
        },
        {
          "type": "p",
          "text": "A gravel pack places sized gravel between the formation and a screen. The screen holds the gravel. The gravel holds formation sand. The gravel is larger than the average formation grain, so formation sand is retained while fluid can still pass. If the pack is incomplete, formation sand reaches the screen and can erode it."
        }
      ]
    },
    {
      "id": "completions-seasoned-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1: Treating pressure falls during the sand ramp while rate holds. A likely cause is perforations eroding, a cluster opening up, or friction reducer improving. The action is tell the treater. Do not assume the well is breaking down in a useful way."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Returns stop while circulating a gravel pack. A likely cause is tool moved out of circulate, a plug, or fluid going to the formation. The action is stop and confirm tool position with the tool hand. Do not keep pumping blind."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Annulus pressure drops while moving pipe on an open-hole pack. A likely cause is swab or loss of hydrostatic overbalance. The action is stop moving pipe and follow the gravel-pack procedure. Protect the filter cake."
        },
        {
          "type": "p",
          "text": "A gravel pack places sized gravel around a screen to hold formation sand. A frac pack combines a short fracture with a gravel pack. The crossover tool has squeeze, circulate, and reverse positions. The pump operator sees returns, circulating pressure, and whether the annulus is taking fluid."
        },
        {
          "type": "p",
          "text": "Gravel size comes from the formation sand, not from habit. A pack that is too coarse lets formation sand invade. A pack that is too fine plugs and cuts production. Confirm the gravel on location matches the ticket."
        }
      ]
    },
    {
      "id": "completions-seasoned-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example, Rate per cluster if every cluster takes fluid. A stage has 6 clusters and the pump rate is 84 BPM. If every cluster takes the same share, what is the rate per cluster?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Rate per cluster = total rate ÷ cluster count"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Divide: 84 ÷ 6 = 14 BPM per cluster. Step 2 — What it means: If only 3 clusters are open, those 3 would each see about 28 BPM, and friction and erosion would rise on those holes."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 14 BPM per cluster if all 6 take fluid evenly. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Surface pressure ceiling from the casing limit. The procedure lists a casing burst limit of 8,200 psi at surface equivalent, a tree rating of 10,000 psi, and treating iron rated 9,500 psi. What is the surface-pressure ceiling?"
        },
        {
          "type": "p",
          "text": "The relationship used is: Ceiling = the lowest of the listed limits"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Compare: 8,200 is lower than 10,000 and 9,500. Step 2 — Apply: Treating pressure, test pressure, kickouts, and pop-offs stay at or below 8,200 psi, or lower if the procedure says so."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 8,200 psi, unless the job procedure sets a lower limit. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Returns, circulating pressure, and whether the annulus is taking fluid are what the pump operator can see while the crossover is in position. A sudden change in those readings is a tool or pack problem until the tool hand says otherwise."
        },
        {
          "type": "p",
          "text": "A choked fracture or a damaged fracture face can make a completed well flow poorly even after the perforations and the pack look acceptable. High treating pressure with modest rate is a clue during the job. Poor cleanup is a clue afterward."
        },
        {
          "type": "p",
          "text": "On a modern plug-and-perf horizontal, limited entry and cluster efficiency sit on top of the same perforation physics. Too little perforation friction lets the easy clusters take the slurry. The design rate and hole count come from the completion design."
        }
      ]
    },
    {
      "id": "completions-seasoned-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Casing and tree limits: Do not exceed the casing, tree, or packer limits on the job procedure. A surface gauge below the iron rating can still be above a casing limit."
        },
        {
          "type": "p",
          "text": "Safety check, Tool positions: Squeeze, circulate, and reverse change where the fluid goes. Confirm the position before changing rate. Do not reverse without the returns path the procedure requires."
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
      "id": "completions-seasoned-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A completions call names cluster response, perforation friction, and casing limit. On the handoff, the next hand hears any washed-out cluster, tool position, and whether skin or cleanup is the open question."
        }
      ]
    },
    {
      "id": "completions-seasoned-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "In squeeze, fluid goes into the formation and returns stop or slow. In circulate, fluid goes down the work string and back up the annulus. In reverse, fluid goes down the annulus and up the work string to clean leftover slurry. Exact tool movements belong to the tool hand and the procedure."
        },
        {
          "type": "p",
          "text": "Open-hole gravel packs need the filter cake and hydrostatic overbalance kept in place. A sudden pressure surge or swab while moving the work string can drop that overbalance. Watch annulus pressure when the procedure says the hole is open."
        },
        {
          "type": "p",
          "text": "Positive skin is extra pressure drop near the well. It can come from damage, partial completion, too few open perforations, a choked fracture, or a damaged fracture face."
        },
        {
          "type": "p",
          "text": "Perforation flow is a restriction. Too few open holes, crushed tunnels, or debris raise the pressure drop. Limited entry uses that drop on purpose so harder clusters take fluid."
        },
        {
          "type": "p",
          "text": "A gravel pack places sized gravel between the formation and the screen. The gravel is larger than the average formation grain so it holds sand back and still lets fluid through. Size comes from the sand sample and the ticket."
        },
        {
          "type": "p",
          "text": "Crossover-tool positions change where the fluid goes: squeeze, circulate, or reverse. Confirm the position before changing rate. Exact tool movements belong to the tool hand and the procedure."
        },
        {
          "type": "p",
          "text": "On a plug-and-perf horizontal, heel clusters often erode first because they see sand first and for longer. A late-stage pressure drop with steady rate can mean holes have washed out."
        },
        {
          "type": "p",
          "text": "A choked fracture or face damage can make a completed well flow poorly even after the perforations and the pack look acceptable. High treating pressure with modest rate is a clue during the job. Poor cleanup is a clue afterward."
        },
        {
          "type": "p",
          "text": "The perforation-friction example is 441 psi. In this app, perforation friction is the coefficient times rate squared."
        },
        {
          "type": "p",
          "text": "If only 3 of 6 clusters are open, those 3 see about twice the rate, and friction and erosion rise on those holes."
        },
        {
          "type": "p",
          "text": "The surface-pressure ceiling is the lowest of the casing, tree, and iron limits. A surface gauge below the iron rating can still be above a casing limit."
        },
        {
          "type": "p",
          "text": "In squeeze, fluid goes into the formation. In circulate, fluid goes down the work string and back up the annulus. In reverse, fluid goes down the annulus and up the work string."
        },
        {
          "type": "p",
          "text": "Do not reverse without the returns path the procedure requires."
        },
        {
          "type": "p",
          "text": "Gravel size comes from the sand sample and the ticket. The gravel is larger than the average formation grain."
        },
        {
          "type": "p",
          "text": "If treating pressure falls late in the stage while rate is steady, check whether heel clusters have eroded and stolen the fluid."
        },
        {
          "type": "p",
          "text": "Positive skin after the job is a reason to look at damage, perforations, and fracture connection, not only at the sand volume."
        },
        {
          "type": "p",
          "text": "Check heel-cluster erosion if pressure falls late while rate stays steady."
        },
        {
          "type": "p",
          "text": "In the stage review, note any late pressure drop at steady rate. Heel clusters that washed out can steal fluid from the rest of the stage."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "What does cluster efficiency mean on a plug-and-perf stage?",
      "answer": "How many of the perforated clusters actually take fluid and sand. A plug isolates the stage, then several clusters are shot."
    },
    {
      "question": "Why does limited entry leave fewer or smaller holes?",
      "answer": "So the pressure drop across the perforations is high enough to force fluid into the harder clusters. Rate and hole count come from the design."
    },
    {
      "question": "Holes erode during the stage. What happens to real perforation friction even if the ticket coefficient stays the same?",
      "answer": "It falls. Perforation friction in this app is the coefficient times rate squared. Watch treating pressure during the stage."
    },
    {
      "question": "Positive skin is reported after the job. What kinds of extra pressure drop can that include?",
      "answer": "Damage, partial completion, too few open perforations, a choked fracture, or a damaged fracture face. High treating pressure with modest rate is a clue during the job. Poor cleanup is a clue afterward."
    },
    {
      "question": "A gravel pack is planned. How is gravel sized against the formation sand?",
      "answer": "The gravel is larger than the average formation grain so it holds the sand back and still lets fluid through. Size comes from the sand sample and the ticket, not from a guessed mesh."
    },
    {
      "question": "What perforation friction does the app-formula example produce?",
      "answer": "441 psi."
    }
  ],
  calculatorLinks: [
    { label: 'Perf friction', tab: 'wellbore', toolId: 'wellbore__perforation-pressure-drop-open-perfs-solver' },
    { label: 'Friction breakdown', tab: 'wellbore', toolId: 'wellbore__friction-loss-breakdown-pipe-friction-solver' },
    { label: 'Open Wellbore calculators', tab: 'wellbore' }
  ],
  keywords:
    'completions seasoned limited entry plug and perf cluster erosion casing gravel pack frac pack crossover squeeze circulate reverse',
  relatedBulletinIds: ['frac-diagnostics-seasoned', 'proppants-seasoned', 'wellbore'],
};
