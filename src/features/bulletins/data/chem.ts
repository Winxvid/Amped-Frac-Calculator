import type { FieldBulletin } from '../types';

export const CHEM_BULLETIN: FieldBulletin = {
  id: 'chem',
  section: 'chem',
  level: 'experienced',
  topic: 'chem',
  sectionLabel: 'Chem',
  title: 'Chemical Dosing, Tank/Tote Strapping & Acid Safety',
  subtitle: 'Strap-to-gallons, GPT ↔ GPM, variance, tote swaps, and HCl mass-balance dilution',
  readMinutes: 14,
  accent: '#065f46',
  accentSoft: '#d1fae5',
  presentation: 'manual',
  outcomes: [
    'Convert a tote strap to accessible gallons after unusable bottoms.',
    'Convert between chemical GPM and GPT at a known clean rate.',
    'Dilute hydrochloric acid by mass balance and add acid to water.',
  ],
  tldr: [
    'Usable tote gallons = (strap − unusable bottoms) × tote factor. Never pump the heel dry.',
    'Chemical GPM = clean BPM × 0.042 × GPT. GPT = GPM ÷ (clean BPM × 0.042).',
    'Dilute HCl by mass balance, using concentrated volume, acid density, and the start-to-finish percent ratio. Always add acid to water.',
  ],
  concepts: [
    'A tote strap becomes gallons only after the tote factor is applied.',
    'Bottoms are not usable chemical.',
    'GPT is gallons of chemical per thousand gallons of clean fluid.',
    'Stage variance compares gallons used with gallons designed.',
    'Acid dilution conserves HCl mass, not just the percent numbers.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'Always add acid to water',
      body: 'Pouring water into concentrated HCl can flash-boil and splash. Wear the acid PPE on the JSA, stage eyewash, and keep the dilution tank vented.',
    },
    {
      tone: 'amber',
      title: 'Never dry-prime an acid pump',
      body: 'A cavitating acid pump can spray concentrated acid from a loose fitting. Confirm prime and lineup before opening the discharge.',
    },
  ],
  sections: [
    {
      id: 'chem-strap',
      heading: 'From strap inches to usable gallons',
      blocks: [
        {
          type: 'p',
          text: 'A tote strap is inches of fluid. Gallons = strap × capacity factor. Common factors in this app are 7.45 gal/in for a 330-gal tote, 8.72 gal/in for a 550-gal soft-side, and 12.33 gal/in for a 750-gal gel tote. Using the wrong factor turns a correct strap into a wrong gallon count.',
        },
        {
          type: 'p',
          text: 'The last inches in a tote are often unusable. Accessible gallons = (strap − bottoms) × factor. The worked tote example later uses a 29 in strap and 2 in of bottoms, which leaves 201.15 gal. Planning the stage on the full strap counts chemical the pump cannot take.',
        },
        {
          type: 'formula',
          expression: 'Accessible gallons = (strap − bottoms) × tote factor',
          variables: [
            { symbol: 'strap', meaning: 'Inches of fluid in the tote' },
            { symbol: 'bottoms', meaning: 'Inches the pump cannot take' },
            { symbol: 'tote factor', meaning: 'Gallons per inch for that tote' },
          ],
        },
        {
          type: 'table',
          table: {
            caption: 'Tote factors used by this handbook',
            headers: ['Tote', 'Gallons per inch', 'Notes'],
            rows: [
              ['330 gal', '7.45', 'Leave the bottoms'],
              ['550 gal soft-side', '8.72', 'Confirm the factor on the tote'],
              ['750 gal gel', '12.33', 'Used in the gel swap example'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Strap before the stage and again after. The drop in inches times the factor is gallons used. A strap taken while the tote is rocking, or taken on a different side of a soft-side tote, is not a measurement. Wait until the surface is still.',
        },
      ],
    },
    {
      id: 'chem-gpt',
      heading: 'GPT and GPM at the clean rate',
      blocks: [
        {
          type: 'p',
          text: 'Gallons per thousand is gallons of chemical per 1,000 gallons of clean fluid. One barrel per minute of clean fluid is 42 gallons per minute, which is 0.042 thousand gallons per minute. Chemical GPM = clean BPM × 0.042 × GPT. GPT = chemical GPM ÷ (clean BPM × 0.042).',
        },
        { type: 'figure', figure: 'fluid-fr-gallons' },
        {
          type: 'formula',
          expression: 'GPT = chemical GPM ÷ (clean BPM × 0.042)',
          variables: [
            { symbol: 'chemical GPM', meaning: 'Gallons per minute the additive pump is delivering' },
            { symbol: 'clean BPM', meaning: 'Clean rate, not slurry rate' },
          ],
        },
        {
          type: 'p',
          text: 'At 100 BPM clean and 8.4 GPM of friction reducer, GPT = 8.4 ÷ (100 × 0.042) = 8.4 ÷ 4.2 = 2.0. If the design is 2.0 GPT and the live ratio is 2.0, the pump is on setpoint. If the live ratio drifts every time clean rate changes, the additive pump is not tracking rate.',
        },
        {
          type: 'table',
          table: {
            caption: 'Friction-reducer GPM at 2.0 GPT',
            headers: ['Clean rate, BPM', 'Clean thousand gal/min', 'Chemical GPM'],
            rows: [
              ['50', '2.1', '4.2'],
              ['80', '3.36', '6.72'],
              ['100', '4.2', '8.4'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Use clean rate, not dirty rate. Sand volume is not treated fluid for a GPT setpoint written on clean gallons. A chemical pump set from slurry BPM will overdose the clean fluid.',
        },
      ],
    },
    {
      id: 'chem-variance',
      heading: 'Stage gallons and variance',
      blocks: [
        {
          type: 'p',
          text: 'Chemical needed for a stage is clean barrels × 0.042 × GPT. The slickwater example later needs 33.6 gal. Variance = gallons used − gallons designed. A positive variance means more chemical went out than the design.',
        },
        {
          type: 'p',
          text: 'The same example uses 37.25 gal from the strap drop, so the variance is +3.65 gal. That is over design. Before calling it an overdose, confirm the tote factor, the starting strap, and that no other tote was open.',
        },
        {
          type: 'formula',
          expression: 'Needed gallons = clean barrels × 0.042 × GPT',
          variables: [
            { symbol: 'clean barrels', meaning: 'Clean volume treated on that chemical' },
            { symbol: 'GPT', meaning: 'Design gallons per thousand gallons' },
          ],
        },
        {
          type: 'p',
          text: 'Variance is a ticket number, not an automatic pump change. A small variance with a confirmed strap can be a calibration note for the next stage. A large variance with a strap that barely moved is a lineup problem, not a GPT problem.',
        },
      ],
    },
    {
      id: 'chem-swap',
      heading: 'A mid-stage tote swap',
      blocks: [
        {
          type: 'p',
          text: 'A mid-stage swap is two strap problems. First, gallons left in tote 1 down to the swap strap. Second, gallons still required from tote 2. Do not wait until tote 1 is at bottoms. Swap while tote 1 still has usable fluid, so the pump does not suck air.',
        },
        {
          type: 'p',
          text: 'The gel swap example needs 200 gal. The first tote gives up 80.145 gal before the swap, so the second tote still owes 119.855 gal. On a 12.33 gal/in tote that is 9.72 in. A second tote that starts at 58 in should finish near 48.3 in.',
        },
        {
          type: 'p',
          text: 'Write the predicted ending strap before the swap. After the stage, compare the actual strap with that prediction. A tote 2 that ends well above 48 in did not deliver the remaining gel. A tote 2 that ends well below 48 in delivered extra gel or was strapped wrong.',
        },
        {
          type: 'list',
          items: [
            'Strap both totes before the swap.',
            'Swap before the first tote reaches bottoms.',
            'Predict the second tote ending strap from the gallons still owed.',
            'Re-strap after the stage and compare with the prediction.',
          ],
        },
      ],
    },
    {
      id: 'chem-acid',
      heading: 'Diluting hydrochloric acid by mass balance',
      blocks: [
        {
          type: 'p',
          text: 'HCl density in this app is ppg = 8.33 × (1 + 0.0051 × %HCl). 28% acid is about 9.52 ppg. 15% acid is about 8.97 ppg. Dilution must conserve HCl mass. A simple C1V1 = C2V2 shortcut ignores density and under-waters or over-waters the batch.',
        },
        { type: 'figure', figure: 'acid-dilution-water' },
        {
          type: 'formula',
          expression: 'Dilution water = concentrated gallons × acid density × (start percent ÷ finish percent − 1) ÷ 8.34',
          variables: [
            { symbol: 'raw gal', meaning: 'Gallons of concentrated acid' },
            { symbol: 'raw density', meaning: 'Pounds per gallon of the concentrated acid' },
            { symbol: '8.34', meaning: 'Water density used by the acid dilution calculator' },
          ],
        },
        {
          type: 'p',
          text: 'The dilution example later cuts 1,000 gal of 28% acid at 9.52 ppg down to 15%. That batch needs 989.3 gal of water and finishes at 1,989.3 gal. The section table uses the same raw acid at two other targets so the water demand can be compared.',
        },
        {
          type: 'p',
          text: 'Put the water in the tank first, then add the acid. The concentrated stream goes into the water, never the other way around. Keep eyewash staged before the batch is started.',
        },
        {
          type: 'table',
          table: {
            caption: 'Mass-balance dilution of the thousand-gallon 28 percent batch at 9.52 ppg',
            headers: ['Target', 'Water, gal', 'Final volume, gal'],
            rows: [
              ['20%', '456.6', '1,456.6'],
              ['15%', '989.3', '1,989.3'],
              ['7.5%', '3,120.1', '4,120.1'],
            ],
          },
        },
      ],
    },
    {
      id: 'chem-lineup',
      heading: 'Lineup, prime, and a strap that does not move',
      blocks: [
        {
          type: 'p',
          text: 'If chemical GPM is on setpoint and the ending strap barely moved, the pump is not taking fluid from that tote. Look for an air lock, a closed tote valve, a collapsed suction hose, or a pump pulling from the wrong tote. Stop the additive, confirm the lineup and the prime, then re-strap before restarting.',
        },
        {
          type: 'p',
          text: 'A tote that hits bottoms earlier than the design gallons usually means the starting strap included the unusable heel, the tote factor was wrong, or a leak opened mid-stage. Recalculate the pumpable gallons, then change totes while the suction is still covered.',
        },
        {
          type: 'p',
          text: 'Prime the acid pump before the discharge valve is opened. A dry pump can throw acid from a fitting that was left loose. Check the lineup on the suction side first.',
        },
        {
          type: 'p',
          text: 'On the handoff, say the chemical, the GPT, the live GPM, the current strap, and the predicted swap strap. “FR at 2.0 GPT, 8.4 GPM, tote at 25 in, swap at 4 in” is a usable call. “Chem is fine” is not.',
        },
      ],
    },
    {
      id: 'chem-ticket',
      heading: 'Closing the chemical ticket',
      blocks: [
        {
          type: 'p',
          text: 'At the end of the stage, write design gallons, strap gallons, and variance for each chemical. Keep the starting strap, the ending strap, and the tote factor with those gallons. A variance with no straps cannot be checked.',
        },
        {
          type: 'p',
          text: 'If a tote was swapped, write both totes. The first tote’s drop and the second tote’s drop have to add up to the gallons used. A swap that is not on the ticket looks like missing chemical.',
        },
        {
          type: 'p',
          text: 'For an acid dilution, write raw gallons, raw percent, raw density, water gallons, and final volume. The next hand needs those numbers to confirm the batch before it is pumped. A batch labeled only “15%” does not show how it was cut.',
        },
        {
          type: 'p',
          text: 'If the calculator and the hand calculation disagree on dilution water, check the raw density and the water density before changing the batch. This handbook uses 8.34 lb/gal for the dilution water, matching the acid dilution calculator.',
        },
        {
          type: 'p',
          text: 'A lower target needs more water. Cutting that same thousand-gallon batch of 28 percent acid to 20 percent takes 456.6 gal of water. Cutting it to 7.5 percent takes 3,120.1 gal of water. The tank has to hold the final volume, not just the raw acid. A 2,000 gal tank cannot hold the 7.5 percent batch.',
        },
        {
          type: 'p',
          text: 'Check the raw percent on the ticket against the density. 28% acid is about 9.52 ppg. A tote labeled 28% that straps and weighs like a much lighter fluid is not the acid the dilution formula assumed. Stop and confirm the strength before water is added.',
        },
        {
          type: 'p',
          text: 'After dilution, the batch is still acid. Label the tank with the final percent, the final volume, and the time it was cut. An unlabeled tank is not ready to pump, even if the arithmetic was right.',
        },
      ],
    },
    {
      id: 'chem-rate-change',
      heading: 'When clean rate changes',
      blocks: [
        {
          type: 'p',
          text: 'Chemical GPM has to follow clean rate if GPT is to stay constant. At 2.0 GPT, 50 BPM clean needs 4.2 GPM, 80 BPM needs 6.72 GPM, and 100 BPM needs 8.4 GPM. A pump left at 8.4 GPM after the rate drops to 50 BPM is delivering 4.0 GPT, twice the setpoint.',
        },
        {
          type: 'p',
          text: 'Watch the ratio, not only the GPM display. If clean rate changes and GPM does not move, the additive pump is not tracking. If both move and the ratio is steady but offset from the design GPT, the calibration is the suspect.',
        },
        {
          type: 'p',
          text: 'A fine-adjust left from the last bucket test can hold that offset for the whole stage. Recheck calibration if the ratio is steady and wrong. Do not “fix” a calibration offset by changing the design GPT on the ticket.',
        },
        {
          type: 'p',
          text: 'During a rate ramp, strap drop should speed up or slow down with the chemical GPM. A strap that keeps falling at the old pace after a rate cut means the pump did not follow the rate. Call that before the stage gallons run long.',
        },
        {
          type: 'p',
          text: 'The same check works in reverse. If clean rate rises from 50 BPM to 100 BPM and friction-reducer GPM stays at 4.2, the live GPT falls from 2.0 to 1.0. The fluid is then under-treated even though the pump is still running. Raise the chemical rate with the clean rate, and confirm the new GPM against the GPT formula.',
        },
        {
          type: 'p',
          text: 'Write the new clean rate and the new chemical GPM on the handoff after every rate change. The next hand should not have to guess whether 8.4 GPM belongs with 50 BPM or with 100 BPM.',
        },
        {
          type: 'p',
          text: 'If two chemicals are running, check each one against the same clean rate. A friction-reducer pump that tracked the rate change does not prove the gel or breaker pump tracked it. Each channel has its own GPM, its own strap, and its own GPT.',
        },
        {
          type: 'p',
          text: 'A rate change also changes how fast the tote strap falls. At 8.4 GPM on a 7.45 gal/in tote, the strap drops 8.4 ÷ 7.45 = 1.13 in per minute. At 4.2 GPM the same tote drops 0.56 in per minute. A strap falling at the old pace after the GPM was cut is a sign the pump did not follow the rate.',
        },
        {
          type: 'p',
          text: 'Use that strap rate as a field check, not as the stage total. The stage total still comes from the starting strap and the ending strap. The strap rate only tells you whether the pump is moving chemical at the pace the GPM display claims.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'chem-gpt-gpm',
      title: 'GPT from a live FR rate',
      scenario: 'The clean meter shows 100 BPM while the friction-reducer pump shows 8.4 GPM. What GPT is actually going downhole?',
      formula: 'GPT = chemical GPM ÷ (clean BPM × 0.042).',
      steps: [
        { label: 'Clean thousand gallons per minute', detail: '100 × 0.042 = 4.2.' },
        { label: 'Divide', detail: '8.4 ÷ 4.2 = 2.0 GPT.' },
      ],
      answer: '2.0 GPT',
    },
    {
      id: 'chem-tote-access',
      title: 'Accessible gallons above unusable bottoms',
      scenario: 'A 330-gal tote (7.45 gal/in) straps 29 in. The last 2 in cannot be pumped. How many gallons can you still use?',
      formula: 'Accessible gal = (strap − bottoms) × tote factor.',
      steps: [
        { label: 'Usable inches', detail: '29 − 2 = 27 in.' },
        { label: 'Convert', detail: '27 × 7.45 = 201.15 gal.' },
      ],
      answer: '201.15 gal accessible',
    },
    {
      id: 'chem-variance-swap',
      title: 'Stage variance, then a mid-stage gel tote swap',
      scenario: 'A 2,000 bbl slickwater stage at 0.40 GPT starts at 30 in and ends at 25 in on a 330-gal tote. Later, a gel stage needs 200 gal: tote 1 starts at 10 in and swaps at 3.5 in; tote 2 starts at 58 in. Both gel totes are 12.33 gal/in. Find FR variance and tote-2 ending strap.',
      formula: 'Needed = bbl × 0.042 × GPT. Used = strap drop × factor. End strap = start − gallons used ÷ factor.',
      steps: [
        { label: 'FR needed', detail: '2,000 × 0.042 × 0.40 = 33.6 gal.' },
        { label: 'FR used', detail: '(30 − 25) × 7.45 = 37.25 gal.' },
        { label: 'Variance', detail: '37.25 − 33.6 = +3.65 gal.' },
        { label: 'Gel from tote 1', detail: '(10 − 3.5) × 12.33 = 80.145 gal.' },
        { label: 'Gel still needed', detail: '200 − 80.145 = 119.855 gal.' },
        { label: 'Tote 2 ending strap', detail: '119.855 ÷ 12.33 = 9.72 in. Then 58 − 9.72 = 48.28 in.' },
      ],
      answer: 'FR variance +3.65 gal; tote 2 should end near 48.3 in',
    },
    {
      id: 'chem-hcl-dilution',
      title: 'HCl dilution by mass balance (matches the Chem calculator)',
      scenario: 'You have 1,000 gal of 28% HCl at 9.52 ppg and need 15% acid. How much water do you add, and what is the final dilute volume? Use the same mass-balance formula as Acid Dilution (HCL) in the Chem section.',
      formula: 'Water (gal) = raw vol × raw density × (raw% ÷ target% − 1) ÷ 8.34. Dilute vol = raw vol + water.',
      steps: [
        { label: 'Raw acid mass', detail: '1,000 × 9.52 = 9,520 lb of 28% acid.' },
        { label: 'Concentration ratio', detail: '28 ÷ 15 − 1 = 0.86667.' },
        { label: 'Water mass', detail: '9,520 × 0.86667 = 8,250.67 lb.' },
        { label: 'Water gallons', detail: '8,250.67 ÷ 8.34 = 989.29 gal.' },
        { label: 'Final volume', detail: '1,000 + 989.29 = 1,989.29 gal of 15% acid.' },
      ],
      answer: 'Add 989.3 gal water; final volume 1,989.3 gal of 15% HCl',
    },
  ],
  troubleshooting: [
    {
      see: 'Chemical GPM is on setpoint but ending strap barely moved',
      cause: 'Air lock, closed tote valve, collapsed suction hose, or the pump is pulling from the wrong tote',
      action: 'Stop the additive, confirm valve lineup and prime, then re-strap before restarting.',
    },
    {
      see: 'GPT swings every time clean rate changes',
      cause: 'Chemical pump not tracking rate, or fine-adjust left from the last bucket test',
      action: 'Watch GPM against BPM × 0.042 × GPT. Recheck calibration if the ratio is steady but offset.',
    },
    {
      see: 'Tote hits bottoms earlier than the design gallons',
      cause: 'Starting strap included unusable heel, wrong tote factor, or a mid-stage leak',
      action: 'Recompute accessible gallons with bottoms, then swap before the pump cavitates.',
    },
  ],
  selfCheck: [
    {
      question: 'How many accessible gallons are in a 330-gal tote strapped at 29 in with 2 in of bottoms?',
      answer: '201.15 gal.',
    },
    {
      question: 'Clean rate is 100 BPM and friction reducer is at 8.4 GPM. What GPT is that?',
      answer: '2.0 GPT.',
    },
    {
      question: 'How many gallons of friction reducer does a 2,000 bbl stage need at 0.40 GPT?',
      answer: '33.6 gal.',
    },
    {
      question: 'How much water does the 15 percent dilution example require?',
      answer: '989.3 gal, for a final volume of 1,989.3 gal.',
    },
    {
      question: 'Which goes into the dilution tank first, acid or water?',
      answer: 'Water. Always add acid to water.',
    },
    {
      question: 'Chemical GPM is on setpoint and the strap barely moved. What do you check?',
      answer: 'Lineup, prime, and whether the pump is pulling from that tote.',
    },
  ],
  calculatorLinks: [
    { label: 'Open Chem calculators', tab: 'chem' },
    { label: 'Tank Strap Lookup', tab: 'chem', toolId: 'chem__tank-strap-lookup' },
    { label: 'Acid Dilution (HCL)', tab: 'chem', toolId: 'chem__acid-dilution-hcl' },
    { label: 'GPT ↔ GPM Converter', tab: 'chem', toolId: 'chem__gpt-gpm-converter' },
  ],
  keywords: 'chem tote strap bottoms gpt gpm variance swap prime air lock hcl dilution acid water mass balance',
};
