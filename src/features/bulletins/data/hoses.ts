import type { FieldBulletin } from '../types';

export const HOSES_BULLETIN: FieldBulletin = {
  id: 'hoses',
  section: 'hoses',
  level: 'experienced',
  topic: 'hoses',
  sectionLabel: 'Hoses',
  title: 'Suction & Discharge Hoses: 4", 6", and 8" Sizing',
  subtitle: 'Fluid velocity, D² area scaling, safe BPM standards, and high-rate rig-up checks',
  readMinutes: 16,
  accent: '#0f4c5c',
  accentSoft: '#cffafe',
  presentation: 'manual',
  outcomes: [
    'Size suction and discharge hose counts from the standard BPM for each hose size.',
    'Check fluid velocity with the 17.16 shortcut and the D² area split.',
    'Derate a long or low-head suction run before the hose count is called final.',
  ],
  tldr: [
    'Hose count is a velocity problem: keep suction near ~10.7 ft/s and discharge near ~16.0 ft/s.',
    'Flow area scales with D². 6" is 2.25× a 4" hose; 8" is 4.0×, so it moves 4× the volume at the same velocity.',
    'Standards: 4" 10 / 15 BPM, 6" 22 / 30 BPM, 8" 40 / 55 BPM. Derate suction 15–20% on long or low-head runs.',
  ],
  concepts: [
    'Suction wants about 10 to 12 ft/s.',
    'Discharge can run faster because the blender is pushing.',
    'Hose area scales with diameter squared.',
    'Parallel hoses share one velocity.',
    'Long or low-head suction runs are derated.',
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
      id: 'hose-velocity',
      heading: 'Hose count is a velocity problem',
      blocks: [
        {
          type: 'p',
          text: 'Centrifugal blender and frac-pump suction wants a modest fluid velocity. The 4" baseline of 10 BPM is about 10.7 ft/s. Stay in the 10 to 12 ft/s suction band so the pump does not pull a vacuum, cavitate, or collapse a soft hose.',
        },
        {
          type: 'p',
          text: 'Discharge can run faster because the blender is pushing, not pulling. The 4" baseline of 15 BPM is about 16.0 ft/s. The useful discharge window is about 15 to 18 ft/s: fast enough to keep slurry moving, slow enough to limit friction spikes, coupling blowouts, and liner washout.',
        },
        { type: 'figure', figure: 'hose-velocity' },
        {
          type: 'formula',
          expression: 'Velocity (ft/s) ≈ 17.16 × BPM ÷ D²',
          variables: [
            { symbol: 'BPM', meaning: 'Rate in that hose' },
            { symbol: 'D', meaning: 'Hose inside diameter in inches' },
          ],
        },
        {
          type: 'p',
          text: 'Check the shortcut against the anchors: 4" at 10 BPM is about 10.73 ft/s, 4" at 15 BPM is about 16.09 ft/s, 6" at 22 BPM is about 10.49 ft/s, 6" at 30 BPM is about 14.30 ft/s, 8" at 40 BPM is about 10.73 ft/s, and 8" at 55 BPM is about 14.75 ft/s.',
        },
        {
          type: 'table',
          table: {
            caption: 'Safe standard rates and ceilings, anchored to fluid velocity',
            headers: ['Hose ID', 'Area vs 4"', 'Suction std / max', 'Discharge std / max'],
            rows: [
              ['4"', '1.0×', '10 BPM (~10.7 ft/s) / 10 BPM', '15 BPM (~16.0 ft/s) / 15 BPM'],
              ['6"', '2.25×', '22 BPM (~10.5 ft/s) / 25 BPM short flooded-head only', '30 BPM (~14.3 ft/s) / 33–35 BPM clean water'],
              ['8"', '4.0×', '40 BPM (~10.7 ft/s) / 40 BPM', '55 BPM (~14.7 ft/s) / 60 BPM, water-hammer risk on sudden shutdown'],
            ],
          },
        },
      ],
    },
    {
      id: 'hose-area',
      heading: 'Area scales with diameter squared',
      blocks: [
        {
          type: 'p',
          text: 'Inside area = π × (ID ÷ 2)², so capacity at a fixed velocity scales with diameter squared. A 6" hose has (6/4)² = 2.25 times the area of a 4" hose. An 8" hose has (8/4)² = 4.0 times the area, so it carries 4 times the BPM at the same ft/s.',
        },
        {
          type: 'p',
          text: 'Area weights used on location are 4" = 16, 6" = 36, and 8" = 64. Those weights are the diameters squared. A manifold’s total area weight is the sum of the hooked hoses.',
        },
        {
          type: 'table',
          table: {
            caption: 'Area weight and suction standard by hose size',
            headers: ['Hose', 'D² weight', 'Suction standard, BPM', 'Discharge standard, BPM'],
            rows: [
              ['4"', '16', '10', '15'],
              ['6"', '36', '22', '30'],
              ['8"', '64', '40', '55'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Real blenders rarely have unlimited 6" or 8" ports. A common manifold is one 8" port or one or two 6" ports, with the rest 4". Use the large ports that are actually on the blender, then make up the rest of the rate with 4" hose. Size suction and discharge independently.',
        },
        {
          type: 'p',
          text: 'On a low-rate job, do not hook every available big port. If the blender has two 8" ports and the job is only 35 BPM, one 8" hose covers the rate. Leave the second 8" port capped unless the rate needs it.',
        },
      ],
    },
    {
      id: 'hose-count',
      heading: 'Counting hoses for a 100 BPM job',
      blocks: [
        {
          type: 'p',
          text: 'Hook the 8" port first, then fill the remaining rate with 4" hoses. Suction 4" standard is 10 BPM. Discharge 4" standard is 15 BPM. Always round the 4" fill count up. A partial hose is not a hose.',
        },
        {
          type: 'p',
          text: 'On the 100 BPM example with one 8" port, suction remaining after the 8" hose is 60 BPM, and ceil(60 ÷ 10) = 6. Suction is 1 × 8" + 6 × 4". Discharge remaining after the 8" hose is 45 BPM, and ceil(45 ÷ 15) = 3. Discharge is 1 × 8" + 3 × 4".',
        },
        {
          type: 'p',
          text: 'With no large ports, the 100 BPM fallback is ten 4" suction hoses and seven 4" discharge hoses. Size the two sides separately. A suction count is not a discharge count.',
        },
        {
          type: 'p',
          text: 'The shared suction velocity on 1 × 8" + 6 × 4" at 100 BPM uses area weight 64 + 6 × 16 = 160. Velocity ≈ 17.16 × 100 ÷ 160 = 10.73 ft/s. The 8" hose carries 40 BPM and each 4" hose carries 10 BPM.',
        },
      ],
    },
    {
      id: 'hose-parallel',
      heading: 'Parallel hoses share one velocity',
      blocks: [
        {
          type: 'p',
          text: 'In a parallel manifold, flow splits with area. Total area weight = n8 × 64 + n6 × 36 + n4 × 16. Every hooked hose then sees the same velocity: v ≈ 17.16 × total BPM ÷ total area weight.',
        },
        {
          type: 'formula',
          expression: 'Shared velocity ≈ 17.16 × total BPM ÷ total area weight',
          variables: [
            { symbol: 'total BPM', meaning: 'Rate through the manifold' },
            { symbol: 'total area weight', meaning: 'Sum of D² for every hooked hose' },
          ],
        },
        {
          type: 'p',
          text: 'The 2 × 6" + 6 × 4" suction example has area weight 2 × 36 + 6 × 16 = 168. Each 6" hose carries 100 × 36 ÷ 168 = 21.4 BPM. Each 4" hose carries 100 × 16 ÷ 168 = 9.5 BPM. Shared velocity ≈ 17.16 × 100 ÷ 168 = 10.21 ft/s.',
        },
        {
          type: 'p',
          text: 'Two 6" hoses cover 44 BPM at the suction standard. Remaining rate is 56 BPM, and ceil(56 ÷ 10) = 6. The rig-up is 2 × 6" + 6 × 4". The shared velocity stays near the suction band because the flow followed diameter squared.',
        },
      ],
    },
    {
      id: 'hose-derate',
      heading: 'Derating a long or low-head suction run',
      blocks: [
        {
          type: 'p',
          text: 'Long suction runs of 50 ft or more, tight bends, or low tank head steal NPSH. Derate suction capacity 15 to 20 percent. The hose-count card uses 18 percent, so derated capacity = standard × 0.82.',
        },
        {
          type: 'formula',
          expression: 'Derated suction BPM = standard BPM × 0.82',
          variables: [
            { symbol: 'standard BPM', meaning: 'Open-run suction standard for that hose size' },
            { symbol: '0.82', meaning: '18 percent derate used by this handbook' },
          ],
        },
        {
          type: 'p',
          text: 'The 80 BPM derate example later drops the 8" hose to 32.8 BPM and each 4" hose to 8.2 BPM, and the derated suction count becomes one 8" hose plus six 4" hoses. The open-run count was one 8" hose plus four 4" hoses.',
        },
        {
          type: 'p',
          text: 'Those extra 4" hoses restore the head lost to the long run, the bends, and the low tanks. A starved suction can collapse a hose or cavitate the blender, and the frac pumps can then see air.',
        },
      ],
    },
    {
      id: 'hose-slurry',
      heading: 'Slurry, washout, and water hammer',
      blocks: [
        {
          type: 'p',
          text: 'At 2+ PPA, stay on the lower end of the discharge standard. In 6" and 8" slurry bores, keep velocity above about 8 to 10 ft/s so sand does not settle, and below 18 to 20 ft/s so rubber liners, camlocks, and hammer unions do not wash out.',
        },
        {
          type: 'p',
          text: 'Sand dropping out in a 6" or 8" discharge hose means slurry velocity fell below that settling window. Put more rate through each remaining hose, or move to a smaller discharge bore, and keep the slurry above the settling speed.',
        },
        {
          type: 'p',
          text: 'Washed fittings or liners mean discharge velocity is above about 18 to 20 ft/s, especially at 2+ PPA. Add discharge hoses or drop dirty rate. Once sand is in the fluid, use the standard BPM rather than the clean-water ceiling.',
        },
        {
          type: 'p',
          text: 'An 8" discharge at 60 BPM is already about 16 ft/s, and the fluid column has a large momentum. Prefer the 55 BPM 8" standard. Keep 60 BPM for short clean-water bursts, and ramp the shutdown.',
        },
        {
          type: 'p',
          text: 'Treat every discharge hose as live iron. A hose that jumps on shutdown is carrying momentum, not just pressure. Ramp the rate down. Do not slam the pumps off a high-velocity 8" discharge.',
        },
      ],
    },
    {
      id: 'hose-rigup',
      heading: 'Rig-up checks before the hose count is final',
      blocks: [
        {
          type: 'p',
          text: 'Walk the hooked hoses. A kinked suction hose, a tight bend, or a hose lying across a sharp edge can collapse even when the count looks right. Straighten the run before rate is raised.',
        },
        {
          type: 'p',
          text: '6" hardwall wants about 16 to 31 in minimum bend radius. 8" hardwall wants about 18 to 32 in, depending on the manufacturer. A bend tighter than that kinks the hose and can vacuum-collapse suction.',
        },
        {
          type: 'p',
          text: 'Confirm the blender ports that are actually open. A hose count that assumes an 8" port the blender does not have will starve suction. Count the ports on the blender, not the ports on the drawing.',
        },
        {
          type: 'p',
          text: 'Size suction and discharge independently, then say both counts. A usable call names both sides, the hose sizes, and the rate. “Hoses are hooked” is not a call.',
        },
        {
          type: 'list',
          items: [
            'Hook the big ports the blender actually has.',
            'Fill the remaining rate with 4" hoses, rounding up.',
            'Derate suction on a long, bent, or low-head run.',
            'Check bend radius and look for kinks before rate comes up.',
          ],
        },
      ],
    },
    {
      id: 'hose-watch',
      heading: 'What to watch after the hoses are hooked',
      blocks: [
        {
          type: 'p',
          text: 'Watch suction pressure, hose shape, and blender sound together. A flattening suction hose, a falling suction pressure, or a cavitating blender means suction velocity is too high, the run was not derated, or a hose is kinked.',
        },
        {
          type: 'p',
          text: 'Add suction hoses, apply the derate, open up the bends, and come down on rate until suction pressure returns. Do not keep pumping a starving suction into the frac pumps.',
        },
        {
          type: 'p',
          text: 'On the discharge side, watch for sand settling in the big hoses and for washed fittings. Settling means velocity is too low for that bore. Washout means velocity is too high, especially with sand in the fluid.',
        },
        {
          type: 'p',
          text: 'On the handoff, say suction or discharge, hose size, count, and rate. On the next shift, the hand needs the rig-up that is actually hooked up and any hose that is soft, jumping, or leaking.',
        },
        {
          type: 'p',
          text: 'If rate changes, recheck velocity. A hose count that was right at 60 BPM can be short at 100 BPM. Recalculate the count before the rate is raised, and add hoses before the pumps see the higher rate.',
        },
        {
          type: 'p',
          text: 'The velocity shortcut is about 17.16 times BPM divided by diameter squared. Check it against the anchors before a hose count is called final. A count that puts suction well above 12 ft/s is not finished.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'hose-100-bpm-compare',
      title: 'Rig a 100 BPM job on a blender with one 8" port',
      scenario: 'The pad needs 100 BPM clean and 100 BPM slurry. The blender has one 8" suction port and one 8" discharge port. The rest of the manifold is 4".',
      formula: 'Hook the 8" port first, then 4" fill = ceil(remaining BPM ÷ 4" standard). Suction 4" = 10 BPM. Discharge 4" = 15 BPM.',
      steps: [
        { label: '8" suction covers 40 BPM', detail: 'Remaining suction = 100 − 40 = 60 BPM. 4" fill = ceil(60 ÷ 10) = 6. Rig-up: 1 × 8" + 6 × 4".' },
        { label: '8" discharge covers 55 BPM', detail: 'Remaining discharge = 100 − 55 = 45 BPM. 4" fill = ceil(45 ÷ 15) = 3. Rig-up: 1 × 8" + 3 × 4".' },
        { label: 'All-4" fallback', detail: 'If the blender has no big ports: suction = ceil(100 ÷ 10) = 10 × 4". Discharge = ceil(100 ÷ 15) = 7 × 4".' },
        { label: 'Shared suction velocity', detail: 'Area weight = 64 + 6×16 = 160. v ≈ 17.16 × 100 ÷ 160 = 10.73 ft/s.' },
      ],
      answer: '100 BPM on 1× 8" ports: suction 1 × 8" + 6 × 4"; discharge 1 × 8" + 3 × 4"',
    },
    {
      id: 'hose-velocity-math',
      title: 'Why parallel hoses share one velocity',
      scenario: 'A 100 BPM suction manifold is 2 × 6" + 6 × 4". Show the D² split and the shared fluid velocity.',
      formula: 'totalAreaWeight = n8×64 + n6×36 + n4×16. BPM on a size-D hose = rate × D² / totalAreaWeight. v ≈ 17.16 × rate / totalAreaWeight.',
      steps: [
        { label: '2× 6" suction fill', detail: 'Two 6" hoses cover 44 BPM. Remaining = 56 BPM. 4" fill = ceil(56 ÷ 10) = 6. Rig-up: 2 × 6" + 6 × 4".' },
        { label: 'Area weight', detail: '2×36 + 6×16 = 72 + 96 = 168.' },
        { label: 'Flow split', detail: 'Each 6" carries 100 × 36 / 168 = 21.4 BPM. Each 4" carries 100 × 16 / 168 = 9.5 BPM.' },
        { label: 'Shared velocity', detail: 'v ≈ 17.16 × 100 ÷ 168 = 10.21 ft/s.' },
      ],
      answer: '2 × 6" + 6 × 4" at 100 BPM shares about 10.2 ft/s across all 8 suction hoses',
    },
    {
      id: 'hose-long-suction-derate',
      title: 'Derate a 50+ ft / low-head mixed suction run',
      scenario: 'Clean rate is 80 BPM. The blender has one 8" suction port. The run is 60 ft with tight bends and the frac tanks are only half full. Apply the −18% suction derate to every size.',
      formula: 'Derated capacity = standard × 0.82. 8" → 32.8 BPM. 4" → 8.2 BPM. Fill remaining rate with 4" hoses.',
      steps: [
        { label: 'Open-run rig-up', detail: 'Without derate, 8" covers 40 BPM and remaining 40 BPM needs 4 × 4". Rig-up: 1 × 8" + 4 × 4".' },
        { label: 'Apply the −18% derate', detail: '8" effective = 32.8 BPM. 4" effective = 8.2 BPM. Field range is 15–20%; this handbook uses 18%.' },
        { label: 'Derated 4" fill', detail: 'Remaining = 80 − 32.8 = 47.2 BPM. ceil(47.2 ÷ 8.2) = 6. Rig-up: 1 × 8" + 6 × 4".' },
        { label: 'Why the extra hoses', detail: 'The extra 4" hoses buy back the head lost to length, bends, and low tank level so the blender still sees a flooded suction.' },
      ],
      answer: 'Derated 80 BPM on 1× 8" suction: 1 × 8" + 6 × 4" (open-run count was 1 × 8" + 4 × 4")',
    },
  ],
  troubleshooting: [
    {
      see: 'Suction hose flattening, blender cavitation, or falling suction pressure',
      cause: 'Too few suction hoses, velocity over the ceiling, a long or low-head run that was not derated, or a kinked hose',
      action: 'Add suction capacity, derate 15–20% on 50+ ft or low-tank jobs, straighten bends, and drop rate until suction recovers.',
    },
    {
      see: 'Sand dropping out in 6" or 8" discharge hose',
      cause: 'Slurry velocity fell below about 8–10 ft/s in the larger bore',
      action: 'Raise rate per hose, reduce hose count only if velocity stays above the settling window, or step down to a smaller discharge ID.',
    },
    {
      see: 'Washed camlocks, hammer unions, or discharge hose liners',
      cause: 'Discharge velocity above about 18–20 ft/s, especially at 2+ PPA',
      action: 'Add discharge hoses or drop dirty rate. Stay on the standard BPM once sand is in the fluid.',
    },
    {
      see: 'Hose jump or iron hammer on a sudden shutdown',
      cause: 'High-velocity 8" discharge and a fluid column with large momentum',
      action: 'Stay at or under the 55 BPM 8" standard when you can, and shut down in a controlled ramp.',
    },
  ],
  selfCheck: [
    {
      question: 'What suction velocity band does this handbook use?',
      answer: 'About 10 to 12 ft/s, which is the band around the 4 inch suction standard.',
    },
    {
      question: 'What discharge window does this handbook use on 4 inch hose?',
      answer: 'About 15 to 18 ft/s. Too slow lets slurry settle. Too fast raises friction and washout.',
    },
    {
      question: 'How much more area does a 6 inch hose and an 8 inch hose have than a 4 inch hose?',
      answer: 'A 6 inch hose has 2.25 times the area. An 8 inch hose has 4.0 times the area.',
    },
    {
      question: 'How do you rig 100 BPM on a blender with one 8 inch port?',
      answer: 'Suction takes one 8 inch hose and six 4 inch hoses. Discharge takes one 8 inch hose and three 4 inch hoses.',
    },
    {
      question: 'What derate does this handbook use on a long or low-head suction run?',
      answer: '18 percent. Derated capacity = standard × 0.82.',
    },
    {
      question: 'A collapsed suction hose shows up. What can that do to the frac pumps?',
      answer: 'It can send air and a pressure spike downstream. Add hose or drop rate.',
    },
  ],
  calculatorLinks: [
    { label: 'Suction / Discharge Hose Count', tab: 'hp', toolId: 'hp__suction-discharge-hose-count' },
    { label: 'Open HP calculators', tab: 'hp' },
  ],
  keywords: 'suction discharge hose 4 inch 6 inch 8 inch velocity ft/s bpm cavitation slurry derate bend radius water hammer manifold',
};
