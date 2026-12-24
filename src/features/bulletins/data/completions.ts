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
    'Casing, tree, and packer limits still cap surface pressure. Gravel-pack and frac-pack tool positions change what the pump operator sees at surface.',
  ],
  concepts: [
    'Plug-and-perf isolates a stage with a plug, then perforates several clusters. Cluster efficiency means how many of those clusters actually take fluid and sand. Fiber and production logs often show that some clusters take little.',
    'Limited entry leaves fewer or smaller holes so the pressure drop across the perforations is high enough to force fluid into the harder clusters. The design rate and hole count come from the completion design, not from a rule of thumb on the deck.',
    'Perforation friction in this app is f_perf × rate². If holes erode, the real friction falls even if the coefficient on the ticket stays the same. Watch treating pressure during the sand ramp.',
    'Heel clusters often erode first because they see sand first and for longer. A late-stage pressure drop with steady rate can mean holes have washed out and slurry is no longer split evenly.',
    'Casing burst, collapse, and the tree rating are load cases, not suggestions. Surface treating pressure plus hydrostatic differences can load the casing even when the wellhead gauge looks acceptable. The job procedure names the limits.',
    'A gravel pack places sized gravel around a screen to hold formation sand. A frac pack combines a short fracture with a gravel pack. The crossover tool has squeeze, circulate, and reverse positions. The pump operator sees returns, circulating pressure, and whether the annulus is taking fluid.',
    'In squeeze, fluid goes into the formation and returns stop or slow. In circulate, fluid goes down the work string and back up the annulus. In reverse, fluid goes down the annulus and up the work string to clean leftover slurry. Exact tool movements belong to the tool hand and the procedure.',
    'Open-hole gravel packs need the filter cake and hydrostatic overbalance kept in place. A sudden pressure surge or swab while moving the work string can drop that overbalance. Watch annulus pressure when the procedure says the hole is open.',
  ],
  examples: [
    {
      id: 'cp-s-perf',
      title: 'Perforation friction from the app formula',
      scenario: 'f_perf is 0.090 and the stage rate is 70 BPM. Find perforation friction.',
      formula: 'Perf friction = f_perf × rate²',
      steps: [
        { label: 'Step 1 — Square the rate', detail: '70² = 4,900.' },
        { label: 'Step 2 — Multiply', detail: '0.090 × 4,900 = 441 psi.' },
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
        { label: 'Step 2 — What it means', detail: 'If only 3 clusters are open, those 3 would each see about 28 BPM, and friction and erosion would rise on those holes.' },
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
        { label: 'Step 2 — Apply', detail: 'Treating pressure, test pressure, kickouts, and pop-offs stay at or below 8,200 psi, or lower if the procedure says so.' },
      ],
      answer: '8,200 psi, unless the job procedure sets a lower limit',
    },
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
    },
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
    },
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
          "text": "Skin collects every near-wellbore restriction into one number. Positive skin means extra pressure drop. Partial completion, too few open perforations, crushed zones around the holes, and formation damage can all add skin on completions-seasoned. A frac or an acid job is aimed at part of that restriction, not at the whole well history on completions-seasoned."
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
          "text": "Worked example on completions-seasoned, Perforation friction from the app formula. f_perf is 0.090 and the stage rate is 70 BPM. Find perforation friction."
        },
        {
          "type": "p",
          "text": "The relationship used on completions-seasoned is: Perf friction = f_perf × rate²"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on completions-seasoned in order. Step 1 — Square the rate: 70² = 4,900. Step 2 — Multiply: 0.090 × 4,900 = 441 psi."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on completions-seasoned is: 441 psi perforation friction. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Perforations are not an open pipe. Flow has to turn into each hole, so a short perforated interval or too few open holes adds skin even when the rock itself is clean on completions-seasoned. On a frac, those same holes also set the perforation friction the step-down test is trying to measure on completions-seasoned."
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
          "text": "A gravel pack places sized gravel between the formation and a screen. The screen holds the gravel. The gravel holds formation sand. The gravel is larger than the average formation grain, so formation sand is retained while fluid can still pass on completions-seasoned. If the pack is incomplete, formation sand reaches the screen and can erode it."
        }
      ]
    },
    {
      "id": "completions-seasoned-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1 on completions-seasoned: Treating pressure falls during the sand ramp while rate holds. A likely cause on completions-seasoned is Perforations eroding, a cluster opening up, or friction reducer improving. The action on completions-seasoned is Tell the treater. Do not assume the well is breaking down in a useful way."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on completions-seasoned: Returns stop while circulating a gravel pack. A likely cause on completions-seasoned is Tool moved out of circulate, a plug, or fluid going to the formation. The action on completions-seasoned is Stop and confirm tool position with the tool hand. Do not keep pumping blind."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on completions-seasoned: Annulus pressure drops while moving pipe on an open-hole pack. A likely cause on completions-seasoned is Swab or loss of hydrostatic overbalance. The action on completions-seasoned is Stop moving pipe and follow the gravel-pack procedure. Protect the filter cake."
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
          "text": "Worked example on completions-seasoned, Rate per cluster if every cluster takes fluid. A stage has 6 clusters and the pump rate is 84 BPM. If every cluster takes the same share, what is the rate per cluster?"
        },
        {
          "type": "p",
          "text": "The relationship used on completions-seasoned is: Rate per cluster = total rate ÷ cluster count"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on completions-seasoned in order. Step 1 — Divide: 84 ÷ 6 = 14 BPM per cluster. Step 2 — What it means: If only 3 clusters are open, those 3 would each see about 28 BPM, and friction and erosion would rise on those holes."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on completions-seasoned is: 14 BPM per cluster if all 6 take fluid evenly. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on completions-seasoned, Surface pressure ceiling from the casing limit. The procedure lists a casing burst limit of 8,200 psi at surface equivalent, a tree rating of 10,000 psi, and treating iron rated 9,500 psi. What is the surface-pressure ceiling?"
        },
        {
          "type": "p",
          "text": "The relationship used on completions-seasoned is: Ceiling = the lowest of the listed limits"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on completions-seasoned in order. Step 1 — Compare: 8,200 is lower than 10,000 and 9,500. Step 2 — Apply: Treating pressure, test pressure, kickouts, and pop-offs stay at or below 8,200 psi, or lower if the procedure says so."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on completions-seasoned is: 8,200 psi, unless the job procedure sets a lower limit. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Returns, circulating pressure, and whether the annulus is taking fluid are what the pump operator can see while the crossover is in position on completions-seasoned. A sudden change in those readings is a tool or pack problem until the tool hand says otherwise on completions-seasoned."
        },
        {
          "type": "p",
          "text": "A choked fracture or a damaged fracture face can make a completed well flow poorly even after the perforations and the pack look acceptable on completions-seasoned. High treating pressure with modest rate is a clue during the job. Poor cleanup is a clue afterward."
        },
        {
          "type": "p",
          "text": "On a modern plug-and-perf horizontal, limited entry and cluster efficiency sit on top of the same perforation physics on completions-seasoned. Too little perforation friction lets the easy clusters take the slurry. The design rate and hole count come from the completion design."
        }
      ]
    },
    {
      "id": "completions-seasoned-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on completions-seasoned, Casing and tree limits: Do not exceed the casing, tree, or packer limits on the job procedure. A surface gauge below the iron rating can still be above a casing limit."
        },
        {
          "type": "p",
          "text": "Safety check on completions-seasoned, Tool positions: Squeeze, circulate, and reverse change where the fluid goes. Confirm the position before changing rate. Do not reverse without the returns path the procedure requires."
        },
        {
          "type": "list",
          "items": [
            "Before the step on completions-seasoned, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on completions-seasoned, call rate and pressure with the units attached.",
            "After the step on completions-seasoned, write what actually happened, including any reading that did not match the ticket."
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
          "text": "A radio call on completions-seasoned names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on completions-seasoned."
        },
        {
          "type": "p",
          "text": "Handoff on completions-seasoned: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "completions-seasoned-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss on completions-seasoned is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on completions-seasoned."
        },
        {
          "type": "p",
          "text": "Another miss on completions-seasoned is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on completions-seasoned."
        },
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
          "text": "Plug-and-perf isolates a stage with a plug, then perforates several clusters. Cluster efficiency means how many of those clusters actually take fluid and sand. Fiber and production logs often show that some clusters take little. On completions-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on completions-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Limited entry leaves fewer or smaller holes so the pressure drop across the perforations is high enough to force fluid into the harder clusters. The design rate and hole count come from the completion design, not from a rule of thumb on the deck. On completions-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on completions-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Perforation friction in this app is f_perf × rate². If holes erode, the real friction falls even if the coefficient on the ticket stays the same. Watch treating pressure during the sand ramp. On completions-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on completions-seasoned, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Heel clusters often erode first because they see sand first and for longer. A late-stage pressure drop with steady rate can mean holes have washed out and slurry is no longer split evenly. On completions-seasoned, the seasoned hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on completions-seasoned, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On completions-seasoned, what is the working rule in concept 1?",
      "answer": "Plug-and-perf isolates a stage with a plug, then perforates several clusters. Cluster efficiency means how many of those clusters actually take fluid and sand. Fiber and production logs often show that some clusters take little."
    },
    {
      "question": "On completions-seasoned, what is the working rule in concept 2?",
      "answer": "Limited entry leaves fewer or smaller holes so the pressure drop across the perforations is high enough to force fluid into the harder clusters. The design rate and hole count come from the completion design, not from a rule of thumb on the deck."
    },
    {
      "question": "On completions-seasoned, what is the working rule in concept 3?",
      "answer": "Perforation friction in this app is f_perf × rate². If holes erode, the real friction falls even if the coefficient on the ticket stays the same. Watch treating pressure during the sand ramp."
    },
    {
      "question": "On completions-seasoned, what is the working rule in concept 4?",
      "answer": "Heel clusters often erode first because they see sand first and for longer. A late-stage pressure drop with steady rate can mean holes have washed out and slurry is no longer split evenly."
    },
    {
      "question": "On completions-seasoned, what is the working rule in concept 5?",
      "answer": "Casing burst, collapse, and the tree rating are load cases, not suggestions. Surface treating pressure plus hydrostatic differences can load the casing even when the wellhead gauge looks acceptable. The job procedure names the limits."
    },
    {
      "question": "On completions-seasoned, what answer does the example 'Perforation friction from the app formula' produce?",
      "answer": "441 psi perforation friction"
    }
  ],
  calculatorLinks: [
    { label: 'Perf friction', tab: 'wellbore', toolId: 'wellbore__perforation-pressure-drop-open-perfs-solver' },
    { label: 'Friction breakdown', tab: 'wellbore', toolId: 'wellbore__friction-loss-breakdown-pipe-friction-solver' },
    { label: 'Open Wellbore calculators', tab: 'wellbore' },
  ],
  keywords:
    'completions seasoned limited entry plug and perf cluster erosion casing gravel pack frac pack crossover squeeze circulate reverse',
  relatedBulletinIds: ['frac-diagnostics-seasoned', 'proppants-seasoned', 'wellbore'],
};
