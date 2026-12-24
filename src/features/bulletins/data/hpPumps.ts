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
  readMinutes: 12,
  accent: '#065f46',
  accentSoft: '#d1fae5',
  presentation: 'manual',
  outcomes: [
    'Name the power end, the fluid end, and the path fluid takes into the pump.',
    'Say what a suction stroke and a discharge stroke each do.',
    'Stay clear of live iron and know which changes to report.',
  ],
  tldr: [
    'The power end turns engine rotation into plunger strokes. The fluid end uses those strokes to move slurry.',
    'Hydraulic horsepower is rate times pressure, divided by 40.8.',
    'A knock, a leak, a lost prime, or a falling rate is a call to the supervisor, not a repair you start on a live pump.',
  ],
  concepts: [
    'A frac pump is a positive-displacement pump. Each stroke moves a fixed volume if the valves seal.',
    'Suction hose feeds the pump. Discharge iron carries the high pressure.',
    'The data plate and the company procedure set the limits for the pump on location.',
    'People stay out of the exclusion zone while the iron is under pressure.',
    'A new hand reports readings. The pump operator and the supervisor decide the change.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'Stay out of the line of fire',
      body: 'Treat every discharge line as live during the test and while the stage is pumping. Follow the exclusion zone on the JSA.',
    },
    {
      tone: 'amber',
      title: 'Do not open a live pump',
      body: 'A fluid-end cover, a packing gland, or a valve cap stays closed until the pump is isolated and bled under the procedure.',
    },
  ],
  sections: [
    {
      id: 'hp-pumps-green-path',
      heading: 'Where the pump sits',
      blocks: [
        {
          type: 'p',
          text: 'Clean fluid leaves the frac tanks and enters the blender. The blender adds sand and chemicals, then sends slurry to the high-pressure pumps. Each pump raises the pressure. The discharge leaves through a check valve, joins the other pumps at the missile, and goes to the wellhead.',
        },
        { type: 'figure', figure: 'fluid-path' },
        {
          type: 'p',
          text: 'The low-pressure side ends at the pump suction. After the discharge valve, the iron is high pressure. A hose that is safe on the suction side is not a discharge line.',
        },
      ],
    },
    {
      id: 'hp-pumps-green-stroke',
      heading: 'What happens in one stroke',
      blocks: [
        {
          type: 'p',
          text: 'The engine and transmission turn the crank in the power end. The crank and connecting rod move a crosshead, and the crosshead drives the plunger. That is the whole job of the power end: turn rotation into a straight stroke.',
        },
        { type: 'figure', figure: 'pump-cutaway' },
        {
          type: 'p',
          text: 'On the suction stroke the plunger pulls back. Pressure in the fluid-end bore falls, the suction valve lifts, and slurry fills the bore. The discharge valve stays shut, so high-pressure fluid cannot run backward into the pump.',
        },
        {
          type: 'p',
          text: 'On the discharge stroke the plunger moves forward. The suction valve closes. When bore pressure rises above discharge pressure, the discharge valve opens and the slurry leaves the pump.',
        },
        {
          type: 'p',
          text: 'Packing seals the plunger where it enters the fluid end. A spacer, when the pump has one, keeps slurry and wash water off the power end. Oil in the power end lubricates the crank, rods, and crossheads. The oil pressure and temperature limits are the ones on the pump, not a number from another model.',
        },
      ],
    },
    {
      id: 'hp-pumps-green-job',
      heading: 'A stage, from your side of the pump',
      blocks: [
        {
          type: 'p',
          text: 'Before the job, the crew spots the pumps, connects suction hose and discharge iron, and walks the lines. You look for a hose that is kinked, a union that does not match, or a restraint that is missing, and you tell the supervisor. You do not start a repair on iron that may still be pressured.',
        },
        {
          type: 'p',
          text: 'Prime-up fills the pumps and lines with clean fluid and pushes air out. A pump that still has air in the fluid end will not make a steady rate. The pressure test then proves the iron and wellhead. You stay outside the exclusion zone until the test is over.',
        },
        {
          type: 'p',
          text: 'When the stage starts, pumps are brought on line under the treater’s call. Rate is raised in steps, not jumped to the design rate. During the stage you watch the pump you were assigned: suction hose, discharge pressure, and any new noise. If the treater calls for a rate change, the pump operator makes it.',
        },
        {
          type: 'p',
          text: 'If one pump has to come off line, the operator isolates it under the procedure. The other pumps may have to pick up rate or the treater may drop the stage rate. You do not walk up to the pump that just came off until the operator says it is safe.',
        },
        {
          type: 'p',
          text: 'At shutdown, rate comes down and the pumps stop in the order the procedure gives. Iron stays live until it is bled. Rig-down starts only after that.',
        },
        {
          type: 'p',
          text: 'A new hand does not set the kickout, choose the gear, or decide that a pump can stay on line. Those calls belong to the pump operator and the treater. Your job is to see the change, name it, and stay clear while they act.',
        },
        {
          type: 'p',
          text: 'If sand reaches the pumps before the fluid end is full of clean fluid, the first strokes can pack sand in the bore. That is one reason prime-up comes before the stage. If the prime looks dirty or the pump will not take fluid, say so before the pressure test starts.',
        },
      ],
    },
    {
      id: 'hp-pumps-green-watch',
      heading: 'What you watch, and who you tell',
      blocks: [
        {
          type: 'p',
          text: 'A healthy pump has a steady discharge pressure, a flooded suction hose, and a regular rhythm. The power-end oil pressure stays in the range marked for that pump.',
        },
        { type: 'figure', figure: 'pressure-traces' },
        {
          type: 'p',
          text: 'A knock that starts after the rate comes up can mean the suction is not filling the fluid end. A suction hose that jumps or flattens is the same problem seen from the hose. Call the pump number and what you see.',
        },
        {
          type: 'p',
          text: 'Slurry at the spacer, or a stream from the packing, is a leak. Report it. Do not tighten a gland on a pump that is still running unless the procedure and the operator assign that task.',
        },
        {
          type: 'p',
          text: 'Low oil pressure, high oil temperature, or a sudden loss of rate is a supervisor call. Write the reading and the unit. “The pump sounds bad” is not enough for the person who has to act.',
        },
        {
          type: 'p',
          text: 'A discharge leak is different from a packing leak. Discharge iron is at treating pressure. A weep at a flange or a valve cover is a pressure leak. Get people back and call it. Do not put a hand on the weep to find it.',
        },
        {
          type: 'p',
          text: 'After the stage, the pump may still be hot and the iron may still hold pressure. Wait for the operator to say the pump is safe before you help with a washdown. Water on a hot fluid end is the operator’s call, not a shortcut.',
        },
      ],
    },
    {
      id: 'hp-pumps-green-power',
      heading: 'Rate, pressure, and horsepower',
      blocks: [
        {
          type: 'p',
          text: 'The well sees hydraulic horsepower, not the horsepower painted on the engine. Hydraulic horsepower rises when rate rises or when pressure rises.',
        },
        {
          type: 'formula',
          expression: 'HHP = BPM × psi ÷ 40.8',
          variables: [
            { symbol: 'HHP', meaning: 'Hydraulic horsepower delivered to the fluid' },
            { symbol: 'BPM', meaning: 'Pump rate in barrels per minute' },
            { symbol: 'psi', meaning: 'Treating pressure at the pump discharge' },
          ],
        },
        {
          type: 'p',
          text: 'One pump at 7.4 barrels per minute and 8,600 psi is making 7.4 × 8,600 ÷ 40.8 = 1,560 hydraulic horsepower. The engine has to supply more than that, because the driveline uses some of the engine power.',
        },
        {
          type: 'p',
          text: 'The pump on location may be a triplex or a quintuplex, and the fleet may be diesel, dual-fuel, or electric. Those differences change how the pump is driven. They do not change the exclusion zone or the rule that the data plate wins.',
        },
        {
          type: 'p',
          text: 'A check valve on the discharge keeps the well from feeding back through a pump that has stopped. If that pump is isolated and the check is holding, the other pumps can keep the stage. If the check is leaking, pressure can still be present on the isolated pump. That is why bleed and isolation follow the procedure, not a glance at the gauge on the missile.',
        },
      ],
    },
    {
      id: 'hp-pumps-green-problems',
      heading: 'Three problems a new hand can recognize',
      blocks: [
        {
          type: 'p',
          text: 'Lost prime. The pump knocks, rate falls, and discharge pressure will not hold steady. Confirm by looking at the suction hose and asking the blender operator whether boost is low. The fix belongs to the pump operator: restore suction, then bring the pump back. You stay clear.',
        },
        {
          type: 'p',
          text: 'Packing leak. You see slurry or a spray at the back of the plunger. Confirm that the leak is at the packing and not at a discharge flange. Tell the operator. The pump comes off line and is bled before anyone adjusts packing.',
        },
        {
          type: 'p',
          text: 'Washed valve. Rate from that pump falls even though crank speed did not, and the discharge pressure trace may dip on a regular beat. Confirm with the operator, who can compare that pump with the others. The valve is changed only after the pump is isolated and bled.',
        },
        {
          type: 'p',
          text: 'Who to tell depends on the hazard. A person in the exclusion zone, a leak that is spraying, or a hose that has come loose is an immediate stop call to the supervisor and the pump operator. A reading that is drifting, such as oil pressure moving toward the edge of the marked range, is still a call, made before the pump is damaged. Do not wait for the end of the stage to mention it.',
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
      question: 'On the suction stroke, which valve is open?',
      answer: 'The suction valve opens to fill the bore. The discharge valve remains closed so the high-pressure side cannot flow back.',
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
      answer: 'Tell the pump operator and stay clear. The pump is isolated and bled before packing is adjusted, unless the procedure says otherwise.',
    },
    {
      question: 'The stage is in the pressure test. Where do you stand?',
      answer: 'Clear of the iron, outside the exclusion zone, until the supervisor releases the area.',
    },
  ],
  calculatorLinks: PUMP_LINKS,
  keywords: 'hp pumps green power end fluid end stroke suction discharge hhp packing knock exclusion',
};

export const HP_PUMPS_EXPERIENCED: FieldBulletin = {
  id: 'hp-pumps-experienced',
  section: 'hp-pumps',
  level: 'experienced',
  topic: 'hp-pumps',
  sectionLabel: 'HP Pumps',
  title: 'Running High-Pressure Pumps',
  subtitle: 'Suction, rod load, valves, and how to confirm a pump problem',
  readMinutes: 14,
  accent: '#065f46',
  accentSoft: '#d1fae5',
  presentation: 'manual',
  outcomes: [
    'Bring a pump on line and stage rate without starving the suction.',
    'Calculate rod load and name the limit that governs pressure.',
    'Separate a suction problem from a washed valve or a packing leak.',
  ],
  tldr: [
    'Rod load equals plunger area times treating pressure. The governing pressure is the lower of the rod-load limit and the fluid-end rating.',
    'A higher crank speed gives the fluid end less time to fill. Boost has to keep up.',
    'Confirm the symptom before the pump comes apart: suction, valve, packing, and oil pressure fail in different ways.',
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
      title: 'Isolate and bleed before a cover comes off',
      body: 'A fluid end can hold pressure after the pump stops. Bleed the pump under the procedure before a valve cover or packing gland is opened.',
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
          text: 'The fluid end fills only while the plunger is retracting and the suction valve is open. If suction pressure is too low, the bore does not fill. The next discharge stroke then starts with a void. That collapse is cavitation. It sounds like a knock, and it can pit the fluid end.',
        },
        {
          type: 'p',
          text: 'Blender boost is what keeps the suction manifold flooded. Long suction hose, a low tank, a collapsed hose, or a high sand rate all steal that boost. At a higher crank speed the fill time is shorter, so the same weak suction that was quiet at low rate can knock once the stage is up.',
        },
        {
          type: 'p',
          text: 'Confirm a suction problem before changing valves. Look at boost pressure, hose shape, and whether every pump on that manifold is knocking or only one. If every pump knocks together, the suction side is the first suspect. If one pump knocks and the others do not, look at that pump’s suction valve, plunger, or a restriction on its own suction.',
        },
      ],
    },
    {
      id: 'hp-pumps-experienced-run',
      heading: 'Prime, test, and bring pumps on line',
      blocks: [
        {
          type: 'p',
          text: 'Prime each pump until the fluid end is full and the discharge is free of air. A pump brought on line with air in the bore will hammer and may not take its share of the rate.',
        },
        {
          type: 'p',
          text: 'The pressure test is held at the procedure pressure, at or below the lowest-rated piece of iron, the tree, and the casing limit. Watch for a leak at a valve cover, a packing gland, or a discharge flange. A weep is bled before it is tightened.',
        },
        {
          type: 'p',
          text: 'Bring pumps on line one at a time, or in the order the treater calls. After each pump takes load, check suction, oil pressure, and whether that pump’s rate matches the others. Stage the rate up. A jump from idle to design rate is how a marginal suction becomes a knock.',
        },
        {
          type: 'p',
          text: 'To swap a pump mid-stage, the treater and the pump operator agree the plan first. The replacement pump is primed and brought on. The weak pump is unloaded and isolated. Rate on the remaining pumps is checked against rod load and the fluid-end limit before anyone asks them to carry the lost rate.',
        },
        {
          type: 'p',
          text: 'Shutdown follows the procedure: rate down, pumps off, iron bled. Do not open a discharge valve to “see if it is dead.” Use the bleeder the procedure names.',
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
          text: 'A 4.5 inch plunger has an area of 15.904 square inches. At 9,000 psi the rod load is 15.904 × 9,000 = 143,139 pounds. Compare that force with the power-end rating for the pump you are running.',
        },
        {
          type: 'p',
          text: 'Maximum pressure from rod load is the rod-load rating divided by plunger area. Then take the lower of that pressure and the fluid-end rating. A larger plunger makes more rate at the same crank speed and reaches the rod-load limit sooner.',
        },
        { type: 'figure', figure: 'rate-vs-speed' },
        {
          type: 'p',
          text: 'Rate also depends on volumetric efficiency. Worn valves or packing let fluid slip back, so the pump can turn at the planned speed and still deliver less rate than the displacement math.',
        },
      ],
    },
    {
      id: 'hp-pumps-experienced-failures',
      heading: 'Valves, seats, packing, and plungers',
      blocks: [
        {
          type: 'p',
          text: 'A suction valve that does not seal lets fluid fall back on the discharge stroke. A discharge valve that does not seal lets high-pressure fluid return on the suction stroke. Either one cuts rate and can show a regular dip on that pump’s pressure.',
        },
        { type: 'figure', figure: 'pressure-traces' },
        {
          type: 'p',
          text: 'Confirm a washed valve by comparing rate and pressure on that pump with a sister pump at the same crank speed. A hot valve cover or a washed seat is found after the pump is isolated and bled. The fix is the valve, the seat, or both, not a higher crank speed.',
        },
        {
          type: 'p',
          text: 'Packing that is too loose leaks. Packing that is too tight scores the plunger and runs hot. A scored plunger then cuts the new packing. Confirm with the leak, the plunger surface, and the temperature of the gland after shutdown. Replace packing and the plunger if the surface is cut.',
        },
        {
          type: 'p',
          text: 'A cracked fluid end is a shutdown, not a rate adjustment. Wash at a bore intersection grows under cyclic pressure. If you see a crack or a weep from the block itself, isolate the pump and follow the procedure.',
        },
      ],
    },
    {
      id: 'hp-pumps-experienced-walk',
      heading: 'Walk-through: one pump falls off during the sand stages',
      blocks: [
        {
          type: 'p',
          text: 'The stage is at design rate. One quintuplex starts knocking, and its contribution to the rate falls. Boost on the manifold is steady, and the other pumps are quiet. That pattern points at the knocking pump, not at the blender.',
        },
        {
          type: 'p',
          text: 'The operator unloads that pump and watches whether the knock stops when it is off load. If the knock was load-related and the suction valve cover is hot after isolation, the valve or seat is the suspect. The pump is bled, the valve is inspected, and the seat is checked for a wash cut.',
        },
        {
          type: 'p',
          text: 'While that pump is down, the treater decides whether the remaining pumps can hold the design rate inside their limits. If they cannot, stage rate comes down. The down pump returns only after it is primed and checked at low rate.',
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
          text: 'Confirm the gauge against a second reading if the pump has one, and check oil level when it is safe. The fix is the lubrication system, not a higher gear. If pressure will not recover, the pump comes off line.',
        },
        {
          type: 'p',
          text: 'Before the stage, write plunger size, fluid-end rating, and the governing pressure on the pump sheet. During the stage, compare treating pressure with that governing pressure, not with a remembered limit from another fluid end. After the stage, write any knock, leak, hot valve cover, or oil-pressure change. The next crew uses that note to decide which pump to inspect first.',
        },
        {
          type: 'p',
          text: 'Gear choice belongs with rate and pressure. If the engine is near the top of the gear and pressure is still climbing, the next move is a lower gear or a lower rate, called with the treater. Raising engine speed past the rated range is not a substitute for the gear the transmission actually has.',
        },
        {
          type: 'p',
          text: 'Volumetric efficiency is the share of the swept volume that actually leaves the pump. If the calculator displacement at the measured crank speed predicts 11.2 barrels per minute and the pump is delivering 10.4, efficiency has fallen. Find the slip before you raise speed to hide it.',
        },
        {
          type: 'p',
          text: 'During the pressure test, a pump that will not hold the test pressure with the discharge valve closed is telling you about its own valves or packing, not only about the iron. Isolate that pump and retest the line. Do not raise the test pressure to force a weak valve to seal.',
        },
        {
          type: 'p',
          text: 'When sand concentration climbs, watch suction and the fluid end together. Higher slurry density and viscosity make the suction side work harder, and a marginal boost that held on clean fluid can fail once sand is in the tub.',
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
        { label: 'Rod-load pressure', detail: '238,000 ÷ 15.904 = 14,965 psi.' },
        { label: 'Compare', detail: '12,100 is lower than 14,965, so the fluid end governs.' },
      ],
      answer: '12,100 psi, the fluid-end rating',
    },
    {
      id: 'hpp-e-rate',
      title: 'Rate at a stated crank speed',
      scenario: 'A five-plunger pump has a 4.5 inch bore and an 8 inch stroke. Crank speed is 180 rpm. Volumetric efficiency is 0.95. Find the rate.',
      formula: 'BPM = crank rpm × barrels per revolution × efficiency. Barrels per revolution = plungers × π × bore² × stroke ÷ 38,808.',
      steps: [
        { label: 'Displacement', detail: '5 × π × 4.5² × 8 ÷ 38,808 = 0.0656 bbl/rev.' },
        { label: 'Rate', detail: '180 × 0.0656 × 0.95 = 11.22 BPM.' },
      ],
      answer: 'About 11.2 BPM',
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
      question: 'One pump knocks and the others on the same manifold do not. What do you check first?',
      answer: 'That pump. A manifold-wide suction problem usually shows up on more than one pump.',
    },
    {
      question: 'Crank speed is on plan and rate is low. What does that suggest?',
      answer: 'Volumetric efficiency has fallen. Fluid is slipping past valves or packing.',
    },
    {
      question: 'When may a valve cover be opened?',
      answer: 'After the pump is isolated and bled under the procedure.',
    },
  ],
  calculatorLinks: PUMP_LINKS,
  keywords: 'hp pumps experienced rod load suction cavitation valve packing efficiency crank speed',
};

