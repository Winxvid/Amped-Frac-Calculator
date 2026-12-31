import type { FieldBulletin } from '../types';

export const SAND_BULLETIN: FieldBulletin = {
  id: 'sand',
  section: 'sand',
  level: 'experienced',
  topic: 'sand',
  sectionLabel: 'Sand',
  title: 'Proppant Ops, PPA, Slurry Rate & Auger Control',
  subtitle: 'Clean vs slurry rate, yield, auger RPM, and design-vs-actual sand',
  readMinutes: 14,
  accent: '#92400e',
  accentSoft: '#fef3c7',
  presentation: 'manual',
  outcomes: [
    'Calculate sand pounds, slurry yield, and clean rate from a dirty-side meter.',
    'Set total auger RPM from clean rate, PPA, and calibrated pounds per revolution.',
    'Separate a calibration miss from a missed cut before changing PPR.',
  ],
  tldr: [
    'PPA is pounds of sand per gallon of clean fluid. Slurry rate climbs faster than clean rate as PPA rises.',
    'Sand pounds = clean barrels × 42 × PPA. Auger RPM = clean BPM × PPA × 42 ÷ PPR.',
    'If actual sand and design sand disagree, correct PPR before the next stage when the miss is calibration.',
  ],
  concepts: [
    'PPA is pounds of sand per clean gallon.',
    'Yield turns clean rate into slurry rate.',
    'Auger RPM depends on clean rate, PPA, and PPR.',
    'A ramp uses the average of the start and end PPA.',
    'PPR is corrected only when the screws themselves missed.',
  ],
  safety: [
    {
      tone: 'amber',
      title: 'Do not chase a plugged tub with more RPM',
      body: 'If sand is bridging, extra auger speed packs the restriction. Stop, isolate, and clear it under the JSA.',
    },
    {
      tone: 'red',
      title: 'Lag hides a screen-out',
      body: 'If screws, densometer, and dirty rate disagree for more than a few seconds at high PPA, treat it as a sand-delivery emergency and call the treater.',
    },
  ],
  sections: [
    {
      id: 'sand-ppa',
      heading: 'PPA is pounds per clean gallon',
      blocks: [
        {
          type: 'p',
          text: 'Proppant concentration is pounds of sand added to one gallon of clean fluid. A 2.0 PPA cut puts 2 lb of sand in every clean gallon. It does not put 2 lb in every slurry gallon, because the slurry gallon already includes the sand volume.',
        },
        {
          type: 'p',
          text: 'Sand pounds for a constant cut are clean barrels times 42 times PPA. The 2,581 bbl stage at 1.25 PPA needs 2,581 × 42 × 1.25 = 135,502.5 lb. Using slurry barrels in that formula overstates the sand, because slurry volume is larger than clean volume.',
        },
        {
          type: 'formula',
          expression: 'Sand (lb) = clean barrels × 42 × PPA',
          variables: [
            { symbol: 'clean barrels', meaning: 'Clean fluid volume, not slurry volume' },
            { symbol: 'PPA', meaning: 'Pounds of sand per clean gallon' },
          ],
        },
        {
          type: 'table',
          table: {
            caption: 'Sand pounds for 1,000 clean barrels at three concentrations',
            headers: ['PPA', 'Clean gallons', 'Sand, lb'],
            rows: [
              ['1.25', '42,000', '52,500'],
              ['2.00', '42,000', '84,000'],
              ['4.00', '42,000', '168,000'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Write clean or slurry beside every volume on the sand ticket. A design that lists slurry barrels and a screw calculation that uses clean barrels will not match, and the miss will look like a calibration error.',
        },
      ],
    },
    {
      id: 'sand-yield',
      heading: 'Yield, clean rate, and slurry rate',
      blocks: [
        {
          type: 'p',
          text: 'Absolute volume factor is the gallons of space one pound of sand occupies. AVF = 1 ÷ (SG × 8.33). This handbook uses 8.33 lb/gal to match the sand calculators. Natural sand at SG 2.65 has AVF = 1 ÷ 22.0745 = 0.045301 gal/lb.',
        },
        {
          type: 'p',
          text: 'Yield compares slurry volume with clean volume: yield = PPA × AVF + 1. Clean-fluid ratio is 1 ÷ yield. Slurry rate = clean rate × yield. Clean rate = slurry rate ÷ yield.',
        },
        { type: 'figure', figure: 'slurry-yield-ppa' },
        {
          type: 'formula',
          expression: 'Yield = PPA × AVF + 1',
          variables: [
            { symbol: 'AVF', meaning: 'Gallons occupied by one pound of sand' },
            { symbol: 'PPA', meaning: 'Pounds of sand per clean gallon' },
          ],
        },
        {
          type: 'p',
          text: 'At 4.0 PPA, yield = 4.0 × 0.045301 + 1 = 1.181204. A dirty meter reading 105 BPM is 105 ÷ 1.181204 = 88.89 BPM clean. If the clean-side meter does not agree with that number at a steady cut, the SG, the water density, or one of the meters is wrong.',
        },
        {
          type: 'table',
          table: {
            caption: 'Yield and clean rate from a 105 BPM slurry meter, SG 2.65',
            headers: ['PPA', 'Yield', 'Clean rate, BPM'],
            rows: [
              ['1.0', '1.0453', '100.45'],
              ['2.0', '1.0906', '96.28'],
              ['4.0', '1.1812', '88.89'],
            ],
          },
        },
        {
          type: 'p',
          text: 'As PPA climbs, yield climbs, so the dirty-side rate jumps even if the clean-side rate is held. Watch tub level and discharge hoses when the ramp steepens. A dirty rate that climbs while clean rate is flat is expected during a ramp. A dirty rate that climbs while the screws are stopped is not.',
        },
      ],
    },
    {
      id: 'sand-density',
      heading: 'Slurry density as a cross-check',
      blocks: [
        {
          type: 'p',
          text: 'Slurry density by mass balance is (carrier density + PPA) ÷ yield. For 8.33 lb/gal water at 4.0 PPA, density = (8.33 + 4.0) ÷ 1.181204 = 10.438 lb/gal. A densometer that sits well away from that number at a steady cut is a concentration or meter problem.',
        },
        {
          type: 'p',
          text: 'Do not use the densometer as the only sand total. The densometer sees the fluid in front of it. The stage total comes from the screws, the tickets, and the design volume. Use the densometer to see whether the cut in the tub matches the cut the screws were told to make.',
        },
        {
          type: 'p',
          text: 'If the densometer reads low while auger RPM is at target, sand may not be entering the tub. Bridging, wet sand, or worn flights can all do that. Adding RPM into a bridge packs the restriction. Stop and clear it.',
        },
      ],
    },
    {
      id: 'sand-auger',
      heading: 'Auger RPM from clean rate and PPR',
      blocks: [
        {
          type: 'p',
          text: 'Screw speed comes from clean rate, concentration, and the calibrated pounds each revolution delivers. Sand rate in lb/min = total auger RPM × PPR. PPR is pounds per revolution from the last calibration, not a guess from auger diameter.',
        },
        {
          type: 'formula',
          expression: 'Screw speed = clean rate × concentration × 42, divided by calibrated pounds per revolution',
          variables: [
            { symbol: 'clean BPM', meaning: 'Clean rate, not slurry rate' },
            { symbol: 'PPR', meaning: 'Calibrated pounds of sand per auger revolution' },
          ],
        },
        {
          type: 'p',
          text: 'At 55 BPM clean, 2.0 PPA, and 46 lb/rev, sand rate is 55 × 2.0 × 42 = 4,620 lb/min. Total auger speed is 4,620 ÷ 46 = 100.43 RPM. If two screws share the load, the total is still 100.43 RPM. Splitting that total is a separate allocation. Do not run each screw at 100 RPM.',
        },
        {
          type: 'p',
          text: 'If the screws lag the design PPA, the tub starves or the dirty meter falls behind. Confirm the clean rate used in the RPM calculation is the clean rate actually being pumped. Using slurry BPM in the auger formula overspeeds the screws.',
        },
        {
          type: 'table',
          table: {
            caption: 'Total auger RPM at 46 lb/rev for a 55 BPM clean rate',
            headers: ['PPA', 'Sand, lb/min', 'Total RPM'],
            rows: [
              ['1.0', '2,310', '50.2'],
              ['2.0', '4,620', '100.4'],
              ['3.0', '6,930', '150.7'],
            ],
          },
        },
      ],
    },
    {
      id: 'sand-split',
      heading: 'Two screws share one total RPM',
      blocks: [
        {
          type: 'p',
          text: 'The auger formula gives total RPM for all screws that are feeding the tub. If two screws share the 100.4 RPM total, each screw does not run at 100.4 RPM. The split follows the allocation the blender is set to use. A 50/50 split is 50.2 RPM on each screw. An uneven split still has to add up to 100.4 RPM.',
        },
        {
          type: 'p',
          text: 'If one screw is isolated, the remaining screw has to carry the whole sand rate, and only if that screw can reach the required RPM. A screw that is already near its speed limit cannot pick up a second screw’s share. Call that limit before the cut is raised.',
        },
        {
          type: 'p',
          text: 'PPR is per screw only if the calibration was done that way. If the calibrated PPR is a total for the pair, do not apply it to one screw. Read the calibration note before the RPM is set. A PPR used on the wrong basis doubles or halves the sand rate.',
        },
        {
          type: 'p',
          text: 'When a screw is added or dropped mid-stage, recalculate the RPM split before the change is made. Leaving the old RPM on the remaining screw changes the PPA even though the schedule did not change.',
        },
      ],
    },
    {
      id: 'sand-ticket',
      heading: 'Closing the sand ticket',
      blocks: [
        {
          type: 'p',
          text: 'At the end of the stage, write design pounds, actual pounds, and the difference. The worked correction later in this handbook is 10,000 lb long on a 215,000 lb design, or 4.65 percent. That percent is the same ratio used in the PPR correction, and it is also the number the treater needs even if PPR is not changed.',
        },
        {
          type: 'p',
          text: 'Say whether the densometer tracked the schedule. Extra pounds with a densometer that followed the cuts point at volume or timing. Extra pounds with a densometer that ran high point at delivery.',
        },
        {
          type: 'p',
          text: 'If sand was left in the casing because the flush was short, those pounds are not a screw error. They still count on the well, and they do not justify a PPR change. Note the short flush on the same ticket as the sand total.',
        },
        {
          type: 'p',
          text: 'The next stage starts from the PPR that was actually left in the blender, not from the PPR someone meant to enter. Read the PPR on the control before the first cut. A handwritten correction that never reached the blender is not a correction.',
        },
        {
          type: 'list',
          items: [
            'Record design pounds, actual pounds, and the difference.',
            'Record whether the densometer tracked the schedule.',
            'Record the PPR left in the blender for the next stage.',
          ],
        },
      ],
    },
    {
      id: 'sand-ramp',
      heading: 'Ramps and the average PPA',
      blocks: [
        {
          type: 'p',
          text: 'A straight ramp from a start PPA to an end PPA uses the average concentration. Average PPA = (start + end) ÷ 2. Ramp sand = clean barrels × 42 × average PPA. This assumes the ramp is linear in clean volume.',
        },
        {
          type: 'p',
          text: 'A 900 bbl clean ramp from 0.25 to 1.50 PPA has average PPA = 0.875. Sand on that ramp is 900 × 42 × 0.875 = 33,075 lb. Using the end PPA for the whole ramp overstates the sand. Using the start PPA understates it.',
        },
        {
          type: 'p',
          text: 'During the ramp, auger RPM has to follow the current PPA, not the average. The average is for the stage total. The live RPM uses the PPA the schedule calls for at that moment.',
        },
        {
          type: 'p',
          text: 'If the ramp is late, the sand that should have entered early is still owed. Catching up by jumping to a higher PPA than the schedule can slug the well. Call the treater before a catch-up cut is made.',
        },
      ],
    },
    {
      id: 'sand-ppr',
      heading: 'When to change PPR',
      blocks: [
        {
          type: 'p',
          text: 'After a stage, scale the old calibration by actual pounds divided by design pounds, and only when the miss is a calibration error. The worked numbers are in the ramp example: 225,000 lb delivered, 215,000 lb designed, old PPR 45, corrected PPR 47.09 lb/rev.',
        },
        {
          type: 'formula',
          expression: 'Corrected calibration = previous calibration × actual pounds ÷ design pounds',
          variables: [
            { symbol: 'actual lb', meaning: 'Sand the screws delivered' },
            { symbol: 'design lb', meaning: 'Sand the stage called for' },
          ],
        },
        {
          type: 'p',
          text: 'Do not change PPR for a missed cut, a late start, sand left in the wellbore, or a plug. Those misses change the pounds without changing how many pounds one revolution delivers. Correcting PPR for a missed cut makes the next stage wrong in the other direction.',
        },
        {
          type: 'p',
          text: 'Reconcile design versus actual pounds before the next stage. If the densometer and the screws agreed all stage and the ticket is still long, look at cuts that were held too long. If the densometer was low while RPM was high, look at delivery, not at PPR.',
        },
        {
          type: 'list',
          items: [
            'Change PPR only when the screws over-delivered or under-delivered against a correctly run schedule.',
            'Leave PPR alone after a missed cut, a plug, or sand left in the casing.',
            'Write the old PPR, the new PPR, and the reason on the stage ticket.',
          ],
        },
      ],
    },
    {
      id: 'sand-watch',
      heading: 'What to watch while sand is moving',
      blocks: [
        {
          type: 'p',
          text: 'Watch three numbers together: screw RPM, densometer PPA, and dirty rate. At a steady cut they should tell the same story. A disagreement that holds at a high cut is a call to the treater.',
        },
        {
          type: 'p',
          text: 'Tub level is the fourth check. Sand entering faster than the discharge can take it raises the tub. Sand not entering drops the PPA even if the screws are turning. A turning screw is not proof that sand is moving.',
        },
        {
          type: 'p',
          text: 'On the handoff, say the current PPA, the clean rate, the total auger RPM, and whether the densometer agrees. “2.0 PPA, 55 clean, 100 RPM, densometer agrees” is a usable call. “Sand looks fine” is not.',
        },
        {
          type: 'p',
          text: 'If actual sand and design sand disagree at the end of the stage, write both numbers and the suspected cause before anyone changes PPR. The next stage needs that note. A silent PPR change hides the miss.',
        },
        {
          type: 'p',
          text: 'A clean-rate change also changes auger RPM, even if PPA stays the same. If clean rate drops from 55 BPM to 40 BPM at 2.0 PPA and 46 lb/rev, sand rate drops from 4,620 lb/min to 3,360 lb/min, and total RPM drops from 100.4 to 73.0. Leaving the old RPM after a rate cut over-sands the fluid.',
        },
        {
          type: 'p',
          text: 'The reverse is also true. A rate increase with the old RPM under-sands the fluid until the screws catch up. Change rate and RPM together, and watch the densometer until the new cut is steady.',
        },
        {
          type: 'p',
          text: 'Slurry density gives the same check in pounds per gallon. At 4.0 PPA the mass-balance density is about 10.44 lb/gal. A densometer near 9.5 lb/gal at that cut is not a rounding difference. Stop and find whether the screws, the clean meter, or the densometer is the one that moved.',
        },
        {
          type: 'p',
          text: 'Keep the sand call in one sentence the next hand can repeat: clean rate, PPA, total auger RPM, and densometer agreement. If any one of those four is unknown, the handoff is not finished.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'sand-needed',
      title: 'Sand needed for a constant-PPA stage',
      scenario: 'The design calls for 2,581 bbl of clean fluid at 1.25 PPA. How many pounds of proppant should leave the sand equipment?',
      formula: 'Sand (lb) = clean volume (bbl) × 42 × PPA.',
      steps: [
        { label: 'Clean gallons', detail: '2,581 bbl × 42 = 108,402 gal.' },
        { label: 'Apply concentration', detail: '108,402 × 1.25 = 135,502.5 lb.' },
      ],
      answer: '135,502.5 lb of proppant',
    },
    {
      id: 'sand-clean-slurry',
      title: 'Clean rate from a slurry meter at 4.0 PPA',
      scenario: 'Dirty-side rate is 105 BPM. You are pumping natural sand (SG 2.65) at 4.0 PPA. Find AVF, yield, and the clean rate. Use 8.33 lb/gal water.',
      formula: 'AVF = 1 ÷ (SG × 8.33). Yield = PPA × AVF + 1. Clean = slurry ÷ yield.',
      steps: [
        { label: 'AVF', detail: '2.65 × 8.33 = 22.0745. AVF = 1 ÷ 22.0745 = 0.045301 gal/lb.' },
        { label: 'Yield', detail: '4.0 × 0.045301 + 1 = 1.181204.' },
        { label: 'Clean rate', detail: '105 ÷ 1.181204 = 88.89 BPM clean.' },
      ],
      answer: '88.89 BPM clean (slurry is 105 BPM at 4.0 PPA)',
    },
    {
      id: 'sand-auger-rpm',
      title: 'Total auger RPM for a 2.0 PPA cut',
      scenario: 'Clean rate is 55 BPM, concentration is 2.0 PPA, and the calibrated PPR is 46 lb/rev. What total screw RPM should the blender hold?',
      formula: 'Total auger RPM = (clean BPM × PPA × 42) ÷ PPR.',
      steps: [
        { label: 'Sand rate', detail: '55 × 2.0 × 42 = 4,620 lb/min.' },
        { label: 'Divide by PPR', detail: '4,620 ÷ 46 = 100.43 RPM total.' },
      ],
      answer: '100.4 RPM total auger speed',
    },
    {
      id: 'sand-ramp-ppr',
      title: 'Ramp sand total and a PPR correction',
      scenario: 'A 900 bbl clean ramp runs from 0.25 to 1.50 PPA. Separately, last stage pumped 225,000 lb against a 215,000 lb design with PPR set at 45. Find ramp sand and the next-stage PPR.',
      formula: 'Ramp average PPA = (start + end) ÷ 2. Corrected PPR = previous PPR × actual pounds ÷ design pounds.',
      steps: [
        { label: 'Average PPA', detail: '(0.25 + 1.50) ÷ 2 = 0.875 PPA.' },
        { label: 'Ramp sand', detail: '900 × 42 × 0.875 = 33,075 lb.' },
        { label: 'PPR ratio', detail: '225,000 ÷ 215,000 = 1.04651.' },
        { label: 'New PPR', detail: '45 × 1.04651 = 47.09 lb/rev.' },
      ],
      answer: '33,075 lb on the ramp; set PPR to 47.1 lb/rev if the miss was calibration',
    },
  ],
  troubleshooting: [
    {
      see: 'Dirty rate climbs while clean rate is flat',
      cause: 'PPA is ramping, or slurry yield is higher than the last cut',
      action: 'Confirm design PPA, then check that clean rate times yield matches the dirty meter.',
    },
    {
      see: 'Auger RPM is at target but densometer PPA is low',
      cause: 'Bridging, wet sand, worn flights, or PPR set too high',
      action: 'Watch the tub. If sand is not entering, stop the ramp and clear the restriction before adding RPM.',
    },
    {
      see: 'Stage sand is long versus design after a good densometer',
      cause: 'PPR drifted, extra sand left from a late cut, or a missed early cut',
      action: 'Reconcile design versus actual pounds, then correct PPR only if the screws themselves over-delivered.',
    },
    {
      see: 'Clean rate calculated from slurry does not match the suction meter',
      cause: 'Wrong SG, wrong water density, or the dirty meter is on a different cut than the screws',
      action: 'Recalculate yield with the proppant actually in the tub, then compare both meters at a steady PPA.',
    },
  ],
  selfCheck: [
    {
      question: 'Is PPA measured on clean gallons or slurry gallons?',
      answer: 'Clean gallons. The sand is counted against the carrier fluid, before the slurry volume grows.',
    },
    {
      question: 'How many pounds of sand does 2,581 clean barrels at 1.25 PPA require?',
      answer: '135,502.5 lb.',
    },
    {
      question: 'A slurry meter reads 105 BPM at 4.0 PPA on SG 2.65 sand. What is the clean rate?',
      answer: '88.89 BPM.',
    },
    {
      question: 'What total auger RPM holds 2.0 PPA at 55 BPM clean with PPR of 46 lb/rev?',
      answer: '100.4 RPM.',
    },
    {
      question: 'When may PPR be changed after a stage?',
      answer: 'When the miss is a calibration error, not a missed cut or a plug.',
    },
    {
      question: 'Auger RPM is at target and the densometer is low. What do you do first?',
      answer: 'Check whether sand is entering the tub. Do not add RPM into a bridge.',
    },
  ],
  calculatorLinks: [
    { label: 'Open Sand calculators', tab: 'sand' },
    { label: 'AVF / yield / slurry density', tab: 'sand', toolId: 'sand__avf-cfr-yield-slurry-density' },
    { label: 'PPR recalibration', tab: 'sand', toolId: 'sand__ppr-recalibration-post-stage-adjustment' },
  ],
  keywords: 'sand proppant ppa slurry clean rate yield avf auger rpm ppr ramp densometer bridging lag',
};
