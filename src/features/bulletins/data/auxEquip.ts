import type { FieldBulletin } from '../types';

const PURPLE = '#5b21b6';
const PURPLE_SOFT = '#ede9fe';

export const AUX_EQUIP_GREEN: FieldBulletin = {
  id: 'aux-equip-green',
  section: 'aux-equip',
  level: 'green',
  topic: 'aux-equip',
  sectionLabel: 'Blender Aux',
  title: 'Blender and Auxiliary Equipment for New Hands',
  subtitle: 'What the blender, hoses, screws, and meters do, and when to stop and call',
  readMinutes: 15,
  accent: PURPLE,
  accentSoft: PURPLE_SOFT,
  presentation: 'manual',
  outcomes: [
    'Follow the fluid from the tanks, through the blender, and on to the high-pressure pumps.',
    'Count suction hoses and discharge hoses from the hose-count card.',
    'Stop and call if a hose starves, oil leaks, or sand dust is in the air.',
  ],
  tldr: [
    'The blender takes fluid from the tanks. It adds chemical and sand. Then it feeds the high-pressure pumps.',
    'Suction hoses must stay full of fluid. On suction, 4 inch hose is 10 BPM, 6 inch hose is 22 BPM, and 8 inch hose is 40 BPM.',
    'Never put a hand on a hydraulic leak. Never open a radioactive densometer.',
  ],
  concepts: [
    'The blender mixes clean fluid, chemical, and sand.',
    'Suction hose has wire inside so it does not flatten.',
    'A centrifugal pump spins fluid and hates air.',
    'Sand screws and the tub mixer keep sand moving.',
    'Meters show rate, pressure, how heavy the fluid is, and pH.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'Hydraulic fluid can inject through skin',
      body: 'A pinhole leak can look like a damp hose. Do not cover it with a hand or a rag. Clear the area. Shut the unit down under the procedure. Call the supervisor.',
    },
    {
      tone: 'red',
      title: 'The densometer source stays closed',
      body: 'Only trained, authorized people service a radioactive density gauge. Do not remove a cover. Do not stand against the housing. Do not try to fix a reading by opening the gauge.',
    },
    {
      tone: 'amber',
      title: 'Sand dust is a silica hazard',
      body: 'Sand dust can carry respirable crystalline silica. That means tiny sharp bits that can get into the lungs. OSHA’s limit is 50 µg/m³ as an 8-hour average. The action level is 25 µg/m³. Stay upwind of sand movers, belts, and the blender hopper. Wear the respirator on the JSA when the exposure plan requires it. A JSA is the job safety sheet.',
    },
  ],
  sections: [
    {
      id: 'aux-equip-green-path',
      heading: 'The blender sits between the tanks and the pumps',
      blocks: [
        {
          type: 'p',
          text: 'A blender is the truck or trailer that mixes the treating fluid. Some people call it a proportioner. Clean fluid comes from the frac tanks. Those tanks are square-cornered 500 barrel trailers. A barrel is 42 gallons. Chemical comes from round tanks. Sand is added on the blender. The mixed fluid with sand is called slurry. Slurry leaves the dirty side and goes to the high-pressure pumps.',
        },
        {
          type: 'p',
          text: 'If the blender cannot keep up, those pumps run short of fluid. The well can still be ready. The pumps still starve.',
        },
        { type: 'figure', figure: 'blender-flow' },
        {
          type: 'p',
          text: 'Look at the blender trailer from the side. You will see the engine and hydraulics, the discharge motor and clutch, the cab and controls, the tub, the sand screws, and the sand hopper. The suction manifold takes clean fluid in. A manifold is a pipe that gathers or splits flow. The discharge manifold sends slurry to the pumps.',
        },
        { type: 'figure', figure: 'blender-trailer' },
        {
          type: 'p',
          text: 'Walk the path before the job if you are assigned to it. Frac tanks, suction hoses, the suction manifold, and the suction pump feed the tub. Sand screws lift sand into the tub. Dry additive drops in from above. Liquid additive comes from the round chemical tank. The discharge pump sends slurry through the densometer and the flow meter. Then the slurry goes through hoses to the frac pumps.',
        },
        {
          type: 'list',
          items: [
            'Clean side: tanks, suction hoses, and the blender suction pump.',
            'Mix side: tub, mixer, sand screws, and additive pumps.',
            'Dirty side: discharge pump, meters, and hoses to the high-pressure pumps.',
          ],
        },
      ],
    },
    {
      id: 'aux-equip-green-hoses',
      heading: 'Hoses have a job, a rate, and a way they fail',
      blocks: [
        {
          type: 'p',
          text: 'Suction hose brings fluid from the tanks. Suction means the pump is pulling. The hose has a wire spiral inside. That wire stops vacuum from flattening the hose. Vacuum is a pull that tries to squash the hose. The wire also helps bond and ground the equipment. Discharge hose carries slurry from the blender to the pumps. Discharge means the blender is pushing. Discharge hose runs under boost pressure. Boost is the extra push the blender gives. So discharge hose needs a higher pressure rating than suction hose.',
        },
        {
          type: 'p',
          text: 'BPM means barrels per minute. That is how fast fluid is moving. The hose-count card uses these rates. A 4 inch hose is 10 BPM on suction and 15 BPM on discharge. A 6 inch hose is 22 BPM on suction and 30 BPM on discharge. An 8 inch hose is 40 BPM on suction and 55 BPM on discharge. Divide the job rate by the rate for one hose. Then round up. A partial hose is not a hose.',
        },
        { type: 'figure', figure: 'hose-velocity' },
        {
          type: 'p',
          text: 'The chart shows why a smaller hose cannot carry the same barrels. At 10 BPM, one 4 inch hose is already near 10.7 ft/s. Ft/s means feet per second. That is how fast the fluid moves inside the hose. Push that same hose harder and the speed climbs fast. Long runs, tight bends, and low tanks make suction harder. Low tank head means the fluid is not pushing as hard into the hose. The card can cut suction 15 to 20 percent for that. The calculator uses 18 percent when that switch is on.',
        },
        {
          type: 'p',
          text: 'Water and thin fluid are the easy suction case. Thick gel is harder to pull. The hose can flatten at a rate that was fine on water. Some oils give off vapor. Vapor is gas that fills the hose and starves the pump. If the fluid changes and the hose starts to jump or flatten, tell the blender operator. Do not wait for the pumps to knock.',
        },
        {
          type: 'p',
          text: 'A light oil gives off more vapor than a heavy oil. That is a clue, not a new hose count. The hose-count card still sets the starting count. The blender operator adds hose or drops rate if suction pressure falls. You report what you see. The operator makes the rate call.',
        },
        {
          type: 'list',
          items: [
            'Do not drag a hose or pull it by the coupling.',
            'Do not drive over a hose or use it as a wheel chock.',
            'Leave slack. A hose can shorten a little when it is pressurized.',
            'Inspect couplings, the outer cover, and the inner tube when hoses are loaded or unloaded.',
            'Flush and drain hoses after the job. Store them straight and flat.',
          ],
        },
      ],
    },
    {
      id: 'aux-equip-green-centrifugal',
      heading: 'A centrifugal pump moves fluid by spinning it',
      blocks: [
        {
          type: 'p',
          text: 'A centrifugal pump uses a spinning wheel called an impeller. Fluid enters at the middle of that wheel. The blades throw the fluid outward. The pump case slows the fluid and turns speed into pressure. These pumps handle sand better than many other pumps. They do not handle air. Air in the middle drops boost. The pump shakes. Air can then go to the high-pressure pumps.',
        },
        {
          type: 'p',
          text: 'People talk about these pumps in head. Head means feet of fluid. Psi is a pressure number. Head is what the spinning wheel makes. Psi also depends on how heavy the fluid is. You do not need that conversion on the first day. You do need to know this: a starving suction, a low tank, or a hose full of air will cut the boost the pumps need.',
        },
        {
          type: 'callout',
          tone: 'amber',
          title: 'Do not stand on a hose under pressure',
          body: 'Discharge hoses can jump, spray, or come apart at a coupling. Stay off the hose. Stay out of the line of a leak. Covers on discharge hose are there to turn a spray aside, especially with fluid that can burn.',
        },
        {
          type: 'p',
          text: 'Fluid that can burn also changes the dirty side. A spray can reach an engine intake. Stay off those hoses. A leak on that kind of job is a fire danger as well as a pressure danger.',
        },
      ],
    },
    {
      id: 'aux-equip-green-sand',
      heading: 'Sand, the tub, and the dust around them',
      blocks: [
        {
          type: 'p',
          text: 'Sand screws, also called augers, carry sand into the mixing tub. Some locations feed those screws with belts or boxes. A screw is a turning machine. Stay clear of the spiral blades, the hopper, and the dump point. A jam is cleared under the JSA after the screw is stopped. Do not reach into a turning screw.',
        },
        {
          type: 'p',
          text: 'The tub mixer keeps sand floating in the fluid. If it turns too slowly, sand can pile on the bottom. Later that pile can leave as a slug. A slug is a sudden lump of sand. If the mixer turns too fast, the tub can pull air. Then boost pressure falls. The blender operator owns that speed. If you see sand stacking, or a spinning hole in the tub, say so.',
        },
        {
          type: 'p',
          text: 'Dust control is part of the sand system. Belts, screws, and open hoppers throw dust when the wind is wrong or a skirt is missing. Move upwind. Keep extra people out of the cloud. Report a dust problem. Do not treat silica dust as ordinary dirt.',
        },
        {
          type: 'p',
          text: 'Liquid additives are pumped from tanks on the blender or from totes tied into those tanks. A tote is a portable chemical tank. The pump has to stay wet. One kind of additive pump can ruin its rubber liner if it runs dry. Dry additives feed from a hopper by a small screw. Material left in that hopper after the job can harden and lock the screw.',
        },
        {
          type: 'p',
          text: 'You may be asked to watch a tote level, a sight glass, or a catch bucket. Read the SDS before you handle the chemical. The SDS is the safety sheet for that product. Wear the PPE on the label. PPE means the gloves, glasses, and other gear that protect you. If a hose weeps, a tank is the wrong product, or a meter disagrees with the tank strap, stop and call. A tank strap is the measured fluid height that tells how much is in the tank. Do not guess a chemical rate to keep the stage moving.',
        },
      ],
    },
    {
      id: 'aux-equip-green-meters',
      heading: 'Meters tell the blender what the fluid is doing',
      blocks: [
        {
          type: 'p',
          text: 'Flow meters, pressure sensors, a densometer, and a pH probe feed the blender controls. A densometer is a gauge that tells how heavy the slurry is. A pH probe tells if the fluid is in the range the gel needs. A rate meter tells how fast fluid is moving. None of those readings is a reason to open a gauge. None is a reason to lean on a sensor.',
        },
        {
          type: 'p',
          text: 'If a reading jumps and the blender operator cannot explain it, call the supervisor. A densometer jump is not proof that the sand screws changed. A rate jump is not proof that the well suddenly took more fluid. Report what you see. Say where you saw it. Say whether the tub, the hoses, and the sand look normal.',
        },
        {
          type: 'p',
          text: 'Hydraulic oil runs the screws, the spinning pumps, the mixer, and the additive pumps. Hydraulic means oil under high pressure that makes machines move. The oil, the hoses, and the fittings get hot. The old blender course treated 180°F as the point to call a mechanic. On this location, the blender manual and the mechanic set the temperature limit. Never feel for a leak with your hand. Never ignore a hot, wet hydraulic hose.',
        },
      ],
    },
    {
      id: 'aux-equip-green-inspect',
      heading: 'Inspect a hose before it goes in the line',
      blocks: [
        {
          type: 'p',
          text: 'Look at three places every time a hose is loaded or unloaded. The coupling is the metal end that joins two hoses. It should have no cracks, no slip, and no kink at the metal band. The outer cover should have no cuts, no blisters, and no wire showing. The inner tube should be clear. Shine a light in one end. Look through the other end for a blister, a loose liner, or trash from the last job.',
        },
        {
          type: 'p',
          text: 'A worn wing end that has gone sharp can cut the next hose or the next hand. Set that fitting aside. Tell the person who owns the iron. Do not put a failed hose back together. A field splice is not a repair. Match the hose to the job. Use suction hose on suction. Use discharge hose with the pressure rating the job needs.',
        },
        {
          type: 'p',
          text: 'Leave enough free length so the hose is not stretched between couplings. A hose that is too short fails at the coupling when pressure comes up. After the job, flush and drain the hose before it goes back on the blender. Store it straight and flat. Do not coil it on a sharp edge. Do not leave it where a truck will drive over it.',
        },
        {
          type: 'list',
          items: [
            'Coupling: cracks, slip, kink, and the hose right at the metal band.',
            'Cover: cuts, blisters, flat spots, and wire showing through.',
            'Tube: blisters, loose liner, cracks, and anything left inside.',
          ],
        },
      ],
    },
    {
      id: 'aux-equip-green-visit',
      heading: 'What a new hand checks on a walk-around',
      blocks: [
        {
          type: 'p',
          text: 'Start at the tanks. The suction valves that should be open are open. The tank level is high enough that the hose is not pulling a spinning hole. The hose lies without a sharp kink. Follow the hose to the blender. The coupling is made up. The area is clear. Nobody is standing on the hose.',
        },
        {
          type: 'p',
          text: 'At the blender, look at the tub from the marked spot. Sand should move with the fluid. It should not sit in a pile. It should not spin into a hole that pulls air. Sand screws and belts stay guarded. If a guard is off, stop and call. Do not reach past a missing guard to clear a lump.',
        },
        {
          type: 'p',
          text: 'On the dirty side, discharge hoses run to the pump suction manifold. Covers stay on where the procedure requires them. A weep at a coupling is a report. Do not wipe it with a glove. High-pressure iron starts after the pumps. The blender side can still hold boost pressure. Treat a dirty hose as live until the operator says it is bled.',
        },
        {
          type: 'p',
          text: 'Finish with the people. Know who the blender operator is. Know how to call the supervisor. A new hand’s job is to see, stay clear, and report. Mixing, rate changes, and valve moves belong to the person assigned to the blender.',
        },
      ],
    },
    {
      id: 'aux-equip-green-stop',
      heading: 'When a new hand stops and calls',
      blocks: [
        {
          type: 'list',
          items: [
            'A suction hose is flattening, jumping, or sucking air at a coupling.',
            'The tub is low, full of air, or packed with sand.',
            'Boost pressure is falling while the pumps still ask for rate.',
            'Sand dust is blowing across the blender or the sand equipment.',
            'A hydraulic hose is wet, spraying, or too hot to stand near.',
            'A densometer cover is loose, or someone asks you to open the gauge.',
          ],
        },
        {
          type: 'p',
          text: 'Stopping is a report, not a repair. Tell the blender operator and the supervisor what you saw. Stay clear of the iron and the turning equipment while they decide. Do not reset a control, open a valve, or add a hose unless you are assigned that task and the line is safe to touch.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'aux-g-suction',
      title: '4 inch suction hoses for a 55 BPM clean rate',
      scenario: 'The blender has only 4 inch suction ports. Clean rate will be 55 BPM on water. How many 4 inch suction hoses are needed at 10 BPM per hose?',
      formula: 'Hose count = rate ÷ BPM per hose, rounded up',
      steps: [
        { label: 'Divide', detail: '55 ÷ 10 = 5.5.' },
        { label: 'Round up', detail: 'Use 6 hoses. Five hoses would leave the blender short.' },
      ],
      answer: '6 × 4 inch suction hoses',
    },
    {
      id: 'aux-g-discharge',
      title: '4 inch discharge hoses for the same job',
      scenario: 'Slurry rate is 55 BPM. Discharge on 4 inch hose is rated 15 BPM. How many 4 inch discharge hoses?',
      formula: 'Hose count = rate ÷ 15, rounded up',
      steps: [
        { label: 'Divide', detail: '55 ÷ 15 = 3.67.' },
        { label: 'Round up', detail: 'Use 4 discharge hoses.' },
      ],
      answer: '4 × 4 inch discharge hoses',
    },
    {
      id: 'aux-g-velocity',
      title: 'Speed of fluid in one 4 inch suction hose',
      scenario: 'One 4 inch suction hose is carrying 10 BPM. Find the fluid speed with the hose-count calculator.',
      formula: 'Speed comes from rate and hose inside diameter',
      steps: [
        { label: 'Enter the hose', detail: 'Inside diameter is 4 inches. Rate in that hose is 10 BPM.' },
        { label: 'Read speed', detail: 'The calculator returns 10.7 ft/s.' },
      ],
      answer: '10.7 ft/s',
    },
  ],
  troubleshooting: [
    {
      see: 'Suction hose flattening or the blender shaking',
      cause: 'Not enough suction hoses, a kink, low tanks, or a plugged hose',
      action: 'Tell the blender operator. Do not keep pumping a starving blender.',
    },
    {
      see: 'Hydraulic oil spraying or a wet hose',
      cause: 'A pressurized hydraulic leak',
      action: 'Keep your hands off the leak. Move people back. Stop the unit as the procedure directs. Notify the supervisor.',
    },
    {
      see: 'Visible sand dust around the belt or hopper',
      cause: 'Open transfer points, wind, or a missing dust control',
      action: 'Stay upwind. Keep extra people out. Report it.',
    },
  ],
  selfCheck: [
    {
      question: 'What does the blender do with fluid from the tanks?',
      answer: 'It adds chemical and sand, then sends slurry to the high-pressure pumps.',
    },
    {
      question: 'Why does suction hose have wire inside?',
      answer: 'The wire keeps the hose from collapsing under vacuum and helps ground the equipment.',
    },
    {
      question: 'How many 4 inch suction hoses does a 55 BPM water job need at 10 BPM per hose?',
      answer: 'Six hoses, because 55 divided by 10 is 5.5 and the count rounds up.',
    },
    {
      question: 'What should you do if a hydraulic hose is spraying?',
      answer: 'Stay clear, do not touch the leak, and call the supervisor.',
    },
    {
      question: 'Who may open a radioactive densometer?',
      answer: 'Only trained, authorized people. A new hand does not open the gauge.',
    },
    {
      question: 'How fast does fluid move in one 4 inch hose at 10 BPM?',
      answer: 'About 10.7 ft/s.',
    },
  ],
  calculatorLinks: [
    { label: 'Suction / discharge hose count', tab: 'hp', toolId: 'hp__suction-discharge-hose-count' },
    { label: 'Open Blender calculators', tab: 'blender' },
    { label: 'Open HP calculators', tab: 'hp' },
  ],
  keywords: 'blender aux green hat suction discharge hose centrifugal densometer silica sand screw tub agitator',
};

export const AUX_EQUIP_EXPERIENCED: FieldBulletin = {
  id: 'aux-equip-experienced',
  section: 'aux-equip',
  level: 'experienced',
  topic: 'aux-equip',
  sectionLabel: 'Blender Aux',
  title: 'Running the Blender and Auxiliary Systems',
  subtitle: 'Rig-up, suction head, additive QC, screw calibration, and symptom checks',
  readMinutes: 15,
  accent: PURPLE,
  accentSoft: PURPLE_SOFT,
  presentation: 'manual',
  outcomes: [
    'Size suction and discharge from the hose-count rates, including a long-run derate.',
    'Check an additive pump with a timed catch and read the new efficiency from the card.',
    'Set sand-screw speed from clean rate, concentration, and pounds per revolution.',
  ],
  tldr: [
    'Size suction and discharge independently with the hose rates on the hose-count card, then derate long or low-head suction runs.',
    'Centrifugal cavitation shows up as falling boost, noise, and air to the frac pumps. Restore suction before you chase rate.',
    'Calibrate screws and additive pumps for the material actually on location. A bucket test beats a guessed efficiency.',
  ],
  concepts: [
    'Suction and discharge are sized separately.',
    'Available suction head has to cover what the centrifugal needs.',
    'A timed catch checks the additive pump against the setpoint.',
    'Screw pounds per revolution change with the proppant on location.',
    'Hydraulic heat, dirt, and low oil slow several blender systems at once.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'Do not chase a leak on a live hydraulic line',
      body: 'Hydraulic pressure can inject fluid through skin. Isolate the circuit under the procedure before a fitting is opened. A rag is not protection.',
    },
    {
      tone: 'amber',
      title: 'Catch samples away from the screws',
      body: 'Take bucket tests at the designated point. Keep hands, hoses, and the catch vessel clear of augers, belts, and the tub agitator.',
    },
  ],
  sections: [
    {
      id: 'aux-equip-experienced-rigup',
      heading: 'Rig-up is a suction problem before it is a rate problem',
      blocks: [
        {
          type: 'p',
          text: 'Start with the tanks that will feed the job. Confirm the suction hose is the wire-reinforced hose, the couplings match, and the O-rings are in place. A missing O-ring lets air into the suction even when the tank is full. Keep suction runs short and as straight as the pad allows. A high spot in the hose traps air and starves the impeller.',
        },
        {
          type: 'p',
          text: 'Count hoses from the card, not from habit. Suction ratings are 10 BPM on 4 inch, 22 BPM on 6 inch, and 40 BPM on 8 inch. Dirty-side ratings are higher: 15, 30, and 55 BPM. Size the two sides separately. A blender that has enough discharge hose can still cavitate if the suction side is short.',
        },
        { type: 'figure', figure: 'hose-velocity' },
        {
          type: 'p',
          text: 'Long suction, tight bends, or low tank head cut what a hose can deliver. The field range is 15 to 20 percent. The hose-count card applies 18 percent when the derate toggle is on. After that cut, a 4 inch suction hose is 8.2 BPM, a 6 inch hose is 18.04 BPM, and an 8 inch hose is 32.8 BPM. Recount the hoses with those lower rates.',
        },
        {
          type: 'p',
          text: 'Thick gel and high-vapor-pressure fluids are harder to pull than water. If suction pressure falls as viscosity or vapor pressure rises, add hose capacity or drop rate. Do not keep the water hose count on a fluid that is already flattening the hose.',
        },
      ],
    },
    {
      id: 'aux-equip-experienced-suction',
      heading: 'Cavitation starts on the suction side',
      blocks: [
        {
          type: 'p',
          text: 'A centrifugal needs enough suction head to keep the impeller full. If that head is short, vapor pockets form at the eye. The pump gets noisy, boost falls, and the discharge rate wanders. The high-pressure pumps then see air or a broken liquid column. Restore suction first. Closing a discharge valve a little can stop the noise, but it also cuts the rate the well is supposed to receive.',
        },
        {
          type: 'p',
          text: 'Watch the tub with the suction gauge. A falling tub and a steady dirty-rate demand usually mean the clean side is not keeping up. A full tub with falling boost can mean the discharge pump is cavitating, the agitator is pulling air, or a dump valve is cracked open. Name which side is short before you change a setpoint.',
        },
        {
          type: 'list',
          items: [
            'Confirm tank valves are open and the tank is not pulling a vortex.',
            'Look for a flattened hose, a sharp bend, or a coupling sucking air.',
            'Check that the suction strainer or manifold is not packed with debris.',
            'Drop rate if boost keeps falling after the suction side is restored.',
          ],
        },
      ],
    },
    {
      id: 'aux-equip-experienced-bucket',
      heading: 'A timed catch checks the additive pump',
      blocks: [
        {
          type: 'p',
          text: 'The meter can be wrong, the efficiency entry can be wrong, or the catch can be short. A timed bucket test compares the stopwatch with the time the setpoint requires. Target gallons per minute equal clean barrels per minute times 0.042 times the gallons-per-thousand setpoint. The configuration card multiplies that rate by efficiency divided by 100.',
        },
        {
          type: 'formula',
          expression: 'Seconds = 60 × gallons ÷ (BPM × 0.042 × GPT)',
          variables: [
            { symbol: 'gallons', meaning: 'Volume of the catch' },
            { symbol: 'BPM', meaning: 'Clean rate while the catch is taken' },
            { symbol: 'GPT', meaning: 'Additive setpoint in gallons per thousand gallons' },
          ],
        },
        { type: 'figure', figure: 'bucket-fill-time' },
        {
          type: 'p',
          text: 'The chart is a 5.00 gallon catch at 1.00 GPT. At 40 BPM the fill should take 178.6 seconds. If the bucket fills early, the additive pump is ahead of the setpoint. New efficiency equals current efficiency times estimated time divided by actual time. Repeat the catch after the change. One short catch is not a calibration.',
        },
        {
          type: 'p',
          text: 'Progressive-cavity additive pumps need a flooded suction. Keep the chemical tank above the pump inlet, and use a suction hose large enough to feed the rate. Running the pump dry damages the stator. Air in the chemical also fools a Coriolis meter, so a jumping additive rate with a steady clean rate is often air, not a sudden change in the well.',
        },
      ],
    },
    {
      id: 'aux-equip-experienced-screws',
      heading: 'Sand screws deliver pounds, not a guessed RPM',
      blocks: [
        {
          type: 'p',
          text: 'Sand rate in pounds per minute is clean barrels per minute times 42 times PPA. Screw speed is that sand rate divided by the calibrated pounds per revolution. Two screws share the demand. The total RPM is what matters, then the blender splits it. If the densometer is light while the screws are at the calculated speed, the calibration is wrong, the sand is wet, or the meter is wrong.',
        },
        {
          type: 'formula',
          expression: 'RPM = (BPM × 42 × PPA) ÷ lb/rev',
          variables: [
            { symbol: 'BPM', meaning: 'Clean rate' },
            { symbol: 'PPA', meaning: 'Pounds of sand per clean gallon' },
            { symbol: 'lb/rev', meaning: 'Calibrated pounds delivered by one screw revolution' },
          ],
        },
        {
          type: 'p',
          text: 'Pounds per revolution change with bulk density and with the screw on the unit. Recalibrate when the proppant type changes. A belt or a sand box still has to match the blender demand. Wet sand bridges and changes screw output. Report moisture before anyone raises auger speed to hide a light densometer.',
        },
        {
          type: 'p',
          text: 'After a stage, if design sand and actual sand disagree and the miss is calibration rather than a missed cut, correct pounds per revolution before the next stage. New pounds per revolution equal old pounds per revolution times actual sand divided by design sand. Do not wait for a weight-up at the end of the day to discover the screw was light all afternoon.',
        },
      ],
    },
    {
      id: 'aux-equip-experienced-dry',
      heading: 'Dry additive and the tub have to stay in range',
      blocks: [
        {
          type: 'p',
          text: 'Dry additive screws are calibrated in pounds per revolution for the product in the hopper. Sack-fed hoppers run empty if nobody watches them. An eductor can pull dry additive into the tub, but on a high rate it can also pull air and drop boost. Gravity feed avoids that air if the unit is set up for it.',
        },
        {
          type: 'p',
          text: 'The agitator speed rises with sand concentration on many blenders. The old course used a default near 40 rpm with no sand and about 4 rpm more for each pound per gallon. Treat that as background. The blender program and the operator set the speed on this unit. Your check is the tub: sand stays suspended, and the surface does not pull a vortex.',
        },
        {
          type: 'p',
          text: 'Clean the dry-additive hopper and screw after the job. Product left in the feeder hardens and can stop the screw on the next stage. The same habit applies to sand left in a screw housing. A locked screw is a downtime problem and a hand-injury problem if someone tries to free it while the hydraulics are live.',
        },
      ],
    },
    {
      id: 'aux-equip-experienced-hydraulic',
      heading: 'One hydraulic system drives most of the blender',
      blocks: [
        {
          type: 'p',
          text: 'The engine drives hydraulic pumps. Those pumps supply the screws, centrifugals, agitator, additive pumps, and screw lift. Low oil, dirty filters, or hot oil can slow several of those loads together. If screws, boost, and agitator all fade at once, look at the hydraulic system before you recalibrate each load.',
        },
        {
          type: 'p',
          text: 'Keep the reservoir clean when oil is added. A dirty funnel puts wear into every motor on the unit. Watch oil temperature against the blender manual. If temperature climbs out of range, call the mechanic. Do not open a cooler or a filter housing while the circuit is pressurized.',
        },
        {
          type: 'p',
          text: 'Welding near the blender can upset electronic meters and controls. If rate, density, or additive readings jump during nearby welding, tell the blender operator and the welder. Do not assume the fluid changed. Confirm the meters after the welding stops.',
        },
      ],
    },
    {
      id: 'aux-equip-experienced-hose-care',
      heading: 'Hose condition changes the rate the card assumes',
      blocks: [
        {
          type: 'p',
          text: 'The hose-count rates assume a sound hose, a short run, and a flooded suction. A kink, a soft spot, or a coupling that has started to slip cuts capacity even when the count looks right. Walk the suction line after the tanks are opened and before rate comes up. A hose that flattens at 20 BPM will not recover just because the card said the count was enough.',
        },
        {
          type: 'p',
          text: 'Discharge hose contracts a little when it is pressurized. Leave slack so the coupling is not pulled sideways. A hose stretched tight between the blender and the manifold fails at the ferrule. Covers belong on discharge hose when the procedure calls for them, especially with flammable fluid, because a spray can reach an engine intake.',
        },
        {
          type: 'p',
          text: 'Do not mix a suction hose into a discharge spot to make up a shortage. Suction hose is built to resist collapse. Discharge hose is built to hold boost pressure. Using the wrong hose is a failure waiting for the first rate step. If the right hose is not on location, tell the supervisor before the job starts.',
        },
      ],
    },
    {
      id: 'aux-equip-experienced-additive',
      heading: 'Additive pumps fail in a few repeatable ways',
      blocks: [
        {
          type: 'p',
          text: 'Prime the pump before the stage, and watch the tank so it does not run empty while the meter still shows a rate.',
        },
        {
          type: 'p',
          text: 'The stator material has to match the chemical. A stator that swells or softens in the product will lose rate and shed rubber into the fluid. The blender manual and the chemical SDS decide the stator. Do not swap a stator because it was the spare on the truck.',
        },
        {
          type: 'p',
          text: 'Minimum controllable rate on these pumps is often about one tenth of the maximum. A tiny GPT at a low clean rate can sit below that minimum. If the catch will not hold steady, the pump may be too large for the rate, not merely out of calibration. Tell the chemical hand. Do not chase a hunting pump with repeated efficiency changes.',
        },
        {
          type: 'p',
          text: 'A Coriolis meter on the additive line is accurate when the tube is full of liquid. Air slugs make the rate jump. Thick chemical can also sit outside the meter’s range. If the meter jumps and the catch is steady, trust the catch and check for air. If both jump, the pump or the suction is the problem.',
        },
      ],
    },
    {
      id: 'aux-equip-experienced-symptoms',
      heading: 'Read the symptom against the side that is short',
      blocks: [
        {
          type: 'table',
          table: {
            caption: 'Blender symptoms and the first check',
            headers: ['What you see', 'First check'],
            rows: [
              ['Boost falling, pump noisy', 'Suction hoses, tank head, air at a coupling'],
              ['Tub falling, dirty rate held', 'Clean-side rate versus dirty-side demand'],
              ['Densometer light, screws at RPM', 'Pounds per revolution, wet sand, meter'],
              ['Additive meter jumping', 'Air in the chemical, dry suction, meter size'],
              ['Screws and boost fade together', 'Hydraulic oil level, filters, temperature'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Make one change at a time. If you add hoses, lower agitator speed, and change efficiency together, the next reading will not tell you which change worked. Record the rate, the catch time, and the screw calibration before and after the correction.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'aux-e-derate',
      title: '4 inch suction hoses after an 18 percent derate',
      scenario: 'Clean rate is 55 BPM. The suction run is long and low-head, so the card derates 4 inch suction from 10 BPM to 8.2 BPM. How many 4 inch suction hoses?',
      formula: 'Hose count = rate ÷ derated BPM per hose, rounded up',
      steps: [
        { label: 'Derated capacity', detail: '10 × (1 − 0.18) = 8.2 BPM per hose.' },
        { label: 'Divide', detail: '55 ÷ 8.2 = 6.71.' },
        { label: 'Round up', detail: 'Use 7 hoses.' },
      ],
      answer: '7 × 4 inch suction hoses',
    },
    {
      id: 'aux-e-bucket',
      title: 'Bucket time and a new efficiency',
      scenario: 'A 3.00 gallon catch at 28 BPM and 1.50 GPT should take a calculated time. The catch actually finishes in 96 seconds. Current efficiency is 100. Find the estimated time, the percent error, and the new efficiency.',
      formula: 'Seconds = 60 × gallons ÷ (BPM × 0.042 × GPT). New efficiency = current efficiency × estimated ÷ actual.',
      steps: [
        { label: 'Target GPM', detail: '28 × 0.042 × 1.50 = 1.764 GPM.' },
        { label: 'Estimated time', detail: '60 × 3.00 ÷ 1.764 = 102.0 seconds.' },
        { label: 'Percent error', detail: '(102.0 ÷ 96 − 1) × 100 = 6.3 percent fast.' },
        { label: 'New efficiency', detail: '100 × 102.0 ÷ 96 = 106.3.' },
      ],
      answer: '102.0 seconds estimated; new efficiency 106.3',
    },
    {
      id: 'aux-e-screw',
      title: 'Screw RPM from rate, PPA, and pounds per revolution',
      scenario: 'Clean rate is 44 BPM, concentration is 2.0 PPA, and the calibrated screws deliver 38 lb/rev in total. Find sand rate and total screw RPM.',
      formula: 'lb/min = BPM × 42 × PPA. RPM = lb/min ÷ lb/rev.',
      steps: [
        { label: 'Sand rate', detail: '44 × 42 × 2.0 = 3,696 lb/min.' },
        { label: 'RPM', detail: '3,696 ÷ 38 = 97.3 RPM.' },
      ],
      answer: '3,696 lb/min; 97.3 RPM total screw speed',
    },
    {
      id: 'aux-e-gpm',
      title: 'Crosslinker gallons per minute',
      scenario: 'Clean rate is 44 BPM and crosslinker is set at 1.6 GPT. Find the additive pump rate at efficiency 100.',
      formula: 'GPM = BPM × 0.042 × GPT',
      steps: [
        { label: 'Thousand gallons per minute', detail: '44 × 0.042 = 1.848.' },
        { label: 'Apply the setpoint', detail: '1.848 × 1.6 = 2.957 GPM.' },
      ],
      answer: '2.96 GPM of crosslinker',
    },
  ],
  troubleshooting: [
    {
      see: 'Boost pressure falling and dirty rate noisy',
      cause: 'Cavitation from poor suction, air in the tub, or an overspeed agitator',
      action: 'Restore suction, lower agitator speed if the tub is aerated, and drop rate if needed.',
    },
    {
      see: 'Densometer PPA low while screws are at RPM',
      cause: 'Wrong pounds per revolution, wet sand, or a density meter error',
      action: 'Check the calibration and the sand. Do not raise RPM until the miss is named.',
    },
    {
      see: 'Additive catch finishes early',
      cause: 'Fine adjust high, wrong setpoint, or a short catch volume',
      action: 'Repeat the catch, then enter the new efficiency from estimated time divided by actual time.',
    },
    {
      see: 'Screws, agitator, and boost all fade',
      cause: 'Hydraulic oil low, dirty, or hot',
      action: 'Check the hydraulic system with the mechanic. Do not recalibrate every load first.',
    },
  ],
  selfCheck: [
    {
      question: 'What suction rate does the card use for one 6 inch hose before derate?',
      answer: '22 BPM.',
    },
    {
      question: 'A long suction run derates 4 inch hose to 8.2 BPM. How many hoses does 55 BPM need?',
      answer: 'Seven hoses.',
    },
    {
      question: 'The bucket fills faster than the estimated time. What does that mean?',
      answer: 'The additive pump is delivering more than the theoretical rate. Enter the new efficiency from the card and repeat the catch.',
    },
    {
      question: 'How do you find total screw RPM?',
      answer: 'Multiply clean BPM by 42 and by PPA, then divide by pounds per revolution.',
    },
    {
      question: 'Boost is falling and the suction hose is flat. What do you restore first?',
      answer: 'Suction. Do not chase rate while the centrifugal is starving.',
    },
    {
      question: 'Why can a dry additive pump destroy its stator?',
      answer: 'The pump is built to run wet. Running it dry ruins the liner.',
    },
  ],
  calculatorLinks: [
    { label: 'Hose count', tab: 'hp', toolId: 'hp__suction-discharge-hose-count' },
    { label: 'Bucket test adjustments', tab: 'blender', toolId: 'blender__bucket-test-time-adjustments' },
    { label: 'Screw concentration', tab: 'blender', toolId: 'blender__screw-concentration-total-auger-rpm' },
    { label: 'Open Blender calculators', tab: 'blender' },
  ],
  keywords: 'blender experienced suction derate cavitation bucket test screw ppr coriolis turbine hydraulic silica',
};

export const AUX_EQUIP_SEASONED: FieldBulletin = {
  id: 'aux-equip-seasoned',
  section: 'aux-equip',
  level: 'seasoned',
  topic: 'aux-equip',
  sectionLabel: 'Blender Aux',
  title: 'Blender Hydraulics and Manifold Behavior',
  subtitle: 'Parallel and series centrifugals, water hammer, slurry head, and meter diagnosis',
  readMinutes: 15,
  accent: PURPLE,
  accentSoft: PURPLE_SOFT,
  presentation: 'manual',
  outcomes: [
    'Convert a centrifugal head into psi for the fluid actually in the pump.',
    'Choose parallel or series operation from the rate and head the manifold needs.',
    'Separate a meter fault from a real change in rate, density, or suction head.',
  ],
  tldr: [
    'Parallel centrifugals add rate at about the same head. Series centrifugals add head at about the same rate.',
    'Closing a discharge valve too fast can split a pump case. Slow the pump and close valves gradually.',
    'A centrifugal makes the same head on heavier fluid, so the gauge reads more psi. Sand and viscosity can still cut the head the pump delivers.',
  ],
  concepts: [
    'Head is the centrifugal rating. Psi depends on density.',
    'Available suction head must cover required suction head.',
    'Parallel operation adds rate. Series operation adds head.',
    'Water hammer is a sudden stop of the fluid column.',
    'A meter diagnosis starts with a second measurement, not with a new setpoint.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'Water hammer can split a case',
      body: 'A discharge valve closed too fast can crack a centrifugal case. Bring the pump down and move the valve slowly. Do not stand over the case while a valve is being moved.',
    },
    {
      tone: 'amber',
      title: 'Series pumps raise case pressure',
      body: 'The second pump in series sees the first pump’s discharge on its suction. Stay inside the case working pressure. A dresser sleeve can part if the line is not restrained.',
    },
  ],
  sections: [
    {
      id: 'aux-equip-seasoned-head',
      heading: 'Head stays with the pump. Psi follows density.',
      blocks: [
        {
          type: 'p',
          text: 'A centrifugal curve is drawn in head, feet of fluid. The impeller adds energy per pound of fluid. Pressure in psi is that head times density. The wellbore calculators use 0.05195, so psi equals density in pounds per gallon times head in feet times 0.05195. At the same head, heavier fluid makes more psi, not less.',
        },
        {
          type: 'formula',
          expression: 'psi = density × head in feet × 0.05195',
          variables: [
            { symbol: 'density', meaning: 'Fluid density in pounds per gallon' },
            { symbol: 'head', meaning: 'Head the pump is making, in feet of fluid' },
            { symbol: '0.05195', meaning: 'The hydrostatic constant used by the calculators' },
          ],
        },
        { type: 'figure', figure: 'head-to-psi' },
        {
          type: 'p',
          text: 'The chart holds head at 120 ft. Water near 8.34 lb/gal makes about 52.0 psi. A 10.2 lb/gal slurry at that same head makes 63.6 psi. The gauge rises because the fluid is heavier. That is not a free gain in pump performance. Horsepower also rises with density, because the pump is lifting more mass.',
        },
        {
          type: 'p',
          text: 'Abrasive slurry wears the impeller and the wear rings. Thick fluid raises friction in the suction hose and in the pump. Those losses can drop the head the pump makes, so boost can fall even though the density conversion would have raised psi at the old head. Read head, density, and wear together. Do not treat a falling boost as proof that heavier fluid always lowers pressure.',
        },
      ],
    },
    {
      id: 'aux-equip-seasoned-npsh',
      heading: 'Suction head is a margin, not a slogan',
      blocks: [
        {
          type: 'p',
          text: 'Required suction head is the margin the pump needs at the eye. Available suction head is what the tanks, the fluid level, and the suction losses actually provide. Available head has to stay at or above required head. Field crews are not expected to calculate the full margin on every hose, but they are expected to see what steals it: high rate, long hose, elbows close to the pump, low tank level, and vapor from a hot or gassy fluid.',
        },
        {
          type: 'p',
          text: 'Friction loss is the term the crew can change fastest. More hoses, shorter hoses, and fewer sharp bends raise available suction head. An intermediate high place in the hose traps air and drops the margin even when the tank gauge looks fine. Uneven flow into the eye upsets hydraulic balance and can lead to cavitation, vibration, and shaft or bearing damage.',
        },
        {
          type: 'p',
          text: 'If the margin is short, reduce rate or add suction capacity. Throttling the discharge can quiet a cavitating pump, but the well then receives less rate than the design. Use that only as a temporary control while the suction side is corrected, and only within the job procedure.',
        },
      ],
    },
    {
      id: 'aux-equip-seasoned-parallel',
      heading: 'Parallel adds rate. Series adds head.',
      blocks: [
        {
          type: 'p',
          text: 'Two matched centrifugals in parallel keep about the head of one pump and add their rates. Two matched pumps in series keep about the rate of one pump and add their heads. Manifold friction makes the real result lower than the ideal sum. The pumps should be fairly equal. A weak pump in parallel can be pushed backward if the pair is run at high head and low rate.',
        },
        { type: 'figure', figure: 'parallel-series' },
        {
          type: 'p',
          text: 'The figure uses the pair named in the caption. Side by side, the rates add and the head stays near one pump. End to end, the heads add and the rate stays near one pump, before manifold loss. A booster trailer feeding the blender suction is a series arrangement. Two pumps discharging into one tank from separate suctions is a parallel arrangement.',
        },
        {
          type: 'list',
          items: [
            'In parallel, watch the suction manifold so one pump does not starve.',
            'In series, check the second pump case rating against the combined head.',
            'Do not run unmatched pumps in parallel at high head and low capacity.',
            'Restrain dresser sleeves and other non-shouldered connections.',
          ],
        },
      ],
    },
    {
      id: 'aux-equip-seasoned-hammer',
      heading: 'Water hammer is a sudden stop, not a slow pressure rise',
      blocks: [
        {
          type: 'p',
          text: 'If a discharge valve slams shut, the fluid column stops and the pressure surge runs back to the pump. The case is often the weak part. A typical hammer crack runs around the case centerline. The first event may only weaken the case. The next event can split it. A surge chamber can reduce the spike. It does not make a slammed valve safe.',
        },
        {
          type: 'p',
          text: 'Bring speed down before a discharge valve is moved. The same habit applies when a blender discharge hose is being isolated. High velocity in a short hose makes the stop more violent. Keep discharge velocity inside the hose-count limits, and do not use a fast valve as a rate control.',
        },
      ],
    },
    {
      id: 'aux-equip-seasoned-slurry',
      heading: 'Slurry changes both the load and the reading',
      blocks: [
        {
          type: 'p',
          text: 'As PPA climbs, slurry density climbs and slurry rate climbs above clean rate. The discharge hoses and the dirty meter see the slurry rate, not the clean rate. Hose count on the dirty side uses that slurry rate. A clean-side hose count copied onto the dirty side will be short once sand is in the fluid.',
        },
        {
          type: 'p',
          text: 'The densometer reads slurry density. Convert that reading back to PPA with the base-fluid density and the sand volume factor before you argue with the screws. A densometer that is slow to respond can hide a sand slug until the slug is already in the discharge hose. Compare the densometer with screw speed and with the dirty-rate change when sand starts.',
        },
        {
          type: 'p',
          text: 'Heavier slurry raises the psi that a given head produces, and it raises the horsepower the hydraulic drive must supply. If boost in psi holds steady while density climbs, the pump may actually be making less head. Convert the gauge to head before you decide the centrifugal is healthy.',
        },
      ],
    },
    {
      id: 'aux-equip-seasoned-meters',
      heading: 'Diagnose the meter before you move the process',
      blocks: [
        {
          type: 'p',
          text: 'A turbine meter, a magnetic meter, and a Coriolis meter fail in different ways. Air, coating, a worn bearing, or a meter sized for the wrong rate can all move the displayed number. A Coriolis meter is sensitive to entrained air. A magnetic meter needs a conductive fluid. A turbine meter wears and can read low after sand service.',
        },
        {
          type: 'p',
          text: 'Use a second measurement. A tank strap, a timed catch, a screw calibration, or a second meter can confirm or reject the first reading. If the strap and the catch agree and the meter does not, the meter or its installation is the fault. If the meter and the catch agree and the design does not, the process is the fault.',
        },
        {
          type: 'table',
          table: {
            caption: 'Meter symptoms that are easy to misread',
            headers: ['Reading', 'Likely first split'],
            rows: [
              ['Additive rate jumps, clean rate steady', 'Air in the chemical or a dry suction'],
              ['Dirty rate noisy, tub full', 'Cavitation, sand slug, or a failing meter'],
              ['Density lags the sand start', 'Meter delay, then a real concentration change'],
              ['pH jumps after a water change', 'Probe calibration or a real fluid change'],
            ],
          },
        },
      ],
    },
    {
      id: 'aux-equip-seasoned-case',
      heading: 'Case pressure is a separate limit from head',
      blocks: [
        {
          type: 'p',
          text: 'Head tells how much energy the impeller added. Case pressure is the pressure the housing actually sees, including the pressure already on the suction. A series pump can be inside its head rating and still be over its case rating if the first pump has already raised suction pressure. Read the case limit from the pump nameplate or the OEM manual before the second pump is put online.',
        },
        {
          type: 'p',
          text: 'A booster feeding the blender is useful when tank head is poor or the suction run is long. It is not a way to ignore hose count. The booster still needs a flooded suction, and the blender suction still needs enough hose for the rate. If the booster trips, the blender sees the unboosted suction immediately. Plan the rate step so a booster trip does not cavitate the blender and then the frac pumps.',
        },
        {
          type: 'p',
          text: 'Parallel pumps need a suction manifold that feeds both eyes. A shared suction that is short will starve the weaker pump first. Watch both discharge pressures. If one pump’s discharge falls while the other rises, stop and find the starved suction or the mismatched pump before the low pump is driven backward.',
        },
      ],
    },
    {
      id: 'aux-equip-seasoned-speed',
      heading: 'Speed, head, and horsepower move together',
      blocks: [
        {
          type: 'p',
          text: 'A faster impeller makes more head and asks for more horsepower. A slower impeller does the opposite. The blender hydraulic drive has a limit. If the dirty pump is already at that limit, asking for more boost will not create it. The symptom is a pump that will not speed up while the tub is full and the suction is flooded.',
        },
        {
          type: 'p',
          text: 'Horsepower on a centrifugal curve is usually drawn for water. If the fluid is heavier, multiply by specific gravity to estimate the power the pump needs at the same head and rate. Sand slurry is heavier than water, so the hydraulic drive works harder even when the gauge in psi looks only modestly higher. Watch hydraulic oil temperature and pump speed together when PPA climbs.',
        },
        {
          type: 'p',
          text: 'Do not read a higher psi on heavier fluid as proof that the pump gained capacity. If head fell while psi held steady, the pump lost performance. Wear, viscosity, and air are the usual causes.',
        },
        {
          type: 'formula',
          expression: 'Head in feet = psi ÷ (density × 0.05195)',
          variables: [
            { symbol: 'psi', meaning: 'Gauge pressure the pump is making above suction' },
            { symbol: 'density', meaning: 'Fluid density in pounds per gallon' },
          ],
        },
      ],
    },
    {
      id: 'aux-equip-seasoned-limits',
      heading: 'The manifold has more than one limit',
      blocks: [
        {
          type: 'p',
          text: 'Rate is limited by hose velocity, by suction head, by blender hydraulic power, and by the high-pressure pumps. The lowest of those limits governs. A blender that can mix the sand can still be the limit if suction hose or boost cannot feed the pumps. Write the governing limit on the pre-job sheet so the deck does not discover it at the first rate step.',
        },
        {
          type: 'p',
          text: 'Zipper and simul-frac pads change the blender load. Zipper alternates wells. Simul-frac splits rate between wells at the same time. The blender still has to feed the pumps that are online. Recount hoses and boost when the active pump count or the active well changes. Do not assume yesterday’s hose count covers today’s split.',
        },
        {
          type: 'p',
          text: 'Company procedure controls who may change a blender setpoint, who may enter the hose area, and when a meter may be bypassed. Current OEM manuals control pump curves, case ratings, and hydraulic limits. This bulletin gives the relationships. It does not replace those documents.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'aux-s-head-psi',
      title: 'Psi from 120 ft of head on a 10.2 pound slurry',
      scenario: 'A centrifugal is making 120 ft of head on 10.2 lb/gal slurry. Find the discharge pressure.',
      formula: 'psi = density × head × 0.05195',
      steps: [
        { label: 'Multiply density by head', detail: '10.2 × 120 = 1,224.' },
        { label: 'Apply the constant', detail: '1,224 × 0.05195 = 63.5868 psi.' },
      ],
      answer: '63.6 psi',
    },
    {
      id: 'aux-s-water-psi',
      title: 'The same head on 8.34 pound water',
      scenario: 'The same 120 ft of head is now on 8.34 lb/gal water. Find the discharge pressure and compare it with the slurry case.',
      formula: 'psi = density × head × 0.05195',
      steps: [
        { label: 'Multiply', detail: '8.34 × 120 = 1,000.8.' },
        { label: 'Apply the constant', detail: '1,000.8 × 0.05195 = 51.99156 psi.' },
        { label: 'Compare', detail: 'The slurry gauge is higher by about 11.6 psi at the same head.' },
      ],
      answer: '52.0 psi on water; the slurry reads higher at the same head',
    },
    {
      id: 'aux-s-parallel',
      title: 'Ideal parallel and series output',
      scenario: 'Two matched pumps each deliver 500 gal/min at 120 ft of head. Find ideal parallel rate and head, then ideal series rate and head.',
      formula: 'Parallel: rates add, head stays. Series: heads add, rate stays.',
      steps: [
        { label: 'Parallel', detail: '500 + 500 = 1,000 gal/min at 120 ft.' },
        { label: 'Series', detail: 'Head 120 + 120 = 240 ft at 500 gal/min, before manifold loss.' },
      ],
      answer: 'Parallel 1,000 gal/min at 120 ft; series 500 gal/min at 240 ft ideal',
    },
    {
      id: 'aux-s-slurry-hose',
      title: 'Dirty-side hose count after slurry yield',
      scenario: 'Clean rate is 40 BPM. Slurry yield is 1.12, so slurry rate is 44.8 BPM. Discharge is on 4 inch hose at 15 BPM. How many discharge hoses?',
      formula: 'Slurry BPM = clean BPM × yield. Hose count = slurry BPM ÷ 15, rounded up.',
      steps: [
        { label: 'Slurry rate', detail: '40 × 1.12 = 44.8 BPM.' },
        { label: 'Divide', detail: '44.8 ÷ 15 = 2.99.' },
        { label: 'Round up', detail: 'Use 3 discharge hoses. Two hoses would be short.' },
      ],
      answer: '3 × 4 inch discharge hoses',
    },
  ],
  troubleshooting: [
    {
      see: 'Boost psi holds while slurry density climbs',
      cause: 'The pump may be making less head even though the gauge looks steady',
      action: 'Convert psi back to head with the current density before calling the pump healthy.',
    },
    {
      see: 'One parallel pump loses rate while the other gains',
      cause: 'Unequal pumps, a starved suction, or operation at high head and low rate',
      action: 'Check both suctions and the pump match. Do not keep running a pump that is being pushed backward.',
    },
    {
      see: 'Case crack after a valve movement',
      cause: 'Water hammer from a fast discharge closure',
      action: 'Take the pump out of service. Slow future valve movements and inspect the case.',
    },
    {
      see: 'Meter and tank strap disagree',
      cause: 'Meter fault, air, or a bad strap',
      action: 'Confirm with a timed catch or a second meter before changing the process setpoint.',
    },
  ],
  selfCheck: [
    {
      question: 'A centrifugal holds 120 ft of head. What happens to psi if density rises and head stays the same?',
      answer: 'Psi rises, because pressure equals density times head times 0.05195.',
    },
    {
      question: 'What can still cut boost when slurry gets heavier?',
      answer: 'Sand wear and viscosity can reduce the head the pump delivers.',
    },
    {
      question: 'Two matched pumps run in parallel. What adds?',
      answer: 'Rate adds. Head stays about the same as one pump.',
    },
    {
      question: 'Why is a fast discharge-valve closure dangerous?',
      answer: 'It can create water hammer and crack the pump case.',
    },
    {
      question: 'Dirty-side hose count uses which rate?',
      answer: 'Slurry rate, not clean rate.',
    },
    {
      question: 'What is the first split when a meter and a tank strap disagree?',
      answer: 'Take a timed catch or read a second meter, then decide whether the process or the instrument is wrong.',
    },
  ],
  calculatorLinks: [
    { label: 'Hose count', tab: 'hp', toolId: 'hp__suction-discharge-hose-count' },
    { label: 'Clean / slurry conversion', tab: 'blender', toolId: 'blender__clean-slurry-rate-conversion-cfr-yield' },
    { label: 'Open Blender calculators', tab: 'blender' },
  ],
  keywords: 'blender seasoned parallel series centrifugal water hammer npsh slurry head densometer boost',
};
