import type { FieldBulletin } from '../types';

export const HP_BULLETIN: FieldBulletin = {
  id: 'hp',
  section: 'hp',
  level: 'experienced',
  topic: 'hp',
  sectionLabel: 'HP',
  title: 'Frac Pump Ops, Rod Loads, Fluid Ends & Gear Selection',
  subtitle: 'Horsepower, rod load, gear choice, and diesel versus electric drive',
  readMinutes: 14,
  accent: '#065f46',
  accentSoft: '#d1fae5',
  presentation: 'manual',
  outcomes: [
    'Calculate hydraulic horsepower, rod load, and the governing pressure.',
    'Find crank speed and rate from input speed, gear ratio, and pinion ratio.',
    'Separate a diesel throttle-and-gear change from an electric gear change at constant motor speed.',
  ],
  tldr: [
    'Hydraulic horsepower = BPM × PSI ÷ 40.8. Rod load = plunger area × treating PSI.',
    'Use whichever pressure ceiling is lower: rod load or the fluid-end rating.',
    'Diesel rate comes from throttle and gear. Electric rate comes from gear changes at a constant 1,800 rpm.',
  ],
  concepts: [
    'HHP is rate times pressure divided by 40.8.',
    'A larger plunger raises rod load at the same pressure.',
    'Crank rpm = input rpm ÷ (gear ratio × pinion ratio).',
    'Gear rates are the High-Rate Gear Optimizer rates.',
    'The OEM datasheet and company limits win over a remembered number.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'Never exceed rod load or fluid-end PSI',
      body: 'Overloading the power end or fluid end can crack iron and injure the deck. The pump-curve calculator is a field aid. The OEM datasheet and company limits win.',
    },
    {
      tone: 'amber',
      title: 'Stay out of the iron',
      body: 'Treat every discharge line as live. Use the exclusion zone on the JSA during pressure tests and stage start-up.',
    },
  ],
  sections: [
    {
      id: 'hp-power',
      heading: 'Hydraulic horsepower and the governing pressure',
      blocks: [
        {
          type: 'p',
          text: 'Hydraulic horsepower is the power delivered to the fluid. The app divides barrels per minute times psi by 40.8. An electric pump has no parasitic loss, so a 3,000 hp motor is 3,000 HHP. A diesel pump loses 15 percent before the fluid end.',
        },
        {
          type: 'formula',
          expression: 'HHP = BPM × psi ÷ 40.8',
          variables: [
            { symbol: 'BPM', meaning: 'Pump rate in barrels per minute' },
            { symbol: 'psi', meaning: 'Treating pressure' },
            { symbol: '40.8', meaning: 'Unit factor from barrels per minute and psi to hydraulic horsepower' },
          ],
        },
        {
          type: 'p',
          text: 'Rod load is plunger area times pressure. Area is π times the radius squared. A 4.5 inch plunger is 15.904 square inches. A 5.0 inch plunger is 19.635 square inches. Compare rod load with the pump rating. The governing pressure is the lower of the rod-load pressure and the fluid-end rating.',
        },
        {
          type: 'table',
          table: {
            caption: 'Rod load at 10,000 psi',
            headers: ['Plunger, in', 'Area, in²', 'Rod load, lbf'],
            rows: [
              ['4.5', '15.904', '159,043'],
              ['5.0', '19.635', '196,350'],
            ],
          },
        },
        {
          type: 'p',
          text: 'The calculator carries fluid-end defaults for the pumps already in the app. Verify the exact pump on location. A remembered rating from another fleet is not the rating of the pump in front of you.',
        },
      ],
    },
    {
      id: 'hp-gear',
      heading: 'Crank speed from input speed and gear',
      blocks: [
        {
          type: 'p',
          text: 'Crank speed equals input speed divided by the product of gear ratio and pinion ratio. At 100 percent efficiency, rate equals crank speed times barrels per revolution. Displacement is plungers × π × bore² × stroke / 38,808. The pump used here has five plungers, a 4.5 inch bore, and an 8 inch stroke, which is 0.0656 barrels per revolution.',
        },
        { type: 'figure', figure: 'gear-choice' },
        {
          type: 'formula',
          expression: 'Crank rpm = input rpm ÷ (gear ratio × pinion ratio)',
          variables: [
            { symbol: 'input rpm', meaning: 'Engine or motor speed at the transmission input' },
            { symbol: 'gear ratio', meaning: 'Ratio for the selected gear' },
            { symbol: 'pinion ratio', meaning: 'Pump reduction, 6.353 for these gear rates' },
          ],
        },
        {
          type: 'p',
          text: 'Start the stage in a gear that still has a gear above and a gear below. Mid-band gears leave room to trim. A pump that starts on the top gear has nowhere to go when the well changes.',
        },
      ],
    },
    {
      id: 'hp-drive',
      heading: 'Diesel throttle and electric constant-speed drive',
      blocks: [
        {
          type: 'p',
          text: 'A diesel pump changes rate with engine throttle and with a powershift transmission. The transmission rated input is 1,900 rpm. Diesel units are seen running up to about 1,950 rpm. The operator picks a gear whose rate and pressure window fits the well, then trims with throttle inside that gear. A powershift can change gears under load. Lockup, when used, removes converter slip so the selected ratio sets crank speed more directly.',
        },
        {
          type: 'p',
          text: 'The electric unit pairs a 3,000 hp motor, held at 1,800 rpm, with a 9-speed powershift. The selected gear sets plunger speed and rate. Motor speed is not the rate control. Watch motor load, amps, and the power available on location.',
        },
        {
          type: 'p',
          text: 'Read the electric trailer from the front: enclosure, motor, transmission, fan motor and hydraulics, power end, fluid end, discharge, suction manifold. The motor stays at speed. The transmission is the rate control.',
        },
        { type: 'figure', figure: 'frac-pump-trailer' },
        {
          type: 'p',
          text: 'The nine ratios below are the ratios behind the app’s gear optimizer rates. The table lists every gear rate for the constant electric input speed. The last two gears are extreme and are used only for critical rate situations.',
        },
        {
          type: 'table',
          table: {
            caption: 'Gear optimizer rates at 1,800 rpm. Ratios behind those rates, pinion 6.353, efficiency 100 percent.',
            headers: ['Gear', 'Ratio', 'Rate, BPM', 'Use'],
            rows: [
              ['1', '4.45', '4.2', 'Normal'],
              ['2', '3.84', '4.9', 'Normal'],
              ['3', '3.26', '5.7', 'Normal'],
              ['4', '2.74', '6.7', 'Normal'],
              ['5', '2.36', '7.9', 'Normal'],
              ['6', '2.01', '9.2', 'Normal'],
              ['7', '1.75', '10.6', 'Normal'],
              ['8', '1.51', '12.4', 'Extreme'],
              ['9', '1.28', '14.6', 'Extreme'],
            ],
          },
        },
        {
          type: 'p',
          text: 'A 3,000 hp electric input has 3,000 HHP available. At gear 6 and 9.2 BPM, 3,000 × 40.8 ÷ 9.2 = 13,304 psi. That is above a 12,100 psi or 10,000 psi fluid end, so the fluid end or the pop-off limits pressure in gear 6. Horsepower is not the limit there.',
        },
        {
          type: 'p',
          text: 'Diesel rates use the same ratios and scale with input speed. At 1,900 rpm, multiply the 1,800 rpm rate by 1,900 ÷ 1,800. Gear 6 is then 9.71 BPM. At 1,950 rpm, multiply by 1,950 ÷ 1,800, and gear 6 is 9.97 BPM. The dyno chart runs to 1,950 rpm at 2,500 BHP. After the 15 percent parasitic loss, available horsepower is 2,500 × 0.85 = 2,125 HHP. At 9.71 BPM, 2,125 × 40.8 ÷ 9.71 = 8,928 psi. At 9.97 BPM, 2,125 × 40.8 ÷ 9.97 = 8,699 psi. Fluid-end and rod-load ceilings still apply.',
        },
        {
          type: 'table',
          table: {
            caption: 'Diesel gear 6 rates. Transmission rated input is 1,900 rpm. Units are seen up to about 1,950 rpm.',
            headers: ['Input', 'Gear 6 rate', 'HHP after 15 percent loss', 'Horsepower pressure'],
            rows: [
              ['1,900 rpm rated input', '9.71 BPM', '2,125', '8,928 psi'],
              ['1,950 rpm seen running', '9.97 BPM', '2,125', '8,699 psi'],
            ],
          },
        },
        {
          type: 'p',
          text: 'On the electric pump, gear 6 horsepower pressure is 13,304 psi. A 12,100 psi fluid end still governs in gear 6. The horsepower ceiling falls under 12,100 psi in gear 7, where 10.6 BPM supports 11,547 psi. A 10,000 psi fluid end still governs through gear 7. The horsepower ceiling falls under 10,000 psi in gear 8, where 12.4 BPM supports 9,871 psi. Gear 8 is an extreme gear.',
        },
        {
          type: 'p',
          text: 'On the diesel pump at 1,900 rpm, gear 4 is 7.07 BPM and supports 12,259 psi, so a 12,100 psi fluid end still governs. Horsepower becomes the limit in diesel gear 5, where 8.34 BPM supports 10,397 psi. For a 10,000 psi fluid end, gear 5 still supports 10,397 psi, and horsepower becomes the limit in gear 6, where 9.71 BPM supports 8,928 psi.',
        },
        {
          type: 'p',
          text: 'The parasitic loss is the radiator fan, hydraulics, accessories, and transmission.',
        },
        {
          type: 'p',
          text: 'Overheating or slipping shows as transmission temperature climbing, input speed rising without rate rising, or a shift that engages late. On the electric unit, also watch rising motor load at constant speed. Drop load or take the pump off line under the procedure. Do not hold a slipping transmission on the well.',
        },
      ],
    },
    {
      id: 'hp-watch',
      heading: 'What to watch on the pump',
      blocks: [
        {
          type: 'p',
          text: 'Watch valve washouts, cavitation, and lube oil on every pump. A washed valve shows as rate fade while crank speed holds. Cavitation shows as knock, low suction, and erratic rate. Restore suction before raising speed. Lube oil that is hot or low is a power-end problem. Do not keep pumping a dry or overheating power end.',
        },
        {
          type: 'p',
          text: 'Hose limits still apply. The 4 inch standards already in the hose handbook are 10 BPM suction and 15 BPM discharge. The 6 inch standards are 22 and 30 BPM. The 8 inch standards are 40 and 55 BPM. A rate the pump can make can still be too fast for the hoses.',
        },
        {
          type: 'table',
          table: {
            caption: 'Look-alike pump signs',
            headers: ['What you see', 'Likely cause', 'First action'],
            rows: [
              ['Rate fades, crank speed steady', 'Washed valve, seat, or packing', 'Isolate and compare with the other pumps'],
              ['Knock, suction low', 'Cavitation', 'Restore suction and drop rate if needed'],
              ['Diesel engine lugs, rate falls', 'Gear too high for the pressure', 'Drop a gear or drop rate'],
              ['Electric rate will not trim at 1,800 rpm', 'Motor speed is constant', 'Change gear. Do not look for a motor-speed trim'],
              ['Input speed rises, rate does not', 'Transmission slipping', 'Reduce load or take the pump off line'],
            ],
          },
        },
      ],
    },
    {
      id: 'hp-shift',
      heading: 'Choosing a gear for the rate and pressure window',
      blocks: [
        {
          type: 'p',
          text: 'A gear is right when the crank speed it produces makes the planned rate, and the pressure at that rate stays under rod load, the fluid end, and available horsepower. A lower gear makes less rate and can hold more pressure before the drive runs out of horsepower. A higher gear makes more rate and leaves less pressure margin. Write the gear, the input speed, and the expected rate before the stage.',
        },
        {
          type: 'p',
          text: 'On a diesel pump, throttle fills the gap between gears. If the well needs a small rate change, the operator can change engine speed inside the current gear, as long as the transmission input stays at or below 1,900 rpm and the engine stays out of lug. If the needed change is larger than throttle can give, shift.',
        },
        {
          type: 'p',
          text: 'On an electric pump, throttle is not available. The motor stays at 1,800 rpm. The rate steps are the gear steps. If the planned rate sits between two example gears, the operator has to pick the gear that keeps pressure and rod load inside the limits, then accept that the rate is the rate that gear makes. Do not ask the motor to run faster or slower to split the difference.',
        },
        {
          type: 'p',
          text: 'Shifting under load is what a powershift is for. The shift still has to land inside the pressure window. A shift up that puts the pump over the fluid-end rating is not a successful shift, even if the transmission accepted it. Call the new gear, the new rate, and the pressure after the shift.',
        },
        {
          type: 'p',
          text: 'Lockup matters because converter slip makes crank speed lower than the gear calculation. If the transmission is not in lockup, the calculated rate is an upper estimate, not the delivered rate. Confirm lockup status the way the pump procedure says before you treat a rate miss as a washed valve.',
        },
        {
          type: 'p',
          text: 'Available power on an electric location is shared. If several 3,000 hp motors are on line, the generation and the distribution on location have to carry that combined load. This handbook does not invent a generator rating. The location power plan states how many electric pumps can run at load. If that plan is short, leave a pump off line or lower the rate plan before the stage starts.',
        },
        {
          type: 'p',
          text: 'A diesel pump that is asked for more rate than the current gear and the 1,900 rpm input limit can give needs a shift, not a higher input speed past that limit. An electric pump that is asked for more rate needs a shift up, and only if motor load and location power can carry the new gear. Write which drive each pump uses before the stage so the rate call matches the pump.',
        },
        {
          type: 'p',
          text: 'At 1,800 rpm, gear 6 makes 9.2 BPM. At the 1,900 rpm rated input the same gear makes 9.71 BPM. At 1,950 rpm it makes 9.97 BPM. The electric motor stays at 1,800 rpm, so its gear-6 rate does not move with a throttle. The diesel rate moves when input speed moves.',
        },
        {
          type: 'p',
          text: 'If one electric pump drops offline, the remaining pumps have to hold the stage rate or the stage rate has to fall. On electric pumps, making up rate means shifting the remaining pumps up, if pressure, rod load, and location power allow it. Do not assume a remaining electric pump can add rate without a gear change.',
        },
      ],
    },
    {
      id: 'hp-limits',
      heading: 'Limits that still govern the pump',
      blocks: [
        {
          type: 'p',
          text: 'Rod load, fluid-end pressure, horsepower, suction, and hose velocity all still apply. A gear that makes the planned rate can still put the pump over rod load or the fluid-end rating. Check the governing pressure before the stage. Write that ceiling on the pump sheet beside the gear you plan to start in.',
        },
        {
          type: 'p',
          text: 'This handbook gives the horsepower, rod-load, and gear relationships, including the mixed diesel and electric drives. It does not replace the OEM datasheet, the confirmed gear ratios, or the company procedure. If the calculator and the datasheet disagree, the datasheet wins.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'hp-hhp',
      title: 'Hydraulic horsepower for a high-pressure stage',
      scenario: 'The fleet is pumping 110 BPM slurry at 12,500 psi. How much HHP is required?',
      formula: 'HHP = BPM × PSI ÷ 40.8',
      steps: [
        { label: 'Multiply rate and pressure', detail: '110 × 12,500 = 1,375,000.' },
        { label: 'Divide by 40.8', detail: '1,375,000 ÷ 40.8 = 33,700.98.' },
      ],
      answer: '33,701 HHP',
    },
    {
      id: 'hp-rod-load-compare',
      title: 'Rod load on 4.5 in vs 5.0 in plungers at 10,000 psi',
      scenario: 'Two pumps see 10,000 psi treating pressure. One has 4.5 in plungers and one has 5.0 in plungers. Compare plunger area and rod load.',
      formula: 'Area = π × (bore ÷ 2)². Rod load = Area × PSI.',
      steps: [
        { label: '4.5 in area', detail: 'Radius = 2.25 in. Area = π × 2.25² = 15.904 in².' },
        { label: '4.5 in rod load', detail: '15.904 × 10,000 = 159,043 lbf.' },
        { label: '5.0 in area', detail: 'Radius = 2.50 in. Area = π × 2.50² = 19.635 in².' },
        { label: '5.0 in rod load', detail: '19.635 × 10,000 = 196,350 lbf.' },
      ],
      answer: '159,043 lbf on 4.5 in; 196,350 lbf on 5.0 in. The larger plunger carries 37,306 lbf more at the same PSI.',
    },
    {
      id: 'hp-max-psi',
      title: 'Max safe PSI: rod load vs fluid-end rating',
      scenario: 'A power end is rated 238,750 lbf with a 15,000 psi fluid end. Compare 4.5 in and 5.0 in plungers. Then check a pump rated 225,000 lbf with a 12,400 psi fluid end on 4.5 in plungers.',
      formula: 'Rod-load PSI = max rod load ÷ area. Governing PSI = the lower of rod-load PSI and fluid-end PSI.',
      steps: [
        { label: '4.5 in', detail: '238,750 ÷ 15.904 = 15,011.7 psi from rod load. Fluid end is 15,000 psi, so the fluid end governs.' },
        { label: '5.0 in', detail: '238,750 ÷ 19.635 = 12,159 psi from rod load. That is below 15,000, so rod load governs.' },
        { label: 'Second pump, 4.5 in', detail: '225,000 ÷ 15.904 = 14,147 psi from rod load. Fluid end is 12,400 psi, so the fluid end governs.' },
      ],
      answer: '15,000 psi, then 12,159 psi, then 12,400 psi. Use the lower of rod load and the fluid end.',
    },
    {
      id: 'hp-gear-rate-curve',
      title: 'Gear rate and pressure limit from the pump curve',
      scenario: 'A diesel pump on the 2,500 BHP curve is at 1,400 rpm in gear 6. Gear 6 is 9.2 BPM at 1,800 rpm. The curve gives 1,953 brake horsepower at 1,400 rpm. Diesel parasitic loss is 15 percent. Find the gear-6 rate and the pressure limit on a 12,100 psi fluid end.',
      formula: 'Rate at another rpm = 1,800 rpm rate × rpm ÷ 1,800. HHP = BHP × 0.85. PSI limit = the lower of fluid-end max and HHP × 40.8 / rate.',
      steps: [
        { label: 'Rate', detail: '9.2 × 1,400 ÷ 1,800 = 7.16 BPM.' },
        { label: 'Available HHP', detail: '1,953 × 0.85 = 1,660 HHP.' },
        { label: 'Horsepower pressure', detail: '1,660 × 40.8 ÷ (9.2 × 1,400 ÷ 1,800) = 9,466 psi.' },
        { label: 'Pressure limit', detail: '9,466 is below 12,100, so horsepower governs.' },
      ],
      answer: '7.16 BPM in gear 6 at 1,400 rpm; pressure limit about 9,466 psi because horsepower governs',
    },
    {
      id: 'hp-electric-gear',
      title: 'Electric gear-6 rate and the 3,000 hp pressure limit',
      scenario: 'An electric pump motor is rated 3,000 hp and runs at 1,800 rpm. Gear 6 ratio is 2.01, and the optimizer rate is 9.2 BPM. Efficiency is 100 percent. Find the horsepower pressure in gear 6, then find the gear where horsepower becomes the limit on a 12,100 psi fluid end and on a 10,000 psi fluid end.',
      formula: 'Available HHP = 3,000. Psi from horsepower = 3,000 × 40.8 ÷ rate.',
      steps: [
        { label: 'Gear 6', detail: '9.2 BPM. 3,000 × 40.8 ÷ 9.2 = 13,304 psi. The fluid end or pop-off limits pressure.' },
        { label: '12,100 psi', detail: 'Gear 6 horsepower pressure is 13,304 psi, above 12,100. Gear 7 is 10.6 BPM and 11,547 psi, below 12,100. Horsepower becomes the limit in gear 7.' },
        { label: '10,000 psi', detail: 'Gear 7 horsepower pressure is 11,547 psi, above 10,000. Gear 8 is 12.4 BPM and 9,871 psi, below 10,000. Horsepower becomes the limit in gear 8, an extreme gear.' },
      ],
      answer: 'Gear 6 is 9.2 BPM and 13,304 psi from horsepower, so the fluid end limits. Horsepower becomes the limit in gear 7 at 12,100 psi and in gear 8 at 10,000 psi.',
    },
  ],
  troubleshooting: [
    {
      see: 'Rod-load percent in the amber or red band',
      cause: 'Pressure climbed, a larger plunger is installed, or the rating in the calculator is wrong',
      action: 'Confirm bore and the rod-load rating. Come down on pressure or rate before the power end is overloaded.',
    },
    {
      see: 'Pump knocking with suction pressure low',
      cause: 'Cavitation from a starving blender, too few suction hoses, or a packed suction strainer',
      action: 'Restore suction, drop rate if needed, and inspect valves after the stage.',
    },
    {
      see: 'One pump fading rate while crank speed is steady',
      cause: 'Washed valve or seat, leaking packing, or a failing discharge valve',
      action: 'Isolate per the procedure, compare that pump with the fleet, and schedule a fluid-end check.',
    },
    {
      see: 'Diesel engine lugs and rate falls as pressure rises',
      cause: 'The gear is too high for the pressure',
      action: 'Shift down or reduce rate. Do not hold a lugged engine on the well.',
    },
    {
      see: 'Electric pump stays at 1,800 rpm and rate will not trim',
      cause: 'The motor speed is constant. Rate changes only with gear.',
      action: 'Shift to the gear that fits the rate and pressure window.',
    },
  ],
  selfCheck: [
    {
      question: 'What HHP does 110 BPM at 12,500 psi require?',
      answer: '33,701 HHP.',
    },
    {
      question: 'What rod load does a 4.5 inch plunger make at 10,000 psi?',
      answer: '159,043 lbf.',
    },
    {
      question: 'On an electric pump, how is rate changed?',
      answer: 'By shifting the transmission. The motor stays at 1,800 rpm.',
    },
    {
      question: 'What available HHP does a 3,000 hp input have at 100 percent efficiency?',
      answer: '3,000 HHP.',
    },
    {
      question: 'What gear-6 rate does the gear optimizer list at 1,800 rpm?',
      answer: '9.2 BPM. The top two gears are extreme gears.',
    },
    {
      question: 'The calculator and the datasheet disagree. Which wins?',
      answer: 'The OEM datasheet and company limits.',
    },
  ],
  calculatorLinks: [
    { label: 'Open HP calculators', tab: 'hp' },
    { label: 'Rod Load & Pump Curve Calculator', tab: 'hp', toolId: 'hp__rod-load-pump-curve-calculator' },
    { label: 'Stage Energy Analysis', tab: 'hp', toolId: 'hp__stage-energy-analysis' },
    { label: 'Suction / Discharge Hose Count', tab: 'hp', toolId: 'hp__suction-discharge-hose-count' },
  ],
  keywords: 'hp hhp rod load plunger psi fluid end gear diesel electric powershift 1800 1900 3000',
};
