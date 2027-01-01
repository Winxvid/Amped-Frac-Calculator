import type { FieldBulletin } from '../types';

const BROWN = '#92400e';
const BROWN_SOFT = '#fef3c7';

export const PROPPANTS_GREEN: FieldBulletin = {
  id: 'proppants-green',
  section: 'proppants',
  level: 'green',
  topic: 'proppants',
  sectionLabel: 'Proppants',
  title: 'Proppants for New Hands',
  subtitle: 'What proppant does, the main types, and silica dust',
  readMinutes: 14,
  accent: BROWN,
  accentSoft: BROWN_SOFT,
  presentation: 'manual',
  outcomes: [
    'Tell what proppant does after the pumps stop.',
    'Name sand, resin-coated sand, and ceramic, and read a mesh size from the sand schedule.',
    'Stay clear of sand equipment and silica dust, and call when a belt, screw, or dust control fails.',
  ],
  tldr: [
    'Proppant is the solid that holds the crack open after the pumps stop so oil and gas can flow.',
    'Common kinds are sand, resin-coated sand, and ceramic. Mesh size is on the sand schedule.',
    'Sand dust can carry a lung hazard called silica. Stay upwind and follow the silica plan.',
  ],
  concepts: [
    'Proppant keeps the fracture from closing.',
    'The pad is the first fluid, and it has no planned sand.',
    'Mesh size tells how coarse or fine the grains are.',
    'Sand handling equipment can catch a hand or clothing.',
    'Silica dust can hurt lungs. It is not ordinary dirt.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'Silica dust',
      body: 'Sand dust can carry respirable crystalline silica. That means tiny silica bits small enough to breathe deep into the lungs. OSHA, the workplace safety agency, sets an 8-hour limit of 50 µg/m³. The action level is 25 µg/m³. Keep upwind of movers, belts, and the hopper. Wear the respirator named on the JSA when the exposure plan calls for it. A JSA is the job safety sheet.',
    },
    {
      tone: 'amber',
      title: 'Stay clear of sand equipment',
      body: 'Belts, screws, boxes, and dump points can catch clothing or a hand. Do not clear a jam on moving equipment. Stop it under the procedure first.',
    },
  ],
  sections: [
    {
      id: 'prop-green-why',
      heading: 'Why the well needs proppant',
      blocks: [
        {
          type: 'p',
          text: 'A fracture is a crack in the rock. Pump pressure opens that crack. When the pumps stop, the rock tries to close. Proppant is the solid we put in the crack so it stays open. Oil and gas then flow through the packed grains to the well. If the crack closes, that path is lost. That is true even when the pumps placed the fluid the right way.',
        },
        {
          type: 'p',
          text: 'The pad is the fluid pumped before any sand. The pad has no planned proppant. Its job is to open the crack and make it longer. Later slurry then has a path. Slurry is fluid mixed with sand. Do not treat the pad as a sand step that started early. Sand starts when the pump schedule says sand starts.',
        },
        {
          type: 'p',
          text: 'Some jobs use two fine sizes. Mesh is a size name for the grains. When both fine sizes are used, 100 mesh goes first. Then 40/70 follows. The finer sand is pumped first. The coarser sand comes after. The sand schedule sets the order and the amounts. A new hand does not change that order.',
        },
      ],
    },
    {
      id: 'prop-green-types',
      heading: 'Sand, resin-coated sand, and ceramic',
      blocks: [
        {
          type: 'p',
          text: 'Most land jobs use sand. Local sand and finer mesh sizes are common with slickwater. Slickwater is thin water with a friction reducer. A coarser sand may be used when the job design wants more open space in the pack. The fluid also has to be able to carry that coarser sand. The sand schedule names the sand. Do not swap a pile just because it looks the same.',
        },
        {
          type: 'p',
          text: 'Resin-coated sand has a coating on each grain. The coating can help grains stick together. It can also help grains resist crush. That depends on the product. Ceramic proppant is made in a plant. It is used when the rock squeezes hard enough to crush ordinary sand. Ceramic is heavier. It also moves differently in the sand equipment.',
        },
        {
          type: 'p',
          text: 'Mesh numbers tell size. A 20/40 sand is coarser than a 40/70 sand. The two numbers are sieve sizes. A sieve is a screen with holes of a set size. Finer sand is easier to carry in thin fluid. It can also enter narrower openings. Coarser sand needs more help from the fluid to stay moving.',
        },
      ],
    },
    {
      id: 'prop-green-yield',
      heading: 'Sand in the fluid changes the slurry',
      blocks: [
        {
          type: 'p',
          text: 'Proppant concentration means pounds of sand in each gallon of clean fluid. Clean fluid is the liquid before sand is added. Adding sand makes more gallons of slurry than the clean fluid alone. That happens because the sand takes up space. Slurry yield is how many gallons of slurry you get from one gallon of clean fluid.',
        },
        { type: 'figure', figure: 'slurry-yield-ppa' },
        {
          type: 'p',
          text: 'The chart uses sand with specific gravity 2.65. Specific gravity tells how heavy the grain is compared with water. At 2.5 pounds per gallon the yield is 1.113. Each clean gallon becomes 1.113 gallons of slurry. The dirty-side rate is the slurry rate after sand is added. That dirty-side rate is higher than the clean-side rate. Watch the tub and the discharge hoses when sand starts.',
        },
      ],
    },
    {
      id: 'prop-green-handling',
      heading: 'How sand gets to the blender',
      blocks: [
        {
          type: 'p',
          text: 'Sand arrives by truck. Screws, belts, or boxes move it into the blender. The blender is the machine that mixes sand into the fluid. Stay clear of the dump point and the moving equipment. Dust is worst at transfer points. Dust is also bad when wind blows across an open belt or hopper. A hopper is the bin that feeds sand.',
        },
        {
          type: 'p',
          text: 'Dust from those transfer points is a silica exposure. Stay on the upwind side. Follow the exposure plan. Do not treat the dust as ordinary dirt.',
        },
        {
          type: 'p',
          text: 'Wet sand clumps and bridges. A bridge is a stuck arch of sand that will not fall. Report wet loads, clumps, and a hopper that is not feeding. Do not climb a sand box. Do not reach into a screw to break a bridge. The equipment is stopped and isolated under the procedure before anyone clears a jam.',
        },
      ],
    },
    {
      id: 'prop-green-schedule',
      heading: 'Read the sand schedule before the stage',
      blocks: [
        {
          type: 'p',
          text: 'The sand schedule names the proppant type, the mesh, the concentration steps, and the total pounds. Check that the sand on location matches that schedule before the stage. A wrong mesh can still look like ordinary sand in the hopper.',
        },
        {
          type: 'list',
          items: [
            'Type: sand, resin-coated sand, or ceramic.',
            'Mesh: the size range on the sand schedule.',
            'Concentration: pounds per gallon of clean fluid.',
            'Order: pad first, then the sand steps in the pump schedule order.',
          ],
        },
        {
          type: 'p',
          text: 'If the sand on location does not match the sand schedule, stop and call the supervisor. Do not pump a substitute because the trucks are already spotted.',
        },
      ],
    },
    {
      id: 'prop-green-quality',
      heading: 'What a good grain looks like',
      blocks: [
        {
          type: 'p',
          text: 'Proppant grains should be round and nearly ball-shaped. Angular grains pack tighter. They leave less open space for flow. A new hand does not run the lab test. You can still see broken, dirty, or mixed sand in a sample the chemical hand shows you. Report sand that looks wet, muddy, or mixed with trash.',
        },
        {
          type: 'p',
          text: 'Bulk density tells how heavy a pile is for its volume. Specific gravity, explained with the yield chart, tells how heavy the grain itself is. Ceramic is usually heavier than sand. Sand delivery paperwork that names ceramic, next to a pile that looks and handles like ordinary sand, is a mismatch. Call it before the sand enters the blender.',
        },
        {
          type: 'p',
          text: 'Fines and silt in the sand make extra dust. They can also plug the pack later. Heavy dust can mean the sand is dirty. Report it even if the belt is still running.',
        },
        {
          type: 'p',
          text: 'Do not taste, smell, or rub sand to identify it. Read the sand schedule and the sand delivery paperwork. If that paperwork is missing, the load is not ready to pump.',
        },
      ],
    },
    {
      id: 'prop-green-stage',
      heading: 'What changes when sand starts',
      blocks: [
        {
          type: 'p',
          text: 'When sand starts, the tub gets heavier. The dirty-side rate rises above the clean-side rate. That is normal if the concentration matches the sand schedule. A sudden jump is not normal. A tub that overflows is not normal. A hose that starts jumping is not normal. Call the blender operator.',
        },
        {
          type: 'p',
          text: 'Sand in the discharge hoses can settle if the rate falls too low. Do not shut a dirty hose valve on your own to “save” a hose. Valve moves on the dirty side belong to the person assigned to the blender and the pumps.',
        },
        {
          type: 'p',
          text: 'At the end of the sand, the flush pushes the last slurry down the well. The flush is the last clean fluid of the stage. Stay clear of the iron during the flush. The flush is still a pressure job. Sand left in surface lines is cleaned out under the procedure after the well is shut in.',
        },
        {
          type: 'p',
          text: 'If treating pressure climbs fast while sand is in the well, get clear and call the supervisor. A screen-out is when sand packs off and the well cannot take more. A screen-out is a shutdown. Do not walk to the wellhead to watch the pressure gauge.',
        },
      ],
    },
    {
      id: 'prop-green-storage',
      heading: 'Keep sand dry, covered, and identified',
      blocks: [
        {
          type: 'p',
          text: 'Sand that sits open in rain gets wet and clumps. Wet sand bridges in hoppers. It also changes how much sand a screw delivers. Keep loads covered as the procedure requires. Report a wet load before it is dumped into a box that still holds dry sand.',
        },
        {
          type: 'p',
          text: 'Each box or pile should be marked by mesh and type. A box with no mark is not ready to feed the blender. Do not assume the last load is still the sand in the box after a new truck dumps.',
        },
        {
          type: 'p',
          text: 'Spilled sand on a walkway is a slip hazard. It is also a dust source. Do not wash sand into a drain unless the procedure allows it. Shovel or contain the spill as directed. Stay upwind while you do it.',
        },
        {
          type: 'p',
          text: 'At the end of the stage, leftover sand stays in the assigned box. Or it is returned as the procedure says. Do not mix leftover 100 mesh into a 40/70 box to empty a truck. Mixed mesh is a different proppant from either line on the sand schedule.',
        },
        {
          type: 'p',
          text: 'Tell the next hand which boxes were used. Tell which loads were wet. Tell whether any dust control failed. A clean-looking belt can still hide a wet slug that will bridge on the next stage.',
        },
      ],
    },
    {
      id: 'prop-green-people',
      heading: 'People, trucks, and the sand area',
      blocks: [
        {
          type: 'p',
          text: 'Sand trucks back into tight spots. Stay out of the backing path. Wait for the spotter. Do not walk between a truck and a sand box. The driver may not see you.',
        },
        {
          type: 'p',
          text: 'Only assigned people enter the sand area during a dump. Everyone else stays outside the dust and the truck path. If you are not sure whether you are assigned, stay out and ask the supervisor.',
        },
        {
          type: 'p',
          text: 'A sand box hatch is a fall hazard. Do not stand on a hatch. Do not lean into a box to check the level. Use the sight method the procedure names, from the place the procedure allows.',
        },
        {
          type: 'p',
          text: 'If a truck hose or a belt throws sand toward people, stop the transfer and call. Do not wave the truck on because the stage is waiting. A sand injury stops the job longer than a short delay.',
        },
        {
          type: 'p',
          text: 'After the dump, confirm the box hatch is closed. Confirm the truck path is clear before the next truck moves. An open hatch and a moving truck are how people get hurt on a quiet pad.',
        },
        {
          type: 'p',
          text: 'Report a missing guard, a torn dust skirt, or a light that does not work before night sand handling starts. Night dust is harder to see. A missing guard is still a missing guard.',
        },
      ],
    },
    {
      id: 'prop-green-radio',
      heading: 'What to say on the radio',
      blocks: [
        {
          type: 'p',
          text: 'A useful radio call names the place, the sand, and the problem. Say which box, which mesh, and what you see. “Sand looks wrong” does not tell the supervisor whether the mesh, the moisture, or the dust is the issue.',
        },
        {
          type: 'p',
          text: 'If sand starts when the pump schedule still calls for pad, say that plainly. Do not wait to see whether the densometer agrees. A densometer is a meter that reads how heavy the slurry is. Early sand is a placement problem. It is also a safety problem around the blender.',
        },
        {
          type: 'p',
          text: 'If you leave the sand area, tell the person who owns that area. A missing hand during a dump is a safety gap. Do not assume someone saw you walk away.',
        },
        {
          type: 'p',
          text: 'Keep radio traffic short during a dump or a sand start. The blender operator needs to hear a leak or a dust call the first time. Repeat the call if it was not acknowledged. After the call, stay where you can still see the problem until someone acknowledges it. Do not leave the area to find a supervisor in person while the dust or the leak is still active.',
        },
      ],
    },
    {
      id: 'prop-green-stop',
      heading: 'When a new hand stops and calls',
      blocks: [
        {
          type: 'list',
          items: [
            'Sand dust is blowing across the blender or the sand equipment.',
            'A belt, screw, or box is jammed, and someone wants to clear it while it can still move.',
            'The delivered sand is a different mesh or type from the sand schedule.',
            'Wet sand is bridging and the hopper is not feeding.',
            'Sand starts during the pad, before the pump schedule calls for sand.',
          ],
        },
        {
          type: 'p',
          text: 'Stopping means call the supervisor and stay clear. Do not open a dust skirt. Do not climb equipment. Do not change a sand setpoint unless you are assigned that task. Company procedure controls who may enter the sand area.',
        },
      ],
    },
    {
      id: 'prop-green-numbers',
      heading: 'Sand pounds and slurry yield',
      blocks: [
        {
          type: 'p',
          text: 'Sand pounds equal clean barrels times 42 times pounds per clean gallon. One barrel is 42 gallons. The worked stage uses 1,840 clean barrels at 1.75 pounds per gallon. Clean gallons equal 1,840 × 42 = 77,280. Sand equals 77,280 × 1.75 = 135,240 lb. Using slurry barrels in that formula overstates the sand.',
        },
        {
          type: 'p',
          text: 'Slurry yield compares slurry volume with clean volume. For sand with specific gravity 2.65, first find how much space one pound takes. That space number is 1 ÷ (2.65 × 8.33) = 0.0453 gal/lb. The 8.33 is pounds in one gallon of water. At 2.5 pounds per gallon, yield = 1 + 2.5 × 0.0453 = 1.113. One clean gallon becomes 1.113 gallons of slurry.',
        },
        {
          type: 'table',
          table: {
            caption: 'Sand checks from the new-hand examples',
            headers: ['Check', 'Inputs', 'Result'],
            rows: [
              ['Sand pounds', '1,840 bbl × 42 × 1.75', '135,240 lb'],
              ['Yield at 2.5 lb/gal', '1 + 2.5 × 0.0453', '1.113'],
              ['Order', 'Pad, then 100 mesh, then 40/70', 'Pad has no designed sand'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Write clean or slurry beside every volume. A pump schedule that says 1,840 barrels, next to a screw calculation that uses a different volume, will not match. A new hand does not change the sand concentration.',
        },
        {
          type: 'p',
          text: 'At 40 BPM clean, the 2.5 pound cut makes slurry rate 40 × 1.113 = 44.5 BPM. BPM means barrels per minute. The dirty side runs faster than the clean side once sand is in the fluid. A new hand does not change rate to make those two meters match. The difference is the sand volume.',
        },
        {
          type: 'p',
          text: 'Sand for 1,000 clean barrels at 1.75 pounds per gallon is 1,000 × 42 × 1.75 = 73,500 lb. The worked stage is larger than that. That is why the sand total is 135,240 lb. If a calculated sand total is smaller than the clean-barrel estimate, a unit was skipped.',
        },
        {
          type: 'p',
          text: 'If the sand schedule concentration changes from 1.75 to 2.5 pounds per gallon, the sand pounds change. That is true even if the clean barrels stay the same. Do not keep the old sand total after a concentration change. Ask for the new pounds before the cut starts.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'prop-g-pounds',
      title: 'Sand pounds for a clean volume',
      scenario: 'The stage uses 1,840 barrels of clean fluid at 1.75 pounds of sand per clean gallon. How many pounds of sand?',
      formula: 'Sand pounds = clean barrels × 42 × pounds per gallon',
      steps: [
        { label: 'Clean gallons', detail: '1,840 × 42 = 77,280 gal.' },
        { label: 'Sand', detail: '77,280 × 1.75 = 135,240 lb.' },
      ],
      answer: '135,240 pounds of sand',
    },
    {
      id: 'prop-g-yield',
      title: 'Slurry yield at 2.5 pounds per gallon',
      scenario: 'Sand specific gravity is 2.65. Concentration is 2.5 pounds per clean gallon. Find the space one pound takes, then the slurry yield. Use 8.33 lb/gal.',
      formula: 'Find the sand volume factor, then add one to concentration times that factor.',
      steps: [
        { label: 'Space for one pound', detail: '1 ÷ (2.65 × 8.33) = 0.0453 gal/lb.' },
        { label: 'Yield', detail: '1 + 2.5 × 0.0453 = 1.113.' },
      ],
      answer: 'Yield 1.113 gallons of slurry per clean gallon',
    },
    {
      id: 'prop-g-order',
      title: 'Order of the pad and the sand',
      scenario: 'The pump schedule starts with a pad, then 100 mesh, then 40/70. Which fluid has no planned proppant, and which sand goes first?',
      formula: 'Pad first, with no planned sand. If both fine meshes are on the sand schedule, pump 100 mesh before 40/70.',
      steps: [
        { label: 'Pad', detail: 'The pad has no planned proppant.' },
        { label: 'Sand order', detail: '100 mesh is pumped before 40/70.' },
      ],
      answer: 'The pad has no planned proppant; 100 mesh goes before 40/70',
    },
  ],
  troubleshooting: [
    {
      see: 'Dust cloud at the belt or hopper',
      cause: 'Open transfer point, wind, or missing dust control',
      action: 'Stay upwind, keep others out, and report it.',
    },
    {
      see: 'Hopper not feeding',
      cause: 'Wet sand, a bridge, or a stopped screw',
      action: 'Report it. Do not reach into the hopper or the screw.',
    },
    {
      see: 'Delivered sand is the wrong mesh or type',
      cause: 'Wrong mesh or wrong type delivered',
      action: 'Stop and call the supervisor before the stage.',
    },
  ],
  selfCheck: [
    {
      question: 'What does proppant do after the pumps stop?',
      answer: 'It keeps the crack from closing, so the well still has a flow path.',
    },
    {
      question: 'Does the pad carry planned proppant?',
      answer: 'No. The pad has no planned proppant.',
    },
    {
      question: 'When both are used, which sand goes first?',
      answer: 'The finer 100 mesh is pumped before the 40/70.',
    },
    {
      question: 'What is slurry yield at 2.5 pounds per gallon for 2.65 specific gravity sand?',
      answer: '1.113.',
    },
    {
      question: 'What should you do in a sand dust cloud?',
      answer: 'Stay upwind, follow the silica plan, and report it.',
    },
    {
      question: 'How many pounds of sand does the worked clean-volume example require?',
      answer: '135,240 pounds.',
    },
  ],
  calculatorLinks: [
    { label: 'Sand volume', tab: 'sand' },
    { label: 'Clean / slurry conversion', tab: 'blender', toolId: 'blender__clean-slurry-rate-conversion-cfr-yield' },
    { label: 'Open Sand calculators', tab: 'sand' },
  ],
  keywords: 'proppant green hat sand mesh ceramic resin silica dust 100 mesh regional',
};

export const PROPPANTS_EXPERIENCED: FieldBulletin = {
  id: 'proppants-experienced',
  section: 'proppants',
  level: 'experienced',
  topic: 'proppants',
  sectionLabel: 'Proppants',
  title: 'Proppant QC and Delivery',
  subtitle: 'Sampling, mesh checks, slurry yield, and sand-system inspection',
  readMinutes: 14,
  accent: BROWN,
  accentSoft: BROWN_SOFT,
  presentation: 'manual',
  outcomes: [
    'Sample proppant from a flowing stream and check it against the current test standard.',
    'Convert clean rate, concentration, and pounds per revolution into screw speed.',
    'Correct a delivery miss before the next stage.',
  ],
  tldr: [
    'Current proppant tests follow API Standard 19C, which replaced the older API RP 56 / 58 / 60 practices.',
    'Sample from a flowing stream, not from the top of a pile.',
    'If design sand and actual sand disagree, fix the delivery calibration before the next stage.',
  ],
  concepts: [
    'API STD 19C is the current proppant measurement standard.',
    'A pile sample is not a flowing-stream sample.',
    'Yield converts clean volume to slurry volume.',
    'Screw speed follows sand rate and pounds per revolution.',
    'A calibration miss is corrected before the next stage.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'Silica during sampling',
      body: 'Sampling puts you next to sand dust that can carry respirable crystalline silica. OSHA’s 8-hour limit remains 50 µg/m³, with an action level of 25 µg/m³. Work from the upwind side of movers, belts, and the hopper. Wear the respirator named on the JSA when the exposure plan requires it.',
    },
    {
      tone: 'amber',
      title: 'Sample only from the designated point',
      body: 'Take the sample where the procedure says. Do not climb a moving belt or open a pressurized sand line to catch a handful.',
    },
  ],
  sections: [
    {
      id: 'prop-exp-standard',
      heading: 'Test the proppant to the current standard',
      blocks: [
        {
          type: 'p',
          text: 'Older courses used API RP 56, RP 58, and RP 60 for sand and ceramic checks. Current measurement practice follows API Standard 19C. Sieve size, crush, acid solubility, and turbidity are still the questions. The standard that answers them is 19C. Do not write an old recommended-practice number on a new sand schedule as if it were current.',
        },
        {
          type: 'p',
          text: 'A sieve check confirms the mesh range. Too many coarse grains can bridge perforations. Too many fines cut pack conductivity. The sand schedule and the lab report set the accept limits. A field sieve is a check, not a replacement for the required lab tests.',
        },
        {
          type: 'p',
          text: 'Acid solubility and crush tests belong to the lab and the supplier documents. If the sand delivery paperwork is missing, do not assume the sand passed. Hold the load and call the supervisor.',
        },
      ],
    },
    {
      id: 'prop-exp-sample',
      heading: 'Sample the stream, not the top of the pile',
      blocks: [
        {
          type: 'p',
          text: 'Sand segregates. Coarse grains and fine grains do not stay mixed in a pile. A scoop from the top of a pile can miss the fines or the coarse fraction. Sample from a flowing stream, across the stream, as the procedure describes.',
        },
        {
          type: 'p',
          text: 'Label the sample with the load, the time, and the mesh on the sand schedule. An unlabeled bag cannot settle a dispute later. Keep the sample dry and closed. Wet sand in a sample bag changes the sieve result.',
        },
        {
          type: 'p',
          text: 'If the field check disagrees with the sand schedule, stop and call. Do not blend a bad load into a good one to hide the miss. The supervisor decides whether the load is used, blended under a written plan, or rejected.',
        },
      ],
    },
    {
      id: 'prop-exp-yield',
      heading: 'Yield turns clean rate into slurry rate',
      blocks: [
        {
          type: 'p',
          text: 'Absolute volume factor is the gallons of space one pound of sand occupies. For sand, AVF = 1 ÷ (specific gravity × 8.33). Yield = 1 + PPA × AVF. Slurry rate = clean rate × yield. The densometer reads slurry. The screws are set from the clean side.',
        },
        { type: 'figure', figure: 'slurry-yield-ppa' },
        {
          type: 'p',
          text: 'At 2.5 pounds per gallon and specific gravity 2.65, yield is 1.113. A clean rate of 40 BPM becomes about 44.5 BPM of slurry. Hose count and dirty-meter checks use the slurry rate. A clean-rate hose count copied onto the dirty side will be short once sand is in the fluid.',
        },
        {
          type: 'formula',
          expression: 'Slurry BPM = clean BPM × (1 + PPA × AVF)',
          variables: [
            { symbol: 'PPA', meaning: 'Pounds of sand per clean gallon' },
            { symbol: 'AVF', meaning: 'Gallons of space occupied by one pound of sand' },
          ],
        },
      ],
    },
    {
      id: 'prop-exp-screws',
      heading: 'Screw speed follows pounds per revolution',
      blocks: [
        {
          type: 'p',
          text: 'Sand rate in pounds per minute is clean barrels per minute times 42 times PPA. Total screw RPM is that sand rate divided by the calibrated pounds per revolution. Two screws share the demand. The total is what has to match the job design.',
        },
        {
          type: 'formula',
          expression: 'Total RPM = (clean BPM × 42 × PPA) ÷ lb/rev',
          variables: [
            { symbol: 'lb/rev', meaning: 'Calibrated pounds delivered by one screw revolution' },
          ],
        },
        {
          type: 'p',
          text: 'Pounds per revolution change with the proppant and with the screw. Recalibrate when the sand type or mesh changes. Wet sand changes delivery even if the RPM stays the same. If the densometer is light while the screws are at the calculated speed, check moisture and calibration before raising RPM.',
        },
      ],
    },
    {
      id: 'prop-exp-miss',
      heading: 'Correct a sand miss before the next stage',
      blocks: [
        {
          type: 'p',
          text: 'After a stage, compare design sand with actual sand. If the miss is a calibration error, new pounds per revolution equal old pounds per revolution times actual sand divided by design sand. Make that correction before the next stage. Do not wait for a weight-up at the end of the day.',
        },
        {
          type: 'p',
          text: 'A miss can also be a missed cut, a plugged screw, or a meter error. Name the cause before changing the calibration. Raising pounds per revolution because a screw was plugged will overfeed the next stage after the plug is cleared.',
        },
        {
          type: 'p',
          text: 'Record design pounds, actual pounds, the calibration before the stage, and the calibration after the correction. The next stage starts from that record.',
        },
      ],
    },
    {
      id: 'prop-exp-properties',
      heading: 'Properties that change delivery and the pack',
      blocks: [
        {
          type: 'p',
          text: 'Roundness and sphericity describe grain shape. Rounder grains pack with more open space. Angular grains and broken grains pack tighter and make more fines under stress. A delivery with a high broken fraction is not the same proppant the job design assumed.',
        },
        {
          type: 'p',
          text: 'Bulk density matters for box volume and truck weights. Specific gravity matters for absolute volume and for how the grain settles in fluid. A ceramic with a higher specific gravity occupies less volume per pound than sand, so the same pounds per gallon make a different yield. Recalculate yield when the proppant type changes. Do not reuse the sand yield on a ceramic stage.',
        },
        {
          type: 'p',
          text: 'Crush resistance is a lab result at a stated stress. A field hand does not invent a crush number from how the sand looks. If the closure stress on the job design is above the sand’s rating, the seasoned design has to change the proppant. The experienced hand checks that the proppant on location is the one the job design named.',
        },
        {
          type: 'p',
          text: 'Clustering and resin cure depend on temperature and time. A resin-coated load that sat hot may already be partly cured. Follow the supplier limits on the sand delivery paperwork. Do not pump a resin load that the paperwork says is outside those limits.',
        },
      ],
    },
    {
      id: 'prop-exp-lab',
      heading: 'Read the sand delivery paperwork before the sand is used',
      blocks: [
        {
          type: 'p',
          text: 'The sand delivery paperwork should name the mesh, the type, and the tests that were run. Check that paperwork against the sand schedule before the load is dumped. A load with no paperwork is held until the supervisor accepts it.',
        },
        {
          type: 'p',
          text: 'Sieve results show the percent retained on each sieve. A result outside the sand schedule range is a hold, not a field adjustment. Do not blend two loads to pull a sieve result back into range unless the supervisor writes that plan.',
        },
        {
          type: 'p',
          text: 'Turbidity and fines limits exist because dirty sand makes dust and plugs the pack. A load that looks dusty on the belt may fail those limits. Sample it and hold it if the field check is poor.',
        },
        {
          type: 'p',
          text: 'Keep the sample and the paperwork with the stage record. If a later problem points at the sand, the sample is the evidence. A discarded sample cannot settle that question.',
        },
        {
          type: 'p',
          text: 'If two trucks of the same mesh arrive, do not assume they are the same quality. Check each load. One bad truck can contaminate a box that already held good sand.',
        },
      ],
    },
    {
      id: 'prop-exp-rate',
      heading: 'Watch sand rate against the clean rate',
      blocks: [
        {
          type: 'p',
          text: 'Sand rate has to follow clean rate. If clean rate drops and screw speed stays the same, concentration rises. If clean rate rises and screw speed stays the same, concentration falls. The blender controls should track rate. Confirm that they are tracking before the sand ramp starts.',
        },
        {
          type: 'p',
          text: 'A concentration step should show up on the densometer after the lag from the screws to the meter. If the densometer does not move when the screws speed up, the sand is not arriving. Check the hopper and the screws before raising RPM again.',
        },
        {
          type: 'p',
          text: 'At the end of the sand, screws stop and the flush starts. Confirm the densometer falls as the flush reaches the meter. Sand still showing after the planned flush can mean the flush volume was short or the meter is lagging. Call it and record it.',
        },
        {
          type: 'p',
          text: 'Do not chase a noisy densometer by changing screw calibration in the middle of a stage unless the procedure allows that correction. A noisy reading can be air, a sand slug, or a meter fault. Name the cause first.',
        },
        {
          type: 'p',
          text: 'Record the clean rate, the screw RPM, and the densometer reading at each concentration step. Those three numbers show whether the delivery matched the sand schedule. A chart with only treating pressure cannot show a sand miss.',
        },
        {
          type: 'p',
          text: 'If the sand equipment cannot reach the rate the pump schedule requires, stop and call before the stage starts. A blender that cannot deliver the design concentration will not catch up later by running the screws past their calibration. Check both screws, the hopper level, and the belt feed before you declare the equipment short. A single bridged screw can look like a calibration error until the bridge is cleared under the procedure. Write the shortfall on the stage sheet so the next stage does not start on the same assumption. Tell the supervisor the highest concentration the equipment can actually hold. Do not start the ramp until that limit is accepted.',
        },
      ],
    },
    {
      id: 'prop-exp-handoff',
      heading: 'Hand the sand system to the next stage',
      blocks: [
        {
          type: 'p',
          text: 'Before the next stage, confirm the calibration, the mesh in each box, and any wet sand left from the last stage. A calibration corrected after a light stage has to be the calibration the blender uses next, not the old number still written on the board.',
        },
        {
          type: 'p',
          text: 'Tell the next hand the design pounds, the actual pounds, and whether the miss was calibration, a bridge, or a stopped belt. Those causes need different corrections. A single “sand was light” note is not enough.',
        },
        {
          type: 'p',
          text: 'Check that dust skirts and guards are back in place after any inspection. A skirt left open for a sample becomes a dust source on the next stage.',
        },
        {
          type: 'p',
          text: 'If a load was held, mark the box and tell the supervisor. A held load that gets dumped by the next crew undoes the hold. Write the hold on the stage sheet, including the truck and the reason, so the next crew does not have to rediscover it. Confirm the held box is isolated before the next stage starts, and confirm the replacement sand matches the sand schedule mesh and type. If the replacement sand needs a new pounds-per-revolution calibration, finish that calibration before the screws are asked to hit the design concentration.',
        },
      ],
    },
    {
      id: 'prop-exp-inspect',
      heading: 'Inspect the sand system before the stage',
      blocks: [
        {
          type: 'p',
          text: 'Walk the belts, screws, boxes, and dust skirts before sand starts. Look for torn skirts, seized rollers, and sand piled where it can fall on a walkway. Confirm the blender hopper can take the rate the pump schedule requires.',
        },
        {
          type: 'p',
          text: 'Check that the sand type in the equipment matches the sand schedule. A leftover load of a different mesh in a box will contaminate the stage. Empty or isolate that box under the procedure before the new sand is loaded.',
        },
        {
          type: 'p',
          text: 'During the stage, watch delivery against the densometer and the screw speed. A sudden density drop with screws still turning can be a bridge, a wet slug, or an empty box. Call it. Do not hide it by raising RPM without knowing the cause.',
        },
      ],
    },
    {
      id: 'prop-exp-numbers',
      heading: 'Yield, screw speed, and a calibration miss',
      blocks: [
        {
          type: 'p',
          text: 'At 40 BPM clean and 2.5 PPA on SG 2.65 sand, yield is 1.113 and slurry rate is 40 × 1.113 = 44.5 BPM. The dirty meter should read near 44.5 BPM if the clean meter and the sand cut are right. A dirty meter that stays at 40 BPM while sand is entering is not seeing the slurry volume.',
        },
        {
          type: 'p',
          text: 'Screw speed uses clean rate, not slurry rate. The worked screw example later uses 48 BPM clean, 1.8 PPA, and 40 lb/rev, and it lands on 90.7 RPM. Putting the slurry rate into that formula overspeeds the screws.',
        },
        {
          type: 'p',
          text: 'If design sand was 120,000 lb and actual sand was 114,000 lb, the ratio is 114,000 ÷ 120,000 = 0.95. With an old calibration of 40 lb/rev, the new calibration is 40 × 0.95 = 38 lb/rev, and only if the miss was calibration. A missed cut or a plug does not justify that change.',
        },
        {
          type: 'table',
          table: {
            caption: 'Delivery checks from the experienced examples',
            headers: ['Check', 'Inputs', 'Result'],
            rows: [
              ['Slurry rate', '40 BPM clean × 1.113', '44.5 BPM'],
              ['Screw speed', '3,628.8 lb/min ÷ 40 lb/rev', '90.7 RPM'],
              ['Calibration', '40 × 114,000 ÷ 120,000', '38 lb/rev'],
            ],
          },
        },
        {
          type: 'p',
          text: 'If the field sieve disagrees with the sand schedule, do not load that sand. Confirm the sample, the mesh, and the schedule before the stage starts. A wrong mesh in the fracture is not corrected by changing screw speed.',
        },
        {
          type: 'p',
          text: 'If clean rate drops from 48 BPM to 36 BPM at the same 1.8 PPA and 40 lb/rev, sand rate drops from 3,628.8 lb/min to 36 × 42 × 1.8 = 2,721.6 lb/min. Total RPM drops from 90.7 to 2,721.6 ÷ 40 = 68.0. Leaving 90.7 RPM after the rate cut over-sands the fluid.',
        },
        {
          type: 'p',
          text: 'Change rate and screw speed together, then watch the densometer until the cut is steady. A screw speed that stays at the old RPM after a rate change is a call, even if the densometer has not moved yet.',
        },
        {
          type: 'p',
          text: 'After every rate change, put the clean rate, the PPA, and the total screw RPM on one line. The next hand can then see whether the screws followed the rate. A note that says only “rate changed” does not show the sand delivery.',
        },
        {
          type: 'p',
          text: 'Close the stage sheet with design pounds, actual pounds, the calibration left on the screws, and whether the densometer tracked the cuts. The next stage starts from the calibration actually left in the blender.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'prop-e-slurry',
      title: 'Slurry rate from clean rate and yield',
      scenario: 'Clean rate is 40 BPM. Sand is 2.5 PPA with specific gravity 2.65. Find yield and slurry rate. Use 8.33 lb/gal.',
      formula: 'Multiply clean rate by slurry yield after the yield is calculated.',
      steps: [
        { label: 'AVF', detail: '1 ÷ (2.65 × 8.33) = 0.0453 gal/lb.' },
        { label: 'Yield', detail: '1 + 2.5 × 0.0453 = 1.113.' },
        { label: 'Slurry rate', detail: '40 × 1.113 = 44.5 BPM.' },
      ],
      answer: 'Yield 1.113; slurry rate 44.5 BPM',
    },
    {
      id: 'prop-e-rpm',
      title: 'Screw RPM for a 1.8 pound cut',
      scenario: 'Clean rate is 48 BPM, concentration is 1.8 PPA, and the calibrated screws deliver 40 lb/rev in total. Find sand rate and total RPM.',
      formula: 'lb/min = BPM × 42 × PPA. RPM = lb/min ÷ lb/rev.',
      steps: [
        { label: 'Sand rate', detail: '48 × 42 × 1.8 = 3,628.8 lb/min.' },
        { label: 'RPM', detail: '3,628.8 ÷ 40 = 90.7 RPM.' },
      ],
      answer: '3,629 lb/min; 90.7 RPM total screw speed',
    },
    {
      id: 'prop-e-cal',
      title: 'Correct pounds per revolution after a light stage',
      scenario: 'Design sand was 120,000 lb. Actual sand was 114,000 lb. Old calibration was 40 lb/rev. The miss is a calibration error. Find the new pounds per revolution.',
      formula: 'New lb/rev = old lb/rev × actual sand ÷ design sand',
      steps: [
        { label: 'Ratio', detail: '114,000 ÷ 120,000 = 0.95.' },
        { label: 'New calibration', detail: '40 × 0.95 = 38 lb/rev.' },
      ],
      answer: '38 pounds per revolution',
    },
  ],
  troubleshooting: [
    {
      see: 'Field sieve disagrees with the sand schedule',
      cause: 'Wrong mesh, segregated sample, or a bad load',
      action: 'Resample from the flowing stream. Hold the load if the miss is real.',
    },
    {
      see: 'Densometer light while screws are at RPM',
      cause: 'Wrong pounds per revolution, wet sand, or a meter error',
      action: 'Check calibration and moisture before changing RPM.',
    },
    {
      see: 'Actual sand below design sand',
      cause: 'Calibration error, missed cut, or a delivery stop',
      action: 'Name the cause. Correct calibration before the next stage if the miss is calibration.',
    },
  ],
  selfCheck: [
    {
      question: 'Which standard covers current proppant measurement?',
      answer: 'API Standard 19C.',
    },
    {
      question: 'Where should a proppant sample be taken?',
      answer: 'Across a moving stream of sand, as the sampling procedure describes.',
    },
    {
      question: 'What slurry rate does 40 BPM clean make at yield 1.113?',
      answer: '44.5 BPM.',
    },
    {
      question: 'What total RPM delivers 1.8 PPA at 48 BPM and 40 lb/rev?',
      answer: '90.7 RPM.',
    },
    {
      question: 'A light stage delivered 114,000 lb against 120,000 lb design, from a 40 lb/rev calibration. What calibration comes next?',
      answer: '38 pounds per revolution.',
    },
    {
      question: 'When should a calibration miss be corrected?',
      answer: 'Before the next stage.',
    },
  ],
  calculatorLinks: [
    { label: 'Clean / slurry conversion', tab: 'blender', toolId: 'blender__clean-slurry-rate-conversion-cfr-yield' },
    { label: 'Screw concentration', tab: 'blender', toolId: 'blender__screw-concentration-total-auger-rpm' },
    { label: 'Open Sand calculators', tab: 'sand' },
  ],
  keywords: 'proppant experienced api 19c sieve qc ppr belt box sand yield slurry silica',
};

export const PROPPANTS_SEASONED: FieldBulletin = {
  id: 'proppants-seasoned',
  section: 'proppants',
  level: 'seasoned',
  topic: 'proppants',
  sectionLabel: 'Proppants',
  title: 'Proppant Conductivity and Pack Damage',
  subtitle: 'Stress, embedment, crush, fines, gel residue, and mesh selection',
  readMinutes: 14,
  accent: BROWN,
  accentSoft: BROWN_SOFT,
  presentation: 'manual',
  outcomes: [
    'Explain fracture flow capacity as pack permeability times propped width.',
    'Name the pack damage that can destroy conductivity even when the sand is strong enough.',
    'Choose mesh and type from stress, fluid, and the need for conductivity after closure.',
  ],
  tldr: [
    'Fracture flow capacity is pack permeability times propped width. Stress, crush, and embedment all cut that product.',
    'Fines, unbroken gel, and filter cake can destroy conductivity even when the sand itself is strong enough.',
    'Fine sand travels farther in thin fluid. Coarser or stronger proppant holds more conductivity when closure stress is high.',
  ],
  concepts: [
    'Flow capacity is permeability times width.',
    'Closure stress crushes weak proppant and embeds grains in soft rock.',
    'Fines and residue plug the pack.',
    'Mesh selection trades transport against conductivity.',
    'The pad and the sand order still control where the proppant lands.',
  ],
  safety: [
    {
      tone: 'amber',
      title: 'A conductivity argument is not a reason to enter the sand area',
      body: 'Design questions are settled from the job design, the lab data, and the chart. Silica dust and rotating equipment still control who may approach the sand system.',
    },
    {
      tone: 'red',
      title: 'Screen-out is a shutdown',
      body: 'If the fracture packs off, stop sand and shut down. Never flush against a screen-out.',
    },
  ],
  sections: [
    {
      id: 'prop-seasoned-capacity',
      heading: 'Flow capacity is permeability times width',
      blocks: [
        {
          type: 'p',
          text: 'Fracture flow capacity is the pack permeability multiplied by the propped width. A wide pack of damaged sand can flow less than a narrower pack of clean, strong proppant. Width alone does not prove the fracture will produce. Permeability alone does not either.',
        },
        {
          type: 'p',
          text: 'Closure stress squeezes the pack. Higher stress lowers permeability because grains rearrange, crush, or embed. The stress that matters is the closure stress on the proppant after the fracture closes, not the surface treating pressure during the job.',
        },
        {
          type: 'p',
          text: 'Lab conductivity tests are run at stated stresses. A conductivity number without the stress, the concentration, and the fluid residue is not a design input. Compare tests at the stress the well will see.',
        },
      ],
    },
    {
      id: 'prop-seasoned-damage',
      heading: 'Crush, embedment, fines, and residue',
      blocks: [
        {
          type: 'p',
          text: 'Crush creates fines. Those fines move into the pore throats of the pack and cut permeability. A proppant that meets a crush limit at one stress can fail at a higher stress. Match the proppant strength to the closure stress, not to the lowest price on the pad.',
        },
        {
          type: 'p',
          text: 'Embedment happens when grains press into soft rock. The propped width that remains open is less than the width the slurry placed. Soft formations and high stress make embedment worse. A stronger grain does not stop embedment if the rock itself yields.',
        },
        {
          type: 'p',
          text: 'Unbroken gel, unbroken friction reducer residue, and filter cake can plug a pack that never crushed. Breaker timing and fluid cleanup are part of conductivity. A clean sand schedule does not guarantee a clean pack if the fluid does not break.',
        },
      ],
    },
    {
      id: 'prop-seasoned-mesh',
      heading: 'Mesh and type are design choices',
      blocks: [
        {
          type: 'p',
          text: 'Finer sand carries farther in thin fluid and can enter narrower fractures. Coarser sand gives higher pack permeability when it stays in place and does not crush. The job design picks the mesh from fluid viscosity, rate, fracture width, and the conductivity needed after closure.',
        },
        {
          type: 'p',
          text: 'Pad fluid still carries no designed proppant; it opens the fracture so later sand can travel. When both fine meshes are used, 100 mesh goes ahead of 40/70. That order puts the finer sand farther out and leaves the coarser sand nearer the well if the job design calls for that sequence.',
        },
        {
          type: 'p',
          text: 'Ceramic or resin-coated sand is chosen when stress, crush, or flowback requires it. Ceramic is not automatically better in a low-stress well where sand already holds conductivity. Resin does not repair a pack that was placed with the wrong mesh or a dirty fluid.',
        },
      ],
    },
    {
      id: 'prop-seasoned-yield',
      heading: 'Concentration changes slurry rate and pack width',
      blocks: [
        {
          type: 'p',
          text: 'Higher concentration places more sand per gallon and raises slurry yield. The dirty-side equipment has to carry that slurry rate. The fracture has to accept it. A concentration the fluid cannot carry will settle, bridge, or screen out.',
        },
        { type: 'figure', figure: 'slurry-yield-ppa' },
        {
          type: 'p',
          text: 'The figure marks 2.5 pounds per gallon at yield 1.113 for 2.65 specific gravity sand. At 6 pounds per gallon the same sand has a yield of 1.272. The slurry rate and the slurry density both rise. Check hose capacity, blender boost, and the fluid’s carrying ability before the ramp reaches that concentration.',
        },
        {
          type: 'p',
          text: 'A screen-out is a packed fracture, not a reason to keep pumping. Cut the sand and shut the well in. The sand already in the fracture is not recovered by forcing more slurry into a packed well.',
        },
      ],
    },
    {
      id: 'prop-seasoned-place',
      heading: 'Where the proppant lands',
      blocks: [
        {
          type: 'p',
          text: 'Proppant settles if the fluid cannot carry it. Low rate, thin fluid, and wide fractures all increase settling. Settled sand can leave the top of the fracture unpropped. High rate and enough viscosity keep more of the sand suspended until the fracture closes.',
        },
        {
          type: 'p',
          text: 'In a horizontal well, clusters do not all take the same slurry. Limited-entry friction and diversion try to spread the sand. A cluster that screens out early stops taking sand while other clusters continue. The post-job review looks at rate, pressure, and sand by stage, not only at the total pounds.',
        },
        {
          type: 'p',
          text: 'Flush volume places the last sand. Underflush can leave sand in the wellbore. Overflush can push the last sand away from the perforations. The flush is part of proppant placement, not a separate chore after the sand is gone from the blender.',
        },
      ],
    },
    {
      id: 'prop-seasoned-stress',
      heading: 'Match the proppant to closure stress',
      blocks: [
        {
          type: 'p',
          text: 'Closure stress is the stress trying to close the fracture after the pumps stop. It rises with depth and with the stress in the rock. A sand that holds conductivity at a low lab stress can crush at the closure stress of a deep well. Read the design stress, then read the proppant data at that stress.',
        },
        {
          type: 'p',
          text: 'Concentration also changes the result. A thin pack crushes and embeds more readily than a wider pack, because each grain carries more load. Raising concentration is not free. The fluid has to carry it, and the fracture has to accept the slurry rate.',
        },
        {
          type: 'p',
          text: 'Cyclic stress from shut-in and production can generate more fines than a single lab crush test. A pack that looked acceptable on the first day can lose conductivity after repeated stress cycles. That is one reason flowback rate and choke practice matter after the job.',
        },
        {
          type: 'p',
          text: 'Do not raise the sand schedule in the field to chase a conductivity number that the fluid cannot place. A screen-out places less sand, not more. The design concentration has to be placeable at the planned rate and fluid.',
        },
      ],
    },
    {
      id: 'prop-seasoned-fluid',
      heading: 'The fluid decides whether the proppant arrives',
      blocks: [
        {
          type: 'p',
          text: 'Slickwater carries sand mainly by rate and turbulence. Settling is faster than in a gel. Finer mesh and moderate concentration are common because the fluid cannot hold coarse sand as long. A slickwater design that copies a gel sand schedule can screen out or leave sand in the wellbore.',
        },
        {
          type: 'p',
          text: 'A crosslinked gel carries sand by viscosity. The sand stays suspended longer, and higher concentrations are easier to place. The cost is residue. If the gel does not break, the pack conductivity falls even when the sand itself is clean and strong.',
        },
        {
          type: 'p',
          text: 'Breaker loading has to match temperature and pump time. Too little breaker leaves residue. Too much breaker can drop viscosity before the sand is placed, and the sand settles early. The seasoned review looks at both the sand schedule and the breaker schedule.',
        },
        {
          type: 'p',
          text: 'Produced water can change friction and gel stability. A fluid that carried sand on fresh water may not carry the same sand on the produced water actually on location. Check the fluid on location before defending the sand schedule.',
        },
        {
          type: 'p',
          text: 'If the fluid changes mid-job, the sand schedule may have to change with it. Do not keep the same concentration ramp on a fluid that has lost its carrying capacity.',
        },
      ],
    },
    {
      id: 'prop-seasoned-flowback',
      heading: 'Flowback can move or damage the pack',
      blocks: [
        {
          type: 'p',
          text: 'High flowback rate can produce proppant. Produced sand erodes surface equipment and can leave the fracture less propped near the wellbore. The flowback rate and choke are part of keeping the pack in place. A resin-coated proppant is sometimes chosen to reduce flowback, but only if the resin cures under the well conditions.',
        },
        {
          type: 'p',
          text: 'Shut-in time after the job lets the fracture close on the proppant. Flowing back too soon, while the fracture is still wide and the fluid is thin, can move sand before the pack is stable. The procedure sets the shut-in. Do not shorten it to start flowback early without the supervisor.',
        },
        {
          type: 'p',
          text: 'Fines produced with the flowback can come from crushed proppant or from the formation. A sample of produced solids helps separate those causes. Do not assume every grain in the flowback is crushed design sand.',
        },
        {
          type: 'p',
          text: 'If offset wells see a pressure jump during the stage, the fracture may have hit another well. Sand placement in the treated well can change when that happens. Follow the pad procedure. Do not keep raising sand concentration to force the stage to finish.',
        },
        {
          type: 'p',
          text: 'Write the flowback observations with the sand record. Include the choke, the flowback rate, and whether sand reached the surface equipment. If sand was produced, note the mesh and whether the grains look crushed or whole, and keep that sample with the stage record. A pack that produced sand, or a stage that hit an offset well, changes how the next stage is designed. A conductivity conclusion without the flowback record is incomplete. Do not close the review until that note is filled or marked as unavailable. The next stage design should cite that note.',
        },
      ],
    },
    {
      id: 'prop-seasoned-limits',
      heading: 'Limits that still cap a sand stage',
      blocks: [
        {
          type: 'p',
          text: 'Surface pressure is still capped by the lowest-rated component. A sand stage does not raise that limit. If slurry density and friction push treating pressure toward the limit, the rate or the concentration has to stay inside the job design. Do not cross the pressure limit to finish the sand.',
        },
        {
          type: 'p',
          text: 'Blender boost and dirty-side hose capacity are sand-stage limits too. High yield raises slurry rate. A hose count made at clean rate can be short at the top of the sand ramp. Check the dirty side at the highest planned slurry rate, not only at the pad rate.',
        },
        {
          type: 'p',
          text: 'Silica exposure limits still apply at high sand rates. More sand moved per minute usually means more dust at the transfer points. The exposure plan has to cover the peak sand rate, not only the average.',
        },
        {
          type: 'p',
          text: 'If any of those limits is reached, the stage stops or the rate comes down. Finishing the pounds after a limit is crossed is not a successful sand stage. Record which limit was reached, the rate and concentration at that moment, and the sand already placed. The next design review starts from that record, not from the planned pounds alone. A stage that stopped at a limit is a successful shutdown if the crew stayed inside the limit. Do not restart the sand until the limit that stopped the stage has been reviewed and the supervisor has released the restart.',
        },
      ],
    },
    {
      id: 'prop-seasoned-review',
      heading: 'Review conductivity after the job',
      blocks: [
        {
          type: 'p',
          text: 'If production disappoints after a full sand volume, look at cluster efficiency, embedment, crush, fines, and fluid residue before blaming the mesh alone. A well that never took the designed sand cannot be judged as if the pack were full.',
        },
        {
          type: 'p',
          text: 'Compare the sand actually placed with the job design, stage by stage. A stage that screened out early left a different pack than the design. An incomplete pack should not be judged as if the designed conductivity were already in the fracture. Carry that fact into the next stage design, including the pounds that never entered the fracture.',
        },
        {
          type: 'p',
          text: 'Company procedure controls proppant substitution, screen-out response, and who may change the sand schedule on location. Lab data and the job design control conductivity claims. This bulletin gives the relationships only. It does not replace those field documents.',
        },
      ],
    },
    {
      id: 'prop-seasoned-numbers',
      heading: 'Yield, density, and flow capacity',
      blocks: [
        {
          type: 'p',
          text: 'At 6.0 pounds per clean gallon on SG 2.65 sand, yield = 1 + 6.0 × 0.0453 = 1.272. The slurry volume is 27 percent larger than the clean volume. A rate plan written only in clean barrels will understate the dirty-side rate at that cut.',
        },
        {
          type: 'p',
          text: 'Slurry density = (clean density + PPA) ÷ yield. With clean fluid at 8.40 lb/gal and 2.5 PPA, yield = 1.11325 and density = (8.40 + 2.5) ÷ 1.11325 = 9.791 lb/gal. A densometer far from that number at a steady cut is a concentration or meter check.',
        },
        {
          type: 'p',
          text: 'Fracture flow capacity in this teaching example is permeability times propped width. 120 darcies × 0.15 inch = 18 darcy-inches. Flow capacity is not permeability alone. A wide pack with damaged permeability can have less flow capacity than a narrower pack that stayed open.',
        },
        {
          type: 'table',
          table: {
            caption: 'Seasoned proppant checks',
            headers: ['Check', 'Inputs', 'Result'],
            rows: [
              ['Yield at 6.0 lb/gal', '1 + 6.0 × 0.0453', '1.272'],
              ['Slurry density', '(8.40 + 2.5) ÷ 1.11325', '9.79 lb/gal'],
              ['Flow capacity', '120 darcies × 0.15 in', '18 darcy-inches'],
            ],
          },
        },
        {
          type: 'p',
          text: 'If pack permeability falls from 120 darcies to 60 darcies and width stays 0.15 inch, flow capacity falls from 18 darcy-inches to 9 darcy-inches. Half the permeability is half the flow capacity when width does not change. Width alone does not describe the pack.',
        },
        {
          type: 'p',
          text: 'A higher sand concentration raises slurry density and slurry rate, and it can also change how the pack is placed. The 6.0 pound yield of 1.272 is a hydraulics number. It is not a conductivity number. Conductivity still depends on the pack that remains after stress, crush, and residue.',
        },
        {
          type: 'p',
          text: 'Crush, embedment, fines, and gel residue all reduce the flow capacity the job design assumed. A full sand volume that later produces poorly is a pack-damage review, not an automatic call for a larger mesh.',
        },
        {
          type: 'p',
          text: 'If width falls from 0.15 inch to 0.10 inch and permeability stays 120 darcies, flow capacity falls from 18 darcy-inches to 12 darcy-inches. A narrower pack and a damaged pack are different losses, and the review should say which one the evidence supports.',
        },
        {
          type: 'p',
          text: 'Write placed pounds, the flow-capacity inputs if they were reviewed, and any screen-out that cut a stage short. The next design needs those three facts. A production miss with no sand total and no screen-out note cannot be reviewed.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'prop-s-yield-high',
      title: 'Yield at 6 pounds per gallon',
      scenario: 'Sand specific gravity is 2.65. Concentration is 6.0 pounds per clean gallon. Find the slurry yield. Use 8.33 lb/gal.',
      formula: 'Yield = 1 + PPA ÷ (SG × 8.33)',
      steps: [
        { label: 'AVF', detail: '1 ÷ (2.65 × 8.33) = 0.0453 gal/lb.' },
        { label: 'Yield', detail: '1 + 6.0 × 0.0453 = 1.272.' },
      ],
      answer: 'Yield 1.272',
    },
    {
      id: 'prop-s-density',
      title: 'Slurry density at 2.5 pounds per gallon',
      scenario: 'Clean fluid density is 8.40 lb/gal. Sand is 2.5 PPA with absolute volume factor 0.0453 gal/lb. Find slurry density.',
      formula: 'Slurry density = (clean density + PPA) ÷ yield',
      steps: [
        { label: 'Yield', detail: '1 + 2.5 × 0.0453 = 1.11325.' },
        { label: 'Density', detail: '(8.40 + 2.5) ÷ 1.11325 = 9.791 lb/gal.' },
      ],
      answer: '9.79 lb/gal slurry density',
    },
    {
      id: 'prop-s-capacity',
      title: 'Flow capacity from permeability and width',
      scenario: 'Pack permeability is 120 darcies and propped width is 0.15 inch. Find fracture flow capacity in darcy-inches. This is a teaching product, not a lab report.',
      formula: 'Flow capacity = permeability × propped width',
      steps: [
        { label: 'Multiply', detail: '120 × 0.15 = 18 darcy-inches.' },
        { label: 'Read the product', detail: 'The result is flow capacity, not permeability alone.' },
      ],
      answer: '18 darcy-inches',
    },
  ],
  troubleshooting: [
    {
      see: 'Production low after a full sand volume',
      cause: 'Crush, embedment, fines, residue, or poor cluster coverage',
      action: 'Review stress, fluid cleanup, and sand placement before changing mesh alone.',
    },
    {
      see: 'Pressure climbs and rate falls during a high sand cut',
      cause: 'Possible screen-out',
      action: 'Stop the sand and shut the well in. Do not keep pumping into the packed fracture.',
    },
    {
      see: 'Slurry rate higher than the dirty-side hose capacity',
      cause: 'Yield was ignored when hoses were counted',
      action: 'Recount dirty-side hoses from slurry rate before the concentration rises.',
    },
  ],
  selfCheck: [
    {
      question: 'What two factors make fracture flow capacity?',
      answer: 'Pack permeability and propped width.',
    },
    {
      question: 'Which pack problems can cut flow even if the grains do not crush?',
      answer: 'Fines, unbroken gel, and filter cake can plug the pack.',
    },
    {
      question: 'What yield does 6.0 PPA sand make at specific gravity 2.65?',
      answer: '1.272.',
    },
    {
      question: 'What is the screen-out response?',
      answer: 'Shut the well in after the sand is stopped. Flushing against the pack is not the response.',
    },
    {
      question: 'Does the pad carry designed proppant?',
      answer: 'No. The pad carries no designed proppant.',
    },
    {
      question: 'What slurry density does 8.40 lb/gal fluid make at 2.5 PPA and yield 1.113?',
      answer: 'About 9.79 lb/gal.',
    },
  ],
  calculatorLinks: [
    { label: 'Clean / slurry conversion', tab: 'blender', toolId: 'blender__clean-slurry-rate-conversion-cfr-yield' },
    { label: 'Open Sand calculators', tab: 'sand' },
    { label: 'Open Blender calculators', tab: 'blender' },
  ],
  keywords: 'proppant seasoned conductivity stress embedment crush fines gel residue 100 mesh regional sand',
};
