import type { FieldBulletin } from '../types';

export const MATH_BULLETIN: FieldBulletin = {
  id: 'math',
  section: 'math',
  level: 'green',
  topic: 'math',
  sectionLabel: 'Math',
  title: 'Frac Field Math, Unit Conversions & Sanity Checks',
  subtitle: 'Barrels, tank gallons, pipe capacity, and the 0.0009714 wellbore shortcut',
  readMinutes: 14,
  accent: '#1e40af',
  accentSoft: '#dbeafe',
  presentation: 'manual',
  outcomes: [
    'Convert gallons, barrels, and tank dimensions without mixing units.',
    'Calculate pipe and casing capacity with the 0.0009714 shortcut.',
    'Check a ticket against a capacity factor before a flush is trusted.',
  ],
  tldr: [
    'Lock 42 gal/bbl and 231 in³/gal before you touch a tank strap or a flush volume.',
    'Pipe and casing capacity in barrels is ID² × 0.0009714 × length in feet.',
    'Add every casing string and every stick of iron, then back-calculate the capacity factor if the ticket disagrees.',
  ],
  concepts: [
    'One barrel is 42 gallons.',
    'A cubic foot is 7.48 gallons.',
    'Capacity in barrels is ID squared times 0.0009714 times length.',
    'A multi-string well is the sum of each interval.',
    'A capacity factor check uses barrels times 42, divided by depth.',
  ],
  safety: [
    {
      tone: 'amber',
      title: 'A wrong unit is a wrong flush',
      body: 'A flush calculated in gallons and pumped as barrels will miss the perforations. Write the unit on every line before the volume is called.',
    },
    {
      tone: 'red',
      title: 'Do not invent an inside diameter',
      body: 'If the casing ID or the iron ID is not on the ticket or the tally, stop and get it. A guessed ID makes a guessed flush.',
    },
  ],
  sections: [
    {
      id: 'math-units',
      heading: 'The units that have to agree',
      blocks: [
        {
          type: 'p',
          text: 'Field math is unit discipline. A tank ticket in gallons, a flush in barrels, and a casing table in gallons per foot only agree after the conversion. One barrel is 42 gallons. One cubic foot is 7.48 gallons. One gallon is 231 cubic inches. Write the unit on every line.',
        },
        {
          type: 'table',
          table: {
            caption: 'Conversions used on this location',
            headers: ['From', 'To', 'Multiply or divide'],
            rows: [
              ['Gallons', 'Barrels', 'Divide by 42'],
              ['Barrels', 'Gallons', 'Multiply by 42'],
              ['Cubic feet', 'Gallons', 'Multiply by 7.48'],
              ['Cubic inches', 'Gallons', 'Divide by 231'],
            ],
          },
        },
        {
          type: 'p',
          text: 'A square-cornered frac-tank trailer is a box. Volume in cubic feet is length times width times height, with every side in feet. Gallons are that volume times 7.48. Do not use this box formula on a round chemical tank or a round acid tank. Those tanks are strapped, not measured as boxes.',
        },
        {
          type: 'p',
          text: 'The example trailer is 10 ft wide, 22 ft long, and 12 ft high. That is 2,640 cubic feet, or 19,747.2 gallons, if it is filled to the roof line. A real tank is not filled to the roof. Usable volume stops above the unusable bottoms. The box calculation is the capacity check, not the strap.',
        },
      ],
    },
    {
      id: 'math-pipe',
      heading: 'Pipe and casing capacity',
      blocks: [
        {
          type: 'p',
          text: 'The field shortcut for internal capacity is barrels = ID squared × 0.0009714 × length in feet. The same relationship is ID squared × length ÷ 1,029.4. Use one form and stay with it. The ID is the inside diameter in inches.',
        },
        { type: 'figure', figure: 'capacity-length' },
        {
          type: 'formula',
          expression: 'Barrels = ID² × 0.0009714 × length',
          variables: [
            { symbol: 'ID', meaning: 'Inside diameter in inches' },
            { symbol: 'length', meaning: 'Length in feet' },
            { symbol: '0.0009714', meaning: 'Field constant that turns inch-squared feet into barrels' },
          ],
        },
        {
          type: 'p',
          text: 'A 5.00 inch ID well that is 5,000 ft deep holds 25 × 0.0009714 × 5,000 = 121.425 barrels. Report the unrounded number with the rounded field number so the next person can see the arithmetic.',
        },
        {
          type: 'table',
          table: {
            caption: 'Capacity of a 5.00 inch ID at three lengths',
            headers: ['Length, ft', 'Barrels per foot', 'Barrels'],
            rows: [
              ['1,000', '0.024285', '24.285'],
              ['5,000', '0.024285', '121.425'],
              ['8,200', '0.024285', '199.137'],
            ],
          },
        },
      ],
    },
    {
      id: 'math-strings',
      heading: 'More than one casing string',
      blocks: [
        {
          type: 'p',
          text: 'A well with more than one casing string is the sum of each interval. Use the capacity factor in gallons per foot for that OD and weight, because wall thickness changes the ID. Multiply each factor by its interval length, add the gallons, then divide by 42 if the flush is called in barrels.',
        },
        {
          type: 'p',
          text: 'In the two-string example, 7 inch casing at 1.6535 gal/ft covers 400 ft, and 4.5 inch casing at 0.6528 gal/ft covers the next 7,100 ft. The well holds 5,296.28 gallons. Do not use one factor for the whole depth.',
        },
        {
          type: 'p',
          text: 'Surface iron is added the same way. Each stick uses its own ID and length. A flush that counts only the casing leaves the iron full of the previous fluid.',
        },
      ],
    },
    {
      id: 'math-check',
      heading: 'Back-calculating a capacity factor',
      blocks: [
        {
          type: 'p',
          text: 'If a well holds a known volume at a known depth, the capacity factor in gallons per foot is barrels times 42, divided by depth. Match that factor to the casing table before the flush is trusted. A factor that does not match the ticket means the depth, the volume, or the casing call is wrong.',
        },
        {
          type: 'formula',
          expression: 'Capacity factor = (barrels × 42) ÷ depth',
          variables: [
            { symbol: 'barrels', meaning: 'Volume the well held' },
            { symbol: 'depth', meaning: 'Depth in feet that held that volume' },
          ],
        },
        {
          type: 'p',
          text: 'A well that holds 205 barrels at 13,470 ft has a capacity factor of 8,610 ÷ 13,470 = 0.6392 gal/ft. That matches 4.5 inch 12.75 pound casing in the table used by this handbook. If the ticket named a different weight, stop and resolve it.',
        },
      ],
    },
    {
      id: 'math-sanity',
      heading: 'Sanity checks before the number is called',
      blocks: [
        {
          type: 'p',
          text: 'Check the order of magnitude. A 5 inch well holds about 0.024 barrels per foot, so 5,000 ft is about 120 barrels, not 1,200. A tank of about 2,600 cubic feet holds about 20,000 gallons, not 2,000. If the answer is ten times too large, a unit was skipped.',
        },
        {
          type: 'p',
          text: 'Check the ID. Casing OD is not casing ID. Iron OD is not iron ID. The shortcut uses inside diameter. Using OD makes the capacity too large and the flush too long.',
        },
        {
          type: 'list',
          items: [
            'Write gallons or barrels on every line.',
            'Use inside diameter, not outside diameter.',
            'Add every string and every stick of iron.',
            'Back-calculate the capacity factor if the ticket and the volume disagree.',
          ],
        },
      ],
    },
    {
      id: 'math-flush',
      heading: 'Using the capacity number on a flush',
      blocks: [
        {
          type: 'p',
          text: 'A flush volume is a capacity volume plus any planned extra. The capacity part comes from the well and the iron. The extra part comes from the procedure. Do not add extra barrels because the first number “looks short.” Calculate the capacity, then add only the extra the procedure names.',
        },
        {
          type: 'p',
          text: 'If the well is 121.425 barrels and the surface iron is a separate calculated volume, add those two numbers. Do not use the well capacity alone and call it the flush. Sand or acid left in the iron is still in the treating path.',
        },
        {
          type: 'p',
          text: 'Write the flush in one unit. If the pumps count barrels, convert gallons to barrels before the volume is called. A call of “5,296 gallons” and a pump counter in barrels will not match unless someone divides by 42. 5,296.28 ÷ 42 = 126.102 barrels.',
        },
        {
          type: 'p',
          text: 'During the flush, compare pumped barrels with the calculated flush. A flush that ends early leaves the previous fluid in the well. A flush that runs long pushes the treatment past the planned place. Either miss is a call, not a quiet correction after the stage.',
        },
        {
          type: 'p',
          text: 'If the ticket capacity and the shortcut disagree, find out which ID and which length each one used. A ticket that used measured depth and a shortcut that used true vertical depth will not match on a directional well. Capacity uses the length of pipe, which is measured depth, not true vertical depth. Hydrostatic pressure uses true vertical depth. Do not swap those two depths.',
        },
      ],
    },
    {
      id: 'math-mistakes',
      heading: 'Mistakes that change the volume',
      blocks: [
        {
          type: 'p',
          text: 'Using casing OD instead of ID is the most common capacity error. A 5.5 inch OD casing does not have a 5.5 inch ID. The wall takes space. Use the ID from the tally or the capacity factor from the table for that weight.',
        },
        {
          type: 'p',
          text: 'Using one capacity factor for a two-string well is the next error. The top string and the bottom string hold different gallons per foot. Add the intervals. Do not average the factors unless the procedure specifically says to, and this handbook does not.',
        },
        {
          type: 'p',
          text: 'Forgetting surface iron makes the flush short by the iron volume. A 4.00 inch ID line that is 450 ft long holds 16 × 0.0009714 × 450 = 6.994 barrels. That is small beside a deep well, and it is still part of the displacement.',
        },
        {
          type: 'p',
          text: 'Rounding too early hides a miss. Keep three decimals through the capacity math, then round the called volume the way the procedure says. A chain of early rounding can move a flush by a barrel or more on a long well.',
        },
        {
          type: 'p',
          text: 'A tank strap and a box calculation answer different questions. The box calculation checks whether the trailer size matches the ticket. The strap says how much fluid is in the tank now. Use the strap for the fluid on hand. Use the box calculation only as a size check on a square-cornered frac-tank trailer.',
        },
        {
          type: 'table',
          table: {
            caption: 'Which depth or diameter belongs in which calculation',
            headers: ['Calculation', 'Use this', 'Do not use this'],
            rows: [
              ['Pipe capacity', 'Inside diameter and measured length', 'Outside diameter'],
              ['Flush volume', 'Measured depth of the pipe', 'True vertical depth'],
              ['Hydrostatic pressure', 'True vertical depth', 'Measured depth on a directional well'],
              ['Tank fluid on hand', 'Strap', 'Roof-line box volume'],
            ],
          },
        },
      ],
    },
    {
      id: 'math-field-checks',
      heading: 'Checks a hand can do before the calculator',
      blocks: [
        {
          type: 'p',
          text: 'Before a calculator is opened, estimate the answer. One thousand gallons is about 24 barrels, because 1,000 ÷ 42 is about 23.8. Twenty-five thousand gallons is about 600 barrels. If the estimate and the calculator differ by a factor of ten, stop and find the unit error.',
        },
        {
          type: 'p',
          text: 'Pipe capacity has a similar estimate. A 5 inch ID holds about 0.024 barrels per foot. One thousand feet is about 24 barrels. Five thousand feet is about 120 barrels. A 4 inch ID holds 16 × 0.0009714 = 0.0155 barrels per foot, so 1,000 ft is about 15.5 barrels.',
        },
        {
          type: 'p',
          text: 'A capacity factor in gallons per foot can be turned into barrels per foot by dividing by 42. A factor of 0.6528 gal/ft is 0.0155 bbl/ft. Over 7,100 ft that is about 110 barrels, which matches 4,634.88 ÷ 42 = 110.354 barrels. If the barrel estimate and the gallon total disagree, one of the multiplications was skipped.',
        },
        {
          type: 'p',
          text: 'On a multi-string well, estimate each interval, then add. The 400 ft top interval at 1.6535 gal/ft is about 660 gallons, or about 16 barrels. The long bottom interval is the one that dominates the flush. If the short top interval is larger than the long bottom interval, the lengths were swapped.',
        },
        {
          type: 'p',
          text: 'Write the estimate beside the calculated number. The estimate is not the number that gets pumped. It is the check that catches a misplaced decimal before the flush is called. If the calculated number and the estimate agree, then the ticket units can be trusted enough to proceed to the procedure check.',
        },
        {
          type: 'list',
          items: [
            '1,000 gal is about 24 bbl.',
            'A 5 inch ID holds about 24 bbl per 1,000 ft.',
            'A 4 inch ID holds about 15.5 bbl per 1,000 ft.',
            'The long casing interval should dominate a multi-string flush.',
          ],
        },
      ],
    },
    {
      id: 'math-handoff',
      heading: 'What the next hand needs to hear',
      blocks: [
        {
          type: 'p',
          text: 'A math call names the volume, the unit, and the source of the ID or the capacity factor. “Flush is 126 barrels, from the two-string tally, measured depth” is a usable call. “Flush is about 5,000” is not.',
        },
        {
          type: 'p',
          text: 'If a capacity factor was back-calculated, say the volume, the depth, and the factor. “205 barrels at 13,470 feet gives 0.639 gallons per foot” lets the next hand check the casing table. A factor with no depth cannot be checked.',
        },
        {
          type: 'p',
          text: 'If the ticket and the calculation disagree, the handoff says they disagree and the flush is not being pumped yet. Do not average the two numbers. One of them is wrong, and the flush waits until the wrong one is found.',
        },
        {
          type: 'p',
          text: 'Keep the unrounded capacity with the rounded call. The next hand may need 121.425 barrels to see that the arithmetic used 5,000 ft and a 5.00 inch ID. A rounded 121 alone does not show the inputs.',
        },
        {
          type: 'p',
          text: 'A design ticket may list clean volume in barrels and a chemical tote in gallons. Convert the tote to barrels only if the comparison needs one unit. Do not convert the well flush into gallons just because the tote is in gallons. Keep each number in the unit the next calculation needs, and write that unit beside it.',
        },
        {
          type: 'p',
          text: 'If two people calculated the same flush and the answers differ, compare the inputs before comparing the answers. Different IDs, different lengths, or one person using OD will explain the gap. Matching answers from the same wrong ID are not a check.',
        },
        {
          type: 'p',
          text: 'The same discipline applies to a tank ticket. If the pit report says 25,200 gallons and the design says 600 barrels, those two numbers agree. If the design says 600 and the pit report says 600, the units do not agree, and the pad is short by a factor of 42. Ask which unit each number uses before the fluid is called short or long.',
        },
        {
          type: 'p',
          text: 'A capacity check on the 10 by 22 by 12 ft trailer is the same kind of unit check. 19,747 gallons is the roof-line volume. A strap that reads near that number on a tank that is not full means the strap or the tank identity is wrong. Do not pump from a tank whose strap and size cannot be reconciled.',
        },
      ],
    },
    {
      id: 'math-limits',
      heading: 'What this handbook does not replace',
      blocks: [
        {
          type: 'p',
          text: 'The casing table, the iron tally, and the tank strap are the source numbers. This handbook gives the conversions and the shortcut. If the tally and the shortcut disagree, the tally wins after the disagreement is resolved.',
        },
        {
          type: 'p',
          text: 'Frac tanks are square-cornered 500 barrel trailers. Chemical tanks and acid tanks are round. A capacity check that treats a round tank as a box is the wrong check. Use the strap for a round tank.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'math-gal-bbl',
      title: 'Clean fluid: gallons to barrels',
      scenario: 'The pit report shows 25,200 gallons of clean fluid ready for the pad. Convert that ticket to barrels before you compare it to the design.',
      formula: 'Barrels = gallons ÷ 42.',
      steps: [
        { label: 'Conversion', detail: '1 barrel = 42 gallons.' },
        { label: 'Divide', detail: '25,200 ÷ 42 = 600.' },
      ],
      answer: '600 bbl of clean fluid',
    },
    {
      id: 'math-tank-gal',
      title: 'Rectangular tank capacity',
      scenario: 'A square-cornered frac-tank trailer is 10 ft across, 22 ft in length, and 12 ft tall. Find the gallon capacity if the tank is filled to the roof line.',
      formula: 'Gallons = length × width × height × 7.48.',
      steps: [
        { label: 'Cubic feet', detail: '10 × 22 × 12 = 2,640 ft³.' },
        { label: 'Gallons', detail: '2,640 × 7.48 = 19,747.2 gal.' },
      ],
      answer: '19,747.2 gal',
    },
    {
      id: 'math-well-capacity',
      title: 'Single-string wellbore capacity',
      scenario: 'A vertical well has a 5.00 in inner diameter and is 5,000 ft deep. Estimate barrel capacity with the field shortcut.',
      formula: 'Barrels = ID² × 0.0009714 × depth.',
      steps: [
        { label: 'Square the ID', detail: '5² = 25.' },
        { label: 'Barrels per foot', detail: '25 × 0.0009714 = 0.024285 bbl/ft.' },
        { label: 'Depth', detail: '0.024285 × 5,000 = 121.425 bbl.' },
      ],
      answer: '121.4 bbl, or 121.425 bbl before rounding',
    },
    {
      id: 'math-multi-cf',
      title: 'Two-string casing plus a capacity-factor check',
      scenario: 'Casing is 7 in at 1.6535 gal/ft from 0 to 400 ft and 4.5 in at 0.6528 gal/ft from 400 to 7,500 ft. After the job, a well holds 205 bbl at 13,470 ft. Find the gallons in the two-string well, then the capacity factor of the second well.',
      formula: 'Gallons = sum of capacity factor × interval length. Capacity factor = (barrels × 42) ÷ depth.',
      steps: [
        { label: 'Top interval', detail: '1.6535 × 400 = 661.4 gal.' },
        { label: 'Bottom interval', detail: '0.6528 × 7,100 = 4,634.88 gal.' },
        { label: 'Add', detail: '661.4 + 4,634.88 = 5,296.28 gal.' },
        { label: 'Check well', detail: '205 × 42 = 8,610 gal. 8,610 ÷ 13,470 = 0.6392 gal/ft.' },
      ],
      answer: '5,296.28 gal in the two-string well; 0.6392 gal/ft on the check well',
    },
  ],
  troubleshooting: [
    {
      see: 'Flush volume is about ten times the expected barrels',
      cause: 'Gallons were left unconverted, or feet and inches were mixed',
      action: 'Rewrite the units and recalculate before the flush is pumped.',
    },
    {
      see: 'Capacity is larger than the casing table',
      cause: 'Outside diameter was used instead of inside diameter',
      action: 'Recalculate with the inside diameter from the tally.',
    },
    {
      see: 'Back-calculated capacity factor does not match the ticket',
      cause: 'Wrong depth, wrong volume, or the wrong casing weight',
      action: 'Stop and resolve the mismatch before the flush is trusted.',
    },
  ],
  selfCheck: [
    {
      question: 'How many gallons are in one barrel?',
      answer: '42 gallons.',
    },
    {
      question: 'What is the field shortcut for barrels of pipe capacity?',
      answer: 'ID squared times 0.0009714 times length in feet.',
    },
    {
      question: 'A 5.00 inch ID well is 5,000 ft deep. About how many barrels does it hold?',
      answer: 'About 121.4 barrels.',
    },
    {
      question: 'How do you find a capacity factor from a known volume and depth?',
      answer: 'Barrels times 42, divided by depth in feet.',
    },
    {
      question: 'May a round chemical tank be measured with the box formula?',
      answer: 'No. Round tanks are strapped. The box formula is for a square-cornered frac-tank trailer.',
    },
    {
      question: 'The ticket and the back-calculated capacity factor disagree. What do you do?',
      answer: 'Hold the flush until the volume, the depth, and the casing weight agree.',
    },
  ],
  calculatorLinks: [
    { label: 'Open Math calculators', tab: 'math' },
    { label: 'Tank / cube volume', tab: 'math', toolId: 'math__tank-cube-volume-length-width-height' },
    { label: 'Capacity factor', tab: 'math', toolId: 'math__capacity-factor-reverse' },
    { label: 'Open Wellbore calculators', tab: 'wellbore' },
  ],
  keywords: 'math conversion 42 gal bbl tank pipe iron 0.0009714 capacity factor casing wellbore gallons cubic',
};
