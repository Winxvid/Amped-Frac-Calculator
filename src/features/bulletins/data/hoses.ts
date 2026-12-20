import type { FieldBulletin } from '../types';

export const HOSES_BULLETIN: FieldBulletin = {
  id: 'hoses',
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
    'That is why high-rate pads mix sizes. An 8" or 6" suction feed can replace a bundle of 4" hoses, while discharge may still be 4" or 6" depending on iron, unions, and slurry PPA. Size suction and discharge independently.',
    'Velocity shortcut used on location: v (ft/s) ≈ 17.16 × Q (BPM) ÷ D². Check it against the anchors: 4" at 10 BPM ≈ 10.73 ft/s, 4" at 15 BPM ≈ 16.09 ft/s, 6" at 22 BPM ≈ 10.49 ft/s, 6" at 30 BPM ≈ 14.30 ft/s, 8" at 40 BPM ≈ 10.73 ft/s, 8" at 55 BPM ≈ 14.75 ft/s.',
    'Hose count = ceil(target BPM ÷ effective BPM per hose). After you pick the count, actual BPM per hose = rate ÷ count, and actual velocity uses that per-hose rate. Always round hose count up — a partial hose is not a hose.',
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
      title: 'Size 4", 6", and 8" hoses for a 100 BPM job',
      scenario:
        'The pad needs 100 BPM clean on suction and 100 BPM slurry on discharge. Compare hose counts if both sides stay on 4", then if both sides step up to 6" or 8".',
      formula: 'Hoses = ceil(rate ÷ standard BPM per hose). 4": 10 / 15. 6": 22 / 30. 8": 40 / 55.',
      steps: [
        {
          label: 'Step 1 — 4" suction and discharge',
          detail: 'Suction = ceil(100 ÷ 10) = 10 hoses. Discharge = ceil(100 ÷ 15) = 7 hoses.',
        },
        {
          label: 'Step 2 — 6" suction and discharge',
          detail: 'Suction = ceil(100 ÷ 22) = 5 hoses. Discharge = ceil(100 ÷ 30) = 4 hoses.',
        },
        {
          label: 'Step 3 — 8" suction and discharge',
          detail: 'Suction = ceil(100 ÷ 40) = 3 hoses. Discharge = ceil(100 ÷ 55) = 2 hoses.',
        },
        {
          label: 'Step 4 — Check actual BPM per hose',
          detail:
            '4" suction runs 10.0 BPM/hose. 6" suction runs 20.0 BPM/hose. 8" suction runs 33.3 BPM/hose. All sit at or under the standard, which is the point of rounding up.',
        },
      ],
      answer: 'At 100 BPM: 10× 4" / 5× 6" / 3× 8" suction; 7× 4" / 4× 6" / 2× 8" discharge',
    },
    {
      id: 'hose-velocity-math',
      title: 'Check fluid velocity with v ≈ 17.16 × Q / D²',
      scenario:
        'A 6" suction hose is carrying 22 BPM and a 6" discharge hose is carrying 30 BPM. Confirm both velocities before the stage.',
      formula: 'v (ft/s) ≈ 17.16 × Q (BPM) ÷ D². Exact geometry uses 42 gal/bbl and 7.48052 gal/ft³.',
      steps: [
        {
          label: 'Step 1 — 6" suction at the 22 BPM standard',
          detail: '17.16 × 22 ÷ 36 = 10.49 ft/s. That sits in the ~10–12 ft/s suction band.',
        },
        {
          label: 'Step 2 — 6" discharge at the 30 BPM standard',
          detail: '17.16 × 30 ÷ 36 = 14.30 ft/s. That is under the ~16 ft/s 4" discharge anchor and leaves room for slurry.',
        },
        {
          label: 'Step 3 — Same check on the 4" baselines',
          detail: '4" at 10 BPM: 17.16 × 10 ÷ 16 = 10.73 ft/s. 4" at 15 BPM: 17.16 × 15 ÷ 16 = 16.09 ft/s.',
        },
        {
          label: 'Step 4 — 8" standards',
          detail: '8" at 40 BPM: 17.16 × 40 ÷ 64 = 10.73 ft/s suction. 8" at 55 BPM: 17.16 × 55 ÷ 64 = 14.75 ft/s discharge.',
        },
      ],
      answer: '6" suction 10.49 ft/s; 6" discharge 14.30 ft/s — both inside the safe velocity windows',
    },
    {
      id: 'hose-long-suction-derate',
      title: 'Derate a 50+ ft / low-head 6" suction run',
      scenario:
        'Clean rate is 80 BPM. Suction is 6" hardwall, but the run is 60 ft with two tight bends and the frac tanks are only half full. Apply the long-run derate.',
      formula:
        'Effective suction BPM/hose = standard × (1 − 0.18). Hoses = ceil(clean BPM ÷ effective BPM/hose).',
      steps: [
        {
          label: 'Step 1 — Open-run count',
          detail: 'Without derate, 6" suction is 22 BPM/hose. ceil(80 ÷ 22) = 4 hoses.',
        },
        {
          label: 'Step 2 — Apply the −18% derate',
          detail: '22 × 0.82 = 18.04 BPM/hose effective. The field range is 15–20%; this handbook uses 18%.',
        },
        {
          label: 'Step 3 — Derated hose count',
          detail: 'ceil(80 ÷ 18.04) = 5 hoses. The extra hose buys back the head lost to length, bends, and low tank level.',
        },
        {
          label: 'Step 4 — Recheck velocity',
          detail: '80 ÷ 5 = 16.0 BPM/hose. 17.16 × 16 ÷ 36 = 7.63 ft/s, comfortably under the 6" suction ceiling.',
        },
      ],
      answer: 'Use 5× 6" suction hoses on the derated 80 BPM run (4× would be the open-run count)',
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
