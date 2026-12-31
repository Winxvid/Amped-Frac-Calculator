import type { FieldBulletin } from '../types';

export const WELLBORE_BULLETIN: FieldBulletin = {
  id: 'wellbore',
  section: 'wellbore',
  level: 'seasoned',
  topic: 'wellbore',
  sectionLabel: 'Wellbore',
  title: 'Wellbore Capacity, Flush/Displacement, BHTP & Treating Pressure',
  subtitle: 'Multi-string displacement, hydrostatic head, frac gradient, and screen-out signs',
  readMinutes: 14,
  accent: '#374151',
  accentSoft: '#e5e7eb',
  presentation: 'manual',
  outcomes: [
    'Add casing intervals and surface iron into one flush volume.',
    'Calculate hydrostatic pressure from density and true vertical depth.',
    'Build bottom-hole treating pressure and a shut-in gradient from field numbers.',
  ],
  tldr: [
    'Flush volume is casing capacity plus surface iron. Underflush leaves sand in the pipe; overflush pushes the stage past the perfs.',
    'Hydrostatic psi = density (ppg) × TVD (ft) × 0.05195. BHTP = treating pressure + hydrostatic − friction.',
    'A sudden treating-pressure climb with falling rate is a screen-out until proven otherwise.',
  ],
  concepts: [
    'Flush volume is casing capacity plus surface iron.',
    'Multi-string wells are the sum of each interval.',
    'Hydrostatic pressure uses true vertical depth.',
    'BHTP adds hydrostatic and subtracts friction.',
    'A pressure climb with falling rate is a screen-out until proven otherwise.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'A screen-out is a pressure event',
      body: 'Do not stand in the line of fire of iron or a wellhead during a rapid pressure climb. Follow the shut-down steps in the SOP.',
    },
    {
      tone: 'amber',
      title: 'Flush with the designed fluid',
      body: 'Displacing with the wrong density changes hydrostatic and can swing BHTP even if barrels look right.',
    },
  ],
  sections: [
    {
      id: 'wb-capacity',
      heading: 'Flush volume is casing plus iron',
      blocks: [
        {
          type: 'p',
          text: 'Wellbore capacity is the barrels required to fill the casing from surface to the flush depth, plus the iron from blender to wellhead. Multi-section strings are the sum of each interval. Use capacity factors in gallons per foot from the casing table, or ID squared × 0.0009714 × length for bare pipe and iron. Convert gallons to barrels with 42.',
        },
        { type: 'figure', figure: 'capacity-length' },
        {
          type: 'formula',
          expression: 'Gallons = sum of capacity factor × interval length',
          variables: [
            { symbol: 'capacity factor', meaning: 'Gallons per foot for that casing OD and weight' },
            { symbol: 'interval length', meaning: 'Feet of that string' },
          ],
        },
        {
          type: 'p',
          text: 'The three-string example uses 800 ft of 7 in casing at 1.6535 gal/ft, 700 ft of 5.5 in casing at 0.8898 gal/ft, and 10,500 ft of 4.5 in casing at 0.5972 gal/ft. The intervals hold 1,322.8 gal, 622.86 gal, and 6,270.6 gal. The well holds 8,216.26 gal, or 195.63 bbl.',
        },
        {
          type: 'table',
          table: {
            caption: 'Three-string flush example',
            headers: ['Interval', 'Length, ft', 'Factor, gal/ft', 'Gallons'],
            rows: [
              ['7 in, 0–800 ft', '800', '1.6535', '1,322.8'],
              ['5.5 in, 800–1,500 ft', '700', '0.8898', '622.86'],
              ['4.5 in, 1,500–12,000 ft', '10,500', '0.5972', '6,270.6'],
              ['Total', '12,000', '—', '8,216.26'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Flush to the designed shot, not automatically to plug-back depth. The wrong shot depth is a systematic flush error. A flush calculated to the wrong depth will be wrong on every stage that uses it.',
        },
      ],
    },
    {
      id: 'wb-iron',
      heading: 'Surface iron is part of the displacement',
      blocks: [
        {
          type: 'p',
          text: 'Surface iron is added with the pipe shortcut. The iron example later uses 450 ft of 4.00 in iron and a 9,800 ft casing string, and the total displacement is 153.27 bbl.',
        },
        {
          type: 'formula',
          expression: 'Iron barrels = ID² × 0.0009714 × length',
          variables: [
            { symbol: 'ID', meaning: 'Inside diameter of the iron, in inches' },
            { symbol: 'length', meaning: 'Length of that iron, in feet' },
          ],
        },
        {
          type: 'p',
          text: 'Each stick uses its own ID and length. A flush that counts only the casing leaves the iron full of the previous fluid. Underflush leaves proppant in the casing, which can stick the plug or contaminate the next stage. Overflush displaces the slurry past the perfs and can leave the near-wellbore under-propped.',
        },
        {
          type: 'p',
          text: 'If the next plug run tags sand, rebuild the displacement from the tally and set the pumped barrels beside the plan. A short flush, the wrong flush depth, or a capacity that ignored a liner or the iron can all leave sand in the casing.',
        },
      ],
    },
    {
      id: 'wb-hydro',
      heading: 'Hydrostatic pressure uses true vertical depth',
      blocks: [
        {
          type: 'p',
          text: 'Hydrostatic head uses true vertical depth, not measured depth. Hydrostatic psi = density in ppg × TVD × 0.05195. A 9.25 ppg fluid at 9,985 ft TVD exerts 9.25 × 9,985 × 0.05195 = 4,798 psi.',
        },
        { type: 'figure', figure: 'hydrostatic-depth' },
        {
          type: 'formula',
          expression: 'Hydrostatic psi = density × TVD × 0.05195',
          variables: [
            { symbol: 'density', meaning: 'Fluid density in pounds per gallon' },
            { symbol: 'TVD', meaning: 'True vertical depth in feet' },
          ],
        },
        {
          type: 'p',
          text: 'Hole size does not enter the hydrostatic calculation. A larger casing does not make a heavier column. Density and true vertical depth set the hydrostatic pressure. On a directional well, measured depth is longer than true vertical depth. Using measured depth overstates hydrostatic pressure.',
        },
        {
          type: 'table',
          table: {
            caption: 'Hydrostatic pressure at 9,985 ft TVD',
            headers: ['Density, ppg', 'Hydrostatic, psi'],
            rows: [
              ['8.34', '4,326'],
              ['9.25', '4,798'],
              ['12.2', '6,329'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Use the designed flush fluid. A different density moves hydrostatic pressure, and bottom-hole pressure can move with it even when the barrel count matches.',
        },
      ],
    },
    {
      id: 'wb-bhtp',
      heading: 'Bottom-hole treating pressure',
      blocks: [
        {
          type: 'p',
          text: 'Bottom-hole treating pressure = surface treating pressure + hydrostatic − friction. The treating example uses 7,950 psi surface pressure, 12.2 ppg slurry, 5,808 ft TVD, and 250 psi friction. Slurry hydrostatic = 12.2 × 5,808 × 0.05195 = 3,681 psi. BHTP = 7,950 + 3,681 − 250 = 11,381 psi.',
        },
        {
          type: 'formula',
          expression: 'BHTP = treating pressure + hydrostatic − friction',
          variables: [
            { symbol: 'treating pressure', meaning: 'Surface treating pressure' },
            { symbol: 'hydrostatic', meaning: 'Hydrostatic pressure of the fluid in the well' },
            { symbol: 'friction', meaning: 'Friction pressure being subtracted' },
          ],
        },
        {
          type: 'p',
          text: 'If a BHTP calculation disagrees with the model, check whether measured depth was used instead of true vertical depth, whether slurry density is current, and whether friction was left out. Start again from TVD and the current density, then add surface pressure and subtract friction.',
        },
        {
          type: 'p',
          text: 'Net pressure = BHTP − closure stress. Rising net pressure with stable rate can mean the fracture is packing off. That is a call to the treater, not a reason to raise rate.',
        },
      ],
    },
    {
      id: 'wb-gradient',
      heading: 'Frac gradient and shut-in gradient',
      blocks: [
        {
          type: 'p',
          text: 'Fracture pressure = frac gradient × TVD. A gradient of 0.821 psi/ft at 7,800 ft TVD is 0.821 × 7,800 = 6,403.8 psi. After shut-in, ISIP ÷ TVD is the instantaneous shut-in gradient. An ISIP of 3,411 psi at 8,893 ft TVD is 3,411 ÷ 8,893 = 0.384 psi/ft.',
        },
        {
          type: 'formula',
          expression: 'Shut-in gradient = ISIP ÷ TVD',
          variables: [
            { symbol: 'ISIP', meaning: 'Instantaneous shut-in pressure' },
            { symbol: 'TVD', meaning: 'True vertical depth' },
          ],
        },
        {
          type: 'p',
          text: 'Use true vertical depth for both gradients. A gradient calculated with measured depth will not match a model built on true vertical depth. Write TVD beside every gradient.',
        },
        {
          type: 'table',
          table: {
            caption: 'Gradient checks from the worked examples',
            headers: ['Check', 'Inputs', 'Result'],
            rows: [
              ['Fracture pressure', '0.821 psi/ft × 7,800 ft', '6,403.8 psi'],
              ['Shut-in gradient', '3,411 psi ÷ 8,893 ft', '0.384 psi/ft'],
            ],
          },
        },
        {
          type: 'p',
          text: 'A shut-in gradient is a check, not a replacement for the treating-pressure limit. If ISIP and the model disagree, confirm TVD, the gauge, and whether the well was fully shut in before the number is used.',
        },
      ],
    },
    {
      id: 'wb-screenout',
      heading: 'Screen-out signs',
      blocks: [
        {
          type: 'p',
          text: 'Pressure climbing while rate falls is a screen-out, packed perforations, or a sudden sand spike until proven otherwise. Get the treater on the radio, cut sand only when told, and leave the pumps at the current rate.',
        },
        {
          type: 'p',
          text: 'Clear the iron and the wellhead if pressure climbs fast. The shut-down steps are in the SOP.',
        },
        {
          type: 'p',
          text: 'A pressure climb during the flush can mean sand is packing in the casing or at the perfs. Compare pumped flush barrels with the calculated flush. A flush that is short of the plan is not finished just because the pumps are still turning.',
        },
        {
          type: 'list',
          items: [
            'Call the treater when pressure climbs and rate falls.',
            'Stop sand if directed.',
            'Hold rate instead of raising it into the climb.',
            'Stay out of the line of fire.',
          ],
        },
      ],
    },
    {
      id: 'wb-ticket',
      heading: 'Closing the flush ticket',
      blocks: [
        {
          type: 'p',
          text: 'Write casing gallons, iron barrels, total flush barrels, the flush depth, and the fluid density. A flush ticket with barrels and no depth cannot be checked against the tally.',
        },
        {
          type: 'p',
          text: 'Write pumped flush barrels beside the plan. If they differ, write the difference and whether the flush was stopped early or run long. The next stage needs that note before the plug is run.',
        },
        {
          type: 'p',
          text: 'Write TVD, density, treating pressure, friction, and BHTP if those were calculated. A BHTP with no TVD cannot be rebuilt.',
        },
        {
          type: 'p',
          text: 'On the handoff, say the flush depth, the flush volume, the barrels already pumped, and the current treating pressure. “Flush to 12,000 ft, 196 bbl, 80 bbl pumped, pressure steady” is a usable call. “Flushing” is not.',
        },
        {
          type: 'p',
          text: 'If the tally and the shortcut disagree, the tally wins after the disagreement is resolved. Do not average a tally capacity and a shortcut capacity. One of the IDs or lengths is wrong.',
        },
        {
          type: 'p',
          text: 'Capacity uses measured length of pipe. Hydrostatic pressure uses true vertical depth. A directional well needs both numbers, and they are not interchangeable.',
        },
      ],
    },
    {
      id: 'wb-under-over',
      heading: 'Underflush and overflush',
      blocks: [
        {
          type: 'p',
          text: 'An underflush leaves the previous stage in the casing. Sand left above the plug can stick the plug or show up as dirty fluid on the next stage. The flush is not finished because the pumps reached a round number. It is finished when the pumped barrels match the calculated flush to the designed shot.',
        },
        {
          type: 'p',
          text: 'An overflush pushes slurry past the perforations. The near-wellbore can be left under-propped even though the stage total looked complete. Extra barrels are not a safety margin unless the procedure names them.',
        },
        {
          type: 'p',
          text: 'Compare pumped barrels with the plan during the flush, not only at the end. If the counter and the plan disagree by more than the procedure allows, stop and find out whether the capacity, the depth, or the counter is wrong.',
        },
        {
          type: 'p',
          text: 'A liner, a tapered string, or a change in iron ID changes the flush. If the tally shows a string the flush calculation did not include, recalculate before the flush starts. Adding the missing interval after the flush is already short does not put the sand back.',
        },
        {
          type: 'table',
          table: {
            caption: 'What a flush miss leaves behind',
            headers: ['Miss', 'What stays in the well', 'Next check'],
            rows: [
              ['Underflush', 'Sand or previous fluid in the casing', 'Compare pumped barrels with the plan'],
              ['Overflush', 'Slurry pushed past the perfs', 'Confirm the designed shot depth'],
              ['Wrong depth', 'Flush ends at the wrong place', 'Match the flush depth to the designed shot'],
              ['Missed iron', 'Previous fluid left in the surface line', 'Add every stick from blender to wellhead'],
            ],
          },
        },
      ],
    },
    {
      id: 'wb-density-change',
      heading: 'When density or rate changes during the flush',
      blocks: [
        {
          type: 'p',
          text: 'A flush pumped with a different density than the design changes hydrostatic pressure. The barrel count can still match the plan while bottom-hole pressure moves. If the flush fluid is not the designed fluid, recalculate hydrostatic before the flush starts.',
        },
        {
          type: 'p',
          text: 'At 9,985 ft TVD, 8.34 ppg fluid makes about 4,326 psi and 9.25 ppg fluid makes about 4,798 psi. That is about 472 psi of hydrostatic difference from density alone. A pressure change of that size during a flush is a density check, not only a rate check.',
        },
        {
          type: 'p',
          text: 'Friction also changes with rate and with slurry. A BHTP built with the pad friction and then used after sand starts will be wrong. Rebuild friction when the fluid or the rate changes, then rebuild BHTP.',
        },
        {
          type: 'p',
          text: 'If treating pressure rises while the flush rate is held, do not assume the flush is merely finishing. Check the pumped barrels, the density, and whether sand is still in the well. A rising pressure with barrels still owed is a call.',
        },
        {
          type: 'list',
          items: [
            'Recalculate hydrostatic if the flush density changes.',
            'Rebuild friction if rate or slurry changes.',
            'Compare pumped barrels with the plan while the flush is running.',
            'Call a pressure rise that does not match the barrel count.',
          ],
        },
        {
          type: 'p',
          text: 'Write the flush density on the same line as the barrel count. A handoff that says only “flushing at 80 barrels” does not say what fluid is in the well. The next hydrostatic check needs the density that is actually being pumped.',
        },
        {
          type: 'p',
          text: 'If two gauges disagree during the flush, stop and confirm which gauge is on the treating line. A flush continued on the wrong gauge can hide a pressure climb until the iron sees it.',
        },
        {
          type: 'p',
          text: 'Keep the flush call short enough to repeat: designed depth, planned barrels, pumped barrels, density, and treating pressure. If the pumped barrels and the planned barrels are not both known, the flush status is not known.',
        },
        {
          type: 'p',
          text: 'After the flush, write whether the plug tagged clean or tagged sand. That observation belongs with the pumped barrels. A clean tag after a short flush and a sand tag after a full flush are different notes, and both need the barrel count beside them.',
        },
        {
          type: 'p',
          text: 'The next stage starts from the well that was actually flushed. If the flush ran long or short, say so before the next treatment volume is called. A silent flush miss becomes a mystery on the next plug run.',
        },
        {
          type: 'p',
          text: 'If the designed shot is the mid-perf and the flush was calculated to bottom, the barrel count can look complete while the treatment is in the wrong place. Read the designed shot on the procedure before the flush volume is accepted.',
        },
        {
          type: 'p',
          text: 'A capacity factor back-calculated from a known fill can check the tally. Barrels times 42, divided by depth, is gallons per foot. If that factor does not match the casing table, stop and resolve the mismatch before the flush is trusted.',
        },
        {
          type: 'p',
          text: 'Keep measured depth and true vertical depth on separate lines of the ticket. The flush uses the measured length. The hydrostatic check uses the vertical depth. A ticket that shows only one depth will be used for the wrong calculation by the next hand.',
        },
        {
          type: 'p',
          text: 'If the well is vertical, the two depths may be close, and the ticket should still say which one was used. A later directional sidetrack will not have the same two numbers, and the habit of writing both depths is what keeps the flush and the hydrostatic check apart.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'wb-three-string',
      title: 'Three-string flush volume',
      scenario: 'Casing: 0–800 ft of 7 in 23# (1.6535 gal/ft), 800–1,500 ft of 5.5 in 23# (0.8898 gal/ft), and 1,500–12,000 ft of 4.5 in 15.1# (0.5972 gal/ft). Find flush volume in gallons and barrels.',
      formula: 'Gallons = sum of capacity factor × interval length. Barrels = gallons ÷ 42.',
      steps: [
        { label: 'Top string', detail: '1.6535 × 800 = 1,322.8 gal.' },
        { label: 'Middle string', detail: 'Length = 700 ft. 0.8898 × 700 = 622.86 gal.' },
        { label: 'Bottom string', detail: 'Length = 10,500 ft. 0.5972 × 10,500 = 6,270.6 gal.' },
        { label: 'Totals', detail: '1,322.8 + 622.86 + 6,270.6 = 8,216.26 gal. 8,216.26 ÷ 42 = 195.63 bbl.' },
      ],
      answer: '8,216.26 gal, or 195.63 bbl of flush',
    },
    {
      id: 'wb-iron-plus-well',
      title: 'Surface iron plus casing',
      scenario: 'Blender to wellhead is 450 ft of 4.00 in iron. The well is 9,800 ft of 4.5 in 13.5# casing (0.6269 gal/ft). Find total displacement in barrels.',
      formula: 'Iron bbl = ID² × 0.0009714 × length. Casing bbl = (factor × depth) ÷ 42.',
      steps: [
        { label: 'Iron', detail: '4² × 0.0009714 × 450 = 6.994 bbl.' },
        { label: 'Casing gallons', detail: '0.6269 × 9,800 = 6,143.62 gal.' },
        { label: 'Casing barrels', detail: '6,143.62 ÷ 42 = 146.277 bbl.' },
        { label: 'Add', detail: '146.277 + 6.994 = 153.271 bbl.' },
      ],
      answer: '153.27 bbl total displacement',
    },
    {
      id: 'wb-hydro-bhtp',
      title: 'Hydrostatic head and BHTP',
      scenario: 'A well with 9,985 ft TVD is loaded with 9.25 ppg fluid. Later, treating pressure is 7,950 psi, slurry density is 12.2 ppg, TVD is 5,808 ft, and friction is 250 psi. Find hydrostatic and BHTP.',
      formula: 'Hydrostatic = ppg × TVD × 0.05195. BHTP = treating + hydrostatic − friction.',
      steps: [
        { label: 'First hydrostatic', detail: '9.25 × 9,985 × 0.05195 = 4,798.17 psi.' },
        { label: 'Slurry hydrostatic', detail: '12.2 × 5,808 × 0.05195 = 3,681.05 psi.' },
        { label: 'BHTP', detail: '7,950 + 3,681.05 − 250 = 11,381.05 psi.' },
      ],
      answer: '4,798 psi hydrostatic on the first well; BHTP 11,381 psi on the treating example',
    },
    {
      id: 'wb-frac-gradient',
      title: 'Frac gradient, fracture pressure, and ISIP check',
      scenario: 'Frac gradient is 0.821 psi/ft at 7,800 ft TVD. After another stage, ISIP is 3,411 psi at 8,893 ft TVD. Find fracture pressure and the shut-in gradient.',
      formula: 'Fracture pressure = gradient × TVD. Shut-in gradient = ISIP ÷ TVD.',
      steps: [
        { label: 'Fracture pressure', detail: '0.821 × 7,800 = 6,403.8 psi.' },
        { label: 'ISIP gradient', detail: '3,411 ÷ 8,893 = 0.384 psi/ft.' },
      ],
      answer: '6,403.8 psi fracture pressure; 0.384 psi/ft shut-in gradient',
    },
  ],
  troubleshooting: [
    {
      see: 'Treating pressure climbing while rate falls',
      cause: 'Near-wellbore screen-out, packed perforations, or a sudden PPA spike',
      action: 'Call the treater, stop sand if directed, and hold rate instead of raising it.',
    },
    {
      see: 'Flush complete but the next plug run tags sand',
      cause: 'Underflush, wrong flush depth, or capacity that ignored a liner or iron',
      action: 'Recalculate displacement from the tally and compare pumped flush barrels to the plan.',
    },
    {
      see: 'BHTP calculation disagrees with the model',
      cause: 'MD used instead of TVD, wrong slurry density, or friction left out',
      action: 'Rebuild hydrostatic with TVD and current density, then add treating and subtract friction.',
    },
  ],
  selfCheck: [
    {
      question: 'What flush volume does the three-string example produce?',
      answer: '8,216.26 gallons, or 195.63 barrels.',
    },
    {
      question: 'What total displacement do the iron and casing example produce?',
      answer: '153.27 barrels.',
    },
    {
      question: 'What hydrostatic pressure does 9.25 ppg fluid make at 9,985 ft TVD?',
      answer: '4,798 psi.',
    },
    {
      question: 'What BHTP does the treating example produce?',
      answer: '11,381 psi.',
    },
    {
      question: 'Which depth belongs in a hydrostatic calculation?',
      answer: 'True vertical depth.',
    },
    {
      question: 'Treating pressure is climbing and rate is falling. What do you do?',
      answer: 'Notify the treater, cut sand only if told to, and leave the rate where it is.',
    },
  ],
  calculatorLinks: [
    { label: 'Open Wellbore calculators', tab: 'wellbore' },
    { label: 'Multi-section wellbore capacity', tab: 'wellbore', toolId: 'wellbore__wellbore-capacity-multi-section' },
    { label: 'Overflush / underflush', tab: 'wellbore', toolId: 'wellbore__overflush-underflush-top-of-proppant-pbtd' },
  ],
  keywords: 'wellbore capacity flush displacement hydrostatic bhtp treating pressure frac gradient isip screen-out casing iron',
};
