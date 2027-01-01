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
    'Change gallons, barrels, and tank sizes without mixing the units.',
    'Find how many barrels a pipe or casing holds with the 0.0009714 shortcut.',
    'Check a job-design volume against a capacity factor before anyone trusts a flush.',
  ],
  tldr: [
    'One barrel is 42 gallons. One gallon is 231 cubic inches. Lock those two facts before you read a tank strap or a flush volume.',
    'To find pipe barrels, square the inside diameter, multiply by 0.0009714, then multiply by feet of length.',
    'Add every casing string and every stick of iron. If the job design disagrees, work the capacity factor backward.',
  ],
  concepts: [
    'One barrel is 42 gallons.',
    'A cubic foot is 7.48 gallons.',
    'Capacity in barrels is ID squared times 0.0009714 times length.',
    'A well with more than one casing string is the sum of each interval.',
    'A capacity factor check uses barrels times 42, divided by depth.',
  ],
  safety: [
    {
      tone: 'amber',
      title: 'A wrong unit is a wrong flush',
      body: 'A flush worked in gallons and pumped as barrels will miss the perforations. Perforations are the holes in the casing where fluid leaves the well. Write the unit on every line before the volume is called.',
    },
    {
      tone: 'red',
      title: 'Do not invent an inside diameter',
      body: 'If the casing ID is missing, stop and get it. If the iron ID is missing, stop and get it. Look on the job design and the tally. A tally is the written list of pipe sizes and lengths. A guessed ID makes a guessed flush.',
    },
  ],
  sections: [
    {
      id: 'math-units',
      heading: 'The units that have to agree',
      blocks: [
        {
          type: 'p',
          text: 'Field math only works when every number uses the same kind of unit. A tank strap may be written in gallons. A flush may be written in barrels. A casing table may list gallons in one foot of pipe. Those numbers agree only after you convert them. One barrel holds 42 gallons. One cubic foot holds 7.48 gallons. One gallon holds 231 cubic inches. Write the unit on every line.',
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
          text: 'A tank strap is a reading of how much fluid is in a tank right now. A cubic foot is a box 1 foot on each side. A cubic inch is a tiny box 1 inch on each side.',
        },
        {
          type: 'p',
          text: 'A square-cornered frac-tank trailer is shaped like a box. These trailers are 500 barrel tanks. Volume in cubic feet is length times width times height. Every side must be in feet. Gallons are that cubic-foot volume times 7.48. Round chemical tanks and round acid tanks are not boxes. Read those round tanks with a strap.',
        },
        {
          type: 'p',
          text: 'The example trailer is 10 ft wide, 22 ft long, and 12 ft high. That size is 2,640 cubic feet. Times 7.48, that is 19,747.2 gallons if the tank is filled to the roof. A real tank is not filled to the roof. Fluid at the bottom that cannot be pumped is called bottoms. Usable volume stops above those bottoms. The box math checks trailer size. It is not the strap.',
        },
      ],
    },
    {
      id: 'math-pipe',
      heading: 'Pipe and casing capacity',
      blocks: [
        {
          type: 'p',
          text: 'Capacity means how much fluid a pipe can hold. Casing is the steel pipe in the well. Iron is the pipe on the ground from the pumps to the wellhead. Inside diameter, written ID, is the width of the hole inside the pipe. ID is in inches. Outside diameter, written OD, is the width across the outside. The wall takes space, so ID is smaller than OD.',
        },
        {
          type: 'p',
          text: 'The field shortcut is barrels equals ID squared times 0.0009714 times length in feet. You can also do ID squared times length, then divide by 1,029.4. Pick one form and stay with it. The number 0.0009714 is a field constant. It turns inch-squared feet into barrels.',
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
          text: 'A well with a 5.00 inch ID is 5,000 ft deep. It holds 25 × 0.0009714 × 5,000 = 121.425 barrels. Keep the unrounded number next to the rounded field number. The next person can then see the arithmetic.',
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
          text: 'Some wells have more than one size of casing. A casing string is one run of the same size pipe. Each stretch of one size is an interval. Find the gallons in each interval. Then add those gallons.',
        },
        {
          type: 'p',
          text: 'A capacity factor is how many gallons one foot of that pipe holds. Use the factor for that OD and that weight. A heavier wall makes the ID smaller. Multiply each factor by its interval length. Add the gallons. If the flush is called in barrels, divide the gallon total by 42.',
        },
        {
          type: 'p',
          text: 'Here is a two-string well. The top 400 ft is 7 inch casing at 1.6535 gal/ft. The next 7,100 ft is 4.5 inch casing at 0.6528 gal/ft. The well holds 5,296.28 gallons. One factor for the whole depth would be wrong.',
        },
        {
          type: 'p',
          text: 'Surface iron is added the same way. Each stick of iron has its own ID and its own length. If the flush counts only the casing, the iron stays full of the old fluid.',
        },
      ],
    },
    {
      id: 'math-check',
      heading: 'Back-calculating a capacity factor',
      blocks: [
        {
          type: 'p',
          text: 'Sometimes you already know how many barrels a well held. You also know the depth that held that volume. You can work backward to the capacity factor. Change the barrels to gallons. Then divide by the depth in feet. Compare that factor with the casing table before anyone trusts the flush. If the factor does not match the job design, the depth, the volume, or the casing call is wrong.',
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
          text: 'A well that holds 205 barrels at 13,470 ft gives 8,610 gallons. Then 8,610 ÷ 13,470 = 0.6392 gal/ft. That matches 4.5 inch casing that weighs 12.75 pounds per foot in this handbook table. If the job design named a different weight, stop. Settle that mismatch before the flush is trusted.',
        },
      ],
    },
    {
      id: 'math-sanity',
      heading: 'Sanity checks before the number is called',
      blocks: [
        {
          type: 'p',
          text: 'A sanity check asks if the answer is even the right size. A 5 inch well holds about 0.024 barrels in each foot. So 5,000 ft is about 120 barrels. It is not 1,200 barrels. A tank of about 2,600 cubic feet holds about 20,000 gallons. It is not 2,000 gallons. If the answer is ten times too large, a unit was skipped.',
        },
        {
          type: 'p',
          text: 'Using OD in the shortcut makes capacity too large. Then the flush runs too long.',
        },
        {
          type: 'list',
          items: [
            'Write gallons or barrels on every line.',
            'Use inside diameter, not outside diameter.',
            'Add every string and every stick of iron.',
            'Work the capacity factor backward if the job design and the volume disagree.',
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
          text: 'A flush volume is the capacity volume plus any planned extra. Capacity comes from the well and the iron. The extra comes from the procedure. The procedure is the written steps for this job. Do not add extra barrels because the first number looks short. Calculate the capacity. Then add only the extra the procedure names.',
        },
        {
          type: 'p',
          text: 'If the well holds 121.425 barrels, add the separate iron volume. Well capacity alone is not the flush. Sand or acid left in the iron is still in the path the treatment travels.',
        },
        {
          type: 'p',
          text: 'Call the flush in one unit. If the pumps count barrels, change gallons to barrels first. A call of 5,296 gallons will not match a barrel pump counter. Someone must divide by 42. 5,296.28 ÷ 42 = 126.102 barrels.',
        },
        {
          type: 'p',
          text: 'While the flush is pumped, compare pumped barrels with the calculated flush. A flush that ends early leaves the old fluid in the well. A flush that runs long pushes the treatment past the planned place. Either miss is a call to the supervisor. It is not a quiet fix after the stage.',
        },
        {
          type: 'p',
          text: 'Measured depth is the length along the pipe. True vertical depth is how far straight down the well goes. On a well that turns, those two lengths differ. Capacity uses measured depth, because fluid fills the pipe along its length. Hydrostatic pressure is the push from the weight of fluid standing in the well. Hydrostatic pressure uses true vertical depth. Do not swap those two depths. If job-design capacity and the shortcut disagree, find which ID and which length each one used.',
        },
      ],
    },
    {
      id: 'math-mistakes',
      heading: 'Mistakes that change the volume',
      blocks: [
        {
          type: 'p',
          text: 'A 5.5 inch OD casing does not have a 5.5 inch ID. Take the ID from the tally. Or take the capacity factor from the table for that weight.',
        },
        {
          type: 'p',
          text: 'Do not average two capacity factors unless the procedure says to. This handbook does not say to average them.',
        },
        {
          type: 'p',
          text: 'A surface line has a 4.00 inch ID. It is 450 ft long. It holds 16 × 0.0009714 × 450 = 6.994 barrels. That iron volume is small next to a deep well. It is still part of the flush.',
        },
        {
          type: 'p',
          text: 'Rounding too early can hide a miss. Keep three decimals through the capacity math. Then round the called volume the way the procedure says. Early rounding can move a long-well flush by a barrel or more.',
        },
        {
          type: 'p',
          text: 'The box calculation asks if trailer size matches the job design. The strap tells the fluid on hand. Use the strap for fluid on hand.',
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
          text: 'Estimate the answer before you open a calculator. One thousand gallons is about 24 barrels, because 1,000 ÷ 42 is about 23.8. Twenty-five thousand gallons is about 600 barrels. If the estimate and the calculator differ by a factor of ten, stop. Find the unit error.',
        },
        {
          type: 'p',
          text: 'Look back at the 5 inch well for a pipe estimate. One thousand feet is about 24 barrels. A 4 inch ID holds 16 × 0.0009714 = 0.0155 barrels per foot. So 1,000 ft of that pipe is about 15.5 barrels.',
        },
        {
          type: 'p',
          text: 'You can turn a capacity factor into barrels per foot. Divide the gallons-per-foot factor by 42. A factor of 0.6528 gal/ft is 0.0155 bbl/ft. Over 7,100 ft that is about 110 barrels. That matches 4,634.88 ÷ 42 = 110.354 barrels. If the barrel estimate and the gallon total disagree, one multiplication was skipped.',
        },
        {
          type: 'p',
          text: 'On a well with more than one string, estimate each interval. Then add. The 400 ft top interval at 1.6535 gal/ft is about 660 gallons. That is about 16 barrels. The long bottom interval should be the larger share of the flush. If the short top interval comes out larger, the lengths were swapped.',
        },
        {
          type: 'p',
          text: 'Write the estimate beside the calculated number. The estimate is not the volume that gets pumped. It catches a decimal in the wrong place. If the two numbers agree, take the next step. That next step is the procedure check.',
        },
        {
          type: 'list',
          items: [
            '1,000 gal is about 24 bbl.',
            'A 5 inch ID holds about 24 bbl per 1,000 ft.',
            'A 4 inch ID holds about 15.5 bbl per 1,000 ft.',
            'The long casing interval should be the larger part of a multi-string flush.',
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
          text: 'A math call names three things. It names the volume. It names the unit. It names where the ID or the capacity factor came from. “Flush is 126 barrels, from the two-string tally, measured depth” is a usable call. “Flush is about 5,000” is not.',
        },
        {
          type: 'p',
          text: 'If a capacity factor was worked backward, say the volume, the depth, and the factor. Say “205 barrels at 13,470 feet gives 0.639 gallons per foot.” The next hand can then check the casing table. A factor with no depth cannot be checked.',
        },
        {
          type: 'p',
          text: 'If the job design and the calculation disagree, say so. The flush is not being pumped yet. Do not average the two numbers. One of them is wrong. The flush waits until the wrong one is found.',
        },
        {
          type: 'p',
          text: 'Keep the unrounded capacity with the rounded call. The next hand may need 121.425 barrels. That number shows the math used 5,000 ft and a 5.00 inch ID. A rounded 121 alone does not show those inputs.',
        },
        {
          type: 'p',
          text: 'A pump schedule may list clean volume in barrels. A chemical tote may be listed in gallons. Change the tote to barrels only if the comparison needs one unit. Do not change the well flush into gallons just because the tote is in gallons. Keep each number in the unit the next calculation needs. Write that unit beside it.',
        },
        {
          type: 'p',
          text: 'If two people get different flush answers, compare the inputs first. Different IDs, different lengths, or one person using OD will explain the gap. Two matching answers from the same wrong ID are not a check.',
        },
        {
          type: 'p',
          text: 'Tank numbers need the same unit check. A total strap of 25,200 gallons agrees with a job design of 600 barrels. If both papers say 600, the units do not agree. Then the pad is short by a factor of 42. Ask which unit each number uses before anyone calls the fluid short or long.',
        },
        {
          type: 'p',
          text: 'The 10 by 22 by 12 ft trailer has a roof-line volume of 19,747 gallons. A strap near that number on a tank that is not full is a warning. The strap or the tank identity is wrong. Do not pump from a tank whose strap and size cannot be made to match.',
        },
      ],
    },
    {
      id: 'math-limits',
      heading: 'What this handbook does not replace',
      blocks: [
        {
          type: 'p',
          text: 'The casing table, the iron tally, and the tank strap are the numbers you start from. This handbook gives the conversions and the shortcut. If the tally and the shortcut disagree, the tally wins after the disagreement is settled.',
        },
        {
          type: 'p',
          text: 'Frac tanks here are square-cornered 500 barrel trailers. Chemical tanks and acid tanks are round. Do not size-check a round tank as a box.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'math-gal-bbl',
      title: 'Clean fluid: gallons to barrels',
      scenario: 'The total strap of tanks shows 25,200 gallons of clean fluid ready for the pad. Change that strap to barrels before you compare it to the job design.',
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
      see: 'Back-calculated capacity factor does not match the job design',
      cause: 'Wrong depth, wrong volume, or the wrong casing weight',
      action: 'Stop. Find the wrong depth, volume, or casing weight before anyone trusts the flush.',
    },
  ],
  selfCheck: [
    {
      question: 'How many gallons are in one barrel?',
      answer: '42 gallons.',
    },
    {
      question: 'What is the field shortcut for barrels of pipe capacity?',
      answer: 'Square the ID, multiply by 0.0009714, then multiply by length in feet.',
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
      answer: 'No. Use a strap on a round tank. The box formula is for a square-cornered frac-tank trailer.',
    },
    {
      question: 'The job design and the back-calculated capacity factor disagree. What do you do?',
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
