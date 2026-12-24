import type { FieldBulletin } from '../types';

export const FRAC_DIAGNOSTICS_SEASONED: FieldBulletin = {
  id: 'frac-diagnostics-seasoned',
  section: 'frac-diagnostics',
  level: 'seasoned',
  topic: 'frac-diagnostics',
  sectionLabel: 'Frac Diagnostics',
  title: 'Fracture Mechanics and Pressure Diagnostics',
  subtitle: 'What the pressure chart is saying: closure, net pressure, ISIP, step-down, DFIT, and screen-out',
  readMinutes: 8,
  accent: '#1e3a5f',
  accentSoft: '#dbeafe',
  tldr: [
    'Net pressure is bottom-hole pressure minus closure stress. Rising net pressure at a steady rate generally means contained height and fracture extension. A steep rise can mean packing or screen-out. Flat or falling net pressure can mean height growth.',
    'ISIP is the surface pressure right after the pumps stop. Correct it for hydrostatic head before you compare stages.',
    'A step-down test separates perforation friction from near-wellbore friction. A DFIT or mini-frac is a diagnostic pump, not the main stage.'
  ],
  concepts: [
    'The rock is squeezed from three directions. A hydraulic fracture opens against the smallest of those stresses and grows in the plane perpendicular to it. On most land wells that means a vertical fracture.',
    'Closure stress is the pressure where the fracture faces come back together. It is not the same as breakdown pressure. Breakdown is the peak when the rock first splits. Closure is read later, from a shut-in falloff.',
    'Fracture gradient on this app is ISIP ÷ TVD + 0.433 psi/ft. That shortcut assumes about 8.33 lb/gal fluid. If the well is full of a different density, use the density that is actually in the hole.',
    'Net pressure = ISIP + hydrostatic − closure, using the same 0.05195 constant as the Wellbore calculators. Net pressure makes width. If net pressure climbs steadily while rate is steady, height is usually contained and the fracture is extending. A steep climb can mean packing or screen-out. Flat or falling net pressure can mean height growth.',
    'Near-wellbore friction is extra pressure lost getting from the casing into the fracture: perforation friction plus tortuosity. A step-down test drops rate in steps. Perforation friction falls with the square of rate. Tortuosity usually falls more slowly. The treater uses that split.',
    'A mini-frac or DFIT pumps a small volume, then shuts in and watches the falloff. Instantaneous shut-in pressure is picked after friction dies, not at the last pumping spike. Closure in tight rock can take hours. Do not call closure from the first bend in the chart.',
    'Screen-out: treating pressure climbs fast and rate falls because sand has bridged in the fracture or at the perforations. Stop sand and follow the shutdown. Do not chase rate.',
    'Height growth shows up when net pressure stops climbing and the fracture breaks into a lower-stress layer. On a multi-well pad, a frac hit is a pressure jump on an offset well. Tell the treater. Do not ignore an offset gauge.'
  ],
  examples: [
    {
      id: 'fd-s-net',
      title: 'Net pressure from ISIP, density, and closure',
      scenario:
        'ISIP is 2,180 psi. The well is full of 8.50 lb/gal fluid at 7,900 ft TVD. Closure stress from the DFIT is 4,650 psi. Find hydrostatic head and net pressure with the app constants.',
      formula: 'Hydrostatic = density × TVD × 0.05195. Net pressure = ISIP + hydrostatic − closure.',
      steps: [
        { label: 'Step 1 — Hydrostatic', detail: '8.50 × 7,900 × 0.05195 = 3,488.4425 psi.' },
        { label: 'Step 2 — Net pressure', detail: '2,180 + 3,488.4425 − 4,650 = 1,018.4425 psi.' }
      ],
      answer: 'About 3,488 psi hydrostatic; about 1,018 psi net pressure',
    },
    {
      id: 'fd-s-gradient',
      title: 'Fracture gradient from ISIP',
      scenario: 'ISIP is 2,180 psi at 7,900 ft TVD. Find fracture gradient with the app shortcut.',
      formula: 'Frac gradient = ISIP ÷ TVD + 0.433',
      steps: [
        { label: 'Step 1 — Divide', detail: '2,180 ÷ 7,900 = 0.2759 psi/ft.' },
        { label: 'Step 2 — Add the water gradient', detail: '0.2759 + 0.433 = 0.7089 psi/ft.' }
      ],
      answer: 'About 0.709 psi/ft',
    },
    {
      id: 'fd-s-stepdown',
      title: 'Perforation friction at two rates',
      scenario:
        'The Wellbore friction card uses perforation friction = f_perf × rate². If f_perf is 0.075 and rate drops from 80 BPM to 40 BPM, how does perforation friction change?',
      formula: 'Perf friction = f_perf × BPM²',
      steps: [
        { label: 'Step 1 — At 80 BPM', detail: '0.075 × 80² = 0.075 × 6,400 = 480 psi.' },
        { label: 'Step 2 — At 40 BPM', detail: '0.075 × 40² = 0.075 × 1,600 = 120 psi.' },
        { label: 'Step 3 — Compare', detail: 'Halving the rate cuts this perforation term to one-fourth, from 480 psi to 120 psi.' }
      ],
      answer: '480 psi at 80 BPM; 120 psi at 40 BPM',
    }
  ],
  troubleshooting: [
    {
      see: 'ISIP jumps from one stage to the next',
      cause: 'Fluid density changed, near-wellbore friction changed, or the fracture is packing',
      action: 'Correct for density, then compare. Hand the chart to the treater before changing the next stage.',
    },
    {
      see: 'Treating pressure climbs while rate is held and sand is on',
      cause: 'Screen-out, packing, or rising near-wellbore friction',
      action: 'Call the treater. If pressure is climbing fast, stop sand and follow the shutdown.',
    },
    {
      see: 'Offset wellhead pressure rises during the stage',
      cause: 'Frac hit or pressure communication on the pad',
      action: 'Report it. Follow the pad procedure for rate, diverter, or shutdown.',
    }
  ],
  safety: [
    {
      tone: 'red',
      title: 'Screen-out and frac hit',
      body: 'A rapid pressure climb is a pressure event. Stay out of the iron. An offset well that takes a hit can also become live. Follow the pad SOP.',
    },
    {
      tone: 'amber',
      title: 'Do not pick closure from the first pressure drop',
      body: 'Near-wellbore friction and a slow falloff can fake a closure pick. The DFIT interpretation belongs to the person assigned to read it.',
    }
  ],
  sections: [
    {
      "id": "frac-diagnostics-seasoned-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "The rock is squeezed from three directions. A hydraulic fracture opens against the smallest of those stresses and grows in the plane perpendicular to it. On most land wells that means a vertical fracture."
        },
        {
          "type": "p",
          "text": "The rock around a well is squeezed from three directions. A hydraulic fracture opens against the smallest of those stresses and grows in the plane perpendicular to it. On most land wells the smallest stress is horizontal, so the fracture is vertical. The chart does not show that plane. It shows whether the job is staying inside the design that assumed it."
        }
      ]
    },
    {
      "id": "frac-diagnostics-seasoned-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Closure stress is the pressure where the fracture faces come back together. It is not the same as breakdown pressure. Breakdown is the peak when the rock first splits. Closure is read later, from a shut-in falloff."
        },
        {
          "type": "p",
          "text": "Fracture gradient on this app is ISIP ÷ TVD + 0.433 psi/ft. That shortcut assumes about 8.33 lb/gal fluid. If the well is full of a different density, use the density that is actually in the hole."
        },
        {
          "type": "p",
          "text": "Worked example, Net pressure from ISIP, density, and closure. ISIP is 2,180 psi. The well is full of 8.50 lb/gal fluid at 7,900 ft TVD. Closure stress from the DFIT is 4,650 psi. Find hydrostatic head and net pressure with the app constants."
        },
        {
          "type": "p",
          "text": "The relationship used is: Hydrostatic = density × TVD × 0.05195. Net pressure = ISIP + hydrostatic − closure."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Hydrostatic: 8.50 × 7,900 × 0.05195 = 3,488.4425 psi. Step 2 — Net pressure: 2,180 + 3,488.4425 − 4,650 = 1,018.4425 psi."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: About 3,488 psi hydrostatic; about 1,018 psi net pressure. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Breakdown is the peak when the rock first opens. Closure is the later pressure where the faces come back together. They are not the same number. Treating breakdown as if it were closure makes net pressure look smaller than it is."
        }
      ]
    },
    {
      "id": "frac-diagnostics-seasoned-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Net pressure = ISIP + hydrostatic − closure, using the same 0.05195 constant as the Wellbore calculators. Net pressure makes width. If net pressure climbs steadily while rate is steady, height is usually contained and the fracture is extending. A steep climb can mean packing or screen-out. Flat or falling net pressure can mean height growth."
        },
        {
          "type": "p",
          "text": "Near-wellbore friction is extra pressure lost getting from the casing into the fracture: perforation friction plus tortuosity. A step-down test drops rate in steps. Perforation friction falls with the square of rate. Tortuosity usually falls more slowly. The treater uses that split."
        },
        {
          "type": "p",
          "text": "Net pressure is the pressure inside the fracture minus the stress trying to close it. Width comes from net pressure. While height stays in the target zone and rate is steady, net pressure usually climbs slowly as the fracture extends. A steep climb can mean the fracture is packing or screening out. A flat or falling net pressure can mean the fracture has grown out of zone into a lower-stress layer."
        }
      ]
    },
    {
      "id": "frac-diagnostics-seasoned-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1: ISIP jumps from one stage to the next. A likely cause is fluid density changed, near-wellbore friction changed, or the fracture is packing. The action is correct for density, then compare. Hand the chart to the treater before changing the next stage."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Treating pressure climbs while rate is held and sand is on. A likely cause is screen-out, packing, or rising near-wellbore friction. The action is call the treater. If pressure is climbing fast, stop sand and follow the shutdown."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Offset wellhead pressure rises during the stage. A likely cause is frac hit or pressure communication on the pad. The action is report it. Follow the pad procedure for rate, diverter, or shutdown."
        },
        {
          "type": "p",
          "text": "A mini-frac or DFIT pumps a small volume, then shuts in and watches the falloff. Instantaneous shut-in pressure is picked after friction dies, not at the last pumping spike. Closure in tight rock can take hours. Do not call closure from the first bend in the chart."
        },
        {
          "type": "p",
          "text": "Height growth is costly even when surface pressure looks easier. Once the fracture leaves the target, added length in the pay can stall, the fracture can get narrower, and sand can be left where it does not help production. Call a flattening net-pressure trend. Do not treat it as the well getting easier."
        }
      ]
    },
    {
      "id": "frac-diagnostics-seasoned-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example, Fracture gradient from ISIP. ISIP is 2,180 psi at 7,900 ft TVD. Find fracture gradient with the app shortcut."
        },
        {
          "type": "p",
          "text": "The relationship used is: Frac gradient = ISIP ÷ TVD + 0.433"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Divide: 2,180 ÷ 7,900 = 0.2759 psi/ft. Step 2 — Add the water gradient: 0.2759 + 0.433 = 0.7089 psi/ft."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: About 0.709 psi/ft. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Perforation friction at two rates. The Wellbore friction card uses perforation friction = f_perf × rate². If f_perf is 0.075 and rate drops from 80 BPM to 40 BPM, how does perforation friction change?."
        },
        {
          "type": "p",
          "text": "The relationship used is: Perf friction = f_perf × BPM²"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — At 80 BPM: 0.075 × 80² = 0.075 × 6,400 = 480 psi. Step 2 — At 40 BPM: 0.075 × 40² = 0.075 × 1,600 = 120 psi. Step 3 — Compare: Halving the rate cuts this perforation term to one-fourth, from 480 psi to 120 psi."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 480 psi at 80 BPM; 120 psi at 40 BPM. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "If net pressure plus the minimum stress exceeds the overburden, a fracture that started vertical can turn and run horizontally. That horizontal branch is narrow. Leakoff rises, slurry can dehydrate, and a screen-out becomes more likely. The useful field clue is a pressure that stops climbing and then turns up hard when sand arrives."
        },
        {
          "type": "p",
          "text": "Pad is the proppant-free fluid pumped first. It creates width and length before sand arrives. High leakoff means more of that fluid leaves the fracture and less remains to carry sand. The pad fraction is a design number. The crew watches whether the first sand reaches the perforations while pressure is still stable."
        },
        {
          "type": "p",
          "text": "A choked fracture is a restriction near the well, often a poor connection between the perforations and the fracture. Surface pressure can look high while the fracture is not taking the rate the design assumed. A step-down test helps separate that near-wellbore loss from pipe friction."
        }
      ]
    },
    {
      "id": "frac-diagnostics-seasoned-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Screen-out and frac hit: A rapid pressure climb is a pressure event. Stay out of the iron. An offset well that takes a hit can also become live. Follow the pad SOP."
        },
        {
          "type": "p",
          "text": "Safety check, Do not pick closure from the first pressure drop: Near-wellbore friction and a slow falloff can fake a closure pick. The DFIT interpretation belongs to the person assigned to read it."
        },
        {
          "type": "list",
          "items": [
            "Before the step, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step, call rate and pressure with the units attached.",
            "After the step, write what actually happened, including any reading that did not match the ticket."
          ]
        },
        {
          "type": "p",
          "text": "Face damage is residue or crushed rock on the fracture face. It slows flow from the reservoir into the pack. A long fracture can still produce poorly if the face is plugged. That shows up in cleanup and early production, not as a treating-pressure alarm during the stage."
        },
        {
          "type": "p",
          "text": "Worked check with new numbers: closure is 5,400 psi and bottom-hole treating pressure is 6,050 psi, so net pressure is 650 psi. If the next comparison, at the same rate and density, shows bottom-hole pressure of 5,750 psi, net pressure has fallen to 350 psi. Call that drop and ask whether height grew. Do not wait for the kickout."
        }
      ]
    },
    {
      "id": "frac-diagnostics-seasoned-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A diagnostics call names ISIP, net-pressure trend, and any offset-well jump. On the handoff, the next hand hears closure assumption, density, and whether the chart looks like extension, height growth, or packing."
        }
      ]
    },
    {
      "id": "frac-diagnostics-seasoned-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "Screen-out: treating pressure climbs fast and rate falls because sand has bridged in the fracture or at the perforations. Stop sand and follow the shutdown. Do not chase rate."
        },
        {
          "type": "p",
          "text": "Height growth shows up when net pressure stops climbing and the fracture breaks into a lower-stress layer. On a multi-well pad, a frac hit is a pressure jump on an offset well. Tell the treater. Do not ignore an offset gauge."
        },
        {
          "type": "p",
          "text": "A T-shaped fracture can form if net pressure plus the minimum stress exceeds the overburden and a vertical fracture turns into a horizontal branch. That branch is narrow. Leakoff rises, slurry can dehydrate, and a screen-out becomes more likely."
        },
        {
          "type": "p",
          "text": "Pad leakoff is why the first sand must not arrive before the fracture has width. If the pad is short, the slurry dehydrates near the well and the chart turns up hard."
        },
        {
          "type": "p",
          "text": "A choked fracture is a restriction near the well, often a poor connection between the perforations and the fracture. Surface pressure can look high while the fracture is not taking the design rate."
        },
        {
          "type": "p",
          "text": "Face damage is residue or crushed rock on the fracture face that adds a pressure drop after the job. A long fracture can still produce poorly if the face is plugged."
        },
        {
          "type": "p",
          "text": "Older vertical-well net-pressure plots still teach the physics. Multi-stage horizontals add cluster efficiency, frac hits, and zipper or simul-frac timing on top of that physics."
        },
        {
          "type": "p",
          "text": "The net-pressure example uses 8.50 lb/gal fluid at 7,900 feet, ISIP 2,180 psi, and closure 4,650 psi. Hydrostatic is about 3,488 psi and net pressure is about 1,018 psi."
        },
        {
          "type": "p",
          "text": "Breakdown is the peak when the rock first splits. Closure is read later from a shut-in falloff. They are not the same number."
        },
        {
          "type": "p",
          "text": "A step-down test drops rate in steps. Perforation friction falls with the square of rate. Tortuosity usually falls more slowly."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "Which stress does a hydraulic fracture open against, and what fracture direction does that usually make on land wells?",
      "answer": "The smallest of the three stresses. The fracture grows in the plane perpendicular to that stress, which on most land wells is a vertical fracture."
    },
    {
      "question": "Is breakdown pressure the same as closure stress?",
      "answer": "No. Breakdown is the peak when the rock first splits. Closure is the later pressure where the faces come back together, read from a shut-in falloff."
    },
    {
      "question": "Net pressure is climbing slowly at a steady rate. What does that usually mean, and what does a flat or falling net pressure suggest?",
      "answer": "A slow climb usually means contained height and fracture extension. Flat or falling net pressure can mean height growth. A steep climb can mean packing or screen-out."
    },
    {
      "question": "Surface pressure is high, but the fracture is not taking the design rate. What near-well problem can do that?",
      "answer": "A choked fracture, often a poor connection between the perforations and the fracture. A step-down test helps separate that loss from pipe friction. Face damage can also leave a long fracture producing poorly."
    },
    {
      "question": "An offset well takes a pressure jump during the stage. What do you do?",
      "answer": "Tell the treater. An offset well that takes a hit can become live. Follow the pad SOP and stay out of the iron if pressure climbs on the treating well."
    },
    {
      "question": "What hydrostatic and net pressure does the ISIP example produce?",
      "answer": "About 3,488 psi hydrostatic and about 1,018 psi net pressure."
    }
  ],
  calculatorLinks: [
    { label: 'Frac gradient', tab: 'wellbore', toolId: 'wellbore__frac-gradient-related' },
    { label: 'Bottom hole pressure', tab: 'wellbore', toolId: 'wellbore__bottom-hole-pressure-bhp' },
    { label: 'Friction breakdown', tab: 'wellbore', toolId: 'wellbore__friction-loss-breakdown-pipe-friction-solver' }
  ],
  keywords:
    'frac diagnostics seasoned net pressure closure isip dfit mini-frac step-down screenout frac hit height growth',
  relatedBulletinIds: ['field-calc-seasoned', 'running-job-seasoned', 'wellbore'],
};