export const HP_PUMPS_SEASONED: FieldBulletin = {
  id: 'hp-pumps-seasoned',
  section: 'hp-pumps',
  level: 'seasoned',
  topic: 'hp-pumps',
  sectionLabel: 'HP Pumps',
  title: 'Pump Horsepower, Gears, and Plunger Tradeoffs',
  subtitle: 'Limits, fleet decisions, failure analysis, and coaching the crew',
  readMinutes: 15,
  accent: '#065f46',
  accentSoft: '#d1fae5',
  presentation: 'manual',
  outcomes: [
    'Separate a horsepower limit from a rod-load or fluid-end limit.',
    'Choose a gear that leaves room to trim rate.',
    'Read a pump failure back to the decision that caused it, and coach the next crew.',
  ],
  tldr: [
    'At fixed hydraulic horsepower, rate and pressure trade against each other. The pump still cannot pass its rod-load or fluid-end ceiling.',
    'A larger plunger raises rate and rod load together. Gear choice has to leave trim for a pressure change.',
    'Fluid-end life is a fatigue and wash problem. Hours, sand, and running near the limit all count.',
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
      body: 'Rod load, fluid-end pressure, and iron rating are ceilings. The kickout and the procedure stay at or below the lowest ceiling.',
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
          text: 'On the figure, the curve is 1,800 hydraulic horsepower. That horsepower is an example for the chart, not a rating for the fleet. The dashed line is the governing pressure for a 4.5 inch plunger on the quintuplex fluid end in the Rod Load checker.',
        },
        {
          type: 'p',
          text: 'If the well needs more pressure than that ceiling, the pump cannot give it, no matter how much horsepower is parked on location. If the well needs more rate than horsepower can support at the current pressure, the fleet is horsepower-limited. Those are different calls. One needs a different plunger, fluid end, or pressure plan. The other needs more pumps or a lower rate.',
        },
        {
          type: 'formula',
          expression: 'HHP = BPM × psi ÷ 40.8',
          variables: [
            { symbol: 'BPM', meaning: 'Rate' },
            { symbol: 'psi', meaning: 'Pressure' },
            { symbol: '40.8', meaning: 'App constant that converts BPM and psi to hydraulic horsepower' },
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
        {
          type: 'p',
          text: 'Start the stage in a gear that still has a gear above and a gear below. If the well pressures up, the operator can drop a gear instead of lugging the engine. If the well breaks down and pressure falls, there is still a gear left for rate. A pump that starts on the top gear has no trim when the treating pressure changes.',
        },
        {
          type: 'p',
          text: 'An engine near its rated speed can make its rated horsepower. An engine that has lugged is no longer making that horsepower, and pump rate falls with crank speed. The correction is the gear and the rate, not a demand that the engine pull past its lug point.',
        },
        {
          type: 'p',
          text: 'Electric and dual-fuel fleets still have to deliver hydraulic horsepower at the wellhead. The driver changes. The fluid-end rating and the rod-load rating do not rise because the fuel changed.',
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
          type: 'p',
          text: 'Use the larger plunger when the well needs rate and the pressure will stay inside the rod-load limit of that plunger. Stay with the smaller plunger when the treating pressure would put the larger plunger over the power-end rating. Check both plungers in the Rod Load checker before the fluid end is changed.',
        },
        { type: 'figure', figure: 'flow-ripple' },
        {
          type: 'p',
          text: 'A triplex and a quintuplex do not deliver the same discharge ripple. With ideal valves and the rod ratio stated on the figure, five plungers keep the combined flow closer to the average. That matters to iron vibration and to how steady the rate looks, but it does not raise a pressure rating.',
        },
      ],
    },
    {
      id: 'hp-pumps-seasoned-life',
      heading: 'Fluid-end life and failure analysis',
      blocks: [
        {
          type: 'p',
          text: 'A fluid end sees a pressure cycle on every stroke. Fatigue cracks start at bore intersections and grow with cycles, not only with the highest pressure of the day. A pad that pumps many hours puts more cycles on the block than a short job at the same pressure.',
        },
        {
          type: 'p',
          text: 'Wash is the other life limit. Sand, a leaking valve, or packing that has scored the plunger cuts metal where velocity is high. A washed seat then leaks, efficiency falls, and the crew raises speed to hold rate. That speed increase adds cycles and can add cavitation if suction was already tight.',
        },
        {
          type: 'p',
          text: 'Failure analysis starts with the part, not with the story. A washed discharge seat, a cracked bore, and a scored plunger are three different failures. Record pressure, rate, sand concentration, hours, and which valve failed. The next fluid end should not go back on the same pump until the cause is named.',
        },
        {
          type: 'p',
          text: 'Inspection interval follows duty. A pump that ran near its pressure limit for a long stage gets looked at sooner than a pump that loafed. The rating itself does not change because the inspection was skipped.',
        },
      ],
    },
    {
      id: 'hp-pumps-seasoned-fleet',
      heading: 'Fleet decisions on a multi-well pad',
      blocks: [
        {
          type: 'p',
          text: 'On a zipper pad, pumps may stay on one well while the other well is worked. On a simul-frac pad, the fleet is split and both wells are live. Write which pumps belong to which well before the stage. A rate change on one well must not silently overload the pumps left on that well.',
        },
        {
          type: 'p',
          text: 'Spare pumps are part of the rate plan. If the design rate needs every pump at a high crank speed, there is no spare when one pump washes a valve. A plan that holds design rate with one pump down is a different plan from a plan that needs every pump.',
        },
        {
          type: 'p',
          text: 'Coach the crew on the limit that is closest. If rod load is the close limit, pressure spikes matter more than a small rate miss. If suction is the close limit, crank speed matters more than another tenth of a barrel. Tell them which reading to call first.',
        },
      ],
    },
    {
      id: 'hp-pumps-seasoned-case',
      heading: 'Failure walk-through: rate held, then the fluid end cracked',
      blocks: [
        {
          type: 'p',
          text: 'A quintuplex held design rate for most of the stage. Late, one discharge valve washed, efficiency fell, and the operator raised crank speed to hold rate. Suction boost was already modest. The pump began to knock. The stage finished. After shutdown, a weep showed at a fluid-end bore.',
        },
        {
          type: 'p',
          text: 'The washed valve explains the lost efficiency. The speed increase explains the knock, because fill time got shorter while boost did not rise. The crack is a separate finding: the block had already taken the cycles, and the late high-speed running added more. Replacing only the valve and sending the same fluid end back out ignores the crack.',
        },
        {
          type: 'p',
          text: 'The coaching point is the order of decisions. When efficiency falls, take the pump off and inspect the valve. Do not buy the rate back with crank speed until suction margin is confirmed. After the job, the cracked block comes out of service. The valve failure and the crack are both written up.',
        },
        {
          type: 'p',
          text: 'Pressure-signature reading is a comparison, not a diagnosis by itself. A normal trace holds a band. A suction loss wanders and falls. A washed valve repeats a dip with the crank. Confirm with rate, temperature, and which pumps share the symptom. Then open the pump only after it is isolated and bled.',
        },
        {
          type: 'p',
          text: 'When you coach a new operator, have them name the governing limit before the stage, not after a spike. Ask which pump they would drop first if suction fell, and what reading would make them stop rather than add speed. A crew that can answer those two questions is ready to run the pumps. A crew that only knows the design rate is not.',
        },
        {
          type: 'p',
          text: 'Fleet horsepower is the sum of the pumps that are actually on line. A pump that is turning but slipping fluid is not delivering its share. Count delivered rate, not the number of engines running, when you decide whether the fleet can hold the design.',
        },
        {
          type: 'p',
          text: 'A pressure spike during a valve wash is not a reason to raise the kickout. The kickout stays at the procedure setting, at or below the lowest rating. If the spike is real, the pump or the well has changed. Find which one before the next stage.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'hpp-s-trade',
      title: 'Same horsepower, two operating points',
      scenario: 'A pump can deliver 1,800 HHP. Find the rate at 9,000 psi, and the pressure at 6.0 BPM.',
      formula: 'BPM = HHP × 40.8 ÷ psi. psi = HHP × 40.8 ÷ BPM.',
      steps: [
        { label: 'Rate at 9,000 psi', detail: '1,800 × 40.8 ÷ 9,000 = 8.16 BPM.' },
        { label: 'Pressure at 6.0 BPM', detail: '1,800 × 40.8 ÷ 6.0 = 12,240 psi.' },
      ],
      answer: '8.16 BPM at 9,000 psi, or 12,240 psi at 6.0 BPM',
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
  ],
  troubleshooting: [
    {
      see: 'Pressure rises and the engine lugs. Rate falls.',
      cause: 'The gear is too high for the pressure, or the well is taking less rate than the plan.',
      action: 'Drop a gear or drop rate. Do not hold a lugged engine on the well.',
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
      question: 'Efficiency falls after a valve washes. Why is raising crank speed a poor first move?',
      answer: 'Higher speed shortens fill time. If suction margin is thin, the pump can cavitate. Inspect the valve first.',
    },
    {
      question: 'What should be written before a simul-frac stage?',
      answer: 'Which pumps belong to which well, and what rate those pumps can hold if one pump drops out.',
    },
  ],
  calculatorLinks: PUMP_LINKS,
  keywords: 'hp pumps seasoned horsepower gear plunger rod load fluid end fatigue ripple fleet',
};
