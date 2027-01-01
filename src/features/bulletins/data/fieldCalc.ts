import type { FieldBulletin } from '../types';

const PURPLE = '#4c3d6b';
const PURPLE_SOFT = '#ece8f3';

export const FIELD_CALC_GREEN: FieldBulletin = {
  id: 'field-calc-green',
  section: 'field-calc',
  level: 'green',
  topic: 'field-calc',
  sectionLabel: 'Field Calc',
  title: 'Field Calculations for New Hands',
  subtitle: 'Barrels, tank gallons, hydrostatic pressure, and chemical gallons per minute',
  readMinutes: 15,
  accent: PURPLE,
  accentSoft: PURPLE_SOFT,
  presentation: 'manual',
  outcomes: [
    'Change tank straps from gallons to barrels, and keep the unit on the number.',
    'Find hydrostatic pressure from density and true vertical depth.',
    'Turn a chemical setpoint into gallons per minute, and stop when a number has no unit.',
  ],
  tldr: [
    'An oilfield barrel holds 42 gallons. Write the unit on the line before you convert.',
    'Hydrostatic pressure uses density, true vertical depth, and 0.05195. Hole size does not change it.',
    'A chemical pump rate is clean barrels per minute times 0.042 times the gallons-per-thousand setpoint.',
  ],
  concepts: [
    'Hydrostatic pressure depends on density and true vertical depth.',
    'Chemical gallons per minute follow the clean rate and the setpoint.',
    'A frac tank is a square-cornered trailer. A round tank is a chemical or acid tank.',
    'Capacity, fill-up, and annular volume answer different questions.',
    'A number with no unit is not ready to use.',
  ],
  safety: [
    {
      tone: 'amber',
      title: 'A wrong flush is a well problem',
      body: 'If the flush volume does not match the tally, stop and call the supervisor. Do not guess a capacity to make the job design agree.',
    },
    {
      tone: 'red',
      title: 'Stay clear while you check a number',
      body: 'Do the arithmetic from a safe spot. A calculation is not a reason to walk up to live iron or to open a tank hatch.',
    },
  ],
  sections: [
    {
      id: 'field-calc-green-units',
      heading: 'Units you will use on every job',
      blocks: [
        {
          type: 'p',
          text: 'Field math fails most often on the unit, not on the divide. Tank straps may be in gallons. The job design may be in barrels. A pump rate may be in barrels per minute. Those numbers agree only after you convert. One cubic foot is 7.48 gallons. Write the unit beside every number you copy from the job design.',
        },
        {
          type: 'p',
          text: 'A box tank is length times width times height. Keep every side in feet. Multiply the cubic feet by 7.48 to get gallons. Then divide gallons by 42 to get barrels. If one side was measured in inches, change that side to feet before you multiply.',
        },
        {
          type: 'list',
          items: [
            'Gallons to barrels: divide by 42.',
            'Barrels to gallons: multiply by 42.',
            'Cubic feet to gallons: multiply by 7.48.',
            'A number with no unit is not ready to use.',
          ],
        },
      ],
    },
    {
      id: 'field-calc-green-hydro',
      heading: 'Hydrostatic pressure is the weight of the fluid column',
      blocks: [
        {
          type: 'p',
          text: 'Hydrostatic pressure is the push from fluid standing in the well. It depends on how heavy the fluid is. Density is that heaviness, in pounds per gallon. It also depends on true vertical depth. True vertical depth is how far straight down the well goes. A larger casing does not raise hydrostatic pressure. A longer measured depth on a sideways well does not raise it either, unless the true vertical depth also grows. Measured depth is the length along the hole.',
        },
        {
          type: 'formula',
          expression: 'Hydrostatic psi = density × TVD × 0.05195',
          variables: [
            { symbol: 'density', meaning: 'Fluid density in pounds per gallon' },
            { symbol: 'TVD', meaning: 'True vertical depth in feet' },
            { symbol: '0.05195', meaning: 'The constant used by the wellbore calculators' },
          ],
        },
        { type: 'figure', figure: 'hydrostatic-depth' },
        {
          type: 'p',
          text: 'Fresh water is often taken near 8.33 or 8.34 pounds per gallon, depending on the card in front of you. The calculators in this app use the density you enter. Do not swap in a shortcut of 0.052 or 0.0519 when the card and the calculator both use 0.05195.',
        },
        {
          type: 'p',
          text: 'Example for the chart: 8.60 pounds per gallon at 6,850 feet true vertical depth. Multiply 8.60 by 6,850 to get 58,910. Multiply 58,910 by 0.05195 to get 3,060.4 psi. The marked point on the chart is that result.',
        },
      ],
    },
    {
      id: 'field-calc-green-rate',
      heading: 'Rate, time, and a chemical setpoint',
      blocks: [
        {
          type: 'p',
          text: 'Pump rate on a frac job is usually barrels per minute. If a tank drops 84 gallons in one minute, the rate is 2 barrels per minute. That is true only if the tank factor is honest. It is also true only if nothing else is filling or emptying that tank.',
        },
        {
          type: 'formula',
          expression: 'Chemical GPM = clean BPM × 0.042 × GPT',
          variables: [
            { symbol: 'BPM', meaning: 'Clean pump rate in barrels per minute' },
            { symbol: 'GPT', meaning: 'Gallons of chemical per thousand gallons of clean fluid' },
            { symbol: '0.042', meaning: 'Thousands of gallons in one barrel' },
          ],
        },
        {
          type: 'p',
          text: 'Gallons per thousand means gallons of additive for each 1,000 gallons of clean fluid. Clean fluid is the treating fluid before sand volume is counted. At 36 barrels per minute and 2.5 gallons per thousand, the chemical pump should deliver 36 × 0.042 × 2.5 = 3.78 gallons per minute. If the meter shows a different rate while clean rate holds steady, tell the chemical hand and the supervisor. Leave the setpoint alone.',
        },
        {
          type: 'p',
          text: 'Time to pump a volume is volume divided by rate. Both numbers must use the same unit. 120 barrels at 40 barrels per minute takes 3 minutes. If the rate changes, the time changes. A plan that ignores a rate drop will miss the flush. A flush is the fluid that pushes the last sand to the holes in the pipe.',
        },
      ],
    },
    {
      id: 'field-calc-green-watch',
      heading: 'What a new hand checks, and what hurts the job',
      blocks: [
        {
          type: 'p',
          text: 'Before the stage, match the total strap of tanks to the job design volume. During the stage, watch that the chemical rate moves with the clean rate. After a stop, do not assume the flush is finished because the clock says so. The supervisor compares pumped volume with the tally. A tally is the list of pipe lengths and sizes.',
        },
        {
          type: 'list',
          items: [
            'A missing unit on a radio call is a reason to ask again.',
            'Measured depth used in place of true vertical depth overstates hydrostatic pressure on a horizontal well.',
            'A chemical rate that stays flat while clean rate climbs means the additive is falling behind.',
            'A tank that drops faster than the pump rate can mean a leak, a transfer, or a bad strap.',
          ],
        },
        {
          type: 'callout',
          tone: 'amber',
          title: 'Do not invent a capacity',
          body: 'If a strap, a flush, or a chemical rate disagrees with the job design, stop and call the supervisor. A made-up capacity factor hides the error until the sand is in the wrong place.',
        },
      ],
    },
    {
      id: 'field-calc-green-call',
      heading: 'How to report a number',
      blocks: [
        {
          type: 'p',
          text: 'Say the value, the unit, and where you read it. “Tank 4 is down 38 barrels on the strap” is useful. “The tank looks low” is not. If you converted the number, say that you converted it, and say from what.',
        },
        {
          type: 'p',
          text: 'If two people get different answers, both stop. Rebuild the line from the job design. Do not average the two answers. One of them used the wrong unit, the wrong depth, or the wrong density.',
        },
      ],
    },
    {
      id: 'field-calc-green-tanks',
      heading: 'Frac tanks, round tanks, straps, and a rate from the fluid drop',
      blocks: [
        {
          type: 'p',
          text: 'A frac tank is a square-cornered 500 barrel trailer. It has a box shape, vertical ribs, wheels at the rear, a front skid, a top hatch, and a valve manifold low at the rear. Strap it as a box, or use that trailer’s own strap chart. A strap chart is a table that turns fluid height into volume. Do not treat a frac tank as a round tank.',
        },
        {
          type: 'p',
          text: 'Chemical tanks and acid tanks are the round ones. A vertical round tank is a cylinder. The floor area is 0.7854 times diameter times diameter, with the diameter in feet. Multiply that area by the fluid height in feet to get cubic feet. Then convert to gallons or barrels. A horizontal tank does not hold the same barrels for every inch of depth. Use its gauge table or strap chart. Do not use a single barrels-per-inch factor on a horizontal tank.',
        },
        {
          type: 'p',
          text: 'If the chart is in barrels per inch, multiply the inches of fluid by that factor. If the chart is in barrels per foot, use feet. Write which factor you used. A factor from the wrong tank is a common strap error.',
        },
        {
          type: 'p',
          text: 'Pump rate can be checked from a tank drop when the tank is the only source. Time how long the fluid falls a known height. Convert that height to barrels with the tank factor. Then divide barrels by minutes. If two tanks are feeding, or a transfer pump is filling the tank, the drop is not the pump rate.',
        },
        {
          type: 'p',
          text: 'Worked strap: a frac-tank trailer chart shows 4.80 barrels per inch, and the level drops 6 inches in 3.0 minutes. Volume pumped is 6 × 4.80 = 28.8 barrels. Rate is 28.8 ÷ 3.0 = 9.6 barrels per minute. If the meter reads 12 barrels per minute, the strap and the meter disagree. Call the supervisor before anyone changes the rate from the strap alone.',
        },
      ],
    },
    {
      id: 'field-calc-green-pipe',
      heading: 'What capacity and fill-up mean',
      blocks: [
        {
          type: 'p',
          text: 'Capacity is the volume a length of pipe or casing will hold. Fill-up is how many feet of that pipe one barrel will fill. A small inside diameter has a small capacity and a large fill-up. Tubing fills faster, in feet per barrel, than casing of the same length.',
        },
        {
          type: 'p',
          text: 'The experienced handbook shows the capacity formula. At this level, know what the number is for. Flush volume, displacement, and the fluid needed to load a well all start from capacity. Displacement is the volume needed to push fluid through that pipe. If the tally inside diameter is missing, stop. Do not use the outside diameter.',
        },
        {
          type: 'p',
          text: 'The annulus is the space between the outside of the tubing and the inside of the casing. Annular capacity is larger than tubing capacity for the same length when the casing is much larger than the tubing. A reverse-out or an annular flush uses annular capacity, not tubing capacity. Ask which path the fluid is taking before you accept a volume.',
        },
        {
          type: 'list',
          items: [
            'Capacity answers how much fluid the pipe holds.',
            'Fill-up answers how far one barrel travels.',
            'Annular volume is not tubing volume.',
            'Outside diameter is not the diameter that holds fluid.',
          ],
        },
      ],
    },
    {
      id: 'field-calc-green-hydro-care',
      heading: 'Density changes and a vertical well',
      blocks: [
        {
          type: 'p',
          text: 'If the fluid in the well gets heavier, hydrostatic pressure rises even when depth stays the same. A well loaded with 10.0 pound brine has more hydrostatic pressure than the same well loaded with 8.4 pound fluid. Brine is salty water. The surface gauge can read lower after the heavier fluid is in the hole, because the fluid column is carrying more of the pressure.',
        },
        {
          type: 'p',
          text: 'On a vertical well, measured depth and true vertical depth are the same if the well is straight. On a horizontal well they are not. The kickoff and the lateral add measured depth without adding the same true vertical depth. Kickoff is where the well starts to turn. Lateral is the sideways part. Hydrostatic pressure follows the vertical part only.',
        },
        {
          type: 'p',
          text: 'Temperature and gas can change the density you think is in the well. A fluid that is gassy or foamy is lighter than the base liquid. Do not use a clean-liquid density for a foamed column. The nitrogen and foam handbook covers that case. At this level, report the density from the job design or the meter, and say which one you used.',
        },
        {
          type: 'p',
          text: 'Bottom-hole pressure is the pressure at the bottom of the well. It is not the same as hydrostatic pressure. While the pumps are running, friction and surface treating pressure also matter. Friction is pressure lost as fluid rubs along the pipe. The seasoned handbook builds that balance. A new hand reports the density, the depth, and the gauge reading. A new hand does not call a bottom-hole number from hydrostatic pressure alone.',
        },
      ],
    },
    {
      id: 'field-calc-green-sand-words',
      heading: 'Clean fluid, slurry, and sand words',
      blocks: [
        {
          type: 'p',
          text: 'Slurry is clean fluid plus sand. Dirty volume is another name for slurry volume. A rate called on the radio should say whether it is clean or slurry. The two numbers separate as soon as sand enters the fluid.',
        },
        {
          type: 'p',
          text: 'Pounds per gallon, written PPA on many sand schedules, is pounds of sand in one gallon of clean fluid. It is not pounds per gallon of slurry. A densometer reads the slurry. The sand screws are set from the clean side. If those two sides are mixed up, the concentration on the well is wrong even when both instruments look steady.',
        },
        {
          type: 'p',
          text: 'The pad is pumped before designed sand. It carries no designed proppant. Proppant is the sand that holds the crack open. A new hand does not start a sand count at the first barrel of the stage. Wait for the sand start the treater calls. Report what you see if sand shows up early or late.',
        },
        {
          type: 'p',
          text: 'Silica dust from dry sand is a health hazard. The exposure limit for respirable crystalline silica is 50 micrograms per cubic meter as an 8-hour average, with an action level of 25. Respirable means small enough to breathe deep into the lungs. Stay out of the dust, and use the controls on the job. This handbook does not set those controls.',
        },
      ],
    },
    {
      id: 'field-calc-green-limits',
      heading: 'What this handbook does not decide',
      blocks: [
        {
          type: 'p',
          text: 'The job design sets the volumes, the density, and the chemical setpoints. The supervisor sets who may change a rate. This handbook shows how to check the arithmetic. It does not replace the procedure on location.',
        },
        {
          type: 'p',
          text: 'Current company procedure controls tank gauging, flush calls, and who may adjust a chemical pump. If the procedure and a shortcut disagree, follow the procedure and tell the supervisor about the shortcut.',
        },
        {
          type: 'p',
          text: 'Keep a short line on the job design for every conversion: the starting number, the unit, the factor, and the result. A later hand can then see whether gallons were divided or multiplied. Most number fights are settled by that line, not by a longer argument.',
        },
        {
          type: 'p',
          text: 'If you are asked for a volume and you only have a gauge height, say so. A height is not a volume until the tank factor is applied. If you do not have the factor, ask for the strap chart. Do not borrow a factor from another tank on the pad.',
        },
      ],
    },
    {
      id: 'field-calc-green-practice',
      heading: 'A short check before you answer',
      blocks: [
        {
          type: 'p',
          text: 'Read the question for the unit it wants. A job design in barrels and an answer in gallons will look wrong even when the arithmetic is right. Convert at the end, and write both numbers if the person asking needs both.',
        },
        {
          type: 'p',
          text: 'Check that hydrostatic pressure used true vertical depth. Check that a chemical rate used clean barrels per minute. Check that a tank volume used feet on every side. Those three checks catch most of the errors a new hand makes.',
        },
        {
          type: 'p',
          text: 'Round only at the end, and only as far as the job design asks. Keep one extra digit while you multiply. A hydrostatic result of 3,060.4 psi can be reported as 3,060 psi if the job design asks for whole psi. The line above it should still show the unrounded product.',
        },
        {
          type: 'p',
          text: 'When the calculator and your line disagree, trust the calculator after you confirm the inputs. Then find the step that differed. The next stage should not repeat the same unit error.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'fc-g-hydro',
      title: 'Hydrostatic pressure at 6,850 feet',
      scenario: 'The well is loaded with 8.60 lb/gal fluid. True vertical depth is 6,850 ft. Find hydrostatic pressure with the calculator constant.',
      formula: 'Hydrostatic psi = density × TVD × 0.05195',
      steps: [
        { label: 'Density times depth', detail: '8.60 × 6,850 = 58,910.' },
        { label: 'Apply 0.05195', detail: '58,910 × 0.05195 = 3,060.3745.' },
      ],
      answer: '3,060.4 psi hydrostatic pressure',
    },
    {
      id: 'fc-g-gpm',
      title: 'Chemical rate at 36 barrels per minute',
      scenario: 'Clean rate is 36 BPM. The friction-reducer setpoint is 2.5 GPT. Find the chemical pump rate.',
      formula: 'GPM = clean BPM × 0.042 × GPT',
      steps: [
        { label: 'Thousand gallons per minute', detail: '36 × 0.042 = 1.512.' },
        { label: 'Apply the setpoint', detail: '1.512 × 2.5 = 3.78.' },
      ],
      answer: '3.78 GPM of chemical',
    },
    {
      id: 'fc-g-strap',
      title: 'Rate from a frac-tank strap drop',
      scenario: 'A square-cornered frac-tank trailer holds 4.80 bbl per inch on its strap chart. The fluid falls 6 inches in 3.0 minutes, and no other line is moving fluid. Find barrels pumped and rate.',
      formula: 'Barrels = inches × barrels per inch. Rate = barrels ÷ minutes.',
      steps: [
        { label: 'Barrels', detail: '6 × 4.80 = 28.8 bbl.' },
        { label: 'Rate', detail: '28.8 ÷ 3.0 = 9.6 BPM.' },
      ],
      answer: '28.8 bbl, or 9.6 BPM',
    },
    {
      id: 'fc-g-tank',
      title: 'Box tank filled to the line',
      scenario: 'A rectangular tank is 14 ft long, 9 ft wide, and 7 ft high to the fill line. Find gallons and barrels.',
      formula: 'Gallons = length × width × height × 7.48. Barrels = gallons ÷ 42.',
      steps: [
        { label: 'Cubic feet', detail: '14 × 9 × 7 = 882 ft³.' },
        { label: 'Gallons', detail: '882 × 7.48 = 6,597.36 gal.' },
        { label: 'Barrels', detail: '6,597.36 ÷ 42 = 157.08 bbl.' },
      ],
      answer: '6,597.36 gal, or 157.08 bbl',
    },
  ],
  troubleshooting: [
    {
      see: 'The tank straps are in gallons and the job design is in barrels.',
      cause: 'The two numbers were never converted to the same unit.',
      action: 'Divide gallons by 42, then compare barrels with barrels.',
    },
    {
      see: 'Hydrostatic pressure looks too high for a horizontal well.',
      cause: 'Measured depth was used instead of true vertical depth.',
      action: 'Rebuild the pressure with true vertical depth and the current density.',
    },
    {
      see: 'Chemical gallons per minute do not rise when clean rate rises.',
      cause: 'The additive pump is not following the clean-rate signal, or the setpoint was entered wrong.',
      action: 'Report the mismatch. The chemical hand checks the pump, and the supervisor decides the next step.',
    },
  ],
  selfCheck: [
    {
      question: 'How many gallons are in one oilfield barrel?',
      answer: '42 gallons.',
    },
    {
      question: 'Which depth belongs in a hydrostatic calculation?',
      answer: 'True vertical depth. Measured depth on a horizontal well is longer and gives the wrong pressure.',
    },
    {
      question: 'What hydrostatic pressure does 8.60 lb/gal make at 6,850 ft?',
      answer: '3,060.4 psi, using 0.05195.',
    },
    {
      question: 'How do you turn 36 BPM and 2.5 GPT into chemical gallons per minute?',
      answer: '36 × 0.042 × 2.5 = 3.78 GPM.',
    },
    {
      question: 'A flush volume does not match the tally. What do you do?',
      answer: 'Stop and call the supervisor. Do not invent a capacity to make the numbers meet.',
    },
    {
      question: 'Why does a larger casing not raise hydrostatic pressure?',
      answer: 'Hydrostatic pressure comes from density and true vertical depth. The area of the hole is not in the formula.',
    },
  ],
  calculatorLinks: [
    { label: 'Open Math calculators', tab: 'math' },
    { label: 'Tank / cube volume', tab: 'math', toolId: 'math__tank-cube-volume-length-width-height' },
    { label: 'Bottom hole pressure', tab: 'wellbore', toolId: 'wellbore__bottom-hole-pressure-bhp' },
    { label: 'GPT ↔ GPM converter', tab: 'chem', toolId: 'chem__gpt-gpm-converter' },
  ],
  keywords: 'field calc green hat barrel 42 hydrostatic 0.05195 gpt gpm tank gallons tvd new hand',
};

export const FIELD_CALC_EXPERIENCED: FieldBulletin = {
  id: 'field-calc-experienced',
  section: 'field-calc',
  level: 'experienced',
  topic: 'field-calc',
  sectionLabel: 'Field Calc',
  title: 'Field Calculations for Experienced Hands',
  subtitle: 'Pipe time, slurry density, hydraulic horsepower, and the rate a horsepower limit allows',
  readMinutes: 15,
  accent: PURPLE,
  accentSoft: PURPLE_SOFT,
  presentation: 'manual',
  outcomes: [
    'Find tubing capacity and the minutes to displace that volume.',
    'Calculate slurry density from base density, sand concentration, and absolute volume factor.',
    'Check required hydraulic horsepower, and the rate ceiling at a stated pressure.',
  ],
  tldr: [
    'Pipe volume starts from the inside diameter, the length, and the 0.0009714 capacity constant.',
    'Slurry density is base density plus pounds per gallon, divided by slurry yield.',
    'Hydraulic horsepower is barrels per minute times psi, divided by 40.8.',
  ],
  concepts: [
    'Capacity uses the inside diameter, not the outside diameter.',
    'Sand adds volume, so slurry rate is higher than clean rate.',
    'Horsepower and pressure together set a rate ceiling.',
    'Annular capacity uses casing inside diameter and tubing outside diameter.',
    'A flush uses the capacity of the path the slurry actually travels.',
  ],
  safety: [
    {
      tone: 'amber',
      title: 'Pipe time is not a reason to stand on the iron',
      body: 'Watch the clock and the volume from the treating line or the data van. Do not walk the discharge iron to see whether the flush has arrived.',
    },
    {
      tone: 'red',
      title: 'A horsepower miss is a pressure risk',
      body: 'If required horsepower is above what the fleet can deliver, drop rate or call the supervisor. Do not hold a pressure the pumps cannot support.',
    },
  ],
  sections: [
    {
      id: 'field-calc-experienced-capacity',
      heading: 'Capacity and pipe time',
      blocks: [
        {
          type: 'p',
          text: 'Displacement starts with the volume inside the pipe. The field shortcut is inside diameter squared, times 0.0009714, times length in feet. The same capacity is inside diameter squared, times length, divided by 1,029.4. Pick one form and stay with it for the whole string.',
        },
        {
          type: 'formula',
          expression: 'Capacity bbl = ID² × 0.0009714 × length',
          variables: [
            { symbol: 'ID', meaning: 'Inside diameter in inches' },
            { symbol: 'length', meaning: 'Pipe or casing length in feet' },
            { symbol: '0.0009714', meaning: 'Barrels per foot for a 1 inch inside diameter' },
          ],
        },
        { type: 'figure', figure: 'capacity-length' },
        {
          type: 'p',
          text: 'Pipe time in minutes is capacity in barrels divided by the pump rate in barrels per minute. Use the rate that is actually being pumped. A clean-rate number and a slurry-rate number are not the same once sand is in the fluid.',
        },
        {
          type: 'p',
          text: 'Worked capacity on the chart: 2.441 inch tubing, 6,400 feet. Square 2.441 to get 5.958481. Multiply by 0.0009714 and by 6,400 to get 37.04 barrels. At 18 barrels per minute, pipe time is 37.04 ÷ 18 = 2.06 minutes.',
        },
      ],
    },
    {
      id: 'field-calc-experienced-slurry',
      heading: 'Sand adds weight and volume',
      blocks: [
        {
          type: 'p',
          text: 'Absolute volume factor is the gallons of space one pound of proppant occupies. In this app it is 1 divided by specific gravity times 8.33. Natural sand at specific gravity 2.65 is about 0.0453 gallons per pound.',
        },
        {
          type: 'formula',
          expression: 'Yield = 1 + PPA × AVF. Slurry density = (base density + PPA) ÷ yield',
          variables: [
            { symbol: 'PPA', meaning: 'Pounds of proppant per gallon of clean fluid' },
            { symbol: 'AVF', meaning: 'Absolute volume factor in gallons per pound' },
            { symbol: 'yield', meaning: 'Gallons of slurry made from one gallon of clean fluid' },
          ],
        },
        {
          type: 'p',
          text: 'At 3.0 pounds per gallon of sand in 8.40 pound fluid, yield is 1 + 3.0 × 0.045301 = 1.1359. Slurry density is (8.40 + 3.0) ÷ 1.1359 = 10.04 pounds per gallon. The slurry is heavier than the clean fluid, and each clean gallon has become more than one gallon of slurry.',
        },
        {
          type: 'p',
          text: 'Slurry rate is clean rate times yield. If the clean rate is 40 barrels per minute and yield is 1.136, slurry rate is about 45.4 barrels per minute. Pipe time for a slurry flush uses the slurry rate, not the clean rate.',
        },
      ],
    },
    {
      id: 'field-calc-experienced-hhp',
      heading: 'Horsepower, pressure, and the rate ceiling',
      blocks: [
        {
          type: 'p',
          text: 'Hydraulic horsepower is the power delivered to the fluid. The app divides barrels per minute times psi by 40.8. An electric pump has no parasitic loss, so a 3,000 hp motor is 3,000 HHP. A diesel pump loses 15 percent to the radiator fan, hydraulics, accessories, and transmission, so 2,500 brake horsepower is 2,125 HHP.',
        },
        {
          type: 'formula',
          expression: 'HHP = BPM × psi ÷ 40.8',
          variables: [
            { symbol: 'BPM', meaning: 'Pump rate in barrels per minute' },
            { symbol: 'psi', meaning: 'Treating pressure' },
            { symbol: '40.8', meaning: 'The unit factor used by the horsepower calculators' },
          ],
        },
        { type: 'figure', figure: 'hhp-versus-rate' },
        {
          type: 'p',
          text: 'The chart marks 48 barrels per minute at 7,600 psi. That product is 364,800. Dividing by 40.8 gives 8,941 hydraulic horsepower. If only 1,600 horsepower is available and the pressure limit is 6,400 psi, the rate ceiling is 1,600 × 40.8 ÷ 6,400 = 10.2 barrels per minute.',
        },
        {
          type: 'p',
          text: 'The lower of the horsepower rate and the equipment rate governs. A pump that can turn faster still cannot exceed rod load, fluid-end pressure, or the hose and iron limits for that line.',
        },
      ],
    },
    {
      id: 'field-calc-experienced-trouble',
      heading: 'When the pump schedule and the clock disagree',
      blocks: [
        {
          type: 'p',
          text: 'A short pipe time usually means the inside diameter was too small, a length was missed, or the rate used in the division was higher than the rate on the meter. Rebuild the capacity from the tally before you change the flush.',
        },
        {
          type: 'p',
          text: 'A densometer reading that disagrees with calculated slurry density can come from the wrong specific gravity, the wrong base density, or a sample that is not the slurry in the tub. Recalculate with the sand actually on location, then compare at a steady concentration.',
        },
        {
          type: 'list',
          items: [
            'Outside diameter in the capacity formula makes the volume too large.',
            'Clean rate in a slurry pipe-time calculation makes the time too long.',
            'Horsepower figured with 1714 and gallons per minute will not match this app.',
          ],
        },
      ],
    },
    {
      id: 'field-calc-experienced-strings',
      heading: 'More than one inside diameter',
      blocks: [
        {
          type: 'p',
          text: 'A well with two casing sizes is two capacity calculations added together. Use the length of each interval, not the total depth, with the inside diameter of that interval. Surface iron counts too when the flush has to fill it.',
        },
        {
          type: 'p',
          text: 'If a capacity-factor table is on the tally, gallons per foot times length, divided by 42, is the barrel volume. Check one interval with the inside-diameter shortcut. If the two methods disagree, the inside diameter or the table row is wrong.',
        },
      ],
    },
    {
      id: 'field-calc-experienced-annulus',
      heading: 'Annular capacity and fill-up',
      blocks: [
        {
          type: 'p',
          text: 'Annular capacity uses the casing inside diameter and the tubing outside diameter. Square both diameters, subtract the tubing square from the casing square, then multiply by 0.0009714 and by length. The tubing outside diameter is the right number here because the fluid sits outside the tubing. The tubing inside diameter is the right number for flow down the tubing.',
        },
        {
          type: 'formula',
          expression: 'Annular bbl = (casing ID² − tubing OD²) × 0.0009714 × length',
          variables: [
            { symbol: 'casing ID', meaning: 'Casing inside diameter in inches' },
            { symbol: 'tubing OD', meaning: 'Tubing outside diameter in inches' },
            { symbol: 'length', meaning: 'Annular length in feet' },
          ],
        },
        {
          type: 'p',
          text: 'Example: 7 inch casing with a 6.276 inch inside diameter, and 2.875 inch tubing, over 7,500 feet. Casing square is 39.388. Tubing square is 8.266. The difference is 31.122. Multiply by 0.0009714 and by 7,500 to get 226.7 barrels. A tubing flush of the same length is a much smaller volume. Using tubing capacity for an annular job leaves the annulus short.',
        },
        {
          type: 'p',
          text: 'Fill-up in feet per barrel is 1 divided by barrels per foot. For the 2.441 inch tubing, barrels per foot are 5.958481 × 0.0009714 = 0.005788. Fill-up is 1 ÷ 0.005788 = 172.8 feet per barrel. One barrel moves a long way in that tubing. The same barrel moves a shorter distance in the annulus.',
        },
      ],
    },
    {
      id: 'field-calc-experienced-strap',
      heading: 'Checking rate from a tank strap',
      blocks: [
        {
          type: 'p',
          text: 'A strap check is useful when the meter and the blender rate disagree. Use the frac-tank trailer chart, with its known barrels-per-inch factor. Record the start height, the stop height, and the minutes. Rate is barrels dropped divided by minutes. Repeat the check if the first interval was short or if another line was moving fluid.',
        },
        {
          type: 'p',
          text: 'Do not use a horizontal tank drop with a vertical-tank factor. The area changes with height, so the same inch drop is not the same volume at the top and at the bottom. Use the tank table.',
        },
        {
          type: 'p',
          text: 'If the strap rate and the meter rate disagree by more than the job allows, hold the stage plan and call the supervisor. A meter that reads high can put more sand in the well than the job design. A meter that reads low can leave the flush short.',
        },
      ],
    },
    {
      id: 'field-calc-experienced-friction',
      heading: 'What changes friction while you are pumping',
      blocks: [
        {
          type: 'p',
          text: 'Friction pressure is the pressure lost as fluid moves through pipe. It rises when rate rises, when the fluid is thicker, and when the pipe is longer. It falls when the inside diameter is larger. A restriction, a partly closed valve, or iron that is smaller than the plan adds friction the job design did not include.',
        },
        {
          type: 'p',
          text: 'You do not need a Reynolds number on the pump seat. You do need to notice when treating pressure climbs and rate has not changed. That climb can be friction, a well that is taking less fluid, or a gauge problem. Compare sister pumps, suction, and the densometer before you call the well.',
        },
        {
          type: 'p',
          text: 'Slurry friction is not the same as clean-fluid friction. As sand concentration rises, density and the way the slurry flows both change. A pressure rise that starts when sand reaches the perforations is not automatically a screen-out, but a steep rise with falling rate is a shutdown call on the procedure.',
        },
      ],
    },
    {
      id: 'field-calc-experienced-additive',
      heading: 'Additive rate when clean rate changes',
      blocks: [
        {
          type: 'p',
          text: 'Chemical gallons per minute follow clean rate, not slurry rate. When sand is added, clean rate and slurry rate split. The additive pump should follow the clean side. If someone sets the chemical pump from slurry barrels per minute, the concentration comes out high.',
        },
        {
          type: 'p',
          text: 'A dry additive is often called in pounds per thousand gallons, written ppt. The pump or feeder still has to deliver a mass rate. Pounds per minute equal clean barrels per minute times 42 times ppt, divided by 1,000. At 40 barrels per minute and 20 ppt, the feeder should deliver 40 × 42 × 20 ÷ 1,000 = 33.6 pounds per minute.',
        },
        {
          type: 'p',
          text: 'If clean rate drops and the feeder stays at the old pounds per minute, concentration rises. If clean rate climbs and the feeder stays behind, concentration falls. Watch the feeder when the blender rate changes, and call the chemical hand if the feeder does not follow.',
        },
      ],
    },
    {
      id: 'field-calc-experienced-flush',
      heading: 'Flush volume from the tally',
      blocks: [
        {
          type: 'p',
          text: 'A flush pushes the last slurry to the perforations. The volume is the capacity of the path the slurry travels, plus any surface iron the job design includes. Build that capacity from the tally. A flush that is short leaves sand in the casing. A flush that is long pushes the stage past the perforations.',
        },
        {
          type: 'p',
          text: 'If the well has more than one casing size, add each interval. If the slurry goes down tubing, use tubing capacity. If the job is circulating up the annulus, use annular capacity. Write the path on the job design before you add the barrels.',
        },
        {
          type: 'p',
          text: 'Pipe time for the flush uses the rate during the flush. If the flush is pumped slower than the stage, the clock runs longer. Do not use the stage rate for a flush that was pumped at a different rate.',
        },
        {
          type: 'p',
          text: 'After the flush, compare pumped barrels with the calculated capacity. A difference bigger than the job allows is a call to the supervisor before the next stage. Do not change the tally to make the volumes match.',
        },
      ],
    },
    {
      id: 'field-calc-experienced-call',
      heading: 'What to tell the treater',
      blocks: [
        {
          type: 'p',
          text: 'Report capacity, rate, and pipe time as three numbers with units. Say whether the rate is clean or slurry. If horsepower is the limit, say the pressure and the rate ceiling, not only that the pumps are “out of horsepower.”',
        },
        {
          type: 'p',
          text: 'Company procedure controls who changes rate when horsepower or pipe time does not match the plan. The calculation supports that call. It does not replace it.',
        },
        {
          type: 'p',
          text: 'If two strings are in the well, report each capacity and the total. A single total with no interval lengths cannot be checked. Include surface iron when the flush has to fill it, and say that you included it.',
        },
        {
          type: 'p',
          text: 'When sand concentration changes during the stage, slurry density and yield change with it. A pipe-time number from the start of the sand ramp is not the pipe time at the end of the ramp. Recalculate when the concentration steps up.',
        },
      ],
    },
    {
      id: 'field-calc-experienced-limits',
      heading: 'Limits that sit beside the arithmetic',
      blocks: [
        {
          type: 'p',
          text: 'Hose rates in this app are the field standards for suction and discharge. They are not the steel-iron erosion rule. Do not raise a hose rate because the job is behind. The hose handbook lists the rates by diameter.',
        },
        {
          type: 'p',
          text: 'A centrifugal pump makes about the same head on a given fluid. On a heavier fluid, that same head is more discharge pressure, and the pump needs more horsepower. Sand and viscosity cut the head the pump can make. If boost falls as sand concentration rises, the suction side may be the limit, not the horsepower formula.',
        },
        {
          type: 'p',
          text: 'Rod load and fluid-end pressure still cap the frac pumps. A horsepower calculation that fits the fleet can still be too much pressure for the fluid end or the iron. Check the governing limit before you accept a rate.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'fc-e-pipetime',
      title: 'Tubing capacity and pipe time',
      scenario: 'Tubing inside diameter is 2.441 in and the string is 6,400 ft. Pump rate is 18 BPM. Find capacity and minutes to the end of the tubing.',
      formula: 'Capacity bbl = ID² × 0.0009714 × length. Pipe time = capacity ÷ BPM.',
      steps: [
        { label: 'Square the inside diameter', detail: '2.441² = 5.958481.' },
        { label: 'Capacity', detail: '5.958481 × 0.0009714 × 6,400 = 37.044 bbl.' },
        { label: 'Pipe time', detail: '37.044 ÷ 18 = 2.058 min.' },
      ],
      answer: '37.04 bbl of tubing capacity; about 2.06 min at 18 BPM',
    },
    {
      id: 'fc-e-slurry',
      title: 'Slurry density at 3.0 pounds per gallon',
      scenario: 'Base fluid is 8.40 lb/gal. Sand at specific gravity 2.65 is added at 3.0 lb per clean gallon. Find yield and slurry density.',
      formula: 'AVF = 1 ÷ (SG × 8.33). Yield = 1 + PPA × AVF. Density = (base + PPA) ÷ yield.',
      steps: [
        { label: 'Absolute volume factor', detail: '1 ÷ (2.65 × 8.33) = 0.045301 gal/lb.' },
        { label: 'Yield', detail: '1 + 3.0 × 0.045301 = 1.135903.' },
        { label: 'Density', detail: '(8.40 + 3.0) ÷ 1.135903 = 10.036 lb/gal.' },
      ],
      answer: 'Slurry density 10.036 lb/gal',
    },
    {
      id: 'fc-e-annulus',
      title: 'Annular volume beside 2.875 inch tubing',
      scenario: 'Casing inside diameter is 6.276 in. Tubing outside diameter is 2.875 in. Annular length is 7,500 ft. Find annular capacity.',
      formula: 'Subtract the tubing outside-diameter square from the casing inside-diameter square, then apply 0.0009714 and the length.',
      steps: [
        { label: 'Squares', detail: '6.276² = 39.388. 2.875² = 8.266. Difference = 31.123.' },
        { label: 'Capacity', detail: '31.123 × 0.0009714 × 7,500 = 226.75 bbl.' },
      ],
      answer: 'About 226.7 bbl in the annulus',
    },
    {
      id: 'fc-e-hhp',
      title: 'Horsepower at 48 barrels per minute',
      scenario: 'The fleet is pumping 48 BPM at 7,600 psi. Find hydraulic horsepower. Then find the rate ceiling if 1,600 HHP is available at 6,400 psi.',
      formula: 'HHP = BPM × psi ÷ 40.8. Rate = HHP × 40.8 ÷ psi.',
      steps: [
        { label: 'Required horsepower', detail: '48 × 7,600 = 364,800. Then 364,800 ÷ 40.8 = 8,941.2 HHP.' },
        { label: 'Rate ceiling', detail: '1,600 × 40.8 = 65,280. Then 65,280 ÷ 6,400 = 10.2 BPM.' },
      ],
      answer: '8,941 HHP required; 10.2 BPM is the rate ceiling at 6,400 psi with 1,600 HHP',
    },
  ],
  troubleshooting: [
    {
      see: 'Pipe time on the pump schedule is shorter than the stopwatch.',
      cause: 'Wrong inside diameter, missed length, or the rate in the division was not the rate on the meter.',
      action: 'Rebuild capacity from the tally and divide by the rate that was actually pumped.',
    },
    {
      see: 'Calculated slurry density and the densometer disagree.',
      cause: 'Wrong specific gravity, wrong base density, or the sample is not the slurry in the tub.',
      action: 'Rebuild yield with the sand on location, then compare again once concentration is steady.',
    },
    {
      see: 'Required horsepower is higher than the fleet can deliver.',
      cause: 'Rate and pressure together need more hydraulic horsepower than the pumps on line can make.',
      action: 'Reduce rate or call the supervisor. Holding that pressure asks the pumps for horsepower they do not have.',
    },
  ],
  selfCheck: [
    {
      question: 'What capacity does 2.441 inch tubing hold in 6,400 feet?',
      answer: '37.04 barrels. Square 2.441, then multiply by 0.0009714 and by 6,400.',
    },
    {
      question: 'At 18 barrels per minute, how long is that tubing volume?',
      answer: 'About 2.06 minutes.',
    },
    {
      question: 'Why is slurry rate higher than clean rate?',
      answer: 'Each clean gallon plus sand makes more than one gallon of slurry, so the dirty-side rate is higher.',
    },
    {
      question: 'What horsepower does 48 barrels per minute need at 7,600 psi?',
      answer: '8,941 hydraulic horsepower, using 40.8.',
    },
    {
      question: 'With 1,600 horsepower and a 6,400 psi limit, what rate is the ceiling?',
      answer: '10.2 barrels per minute. The lower of that rate and the equipment limit governs.',
    },
    {
      question: 'A capacity shortcut disagrees with the calculator. Which number do you use?',
      answer: 'Use the calculator, then find which input made the shortcut wrong.',
    },
  ],
  calculatorLinks: [
    { label: 'Open Math calculators', tab: 'math' },
    { label: 'AVF / yield / slurry density', tab: 'sand', toolId: 'sand__avf-cfr-yield-slurry-density' },
    { label: 'Stage energy / HHP', tab: 'hp', toolId: 'hp__stage-energy-analysis' },
    { label: 'Wellbore capacity', tab: 'wellbore', toolId: 'wellbore__wellbore-capacity-multi-section' },
  ],
  keywords: 'field calc experienced pipe time slurry density hhp 40.8 yield avf capacity 0.0009714',
};

export const FIELD_CALC_SEASONED: FieldBulletin = {
  id: 'field-calc-seasoned',
  section: 'field-calc',
  level: 'seasoned',
  topic: 'field-calc',
  sectionLabel: 'Field Calc',
  title: 'Job-Design Calculations for Seasoned Hands',
  subtitle: 'Bottom-hole treating pressure, friction, slurry hydrostatic, and shut-in pressure after a density change',
  readMinutes: 15,
  accent: PURPLE,
  accentSoft: PURPLE_SOFT,
  presentation: 'manual',
  outcomes: [
    'Build bottom-hole treating pressure from surface pressure, hydrostatic head, and friction.',
    'Correct a shut-in pressure when the fluid density in the well changes.',
    'Separate a calculation error from a real change in the well.',
  ],
  tldr: [
    'Bottom-hole treating pressure is surface treating pressure plus hydrostatic head, minus friction.',
    'A heavier slurry raises hydrostatic head, so the same bottom-hole pressure needs less surface pressure.',
    'When density changes, recompute hydrostatic head before you trust an old shut-in pressure.',
  ],
  concepts: [
    'Bottom-hole pressure while pumping includes friction.',
    'Shut-in pressure is read after friction has died.',
    'Density changes move surface pressure even when the formation has not changed.',
    'Surface pressure can be predicted from a bottom-hole target, hydrostatic head, and friction.',
    'Kickout stays below the pop-off, and both stay at or below the lowest-rated component.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'Pressure interpretation stays out of the line of fire',
      body: 'Read treating pressure and shut-in pressure from the data van or the designated gauge. Do not approach the wellhead to settle an argument about a number.',
    },
    {
      tone: 'amber',
      title: 'A screen-out is not a calculation exercise',
          body: 'If the well screens out, cut sand and shut down as the procedure says. Finish the pressure balance after the well is safe.',
    },
  ],
  sections: [
    {
      id: 'field-calc-seasoned-bhtp',
      heading: 'Bottom-hole treating pressure while the pumps are running',
      blocks: [
        {
          type: 'p',
          text: 'Bottom-hole treating pressure is the pressure at the perforations while fluid is moving. Surface treating pressure alone is not that number. Hydrostatic head adds pressure. Pipe friction and perforation friction subtract from what reaches the perforations.',
        },
        {
          type: 'formula',
          expression: 'BHTP = treating pressure + hydrostatic − pipe friction − perforation friction',
          variables: [
            { symbol: 'treating pressure', meaning: 'Surface treating pressure in psi' },
            { symbol: 'hydrostatic', meaning: 'Density × true vertical depth × 0.05195' },
            { symbol: 'friction', meaning: 'Pipe friction and perforation friction in psi' },
          ],
        },
        {
          type: 'p',
          text: 'Worked balance: surface treating pressure 6,200 psi, slurry density 9.20 pounds per gallon, true vertical depth 8,100 feet, pipe friction 1,450 psi, perforation friction taken as zero. Hydrostatic head is 9.20 × 8,100 × 0.05195 = 3,871.3 psi. Bottom-hole treating pressure is 6,200 + 3,871.3 − 1,450 = 8,621.3 psi.',
        },
        {
          type: 'p',
          text: 'If perforation friction is not zero, subtract it as well. A step-down test is how the crew separates perforation friction from near-wellbore friction. Do not invent a friction number to force the balance to match a model.',
        },
      ],
    },
    {
      id: 'field-calc-seasoned-slurry',
      heading: 'Slurry density changes the hydrostatic head',
      blocks: [
        {
          type: 'p',
          text: 'Hydrostatic head still uses true vertical depth and 0.05195. The density is the density of the fluid actually in the well. A slurry column is heavier than the clean base fluid, so hydrostatic head rises. For one bottom-hole pressure, the surface gauge then reads lower.',
        },
        { type: 'figure', figure: 'hydrostatic-depth' },
        {
          type: 'p',
          text: 'The chart shows two densities. The lower line is the 8.60 pound fluid from the new-hand example. A heavier slurry plots above that line at the same depth. Read the density from the current stage, not from the pad fluid used yesterday.',
        },
        {
          type: 'p',
          text: 'Using 10.036 pounds per gallon at 7,800 feet, hydrostatic head is 10.036 × 7,800 × 0.05195 = 4,066.7 psi. The same depth of 8.40 pound fluid would be 3,403.7 psi. The difference, about 663 psi, is why a slurry stage and a clean flush do not show the same surface pressure for the same bottom-hole pressure.',
        },
      ],
    },
    {
      id: 'field-calc-seasoned-isip',
      heading: 'Shut-in pressure after the pumps stop',
      blocks: [
        {
          type: 'p',
          text: 'Instantaneous shut-in pressure is the surface pressure right after the pumps stop, when friction has died and the fracture has not yet closed. After shut-in, bottom-hole pressure is about shut-in pressure plus hydrostatic head, if the well is static.',
        },
        {
          type: 'p',
          text: 'If the well is later full of a heavier fluid, and bottom-hole pressure is unchanged, surface shut-in pressure falls by the increase in hydrostatic head. New shut-in pressure equals old shut-in pressure plus old hydrostatic head minus new hydrostatic head.',
        },
        {
          type: 'p',
          text: 'Example: shut-in pressure is 2,100 psi with 8.40 pound fluid at 7,600 feet. Old hydrostatic head is 3,316.5 psi. With 9.40 pound fluid, hydrostatic head is 3,711.3 psi. The new shut-in pressure is 2,100 + 3,316.5 − 3,711.3 = 1,705.2 psi. Calling that drop a formation change would be wrong. The density changed.',
        },
        {
          type: 'callout',
          tone: 'amber',
          title: 'Do not compare shut-in pressures across a density change',
          body: 'Correct both readings to the same density, or compare bottom-hole pressure. A lighter flush raises surface shut-in pressure for the same bottom-hole pressure.',
        },
      ],
    },
    {
      id: 'field-calc-seasoned-gradient',
      heading: 'Gradient, closure, and what a rising pressure can mean',
      blocks: [
        {
          type: 'p',
          text: 'Fracture gradient in psi per foot is bottom-hole treating pressure divided by true vertical depth. The wellbore card that starts from shut-in pressure uses shut-in pressure divided by true vertical depth, plus 0.433. That 0.433 is the fresh-water gradient. Use the card that matches the inputs you actually have.',
        },
        {
          type: 'p',
          text: 'Net pressure is bottom-hole pressure minus closure stress. A steady rise in net pressure at a steady rate can mean the fracture is packing, or that height and length are still contained. A flat or falling net pressure can mean the fracture is growing in height. The chart alone does not name the cause. Rate, sand, and the previous stage belong in the same reading.',
        },
        {
          type: 'p',
          text: 'Breakdown is the pressure that starts the fracture. Closure is the pressure that holds the fracture open after it exists. Using breakdown as closure understates net pressure. Take closure from the diagnostic method on the job, such as a DFIT falloff, not from the first bend on a treating chart.',
        },
      ],
    },
    {
      id: 'field-calc-seasoned-friction',
      heading: 'Friction is measured or modeled, not guessed',
      blocks: [
        {
          type: 'p',
          text: 'Friction rises with rate, viscosity, density, and length, and it falls as inside diameter grows. Treating flow in casing and iron is usually turbulent, so friction grows faster than rate. A small error in inside diameter moves friction more than a small error in length.',
        },
        {
          type: 'p',
          text: 'Use a friction model or a measured step-down. Do not invent a psi-per-hundred-feet number when the wellbore card or a test is available. If the model and the measured treating pressure disagree, check density, rate, and whether the well is still in clean fluid or already in slurry.',
        },
      ],
    },
    {
      id: 'field-calc-seasoned-volume',
      heading: 'Clean volume, slurry volume, and the flush',
      blocks: [
        {
          type: 'p',
          text: 'Clean volume is the treating fluid without the proppant volume. Slurry volume is clean volume plus the volume the sand occupies. Yield converts one to the other. A flush designed in clean barrels does not fill the same pipe volume as the same number of slurry barrels, because slurry rate and clean rate differ.',
        },
        {
          type: 'p',
          text: 'Pounds of sand equal clean barrels times 42 times pounds per gallon. At 200 clean barrels and 2.0 pounds per gallon, sand is 200 × 42 × 2.0 = 16,800 pounds. If yield at that concentration is 1.091, slurry volume is 200 × 1.091 = 218.2 barrels. The extra 18.2 barrels are the sand volume.',
        },
        {
          type: 'p',
          text: 'The pad is the fluid pumped before designed proppant. It carries no designed proppant. Do not count pad volume as slurry volume, and do not start the sand clock at the first barrel of the stage. The proppant handbook covers when sand is supposed to arrive.',
        },
      ],
    },
    {
      id: 'field-calc-seasoned-design',
      heading: 'A design check before the stage',
      blocks: [
        {
          type: 'p',
          text: 'Before the stage, check four numbers against the same depth and the same fluid: hydrostatic head, expected friction, expected surface treating pressure, and hydraulic horsepower. If horsepower at the planned rate and pressure is above the fleet, the plan needs a lower rate, more pumps, or a lower pressure. Horsepower does not raise a casing or iron rating.',
        },
        {
          type: 'p',
          text: 'Kickout, pop-off, and the pressure test share one ceiling: the lowest-rated component. Kickout stays below the pop-off. The tested pressure stays at or below that lowest rating. A calculated treating pressure that sits above the lowest rating is not a reason to raise the test. It is a reason to change the plan.',
        },
        {
          type: 'p',
          text: 'On a multi-well pad, zipper work alternates wells. Simul-frac splits rate between wells at the same time. The horsepower check uses the rate each well is actually taking, not the pad total, when the pumps are split. Write which pumps belong to which well before the stage.',
        },
      ],
    },
    {
      id: 'field-calc-seasoned-isip-read',
      heading: 'Reading shut-in pressure when the pumps stop',
      blocks: [
        {
          type: 'p',
          text: 'Shut-in pressure is read immediately after the pumps stop, once friction has died. Water hammer can make the first seconds jump. If the trace oscillates, the job method may extend a straight portion of the decline back to the shut-in. Do not pick the top of the first hammer spike as the shut-in pressure.',
        },
        {
          type: 'p',
          text: 'If rate is not yet zero, friction is still in the surface pressure. Wait until the pumps are stopped and the procedure says the reading is valid. A shut-in taken while one pump is still turning is not comparable with a shut-in from a full stop.',
        },
        {
          type: 'p',
          text: 'Compare shut-in pressures only after correcting for density and for true vertical depth. Two stages with different fluid weights can show different surface shut-in pressures and the same bottom-hole pressure. Write the density beside every shut-in you compare.',
        },
      ],
    },
    {
      id: 'field-calc-seasoned-judgement',
      heading: 'Judgement when the balance does not close',
      blocks: [
        {
          type: 'p',
          text: 'First check the inputs: true vertical depth, current density, rate, and whether friction was included. Then check the gauge and the fluid in the well. Only after those checks should the difference be treated as a change in the formation.',
        },
        {
          type: 'list',
          items: [
            'Measured depth in place of true vertical depth raises calculated hydrostatic head on a horizontal well.',
            'Clean-fluid density left in a slurry stage understates hydrostatic head.',
            'An old shut-in pressure compared with a new density looks like a formation change.',
            'A packed well is a shutdown, not a flush. Never pump into a screen-out to clear it.',
          ],
        },
        {
          type: 'p',
          text: 'Current company procedure controls who picks closure, who calls a screen-out, and which friction model the job uses. The arithmetic in this handbook matches the calculators. The decision stays with the procedure.',
        },
        {
          type: 'p',
          text: 'A frac hit on an offset well shows up as a pressure jump on that well while the treated well is pumping. That jump is not a hydrostatic calculation. Follow the pad procedure for offset wells. Do not explain the jump by changing the density in the treated well unless the fluid actually changed.',
        },
        {
          type: 'p',
          text: 'After the stage, the review compares rate, pressure, sand, and flush with the job design. Use the same constants the calculators use: 0.05195 for hydrostatic pressure, 40.8 for hydraulic horsepower, and 0.0009714 for capacity. A review that mixes 0.052 with 0.05195 will invent a difference the well did not have.',
        },
      ],
    },
    {
      id: 'field-calc-seasoned-surface',
      heading: 'Predicting surface pressure from a bottom-hole target',
      blocks: [
        {
          type: 'p',
          text: 'The balance can be turned around. If the job design gives a bottom-hole treating pressure, surface treating pressure is that bottom-hole pressure minus hydrostatic head plus friction. A heavier slurry lowers the surface pressure the job design needs. A higher rate raises friction and raises the surface pressure the job design needs.',
        },
        {
          type: 'formula',
          expression: 'Surface treating pressure = BHTP − hydrostatic + pipe friction + perforation friction',
          variables: [
            { symbol: 'BHTP', meaning: 'Target bottom-hole treating pressure in psi' },
            { symbol: 'hydrostatic', meaning: 'Current density × true vertical depth × 0.05195' },
            { symbol: 'friction', meaning: 'Pipe and perforation friction at the planned rate' },
          ],
        },
        {
          type: 'p',
          text: 'Worked reverse balance: target bottom-hole pressure 8,621 psi, hydrostatic head 3,871 psi, pipe friction 1,450 psi, perforation friction zero. Surface treating pressure is 8,621 − 3,871 + 1,450 = 6,200 psi. That is the same case as the worked example, read from the other side.',
        },
        {
          type: 'p',
          text: 'If the predicted surface pressure is above the lowest-rated component, the plan does not fit the well. Lower the rate, change the fluid, or change the iron and well limits the procedure allows. Do not raise the test pressure to make the prediction fit.',
        },
        {
          type: 'p',
          text: 'Perforation friction belongs in the prediction when the step-down or the job design shows it is material. Leaving it out makes the predicted surface pressure too low, and the crew then treats a normal perforation loss as a well problem.',
        },
        {
          type: 'p',
          text: 'Write the density, the depth, the friction, and the target on the same line as the predicted surface pressure. A prediction with a missing density cannot be checked after the stage, and it cannot be compared with the next well on the pad.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'fc-s-bhtp',
      title: 'Bottom-hole pressure from treating pressure and slurry',
      scenario: 'Surface treating pressure is 6,200 psi. Slurry density is 9.20 lb/gal at 8,100 ft true vertical depth. Pipe friction is 1,450 psi. Perforation friction is zero. Find hydrostatic head and bottom-hole treating pressure.',
      formula: 'Hydrostatic = density × TVD × 0.05195. BHTP = treating + hydrostatic − friction.',
      steps: [
        { label: 'Hydrostatic head', detail: '9.20 × 8,100 × 0.05195 = 3,871.314 psi.' },
        { label: 'Bottom-hole pressure', detail: '6,200 + 3,871.314 − 1,450 = 8,621.314 psi.' },
      ],
      answer: '3,871 psi hydrostatic; bottom-hole treating pressure 8,621 psi',
    },
    {
      id: 'fc-s-slurry-hydro',
      title: 'Hydrostatic head of a 10.036 pound slurry',
      scenario: 'Slurry density is 10.036 lb/gal and true vertical depth is 7,800 ft. Find hydrostatic pressure.',
      formula: 'Hydrostatic = slurry density × TVD × 0.05195',
      steps: [
        { label: 'Multiply', detail: '10.036 × 7,800 = 78,280.8.' },
        { label: 'Apply the constant', detail: '78,280.8 × 0.05195 = 4,066.68756.' },
      ],
      answer: '4,067 psi hydrostatic head',
    },
    {
      id: 'fc-s-sand-left',
      title: 'Sand left in casing after a screen-out',
      scenario: 'Casing holds 2,009.7 gal of slurry. Sand concentration is 4.0 lb per clean gallon. Sand absolute volume factor is 0.045301 gal/lb. Find clean gallons and pounds of sand left in the casing. This is a volume check after the well is shut in, not a reason to keep pumping.',
      formula: 'Yield = 1 + PPA × AVF. Clean gallons = slurry gallons ÷ yield. Sand pounds = clean gallons × PPA.',
      steps: [
        { label: 'Yield', detail: '1 + 4.0 × 0.045301 = 1.181204.' },
        { label: 'Clean gallons', detail: '2,009.7 ÷ 1.181204 = 1,701.4 gal.' },
        { label: 'Sand', detail: '1,701.4 × 4.0 = 6,806 lb.' },
      ],
      answer: 'About 1,701 clean gallons and about 6,806 lb of sand left in the casing',
    },
    {
      id: 'fc-s-isip-density',
      title: 'Shut-in pressure after a density change',
      scenario: 'Shut-in pressure with 8.40 lb/gal fluid is 2,100 psi at 7,600 ft. The well is later full of 9.40 lb/gal fluid. Estimate the new shut-in pressure if bottom-hole pressure is unchanged.',
      formula: 'New ISIP = old ISIP + old hydrostatic − new hydrostatic',
      steps: [
        { label: 'Old hydrostatic head', detail: '8.40 × 7,600 × 0.05195 = 3,316.488 psi.' },
        { label: 'New hydrostatic head', detail: '9.40 × 7,600 × 0.05195 = 3,711.308 psi.' },
        { label: 'New shut-in pressure', detail: '2,100 + 3,316.488 − 3,711.308 = 1,705.18 psi.' },
      ],
      answer: 'About 1,705 psi shut-in pressure after the density change',
    },
  ],
  troubleshooting: [
    {
      see: 'Calculated bottom-hole pressure disagrees with the model.',
      cause: 'Measured depth, clean-fluid density, or omitted friction.',
      action: 'Rebuild hydrostatic head with true vertical depth and current density, then subtract friction.',
    },
    {
      see: 'Shut-in pressure jumped after a lighter flush.',
      cause: 'Hydrostatic head dropped, so surface shut-in pressure rose for the same bottom-hole pressure.',
      action: 'Correct the shut-in pressure for the density change before comparing stages.',
    },
    {
      see: 'Net pressure is being read from breakdown pressure.',
      cause: 'Breakdown was treated as closure.',
      action: 'Use the closure from the diagnostic method on the job. Breakdown is not closure.',
    },
  ],
  selfCheck: [
    {
      question: 'What turns surface treating pressure into bottom-hole treating pressure?',
      answer: 'Add hydrostatic head, then subtract pipe friction and perforation friction.',
    },
    {
      question: 'The well is full of slurry instead of clean fluid. What happens to the surface pressure needed for the same bottom-hole pressure?',
      answer: 'The surface gauge reads lower, because the heavier column carries more of the bottom-hole pressure.',
    },
    {
      question: 'Why can shut-in pressure fall after the well is loaded with heavier fluid?',
      answer: 'If bottom-hole pressure is unchanged, the extra hydrostatic head shows up as a lower surface shut-in pressure.',
    },
    {
      question: 'Why is breakdown pressure a poor stand-in for closure?',
      answer: 'Breakdown starts the fracture. Closure is lower, so the subtraction comes out too small.',
    },
    {
      question: 'A screen-out starts while bottom-hole pressure is being checked. What is the response?',
      answer: 'Stop the sand and shut the well in. Finish the arithmetic after the crew is clear.',
    },
    {
      question: 'What hydrostatic head and bottom-hole pressure does the 6,200 psi example produce?',
      answer: '3,871 psi hydrostatic head and 8,621 psi bottom-hole treating pressure.',
    },
  ],
  calculatorLinks: [
    { label: 'Bottom hole pressure', tab: 'wellbore', toolId: 'wellbore__bottom-hole-pressure-bhp' },
    { label: 'STP predictor', tab: 'wellbore', toolId: 'wellbore__surface-treating-pressure-stp-predictor' },
    { label: 'Frac gradient', tab: 'wellbore', toolId: 'wellbore__frac-gradient-related' },
    { label: 'Open Wellbore calculators', tab: 'wellbore' },
  ],
  keywords: 'field calc seasoned bhtp isip friction hydrostatic slurry density frac gradient net pressure tvd',
};
