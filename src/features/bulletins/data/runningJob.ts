import type { FieldBulletin } from '../types';

const JOB = '#1f2937';
const JOB_SOFT = '#e5e7eb';

const JOB_LINKS = [
  { label: 'Open HP calculators', tab: 'hp' as const },
  { label: 'Open Wellbore calculators', tab: 'wellbore' as const },
];

export const RUNNING_JOB_GREEN: FieldBulletin = {
  id: 'running-job-green',
  section: 'running-job',
  level: 'green',
  topic: 'running-job',
  sectionLabel: 'Running Job',
  title: 'Running the Job for New Hands',
  subtitle: 'The order of the job, the pressure test, and when to stop and call',
  readMinutes: 14,
  accent: JOB,
  accentSoft: JOB_SOFT,
  presentation: 'manual',
  outcomes: [
    'Put rig-up, flush, pressure test, pumping, flush, and rig-down in order.',
    'Stay out of the exclusion zone during the pressure test and during pumping.',
    'Call a leak, a kickout, a fast pressure climb, or a gauge that is not at zero.',
  ],
  tldr: [
    'A frac job follows a set order: rig up, prime and flush, pressure test, pump, flush, rig down.',
    'During the pressure test, stay out of the exclusion zone. Finding a leak on the test beats finding it after sand is in the line.',
    'A fast pressure climb or a kicked-out pump means leave the iron and notify the supervisor. Do not reset a kickout on your own.',
  ],
  concepts: [
    'The job does not start with the pumps. It starts with a walked line and a known valve lineup.',
    'Prime and flush fill the pumps and lines and push air and leftover sand out.',
    'The pressure test proves the iron and wellhead before the stage.',
    'A kickout shuts a pump down at a set pressure. A pop-off opens and relieves pressure.',
    'Rig-down starts only after the lines are bled to zero and the supervisor releases the iron.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'Stay out during the pressure test',
      body: 'The pressure test is when weak iron shows itself. Follow the exclusion zone until the test is over and the supervisor says the line is clear.',
    },
    {
      tone: 'amber',
      title: 'Do not change a kickout or a pop-off',
      body: 'Those settings protect the weakest piece of iron, casing, or tree. Only the job procedure and the supervisor change them.',
    },
  ],
  sections: [
    {
      id: 'rj-green-order',
      heading: 'The order of a frac stage',
      blocks: [
        {
          type: 'p',
          text: 'A frac stage has an order. Skipping a step hides a problem until the pumps are already loaded. First the crew spots equipment. Then they connect iron and hoses. Iron means the metal pipes. Then they walk the lines.',
        },
        {
          type: 'p',
          text: 'Look for missing restraints. Look for mismatched unions. Look for a valve in the wrong position. Those problems get fixed before anyone pumps. A new hand who sees one of those problems calls it. Do not leave it for the pressure test to find if you can see it now.',
        },
        {
          type: 'p',
          text: 'Prime and flush comes next. Prime means fill the pumps and lines. The fill uses clean fluid. Air and leftover sand are pushed out. Dirty lines can plug perforations. Dirty lines can also wash a valve. Perforations are the holes in the casing that let fluid reach the rock.',
        },
        {
          type: 'p',
          text: 'The flush is not finished because fluid showed up at the far end. It is finished when the returns and the procedure say the lines are clean. Returns are the fluid that comes back out.',
        },
        {
          type: 'p',
          text: 'The pressure test comes after the lines are full. It comes before the stage. The test proves the surface iron and the wellhead can hold the planned pressure. The test value comes from the job procedure. It stays at or below the lowest-rated piece in the system. That includes casing and tree limits. A new hand does not pick the test pressure.',
        },
        {
          type: 'table',
          table: {
            caption: 'Job order a new hand should be able to say',
            headers: ['Step', 'What it is for', 'What you do'],
            rows: [
              ['Rig up', 'Connect and walk the iron', 'Call a missing restraint or a bad union'],
              ['Prime and flush', 'Fill lines and clear air and sand', 'Stay clear of the returns path'],
              ['Pressure test', 'Prove the iron before the stage', 'Stay out of the exclusion zone'],
              ['Pump the stage', 'Place the fluid and sand', 'Call a fast pressure climb'],
              ['Flush', 'Push the last slurry to the perforations', 'Do not leave early'],
              ['Rig down', 'Take iron apart after zero pressure', 'Confirm the gauge is at zero'],
            ],
          },
        },
      ],
    },
    {
      id: 'rj-green-test',
      heading: 'What the pressure test is proving',
      blocks: [
        {
          type: 'p',
          text: 'During the test, the line is brought to the test pressure and held. People stay out of the exclusion zone. The exclusion zone is the keep-out area around live iron. A union that weeps is a failed test. A hose that moves is a failed test. A gauge that will not hold is a failed test.',
        },
        {
          type: 'p',
          text: 'The line is bled before anyone touches a union. Bleed means let the pressure out. A weep caught on the test is easier to repair than a weep found with sand already pumping.',
        },
        { type: 'figure', figure: 'job-test-hold' },
        {
          type: 'p',
          text: 'The chart is a teaching picture, not a recorded job. One trace holds at 8,600 psi. The other drops to 7,900 psi by the eighth minute. A falling gauge during the hold is not a pass. Call it. Do not ask the pump operator to bump the pressure back up and call the test good.',
        },
        {
          type: 'p',
          text: 'The 8,600 psi value is the casing ceiling from the experienced-hand example. It is used here so the chart has a real ceiling. Your job procedure may set a lower test pressure. The chart does not authorize 8,600 psi on a well whose procedure names a lower number.',
        },
      ],
    },
    {
      id: 'rj-green-pumping',
      heading: 'What to watch while the stage is pumping',
      blocks: [
        {
          type: 'p',
          text: 'During pumping, the numbers that matter are rate, pressure, and density. Rate is how fast fluid is pumped. Density is how heavy the slurry is. Slurry is fluid mixed with sand. A new hand does not have to interpret the whole chart. You do have to call a sudden change.',
        },
        {
          type: 'p',
          text: 'A sudden pressure climb with falling rate is a screen-out until proven otherwise. A screen-out means sand has packed the well so fluid cannot go in. Leave the iron and tell the supervisor. Do not chase rate into a rising pressure.',
        },
        {
          type: 'p',
          text: 'A kickout is an automatic pump shutdown at a set pressure. When the kickout stops a pump and the treating gauge is still high, leave the area and report it. Do not reset the kickout. Do not ask anyone to raise the setting so the stage can continue.',
        },
        {
          type: 'p',
          text: 'A pop-off is a relief valve that opens at a set pressure. If a pop-off opens, stay clear of the discharge and call it. Do not stand in the path of the relief.',
        },
        {
          type: 'p',
          text: 'Watch the iron as well as the gauges. A moving joint is a stop-and-call item. A loose restraint is a stop-and-call item. A leak at a union is a stop-and-call item. Stay out of the line of fire of a pressurized connection. The exclusion zone does not end when the test ends. It stays in force while the line is pressurized.',
        },
        {
          type: 'p',
          text: 'Some pumps are diesel and some are electric. A diesel pump changes rate with engine throttle and gear. An electric pump motor stays at 1,800 rpm. On that electric pump, rate changes by shifting the transmission. A new hand does not choose the gear. You do call a pump that drops offline. You do call a shift that does not take. You do call a power alarm on an electric unit.',
        },
        {
          type: 'callout',
          tone: 'red',
          title: 'A fast pressure climb is a call, not a wait',
          body: 'If treating pressure jumps and rate falls, call the supervisor immediately. Do not wait to see if it settles. Do not walk up to the wellhead to look.',
        },
      ],
    },
    {
      id: 'rj-green-flush',
      heading: 'Flush, shut-in, and the end of the stage',
      blocks: [
        {
          type: 'p',
          text: 'After the sand is pumped, the flush pushes the last slurry to the perforations. The flush volume comes from the procedure. A new hand does not shorten the flush because the tanks look low. Waiting for the next crew is not a reason to cut it short either. Sand left in the casing is a problem for the next stage and for the well.',
        },
        {
          type: 'p',
          text: 'When the flush ends, the well is shut in or handed to the next operation. The procedure directs which one. Do not open a bleeder or a wellhead valve because the pumps stopped. Shut-in pressure is information. Bleeding it off without an order throws that information away. It can also move fluid in the well.',
        },
        {
          type: 'p',
          text: 'If the job used nitrogen, CO2, or foam, the well may still be energized after the pumps stop. Energized means the well still holds extra pressure from that gas. Flowback waits for rigid iron, the choke, and the exclusion zone. Rubber hose is not the flowback path. That rule is covered in the nitrogen and foam handbook. On this job, your part is to stay clear until the supervisor says the returns path is ready.',
        },
      ],
    },
    {
      id: 'rj-green-rigdown',
      heading: 'Bleed to zero before iron comes apart',
      blocks: [
        {
          type: 'p',
          text: 'Rig-down starts only after lines are bled to zero. The supervisor must also release the iron. A gauge that still shows pressure means the line is not ready to break. Open the bleeder only if that is your assigned job. Watch the gauge fall. If pressure stays, stop and call. A check valve can trap pressure past a bleeder that looks open.',
        },
        {
          type: 'p',
          text: 'The bleed-off sits between the main-line check and the wellhead. The pump discharge check is before the missile. The missile is the pipe hub that gathers the pump lines. The relief valve is upstream of the main-line check. The main-line check is near the wellhead. Those positions matter when someone asks which gauge should fall. A new hand does not rearrange that lineup. You do call a gauge that does not fall when the bleeder is opened.',
        },
        {
          type: 'p',
          text: 'Do not hammer a live union. Do not loosen a fitting to see if it bleeds. If the gauge still shows 200 psi, the joint stays together. Zero means zero on the gauge that the procedure names. It is confirmed. It is not a guess from the sound of the line.',
        },
      ],
    },
    {
      id: 'rj-green-location',
      heading: 'Where you stand and what you call',
      blocks: [
        {
          type: 'p',
          text: 'Frac tanks on this location are square-cornered 500 barrel trailers. Chemical tanks and acid tanks are round. Know which tanks feed the blender. Then you will not send a fluid question to the wrong tank. A tank strap is the measured fluid height in a tank. Use tank straps when someone asks how much fluid is on hand.',
        },
        {
          type: 'p',
          text: 'During the job, stay on the path the JSA names. Do not cut through the iron to save steps.',
        },
        {
          type: 'p',
          text: 'Radio calls from a new hand are short and specific. Name what you see, where you see it, and the gauge reading if you can read it safely. “Union weeping on the test, north line” is useful. “Something looks wrong” is not enough. If you cannot read a gauge without entering the exclusion zone, do not enter. Call the person who is assigned to that gauge.',
        },
        {
          type: 'list',
          items: [
            'Call a leak, a moving joint, or a missing restraint as soon as you see it.',
            'Keep outside the exclusion zone for the test and for the whole pressurized stage.',
            'Do not reset a kickout or change a pop-off setting.',
            'Do not break iron until the gauge is confirmed at zero.',
          ],
        },
      ],
    },
    {
      id: 'rj-green-roles',
      heading: 'Who does what during the stage',
      blocks: [
        {
          type: 'p',
          text: 'The pump operator watches the pumps, the kickouts, and the treating pressure. The blender operator watches rate, density, and the fluid leaving the tub. The treater watches the chart against the job design. The job design is the plan for rate, volume, and sand. A new hand is often assigned a gauge, a tank strap, or a walk of the iron. Stay on that assignment. Do not leave a gauge unwatched to help with a task you were not given.',
        },
        {
          type: 'p',
          text: 'If your assignment is a tank strap, read it the way the chemical handbook teaches. Report the strap with the tank number. Frac-tank trailers are square-cornered. Do not climb a trailer to read a hatch during the stage unless that climb is your assigned and protected task. A strap called from the ground is better than a fall from a trailer.',
        },
        {
          type: 'p',
          text: 'If your assignment is the iron walk, walk the path you were given. Come back with what you saw. Look for weeps, moving joints, missing restraints, and hoses that are rubbing. Do not tighten a fitting on a pressurized line. Report the location by the joint or the pump number. Then the person who can bleed the line can find it.',
        },
        {
          type: 'p',
          text: 'Shift change during a stage needs a spoken handoff. Say the current rate. Say the current pressure. Say whether sand is in the well. Say any leak or alarm that is still open. The next person cannot see what you saw an hour ago. A handoff that only says the job is running fine hides a kickout that was reset. It also hides a gauge that was drifting.',
        },
        {
          type: 'p',
          text: 'Weather and night work change what you can see. They do not change the rules. A leak is harder to see in the dark. Use the light the JSA allows. Do not shine a light into a driver’s eyes on the lease road. Ice on iron makes footing poor. Do not step on frosted or icy iron to get a closer look at a weep.',
        },
        {
          type: 'p',
          text: 'Before the pressure test, the walk includes the wellhead. It includes the missile if one is on location. It includes the lines back to the pumps. You are looking for obvious problems. A hammer union that is not made up is one. A restraint that is missing is one. A hose that is kinked is one. A bleeder that is closed when the procedure says it should be open is one. Report each one. The test is not the first time those items should be noticed.',
        },
        {
          type: 'p',
          text: 'During the flush before the test, stay clear of the returns. The first fluid out of a line can carry air, sand, and whatever was left from the last job. Do not stand over an open-ended line to watch the returns. The person assigned to watch returns does that from the place the JSA names.',
        },
        {
          type: 'p',
          text: 'If the job is delayed after the iron is made up, the line may still be pressurized. It may still hold fluid. Do not assume a quiet location is a dead line. Ask whether the line has been bled before you walk into an area that was an exclusion zone an hour earlier. A quiet gauge is the check. The quiet sound of the location is not the check.',
        },
      ],
    },
    {
      id: 'rj-green-limits',
      heading: 'Limits a new hand does not cross',
      blocks: [
        {
          type: 'p',
          text: 'You do not set the test pressure, the kickout, or the pop-off. You do not decide that a failed test is close enough. You do not start rig-down because the stage volume is finished. Those decisions belong to the supervisor and the procedure.',
        },
        {
          type: 'p',
          text: 'Company procedure controls the exclusion zone, the radio order, and who may bleed a line. This handbook gives the order of the job and the stop-and-call points. It does not replace the SOP or the JSA. If an instruction on the radio disagrees with the procedure, stop and ask before you act.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'rj-g-order',
      title: 'Put the job steps in order',
      scenario: 'A new hand is asked what comes first: pressure test, flush the lines, or pump the stage.',
      formula: 'Prime and flush, then pressure test, then pump.',
      steps: [
        { label: 'Flush first', detail: 'Fill and clean the lines before the test, or the test can hide a problem.' },
        { label: 'Test before the stage', detail: 'The stage starts only after the test holds and the supervisor clears the pumps.' },
      ],
      answer: 'Flush, then pressure test, then pump the stage',
    },
    {
      id: 'rj-g-kickout',
      title: 'What a kickout trip means',
      scenario: 'During a stage, a pump shuts down on its kickout while treating pressure stays high. What do you do?',
      formula: 'Get clear, tell the supervisor, and do not reset the kickout until the procedure allows it.',
      steps: [
        { label: 'Clear the area', detail: 'A kickout means pressure reached the shutdown setting. Stay out of the line of fire.' },
        { label: 'Report', detail: 'Tell the pump operator or supervisor. Do not raise the setting to keep pumping.' },
      ],
      answer: 'Clear the area and report the kickout. Do not raise the setting.',
    },
    {
      id: 'rj-g-bleed',
      title: 'Bleed before rig-down',
      scenario: 'The stage is over and a joint needs to come apart. The gauge still shows 200 psi. What has to happen first?',
      formula: 'Bleed off and confirm zero before breaking iron.',
      steps: [
        { label: 'Bleed', detail: 'Open the bleeder and watch the gauge fall.' },
        { label: 'Confirm', detail: 'If pressure stays, stop and call the supervisor. Do not hammer a live union.' },
      ],
      answer: 'Zero pressure, confirmed, before rig-down',
    },
    {
      id: 'rj-g-test-fall',
      title: 'The test gauge falls during the hold',
      scenario: 'The pressure test reached 8,600 psi. Five minutes later the gauge reads 8,100 psi and is still falling. What do you do?',
      formula: 'A falling gauge during the hold is a failed test.',
      steps: [
        { label: 'Read the trend', detail: 'The gauge is not holding. This is not a pass.' },
        { label: 'Stay clear', detail: 'Remain outside the exclusion zone and call the supervisor.' },
        { label: 'Do not bump', detail: 'Do not ask for more pressure to hide the fall. The line is bled before anyone looks for the leak.' },
      ],
      answer: 'Call the failed test and stay clear. Do not bump the pressure back up.',
    },
  ],
  troubleshooting: [
    {
      see: 'A union weeps during the pressure test',
      cause: 'Loose iron, a cut seal, or a mismatched half',
      action: 'Stay clear. The line is bled before anyone hammers a union.',
    },
    {
      see: 'Treating pressure jumps and rate falls',
      cause: 'Possible screen-out or packed perforations',
      action: 'Notify the supervisor. Do not raise rate against a climbing gauge.',
    },
    {
      see: 'Someone starts rig-down while a gauge still shows pressure',
      cause: 'The line was not bled, or a check valve trapped pressure',
      action: 'Stop the work. Bleed and confirm zero before iron is broken.',
    },
    {
      see: 'The test gauge falls during the hold',
      cause: 'A leak, an open path, or a check that is passing',
      action: 'Call the failed test. Do not bump the pressure and continue.',
    },
  ],
  selfCheck: [
    {
      question: 'What comes first: the pressure test or the flush of the lines?',
      answer: 'The flush. Fill and clean the lines first.',
    },
    {
      question: 'Where do you stand during the pressure test?',
      answer: 'Outside the exclusion zone, until the supervisor says the line is clear.',
    },
    {
      question: 'A pump kicks out. May you raise the kickout setting?',
      answer: 'No. Get clear and report it. Only the procedure and the supervisor change that setting.',
    },
    {
      question: 'The gauge still shows 200 psi. May the joint come apart?',
      answer: 'No. Bleed and confirm zero first.',
    },
    {
      question: 'Treating pressure jumps and rate falls. What do you do?',
      answer: 'Step back from the iron and report the climb. Do not raise rate.',
    },
    {
      question: 'The test gauge falls during the hold. Is the test a pass?',
      answer: 'No. Call the failed test and do not bump the pressure back up.',
    },
  ],
  calculatorLinks: JOB_LINKS,
  keywords: 'running job green hat rig up flush pressure test kickout pop-off screenout rig down',
};

export const RUNNING_JOB_EXPERIENCED: FieldBulletin = {
  id: 'running-job-experienced',
  section: 'running-job',
  level: 'experienced',
  topic: 'running-job',
  sectionLabel: 'Running Job',
  title: 'Executing the Frac Job',
  subtitle: 'Pre-job checks, the pressure ceiling, flush volume, and horsepower before the stage',
  readMinutes: 14,
  accent: JOB,
  accentSoft: JOB_SOFT,
  presentation: 'manual',
  outcomes: [
    'Set the pressure ceiling from the lowest-rated component and keep test and relief settings under it.',
    'Calculate flush volume from casing capacity and surface iron.',
    'Check hydraulic horsepower against the pumps on location before the stage starts.',
  ],
  tldr: [
    'Walk the iron, confirm valve positions, and flush until returns are clean before the pressure test.',
    'Test pressure, kickouts, and pop-offs stay under the lowest rating on the procedure. The job procedure sets the numbers.',
    'A screen-out is a shutdown event. Stop sand and follow the shutdown. Do not keep pumping into a packed well.',
  ],
  concepts: [
    'The lowest rating among iron, wellhead, casing, and tree is the ceiling.',
    'Flush volume is casing capacity plus surface iron, unless the procedure says otherwise.',
    'HHP equals rate times pressure divided by 40.8.',
    'A failed pressure test is bled and repaired before the stage.',
    'The post-job review starts from the chart, not from memory.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'Test and relief settings stay under the ceiling',
      body: 'Pressure test, kickout, and pop-off values stay under the lowest rating, including casing and tree limits. The job procedure sets the actual numbers.',
    },
    {
      tone: 'amber',
      title: 'Pickle and acid returns are live acid',
      body: 'If the job includes a pickle or an acid spearhead, treat returns as live acid. Follow the SDS, the PPE, and the flush plan.',
    },
  ],
  sections: [
    {
      id: 'rj-exp-prejob',
      heading: 'Pre-job checks before the safety meeting ends',
      blocks: [
        {
          type: 'p',
          text: 'Confirm the procedure, the fluid, the sand, and the chemicals on location match the job design. Check radios, gauges, and the data van. A gauge that disagrees with the van is not ignored because the stage is about to start. Walk the iron. Confirm valve positions, restraints, and union matches. A closed valve on the treating path is a stop.',
        },
        {
          type: 'p',
          text: 'Frac tanks are square-cornered 500 barrel trailers. Confirm the tank straps against the trailers that are actually on location. Chemical tanks are round. A chemical that is not on location cannot be promised to the stage. Write the shortage down and tell the supervisor before the pumps are primed.',
        },
        {
          type: 'p',
          text: 'Confirm the pressure ceiling from the procedure: the lowest rating among the treating line, the wellhead, the casing, and the tree. If the procedure is silent on one of those ratings, stop and get the missing rating. Do not assume the iron rating is the ceiling.',
        },
      ],
    },
    {
      id: 'rj-exp-ceiling',
      heading: 'The lowest rating is the ceiling',
      blocks: [
        {
          type: 'p',
          text: 'Test pressure, kickout settings, and pop-off settings all stay at or below the lowest-rated component. The procedure may set them lower. It may not set them higher. If the treating line is rated 9,200 psi, the wellhead 10,000 psi, and the casing 8,600 psi, the ceiling is 8,600 psi. A test at 9,000 psi would be above the casing limit even though the iron could hold it.',
        },
        {
          type: 'table',
          table: {
            caption: 'Example ratings and the ceiling they produce',
            headers: ['Component', 'Rating, psi', 'What it means'],
            rows: [
              ['Treating line', '9,200', 'Not the ceiling if casing is lower'],
              ['Wellhead', '10,000', 'Not the ceiling if casing is lower'],
              ['Casing', '8,600', 'This is the ceiling in the example'],
              ['Procedure test', 'At or below 8,600', 'The procedure may choose a lower test'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Kickout and pop-off are different devices. The kickout shuts the pump down. The pop-off opens and relieves. Both settings come from the procedure and stay under the ceiling. Do not raise either setting during the stage to finish a volume.',
        },
      ],
    },
    {
      id: 'rj-exp-flush-test',
      heading: 'Prime, flush, and the pressure test',
      blocks: [
        {
          type: 'p',
          text: 'Prime the pumps and flush the lines until returns are clean. Watch for air, leftover sand, and a valve that was left closed. Then bring the system to the test pressure in the procedure and hold it. Watch the gauge and the iron. If pressure will not hold, bleed the line, find why, and test again. A failed hold means the stage waits.',
        },
        {
          type: 'p',
          text: 'A weep, a valve left open, or a check that is passing can all make a test fail. Those causes look alike on the gauge: the pressure falls. Separate them after the line is bled. Do not send someone to a pressurized union to see which cause it is.',
        },
        {
          type: 'p',
          text: 'Record the test pressure, the hold time, and the result. A test that was bumped back up after a fall is not a clean hold. Write what the gauge actually did.',
        },
      ],
    },
    {
      id: 'rj-exp-hhp',
      heading: 'Horsepower before the stage',
      blocks: [
        {
          type: 'p',
          text: 'Before the stage, check that the pumps on location can make the planned rate at the planned pressure. Hydraulic horsepower equals barrels per minute times psi, divided by 40.8. Compare that requirement with the horsepower the crew actually has available, including pumps that are down.',
        },
        { type: 'figure', figure: 'job-hhp-rate' },
        {
          type: 'p',
          text: 'The chart is 8,900 psi. At 78 BPM the requirement is about 17,015 HHP. If available horsepower is short, the stage plan has to change before pumping. Do not start and hope a down pump comes back.',
        },
        {
          type: 'formula',
          expression: 'HHP = BPM × psi ÷ 40.8',
          variables: [
            { symbol: 'BPM', meaning: 'Planned pump rate in barrels per minute' },
            { symbol: 'psi', meaning: 'Planned treating pressure' },
          ],
        },
        {
          type: 'table',
          table: {
            caption: 'Horsepower at 8,900 psi for three planned rates',
            headers: ['Rate, BPM', 'Pressure, psi', 'HHP'],
            rows: [
              ['60', '8,900', '13,088'],
              ['78', '8,900', '17,015'],
              ['90', '8,900', '19,632'],
            ],
          },
        },
        {
          type: 'p',
          text: 'On a mixed fleet, count diesel and electric pumps separately. A diesel pump can trim rate with throttle inside a gear. The transmission rated input is 1,900 rpm, and diesel units are seen running up to about 1,950 rpm. An electric pump motor stays at 1,800 rpm. Its rate steps come from gear changes. The gear rates are the High-Rate Gear Optimizer rates.',
        },
        {
          type: 'p',
          text: 'One electric motor is rated 3,000 hp. It has no parasitic loss, so available hydraulic horsepower is 3,000 HHP. Gear 6 is 9.2 BPM, and 3,000 × 40.8 ÷ 9.2 = 13,304 psi from horsepower. If the fluid end is rated lower, the fluid end governs.',
        },
        {
          type: 'p',
          text: 'A diesel pump loses 15 percent before the fluid end. The dyno chart runs to 1,950 rpm at 2,500 BHP, which is 2,125 HHP after that loss. At the 1,900 rpm rated input, gear 6 at 9.71 BPM supports 8,928 psi. At 1,950 rpm, gear 6 at 9.97 BPM supports 8,699 psi. The parasitic loss is the radiator fan, hydraulics, accessories, and transmission.',
        },
        {
          type: 'p',
          text: 'Electric pumps share the power generated on location. Before the stage, confirm the power plan can carry the electric pumps that will be on line. If available power is short, reduce the number of electric pumps on line or change the rate plan. Do not start and hope the generation holds.',
        },
      ],
    },
    {
      id: 'rj-exp-pump',
      heading: 'Pumping, sand, and a screen-out',
      blocks: [
        {
          type: 'p',
          text: 'During the stage, watch rate, pressure, and density against the pump schedule. Call changes with units. If pressure climbs fast and rate falls, treat it as a screen-out until proven otherwise. Stop the sand and run the shutdown. Pumping into a packed well is not allowed. Flush only as the procedure directs after a screen-out. Do not invent an extra flush volume on the radio.',
        },
        {
          type: 'p',
          text: 'The job design flush pushes the last slurry to the perforations. Casing capacity to the top perforation plus surface iron is the flush when the procedure says to displace only to that perforation. If the job design capacity and the tally disagree, use the tally and tell the treater. Do not invent a capacity.',
        },
        {
          type: 'table',
          table: {
            caption: 'Flush example when the procedure allows no overflush',
            headers: ['Item', 'Volume, bbl'],
            rows: [
              ['Casing to the top perforation', '186'],
              ['Surface iron', '8'],
              ['Flush', '194'],
            ],
          },
        },
        {
          type: 'p',
          text: 'If the flush ends and the densometer trend still shows sand, stop and call the treater. A short flush, a wrong capacity, or sand still sitting above the perfs can all look like that. Do not guess an extra flush.',
        },
      ],
    },
    {
      id: 'rj-exp-after',
      heading: 'After the stage',
      blocks: [
        {
          type: 'p',
          text: 'Shut in or hand the well to the next operation as the procedure directs. Record the shut-in pressure. Bleed lines only when the procedure says to bleed, and confirm zero before rig-down. The bleed-off is between the main-line check and the wellhead. If a gauge upstream of a check stays high, the check may be holding pressure. Call that before iron is broken.',
        },
        {
          type: 'p',
          text: 'Review rate, pressure, sand, and flush against the job design before the next stage. A missed sand cut or a short flush is easier to correct now than after flowback. Write the actual volumes, not the planned volumes, on the handoff.',
        },
        {
          type: 'list',
          items: [
            'Confirm the ceiling before the test.',
            'Retest after any failed hold.',
            'Confirm horsepower against the pumps that are actually available.',
            'Confirm flush volume against the tally.',
          ],
        },
      ],
    },
    {
      id: 'rj-exp-watch',
      heading: 'Reading the stage while it is pumping',
      blocks: [
        {
          type: 'p',
          text: 'The pump schedule names rate, density, and the sand steps. Your job is to compare the live numbers with that pump schedule and call a departure early. A rate that is 2 BPM low for a few seconds is different from a rate that stays low for a sand step. Write the time when the departure started. The treater needs the duration, not only the fact that it happened.',
        },
        {
          type: 'p',
          text: 'Density lag is real. The densometer shows what is passing the meter now, not what left the blender a few seconds ago and not what has reached the perforations. If sand starts late at the densometer, do not immediately add more sand to “catch up.” Call the lag and let the treater decide. Catch-up sand can stack a high concentration on top of a late start.',
        },
        {
          type: 'p',
          text: 'Treating pressure that trends up slowly through a stage can be normal as sand and rate change. Treating pressure that jumps while rate and density hold is not the same event. Say which one you see. “Pressure up 200 psi over ten minutes while sand stepped up” is a different call from “pressure up 800 psi in under a minute with rate and density steady.”',
        },
        {
          type: 'p',
          text: 'Chemical rates have to stay with the clean rate. If the clean rate changes and the chemical pumps stay at the old gallons per minute, the gallons-per-thousand setpoint is wrong. Check GPT when rate changes, using the chemical handbook. A foam or nitrogen stage adds gas rate to that watch. This handbook does not replace those checks.',
        },
        {
          type: 'p',
          text: 'If a pump drops offline, the remaining pumps have to carry the rate or the rate has to fall. Call the lost pump and the new rate. Do not quietly accept a lower rate and leave the sand schedule unchanged. Sand concentration depends on the clean rate that is actually being pumped.',
        },
        {
          type: 'p',
          text: 'Keep the flush plan in view before the last sand step. Know the flush volume, the fluid that will be used, and whether the well will be shut in or handed to flowback. A flush that starts with the wrong tank, or with a tank that cannot finish the volume, is a stop. Switch tanks only with a counted volume so the flush total stays known.',
        },
        {
          type: 'p',
          text: 'Surface iron volume is easy to undercount. Count the treating line from the pumps to the wellhead, including the missile and any spare joints that are in the flow path. A flush that uses only casing capacity leaves sand in the surface iron. The 8 bbl in the flush example is that surface volume. If the rig-up is longer than the job design assumed, remeasure before the flush starts.',
        },
        {
          type: 'p',
          text: 'After the flush, compare pumped flush volume with the planned flush. A short flush is called before the well is handed off. Do not add the missing barrels later without a plan, and do not call the stage complete while sand is still in the casing. The next stage inherits whatever the flush left behind.',
        },
        {
          type: 'p',
          text: 'If the pressure test has to be repeated, the second test gets the same exclusion zone and the same hold. A repair that was made under pressure is not a repair. Bleed, repair, refill, and retest. Write both tests on the record, including the failed one.',
        },
        {
          type: 'p',
          text: 'Horsepower can fall during the stage if a pump overheats or a transmission drops out. Recheck available horsepower when that happens. The pre-job check does not cover a pump that fails in the middle of a sand step. Call the loss, then reset rate and sand to what the remaining pumps can carry.',
        },
        {
          type: 'p',
          text: 'Radios fail. Agree on a hand signal or a runner before the stage if the radio check fails. A stage does not continue on shouted instructions across a noisy location. If you lose communication with the pump operator, the safe call is to hold rate and get the supervisor, not to guess the next sand step.',
        },
        {
          type: 'p',
          text: 'The data van chart and the local gauges should agree within the tolerance the procedure names. If they disagree, call it before the next rate change. Pumping on a gauge that nobody trusts is how a pressure limit gets crossed without a clear record.',
        },
        {
          type: 'p',
          text: 'Sand inventory is part of execution. Before the stage, confirm the sand on location covers the job design plus the contingency the procedure names. A stage that runs out of sand mid-step is a shutdown and a flush decision, not a chance to substitute sand that is not on the sand schedule without the treater. Count the sand boxes or the silo straps before the pumps start, and write the count.',
        },
        {
          type: 'p',
          text: 'Water inventory matters the same way. Use the tank straps on the square-cornered frac-tank trailers, not the nameplate volume if bottoms are unusable. A flush that depends on a tank that is already at the heel is not a finished plan. Name the flush tank and the tank straps before the last sand step starts. If the total strap of tanks is short, stop and get more water before sand is finished. Do not start the flush on a short tank. Write the tank straps on the stage sheet before the pumps start.',
        },
        {
          type: 'p',
          text: 'Write the start time, the test result, the maximum pressure, the sand totals, and the flush volume before you leave the van. Those five items are the minimum handoff. A chart file with no written totals is not a complete handoff. If any of those five items is missing, the handoff is not finished. Stay at the van until the missing total is written, even if the next crew is waiting.',
        },
      ],
    },
    {
      id: 'rj-exp-limits',
      heading: 'Limits that still govern the stage',
      blocks: [
        {
          type: 'p',
          text: 'If the calculated flush and the procedure flush disagree, stop and resolve it before the flush starts.',
        },
        {
          type: 'p',
          text: 'Iron velocity limits and hose limits still apply. A rate that the horsepower can make can still be too fast for the iron. Check those limits in the treating-iron and hose handbooks before the stage is called ready.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'rj-e-limit',
      title: 'Lowest-rated component sets the ceiling',
      scenario: 'The procedure lists a 9,200 psi treating line, a 10,000 psi wellhead, and a casing limit of 8,600 psi. What is the highest pressure any test, kickout, or pop-off may use?',
      formula: 'Ceiling = the lowest rating among iron, wellhead, casing, and tree.',
      steps: [
        { label: 'Compare', detail: '8,600 psi is lower than 9,200 and 10,000.' },
        { label: 'Apply', detail: 'No test or relief setting may exceed 8,600 psi. The procedure may set a lower value.' },
      ],
      answer: '8,600 psi is the ceiling; the job procedure may set the working values lower',
    },
    {
      id: 'rj-e-flush',
      title: 'Flush volume from casing capacity',
      scenario: 'Casing capacity to the top perforation is 186 bbl. Surface iron holds 8 bbl. The procedure calls for flush to the top perforation with no overflush. Find flush volume.',
      formula: 'Flush = casing capacity + surface iron.',
      steps: [
        { label: 'Add', detail: '186 + 8 = 194 bbl.' },
        { label: 'Confirm', detail: 'Use the tally if the job design disagrees. Do not invent a capacity.' },
      ],
      answer: '194 barrels of flush',
    },
    {
      id: 'rj-e-hhp',
      title: 'HHP check before the stage',
      scenario: 'The stage plan is 78 BPM at 8,900 psi. Find required hydraulic horsepower with the app constant.',
      formula: 'HHP = BPM × psi ÷ 40.8.',
      steps: [
        { label: 'Multiply', detail: '78 × 8,900 = 694,200.' },
        { label: 'Divide', detail: '694,200 ÷ 40.8 = 17,014.7 HHP.' },
      ],
      answer: 'About 17,015 HHP',
    },
    {
      id: 'rj-e-short-hhp',
      title: 'Available horsepower is short of the plan',
      scenario: 'The plan needs about 17,015 HHP. The pumps on location can deliver 15,200 HHP after one pump is down. What do you do?',
      formula: 'Do not start a stage the available horsepower cannot make.',
      steps: [
        { label: 'Compare', detail: '15,200 HHP is short of 17,015 HHP.' },
        { label: 'Decision', detail: 'Stop and tell the supervisor. Repair the down pump, add horsepower, or change the rate and pressure plan before the stage starts.' },
      ],
      answer: 'Do not start. The available 15,200 HHP cannot make the 17,015 HHP plan.',
    },
  ],
  troubleshooting: [
    {
      see: 'Pressure will not hold on the test',
      cause: 'A leak, an open valve, or a check valve passing',
      action: 'Bleed the line, find the cause, and retest. The stage waits on a failed hold.',
    },
    {
      see: 'Pop-off opens below the planned treating pressure',
      cause: 'Setting too low, a weak spring, or treating pressure higher than planned',
      action: 'Shut down. Reset only to the procedure value, and only after the cause is known.',
    },
    {
      see: 'Flush ends and the densometer still shows sand',
      cause: 'Short flush, wrong capacity, or sand left above the perforations',
      action: 'Stop and call the treater. Do not guess an extra flush.',
    },
    {
      see: 'Treating pressure climbs and rate falls during sand',
      cause: 'Possible screen-out',
      action: 'Stop sand and shut down. Continued pumping packs the well further.',
    },
  ],
  selfCheck: [
    {
      question: 'Line 9,200 psi, wellhead 10,000 psi, casing 8,600 psi. What is the ceiling?',
      answer: '8,600 psi.',
    },
    {
      question: 'Casing holds 186 bbl and surface iron holds 8 bbl. What flush has no overflush?',
      answer: '194 barrels.',
    },
    {
      question: 'What HHP does 78 BPM at 8,900 psi need?',
      answer: 'About 17,015 HHP.',
    },
    {
      question: 'The test gauge will not hold. Do you start the stage?',
      answer: 'No. Bleed, find the cause, and retest.',
    },
    {
      question: 'Available horsepower is 15,200 and the plan needs 17,015. Do you start?',
      answer: 'No. Change the plan or restore horsepower first.',
    },
    {
      question: 'May a kickout be raised during the stage to finish the volume?',
      answer: 'No. The setting stays at the procedure value and under the ceiling.',
    },
  ],
  calculatorLinks: [
    { label: 'HHP calculator', tab: 'hp', toolId: 'hp__stage-energy-analysis' },
    { label: 'Open HP calculators', tab: 'hp' },
    { label: 'Open Wellbore calculators', tab: 'wellbore' },
  ],
  keywords: 'running job experienced pressure test kickout pop-off flush screenout rig up post job hhp',
};

export const RUNNING_JOB_SEASONED: FieldBulletin = {
  id: 'running-job-seasoned',
  section: 'running-job',
  level: 'seasoned',
  topic: 'running-job',
  sectionLabel: 'Running Job',
  title: 'Job Control, Shutdowns, and Review',
  subtitle: 'Relief order, surface and bottom-hole pressure, ISIP, and the decision to shut down',
  readMinutes: 14,
  accent: JOB,
  accentSoft: JOB_SOFT,
  presentation: 'manual',
  outcomes: [
    'Check that kickout, pop-off, and test pressure sit in the right order under the ceiling.',
    'Convert between surface treating pressure and bottom-hole pressure with hydrostatic and friction.',
    'Decide whether to continue, shut down, or hold the well from the chart and the pad conditions.',
  ],
  tldr: [
    'Kickouts, pop-offs, and the pressure test share one ceiling: the lowest-rated component, including casing and tree limits.',
    'A screen-out response is stop sand, follow the shutdown, and protect the well from packed casing.',
    'The post-job review compares rate, pressure, sand, and flush against the job design before the next stage.',
  ],
  concepts: [
    'Kickout should shut the pumps down before the pop-off opens.',
    'Surface pressure is not bottom-hole pressure.',
    'ISIP is recorded. It is not bled off to quiet the chart.',
    'An offset-well pressure jump can be communication.',
    'A pad can have more than one live well at the same time.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'Screen-out shutdown',
      body: 'Stay out of the iron during a rapid pressure climb. Follow the shutdown steps. Do not hammer a pressurized union to clear a packed line.',
    },
    {
      tone: 'amber',
      title: 'Simultaneous operations',
      body: 'Zipper and simul-frac pads have more than one live well. Exclusion zones apply to every live line, not only the well being pumped.',
    },
  ],
  sections: [
    {
      id: 'rj-seasoned-settings',
      heading: 'Test, kickout, and pop-off in the right order',
      blocks: [
        {
          type: 'p',
          text: 'The pressure test proves the system before sand is in the line. The test pressure is at least the maximum expected treating pressure and never above the lowest-rated component. The procedure sets the exact value. Kickout and pop-off also stay under that ceiling. The usual order is kickout below pop-off, so the pumps shut down before the relief opens, if both devices are set and working.',
        },
        {
          type: 'table',
          table: {
            caption: 'Example settings under a 9,000 psi ceiling',
            headers: ['Setting', 'Pressure, psi', 'Role'],
            rows: [
              ['Kickout', '8,300', 'Shut the pumps down'],
              ['Pop-off', '8,600', 'Relieve if pressure keeps climbing'],
              ['Pressure test', '8,800', 'Prove the iron before the stage'],
              ['Lowest rating', '9,000', 'Ceiling for every setting above'],
            ],
          },
        },
        {
          type: 'p',
          text: 'If a pop-off opens while the pumps are still running, the kickout failed, the kickout was set too high, or the pop-off was set too low. Shut the pumps down. Pumping against an open relief is not allowed. Recheck the settings against the procedure before the stage is restarted.',
        },
      ],
    },
    {
      id: 'rj-seasoned-bhp',
      heading: 'Surface pressure is not bottom-hole pressure',
      blocks: [
        {
          type: 'p',
          text: 'Bottom-hole treating pressure, hydrostatic head, and friction together set the surface treating pressure. Hydrostatic head equals density times true vertical depth times 0.05195. Surface treating pressure equals bottom-hole treating pressure minus hydrostatic plus friction. A surface gauge alone does not tell you the bottom-hole pressure.',
        },
        {
          type: 'formula',
          expression: 'Surface psi = BHTP − hydrostatic + friction',
          variables: [
            { symbol: 'BHTP', meaning: 'Bottom-hole treating pressure in psi' },
            { symbol: 'hydrostatic', meaning: 'Density × TVD × 0.05195' },
            { symbol: 'friction', meaning: 'Friction pressure in the well and the iron, in psi' },
          ],
        },
        {
          type: 'p',
          text: 'In the worked example, 8.60 lb/gal fluid at 8,400 ft makes about 3,753 psi of hydrostatic head. With 7,400 psi bottom-hole treating pressure and 1,180 psi of friction, expected surface pressure is about 4,827 psi. If the gauge reads far from that expectation, check density, rate, and friction before calling a formation change.',
        },
        {
          type: 'table',
          table: {
            caption: 'Pressure pieces in the surface-pressure example',
            headers: ['Piece', 'Value'],
            rows: [
              ['Bottom-hole treating pressure', '7,400 psi'],
              ['Hydrostatic, 8.60 lb/gal at 8,400 ft', '3,753 psi'],
              ['Friction', '1,180 psi'],
              ['Expected surface treating pressure', '4,827 psi'],
            ],
          },
        },
      ],
    },
    {
      id: 'rj-seasoned-isip',
      heading: 'ISIP is the reading after friction dies',
      blocks: [
        {
          type: 'p',
          text: 'When the pumps stop, surface pressure falls quickly as friction dies, then levels. The first stable reading after the pumps stop is the instantaneous shut-in pressure. Record it. Do not bleed it off to make the chart look quiet. The treater uses ISIP with hydrostatic head.',
        },
        { type: 'figure', figure: 'job-isip-decline' },
        {
          type: 'p',
          text: 'The chart is a teaching trace. It starts at the example pumping pressure of 4,827 psi and settles at the example ISIP of 2,350 psi. The shape between those points is not a recorded job. On a real chart, wait for the stable reading the procedure names, write the time, and leave the well as the procedure directs.',
        },
        {
          type: 'p',
          text: 'A step-rate test or a mini-frac, when the procedure calls for one, is a diagnostic pump, not the main stage. Watch the chart and hand the numbers to the treater. Do not reinterpret closure on the fly.',
        },
      ],
    },
    {
      id: 'rj-seasoned-screenout',
      heading: 'Screen-out and the decision to shut down',
      blocks: [
        {
          type: 'p',
          text: 'A screen-out shows as a rapid pressure climb, often with falling rate, while sand is in the well. The decision is to stop sand and follow the shutdown. Continuing to pump packs the casing and the perforations and can leave the well unable to take the flush. People stay out of the iron. A packed line is not cleared by hammering a pressurized union.',
        },
        {
          type: 'p',
          text: 'Not every pressure rise is a screen-out. A rate increase, a density increase, or a friction change can raise surface pressure without packing the well. Separate those by the chart: rate, density, and pressure together. If rate and density are steady and pressure climbs fast, shut down. If pressure rose because rate rose and the pump schedule called for that rate, the rise may be expected. The seasoned call is to know which one you are seeing before the next sand step.',
        },
        {
          type: 'p',
          text: 'After a shutdown, the flush and the well state follow the procedure. Do not restart sand because the pressure fell a little. A packed well can show a brief fall and then climb again. The treater and the procedure decide the restart.',
        },
      ],
    },
    {
      id: 'rj-seasoned-pad',
      heading: 'Offset wells and simultaneous operations',
      blocks: [
        {
          type: 'p',
          text: 'On a pad, an offset well can show a pressure jump during the stage. That can be a frac hit or other pressure communication. Tell the treater. Use the pad plan for rate, diverter, or shutdown. Do not ignore the offset gauge because the treating well looks normal.',
        },
        {
          type: 'p',
          text: 'A crew rigging down on one well does not walk through the exclusion zone of the well that is pumping. The seasoned hand on the pumping well still owns the chart, and the pad supervisor owns the simultaneous plan.',
        },
        {
          type: 'p',
          text: 'If the job is energized, the open-well decision waits for flowback readiness. Finishing the flush is not permission to open the well. That decision is covered with the nitrogen and foam review. On this handbook, the point is to keep the well shut until the returns path is ready.',
        },
      ],
    },
    {
      id: 'rj-seasoned-review',
      heading: 'The post-job chart review',
      blocks: [
        {
          type: 'p',
          text: 'After the job, compare the job design versus actual sand, fluid, flush, and pressures. Note every shutdown, every kickout, and every interval where rate or density left the pump schedule. A short flush or a missed sand cut changes the next stage. Write the ISIP and the time it was read.',
        },
        {
          type: 'p',
          text: 'Compare expected surface pressure with the gauge. A large gap can be density, friction, or a gauge error. Do not file the stage as on plan if the gauge and the calculation disagreed and nobody checked. The next job design starts from what the well actually saw.',
        },
        {
          type: 'list',
          items: [
            'Confirm settings sat under the ceiling and in the right order.',
            'Record ISIP before any bleed that the procedure allows.',
            'Write actual sand, fluid, and flush, not the plan.',
            'Note offset-well pressure changes.',
          ],
        },
      ],
    },
    {
      id: 'rj-seasoned-calls',
      heading: 'Decisions during a stage that is leaving the plan',
      blocks: [
        {
          type: 'p',
          text: 'A stage leaves the plan in a few common ways: rate cannot be held, density misses the step, pressure leaves the expected band, a pump or a line fails, or an offset well responds. Each one has a different first decision. A lost pump is a rate decision. A density miss is a sand decision. A fast pressure climb at steady rate and density is a shutdown decision. An offset-well jump is a pad decision. Do not treat all four as “watch it and see.”',
        },
        {
          type: 'p',
          text: 'If rate falls because horsepower is short, the decision is to cut rate to what the remaining pumps can hold, and to cut sand so concentration does not jump. Holding the sand pounds while rate falls raises the sand schedule concentration. That can pack the well even though the chart only shows a rate loss. Say the new rate and the new sand setting together.',
        },
        {
          type: 'p',
          text: 'On a diesel pump, a pressure rise can be met by dropping a gear or easing throttle, if the transmission input stays at or below 1,900 rpm. On an electric pump, the motor stays at 1,800 rpm, so the rate step is a gear change. If motor load or amps climb, or location power sags, take load off before the next gear. A slipping or overheating transmission shows heat, or input speed rising without rate rising. Do not keep that pump on the well.',
        },
        {
          type: 'p',
          text: 'Gear 6 is ratio 2.01, one of the ratios behind the gear optimizer rates. At 1,800 rpm the electric rate is 9.2 BPM. At the 1,900 rpm rated input the diesel rate is 9.71 BPM. At 1,950 rpm the diesel rate is 9.97 BPM. Gears 8 and 9 are extreme gears, used only for critical rate situations.',
        },
        {
          type: 'p',
          text: 'If density is high because the augers overran, stop the overrun and tell the treater how many extra pounds went away. Do not hide the overrun by cutting the next step without saying so. The fracture received the extra sand. The review needs that number.',
        },
        {
          type: 'p',
          text: 'If surface pressure is high because friction is high, check rate, fluid, and the iron before calling the formation hard. A partially closed valve or a restricted line raises friction and surface pressure without raising bottom-hole treating pressure the same way. Walk the lineup after the pressure is safe to investigate. Do not send a person to a pressurized restriction during the climb.',
        },
        {
          type: 'p',
          text: 'If the well is near the pressure ceiling, the decision is to hold the ceiling even if the volume is unfinished. Crossing the lowest rating to finish a stage is not a successful stage. Shut down, record the volumes, and let the job design change before more fluid is pumped.',
        },
        {
          type: 'p',
          text: 'After any of these events, the next stage does not start on the old plan without a review. Write what happened, what was pumped, and what pressure did. The seasoned hand who takes the next stage needs that record more than a clean chart with the event cropped out.',
        },
        {
          type: 'p',
          text: 'A zipper delay is also a decision. If the next well is not ready, the pumped well stays in the state the procedure names. Do not open it, bleed it, or start rig-down because the pad is waiting. Write the shut-in time and the ISIP so the delay does not erase the stage record.',
        },
        {
          type: 'p',
          text: 'Compare the maximum treating pressure with the ceiling and with the kickout. A stage that ran close to the kickout without tripping still needs a note if the margin was thin. The next stage may need a lower rate or a job design change. A thin margin that nobody wrote down gets repeated.',
        },
        {
          type: 'p',
          text: 'If ISIP is much higher or lower than the previous stage on the same well, do not average the two. Look at fluid density, shutdown rate, and whether the flush finished. Then hand both readings to the treater. A changed ISIP can be real, or it can be a reading taken before friction died.',
        },
        {
          type: 'p',
          text: 'The decision to call the stage complete belongs after sand, flush, and shut-in are all accounted for. Volume pumped is not enough. A stage that pumped the job design barrels and left sand in the casing is not complete. Say what is unfinished before the crew moves to the next well.',
        },
        {
          type: 'p',
          text: 'If two causes can explain the same pressure rise, do not pick the convenient one. A screen-out and a closed valve can both raise surface pressure. The chart, the valve lineup, and the rate history separate them after the well is safe. The first decision is still to protect the pressure limit. The cause can be named after the climb is stopped.',
        },
        {
          type: 'p',
          text: 'A restart after a shutdown needs a stated condition: pressure stable, iron checked, sand setting agreed, and the procedure’s restart step complete. Restarting because the clock is late is not a condition. Write the restart time and the pressure at restart.',
        },
        {
          type: 'p',
          text: 'On a simul-frac pad, the two charts can move together. A pressure change on the offset well at the same time as a rate change on the treating well is a communication clue. Call both wells’ pressures in the same report so the treater can see the timing. A report that names only the treating well hides the offset response. Write both pressures with the same clock time. A later comparison needs that shared time.',
        },
      ],
    },
    {
      id: 'rj-seasoned-limits',
      heading: 'Limits that still govern job control',
      blocks: [
        {
          type: 'p',
          text: 'Casing, tree, wellhead, and iron ratings still cap pressure. This handbook gives the order, the pressure relationships, and the decision points.',
        },
        {
          type: 'p',
          text: 'If the chart, the procedure, and the offset-well reading disagree, stop and get the disagreement resolved. A stage finished against a rising offset pressure is not a clean stage, even if the treating well made volume.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'rj-s-settings',
      title: 'Order of test, kickout, and pop-off',
      scenario: 'Lowest-rated component is 9,000 psi. The procedure sets kickouts at 8,300 psi, pop-offs at 8,600 psi, and the pressure test at 8,800 psi. Do these settings respect the ceiling, and what is the decision if they do?',
      formula: 'Test, kickout, and pop-off must each be at or below the lowest-rated component. Kickout should sit below pop-off.',
      steps: [
        { label: 'Compare each setting', detail: '8,300, 8,600, and 8,800 are all below 9,000.' },
        { label: 'Check the order', detail: 'Kickout is below pop-off, so the pumps should shut down before the relief opens.' },
        { label: 'Decision', detail: 'The settings respect the ceiling and the order. Use them. Do not raise the kickout to the pop-off value.' },
      ],
      answer: 'Yes. Keep kickout 8,300, pop-off 8,600, and test 8,800 under the 9,000 psi ceiling.',
    },
    {
      id: 'rj-s-hydro',
      title: 'Surface pressure versus bottom-hole pressure',
      scenario: 'Bottom-hole treating pressure is 7,400 psi. Fluid density is 8.60 lb/gal at 8,400 ft TVD. Friction is 1,180 psi. Find hydrostatic head and expected surface treating pressure.',
      formula: 'Hydrostatic = density × TVD × 0.05195. Surface = BHTP − hydrostatic + friction.',
      steps: [
        { label: 'Hydrostatic', detail: '8.60 × 8,400 × 0.05195 = 3,752.868 psi.' },
        { label: 'Surface pressure', detail: '7,400 − 3,752.868 + 1,180 = 4,827.132 psi.' },
        { label: 'Decision', detail: 'Compare the gauge with about 4,827 psi. A large gap is checked before the formation is blamed.' },
      ],
      answer: 'About 3,753 psi hydrostatic and about 4,827 psi expected surface pressure',
    },
    {
      id: 'rj-s-isip',
      title: 'ISIP right after shutdown',
      scenario: 'Pumps stop at the end of the flush. Surface pressure falls quickly, then levels. The first stable reading is 2,350 psi. What is that reading, and what do you do with it?',
      formula: 'ISIP is the surface pressure right after shut-in, after friction has died.',
      steps: [
        { label: 'Name it', detail: 'The 2,350 psi reading is the instantaneous shut-in pressure.' },
        { label: 'Decision', detail: 'Record it with the time. Do not bleed it off to quiet the chart. Leave the well as the procedure directs.' },
      ],
      answer: 'ISIP is 2,350 psi. Record it and leave the pressure on the well.',
    },
    {
      id: 'rj-s-screenout',
      title: 'Pressure climbs while sand is in the well',
      scenario: 'During a sand step, rate is steady at 78 BPM, density is steady, and treating pressure climbs 800 psi in under a minute. What is the decision?',
      formula: 'Steady rate and density with a fast pressure climb is a screen-out until proven otherwise.',
      steps: [
        { label: 'Read the chart', detail: 'Rate and density did not change, so the climb is not explained by the pump schedule.' },
        { label: 'Decision', detail: 'Stop sand and follow the shutdown. Do not raise rate to push through the climb. Keep people off the iron.' },
      ],
      answer: 'Shut down. Stop sand and follow the screen-out procedure.',
    },
  ],
  troubleshooting: [
    {
      see: 'Pop-off opens while pumps are still running',
      cause: 'Kickout failed, kickout set too high, or pop-off set too low',
      action: 'Stop the pumps. Do not continue against an open relief. Recheck settings against the procedure.',
    },
    {
      see: 'Offset well pressure jumps during the stage',
      cause: 'Possible frac hit or pressure communication',
      action: 'Notify the treater. Use the pad procedure for rate, diverter, or shutdown.',
    },
    {
      see: 'Chart shows sand still rising when flush starts',
      cause: 'Late sand cut or a blender lag',
      action: 'Confirm the flush volume with the treater before calling the stage complete.',
    },
    {
      see: 'Pressure climbs fast while rate and density stay steady',
      cause: 'Possible screen-out',
      action: 'Stop sand and shut down. Do not push rate through the climb.',
    },
    {
      see: 'Pressure rises after a planned rate increase, then holds',
      cause: 'Expected friction and rate effect, if the pump schedule called for the higher rate',
      action: 'Confirm the pump schedule. Keep watching. This is not by itself a screen-out.',
    },
  ],
  selfCheck: [
    {
      question: 'Kickout 8,300, pop-off 8,600, test 8,800, ceiling 9,000. Are the settings acceptable?',
      answer: 'Yes. Each is under 9,000, and kickout is below pop-off.',
    },
    {
      question: 'What hydrostatic does 8.60 lb/gal make at 8,400 ft?',
      answer: 'About 3,753 psi.',
    },
    {
      question: 'What surface pressure is expected at 7,400 psi bottom-hole, 3,753 psi hydrostatic, and 1,180 psi friction?',
      answer: 'About 4,827 psi.',
    },
    {
      question: 'The first stable pressure after shutdown is 2,350 psi. What do you do?',
      answer: 'Record it as ISIP. Do not bleed it off just to quiet the chart.',
    },
    {
      question: 'Sand is steady and pressure jumps 800 psi very quickly. What is the decision?',
      answer: 'Stop sand and shut down.',
    },
    {
      question: 'An offset well jumps in pressure during the stage. What do you do?',
      answer: 'Tell the treater and follow the pad procedure.',
    },
  ],
  calculatorLinks: [
    { label: 'Hydrostatic pressure', tab: 'wellbore' },
    { label: 'HHP calculator', tab: 'hp', toolId: 'hp__stage-energy-analysis' },
    { label: 'Open HP calculators', tab: 'hp' },
  ],
  keywords: 'running job seasoned kickout pop-off screenout isip zipper review shutdown bhp',
};
