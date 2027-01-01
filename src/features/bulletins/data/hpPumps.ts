import type { FieldBulletin } from '../types';

const PUMP_LINKS = [
  { label: 'Rod Load & Pump Curve Calculator', tab: 'hp' as const, toolId: 'hp__rod-load-pump-curve-calculator' },
  { label: 'Stage Energy Analysis', tab: 'hp' as const, toolId: 'hp__stage-energy-analysis' },
];

export const HP_PUMPS_GREEN: FieldBulletin = {
  id: 'hp-pumps-green',
  section: 'hp-pumps',
  level: 'green',
  topic: 'hp-pumps',
  sectionLabel: 'HP Pumps',
  title: 'High-Pressure Pumps for New Hands',
  subtitle: 'What the pump is, what you do around it, and who to call',
  readMinutes: 16,
  accent: '#065f46',
  accentSoft: '#d1fae5',
  presentation: 'manual',
  outcomes: [
    'Walk the pump from the power end to the fluid end and name the main parts.',
    'Tell a normal pump from a knock, a leak, or a lost prime from a safe spot.',
    'Make a clear radio call and stay out of the line of fire.',
  ],
  tldr: [
    'The power end turns spinning into a straight push. The fluid end uses that push, and two valves, to move slurry.',
    'Hydraulic horsepower is rate times pressure, then divided by 40.8. That 40.8 is a unit number for barrels per minute and psi.',
    'A knock, a leak, a lost prime, or a falling rate is a call. You do not start a repair beside live iron.',
  ],
  concepts: [
    'A frac pump moves a set amount of fluid on each stroke if the valves seal.',
    'Suction hose brings fluid in. Discharge iron carries the high pressure out.',
    'The data plate and the company procedure set the limits for the pump on location.',
    'People stay out of the exclusion zone while the iron is under pressure.',
    'A new hand reports readings. The pump operator and the supervisor decide the change.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'Stay out of the line of fire',
      body: 'Treat every discharge line as live during the test and while the stage is pumping. Follow the exclusion zone on the JSA. Do not touch or approach pressured iron.',
    },
    {
      tone: 'amber',
      title: 'Do not open a live pump',
      body: 'A fluid-end cover, a packing gland, or a valve cap stays closed until the pump is isolated, bled, and locked out under the procedure.',
    },
  ],
  sections: [
    {
      id: 'hp-pumps-green-path',
      heading: 'Where the pump sits',
      blocks: [
        {
          type: 'p',
          text: 'A frac pump pushes fluid into a well. Clean fluid leaves the frac tanks. Those tanks are square-cornered trailers that hold 500 barrels. Chemical tanks and acid tanks are round.',
        },
        {
          type: 'p',
          text: 'The clean fluid goes into the blender. The blender adds sand and chemicals. The mix of fluid and sand is called slurry. The blender sends slurry to the low-pressure side of the missile. A missile is a pipe hub that gathers the pump lines.',
        },
        {
          type: 'p',
          text: 'The low-pressure side feeds the pump suction, which is the inlet. A charge pump, also called a supercharge pump, keeps suction full. Each frac pump raises the pressure. Discharge is the outlet. It leaves through the pump discharge check, then joins the high-pressure side of the missile.',
        },
        { type: 'figure', figure: 'fluid-path' },
        {
          type: 'p',
          text: 'The electric frac pump is one trailer. From the front, name the enclosure, the motor, the transmission, then the fan motor and hydraulics. The pump itself is two parts. The power end makes the stroke. The fluid end moves the slurry. Discharge leaves the fluid end. The suction manifold feeds that fluid end.',
        },
        { type: 'figure', figure: 'frac-pump-trailer' },
        {
          type: 'p',
          text: 'The low-pressure side ends at the pump suction. After the discharge valve, the iron is high pressure. Iron means the metal pipes. A suction hose is not a discharge line. Some units have a suction pulsation dampener on the suction side to take some pulse out of the feed. You do not adjust it.',
        },
        {
          type: 'p',
          text: 'From the high-pressure side of the missile, the main line runs through a relief valve. Then it runs through the main-line check near the wellhead. The relief valve sits before that main-line check. The bleed-off sits between the main-line check and the wellhead master valve. Stay clear of the relief and the bleed-off while either can still hold pressure.',
        },
      ],
    },
    {
      id: 'hp-pumps-green-stroke',
      heading: 'Parts walk-around, from the crank to the covers',
      blocks: [
        {
          type: 'p',
          text: 'Start at the power end. The crankshaft, connecting rod, and crosshead turn spinning into a straight stroke. The pony rod carries that stroke to the plunger, the rod that pushes slurry. Stay rods clamp the fluid end to the power end. A loose stay rod is a supervisor call. A new hand does not take a wrench to it.',
        },
        { type: 'figure', figure: 'pump-cutaway' },
        {
          type: 'p',
          text: 'On the suction stroke the plunger pulls back, toward the power end. Pressure in the bore falls. The bore is the hole the plunger slides in. The suction valve lifts off its seat. Slurry fills the bore. The discharge valve stays seated. High-pressure fluid cannot run backward into the pump. The valve lifts in the direction the fluid is moving.',
        },
        {
          type: 'p',
          text: 'On the discharge stroke the plunger moves forward, into the fluid end. The suction valve seats. Bore pressure rises above discharge pressure. Then the discharge valve lifts. The slurry leaves through the discharge outlet. Springs hold both valves toward their seats. Covers close the valve bores.',
        },
        {
          type: 'p',
          text: 'Packing, the seal rings, and the gland that holds them seal the plunger where it enters the fluid end. Some pumps have a spacer that keeps slurry and wash water off the power end. Power-end oil lubricates the crank, rods, and crossheads. A separate plunger-lube system feeds the packing. Use the oil pressure and temperature limits marked for that pump.',
        },
      ],
    },
    {
      id: 'hp-pumps-green-senses',
      heading: 'What good and bad look, sound, and feel like',
      blocks: [
        {
          type: 'p',
          text: 'Watch from the spot the supervisor assigned. Stay outside the exclusion zone, the keep-out area around live iron. A healthy pump has a steady rhythm. The suction hose stays full and does not jump. Discharge pressure holds a narrow band. The power-end oil gauge sits in the marked range. You should not see slurry at the spacer or a spray at a cover.',
        },
        { type: 'figure', figure: 'pressure-traces' },
        {
          type: 'p',
          text: 'A knock that starts as rate comes up often means the bore is not filling. The suction hose may flatten or jump with each stroke. You can see that without walking up to the iron. Call the pump number. Say whether the hose is moving.',
        },
        {
          type: 'p',
          text: 'Packing that runs hot at the start can mean the cylinder was dry or the pump was not primed. Prime means fill the pump so the bore is not full of air. Packing that heats only after pressure can mean poor plunger lube, a discharge valve stuck open or washed, or a plunger that is not running straight. Report the heat and which plunger. Do not put a hand on the gland to confirm it.',
        },
        {
          type: 'p',
          text: 'A washed valve can show as a regular dip on that pump’s pressure. Rate can fall while crank speed stays the same. A cover that weeps, or a flange that mists, is a pressure leak. Get people back and call it. Do not wipe the weep to see where it starts.',
        },
        {
          type: 'p',
          text: 'Feel means what you notice without touching the pump: a new deck sound, a slapping hose, or hot-oil smell. If the ground or rail shakes more than before, say so. Vibration is a report, not a diagnosis.',
        },
      ],
    },
    {
      id: 'hp-pumps-green-job',
      heading: 'Walk-down, prime-up, and the pressure test',
      blocks: [
        {
          type: 'p',
          text: 'Before the job, walk the lines with the crew. Look for a kinked suction hose, a union that does not match, a missing restraint, or a cover that is not fully made up. Tell the supervisor. Do not start a repair on iron that may still be pressured.',
        },
        {
          type: 'p',
          text: 'Prime-up is something you watch, not something you direct. The crew fills the pumps and lines with clean fluid and pushes air out. Air left in the fluid end will not make a steady rate. If the prime looks dirty, or a pump will not take fluid, say so before the pressure test.',
        },
        {
          type: 'p',
          text: 'If sand reaches the pumps before the fluid end is full of clean fluid, the first strokes can pack sand in the bore. That is one reason prime-up comes before the stage. Stay outside the exclusion zone for the whole test. The test pressure, the hold time, and who may approach afterward come from the procedure.',
        },
        {
          type: 'p',
          text: 'When the stage starts, pumps come on line under the treater’s call. Rate rises in steps. Watch the pump you were assigned: the suction hose, the pressure reading you were told to watch, and any new noise. If the treater calls for a rate change, the pump operator makes it.',
        },
        {
          type: 'p',
          text: 'If one pump has to come off line, the operator isolates it under the procedure. Isolate means cut it off so it cannot pump and cannot stay tied to live pressure. The other pumps may pick up rate. Or the treater may drop the stage rate. Do not walk up to the pump that just came off until the operator says it is safe.',
        },
      ],
    },
    {
      id: 'hp-pumps-green-radio',
      heading: 'Radio calls, hands, and isolation',
      blocks: [
        {
          type: 'p',
          text: 'A useful call names the unit, the reading, and what changed. Example: “Pump 4, suction hose jumping, rate coming up, I am clear of the iron.” Another: “Pump 2, slurry at the spacer, no spray on the discharge flange.” A third: “Pump 6, oil pressure moving down toward the marked low side.”',
        },
        {
          type: 'p',
          text: 'Do not say only “the pump sounds bad.” Name the pump number and the sign you saw. If you are unsure which pump, say which side of the missile you are on and what you hear. Wait for the operator to repeat the call.',
        },
        {
          type: 'p',
          text: 'Keep hands and clothing away from the pony rod, the plunger path, and any turning shaft. The pump can stroke while you are looking at a gauge. If work must be done near that path, the driver is disengaged first. Then the pump is locked out under the site procedure.',
        },
        {
          type: 'p',
          text: 'Energy isolation means the pump cannot start. It also means the iron cannot still be holding pressure. Bleed means let trapped pressure out. Bleed uses the bleeder the procedure names. A gauge that reads low is not proof by itself. You do not open a cover, crack a union, or loosen a gland to see if it is dead.',
        },
      ],
    },
    {
      id: 'hp-pumps-green-shutdown',
      heading: 'End of stage and rig-down',
      blocks: [
        {
          type: 'p',
          text: 'At shutdown, rate comes down. The pumps stop in the order the procedure gives. Iron stays live until it is bled. Rig-down starts only after the supervisor releases the area.',
        },
        {
          type: 'p',
          text: 'After the stage, the fluid end may still be hot. The iron may still hold pressure. Wait for the operator before you help with a washdown. Water on a hot fluid end is the operator’s call.',
        },
        {
          type: 'p',
          text: 'The fluid end and the related piping are flushed with clean water after the job when the procedure calls for it. If freezing weather is coming, the crew drains fluid that could freeze in the cylinder. You help only with the tasks you are assigned. You help only after isolation.',
        },
        {
          type: 'p',
          text: 'A kickout is a shutdown that trips at a set pressure. A new hand does not set the kickout, choose the gear, or decide that a pump can stay on line. Those calls belong to the pump operator and the treater. See the change, name it, and stay clear while they act.',
        },
      ],
    },
    {
      id: 'hp-pumps-green-power',
      heading: 'Rate, pressure, and horsepower',
      blocks: [
        {
          type: 'p',
          text: 'The well sees hydraulic horsepower. That is the power put into the fluid. It is not the horsepower painted on the engine. Hydraulic horsepower rises when rate rises. It also rises when pressure rises.',
        },
        {
          type: 'formula',
          expression: 'HHP = BPM × psi ÷ 40.8',
          variables: [
            { symbol: 'HHP', meaning: 'Hydraulic horsepower delivered to the fluid' },
            { symbol: 'BPM', meaning: 'Pump rate in barrels per minute' },
            { symbol: 'psi', meaning: 'Treating pressure at the pump discharge' },
            { symbol: '40.8', meaning: 'Unit factor from barrels per minute and psi to hydraulic horsepower' },
          ],
        },
        {
          type: 'p',
          text: 'One pump at 7.4 barrels per minute and 8,600 psi is making 7.4 × 8,600 ÷ 40.8 = 1,560 hydraulic horsepower. An electric pump has no parasitic loss, which is power used by fans and helpers before the fluid gets it. A diesel pump loses 15 percent that way before the fluid horsepower is available.',
        },
        {
          type: 'p',
          text: 'The pump may be a triplex, with three plungers, or a quintuplex, with five. The fleet may be diesel, dual-fuel, or electric. Those differences change the drive. They do not change the exclusion zone or the rule that the data plate wins.',
        },
        {
          type: 'p',
          text: 'A discharge check valve keeps the well from feeding back through a stopped pump. If the check is holding, the other pumps can keep the stage. If the check is leaking, pressure can still sit on the isolated pump. Follow the procedure. A glance at the missile gauge is not enough.',
        },
      ],
    },
    {
      id: 'hp-pumps-green-problems',
      heading: 'Three problems a new hand can recognize',
      blocks: [
        {
          type: 'p',
          text: 'Lost prime. Look at the suction hose and ask whether boost is low. Boost is suction pressure that keeps the manifold full. The pump operator restores suction, then brings the pump back. You stay clear.',
        },
        {
          type: 'p',
          text: 'Packing leak. Confirm the spray is at the packing, not at a discharge flange. Tell the operator. The pump comes off line and is bled before anyone adjusts packing.',
        },
        {
          type: 'p',
          text: 'Washed valve. The operator can compare that pump with the others. Valve work waits until isolation and bleed are complete.',
        },
        {
          type: 'p',
          text: 'Who to tell depends on the hazard. A person in the exclusion zone, a spraying leak, or a loose hose is an immediate stop call. A drifting reading, such as oil pressure moving toward the marked low side, is still a call. Make it before the pump is damaged.',
        },
      ],
    },
    {
      id: 'hp-pumps-green-drive',
      heading: 'Diesel pumps and electric pumps',
      blocks: [
        {
          type: 'p',
          text: 'A diesel pump uses a diesel engine and a powershift transmission. Rate changes with throttle and gear. A higher gear turns the crank faster. A lower gear turns it slower and leaves more room when pressure rises.',
        },
        {
          type: 'p',
          text: 'A diesel pump loses 15 percent to the radiator fan, hydraulics, accessories, and transmission. A 2,500 BHP diesel rating is 2,125 HHP after that loss. BHP means brake horsepower at the engine. The transmission rated input is 1,900 rpm. Diesel units are seen running up to 1,950 rpm.',
        },
        {
          type: 'p',
          text: 'An electric pump uses a motor at a constant 1,800 rpm. Efficiency is 100 percent. A 3,000 hp motor is 3,000 HHP. Rate changes by shifting gears, not by speeding the motor up or down. Inside one gear, the electric unit cannot throttle down the way a diesel can.',
        },
        {
          type: 'p',
          text: 'At 1,800 rpm the optimizer gear rates are 4.2, 4.9, 5.7, 6.7, 7.9, 9.2, 10.6, 12.4, and 14.6 barrels per minute. Gears 8 and 9 are extreme. A new hand does not choose those gears.',
        },
        {
          type: 'p',
          text: 'Electric pumps take power from the generation on location. A new hand does not decide how many electric pumps can run. Call a power alarm, a pump that drops offline, or a motor the operator says is overloaded. Stay clear of electrical cabinets. The exclusion zone still applies.',
        },
        {
          type: 'table',
          table: {
            caption: 'How rate is changed on the two drives',
            headers: ['Drive', 'What sets crank speed', 'What a new hand watches'],
            rows: [
              ['Diesel', 'Engine throttle and the selected gear', 'Lugging, a missed shift, heat, or a rate that does not match crank speed'],
              ['Electric', 'Constant 1,800 rpm motor and the selected gear', 'Gear changes, motor load, and whether location power is holding'],
            ],
          },
        },
      ],
    },
    {
      id: 'hp-pumps-green-glossary',
      heading: 'Glossary',
      blocks: [
        {
          type: 'table',
          table: {
            caption: 'Words used around the pump',
            headers: ['Term', 'Meaning on this job'],
            rows: [
              ['Power end', 'Makes the stroke'],
              ['Fluid end', 'Moves the slurry'],
              ['Pony rod', 'Joins the crosshead to the plunger'],
              ['Stay rod', 'Holds the fluid end on'],
              ['Prime', 'Fill so the bore is not full of air'],
              ['Boost', 'Suction pressure that keeps the feed full'],
              ['Rod load', 'Force on the power end'],
              ['Kickout', 'Pressure trip that unloads the pump'],
              ['Bleed', 'Let trapped pressure out'],
              ['Exclusion zone', 'Keep-out area around live iron'],
            ],
          },
        },
      ],
    },
  ],
  examples: [
    {
      id: 'hpp-g-hhp',
      title: 'Hydraulic horsepower for one pump',
      scenario: 'One pump is holding 7.4 barrels per minute at 8,600 psi. Find the hydraulic horsepower.',
      formula: 'HHP = BPM × psi ÷ 40.8',
      steps: [
        { label: 'Multiply rate by pressure', detail: '7.4 × 8,600 = 63,640.' },
        { label: 'Divide by 40.8', detail: '63,640 ÷ 40.8 = 1,559.8.' },
      ],
      answer: 'About 1,560 HHP',
    },
    {
      id: 'hpp-g-fleet',
      title: 'Horsepower for six pumps',
      scenario: 'Six pumps each make the same 1,559.8 HHP. Find the fleet hydraulic horsepower.',
      formula: 'Fleet HHP = HHP per pump × number of pumps',
      steps: [
        { label: 'Use the unrounded pump horsepower', detail: '7.4 × 8,600 ÷ 40.8 = 1,559.8 HHP per pump.' },
        { label: 'Multiply by six pumps', detail: '1,559.8 × 6 = 9,358.8.' },
      ],
      answer: 'About 9,359 HHP',
    },
    {
      id: 'hpp-g-rate',
      title: 'Rate from horsepower and pressure',
      scenario: 'A pump can deliver 1,560 HHP. Treating pressure is 8,600 psi. What rate does that horsepower support?',
      formula: 'BPM = HHP × 40.8 ÷ psi',
      steps: [
        { label: 'Multiply', detail: '1,560 × 40.8 = 63,648.' },
        { label: 'Divide', detail: '63,648 ÷ 8,600 = 7.40.' },
      ],
      answer: 'About 7.4 BPM',
    },
  ],
  troubleshooting: [
    {
      see: 'A pump starts knocking as rate comes up.',
      cause: 'The fluid end may not be filling. Suction hose, blender boost, or air in the pump can cause it.',
      action: 'Call the pump number, the suction condition, and the rate. Stay out of the iron.',
    },
    {
      see: 'Slurry is spraying at the plunger packing.',
      cause: 'The packing or the plunger surface is no longer sealing.',
      action: 'Tell the pump operator. Do not tighten a live gland unless the procedure assigns that job.',
    },
    {
      see: 'Power-end oil pressure falls during the stage.',
      cause: 'The lubrication system is not holding the pressure marked for that pump.',
      action: 'Call the reading and the unit. The operator follows the shutdown steps in the procedure.',
    },
  ],
  selfCheck: [
    {
      question: 'What does the power end do, and what does the fluid end do?',
      answer: 'The crank and crosshead make the stroke. Valves in the fluid end then pull slurry in and push it out.',
    },
    {
      question: 'On the suction stroke, which way is the plunger moving, and which valve is open?',
      answer: 'The plunger is retracted. The suction valve is lifted. The discharge valve stays seated.',
    },
    {
      question: 'Where does the low-pressure side of the job end?',
      answer: 'At the pump suction. Discharge iron after the pump is high pressure.',
    },
    {
      question: 'A pump is at 7.4 BPM and 8,600 psi. About how much hydraulic horsepower is that?',
      answer: 'About 1,560 HHP. Multiply 7.4 by 8,600 and divide by 40.8.',
    },
    {
      question: 'You see a packing spray on a running pump. What do you do?',
      answer: 'Tell the pump operator and stay clear. Packing is adjusted only after isolation and bleed, unless the procedure says otherwise.',
    },
    {
      question: 'The stage is in the pressure test. Where do you stand?',
      answer: 'Clear of the iron, outside the exclusion zone, until the supervisor releases the area.',
    },
    {
      question: 'On an electric pump, how does the operator change rate?',
      answer: 'By shifting the transmission. The motor stays at 1,800 rpm.',
    },
  ],
  calculatorLinks: PUMP_LINKS,
  keywords: 'hp pumps green power end fluid end stroke suction discharge hhp packing knock exclusion glossary',
};

