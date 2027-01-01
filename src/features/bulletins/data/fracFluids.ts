import type { FieldBulletin } from '../types';

const FLUID = '#3730a3';
const FLUID_SOFT = '#e0e7ff';

const FLUID_LINKS = [
  { label: 'GPT to GPM', tab: 'chem' as const, toolId: 'chem__gpt-gpm-converter' },
  { label: 'Open Chem calculators', tab: 'chem' as const },
];

export const FRAC_FLUIDS_GREEN: FieldBulletin = {
  id: 'frac-fluids-green',
  section: 'frac-fluids',
  level: 'green',
  topic: 'frac-fluids',
  sectionLabel: 'Frac Fluids',
  title: 'Frac Fluids and Additives for New Hands',
  subtitle: 'What the fluid carries, which tank is which, and how to stay out of the splash',
  readMinutes: 14,
  accent: FLUID,
  accentSoft: FLUID_SOFT,
  presentation: 'manual',
  outcomes: [
    'Name the main fluid families and what each additive is for.',
    'Turn a stage volume and a GPT setpoint into gallons of additive.',
    'Stop and call when a tank, label, or mix misses the job design.',
  ],
  tldr: [
    'Most land stages pump water with a friction reducer. Gel and crosslink are used when the sand schedule needs more carrying power.',
    'Additive gallons equal clean barrels times 0.042 times the gallons-per-thousand setpoint.',
    'Read the SDS before you open a tote. Biocide, breaker, methanol, and acid each have their own hazard.',
  ],
  concepts: [
    'The treating fluid opens the fracture and carries sand.',
    'Friction reducer cuts pipe friction. It does not replace a gel when the design calls for gel.',
    'A breaker thins gel after the sand is placed.',
    'Frac tanks are square-cornered trailers. Chemical tanks are the round ones.',
    'A missing label is a stop, not a guess.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'Read the SDS before the tote is opened',
      body: 'Biocide, oxidizing breaker, methanol, and acid can injure skin, eyes, and lungs. Wear the PPE on the SDS. Do not mix leftovers to empty a tote.',
    },
    {
      tone: 'amber',
      title: 'Stay off the tank hatches',
      body: 'Frac tanks are square-cornered trailers with a top hatch. Do not lean over an open hatch. Chemical tanks are round. Confirm the tank before a hose is connected.',
    },
  ],
  sections: [
    {
      id: 'ff-green-families',
      heading: 'The fluid families you will hear named',
      blocks: [
        {
          type: 'p',
          text: 'The treating fluid has two jobs. It opens a crack in the rock. That crack is called a fracture. The fluid also carries sand into that crack. The sand holds the crack open later. Most land jobs use water as the base fluid.',
        },
        {
          type: 'p',
          text: 'A friction reducer helps water slide through pipe so the pumps can move a high rate. Without it, much pump pressure is wasted rubbing the pipe.',
        },
        {
          type: 'p',
          text: 'Slickwater means water plus friction reducer. It often uses a high sand volume and a high rate. A high-viscosity friction reducer makes the water a bit thicker. Viscosity means how thick a fluid is. That thicker kind can carry sand better than a plain friction reducer. It is still not a crosslinked gel.',
        },
        {
          type: 'p',
          text: 'A linear gel is water made thicker with a polymer. A polymer is a long-chain thickener. Guar is a common one. A crosslinked gel ties those chains together and gets much thicker. Thick fluid carries sand farther, and sand settles more slowly. After the sand is placed, a breaker cuts the gel so the well can flow back.',
        },
        {
          type: 'list',
          items: [
            'Slickwater: water and friction reducer, high rate, high sand volume.',
            'Linear gel: thickened water, more sand carrying than slickwater.',
            'Crosslinked gel: much thicker fluid, used when the job design needs it.',
            'Foam and energized fluid: covered in the nitrogen and foam handbook.',
          ],
        },
      ],
    },
    {
      id: 'ff-green-tanks',
      heading: 'Which tank holds the fluid',
      blocks: [
        {
          type: 'p',
          text: 'Frac tanks are square-cornered 500 barrel trailers. They have a box shape, vertical ribs, wheels at the rear, a front skid, a top hatch, and a valve manifold low at the rear. Clean water and mixed frac fluid sit in those trailers. Do not call a frac tank a round tank.',
        },
        {
          type: 'p',
          text: 'Chemical tanks are the round ones. Acid tanks are round as well. A round tank on the blender is not a frac tank, and a frac-tank trailer is not a chemical tank. If the job design says the fluid is in tank 4, walk to the tank marked 4 and read the label before anyone opens a valve.',
        },
        {
          type: 'p',
          text: 'Produced water and recycled water often sit in frac-tank trailers too. Produced water came back from a well. Recycled water was cleaned for reuse. Both can look like fresh water. The lab sheet, not the color, tells if that water is fit to mix. A new hand reports the tank number and the label. The chemical hand decides whether the water can be used.',
        },
      ],
    },
    {
      id: 'ff-green-additives',
      heading: 'What the common additives do',
      blocks: [
        {
          type: 'p',
          text: 'An additive is a chemical mixed into the water. Each common additive has one main job. A friction reducer lowers friction. A gelling agent thickens the water. A crosslinker builds the thick gel. A breaker later destroys that thickness. A biocide kills bacteria that would eat the gel. A buffer holds the pH where the gel and the crosslink need it. pH tells if a fluid is acid or alkaline. A clay stabilizer helps keep formation clay from swelling. A surfactant helps the fluid flow back and helps stop emulsions. An emulsion is oil and water mixed so they do not separate well.',
        },
        {
          type: 'table',
          table: {
            caption: 'Additive families a new hand will hear',
            headers: ['Family', 'Main job', 'What a new hand does'],
            rows: [
              ['Friction reducer', 'Cuts pipe friction', 'Confirm the tote matches the job design'],
              ['Gelling agent', 'Thickens the water', 'Do not add a second gel tote unless told'],
              ['Crosslinker', 'Builds a thick gel', 'Keep it separate from the breaker tote'],
              ['Breaker', 'Thins the gel later', 'Treat oxidizing breaker as a fire hazard'],
              ['Biocide', 'Kills bacteria in the water', 'Wear the SDS PPE'],
              ['Clay stabilizer', 'Helps protect formation clay', 'Confirm the product name on the job design'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Diesel and other oil-like fluids still show up on some designs. Diesel fuels used in hydraulic fracturing need a UIC permit. UIC is the underground injection control permit. Most current land work is water-based. If the job design calls for diesel, the chemical hand and the supervisor own that handling plan. Do not treat diesel as ordinary frac water.',
        },
      ],
    },
    {
      id: 'ff-green-gpt',
      heading: 'Gallons of additive from the setpoint',
      blocks: [
        {
          type: 'p',
          text: 'Additive loading is often written as GPT. GPT means gallons per thousand gallons of clean fluid. Clean fluid is the water before sand is added. One barrel is 42 gallons, so one barrel is 0.042 thousand gallons. Multiply clean barrels by 0.042, then by the GPT setpoint, to get gallons of additive. A setpoint is the target number the pump is asked to hit.',
        },
        {
          type: 'formula',
          expression: 'Additive gallons = clean barrels × 0.042 × GPT',
          variables: [
            { symbol: 'clean barrels', meaning: 'Clean fluid volume for the stage' },
            { symbol: 'GPT', meaning: 'Gallons of additive per thousand gallons of clean fluid' },
            { symbol: '0.042', meaning: 'Thousands of gallons in one barrel' },
          ],
        },
        { type: 'figure', figure: 'fluid-fr-gallons' },
        {
          type: 'p',
          text: 'The chart is drawn at 0.50 GPT. At 2,400 barrels, 2,400 × 0.042 = 100.8 thousand gallons, and 100.8 × 0.50 = 50.4 gallons of friction reducer. If the job design setpoint is not 0.50, do not use the chart line. Recalculate with that setpoint.',
        },
        {
          type: 'p',
          text: 'The same arithmetic works for any liquid additive written in GPT. A dry additive written in pounds per thousand gallons is a different unit. Do not convert pounds to gallons unless the job design or the chemical hand gives the density, which is how heavy a fluid is for its volume.',
        },
      ],
    },
    {
      id: 'ff-green-mix',
      heading: 'What you watch while the fluid is mixed',
      blocks: [
        {
          type: 'p',
          text: 'The blender mixes the fluid. You may watch a tote level, a hose, or a tank hatch from the place the JSA allows. The JSA is the job safety plan. If the connected tote is not the product on the job design, stop and call. If a hose weeps, stop and call. Do not tighten a chemical fitting that is spraying.',
        },
        {
          type: 'p',
          text: 'Gel needs time and mixing to hydrate. Hydrate means the dry gel soaks up water and thickens. A gel that looks like water with lumps has not finished hydrating. Do not tell the blender operator the gel is ready because the clock says so. At this level, report lumps, a thin fluid, or a tote that is emptying faster than the other totes.',
        },
        {
          type: 'list',
          items: [
            'Match the tote label to the job design before the hose is connected.',
            'Keep breaker totes away from fuel and from acid.',
            'Do not open a hatch to smell the fluid.',
            'Report a tank number, not “the tank by the blender.”',
          ],
        },
      ],
    },
    {
      id: 'ff-green-water',
      heading: 'Water quality is a lab question',
      blocks: [
        {
          type: 'p',
          text: 'Mix water can be fresh, produced, or recycled. Salt, iron, bacteria, and leftover oil can keep a gel from hydrating or a crosslink from forming. Do not approve produced water by looking at it. The lab sheet and the chemical hand make that call.',
        },
        {
          type: 'p',
          text: 'If two water sources are on location, keep them straight. A stage mixed with the wrong water can look normal at the blender and still fail in the fracture. Write the source on the pump schedule when you are asked to record it. The pump schedule is the list of what to pump, how much, and how fast.',
        },
        {
          type: 'callout',
          tone: 'amber',
          title: 'Do not top off a chemical tank from a frac tank',
          body: 'A round chemical tank and a square frac-tank trailer hold different products. Do not transfer fluid from one to the other unless the procedure and the supervisor say so.',
        },
      ],
    },
    {
      id: 'ff-green-call',
      heading: 'How to report a fluid problem',
      blocks: [
        {
          type: 'p',
          text: 'Say the product, the tank or tote, and what you see. “Tote 3 is labeled breaker, and the job design calls for crosslinker” is useful. “The chemical looks wrong” is not. If someone is splashed, follow the SDS first aid and call for help. Do not neutralize a chemical on skin. Neutralize means trying to cancel it with another chemical.',
        },
        {
          type: 'p',
          text: 'A new hand does not change a setpoint, swap a tote, or decide that a thin gel is good enough. Those calls belong to the chemical hand and the supervisor.',
        },
      ],
    },
    {
      id: 'ff-green-hazards',
      heading: 'Hazards that are easy to underestimate',
      blocks: [
        {
          type: 'p',
          text: 'Methanol can burn with a flame that is hard to see in daylight. Keep a methanol tote, hose, and spill away from sparks and flames. If you smell methanol or see a hose wet with it, tell the chemical hand. Do not walk through the wet spot for a closer look.',
        },
        {
          type: 'p',
          text: 'Biocide is used because bacteria eat gel. Bacteria can also sour a tank, which means the tank can make a poison gas. The same biocide can injure people. Wear the gloves, eye protection, and other PPE the SDS names. SDS means the safety data sheet. Do not set tools on a biocide tote. Do not wash biocide off skin with a solvent. Use the first aid on the SDS.',
        },
        {
          type: 'p',
          text: 'Oxidizing breaker can make a fire worse. Keep those totes away from fuel, diesel, and other things that burn. A torn bag of dry breaker is a spill, not a sweep-up you do without the SDS. Dry additives also make dust. Stay upwind when a hopper is being filled, and do not lean over the hopper.',
        },
        {
          type: 'p',
          text: 'Acid is covered in the acid handbook. If an acid tank sits with the frac tanks, do not assume a hose from the acid tank is a water hose. Read the label. A water hose and an acid hose can look alike until you read the tag.',
        },
      ],
    },
    {
      id: 'ff-green-stage',
      heading: 'Where the fluid sits in the stage',
      blocks: [
        {
          type: 'p',
          text: 'A stage usually starts with pad. Pad is fluid with no designed sand. The pad opens the fracture and gives later sand a path. After the pad, sand concentration steps up. Concentration means how much sand is in the fluid. The sand schedule is the list of sand amounts and sizes. The flush at the end pushes the last sand out of the wellbore. Do not change those volumes. Watch that the fluid being pumped matches the step the pump schedule is on.',
        },
        {
          type: 'p',
          text: 'If sand starts while the pump schedule still calls for pad, say so. If the pad fluid looks different from the job design, say that too. The treater and the blender operator make the rate and sand calls. Report a mismatch early.',
        },
        {
          type: 'p',
          text: 'After the stage, leftover fluid stays in the frac-tank trailer unless the procedure says to transfer it. Do not drain a trailer onto the pad. Do not open a hatch to see how much fluid is left. Use the strap or the gauge the tank hand uses. A strap is a measured fluid height that tells the volume.',
        },
        {
          type: 'table',
          table: {
            caption: 'Stage steps a new hand should name',
            headers: ['Step', 'What the fluid is doing', 'What you watch'],
            rows: [
              ['Pad', 'Opens the fracture with no designed sand', 'Sand stays off until the pump schedule calls for it'],
              ['Sand stages', 'Carries proppant into the fracture', 'The fluid still matches the job design'],
              ['Flush', 'Pushes the last sand out of the wellbore', 'The flush volume is the volume the treater calls'],
              ['Shut-in', 'Lets the fracture close on the sand', 'Stay clear of the iron while it can hold pressure'],
            ],
          },
        },
      ],
    },
    {
      id: 'ff-green-sample',
      heading: 'Samples, straps, and what not to taste',
      blocks: [
        {
          type: 'p',
          text: 'Take a sample only when you are assigned, and only at the sample point the procedure names. Do not catch a sample from a leaking union. A union is a joint that connects two pipes. Label the sample with the tank or the time, not with a guess about the product. An unlabeled sample is not useful to the lab.',
        },
        {
          type: 'p',
          text: 'A strap on a frac-tank trailer tells how much fluid is left. The trailer is a box, so the strap chart belongs to that trailer. Do not use a round-tank chart on a frac tank. If the strap and the flow meter disagree, report both numbers. Do not change the meter to match the strap. The total strap of tanks is the sum of those trailer volumes.',
        },
        {
          type: 'p',
          text: 'Never taste a fluid to identify it. Never put your face over a hatch. If the label and the job design do not identify the fluid, it stays unknown until the chemical hand identifies it.',
        },
      ],
    },
    {
      id: 'ff-green-handoff',
      heading: 'What the next hand needs to hear',
      blocks: [
        {
          type: 'p',
          text: 'At handoff, say which water source is feeding the blender, which totes are connected, and whether any tote was rejected for a bad label. Say if a frac-tank trailer was strapped and what the strap showed. The next hand should not have to rediscover a mismatch you already saw.',
        },
        {
          type: 'p',
          text: 'If a spill happened, say where it is, what the product was, and whether the area is still wet. Do not wash a chemical spill into a drain or onto the pad unless the procedure says how. Stay with the report until the supervisor has it.',
        },
        {
          type: 'p',
          text: 'A quiet stage is still a handoff. Name the water tank and the friction-reducer GPT that ran. Silence is not a report. Say if the next stage uses a different water source, if a round chemical tank was topped off, or if a trailer was isolated because the strap and the meter disagreed. Give both numbers. Say if sand started early, if a sample was pulled, or if the blender tub was left dirty. A clean handoff names the tanks, the totes, and anything that did not match the job design.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'ff-g-fr',
      title: 'Friction-reducer gallons for a stage',
      scenario: 'A stage is 2,400 bbl of clean fluid. Friction reducer is set at 0.50 GPT. How many gallons of friction reducer?',
      formula: 'Gallons = clean barrels × 0.042 × GPT',
      steps: [
        { label: 'Thousand gallons', detail: '2,400 × 0.042 = 100.8.' },
        { label: 'Additive gallons', detail: '100.8 × 0.50 = 50.4 gal.' },
        { label: 'Check the chart', detail: 'The marked point on the chart is that same 50.4 gal.' },
      ],
      answer: '50.4 gal of friction reducer',
    },
    {
      id: 'ff-g-tank',
      title: 'Which tank is the frac tank',
      scenario: 'The job design says pull clean fluid from frac tank 2. Tank 2 is a square-cornered trailer, and a round tank by the blender is also marked 2. Which tank do you use?',
      formula: 'Frac fluid comes from the square-cornered frac-tank trailer named on the job design.',
      steps: [
        { label: 'Read the shape', detail: 'The frac tank is the square-cornered trailer. The round tank is a chemical tank.' },
        { label: 'Read the mark', detail: 'Two tanks marked 2 is a labeling problem.' },
        { label: 'Decision', detail: 'Do not open either valve. Call the chemical hand and the supervisor.' },
      ],
      answer: 'Stop. Do not guess between two tanks marked 2.',
    },
    {
      id: 'ff-g-label',
      title: 'A tote with no readable label',
      scenario: 'A tote by the blender has its label torn off. The stage needs crosslinker.',
      formula: 'No readable label means the tote is not used.',
      steps: [
        { label: 'Do not connect it', detail: 'An unlabeled tote could be breaker, biocide, or crosslinker.' },
        { label: 'Decision', detail: 'Tell the chemical hand. Get a labeled tote that matches the job design.' },
      ],
      answer: 'Leave the unlabeled tote disconnected.',
    },
    {
      id: 'ff-g-breaker',
      title: 'Breaker stored beside fuel',
      scenario: 'Oxidizing breaker totes sit against a fuel tank. The SDS says keep breaker away from fuels.',
      formula: 'Follow the SDS storage rule.',
      steps: [
        { label: 'Name the hazard', detail: 'Oxidizing breaker can intensify a fire.' },
        { label: 'Decision', detail: 'Tell the supervisor. Do not move the totes unless you are assigned and the JSA covers it.' },
      ],
      answer: 'Report it. Oxidizing breaker does not stay against a fuel tank.',
    },
  ],
  troubleshooting: [
    {
      see: 'The friction-reducer tote is emptying, but pump pressure is not falling',
      cause: 'Wrong product, an air-locked pump, or a zero setpoint',
      action: 'Check the label and tell the chemical hand. Do not raise the setpoint yourself.',
    },
    {
      see: 'Gel in the tub looks thin and watery',
      cause: 'Wrong water, short hydration time, or a gel pump that is not delivering',
      action: 'Report it. Do not add extra gel unless the chemical hand directs it.',
    },
    {
      see: 'A hose weeps at a chemical tote',
      cause: 'A loose fitting, a cut hose, or a cracked tote valve',
      action: 'Stay clear and call. Do not put a hand on the weep.',
    },
    {
      see: 'Two tanks carry the same number',
      cause: 'A marking error on a frac-tank trailer or chemical tank',
      action: 'Do not open a valve. Get the tanks identified before the stage.',
    },
  ],
  selfCheck: [
    {
      question: 'What are the two jobs of the treating fluid?',
      answer: 'Open the fracture and carry proppant into it.',
    },
    {
      question: 'How many gallons of friction reducer does 2,400 bbl need at 0.50 GPT?',
      answer: '50.4 gallons.',
    },
    {
      question: 'What shape is a frac tank?',
      answer: 'A square-cornered 500 barrel trailer. Chemical and acid tanks are round.',
    },
    {
      question: 'A tote has no readable label. Can it be connected?',
      answer: 'No. Leave it disconnected and tell the chemical hand.',
    },
    {
      question: 'What does a breaker do?',
      answer: 'It thins the gel after sand is placed so the well can clean up.',
    },
    {
      question: 'Who decides whether produced water can be used as mix water?',
      answer: 'The lab sheet and the chemical hand. Color is not the test.',
    },
  ],
  calculatorLinks: FLUID_LINKS,
  keywords: 'frac fluids green hat slickwater friction reducer gel breaker biocide sds gpt frac tank',
};

export const FRAC_FLUIDS_EXPERIENCED: FieldBulletin = {
  id: 'frac-fluids-experienced',
  section: 'frac-fluids',
  level: 'experienced',
  topic: 'frac-fluids',
  sectionLabel: 'Frac Fluids',
  title: 'Mixing, Checking, and Timing Frac Fluids',
  subtitle: 'Setpoints, hydration, crosslink time, breaker, and what the viscosity chart shows',
  readMinutes: 14,
  accent: FLUID,
  accentSoft: FLUID_SOFT,
  presentation: 'manual',
  outcomes: [
    'Check a GPT setpoint against a timed catch or a tote strap.',
    'Read a lab viscosity curve and say whether the gel is holding or breaking.',
    'Separate a water-quality problem from a pump problem by what the blender shows.',
  ],
  tldr: [
    'Additive gallons per minute follow clean rate, the 0.042 barrel factor, and the GPT setpoint.',
    'Crosslink time and breaker time have to fit the pipe time and the temperature. A gel that breaks in the pipe does not carry sand.',
    'A viscosity that falls while rate and sand stay steady is a fluid problem. Check water, pH, crosslinker, and breaker before blaming the well.',
  ],
  concepts: [
    'GPT is gallons of additive per thousand gallons of clean fluid.',
    'Apparent viscosity depends on shear rate. Quote the shear rate with the centipoise.',
    'n-prime and K-prime describe a power-law fluid. They are not a single viscosity.',
    'Borate crosslink needs the pH the lab sheet names.',
    'Breaker loading that cleans the pack can also break the gel too early.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'A bucket catch is a chemical exposure',
      body: 'Take the catch at the designated point, with the SDS PPE. Do not catch fluid from a leaking fitting.',
    },
    {
      tone: 'amber',
      title: 'Do not open a densometer source',
      body: 'A density reading is useful. The source housing stays closed. Report a bad reading. Do not open the gauge.',
    },
  ],
  sections: [
    {
      id: 'ff-exp-rate',
      heading: 'From GPT to gallons per minute',
      blocks: [
        {
          type: 'p',
          text: 'The chemical pump has to keep up with the clean rate. Gallons per minute equal clean barrels per minute times 0.042 times GPT, times the efficiency factor if the card uses one. At 80 BPM and 0.50 GPT, the pump should deliver 80 × 0.042 × 0.50 = 1.68 gallons per minute.',
        },
        {
          type: 'formula',
          expression: 'GPM = clean BPM × 0.042 × GPT',
          variables: [
            { symbol: 'BPM', meaning: 'Clean pump rate' },
            { symbol: 'GPT', meaning: 'Gallons of additive per thousand gallons of clean fluid' },
          ],
        },
        {
          type: 'p',
          text: 'A timed catch checks that rate. If the catch finishes early, the pump is delivering more than the setpoint. If it finishes late, the pump is delivering less. The blender handbook shows the bucket-time arithmetic. On the fluid side, the question is whether the fluid leaving the blender has the loading the job design called for.',
        },
        {
          type: 'table',
          table: {
            caption: 'Liquid additive rate at 0.50 GPT and 100 percent of the calculated rate',
            headers: ['Clean rate', 'GPT', 'Additive rate'],
            rows: [
              ['40 BPM', '0.50', '0.84 GPM'],
              ['60 BPM', '0.50', '1.26 GPM'],
              ['80 BPM', '0.50', '1.68 GPM'],
              ['80 BPM', '1.00', '3.36 GPM'],
              ['100 BPM', '0.50', '2.10 GPM'],
            ],
          },
        },
      ],
    },
    {
      id: 'ff-exp-rheology',
      heading: 'Viscosity, shear, n-prime, and K-prime',
      blocks: [
        {
          type: 'p',
          text: 'A gel is not one viscosity. Apparent viscosity falls as shear rate rises for the power-law fluids used in fracturing. A lab sheet that says 297 cp must also say the shear rate. Without the shear rate, the number cannot be compared with the next sheet.',
        },
        {
          type: 'p',
          text: 'Power-law fluids are described by n-prime and K-prime. N-prime is the flow-behavior index. A value below 1 means the fluid thins as shear rises. K-prime is the consistency index. A higher K-prime means a thicker fluid at the same n-prime. Neither number replaces the viscosity readings on the sheet.',
        },
        {
          type: 'table',
          table: {
            caption: 'One lab sheet at 165 °F. Viscosity is apparent viscosity in centipoise. Do not treat this sheet as every gel.',
            headers: ['Time', 'n-prime', 'K-prime', '170 sec⁻¹', '40 sec⁻¹'],
            rows: [
              ['0 min', '0.542', '0.0650', '297 cp', '575 cp'],
              ['10 min', '0.541', '0.0659', '299 cp', '580 cp'],
              ['20 min', '0.539', '0.0674', '302 cp', '588 cp'],
              ['30 min', '0.562', '0.0534', '270 cp', '509 cp'],
              ['40 min', '0.636', '0.0225', '167 cp', '282 cp'],
              ['50 min', '0.721', '0.0033', '37 cp', '56 cp'],
              ['60 min', '0.744', '0.00001', '0 cp', '0 cp'],
            ],
          },
        },
        { type: 'figure', figure: 'fluid-viscosity-time' },
        {
          type: 'p',
          text: 'On that sheet, viscosity at 170 reciprocal seconds holds near 300 cp through 20 minutes, then falls to 270 cp at 30 minutes, 167 cp at 40 minutes, 37 cp at 50 minutes, and 0 cp at 60 minutes. The marked point is 30 minutes and 270 cp. A field check that sees the gel already thin at 20 minutes does not match this sheet.',
        },
        {
          type: 'p',
          text: 'Temperature changes the break. The sheet above is at 165 °F. A hotter well breaks a given breaker loading faster. A cooler well breaks it slower. Do not copy a break time from one well onto another well without the lab sheet for that temperature.',
        },
      ],
    },
    {
      id: 'ff-exp-crosslink',
      heading: 'Hydration, pH, and crosslink time',
      blocks: [
        {
          type: 'p',
          text: 'Dry gel needs water, mixing, and time before it reaches viscosity. Lumps, fish-eyes, or a thin base gel mean the gel is not ready for crosslink. Adding crosslinker to unhydrated gel does not repair the hydration.',
        },
        {
          type: 'p',
          text: 'Borate crosslink wants an alkaline pH. The lab sheet names the pH after buffer and the pH after crosslink. On the example sheet, pH after buffer is 9.8. A field pH well below the sheet is a reason to stop and check the buffer, not a reason to add more crosslinker.',
        },
        {
          type: 'p',
          text: 'Crosslink time has to fit the pipe time. If the fluid crosslinks in the tub and the pipe time is long, the pumps may see a fluid that is already fully crosslinked. If the crosslink is delayed until the fluid is in the fracture, the sand may settle before the gel builds. The lab sheet gives closure and crown times. On the example sheet those times are 2 minutes 56 seconds and 3 minutes 43 seconds. Compare those times with the pipe time on the job, not with a habit from the last well.',
        },
        {
          type: 'list',
          items: [
            'Check base-gel viscosity before crosslinker is added.',
            'Check pH against the lab sheet.',
            'Compare crosslink time with pipe time.',
            'Do not speed a slow crosslink by adding a second crosslinker unless the lab sheet allows it.',
          ],
        },
      ],
    },
    {
      id: 'ff-exp-breaker',
      heading: 'Breaker timing against the pump time',
      blocks: [
        {
          type: 'p',
          text: 'The breaker has to stay quiet while the sand is being placed, then thin the gel after the fracture closes. If the breaker works too early, sand falls out and the stage can screen out. If the breaker never works, gel residue stays in the pack and conductivity suffers.',
        },
        {
          type: 'p',
          text: 'On the example sheet, the fluid is still near 300 cp at 20 minutes and is broken by 60 minutes. That schedule fits a treatment whose pump time and closure time sit inside that window. A stage that will still be pumping at 50 minutes cannot use a fluid that is already at 37 cp at 50 minutes.',
        },
        {
          type: 'p',
          text: 'Encapsulated breaker is used when the design needs the breaker held back until the fracture closes. Liquid breaker acts sooner. Do not swap one for the other because the tote is closer to the blender.',
        },
      ],
    },
    {
      id: 'ff-exp-friction',
      heading: 'Friction reduction and a rising treating pressure',
      blocks: [
        {
          type: 'p',
          text: 'Friction reducer is doing its job when treating pressure at a given rate is lower than the same rate on water alone. If rate is steady and treating pressure climbs while the well is taking fluid, check whether the friction-reducer pump is still delivering. A tote that is not dropping is a fluid-side cause. A well that has stopped taking sand is a different cause.',
        },
        {
          type: 'p',
          text: 'Do not diagnose friction from pressure alone. Rate, sand concentration, and fluid type all move treating pressure. Compare the same rate and the same sand concentration before you call a friction change.',
        },
        {
          type: 'table',
          table: {
            caption: 'Look-alike pressure rises, separated by what else is changing',
            headers: ['What else you see', 'More likely cause', 'First check'],
            rows: [
              ['Rate steady, sand steady, FR tote not dropping', 'Friction reducer not entering the fluid', 'Chemical pump and tote valve'],
              ['Rate steady, sand rising, pressure rising', 'Slurry getting heavier or the well packing off', 'Densometer and the treating chart'],
              ['Rate falling, pressure rising', 'Pumps losing rate or the well screening out', 'Pump rate and the screenout procedure'],
              ['Rate steady, gel viscosity falling', 'Gel breaking or not crosslinking', 'Lab check, pH, and breaker'],
            ],
          },
        },
      ],
    },
    {
      id: 'ff-exp-water',
      heading: 'Produced water and a failed mix',
      blocks: [
        {
          type: 'p',
          text: 'Produced water can carry salt, iron, bacteria, and oil. Those can slow hydration, kill a crosslink, or feed bacteria that eat the gel. The lab sheet for that water is the check. A successful mix on fresh water does not prove the same additives will work on produced water.',
        },
        {
          type: 'p',
          text: 'If the base gel never reaches the lab viscosity, check the water source, the gel loading, and the hydration time before changing the crosslinker. If the base gel is on the sheet and the crosslink fails, then check pH, crosslinker delivery, and contamination.',
        },
        {
          type: 'callout',
          tone: 'amber',
          title: 'Do not chase viscosity with extra breaker',
          body: 'A gel that is too thin is not repaired by adding breaker. Breaker makes the gel thinner. Find why the gel is thin.',
        },
      ],
    },
    {
      id: 'ff-exp-pipe',
      heading: 'Pipe time against crosslink and break',
      blocks: [
        {
          type: 'p',
          text: 'Pipe time is the time the fluid spends from the blender to the perforations. Crosslink time and break time only mean something when they are compared with that pipe time and with the pump time of the stage. A crosslink that finishes in the tub is a different fluid from a crosslink that finishes near the perforations.',
        },
        {
          type: 'p',
          text: 'Worked comparison: if pipe time is about 4 minutes, the fluid is near full crosslink as it reaches the perforations. If pipe time is 12 minutes, the fluid has been crosslinked for a long time before it leaves the pipe. That can be acceptable, or it can mean the fluid is already starting toward the break. Read the viscosity curve, not only the closure time.',
        },
        {
          type: 'p',
          text: 'A delayed crosslink is used when the design wants lower friction in the pipe and a thicker fluid in the fracture. If the delay is longer than the pipe time, the fluid can enter the fracture before it has crosslinked, and sand can settle early. If the delay is much shorter than the pipe time, the pumps pay the friction of a crosslinked fluid for most of the trip.',
        },
      ],
    },
    {
      id: 'ff-exp-qc',
      heading: 'Field checks that belong on the pump schedule',
      blocks: [
        {
          type: 'p',
          text: 'Write the water source, the base-gel viscosity, the pH, the crosslink appearance, and the additive rates. A pump schedule that only says “gel looked good” cannot be compared with the lab sheet. If a check is missed, write that it was missed. Do not fill the blank with the lab value.',
        },
        {
          type: 'p',
          text: 'A viscosity cup or a field rheometer is useful only when the shear and the temperature are recorded. A cup time from a different cup is not the lab viscosity. If the field tool cannot match the lab shear rate, report the field reading as a field reading, and do not force it onto the lab curve.',
        },
        {
          type: 'p',
          text: 'Hydration time belongs on the same pump schedule. A gel sample pulled one minute after the polymer hits the water is not the hydrated gel the lab tested. Pull the sample at the time the procedure names, and write that time beside the viscosity. A good number at the wrong time is a bad check.',
        },
        {
          type: 'p',
          text: 'When the hydrated gel already matches the lab viscosity and the crosslink is late, look at temperature and crosslinker rate before adding a second chemical. A cold morning can slow a crosslink that was on time in the afternoon. Write the fluid temperature with the crosslink check. If the temperature is well below the lab sheet, do not call the crosslink failed until the fluid has had the time the colder condition needs. If the temperature matches the sheet and the crosslink is still late, then check the crosslinker pump. Write the catch result beside that check so the next hand can see both numbers. A missing catch is not the same as a good catch. Record both.',
        },
        {
          type: 'table',
          table: {
            caption: 'Field checks and the lab value they are compared with',
            headers: ['Field check', 'Compare with', 'If it misses'],
            rows: [
              ['Base-gel viscosity', 'Lab base-gel viscosity', 'Check water, loading, and hydration'],
              ['pH after buffer', 'Lab pH, 9.8 on the example sheet', 'Check buffer before adding crosslinker'],
              ['Crosslink appearance', 'Lab closure and crown times', 'Check crosslinker rate and pH'],
              ['Viscosity later in the job', 'Lab curve at the same shear', 'Check breaker, temperature, and water'],
              ['Additive catch', 'GPT setpoint and clean rate', 'Fix the pump before changing the design'],
            ],
          },
        },
      ],
    },
  ],
  examples: [
    {
      id: 'ff-e-gpm',
      title: 'Friction-reducer rate at 80 BPM',
      scenario: 'Clean rate is 80 BPM. Friction reducer is 0.50 GPT. What additive rate should the pump deliver at the calculated rate?',
      formula: 'GPM = clean BPM × 0.042 × GPT',
      steps: [
        { label: 'Thousand gallons per minute', detail: '80 × 0.042 = 3.36.' },
        { label: 'Additive rate', detail: '3.36 × 0.50 = 1.68 GPM.' },
        { label: 'Decision', detail: 'If the catch shows a much lower rate, stop and fix the pump before the stage continues on water alone.' },
      ],
      answer: '1.68 GPM of friction reducer',
    },
    {
      id: 'ff-e-break',
      title: 'Lab break versus a 45 minute pump time',
      scenario: 'The lab sheet shows 167 cp at 40 minutes and 37 cp at 50 minutes, at 170 reciprocal seconds. The stage will still be pumping sand at 45 minutes. Can this fluid carry that schedule?',
      formula: 'Compare the pump time with the time the lab viscosity falls.',
      steps: [
        { label: 'Read the sheet', detail: 'At 40 minutes the fluid is 167 cp. At 50 minutes it is 37 cp.' },
        { label: 'Compare', detail: 'At 45 minutes the fluid is already on the way down from 167 cp toward 37 cp.' },
        { label: 'Decision', detail: 'Do not pump this sheet on a 45 minute sand schedule without a new lab check. The gel is breaking while sand is still being placed.' },
      ],
      answer: 'No. Get a fluid that still holds viscosity through the pump time.',
    },
    {
      id: 'ff-e-ph',
      title: 'Low pH on a borate crosslink',
      scenario: 'The lab sheet calls for pH 9.8 after buffer. The field pH is 7.2. The crosslink looks weak.',
      formula: 'Match field pH to the lab sheet before changing crosslinker.',
      steps: [
        { label: 'Compare', detail: '7.2 is well below 9.8.' },
        { label: 'Decision', detail: 'Check the buffer and the water. Do not add extra crosslinker to force a crosslink at the wrong pH.' },
      ],
      answer: 'Correct the pH. Do not add more crosslinker first.',
    },
    {
      id: 'ff-e-friction',
      title: 'Pressure up, friction-reducer tote not moving',
      scenario: 'Rate is steady at 80 BPM. Sand is steady. Treating pressure has climbed 600 psi. The friction-reducer tote level has not moved for 4 minutes.',
      formula: 'A steady tote with rising pressure at constant rate and sand points at the additive, not at a rate change.',
      steps: [
        { label: 'Rule out rate and sand', detail: 'Both are steady, so the pressure rise is not from a rate increase or a sand increase.' },
        { label: 'Check the tote', detail: 'The tote is not dropping, so friction reducer is not entering the fluid.' },
        { label: 'Decision', detail: 'Tell the blender operator and the treater. Restore the friction-reducer rate. Do not raise pump rate to chase the pressure.' },
      ],
      answer: 'Restore friction reducer. Do not raise rate to hide the pressure rise.',
    },
    {
      id: 'ff-e-water',
      title: 'Base gel thin on produced water',
      scenario: 'The same gel loading that made the lab viscosity on fresh water is thin on produced water. Crosslink has not been added yet.',
      formula: 'Fix the base gel before judging the crosslink.',
      steps: [
        { label: 'Locate the failure', detail: 'The base gel is already thin, so the crosslink has not been tested yet.' },
        { label: 'Decision', detail: 'Check the water source, bacteria, and hydration. Do not add crosslinker to a base gel that missed the lab viscosity.' },
      ],
      answer: 'Stop and check the water and the hydration. Do not crosslink a thin base gel.',
    },
  ],
  troubleshooting: [
    {
      see: 'Treating pressure climbs while rate, sand, and the friction-reducer tote are all steady',
      cause: 'The well is taking less fluid, or slurry density rose without a tote change',
      action: 'Read the densometer and the chart. Do not add friction reducer just because pressure rose.',
    },
    {
      see: 'Treating pressure climbs and the friction-reducer tote is not dropping',
      cause: 'Friction reducer is not entering the fluid',
      action: 'Check the chemical pump, the tote valve, and the label. Restore the rate.',
    },
    {
      see: 'Base gel viscosity matches the sheet, but the fluid never crosslinks',
      cause: 'pH, missing crosslinker, or contaminated water',
      action: 'Check pH and the crosslinker pump before adding more gel.',
    },
    {
      see: 'Gel is thin at 20 minutes, and the lab sheet still shows about 300 cp',
      cause: 'Wrong breaker, high temperature, or the wrong fluid',
      action: 'Stop sand if the design needs the gel. Recheck the fluid against the sheet.',
    },
    {
      see: 'Densometer jumps while the sand screws are steady',
      cause: 'Air, a water change, or a meter fault, not necessarily more sand',
      action: 'Compare the tub, the water source, and the screw rate. Do not open the densometer.',
    },
  ],
  selfCheck: [
    {
      question: 'What additive rate does 80 BPM and 0.50 GPT require?',
      answer: '1.68 gallons per minute.',
    },
    {
      question: 'Why must a viscosity reading name the shear rate?',
      answer: 'Apparent viscosity changes with shear. A centipoise number without shear cannot be compared.',
    },
    {
      question: 'On the example lab sheet, what is the viscosity at 30 minutes and 170 reciprocal seconds?',
      answer: '270 cp.',
    },
    {
      question: 'The base gel is thin before crosslinker is added. What do you check first?',
      answer: 'Water, gel loading, and hydration time. Do not add crosslinker to repair a thin base gel.',
    },
    {
      question: 'Rate and sand are steady, pressure is up, and the friction-reducer tote is not dropping. What is the first check?',
      answer: 'The friction-reducer pump and tote. Restore that additive before changing rate.',
    },
    {
      question: 'Why can a fluid that breaks at 50 minutes be wrong for a 45 minute sand stage?',
      answer: 'The gel is already losing viscosity while sand is still being placed, so sand can settle and the stage can screen out.',
    },
  ],
  calculatorLinks: FLUID_LINKS,
  keywords: 'frac fluids experienced gpt gpm viscosity n prime k prime crosslink breaker ph produced water',
};

export const FRAC_FLUIDS_SEASONED: FieldBulletin = {
  id: 'frac-fluids-seasoned',
  section: 'frac-fluids',
  level: 'seasoned',
  topic: 'frac-fluids',
  sectionLabel: 'Frac Fluids',
  title: 'Fluid Design, Leakoff, and the Break Schedule',
  subtitle: 'Governing relationships, typical ranges, where the rules fail, and the judgement call',
  readMinutes: 14,
  accent: FLUID,
  accentSoft: FLUID_SOFT,
  presentation: 'manual',
  outcomes: [
    'State the GPT, power-law, and efficiency relationships and the ranges the sources give.',
    'Choose a fluid and a breaker schedule from temperature, pump time, and water quality.',
    'Say where a lab sheet, a friction rule, or an efficiency target stops being reliable.',
  ],
  tldr: [
    'Power-law viscosity follows n-prime and K-prime. A single centipoise number is only valid at the shear rate where it was measured.',
    'Fluid efficiency is the share of pumped fluid still in the fracture. The textbook balance range is 40 to 60 percent.',
    'The judgement call is whether the fluid will still carry sand at the end of the pump time, and still break after closure.',
  ],
  concepts: [
    'n-prime below 1 means the fluid thins as shear rises.',
    'A lab sheet is valid for its temperature, water, and loadings only.',
    'Efficiency that is too low leaks the pad away. Efficiency that is too high delays closure.',
    'Breaker that protects conductivity can also screen the job out if it acts early.',
    'Produced water can invalidate a fresh-water lab sheet.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'A design change is still a chemical change',
      body: 'Changing breaker, crosslinker, or water source changes the hazards on the blender. The SDS and the JSA still govern the people at the tub.',
    },
    {
      tone: 'amber',
      title: 'Do not extend a lab sheet past its temperature',
      body: 'A break time measured at 165 °F is not the break time in a hotter well. Get the sheet for the well temperature.',
    },
  ],
  sections: [
    {
      id: 'ff-sea-power',
      heading: 'The power-law relationship, and what n-prime and K-prime mean',
      blocks: [
        {
          type: 'p',
          text: 'For a power-law fluid, shear stress rises with shear rate raised to n-prime, and K-prime sets the scale. Apparent viscosity falls as shear rate rises when n-prime is below 1. That is why a gel can be thick in the fracture, where shear is lower, and thinner in the pipe, where shear is higher. A Newtonian fluid has n-prime of 1 and one viscosity.',
        },
        {
          type: 'formula',
          expression: 'For n-prime under 1, higher shear means lower apparent viscosity',
          variables: [
            { symbol: 'n-prime', meaning: 'Flow-behavior index from the lab sheet' },
            { symbol: 'K-prime', meaning: 'Consistency index from the lab sheet' },
            { symbol: 'shear rate', meaning: 'The shear at which viscosity was measured' },
          ],
        },
        {
          type: 'p',
          text: 'On the 165 °F lab sheet, n-prime starts at 0.542 and K-prime starts at 0.0650. At 170 reciprocal seconds the viscosity is 297 cp. At 40 reciprocal seconds it is 575 cp. The same fluid is thicker at the lower shear. Quoting 297 cp without the shear rate hides that difference.',
        },
        {
          type: 'table',
          table: {
            caption: 'Typical readings from one 165 °F lab sheet. Use the sheet for the fluid on location, not these numbers.',
            headers: ['Item', 'Sheet value', 'Where it breaks down'],
            rows: [
              ['n-prime at 0 min', '0.542', 'Changes as the breaker works'],
              ['K-prime at 0 min', '0.0650', 'Falls as viscosity falls'],
              ['Viscosity at 170 sec⁻¹', '297 cp', 'Not the viscosity at 40 sec⁻¹'],
              ['Viscosity at 40 sec⁻¹', '575 cp', 'Not a pipe-friction viscosity by itself'],
              ['pH after buffer', '9.8', 'A different crosslink can want a different pH'],
              ['Break to 0 cp', '60 min', 'Only at this temperature and loading'],
            ],
          },
        },
        {
          type: 'p',
          text: 'The rule breaks down when the fluid is no longer the fluid on the sheet. A water change, a missed gel loading, or a temperature miss moves n-prime, K-prime, and the break time. The judgement call is whether the field checks still match the sheet. If they do not, the sheet is no longer the design.',
        },
      ],
    },
    {
      id: 'ff-sea-friction',
      heading: 'Friction reduction is a pressure comparison, not a tote size',
      blocks: [
        {
          type: 'p',
          text: 'Friction reducer earns its place by lowering the pressure needed to move a given rate. The comparison has to be at the same rate, the same iron, and the same fluid density. A pressure drop after sand starts is not a friction-reducer result. A pressure drop after rate is cut is not a friction-reducer result either.',
        },
        {
          type: 'p',
          text: 'High-viscosity friction reducer adds carrying capacity that plain friction reducer does not. It still does not match a crosslinked gel for a design that needs a wide, sand-filled fracture at moderate rate. The judgement is the sand schedule and the rate, not the fashion of the basin.',
        },
        {
          type: 'p',
          text: 'The rule breaks down in small iron and at very high rate, where friction is a large part of surface pressure. It also breaks down when the friction-reducer pump is not delivering. A design GPT that never enters the fluid does not reduce friction.',
        },
      ],
    },
    {
      id: 'ff-sea-leakoff',
      heading: 'Leakoff, efficiency, and the 40 to 60 percent range',
      blocks: [
        {
          type: 'p',
          text: 'Fracture volume equals fluid injected minus fluid that leaks off. Fluid efficiency is the percentage of injected fluid still in the fracture at that time. If efficiency is 10 to 20 percent, most of the fluid has leaked off and the created fracture volume is only a small part of the volume pumped. If efficiency is 80 to 90 percent, the fracture will not close rapidly after the treatment. The textbook balance is 40 to 60 percent.',
        },
        {
          type: 'formula',
          expression: 'Fracture fluid remaining = pumped volume × efficiency',
          variables: [
            { symbol: 'barrels pumped', meaning: 'Clean fluid plus the slurry volume the design counts' },
            { symbol: 'efficiency', meaning: 'Share of that fluid that has not leaked off' },
          ],
        },
        { type: 'figure', figure: 'fluid-efficiency-leakoff' },
        {
          type: 'p',
          text: 'The chart is drawn for 10,000 barrels pumped. At 50 percent efficiency, 5,000 barrels are still in the fracture and 5,000 barrels have leaked off. At 20 percent efficiency, only 2,000 barrels remain in the fracture. At 80 percent, 8,000 barrels remain, and closure will be slow.',
        },
        {
          type: 'table',
          table: {
            caption: 'Efficiency ranges from the fracturing chapter, and what they do to a 10,000 barrel treatment',
            headers: ['Efficiency', 'Source range', 'Fluid still in the fracture', 'What it means'],
            rows: [
              ['20%', 'Low, 10 to 20%', '2,000 bbl', 'Most fluid leaked off; fracture volume is small'],
              ['50%', 'Inside 40 to 60%', '5,000 bbl', 'Balance between creating the fracture and closing it'],
              ['80%', 'High, 80 to 90%', '8,000 bbl', 'Fracture closes slowly after the job'],
            ],
          },
        },
        {
          type: 'p',
          text: 'In low-permeability rock, formation permeability controls leakoff. In high-permeability rock, a fluid-loss additive is often added. In naturally fractured rock, efficiency can fall to 10 to 20 percent or less, and the treatment often needs high rate plus fluid-loss control. The 40 to 60 percent range is a balance target, not a promise that every well will land there.',
        },
        {
          type: 'p',
          text: 'The rule breaks down when leakoff is dominated by natural fractures rather than by matrix permeability. A fluid-loss additive that works in tight rock may not hold a naturally fractured interval. The judgement call is whether the pad is still ahead of the sand when the sand reaches the perforations.',
        },
      ],
    },
    {
      id: 'ff-sea-breaker',
      heading: 'Breaker design is a timing problem',
      blocks: [
        {
          type: 'p',
          text: 'Breaker raises retained conductivity by cutting gel and by partly destroying filter cake. Too much breaker drops viscosity during the treatment, sand settles, and the stage can screen out. The design needs enough viscosity through the pump time and a break after the sand is in place.',
        },
        {
          type: 'p',
          text: 'A published example uses a 40 lb per thousand gallon polymer gel with a borate crosslink, and shows retained permeability rising as breaker loading rises. That example is a lab result, not a field loading to copy. The field loading comes from the lab sheet for the well temperature and the pump time.',
        },
        {
          type: 'p',
          text: 'Temperature is the usual reason a copied loading fails. Higher temperature speeds the break. A loading that held viscosity for 40 minutes at 165 °F can break early in a hotter well. Encapsulated breaker holds the chemical back until closure. It is the choice when liquid breaker would act during pumping.',
        },
        {
          type: 'p',
          text: 'The judgement call at the blender is whether the fluid on the tub still matches the sheet. If viscosity is already falling and sand is still going away, stop and rebuild the fluid. Do not finish the stage on a broken gel because the sand is already on the belt.',
        },
      ],
    },
    {
      id: 'ff-sea-water',
      heading: 'Water quality can void the design',
      blocks: [
        {
          type: 'p',
          text: 'The lab sheet assumes the water that was tested. Produced water with salt, iron, bacteria, or oil can miss that sheet even when every additive pump is on setpoint. A fresh-water pilot mix is not a produced-water qualification.',
        },
        {
          type: 'p',
          text: 'Bacteria matter twice. They eat gel during the job, and they can sour a tank overnight. Biocide loading follows the lab and the job design. A tank that sat untreated is not made safe by adding biocide at the blender after the gel has already failed.',
        },
        {
          type: 'p',
          text: 'The rule breaks down when the water changes during the stage. A switch from fresh water to produced water in the middle of a gel stage can drop viscosity with no change in the gel setpoint. Watch the water source as closely as the additive pumps.',
        },
      ],
    },
    {
      id: 'ff-sea-judge',
      heading: 'The judgement call before the pad',
      blocks: [
        {
          type: 'p',
          text: 'Before the pad, write four things: the fluid family, the lab break time, the pump time, and the water source. If the break time is shorter than the pump time, the fluid is wrong. If the water is not the water on the sheet, the sheet is not yet valid. If the sand schedule needs a crosslinked gel, friction reducer alone is the wrong family.',
        },
        {
          type: 'p',
          text: 'During the stage, a pressure change is not enough to change the fluid. Read rate, sand, density, and the additive totes with the pressure. Change the fluid only when those readings show the fluid is off the design. A late decision to add breaker because pressure rose is how a carrying gel becomes a settling gel. The same caution applies to a water switch: qualify the new water before the sand schedule depends on it. If the pad volume was cut because the tanks ran short, say so before the sand starts, because a short pad and a broken gel can look alike on the pressure chart.',
        },
        {
          type: 'callout',
          tone: 'amber',
          title: 'Do not finish a stage on a fluid that has already broken',
          body: 'If the gel is thin and sand is still being pumped, stop the sand. A screenout on a broken gel is a fluid failure, not a reason to raise rate.',
        },
      ],
    },
    {
      id: 'ff-sea-crosslink',
      heading: 'Crosslink timing against pipe time',
      blocks: [
        {
          type: 'p',
          text: 'Crosslink time is a design variable, not a habit. The fluid should reach the fracture with enough viscosity to carry sand, and it should not spend the whole pipe trip as a fully crosslinked fluid if the design wanted lower pipe friction. The lab closure and crown times are the numbers to compare with pipe time.',
        },
        {
          type: 'p',
          text: 'On the example sheet, closure is 2 minutes 56 seconds and crown is 3 minutes 43 seconds. A pipe time near 4 minutes puts the crown near the perforations. A pipe time of 1 minute puts a still-crosslinking fluid at the perforations. A pipe time of 15 minutes puts a fluid that has been at crown for a long time at the perforations, and the break curve then matters more than the closure time.',
        },
        {
          type: 'p',
          text: 'The rule breaks down when temperature in the pipe is not the lab temperature. A fluid that crosslinks slowly in a cold tub can crosslink faster once it warms in the well. The judgement call is to use the lab time at the expected fluid temperature, not the time you saw in a cold sample bucket.',
        },
      ],
    },
    {
      id: 'ff-sea-family',
      heading: 'Choosing the fluid family',
      blocks: [
        {
          type: 'p',
          text: 'Slickwater fits a high-rate, high-sand design in rock that can take the rate, where the sand is carried by velocity more than by viscosity. Linear gel fits a design that needs more carrying power than slickwater but does not need a full crosslink. Crosslinked gel fits a design that needs the sand held up at lower rate or in a wider fracture. Foam fits a low-pressure well that needs help flowing back. Those are design choices. The fluid on location has to be the family the design named.',
        },
        {
          type: 'p',
          text: 'The rule breaks down when the water will not support the chosen family. A crosslinked gel designed on fresh water can fail on produced water even though the family was right for the rock. Qualify the water, or change the water, before changing the family.',
        },
        {
          type: 'table',
          table: {
            caption: 'Fluid family against the job it is usually asked to do',
            headers: ['Family', 'Typical use', 'Where it fails'],
            rows: [
              ['Slickwater', 'High rate, high sand volume', 'Sand settles if rate falls'],
              ['Linear gel', 'More carrying power than slickwater', 'Still settles faster than a crosslink'],
              ['Crosslinked gel', 'Hold sand at lower rate', 'Breaks early if breaker or temperature is wrong'],
              ['Foam', 'Low-pressure wells that need flowback help', 'Covered in the foam handbook; quality must be controlled'],
            ],
          },
        },
      ],
    },
  ],
  examples: [
    {
      id: 'ff-s-shear',
      title: 'Same fluid, two shear rates',
      scenario: 'The lab sheet at 0 minutes shows 297 cp at 170 reciprocal seconds and 575 cp at 40 reciprocal seconds. A field viscometer reading is being compared with 297 cp. What must be true?',
      formula: 'Compare viscosity only at the same shear rate.',
      steps: [
        { label: 'Read both values', detail: '297 cp and 575 cp are the same fluid at two shear rates.' },
        { label: 'Decision', detail: 'The field reading can be compared with 297 cp only if the field shear rate is 170 reciprocal seconds. Otherwise the comparison is invalid.' },
      ],
      answer: 'Match the shear rate before comparing the centipoise.',
    },
    {
      id: 'ff-s-efficiency',
      title: 'Leakoff on a 10,000 barrel treatment',
      scenario: 'A treatment pumps 10,000 bbl. Efficiency is 20 percent. How much fluid is still in the fracture, and is that in the textbook balance range?',
      formula: 'Remaining fracture fluid = pumped barrels × efficiency.',
      steps: [
        { label: 'Remaining fluid', detail: '10,000 × 0.20 = 2,000 bbl.' },
        { label: 'Leakoff', detail: '10,000 − 2,000 = 8,000 bbl have leaked off.' },
        { label: 'Compare', detail: '20 percent is in the low range of 10 to 20 percent, below the 40 to 60 percent balance range.' },
        { label: 'Decision', detail: 'The pad may not stay ahead of the sand. Review rate and fluid-loss control before pumping the same design again.' },
      ],
      answer: '2,000 bbl remain in the fracture. Efficiency is below the 40 to 60 percent range.',
    },
    {
      id: 'ff-s-balance',
      title: 'A 50 percent efficiency case',
      scenario: 'The same 10,000 bbl treatment has 50 percent efficiency. How much fluid remains, and how much has leaked off?',
      formula: 'Remaining = pumped × efficiency. Leakoff = pumped − remaining.',
      steps: [
        { label: 'Remaining', detail: '10,000 × 0.50 = 5,000 bbl.' },
        { label: 'Leakoff', detail: '10,000 − 5,000 = 5,000 bbl.' },
        { label: 'Decision', detail: '50 percent sits inside the 40 to 60 percent balance range. Keep the design unless the pad volume is still short of the sand.' },
      ],
      answer: '5,000 bbl remain and 5,000 bbl have leaked off.',
    },
    {
      id: 'ff-s-hot',
      title: 'A 165 °F sheet on a hotter well',
      scenario: 'The lab sheet was run at 165 °F and holds about 300 cp through 20 minutes. The well is hotter than 165 °F. No sheet exists at the well temperature.',
      formula: 'A break time is valid only at the temperature where it was measured.',
      steps: [
        { label: 'Compare temperatures', detail: 'The well is hotter than the sheet.' },
        { label: 'Decision', detail: 'Do not use the 165 °F break time. Get a sheet at the well temperature before the gel stage.' },
      ],
      answer: 'Hold the gel stage until a sheet at well temperature is in hand.',
    },
    {
      id: 'ff-s-water-switch',
      title: 'Water source changes during a gel stage',
      scenario: 'Halfway through a gel stage, the blender switches from the tested fresh water to produced water. Gel viscosity falls. Additive pumps are still on setpoint.',
      formula: 'The lab sheet applies to the water that was tested.',
      steps: [
        { label: 'See the change', detail: 'Additive rates are steady, so the viscosity drop is not a missed setpoint.' },
        { label: 'Decision', detail: 'Stop sand if the design needs the gel. Return to the tested water, or qualify the produced water before continuing.' },
      ],
      answer: 'Stop and restore the tested water, or qualify the new water before more sand.',
    },
  ],
  troubleshooting: [
    {
      see: 'Viscosity falls while every additive pump stays on setpoint',
      cause: 'Water source changed, temperature is higher than the sheet, or breaker was added early',
      action: 'Check the water, the temperature, and the breaker tote. Do not add more gel until the cause is known.',
    },
    {
      see: 'Viscosity is high, sand is going away, and treating pressure climbs late in the stage',
      cause: 'The well may be packing off, or the gel may not be breaking on schedule',
      action: 'Read rate and the chart. A late pressure climb is not proof the gel is healthy.',
    },
    {
      see: 'Pad is gone and sand hits the perforations with pressure rising fast',
      cause: 'Leakoff used up the pad: low efficiency, natural fractures, or a short pad',
      action: 'Follow the screenout procedure. Review efficiency and pad volume before the next stage.',
    },
    {
      see: 'The well stays shut in and pressure falls very slowly after the job',
      cause: 'Fluid efficiency was high, so the fracture is slow to close',
      action: 'Do not force flowback against the procedure. Record the slow decline.',
    },
    {
      see: 'Fresh-water pilot mix is good, produced-water mix is thin',
      cause: 'The produced water does not match the lab sheet',
      action: 'Do not run the produced water on the fresh-water sheet. Qualify the water.',
    },
  ],
  selfCheck: [
    {
      question: 'What does an n-prime below 1 say about a gel?',
      answer: 'Apparent viscosity falls as shear rate rises.',
    },
    {
      question: 'On the example sheet, why is 297 cp not the only viscosity of that fluid?',
      answer: 'At 40 reciprocal seconds the same fluid is 575 cp. Viscosity depends on shear.',
    },
    {
      question: 'Which efficiency band does the fracturing chapter treat as the preferred balance?',
      answer: '40 to 60 percent.',
    },
    {
      question: 'At 20 percent efficiency, how much of a 10,000 barrel treatment is still in the fracture?',
      answer: '2,000 barrels.',
    },
    {
      question: 'Why can too much breaker screen a job out?',
      answer: 'The gel thins during pumping, sand settles, and the fracture can pack off before the stage is finished.',
    },
    {
      question: 'A lab sheet was run at 165 °F. Can its break time be used in a hotter well?',
      answer: 'No. Get a sheet at the well temperature.',
    },
    {
      question: 'Additive pumps are on setpoint and viscosity falls after a switch to produced water. What failed?',
      answer: 'The water no longer matches the lab sheet. The setpoints alone do not prove the fluid.',
    },
  ],
  calculatorLinks: FLUID_LINKS,
  keywords: 'frac fluids seasoned n prime k prime efficiency leakoff breaker temperature produced water viscosity',
};
