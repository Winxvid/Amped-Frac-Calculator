import type { FieldBulletin } from '../types';

export const HOSES_BULLETIN: FieldBulletin = {
  id: 'hoses',
  section: 'hoses',
  level: 'experienced',
  topic: 'hoses',
  sectionLabel: 'Hoses',
  title: 'Suction & Discharge Hoses: 4", 6", and 8" Sizing',
  subtitle: 'Fluid velocity, D² area scaling, safe BPM standards, and high-rate rig-up checks',
  readMinutes: 6,
  accent: '#0f4c5c',
  accentSoft: '#cffafe',
  tldr: [
    'Hose count is a velocity problem: keep suction near ~10.7 ft/s and discharge near ~16.0 ft/s.',
    'Flow area scales with D². 6" is 2.25× a 4" hose; 8" is 4.0×, so it moves 4× the volume at the same velocity.',
    'Standards: 4" 10 / 15 BPM, 6" 22 / 30 BPM, 8" 40 / 55 BPM. Derate suction 15–20% on long or low-head runs.',
  ],
  concepts: [
    'Centrifugal blender and frac-pump suction wants a modest fluid velocity. The 4" baseline of 10 BPM is about 10.7 ft/s. Stay in the ~10–12 ft/s suction band so the pump does not pull a vacuum, cavitate, or collapse a soft hose.',
    'Discharge can run faster because the blender is pushing, not pulling. The 4" baseline of 15 BPM is about 16.0 ft/s. The useful discharge window is about 15–18 ft/s: fast enough to keep slurry moving, slow enough to limit friction spikes, coupling blowouts, and liner washout.',
    'Inside area = π × (ID ÷ 2)², so capacity at a fixed velocity scales with diameter squared. A 6" hose has (6/4)² = 2.25× the area of a 4" hose. An 8" hose has (8/4)² = 4.0× the area, so it carries 4× the BPM at the same ft/s.',
    'Real blenders rarely have unlimited 6" or 8" ports. A common manifold is one 8" port or one or two 6" ports, with the rest 4". Pick the big ports the blender actually has, hook those first, then auto-fill the remaining rate with 4" hoses. Size suction and discharge independently.',
    'On a low-rate job, do not hook every available big port. If the blender has 2× 8" ports and the job is only 35 BPM, one 8" hose covers the rate. Leave the second 8" port capped unless you actually need it.',
    'Velocity shortcut used on location: v (ft/s) ≈ 17.16 × Q (BPM) ÷ D². Check it against the anchors: 4" at 10 BPM ≈ 10.73 ft/s, 4" at 15 BPM ≈ 16.09 ft/s, 6" at 22 BPM ≈ 10.49 ft/s, 6" at 30 BPM ≈ 14.30 ft/s, 8" at 40 BPM ≈ 10.73 ft/s, 8" at 55 BPM ≈ 14.75 ft/s.',
    'In a parallel manifold, flow splits with area. Area weights are 4"=16, 6"=36, 8"=64, so totalAreaWeight = n8×64 + n6×36 + n4×16. Every hooked hose then sees the same velocity: v ≈ 17.16 × total BPM ÷ totalAreaWeight. Always round the 4" fill count up — a partial hose is not a hose.',
    'Long suction runs (50+ ft), tight bends, or low tank head steal NPSH. Derate suction capacity 15–20% (the hose-count card uses −18%) so the blender still sees a flooded suction.',
    'At 2+ PPA, stay on the lower end of the discharge standard. In 6" and 8" slurry bores, keep velocity above ~8–10 ft/s so sand does not settle, and below 18–20 ft/s so rubber liners, camlocks, and hammer unions do not wash out.',
  ],
  referenceTables: [
    {
      caption: 'Safe standard rates and ceilings (anchored to fluid velocity)',
      headers: ['Hose ID', 'Area vs 4"', 'Suction std / max', 'Discharge std / max'],
      rows: [
        ['4"', '1.0×', '10 BPM (~10.7 ft/s) / 10 BPM', '15 BPM (~16.0 ft/s) / 15 BPM'],
        [
          '6"',
          '2.25×',
          '22 BPM (~10.5 ft/s) / 25 BPM short flooded-head only',
          '30 BPM (~14.3 ft/s) / 33–35 BPM clean water',
        ],
        [
          '8"',
          '4.0×',
          '40 BPM (~10.7 ft/s) / 40 BPM',
          '55 BPM (~14.7 ft/s) / 60 BPM — water-hammer risk on sudden shutdown',
        ],
      ],
    },
  ],
  examples: [
    {
      id: 'hose-100-bpm-compare',
      title: 'Rig a 100 BPM job on a blender with one 8" port',
      scenario:
        'The pad needs 100 BPM clean and 100 BPM slurry. The blender has one 8" suction port and one 8" discharge port. The rest of the manifold is 4".',
      formula:
        'Hook the 8" port first, then 4" fill = ceil(remaining BPM ÷ 4" standard). Suction 4" = 10 BPM. Discharge 4" = 15 BPM.',
      steps: [
        {
          label: 'Step 1 — 8" suction covers 40 BPM',
          detail: 'Remaining suction = 100 − 40 = 60 BPM. 4" fill = ceil(60 ÷ 10) = 6. Rig-up: 1 × 8" + 6 × 4" (7 hoses, 40 + 60 BPM).',
        },
        {
          label: 'Step 2 — 8" discharge covers 55 BPM',
          detail: 'Remaining discharge = 100 − 55 = 45 BPM. 4" fill = ceil(45 ÷ 15) = 3. Rig-up: 1 × 8" + 3 × 4" (4 hoses, 55 + 45 BPM).',
        },
        {
          label: 'Step 3 — All-4" fallback',
          detail: 'If the blender has no big ports: suction = ceil(100 ÷ 10) = 10 × 4". Discharge = ceil(100 ÷ 15) = 7 × 4".',
        },
        {
          label: 'Step 4 — Shared suction velocity',
          detail:
            'Area weight = 64 + 6×16 = 160. v ≈ 17.16 × 100 ÷ 160 = 10.73 ft/s across all 7 suction hoses. The 8" carries 40 BPM and each 4" carries 10 BPM.',
        },
      ],
      answer: '100 BPM on 1× 8" ports: suction 1 × 8" + 6 × 4"; discharge 1 × 8" + 3 × 4"',
    },
    {
      id: 'hose-velocity-math',
      title: 'Why parallel hoses share one velocity',
      scenario:
        'A 100 BPM suction manifold is 2 × 6" + 6 × 4". Show the D² split and the shared fluid velocity.',
      formula:
        'totalAreaWeight = n8×64 + n6×36 + n4×16. BPM on a size-D hose = rate × D² / totalAreaWeight. v ≈ 17.16 × rate / totalAreaWeight.',
      steps: [
        {
          label: 'Step 1 — 2× 6" suction fill',
          detail: 'Two 6" hoses cover 44 BPM. Remaining = 56 BPM. 4" fill = ceil(56 ÷ 10) = 6. Rig-up: 2 × 6" + 6 × 4".',
        },
        {
          label: 'Step 2 — Area weight',
          detail: '2×36 + 6×16 = 72 + 96 = 168.',
        },
        {
          label: 'Step 3 — Flow split',
          detail: 'Each 6" carries 100 × 36 / 168 = 21.4 BPM. Each 4" carries 100 × 16 / 168 = 9.5 BPM.',
        },
        {
          label: 'Step 4 — Shared velocity',
          detail: 'v ≈ 17.16 × 100 ÷ 168 = 10.21 ft/s. Every hose in the parallel manifold sees that same velocity because flow followed D².',
        },
      ],
      answer: '2 × 6" + 6 × 4" at 100 BPM shares about 10.2 ft/s across all 8 suction hoses',
    },
    {
      id: 'hose-long-suction-derate',
      title: 'Derate a 50+ ft / low-head mixed suction run',
      scenario:
        'Clean rate is 80 BPM. The blender has one 8" suction port. The run is 60 ft with tight bends and the frac tanks are only half full. Apply the −18% suction derate to every size.',
      formula:
        'Derated capacity = standard × 0.82. 8" → 32.8 BPM. 4" → 8.2 BPM. Fill remaining rate with 4" hoses.',
      steps: [
        {
          label: 'Step 1 — Open-run rig-up',
          detail: 'Without derate, 8" covers 40 BPM and remaining 40 BPM needs 4 × 4". Rig-up: 1 × 8" + 4 × 4".',
        },
        {
          label: 'Step 2 — Apply the −18% derate',
          detail: '8" effective = 32.8 BPM. 4" effective = 8.2 BPM. Field range is 15–20%; this handbook uses 18%.',
        },
        {
          label: 'Step 3 — Derated 4" fill',
          detail: 'Remaining = 80 − 32.8 = 47.2 BPM. ceil(47.2 ÷ 8.2) = 6. Rig-up: 1 × 8" + 6 × 4".',
        },
        {
          label: 'Step 4 — Why the extra hoses',
          detail: 'The extra 4" hoses buy back the head lost to length, bends, and low tank level so the blender still sees a flooded suction.',
        },
      ],
      answer: 'Derated 80 BPM on 1× 8" suction: 1 × 8" + 6 × 4" (open-run count was 1 × 8" + 4 × 4")',
    },
  ],
  troubleshooting: [
    {
      see: 'Suction hose flattening, blender cavitation, or falling suction pressure',
      cause: 'Too few suction hoses, velocity over the ceiling, a long/low-head run that was not derated, or a kinked hose',
      action: 'Add suction capacity, derate 15–20% on 50+ ft or low-tank jobs, straighten bends, and drop rate until suction recovers.',
    },
    {
      see: 'Sand dropping out in 6" or 8" discharge hose',
      cause: 'Slurry velocity fell below ~8–10 ft/s in the larger bore',
      action: 'Raise rate per hose, reduce hose count only if velocity stays above the settling window, or step down to a smaller discharge ID.',
    },
    {
      see: 'Washed camlocks, hammer unions, or discharge hose liners',
      cause: 'Discharge velocity above ~18–20 ft/s, especially at 2+ PPA',
      action: 'Add discharge hoses or drop dirty rate. Stay on the standard BPM, not the clean-water ceiling, once sand is in the fluid.',
    },
    {
      see: 'Hose jump or iron hammer on a sudden shutdown',
      cause: 'High-velocity 8" discharge — 60 BPM is already ~16 ft/s and the fluid column has massive momentum',
      action: 'Stay at or under the 55 BPM 8" standard when you can, keep the 60 BPM ceiling for short clean-water bursts, and shut down in a controlled ramp.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Do not starve suction',
      body: 'A collapsed suction hose or cavitating blender can send air and a pressure spike to the frac pumps. If suction velocity is over the ceiling, add hoses or come down on rate before the stage continues.',
    },
    {
      tone: 'amber',
      title: 'Respect bend radius and live discharge',
      body: '6" hardwall wants about 16–31 in minimum bend radius; 8" about 18–32 in, depending on the manufacturer. Tight bends kink hose and can vacuum-collapse suction. Treat every discharge hose as live iron.',
    },
  ],
  sections: [
    {
      "id": "hoses-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "Centrifugal blender and frac-pump suction wants a modest fluid velocity. The 4\" baseline of 10 BPM is about 10.7 ft/s. Stay in the ~10–12 ft/s suction band so the pump does not pull a vacuum, cavitate, or collapse a soft hose."
        }
      ]
    },
    {
      "id": "hoses-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Discharge can run faster because the blender is pushing, not pulling. The 4\" baseline of 15 BPM is about 16.0 ft/s. The useful discharge window is about 15–18 ft/s: fast enough to keep slurry moving, slow enough to limit friction spikes, coupling blowouts, and liner washout."
        },
        {
          "type": "p",
          "text": "Inside area = π × (ID ÷ 2)², so capacity at a fixed velocity scales with diameter squared. A 6\" hose has (6/4)² = 2.25× the area of a 4\" hose. An 8\" hose has (8/4)² = 4.0× the area, so it carries 4× the BPM at the same ft/s on hoses."
        },
        {
          "type": "p",
          "text": "Worked example on hoses, Rig a 100 BPM job on a blender with one 8\" port. The pad needs 100 BPM clean and 100 BPM slurry. The blender has one 8\" suction port and one 8\" discharge port. The rest of the manifold is 4\"."
        },
        {
          "type": "p",
          "text": "The relationship used on hoses is: Hook the 8\" port first, then 4\" fill = ceil(remaining BPM ÷ 4\" standard). Suction 4\" = 10 BPM. Discharge 4\" = 15 BPM."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on hoses in order. Step 1 — 8\" suction covers 40 BPM: Remaining suction = 100 − 40 = 60 BPM. 4\" fill = ceil(60 ÷ 10) = 6. Rig-up: 1 × 8\" + 6 × 4\" (7 hoses, 40 + 60 BPM). Step 2 — 8\" discharge covers 55 BPM: Remaining discharge = 100 − 55 = 45 BPM. 4\" fill = ceil(45 ÷ 15) = 3. Rig-up: 1 × 8\" + 3 × 4\" (4 hoses, 55 + 45 BPM). Step 3 — All-4\" fallback: If the blender has no big ports: suction = ceil(100 ÷ 10) = 10 × 4\" on hoses. Discharge = ceil(100 ÷ 15) = 7 × 4\". Step 4 — Shared suction velocity: Area weight = 64 + 6×16 = 160. v ≈ 17.16 × 100 ÷ 160 = 10.73 ft/s across all 7 suction hoses. The 8\" carries 40 BPM and each 4\" carries 10 BPM."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on hoses is: 100 BPM on 1× 8\" ports: suction 1 × 8\" + 6 × 4\"; discharge 1 × 8\" + 3 × 4\". If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "hoses-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Real blenders rarely have unlimited 6\" or 8\" ports. A common manifold is one 8\" port or one or two 6\" ports, with the rest 4\". Pick the big ports the blender actually has, hook those first, then auto-fill the remaining rate with 4\" hoses. Size suction and discharge independently."
        },
        {
          "type": "p",
          "text": "On a low-rate job, do not hook every available big port. If the blender has 2× 8\" ports and the job is only 35 BPM, one 8\" hose covers the rate on hoses. Leave the second 8\" port capped unless you actually need it."
        }
      ]
    },
    {
      "id": "hoses-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1 on hoses: Suction hose flattening, blender cavitation, or falling suction pressure. A likely cause on hoses is Too few suction hoses, velocity over the ceiling, a long/low-head run that was not derated, or a kinked hose. The action on hoses is Add suction capacity, derate 15–20% on 50+ ft or low-tank jobs, straighten bends, and drop rate until suction recovers."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on hoses: Sand dropping out in 6\" or 8\" discharge hose. A likely cause on hoses is Slurry velocity fell below ~8–10 ft/s in the larger bore. The action on hoses is Raise rate per hose, reduce hose count only if velocity stays above the settling window, or step down to a smaller discharge ID."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on hoses: Washed camlocks, hammer unions, or discharge hose liners. A likely cause on hoses is Discharge velocity above ~18–20 ft/s, especially at 2+ PPA. The action on hoses is Add discharge hoses or drop dirty rate. Stay on the standard BPM, not the clean-water ceiling, once sand is in the fluid."
        },
        {
          "type": "p",
          "text": "Trouble sign 4 on hoses: Hose jump or iron hammer on a sudden shutdown. A likely cause on hoses is High-velocity 8\" discharge — 60 BPM is already ~16 ft/s and the fluid column has massive momentum. The action on hoses is Stay at or under the 55 BPM 8\" standard when you can, keep the 60 BPM ceiling for short clean-water bursts, and shut down in a controlled ramp."
        },
        {
          "type": "p",
          "text": "Velocity shortcut used on location: v (ft/s) ≈ 17.16 × Q (BPM) ÷ D². Check it against the anchors: 4\" at 10 BPM ≈ 10.73 ft/s, 4\" at 15 BPM ≈ 16.09 ft/s, 6\" at 22 BPM ≈ 10.49 ft/s, 6\" at 30 BPM ≈ 14.30 ft/s, 8\" at 40 BPM ≈ 10.73 ft/s, 8\" at 55 BPM ≈ 14.75 ft/s on hoses."
        }
      ]
    },
    {
      "id": "hoses-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example on hoses, Why parallel hoses share one velocity. A 100 BPM suction manifold is 2 × 6\" + 6 × 4\". Show the D² split and the shared fluid velocity."
        },
        {
          "type": "p",
          "text": "The relationship used on hoses is: totalAreaWeight = n8×64 + n6×36 + n4×16. BPM on a size-D hose = rate × D² / totalAreaWeight. v ≈ 17.16 × rate / totalAreaWeight."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on hoses in order. Step 1 — 2× 6\" suction fill: Two 6\" hoses cover 44 BPM. Remaining = 56 BPM. 4\" fill = ceil(56 ÷ 10) = 6. Rig-up: 2 × 6\" + 6 × 4\". Step 2 — Area weight: 2×36 + 6×16 = 72 + 96 = 168. Step 3 — Flow split: Each 6\" carries 100 × 36 / 168 = 21.4 BPM. Each 4\" carries 100 × 16 / 168 = 9.5 BPM. Step 4 — Shared velocity: v ≈ 17.16 × 100 ÷ 168 = 10.21 ft/s. Every hose in the parallel manifold sees that same velocity because flow followed D²."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on hoses is: 2 × 6\" + 6 × 4\" at 100 BPM shares about 10.2 ft/s across all 8 suction hoses. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on hoses, Derate a 50+ ft / low-head mixed suction run. Clean rate is 80 BPM. The blender has one 8\" suction port. The run is 60 ft with tight bends and the frac tanks are only half full. Apply the −18% suction derate to every size."
        },
        {
          "type": "p",
          "text": "The relationship used on hoses is: Derated capacity = standard × 0.82. 8\" → 32.8 BPM. 4\" → 8.2 BPM. Fill remaining rate with 4\" hoses."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on hoses in order. Step 1 — Open-run rig-up: Without derate, 8\" covers 40 BPM and remaining 40 BPM needs 4 × 4\" on hoses. Rig-up: 1 × 8\" + 4 × 4\". Step 2 — Apply the −18% derate: 8\" effective = 32.8 BPM. 4\" effective = 8.2 BPM. Field range is 15–20%; this handbook uses 18%. Step 3 — Derated 4\" fill: Remaining = 80 − 32.8 = 47.2 BPM. ceil(47.2 ÷ 8.2) = 6. Rig-up: 1 × 8\" + 6 × 4\". Step 4 — Why the extra hoses: The extra 4\" hoses buy back the head lost to length, bends, and low tank level so the blender still sees a flooded suction."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on hoses is: Derated 80 BPM on 1× 8\" suction: 1 × 8\" + 6 × 4\" (open-run count was 1 × 8\" + 4 × 4\"). If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "hoses-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on hoses, Do not starve suction: A collapsed suction hose or cavitating blender can send air and a pressure spike to the frac pumps. If suction velocity is over the ceiling, add hoses or come down on rate before the stage continues."
        },
        {
          "type": "p",
          "text": "Safety check on hoses, Respect bend radius and live discharge: 6\" hardwall wants about 16–31 in minimum bend radius; 8\" about 18–32 in, depending on the manufacturer. Tight bends kink hose and can vacuum-collapse suction. Treat every discharge hose as live iron."
        },
        {
          "type": "list",
          "items": [
            "Before the step on hoses, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on hoses, call rate and pressure with the units attached.",
            "After the step on hoses, write what actually happened, including any reading that did not match the ticket."
          ]
        }
      ]
    },
    {
      "id": "hoses-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call on hoses names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on hoses."
        },
        {
          "type": "p",
          "text": "Handoff on hoses: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained on hoses."
        }
      ]
    },
    {
      "id": "hoses-s8",
      "heading": "Common mistakes",
      "blocks": []
    }
  ],
  selfCheck: [
    {
      "question": "On hoses, what is the working rule in concept 1?",
      "answer": "Centrifugal blender and frac-pump suction wants a modest fluid velocity. The 4\" baseline of 10 BPM is about 10.7 ft/s. Stay in the ~10–12 ft/s suction band so the pump does not pull a vacuum, cavitate, or collapse a soft hose."
    },
    {
      "question": "On hoses, what is the working rule in concept 2?",
      "answer": "Discharge can run faster because the blender is pushing, not pulling. The 4\" baseline of 15 BPM is about 16.0 ft/s. The useful discharge window is about 15–18 ft/s: fast enough to keep slurry moving, slow enough to limit friction spikes, coupling blowouts, and liner washout."
    },
    {
      "question": "On hoses, what is the working rule in concept 3?",
      "answer": "Inside area = π × (ID ÷ 2)², so capacity at a fixed velocity scales with diameter squared. A 6\" hose has (6/4)² = 2.25× the area of a 4\" hose. An 8\" hose has (8/4)² = 4.0× the area, so it carries 4× the BPM at the same ft/s."
    },
    {
      "question": "On hoses, what is the working rule in concept 4?",
      "answer": "Real blenders rarely have unlimited 6\" or 8\" ports. A common manifold is one 8\" port or one or two 6\" ports, with the rest 4\". Pick the big ports the blender actually has, hook those first, then auto-fill the remaining rate with 4\" hoses. Size suction and discharge independently."
    },
    {
      "question": "On hoses, what is the working rule in concept 5?",
      "answer": "On a low-rate job, do not hook every available big port. If the blender has 2× 8\" ports and the job is only 35 BPM, one 8\" hose covers the rate. Leave the second 8\" port capped unless you actually need it."
    },
    {
      "question": "On hoses, what answer does the example 'Rig a 100 BPM job on a blender with one 8\" port' produce?",
      "answer": "100 BPM on 1× 8\" ports: suction 1 × 8\" + 6 × 4\"; discharge 1 × 8\" + 3 × 4\""
    }
  ],
  calculatorLinks: [
    {
      label: 'Suction / Discharge Hose Count',
      tab: 'hp',
      toolId: 'hp__suction-discharge-hose-count',
    },
    { label: 'Open HP calculators', tab: 'hp' },
  ],
  keywords:
    'suction discharge hose 4 inch 6 inch 8 inch velocity ft/s bpm cavitation slurry derate bend radius water hammer manifold',
};