export const HP_PUMPS_EXPERIENCED: FieldBulletin = {
  id: 'hp-pumps-experienced',
  section: 'hp-pumps',
  level: 'experienced',
  topic: 'hp-pumps',
  sectionLabel: 'HP Pumps',
  title: 'Running High-Pressure Pumps',
  subtitle: 'Suction, rod load, valves, and how to confirm a pump problem',
  readMinutes: 16,
  accent: '#065f46',
  accentSoft: '#d1fae5',
  presentation: 'manual',
  outcomes: [
    'Prime a pump, bring it on line, and swap a pump without starving the suction.',
    'Calculate rod load and name the limit that governs pressure.',
    'Separate a suction problem from a washed valve or a packing leak, and write the pump sheet.',
  ],
  tldr: [
    'Rod load equals plunger area times treating pressure. The governing pressure is the lower of the rod-load limit and the fluid-end rating.',
    'A higher crank speed gives the fluid end less time to fill. Boost, the suction layout, and the dampener have to keep up.',
    'Confirm the symptom before the pump comes apart. Work on valves, seats, packing, or plungers only after isolation, bleed, and lockout.',
  ],
  concepts: [
    'The Rod Load checker lists the pumps this app is built around.',
    'Plunger area is pi times the radius squared.',
    'Displacement depends on plunger count, bore, stroke, and volumetric efficiency.',
    'Gear and engine speed set crank speed.',
    'Company limits and the OEM manual set the oil window and the shutdown steps.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'Isolate, bleed, and lock out before a cover comes off',
      body: 'A fluid end can hold pressure after the pump stops. Verify zero pressure under the procedure before a valve cover or packing gland is opened. Do not approach pressured iron.',
    },
    {
      tone: 'amber',
      title: 'Rod load and fluid-end pressure are both limits',
      body: 'Do not run past the lower of the two. The checker is a field aid. The data plate and the company limit win if they are lower.',
    },
  ],
  sections: [
    {
      id: 'hp-pumps-experienced-suction',
      heading: 'Suction, boost, and cavitation',
      blocks: [
        {
          type: 'p',
          text: 'The fluid end fills only while the plunger is retracting and the suction valve is open. If suction pressure is too low, the bore does not fill. The next discharge stroke then starts with a void. That collapse is cavitation. It sounds like a knock, and it can pit the fluid end and pound the valves.',
        },
        {
          type: 'p',
          text: 'Blender boost is what keeps the suction manifold flooded. Long suction hose, a low tank, a collapsed hose, a leaking charge-pump seal, or a high sand rate all steal that boost. Air can also enter through a loose suction connection. At a higher crank speed the fill time is shorter, so the same weak suction that was quiet at low rate can knock once the stage is up.',
        },
        {
          type: 'p',
          text: 'The suction layout matters. Hose should feed the manifold without a sharp restriction, and the manifold should stay full. A suction pulsation dampener that is flat or wrongly charged lets the suction pulse grow. Two pumps fed by one charge pump can fall into step and starve each other. Confirm the charge and the dampener against the equipment procedure, not against a remembered number.',
        },
        {
          type: 'p',
          text: 'Confirm a suction problem before changing valves. Look at boost pressure, hose shape, and whether every pump on that manifold is knocking or only one. If every pump knocks together, the suction side is the first suspect. If one pump knocks and the others do not, look at that pump’s suction valve, plunger, or a restriction on its own suction.',
        },
      ],
    },
    {
      id: 'hp-pumps-experienced-run',
      heading: 'Prime, bring on line, and swap a pump',
      blocks: [
        {
          type: 'list',
          items: [
            'Walk the suction hose, the manifold, and the discharge iron. Fix a leak or a mismatch before the pump turns.',
            'Confirm power-end oil level and plunger-lube level. A dry plunger at the first stroke can tear the packing.',
            'Prime each pump slowly until the fluid end is full and the discharge is free of air. Check that valves are not stuck.',
            'Hold the pressure test at the procedure pressure, at or below the lowest-rated piece of iron, the tree, and the casing limit.',
            'Bring pumps on line one at a time, or in the order the treater calls. After each pump takes load, check suction, oil pressure, and rate.',
            'Stage the rate up. A jump from idle to the pump schedule rate is how a marginal suction becomes a knock.',
          ],
        },
        {
          type: 'p',
          text: 'Watch for a leak at a valve cover, a packing gland, or a discharge flange during the test. A weep is bled before it is tightened. A pump that will not hold test pressure with its discharge closed is telling you about its own valves or packing. Isolate that pump and retest the line. Do not raise the test pressure to force a weak valve to seal.',
        },
        {
          type: 'p',
          text: 'To swap a pump mid-stage, the treater and the pump operator agree the plan first. The replacement pump is primed and brought on. The weak pump is unloaded and isolated. Rate on the remaining pumps is checked against rod load and the fluid-end limit before anyone asks them to carry the lost rate.',
        },
        {
          type: 'p',
          text: 'Shutdown follows the procedure: rate down, pumps off, iron bled. Do not open a discharge valve to see if the line is dead. Use the bleeder the procedure names.',
        },
      ],
    },
    {
      id: 'hp-pumps-experienced-load',
      heading: 'Rod load and the governing pressure',
      blocks: [
        {
          type: 'formula',
          expression: 'Rod load = area × psi',
          variables: [
            { symbol: 'area', meaning: 'Plunger face area, π × (bore ÷ 2)², in square inches' },
            { symbol: 'psi', meaning: 'Treating pressure' },
            { symbol: 'Rod load', meaning: 'Force on the power end, in pounds' },
          ],
        },
        { type: 'figure', figure: 'rod-load-pressure' },
        {
          type: 'p',
          text: 'A 4.5 inch plunger has an area of 15.904 square inches. At 9,000 psi the rod load is 15.904 × 9,000 = 143,139 pounds. Compare that force with the power-end rating for the pump you are running. On the figure, the example rating is 238,000 lbf. The 4.5 inch line meets that rating at about 14,964 psi. The 5.0 inch line meets it at about 12,121 psi. The 4.0 inch line does not meet it inside the 16,000 psi scale.',
        },
        {
          type: 'p',
          text: 'Maximum pressure from rod load is the rod-load rating divided by plunger area. Then take the lower of that pressure and the fluid-end rating. A larger plunger makes more rate at the same crank speed and reaches the rod-load limit sooner.',
        },
        { type: 'figure', figure: 'rate-vs-speed' },
        {
          type: 'p',
          text: 'The marked point on the rate chart is the worked example: five plungers, 4.5 inch bore, 8 inch stroke, 180 rpm, efficiency 100 percent, about 11.8 barrels per minute. Worn valves or packing let fluid slip back, so the pump can turn at the planned speed and still deliver less than the displacement math.',
        },
      ],
    },
    {
      id: 'hp-pumps-experienced-failures',
      heading: 'Valves, seats, packing, and plungers',
      blocks: [
        {
          type: 'p',
          text: 'A suction valve that does not seal lets fluid fall back on the discharge stroke. A discharge valve that does not seal lets high-pressure fluid return on the suction stroke. Either one cuts rate and can show a regular dip on that pump’s pressure. A washed valve also makes the pump run rough.',
        },
        { type: 'figure', figure: 'pressure-traces' },
        { type: 'figure', figure: 'failure-map' },
        {
          type: 'p',
          text: 'Seat wash has more than one look. A dirty deck, a failed insert, low lift, excess lift, trapped air, or a seat that jumped out of the deck each leave a different mark. Read the seat before naming the cause.',
        },
        {
          type: 'p',
          text: 'Packing heat has a clock. Hot at startup points to a dry or unprimed cylinder. Hot only after pressure points to lube, a stuck discharge valve, or misalignment. Hot later can be corrosion, dry lube, a short feed, or a scored plunger.',
        },
        {
          type: 'p',
          text: 'A scored or tapered plunger wears packing on one side. Confirm the leak, the plunger, and the gland after shutdown. A cracked fluid end is a shutdown, not a rate adjustment.',
        },
      ],
    },
    {
      id: 'hp-pumps-experienced-service',
      heading: 'What valve, seat, packing, and plunger service involves',
      blocks: [
        {
          type: 'p',
          text: 'Service starts only on a pump that is isolated, bled, and locked out, with zero pressure verified under the site procedure. The steps below are what the job involves and what to inspect. The current OEM manual sets the tools, the order, and the torque. Torque to that manual.',
        },
        {
          type: 'p',
          text: 'Valve and seat work: remove the covers, clear the plunger from the valve stop, and take out stops, springs, valves, and seats. Inspect the taper and the deck, and clean the tapered bore before a new seat goes in. Install the seat seal dry. Do not mix one maker’s valve with another maker’s seat. The suction stop goes back square to the plunger. Covers get new seals.',
        },
        {
          type: 'p',
          text: 'An older guide described seating a new seat by striking a bar on the valve, and freeing covers with a hammer wrench. On a current job, hammering is allowed only on a verified zero-pressure pump, and only as the current OEM manual and the site procedure allow. Never strike a cover or a nut while any pressure remains.',
        },
        {
          type: 'p',
          text: 'Packing and plunger work: back off the packing nuts, pull the plunger, and keep dirt out of the power end. Inspect the plunger for score, taper, and corrosion. Do not reuse packing brass that is egg-shaped or scored. Confirm the lube port is open and clean the packing bore. Install new rings in the order the packing drawing shows, with light oil only. Reinstall the plunger straight, torque to the OEM manual, and refit the covers.',
        },
        {
          type: 'p',
          text: 'After reassembly, prime the pump and bring it up under the procedure. A later packing check still follows the OEM manual, and it is not a reason to stand at a live gland.',
        },
      ],
    },
    {
      id: 'hp-pumps-experienced-table',
      heading: 'Symptom, cause, confirm, action',
      blocks: [
        { type: 'figure', figure: 'rate-falling-tree' },
        {
          type: 'table',
          table: {
            caption: 'Confirm the symptom before the pump comes apart',
            headers: ['Symptom', 'Likely cause', 'How to confirm', 'Action'],
            rows: [
              ['Every pump knocks as rate rises', 'Suction boost short for the crank speed', 'Boost, hose shape, tank level', 'Restore suction or drop rate'],
              ['One pump knocks, sisters are quiet', 'That pump is not filling', 'Compare suction at that pump only', 'Unload it and inspect its suction side after bleed'],
              ['Rate low, crank speed on plan', 'Valve or packing slip', 'Compare rate with a sister pump', 'Isolate, bleed, inspect valves and packing'],
              ['Regular pressure dip on one pump', 'Washed valve or seat', 'Hot cover after isolation, then the seat', 'Replace the valve, the seat, or both'],
              ['Packing hot at the first strokes', 'Dry bore or incomplete prime', 'Prime history and scorched packing', 'Stop, prime fully, replace damaged packing'],
              ['Packing hot only at pressure', 'Short lube, stuck discharge valve, or misalignment', 'Lube flow, then valve and pony-rod joint after bleed', 'Correct the cause before new packing goes in'],
              ['Slurry spray at the gland', 'Loose packing or a scored plunger', 'Leak location after shutdown', 'Take the pump off line and bleed before adjustment'],
              ['Low discharge and rough running', 'Worn valves, air in the fluid, or weak charge', 'Suction pressure and valve condition', 'Fix suction or change the failed valve'],
              ['Power-end oil pressure low', 'Low oil, clogged filter, leak, or hot thin oil', 'Level, filter, and a second gauge if fitted', 'Bring the pump off line if pressure will not recover'],
              ['Weep at a cover', 'Loose cover, cut seal, or cracked block', 'Only after isolation and bleed', 'Do not tighten a live cover'],
              ['Fluid end moving on the stay rods', 'Loose stay-rod nuts', 'Visual check after lockout', 'Remove the pump from service and follow the OEM check'],
              ['Knock after a tank changeover', 'Pump ran short of fluid', 'Tank and boost record', 'Restore feed before raising speed again'],
            ],
          },
        },
      ],
    },
    {
      id: 'hp-pumps-experienced-efficiency',
      heading: 'Efficiency, the pump sheet, and routine checks',
      blocks: [
        {
          type: 'p',
          text: 'A pump planned at 100 percent efficiency and 180 rpm should deliver about 11.8 barrels per minute. If it delivers 10.4, delivered efficiency is 10.4 ÷ 11.8 = 0.88. Find the slip before you raise speed to hide it.',
        },
        {
          type: 'formula',
          expression: 'Delivered efficiency = actual BPM ÷ calculated BPM',
          variables: [
            { symbol: 'actual BPM', meaning: 'Rate that pump is delivering' },
            { symbol: 'calculated BPM', meaning: 'Crank rpm × barrels per revolution × planned efficiency, or the swept rate before slip' },
          ],
        },
        {
          type: 'p',
          text: 'Write plunger size, ratings, and the governing pressure before the stage. Log crank speed, rate, pressure, boost, and oil readings during the stage. Afterward, write which pump fell off and what was found.',
        },
        {
          type: 'p',
          text: 'On a diesel pump, throttle and gear both change rate. If pressure climbs and the engine is near the top of the gear, drop a gear or drop rate. The transmission rated input is 1,900 rpm. Diesel units are seen running up to about 1,950 rpm.',
        },
        {
          type: 'p',
          text: 'On an electric pump the motor stays at 1,800 rpm. Rate changes by shifting, not by motor speed. Watch motor load and location power before a shift up.',
        },
        {
          type: 'p',
          text: 'Walk that electric trailer in callout order: enclosure, motor, transmission, fan motor and hydraulics, power end, fluid end, discharge, suction manifold. The constant-speed motor turns the powershift. The selected gear is what changes crank speed.',
        },
        { type: 'figure', figure: 'frac-pump-trailer' },
        {
          type: 'p',
          text: 'Both drives use a powershift transmission and can shift under load. Lockup ties the input to the selected ratio. Slipping shows as input speed rising without rate rising, or as heat. Stop and call.',
        },
        {
          type: 'table',
          table: {
            caption: 'Gear 6 optimizer rate. Ratio 2.01, pinion 6.353. Diesel HHP uses the 15 percent parasitic loss.',
            headers: ['Drive', 'Input speed', 'Gear 6 ratio', 'Rate'],
            rows: [
              ['Electric', '1,800 rpm constant', '2.01', '9.2 BPM'],
              ['Diesel rated input', '1,900 rpm', '2.01', '9.71 BPM'],
              ['Diesel seen running', '1,950 rpm', '2.01', '9.97 BPM'],
            ],
          },
        },
        {
          type: 'table',
          table: {
            caption: 'Typical interval set from an older manufacturer’s guide. The pump’s current manual controls.',
            headers: ['Interval', 'Typical checks'],
            rows: [
              ['Daily', 'Power-end oil level, plunger-lube level, oil leaks, fluid leaks, suction-piping leaks'],
              ['Weekly', 'Daily items, plus valves, inserts, seats, springs, cover seals, and dampener charge'],
              ['About 100 hours', 'Daily and weekly items, fluid-end and pump mounting bolts, power-end oil filters, spare expendables'],
              ['About 250 hours', 'Prior items, power-end oil and suction strainer, plunger and packing inspection, breathers'],
              ['Yearly or as required', 'Worn plungers and packing brass, covers, stops, glands, flanges, seals, gauges, lube pump'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Use the current manual for the pump on location. The table is a teaching set, not a work order.',
        },
      ],
    },
    {
      id: 'hp-pumps-experienced-walk',
      heading: 'Walk-through: one pump falls off during the sand stages',
      blocks: [
        {
          type: 'p',
          text: 'The stage is at the pump schedule rate. One quintuplex starts knocking, and its share of the rate falls. Boost on the manifold is steady, and the other pumps are quiet. That pattern points at the knocking pump, not at the blender.',
        },
        {
          type: 'p',
          text: 'The operator unloads that pump. If the knock was load-related and the suction cover is hot after isolation, the valve or seat is the suspect. The pump is bled before the valve and seat are inspected. While it is down, the treater decides whether the remaining pumps can hold the pump schedule rate inside their limits. If they cannot, stage rate comes down. The down pump returns only after it is primed and checked at low rate.',
        },
      ],
    },
    {
      id: 'hp-pumps-experienced-oil',
      heading: 'Power-end oil and what a change means',
      blocks: [
        {
          type: 'p',
          text: 'The power end depends on oil pressure and oil temperature. The acceptable window is the one marked for that pump. A falling oil pressure with a rising temperature is a lubrication problem. Running through it damages bearings and the crank.',
        },
        {
          type: 'p',
          text: 'High vacuum at the lube-pump suction can mean cold oil, a clogged strainer, or a kinked hose. Low oil pressure with a normal vacuum can mean a leak, a worn lube pump, low level, or a clogged filter. Confirm the gauge when it is safe, and check oil level only after the pump is stopped.',
        },
        {
          type: 'p',
          text: 'Metal in the power-end strainer after a long run can mean bearing or gear wear. The fix is the lubrication system or the power end, not a higher gear.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'hpp-e-rod',
      title: 'Rod load on a 4.5 inch plunger',
      scenario: 'A 4.5 inch plunger is at 9,000 psi. Find plunger area and rod load.',
      formula: 'Area = π × (bore ÷ 2)². Rod load = area × psi.',
      steps: [
        { label: 'Area', detail: 'π × 2.25² = 15.904 in².' },
        { label: 'Rod load', detail: '15.904 × 9,000 = 143,139 lbf.' },
      ],
      answer: '15.904 in² and 143,139 lbf rod load',
    },
    {
      id: 'hpp-e-limit',
      title: 'Governing pressure from rod load',
      scenario: 'A power end is rated at 238,000 lbf. The plunger is 4.5 inches. The fluid end is rated at 12,100 psi. Which pressure governs?',
      formula: 'Rod-load pressure = max rod load ÷ area. Governing pressure = the lower of that value and the fluid-end rating.',
      steps: [
        { label: 'Rod-load pressure', detail: '238,000 ÷ 15.904 = 14,964 psi.' },
        { label: 'Compare', detail: '12,100 is lower than 14,964, so the fluid end governs.' },
      ],
      answer: '12,100 psi, the fluid-end rating',
    },
    {
      id: 'hpp-e-rate',
      title: 'Rate at a stated crank speed',
      scenario: 'A five-plunger pump has a 4.5 inch bore and an 8 inch stroke. Crank speed is 180 rpm. Efficiency is 100 percent. Find the rate.',
      formula: 'BPM = crank rpm × barrels per revolution. Barrels per revolution = plungers × π × bore² × stroke ÷ 38,808.',
      steps: [
        { label: 'Displacement', detail: '5 × π × 4.5² × 8 ÷ 38,808 = 0.0656 bbl/rev.' },
        { label: 'Rate', detail: '180 × 0.0656 = 11.80 BPM.' },
      ],
      answer: 'About 11.8 BPM',
    },
    {
      id: 'hpp-e-eff',
      title: 'Efficiency from actual and calculated rate',
      scenario: 'The same pump at 180 rpm is planned at 11.80 BPM and 100 percent efficiency. The delivered rate is 10.4 BPM. Find the delivered efficiency against the planned rate.',
      formula: 'Planned BPM = crank rpm × barrels per revolution. Delivered efficiency = actual BPM ÷ planned BPM.',
      steps: [
        { label: 'Planned rate', detail: '180 × 0.0656 = 11.80 BPM.' },
        { label: 'Delivered efficiency', detail: '10.4 ÷ 11.80 = 0.88.' },
      ],
      answer: 'About 0.88, below the planned 100 percent',
    },
  ],
  troubleshooting: [
    {
      see: 'Every pump on the manifold knocks as rate rises.',
      cause: 'Suction boost is short for the crank speed.',
      action: 'Check blender boost, hose, and tank level. Drop rate if suction cannot be restored.',
    },
    {
      see: 'One pump loses rate and its valve cover runs hot.',
      cause: 'A suction or discharge valve or seat is washed.',
      action: 'Isolate and bleed that pump. Inspect the valve and seat before it goes back on line.',
    },
    {
      see: 'Delivered rate is low while crank speed is on plan.',
      cause: 'Volumetric efficiency has fallen. Valves or packing are slipping.',
      action: 'Compare pumps. Take the weak pump off line and inspect valves and packing after it is bled.',
    },
  ],
  selfCheck: [
    {
      question: 'Why can a pump that was quiet at low rate start knocking later in the stage?',
      answer: 'Higher crank speed shortens the time the fluid end has to fill. A suction that was barely adequate can cavitate once speed rises.',
    },
    {
      question: 'What rod load does the worked example calculate?',
      answer: '143,139 pounds. Area is 15.904 square inches, times 9,000 psi.',
    },
    {
      question: 'In the governing-pressure example, which limit wins?',
      answer: 'The fluid end, at 12,100 psi. Use whichever ceiling is lower.',
    },
    {
      question: 'Packing is hot on the first strokes, before the pump reaches pressure. What does that suggest?',
      answer: 'The cylinder may have been dry or the pump may not have been primed. Stop and correct the prime before more packing is burned.',
    },
    {
      question: 'Crank speed is on plan and rate is low. What does that suggest?',
      answer: 'Volumetric efficiency has fallen. Fluid is slipping past valves or packing.',
    },
    {
      question: 'When may a valve cover be opened?',
      answer: 'Only when isolation, bleed, and lockout are done and the procedure confirms the pressure is gone.',
    },
  ],
  calculatorLinks: PUMP_LINKS,
  keywords: 'hp pumps experienced rod load suction cavitation valve packing efficiency crank speed pump sheet',
};

export const HP_PUMPS_SEASONED: FieldBulletin = {
  id: 'hp-pumps-seasoned',
  section: 'hp-pumps',
  level: 'seasoned',
  topic: 'hp-pumps',
  sectionLabel: 'HP Pumps',
  title: 'Pump Horsepower, Gears, and Plunger Tradeoffs',
  subtitle: 'Limits, fleet decisions, failure analysis, and coaching the crew',
  readMinutes: 16,
  accent: '#065f46',
  accentSoft: '#d1fae5',
  presentation: 'manual',
  outcomes: [
    'Separate a horsepower limit from a rod-load or fluid-end limit.',
    'Choose a gear from calculated crank speed and leave room to trim rate.',
    'Read a failed part back to the decision that caused it, and coach the next crew.',
  ],
  tldr: [
    'At fixed hydraulic horsepower, rate and pressure trade against each other. The pump still cannot pass its rod-load or fluid-end ceiling.',
    'A larger plunger raises rate and rod load together. Gear choice has to leave trim for a pressure change.',
    'Fluid-end life is a fatigue and wash problem. Hours, cycles, sand, and running near the limit all count.',
  ],
  concepts: [
    'Hydraulic horsepower and engine horsepower are different limits.',
    'Transmission gear and pinion ratio set crank speed from engine speed.',
    'Engine torque falls away past the lug point, so a lugged engine loses rate.',
    'Quintuplex discharge ripple is smaller than triplex ripple for the same ideal valve timing.',
    'The fleet decision is which limit will be reached first on this well.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'A limit is not a target',
      body: 'Rod load, fluid-end pressure, and iron rating are ceilings. The kickout and the procedure stay at or below the lowest ceiling. Do not send anyone to pressured iron to confirm a limit.',
    },
    {
      tone: 'amber',
      title: 'Do not coach a crew into a packed well',
      body: 'A pressure climb with falling rate is a screen-out until proven otherwise. Adding rate or horsepower into a packed fracture is the wrong correction.',
    },
  ],
  sections: [
    {
      id: 'hp-pumps-seasoned-limits',
      heading: 'Which limit is actually governing',
      blocks: [
        {
          type: 'p',
          text: 'Three limits sit on every pump: hydraulic horsepower, rod load, and fluid-end pressure. Horsepower ties rate and pressure together. Rod load ties pressure to plunger area. The fluid-end rating is a hard ceiling even when rod load still has margin.',
        },
        { type: 'figure', figure: 'hhp-rate-limit' },
        {
          type: 'p',
          text: 'The chart curves are example horsepower values, not fleet ratings. Past 12,100 psi the named fluid end governs, because rod load on the 4.5 inch plunger allows about 14,964 psi.',
        },
        {
          type: 'p',
          text: 'The marked point is 8.16 BPM at 9,000 psi, inside the fluid-end ceiling. Extra horsepower does not raise that ceiling. Extra rate the horsepower cannot support is a different limit.',
        },
        {
          type: 'formula',
          expression: 'HHP = BPM × psi ÷ 40.8',
          variables: [
            { symbol: 'BPM', meaning: 'Rate in barrels per minute' },
            { symbol: 'psi', meaning: 'Treating pressure' },
            { symbol: '40.8', meaning: 'Converts barrels per minute and psi into hydraulic horsepower' },
          ],
        },
      ],
    },
    {
      id: 'hp-pumps-seasoned-gear',
      heading: 'Engine, transmission, and gear choice',
      blocks: [
        {
          type: 'p',
          text: 'Crank speed comes from engine speed, transmission gear, and the pump’s pinion ratio. A lower gear turns the crank slower and can hold more pressure before the engine lugs. A higher gear gives more rate and less pressure margin.',
        },
        { type: 'figure', figure: 'gear-choice' },
        {
          type: 'formula',
          expression: 'Crank rpm = engine rpm ÷ (gear ratio × pinion ratio)',
          variables: [
            { symbol: 'engine rpm', meaning: 'Engine speed at the transmission input' },
            { symbol: 'gear ratio', meaning: 'Ratio for the selected gear, from the Rate-Pressure calculator' },
            { symbol: 'pinion ratio', meaning: 'Pump reduction from the same calculator entry, 6.353 in this example' },
          ],
        },
        {
          type: 'p',
          text: 'The chart shows each optimizer gear rate for the constant electric input. Gear 6 is ratio 2.01 and 9.2 BPM. The top two gears are extreme and are used only for critical rate situations.',
        },
        {
          type: 'p',
          text: 'Start in a gear that still has a gear above and a gear below, so pressure changes can be trimmed.',
        },
        {
          type: 'p',
          text: 'A lugged engine loses horsepower and rate. Drop a gear or drop rate. On the 2,500 BHP curve, 1,400 rpm is 1,953 brake horsepower. After the 15 percent parasitic loss, that is 1,660 HHP.',
        },
      ],
    },
    {
      id: 'hp-pumps-seasoned-mixed-drive',
      heading: 'Diesel throttle and electric constant-speed drive',
      blocks: [
        {
          type: 'p',
          text: 'A diesel pump changes rate with throttle and with the powershift gear. The transmission rated input is 1,900 rpm. Diesel units are seen running up to about 1,950 rpm. Pick a gear whose rate and pressure window fits the well, then trim with throttle. A powershift can shift under load. Lockup removes converter slip so the ratio sets crank speed.',
        },
        {
          type: 'p',
          text: 'An electric pump uses a 3,000 hp motor at a constant 1,800 rpm and a 9-speed powershift transmission. Gear selection sets rate. The motor cannot be throttled down inside a gear. Watch motor load, amps, and the power available on location, including load sharing.',
        },
        {
          type: 'p',
          text: 'The electric trailer drawing names enclosure, motor, transmission, fan motor and hydraulics, power end, fluid end, discharge, and suction manifold, in that order. Diesel units use a different prime mover. The pump end of the trailer is still the power end and the fluid end.',
        },
        { type: 'figure', figure: 'frac-pump-trailer' },
        {
          type: 'p',
          text: 'The ratios are the ratios behind the app’s gear optimizer rates. Crank rpm is input rpm divided by gear ratio times pinion ratio.',
        },
        {
          type: 'table',
          table: {
            caption: 'Gear 6 at the electric speed and the diesel input speeds. Ratio 2.01, the ratio behind the optimizer rate.',
            headers: ['Drive', 'Input', 'Crank speed', 'Rate'],
            rows: [
              ['Electric, 3,000 hp motor', '1,800 rpm', 'About 141 rpm', '9.2 BPM'],
              ['Diesel rated input', '1,900 rpm', 'About 149 rpm', '9.71 BPM'],
              ['Diesel seen running', '1,950 rpm', 'About 153 rpm', '9.97 BPM'],
            ],
          },
        },
        {
          type: 'p',
          text: 'A 3,000 hp electric input has 3,000 HHP available. At 9.2 BPM, 3,000 × 40.8 ÷ 9.2 = 13,304 psi. That is above a 12,100 psi or 10,000 psi fluid end, so the fluid end or pop-off limits pressure in gear 6. On a 12,100 psi fluid end, the horsepower ceiling falls below the fluid end in gear 7, at 10.6 BPM and 11,547 psi. On a 10,000 psi fluid end, that crossover is the first extreme gear, where 12.4 BPM supports 9,871 psi.',
        },
        {
          type: 'p',
          text: 'Diesel rates scale by input speed. At 1,900 rpm, gear 6 is 9.71 BPM. At 1,950 rpm, gear 6 is 9.97 BPM. The dyno chart runs to 1,950 rpm at 2,500 brake horsepower, and 2,500 × 0.85 = 2,125 HHP after the parasitic loss. At 9.71 BPM that horsepower supports 8,928 psi. At 9.97 BPM it supports 8,699 psi. On a 12,100 psi fluid end at 1,900 rpm, diesel gear 4 at 7.07 BPM supports 12,259 psi, so the fluid end governs, and horsepower becomes the limit in gear 5 at 8.34 BPM and 10,397 psi. For the 10,000 psi ceiling, gear 5 still supports 10,397 psi, and horsepower becomes the limit in gear 6.',
        },
        {
          type: 'p',
          text: 'That diesel loss is the radiator fan, hydraulics, accessories, and transmission.',
        },
        {
          type: 'p',
          text: 'Slipping or overheating shows as rising transmission temperature, or input speed rising without rate rising. On the electric unit, also watch motor load at constant speed. Drop load or take the pump off line. Do not hold a slipping transmission on the well.',
        },
      ],
    },
    {
      id: 'hp-pumps-seasoned-plunger',
      heading: 'Plunger size is a rate and load trade',
      blocks: [
        { type: 'figure', figure: 'rod-load-pressure' },
        {
          type: 'p',
          text: 'Moving from a 4.5 inch plunger to a 5.0 inch plunger raises area from 15.904 to 19.635 square inches. At the same pressure, rod load rises in that same ratio. The larger plunger also raises barrels per revolution, so the pump makes more rate at the same crank speed.',
        },
        {
          type: 'table',
          table: {
            caption: 'Governing pressure on the example 238,000 lbf power end and 12,100 psi fluid end',
            headers: ['Plunger', 'Area, in²', 'Rod-load pressure', 'Governing pressure', 'What governs'],
            rows: [
              ['4.0 in', '12.566', '18,939 psi', '12,100 psi', 'Fluid end'],
              ['4.5 in', '15.904', '14,964 psi', '12,100 psi', 'Fluid end'],
              ['5.0 in', '19.635', '12,121 psi', '12,100 psi', 'Fluid end, rod load close'],
              ['5.5 in', '23.758', '10,018 psi', '10,018 psi', 'Rod load'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Use the larger plunger when the well needs rate and the pressure will stay inside the rod-load limit of that plunger. Stay with the smaller plunger when the treating pressure would put the larger plunger over the power-end rating. On this example, a 5.5 inch plunger moves the governing limit off the fluid end and onto rod load, at about 10,018 psi. Check both plungers in the Rod Load checker before the fluid end is changed.',
        },
        { type: 'figure', figure: 'flow-ripple' },
        {
          type: 'p',
          text: 'A triplex and a quintuplex do not deliver the same discharge ripple. With ideal valves and the rod ratio stated on the figure, triplex flow swings from about 79.1 percent to 108.0 percent of its average. Quintuplex flow stays between about 93.9 percent and 102.1 percent. Five plungers keep the combined flow closer to the average.',
        },
      ],
    },
    {
      id: 'hp-pumps-seasoned-vibration',
      heading: 'Ripple, dampeners, and iron vibration',
      blocks: [
        {
          type: 'p',
          text: 'Discharge pulsation comes from the changing plunger speed through the crank turn. A quintuplex varies less than a triplex, so the iron sees a smaller flow swing. That can matter when the treating iron or the well tubulars are already near a stress limit. It does not raise a pressure rating.',
        },
        {
          type: 'p',
          text: 'Suction pulsation is the other source of shake. A suction dampener is there to reduce that pulse. A dampener that is flat, or a charge that cannot keep the manifold full, lets the pulse and the knock grow. If the iron is shaking, drop rate, check suction and restraints, and follow the site procedure.',
        },
      ],
    },
    {
      id: 'hp-pumps-seasoned-life',
      heading: 'Fluid-end life, cycles, and reading the part',
      blocks: [
        {
          type: 'p',
          text: 'A fluid end sees a pressure cycle on every stroke. Fatigue cracks start at bore intersections and grow with cycles, not only with the highest pressure of the day. A pad that pumps many hours puts more cycles on the block than a short job at the same pressure.',
        },
        {
          type: 'formula',
          expression: 'Cycles ≈ crank rpm × minutes',
          variables: [
            { symbol: 'crank rpm', meaning: 'Crank revolutions per minute' },
            { symbol: 'minutes', meaning: 'Pumping time at that speed' },
            { symbol: 'Cycles', meaning: 'One pressure cycle per plunger for each crank revolution' },
          ],
        },
        {
          type: 'p',
          text: 'Example: 180 crank rpm for 90 minutes is 180 × 90 = 16,200 cycles on each plunger bore. That count is not a fatigue life. The OEM sets inspection and retirement. The count tells you why a long stage at speed is harder on the block than a short stage at the same pressure.',
        },
        { type: 'figure', figure: 'failure-map' },
        {
          type: 'p',
          text: 'Read the failure from the part. Dry-start packing, late packing heat, a washed seat, a failed insert, trapped air, chemical attack, scoring, and a bore crack each point to a different cause.',
        },
        {
          type: 'p',
          text: 'Wash is the other life limit. A washed seat leaks, efficiency falls, and raising speed to hold rate adds cycles.',
        },
        {
          type: 'p',
          text: 'Record pressure, rate, sand, hours, crank speed, and which valve failed. A fluid end taken past its working pressure, or one that shows a crack, comes out of service until the cause is named.',
        },
        {
          type: 'p',
          text: 'Loose stay rods or mounting nuts let the fluid end move and can crack a rod. Check them on a locked-out pump.',
        },
      ],
    },
    {
      id: 'hp-pumps-seasoned-fleet',
      heading: 'Fleet decisions on a multi-well pad',
      blocks: [
        {
          type: 'p',
          text: 'On a zipper pad, pumps may stay on one well while the other is worked. On a simul-frac pad, both wells are live. Write which pumps belong to which well before the stage.',
        },
        {
          type: 'p',
          text: 'Spare pumps are part of the rate plan. A plan that needs every pump has no spare when one pump washes a valve.',
        },
        {
          type: 'p',
          text: 'Worked spare-pump problem: the well needs 72 barrels per minute. Each pump is planned at 8.0 barrels per minute, so nine pumps on line make the pump schedule. If one pump drops and the other eight stay at 8.0, the fleet makes 64 barrels per minute. Holding 72 with one pump down needs a tenth pump in the plan, or a lower pump schedule rate. Do not ask the remaining pumps to make up the lost 8 barrels if that puts them past suction, rod load, or the fluid-end ceiling.',
        },
        {
          type: 'p',
          text: 'On a mixed fleet, the governing pressure is the lowest ceiling among the pumps on line. Write each pump’s plunger, rating, and governing pressure before the stage.',
        },
        {
          type: 'p',
          text: 'Simul-frac allocation starts from hydraulic horsepower and from each group’s ceiling. Splitting pumps by count alone can leave one well short of horsepower.',
        },
        {
          type: 'p',
          text: 'Count delivered rate, not the number of engines running. A pump that is turning but slipping fluid is not delivering its share.',
        },
      ],
    },
    {
      id: 'hp-pumps-seasoned-coach',
      heading: 'Coaching questions before the stage',
      blocks: [
        {
          type: 'list',
          items: [
            'Which limit governs this pump: horsepower, rod load, or the fluid end?',
            'If suction falls, which pump do you drop first, and what reading makes you stop rather than add speed?',
            'What rate can this well hold if one pump washes a valve?',
            'On a split fleet, which pumps belong to which well, and what is the lowest ceiling in each group?',
            'If packing is hot only after pressure comes up, what three causes do you check after the pump is bled?',
          ],
        },
        {
          type: 'p',
          text: 'A crew that can answer those questions is ready to run the pumps. A crew that only knows the pump schedule rate is not. Have the operator name the governing limit before the stage, not after a spike.',
        },
      ],
    },
    {
      id: 'hp-pumps-seasoned-case',
      heading: 'Failure walk-through: rate held, then the fluid end cracked',
      blocks: [
        {
          type: 'p',
          text: 'A quintuplex held rate until a discharge valve washed. The operator raised crank speed. Boost was already modest, and the pump knocked. After shutdown, a bore weep showed.',
        },
        {
          type: 'p',
          text: 'The washed valve explains the lost rate. The speed increase explains the knock. The crack is a separate finding. Replacing only the valve ignores the crack.',
        },
        {
          type: 'p',
          text: 'When efficiency falls, take the pump off and inspect the valve. Do not buy rate back with crank speed until suction margin is confirmed. A cracked block comes out of service.',
        },
        {
          type: 'p',
          text: 'A pressure trace is a comparison, not a diagnosis. Confirm with rate and temperature, then open the pump only after isolation, bleed, and lockout.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'hpp-s-trade',
      title: 'Horsepower at 9,000 psi, and the fluid-end ceiling at 6.0 BPM',
      scenario: 'A pump can deliver 1,800 HHP. The fluid end is rated at 12,100 psi. Find the rate at 9,000 psi, and decide whether 6.0 BPM is allowed.',
      formula: 'BPM = HHP × 40.8 ÷ psi. psi = HHP × 40.8 ÷ BPM.',
      steps: [
        { label: 'Rate at 9,000 psi', detail: '1,800 × 40.8 ÷ 9,000 = 8.16 BPM. That point is inside the 12,100 psi ceiling.' },
        { label: 'Pressure at 6.0 BPM', detail: '1,800 × 40.8 ÷ 6.0 = 12,240 psi. Horsepower would allow it. The fluid end does not.' },
        { label: 'Rate at the ceiling', detail: '1,800 × 40.8 ÷ 12,100 = 6.07 BPM. That is the most this horsepower can support at 12,100 psi.' },
      ],
      answer: '8.16 BPM at 9,000 psi. At 6.0 BPM, 12,240 psi is above the 12,100 psi ceiling, so 12,100 psi governs and 1,800 HHP supports about 6.07 BPM there.',
    },
    {
      id: 'hpp-s-plunger',
      title: 'Rod load after a plunger change',
      scenario: 'Treating pressure is 8,800 psi. Compare rod load on a 4.5 inch plunger and a 5.0 inch plunger.',
      formula: 'Rod load = π × (bore ÷ 2)² × psi',
      steps: [
        { label: '4.5 inch', detail: '15.904 × 8,800 = 139,958 lbf.' },
        { label: '5.0 inch', detail: '19.635 × 8,800 = 172,788 lbf.' },
      ],
      answer: 'About 139,958 lbf on 4.5 inches; about 172,788 lbf on 5.0 inches',
    },
    {
      id: 'hpp-s-fleet',
      title: 'Horsepower the fleet must deliver',
      scenario: 'The well needs 72 BPM at 8,400 psi. Find the hydraulic horsepower.',
      formula: 'HHP = BPM × psi ÷ 40.8',
      steps: [
        { label: 'Multiply', detail: '72 × 8,400 = 604,800.' },
        { label: 'Divide', detail: '604,800 ÷ 40.8 = 14,823.5.' },
      ],
      answer: 'About 14,824 HHP',
    },
    {
      id: 'hpp-s-gear',
      title: 'Rate in gear 6 at lockup',
      scenario: 'Input speed is 1,800 rpm. Gear 6 ratio is 2.01. Pinion ratio is 6.353. Efficiency is 100 percent. Find crank speed and the optimizer rate.',
      formula: 'Crank rpm = input rpm ÷ (gear ratio × pinion ratio). Use the optimizer gear-6 rate.',
      steps: [
        { label: 'Crank speed', detail: '1,800 ÷ (2.01 × 6.353) = 141.0 rpm.' },
        { label: 'Rate', detail: 'Gear 6 optimizer rate is 9.2 BPM.' },
      ],
      answer: 'About 141 rpm and 9.2 BPM',
    },
    {
      id: 'hpp-s-spare',
      title: 'Spare pump for a 72 BPM pump schedule',
      scenario: 'The pump schedule rate is 72 BPM. Each pump is planned at 8.0 BPM. Find how many pumps must be on line, and what the fleet makes if one of those pumps drops.',
      formula: 'Pumps on line = pump schedule BPM ÷ BPM per pump. Remaining rate = pumps left × BPM per pump.',
      steps: [
        { label: 'Pumps for the pump schedule', detail: '72 ÷ 8.0 = 9 pumps on line.' },
        { label: 'One pump down', detail: '8 × 8.0 = 64 BPM.' },
      ],
      answer: 'Nine pumps make 72 BPM. With one down, eight pumps make 64 BPM, so a spare or a lower pump schedule rate is required to hold 72.',
    },
    {
      id: 'hpp-s-electric-limit',
      title: 'Electric gear rate and the 3,000 hp pressure limit',
      scenario: 'A 3,000 hp electric motor runs at 1,800 rpm in gear 6, ratio 2.01, at the optimizer rate of 9.2 BPM. Efficiency is 100 percent. Find the horsepower pressure. May that pressure be run on a 10,000 psi fluid end? Where does horsepower become the limit?',
      formula: 'Available HHP = 3,000. Psi from horsepower = 3,000 × 40.8 ÷ rate.',
      steps: [
        { label: 'Rate', detail: 'Gear 6 at 1,800 rpm is 9.2 BPM.' },
        { label: 'Available horsepower', detail: '3,000 HHP.' },
        { label: 'Pressure from horsepower', detail: '3,000 × 40.8 ÷ 9.2 = 13,304 psi.' },
        { label: 'Decision', detail: 'Do not run 13,304 psi on a 10,000 psi fluid end. The fluid end governs in gear 6. The horsepower ceiling drops under 10,000 psi in the first extreme gear.' },
      ],
      answer: '9.2 BPM and 13,304 psi from horsepower. Hold the 10,000 psi fluid-end limit. Horsepower becomes the limit in gear 8.',
    },
  ],
  troubleshooting: [
    {
      see: 'Pressure rises and the engine lugs. Rate falls.',
      cause: 'The gear is too high for the pressure, or the well is taking less rate than the plan.',
      action: 'Drop a gear or drop rate. Do not hold a lugged engine on the well.',
    },
    {
      see: 'Electric pump rate will not trim while the motor stays at 1,800 rpm.',
      cause: 'The motor speed is constant. Rate changes only when the gear changes.',
      action: 'Shift to the gear that fits the rate and pressure window. Do not look for a motor-speed trim.',
    },
    {
      see: 'Transmission temperature climbs and rate does not follow input speed.',
      cause: 'The transmission may be slipping or overheating.',
      action: 'Reduce load or take the pump off line under the procedure. Do not keep shifting.',
    },
    {
      see: 'The planned pressure is above the fluid-end rating, and rod load still has margin.',
      cause: 'The fluid end, not the power end, is the ceiling.',
      action: 'Hold pressure at or below the fluid-end rating. A larger horsepower number does not raise that rating.',
    },
    {
      see: 'One pump washed a valve, and the remaining pumps are already near their crank-speed limit.',
      cause: 'The rate plan had no spare pump.',
      action: 'Drop stage rate to what the remaining pumps can make inside suction and rod-load limits.',
    },
  ],
  selfCheck: [
    {
      question: 'A pump can make 1,800 HHP. What rate does that support at 9,000 psi?',
      answer: '8.16 BPM. Rate equals 1,800 times 40.8, divided by 9,000.',
    },
    {
      question: 'Why can 1,800 HHP at 6.0 BPM not be run on a 12,100 psi fluid end?',
      answer: 'That horsepower at 6.0 BPM is 12,240 psi. Horsepower would allow it, but the fluid end does not. At 12,100 psi the same horsepower supports about 6.07 BPM.',
    },
    {
      question: 'Why does a larger plunger raise rod load at the same pressure?',
      answer: 'Rod load is area times pressure. A larger bore has more area, so the same pressure is a larger force.',
    },
    {
      question: 'The fluid-end rating is below the rod-load pressure. Which one governs?',
      answer: 'The fluid-end rating. Horsepower and rod-load margin do not raise it.',
    },
    {
      question: 'Why start a stage with a gear left above and below?',
      answer: 'Treating pressure changes. A spare gear lets the operator trim without lugging the engine or running out of rate.',
    },
    {
      question: 'What should be written before a simul-frac stage?',
      answer: 'Which pumps belong to which well, the lowest ceiling in each group, and what rate those pumps can hold if one pump drops out.',
    },
  ],
  calculatorLinks: PUMP_LINKS,
  keywords: 'hp pumps seasoned horsepower gear plunger rod load fluid end fatigue ripple fleet spare',
};
