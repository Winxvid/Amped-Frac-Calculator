import type { FieldBulletin } from '../types';

const GREEN = '#065f46';
const GREEN_SOFT = '#d1fae5';

const HF_AID =
  'If HF contacts skin or eyes, start flushing with water immediately and remove contaminated clothing, call for emergency medical help, then apply calcium gluconate gel to skin only, never in the eyes, per the site HF procedure.';

export const ACID_STIM_GREEN: FieldBulletin = {
  id: 'acid-stim-green',
  section: 'acid-stim',
  level: 'green',
  topic: 'acid-stim',
  sectionLabel: 'Acid',
  title: 'Acid and Chemical Stimulation for New Hands',
  subtitle: 'What the acids do, how to stay out of them, and when to stop',
  readMinutes: 14,
  accent: GREEN,
  accentSoft: GREEN_SOFT,
  presentation: 'manual',
  outcomes: [
    'Name what hydrochloric acid and hydrofluoric acid are used for.',
    'Stay out of acid, and start the right first aid if contact happens.',
    'Stop and call when a line weeps, a tank is unmarked, or someone asks you to neutralize acid on skin.',
  ],
  tldr: [
    'Hydrochloric acid dissolves carbonate rock and many scales. Hydrofluoric acid is used on sandstone and can injure even when the burn does not hurt at first.',
    'Always add acid to water. Never add water to concentrated acid.',
    'Flush acid off skin and eyes with water right away. Do not neutralize acid on the body. HF has its own first-aid steps.',
  ],
  concepts: [
    'HCl is the common acid for limestone, dolomite, and carbonate scale.',
    'HF is a sandstone acid and a medical emergency on contact.',
    'Acid is mixed by adding acid to water.',
    'The SDS and the label decide the PPE.',
    'A new hand reports leaks and stays out of the splash zone.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'Acid on skin or in eyes',
      body: 'Start flushing with plenty of clean, gentle, low-pressure water. Remove contaminated clothing while flushing. Get medical help and follow the SDS. Do not put baking soda or any other neutralizer on the body.',
    },
    {
      tone: 'red',
      title: 'HF exposure',
      body: 'If HF gets on skin or in eyes, start rinsing with water right away. Take off clothes that HF touched. Call for emergency medical help. Put calcium gluconate gel on skin only. Never put that gel in the eyes. Follow the site HF procedure.',
    },
    {
      tone: 'amber',
      title: 'Read the SDS before you touch the tote',
      body: 'Wear chemical splash goggles plus a face shield, acid-resistant gloves, a suit or apron, and boots. Safety glasses alone are not enough around acid.',
    },
  ],
  sections: [
    {
      id: 'acid-green-what',
      heading: 'What acid is doing on this job',
      blocks: [
        {
          type: 'p',
          text: 'Acid is a liquid that can eat some kinds of rock. That can help oil or gas flow. Hydrochloric acid is often written HCl. HCl eats carbonate rock. Limestone and dolomite are carbonate rocks. HCl also eats many carbonate scales. Scale is a hard crust that can grow inside pipe.',
        },
        {
          type: 'p',
          text: 'When acid eats rock, the acid gets used up. Used-up acid is called spent acid. Spent acid is weaker than fresh acid. It can still hold bits of metal. Treat spent acid as dirty fluid. Stay out of it.',
        },
        {
          type: 'p',
          text: 'Hydrofluoric acid is often written HF. HF is used on sandstone. Sandstone is rock made of sand grains and clay. HCl alone does not eat those grains and clay. HF can hurt you in a quiet way. The burn may not hurt at first. The hurt can keep going after the splash. Treat any HF splash as an emergency, even if the skin looks fine.',
        },
        {
          type: 'p',
          text: 'Some jobs use weaker acids or mixed acids. The job design names the product. The job design is the plan for this well. The SDS is the safety sheet for that product. Do not guess that a tote is HCl because the last job used HCl. Read the label before a hose is hooked up.',
        },
      ],
    },
    {
      id: 'acid-green-mix',
      heading: 'Acid goes into water, not the other way around',
      blocks: [
        {
          type: 'p',
          text: 'Strong acid mixed the wrong way can flash and splash. Flash means it can heat up fast and jump. Add acid to water. Water is already in the tank. Acid goes in slowly while the tank is mixed. Never pour water into a tank of concentrated acid. Concentrated means the acid is still strong.',
        },
        {
          type: 'p',
          text: 'The amount of water is a math job, not a guess. The Chem calculator uses mass balance and the number 8.34. Mass balance means the acid amount is counted by weight, not only by looks. A new hand does not have to run that math unless asked. Stop the mix if the tank holds the wrong product, if the vent is closed, or if someone starts adding water to acid.',
        },
        {
          type: 'callout',
          tone: 'amber',
          title: 'Stay out of the splash zone while acid is mixed',
          body: 'Stand where the JSA says. The JSA is the job safety plan. A hose weep or a tank overflow can put acid on skin before you see the stream. Do not lean over an open acid tank.',
        },
      ],
    },
    {
      id: 'acid-green-spot',
      heading: 'Acid in the pipe is a volume, not a guess',
      blocks: [
        {
          type: 'p',
          text: 'Before acid reaches the rock, it has to fill the tubing. Tubing is the pipe in the well. Fill volume comes from the inside width and the length. A longer or wider pipe holds more acid. A guessed volume can leave acid in the pipe or push it past the zone. The zone is the part of the well the acid is meant to treat.',
        },
        { type: 'figure', figure: 'acid-spot-volume' },
        {
          type: 'p',
          text: 'The chart is 2.441 inch tubing. At 8,200 ft the pipe holds 47.46 barrels. The marked point is that math. If the pump schedule length or the tubing size is different, the volume changes. The pump schedule is the list of what to pump, how much, and how fast. Ask the supervisor before anyone pumps a volume that does not match the tally. The tally is the counted pipe length.',
        },
      ],
    },
    {
      id: 'acid-green-ppe',
      heading: 'PPE, eyewash, and the SDS',
      blocks: [
        {
          type: 'p',
          text: 'PPE means the clothes and gear that keep acid off you. The SDS lists the hazards and the first aid. Read it before the job, not after a splash. GHS labels on the tote match that SDS. GHS is the hazard picture and word system on the label. If the label is missing or cannot be read, do not use the tote. Tell the chemical hand.',
        },
        {
          type: 'list',
          items: [
            'Chemical splash goggles and a face shield.',
            'Acid-resistant gloves, suit or apron, and boots.',
            'Eyewash and water that can flush for the time the SDS requires.',
            'A second person who knows where the eyewash is.',
          ],
        },
        {
          type: 'p',
          text: 'Gloves wet with acid are dirty. Do not wipe your face with them. Take them off without touching the outside, then wash. If acid gets inside a glove or a boot, take it off while you rinse.',
        },
      ],
    },
    {
      id: 'acid-green-first',
      heading: 'First aid starts with water',
      blocks: [
        {
          type: 'p',
          text: 'For ordinary acid on skin or in eyes, rinse at once with plenty of clean, gentle, low-pressure water. Keep rinsing while clothes come off. Get medical help. Follow the SDS. Do not cancel the acid on the body with baking soda or another chemical. That can add heat and delay the rinse.',
        },
        {
          type: 'p',
          text: 'HF has its own steps. Start the water rinse at once. Get clothing off. Call emergency medical help. Use calcium gluconate gel only on skin, and only as the site HF procedure says. Keep that gel out of the eyes.',
        },
        {
          type: 'p',
          text: 'Know where the eyewash is before acid is unloaded. If you see a splash, call for help and start the rinse. Do not wait to see if the skin turns red. HF can look small and still be serious.',
        },
      ],
    },
    {
      id: 'acid-green-gas',
      heading: 'Acid can make a toxic gas',
      blocks: [
        {
          type: 'p',
          text: 'If acid touches iron sulfide scale, the mix can make hydrogen sulfide. That gas is a poison. It can also make your nose stop smelling it. Do not put your face over an acid tank or a returns line to check for smell. Returns are fluid that comes back from the well. If the monitor alarms, leave the area and call the supervisor.',
        },
        {
          type: 'p',
          text: 'Acid also reacts with metal and can make hydrogen, which can burn. Keep sparks and flames away from acid tanks and vents. The SDS and the JSA name the gas checks for the job. Follow that plan. Do not turn off an alarm.',
        },
      ],
    },
    {
      id: 'acid-green-unload',
      heading: 'Unloading and connecting acid',
      blocks: [
        {
          type: 'p',
          text: 'Acid totes and trucks arrive with labels. Confirm the label matches the job design before a hose is hooked up. Chock the trailer if the procedure says to. A chock is a block that keeps wheels from rolling. Keep extra people out of the unload area. A dropped hose end can splash acid farther than you expect.',
        },
        {
          type: 'p',
          text: 'Hoses and fittings for acid must be made for that acid. A hose that carried a different chemical can dirty the acid or fail. If a fitting weeps during hookup, stop and tell the chemical hand. Do not tighten a weeping acid fitting with a bare hand or a soaked glove.',
        },
        {
          type: 'p',
          text: 'After the transfer, cap the hose ends and keep them off the ground. Acid left in a hose is still acid. Wash tools as the procedure says, and keep that wash water out of places where someone can step or kneel.',
        },
      ],
    },
    {
      id: 'acid-green-returns',
      heading: 'Returns and leftover acid',
      blocks: [
        {
          type: 'p',
          text: 'Fluid that comes back after an acid job can still be acidic. Stay out of the returns path. Do not open a returns valve just to look at the stream. If returns splash on the ground, warn people away and call the supervisor.',
        },
        {
          type: 'p',
          text: 'Leftover acid in a tank or tote stays labeled and closed. Do not pour leftover acid into a water tank to get rid of it. Disposal follows the SDS and the company procedure. Do not decide that leftover acid is harmless.',
        },
        {
          type: 'p',
          text: 'Empty totes can still hold a little acid at the bottom. That leftover bit is called a heel. Treat an empty tote as dirty until the chemical hand says it was rinsed under the procedure. Do not tip a tote to drain the heel onto the pad.',
        },
      ],
    },
    {
      id: 'acid-green-watch',
      heading: 'What to watch while acid is pumped',
      blocks: [
        {
          type: 'p',
          text: 'During the job, stay outside the keep-out zone unless you are given a task there. Watch hose ends, tank vents, and the returns line from the place the JSA allows. A small leak can become a splash if pressure rises. Call it as soon as you see it.',
        },
        {
          type: 'p',
          text: 'Do not take an acid sample unless you are trained and wearing the acid PPE. A sample bottle can splash when the valve is cracked. The chemical hand takes the sample. Keep people away from the sample point, and report a spill.',
        },
        {
          type: 'p',
          text: 'If the pumps stop, acid may still be in the iron. Iron means the treating pipes and fittings. Do not break a union because the pumps are quiet. A union is a joint that connects two pieces of iron. Confirm zero pressure under the procedure before any fitting is opened. Acid under pressure is both a chemical splash and a pressure release.',
        },
        {
          type: 'p',
          text: 'Night work uses the same rules. Use enough light to see a leak and a label. Do not use a flashlight held by someone in the splash zone. If you cannot see the label or the fitting, stop and get light. Rain and mud can hide a small leak. If wet ground by a fitting might be water or acid, treat it as acid until the chemical hand checks it.',
        },
      ],
    },
    {
      id: 'acid-green-handoff',
      heading: 'Hand the acid job off cleanly',
      blocks: [
        {
          type: 'p',
          text: 'When your shift ends, tell the next hand which tanks hold acid, which hoses were used for acid, and whether any spill or splash happened. A tank that looks like water can still hold acid. The next hand should not have to guess from smell.',
        },
        {
          type: 'p',
          text: 'Point out the eyewash, the SDS binder, and any tote rejected for a bad label. If a fitting was left capped, say so. If a fitting was left open, say that too, and stay until the supervisor knows.',
        },
        {
          type: 'p',
          text: 'Do not leave acid PPE in a pile with ordinary gloves. Dirty PPE is handled as the procedure says. Clean PPE stays clean only if it never touched acid.',
        },
        {
          type: 'p',
          text: 'If you are not sure a line was flushed, say you are not sure. A sure wrong answer is worse than a gap the next hand can check. Walk the acid area once more before you leave, and report any drip, open cap, or unlabeled container.',
        },
      ],
    },
    {
      id: 'acid-green-stop',
      heading: 'When a new hand stops and calls',
      blocks: [
        {
          type: 'list',
          items: [
            'A tote has no readable label, or the product does not match the job design.',
            'Someone starts pouring water into concentrated acid.',
            'An acid hose weeps, or acid is on the ground.',
            'A person is splashed, even if they say it does not hurt.',
            'A gas monitor alarms near the acid tanks or the returns.',
            'The pumped volume does not match the tubing tally.',
          ],
        },
        {
          type: 'p',
          text: 'Stopping means call the supervisor and stay clear. Do not open a valve, dilute a spill with a guessed chemical, or walk into a splash to close a fitting unless you are assigned that task and wearing the acid PPE. Current company procedure controls spill response.',
        },
      ],
    },
    {
      id: 'acid-green-volume',
      heading: 'Reading an acid volume on the pump schedule',
      blocks: [
        {
          type: 'p',
          text: 'An acid pump schedule may list barrels or gallons. One barrel is 42 gallons. Eighteen barrels is 18 × 42 = 756 gallons. Then 756 ÷ 42 = 18 barrels. Write the unit beside the number before it is said on the radio.',
        },
        {
          type: 'p',
          text: 'Tubing capacity tells how much fluid the string holds. The worked example is 2.441 inch inside width and 8,200 ft, which holds 47.46 barrels. An 18 barrel acid spot does not fill that string. A spot places acid at the planned place. The flush that follows is a separate pump-schedule volume that pushes the acid along.',
        },
        {
          type: 'p',
          text: 'At 3.5 barrels per minute, 47.46 barrels takes 47.46 ÷ 3.5 = 13.6 minutes. That time is a check, not a replacement for the barrel counter. If the counter and the clock disagree, stop and call. Do not assume the clock is right.',
        },
        {
          type: 'table',
          table: {
            caption: 'Acid volume checks a new hand can repeat',
            headers: ['Pump schedule number', 'Conversion', 'Result'],
            rows: [
              ['18 bbl', '18 × 42', '756 gal'],
              ['756 gal', '756 ÷ 42', '18 bbl'],
              ['47.46 bbl at 3.5 BPM', '47.46 ÷ 3.5', '13.6 min'],
            ],
          },
        },
        {
          type: 'p',
          text: 'If the pump schedule says 18 barrels and the tank strap is in gallons, convert first. A tank strap is the measured fluid height that tells how much is in the tank. Do not call the tank short or long until the units match. A tank that holds 756 gallons holds 18 barrels. A tank that holds 756 barrels is a different job.',
        },
        {
          type: 'p',
          text: 'Do not add extra acid because the first number looks small. Pump the volume on the pump schedule. If the pumped volume and the pump schedule disagree, stop and call the supervisor. Do not change an acid volume in the field.',
        },
        {
          type: 'p',
          text: 'A flush volume is not the acid volume. If the pump schedule lists 18 barrels of acid and 47.46 barrels of flush, those are two calls. Stopping after the acid volume leaves acid in the tubing. Only the person running the job calls the flush complete.',
        },
        {
          type: 'p',
          text: 'If someone asks you to start the flush early, say what acid is still left on the pump schedule. Do not start a flush because the clock looks long. The barrel counter and the pump schedule decide. A disagreement is a call.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'acid-g-spot',
      title: 'Tubing capacity before an acid spot',
      scenario: 'Tubing inside width is 2.441 inches and the length to fill is 8,200 ft. Find the barrels the tubing holds.',
      formula: 'Capacity, bbl = ID² × 0.0009714 × length, ft',
      steps: [
        { label: 'Square the inside width', detail: '2.441 × 2.441 = 5.958481.' },
        { label: 'Use the constant', detail: '5.958481 × 0.0009714 = 0.005788 barrels per foot.' },
        { label: 'Multiply by length', detail: '0.005788 × 8,200 = 47.46 barrels.' },
      ],
      answer: '47.46 barrels',
    },
    {
      id: 'acid-g-order',
      title: 'Which liquid is added to which',
      scenario: 'A mix tank already holds dilution water. Strong acid is ready in a tote. Which liquid is added to the tank?',
      formula: 'Add acid to water. Do not add water to concentrated acid.',
      steps: [
        { label: 'Check the tank', detail: 'The tank already holds the water.' },
        { label: 'Add the acid', detail: 'Acid is added to that water, slowly, while the tank is mixed.' },
      ],
      answer: 'Add the acid to the water already in the tank',
    },
    {
      id: 'acid-g-hf',
      title: 'First action after an HF splash',
      scenario: 'HF splashes a glove and the wrist. The skin does not hurt yet. What is the first action?',
      formula: 'Flush with water immediately, then follow the HF first-aid steps.',
      steps: [
        { label: 'Rinse', detail: 'Begin the water rinse at once. Get the dirty glove and clothing off.' },
        { label: 'Get help', detail: 'Call emergency medical help. Gel is for skin only, never for the eyes, and only per the site HF procedure.' },
      ],
      answer: 'Flush with water immediately and call for emergency medical help',
    },
    {
      id: 'acid-g-gallons',
      title: 'Turn 18 barrels into gallons',
      scenario: 'The pump schedule calls for 18 barrels of acid. How many gallons is that?',
      formula: 'Gallons = barrels × 42',
      steps: [
        { label: 'Use 42 gallons in one barrel', detail: '18 × 42 = 756.' },
        { label: 'Keep the unit', detail: 'The answer is 756 gallons, not 756 barrels.' },
      ],
      answer: '756 gallons',
    },
  ],
  troubleshooting: [
    {
      see: 'Tote label missing or unreadable',
      cause: 'The product cannot be identified',
      action: 'Do not connect the tote. Tell the chemical hand and the supervisor.',
    },
    {
      see: 'Acid on the ground or a weeping hose',
      cause: 'A leak in the acid line or tank',
      action: 'Stay clear, warn others, and call the supervisor. Do not walk through the spill.',
    },
    {
      see: 'Skin splash that does not hurt yet',
      cause: 'Possible HF or another acid exposure',
      action: 'Flush with water immediately and get medical help. Do not wait for pain.',
    },
  ],
  selfCheck: [
    {
      question: 'What rock does hydrochloric acid dissolve?',
      answer: 'Carbonate rock such as limestone and dolomite, and many carbonate scales.',
    },
    {
      question: 'Why is HF contact an emergency even if the skin does not hurt?',
      answer: 'The burn can be delayed, and fluoride can keep injuring tissue after the splash.',
    },
    {
      question: 'Which liquid is added to the mix tank?',
      answer: 'Acid is added to water. Water is not poured into concentrated acid.',
    },
    {
      question: 'What is the first aid for acid on skin?',
      answer: 'Flush with water immediately. Do not neutralize acid on the body.',
    },
    {
      question: 'What tubing capacity does 2.441 inch tubing hold at 8,200 ft?',
      answer: '47.46 barrels.',
    },
    {
      question: 'What should you do if a tote has no readable label?',
      answer: 'Do not use it. Tell the chemical hand and the supervisor.',
    },
    {
      question: 'How many gallons are in 18 barrels?',
      answer: '756 gallons.',
    },
  ],
  calculatorLinks: [
    { label: 'Acid dilution', tab: 'chem', toolId: 'chem__acid-dilution-hcl' },
    { label: 'Open Chem calculators', tab: 'chem' },
    { label: 'Wellbore capacity', tab: 'wellbore' },
  ],
  keywords: 'acid green hat hcl hf safety flush sds hydrogen h2s ppe calcium gluconate',
};

export const ACID_STIM_EXPERIENCED: FieldBulletin = {
  id: 'acid-stim-experienced',
  section: 'acid-stim',
  level: 'experienced',
  topic: 'acid-stim',
  sectionLabel: 'Acid',
  title: 'Running Acid Jobs',
  subtitle: 'Matrix versus fracture acid, spotting math, scale types, and mix QC',
  readMinutes: 14,
  accent: GREEN,
  accentSoft: GREEN_SOFT,
  presentation: 'manual',
  outcomes: [
    'Separate a matrix acid job from a fracture acid job by pressure.',
    'Dilute HCl by mass balance and check the mix before it is pumped.',
    'Identify the scale before choosing the acid, and watch for hydrogen sulfide.',
  ],
  tldr: [
    'Matrix acidizing stays below fracture pressure. Fracture acidizing creates or opens a crack and etches the faces.',
    'Spot acid with tubing capacity, then flush so live acid does not sit on the pipe.',
    'Identify the scale before you pick the acid. Iron sulfide plus HCl can make H2S.',
  ],
  concepts: [
    'Matrix acid stays below fracture pressure.',
    'Fracture acid is pumped above fracture pressure.',
    'Dilution uses mass balance and 8.34.',
    'Spot volume is tubing capacity plus the planned overflush or underflush.',
    'Scale type decides whether acid, solvent, or a mechanical cleanout is the right tool.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'HF first aid',
      body: HF_AID,
    },
    {
      tone: 'amber',
      title: 'Iron sulfide and acid',
      body: 'HCl on iron sulfide can release hydrogen sulfide. Confirm gas monitoring is on before acid contacts that scale. Do not rely on smell.',
    },
  ],
  sections: [
    {
      id: 'acid-exp-matrix',
      heading: 'Matrix acid and fracture acid are different jobs',
      blocks: [
        {
          type: 'p',
          text: 'Matrix acidizing pumps acid into the rock pores without intentionally fracturing the well. Surface pressure stays below the fracture pressure. The acid spends as it moves through the pores and dissolves damage or carbonate rock near the wellbore. Rate is limited by that pressure ceiling and by how fast the acid can be placed.',
        },
        {
          type: 'p',
          text: 'Fracture acidizing pumps above fracture pressure. The acid opens or extends a crack and etches the faces so the crack stays conductive after it closes. The treating chart looks more like a frac: rate, pressure, and a flush. Do not run a fracture acid job on a matrix pressure plan, and do not raise rate on a matrix job until the well fractures.',
        },
        {
          type: 'p',
          text: 'The job procedure states the maximum pressure. Kickout and pop-off stay at or below the lowest-rated component. Acid service may need iron and elastomers rated for the acid, not just for the pressure. Confirm the iron list before the test.',
        },
      ],
    },
    {
      id: 'acid-exp-dilution',
      heading: 'Dilute HCl by mass balance',
      blocks: [
        {
          type: 'p',
          text: 'Raw acid strength and density both matter. A gallon of 28 percent acid holds more HCl than a gallon of 15 percent acid, and it weighs more. The Chem calculator conserves HCl mass. Water gallons equal raw gallons times raw density times the quantity raw percent divided by target percent, minus 1, divided by 8.34.',
        },
        {
          type: 'formula',
          expression: 'Dilution water = concentrated gallons × raw density × (raw strength ÷ target strength − 1) ÷ 8.34',
          variables: [
            { symbol: 'raw gal', meaning: 'Gallons of concentrated acid' },
            { symbol: 'raw density', meaning: 'Density of the concentrated acid, lb/gal' },
            { symbol: '8.34', meaning: 'Water density used by the acid dilution calculator' },
          ],
        },
        { type: 'figure', figure: 'acid-dilution-water' },
        {
          type: 'p',
          text: 'The chart cuts 750 gallons of 28 percent acid at 9.52 lb/gal. At a 20 percent target the water is 342.4 gallons. A lower target needs more water. After the mix, check density or titration against the job requirement before the acid is pumped. A mix that was calculated correctly can still be wrong if the raw acid was not the strength on the job design.',
        },
        {
          type: 'p',
          text: 'Add the acid to the water. Mix, then sample from the procedure’s sample point. If the titration is off, do not pump and hope the formation will forgive it. Correct the mix or call the supervisor. Confirm the raw-acid density before water is added. Twenty-eight percent HCl is about 9.52 lb/gal. A tote that weighs like a much lighter fluid is not the acid the dilution formula assumed. Write the mix time beside the titration. A sample pulled while acid is still being added does not represent the finished batch.',
        },
      ],
    },
    {
      id: 'acid-exp-spot',
      heading: 'Spot the acid, then flush it off the pipe',
      blocks: [
        {
          type: 'p',
          text: 'Spotting means placing the acid across the zone and then displacing it. Tubing capacity tells you how much fluid fills the string. If you pump less than capacity, acid never reaches the zone. If you overflush without a plan, live acid can be pushed past the zone or left where it was not intended.',
        },
        { type: 'figure', figure: 'acid-spot-volume' },
        {
          type: 'p',
          text: 'For 2.441 inch tubing and 8,200 ft, capacity is 47.46 barrels. The acid volume on the pump schedule is separate from that fill volume. Add the flush the procedure calls for. Record the pumped volume against the tally as the job runs. If the well takes fluid faster than planned, stop and call. Do not keep pumping past the planned flush to “make sure.”',
        },
        {
          type: 'p',
          text: 'After the job, flush the iron and the pumps as the procedure requires. Acid left in a pump or a hose is a leak waiting for the next crew. Spent acid returns are corrosive and may carry H2S. Handle returns with the same exclusion rules as the pumped acid.',
        },
      ],
    },
    {
      id: 'acid-exp-scale',
      heading: 'Name the scale before the acid is chosen',
      blocks: [
        {
          type: 'p',
          text: 'Carbonate scale often dissolves in HCl. Sulfate scales such as gypsum and barite do not dissolve well in HCl. Iron sulfide can react with HCl and release hydrogen sulfide. A sample, a previous cleanout, or the well history should name the scale. If nobody knows what the scale is, do not pick an acid from habit.',
        },
        {
          type: 'table',
          table: {
            caption: 'Scale questions before an acid cleanout',
            headers: ['Question', 'Why it matters'],
            rows: [
              ['Is the scale carbonate?', 'HCl is the usual solvent'],
              ['Is iron sulfide present?', 'Acid can release H2S'],
              ['Is the scale a sulfate?', 'HCl may not dissolve it'],
              ['Is the pipe corroded?', 'Inhibitor and contact time matter'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Inhibitor protects the pipe while acid is in contact with steel. The inhibitor has to match the acid, the temperature, and the contact time. A job that sits longer than planned can spend the inhibitor. If pumping stops with live acid on the pipe, follow the procedure for displacement. Do not leave live acid sitting because the chart looks quiet.',
        },
      ],
    },
    {
      id: 'acid-exp-qc',
      heading: 'Check the mix, the iron, and the returns',
      blocks: [
        {
          type: 'p',
          text: 'Before pumping, confirm acid strength, inhibitor, iron rating, and valve lineup. During pumping, watch rate, pressure, and returns. A sudden pressure rise on a matrix job can mean the well is fracturing or the zone is plugged. Stop and call. On a fracture acid job, a pressure rise can be normal until the procedure says otherwise, but a leak or a kickout is still a shutdown.',
        },
        {
          type: 'p',
          text: 'Returns can be live acid at the start of the flush-back. Keep people out of the returns path. Neutralize or contain returns only as the procedure and the SDS allow. Do not dump acid returns into a freshwater tank.',
        },
        {
          type: 'p',
          text: 'After the job, rinse sample equipment and record the volumes, the titration, and any shutdown. The next stage depends on that record. A missed flush volume is easier to correct when the numbers were written down.',
        },
      ],
    },
    {
      id: 'acid-exp-iron',
      heading: 'Acid iron, inhibitors, and the pressure test',
      blocks: [
        {
          type: 'p',
          text: 'Treating iron on an acid job has to be rated for the pressure and suitable for the acid. Elastomers that swell in acid will leak even if the pressure rating looks fine. Confirm the iron list with the supervisor before the pressure test. Do not substitute a spare swivel or hose because it is the only one left on the truck.',
        },
        {
          type: 'p',
          text: 'The pressure test still stays at or below the lowest-rated component. Acid does not change that order. Kickout stays below the pop-off, and both stay at or below the lowest rating. People stay out of the exclusion zone during the test, the same as on a frac.',
        },
        {
          type: 'p',
          text: 'Inhibitor is mixed or injected as the job design says. Too little inhibitor, or inhibitor that does not match the temperature, leaves the pipe exposed while acid sits in the string.',
        },
      ],
    },
    {
      id: 'acid-exp-record',
      heading: 'Record the volumes while the job is running',
      blocks: [
        {
          type: 'p',
          text: 'Write the tank straps, the acid volume, the flush volume, and the pump rate as the job runs. A volume reconstructed after the job is easier to get wrong. If the strap and the flow meter disagree, stop and find which one is wrong before more acid is pumped.',
        },
        {
          type: 'p',
          text: 'Record the titration and the sample time. A titration taken before the tank was mixed does not represent the acid that will be pumped. If the mix was corrected, record the second titration, not only the first.',
        },
        {
          type: 'p',
          text: 'Note any shutdown, any leak, and any gas alarm. Those notes matter on the next well. A clean chart with no notes can hide a job that was stopped and restarted with acid left in the pipe.',
        },
        {
          type: 'p',
          text: 'Keep the tank straps with the pump record. A missing strap is a missing volume, and the flush cannot be checked without it. If a meter failed during the job, say which volumes came from straps and which came from the meter. Tell the next person what was flushed and what was not. Record the total strap of tanks before acid is mixed.',
        },
      ],
    },
    {
      id: 'acid-exp-rates',
      heading: 'Rate, contact time, and a stopped pump',
      blocks: [
        {
          type: 'p',
          text: 'Acid rate is chosen so the acid reaches the zone and spends where the design wants it. Too high a rate on a matrix job can fracture the well. Too low a rate can leave acid sitting on the pipe longer than the inhibitor covers. Stay inside the rate and pressure limits on the pump schedule.',
        },
        {
          type: 'p',
          text: 'Contact time starts when acid reaches the pipe and ends when the flush displaces it. A long shutdown in the middle of that window is a corrosion problem and a placement problem. If the pumps stop, record the time and call the supervisor before restarting.',
        },
        {
          type: 'p',
          text: 'On a fracture acid job, rate also has to stay inside the iron limit and the hose or treating-line limit. Acid does not make a high rate safe. Watch the pressure against the lowest rating, not against the highest pressure the pump can make.',
        },
        {
          type: 'p',
          text: 'If the well goes on a vacuum during the flush, stop and call. A vacuum can mean the column is falling and the placement is changing. Do not speed up to chase the vacuum without the supervisor’s direction. Write the time the vacuum started and the volume already pumped, so the placement can be rebuilt after the job. Tell the blender or the acid operator the same numbers you wrote down, so the chart and the pump schedule stay together.',
        },
      ],
    },
    {
      id: 'acid-exp-sandstone',
      heading: 'Sandstone acid is not a stronger HCl job',
      blocks: [
        {
          type: 'p',
          text: 'Sandstone treatments often use an HCl preflush, then an HF stage, then a flush. The preflush removes carbonate so HF does not spend itself on limestone or calcite. The flush moves spent acid and reaction products away from the wellbore. Skipping the preflush or using the wrong mix water can leave precipitates that plug the rock the acid was meant to open. Confirm those three volumes on the pump schedule before the first barrel is pumped, and stop if the tanks on location cannot supply them.',
        },
        {
          type: 'p',
          text: 'HF strength, preflush volume, and who titrates on location come from the job design and the company procedure. An experienced hand runs the volumes on the pump schedule and stops if the pump schedule, the tank straps, and the pumped volume disagree. Do not raise HF strength in the field to “help” a slow well.',
        },
      ],
    },
    {
      id: 'acid-exp-numbers',
      heading: 'Checking dilution, spot, and rate together',
      blocks: [
        {
          type: 'p',
          text: 'The dilution example later cuts 750 gal of 28 percent acid down to 20 percent and needs 342.4 gal of water, finishing at 1,092.4 gal. The tank has to hold the final volume, not just the raw acid.',
        },
        {
          type: 'p',
          text: 'A titration that misses the target is a stop. Do not pump a mix that has not been checked, and do not “fix” a miss by adding a guessed splash of acid or water.',
        },
        {
          type: 'p',
          text: 'The acid volume and the flush volume are separate lines on the pump schedule. A one-tubing-volume flush after the acid uses the tubing capacity already calculated for the spot.',
        },
        {
          type: 'p',
          text: 'Acid rate in gallons per minute is barrels per minute times 42. At 3.5 BPM, the rate is 3.5 × 42 = 147 GPM. At 2.0 BPM, the rate is 84 GPM. Write GPM only after the conversion. A pump display in GPM and a pump schedule in BPM will not match until one of them is converted.',
        },
        {
          type: 'table',
          table: {
            caption: 'Acid rate conversion',
            headers: ['BPM', 'GPM'],
            rows: [
              ['2.0', '84'],
              ['3.5', '147'],
              ['5.0', '210'],
            ],
          },
        },
        {
          type: 'p',
          text: 'If treating pressure rises above the matrix limit, stop the pumps and get the supervisor. Holding the limit matters more than keeping the planned rate. A matrix job that fractures is no longer the job on the pump schedule.',
        },
        {
          type: 'p',
          text: 'Write the raw strength, the water gallons, the final volume, the titration result, the acid barrels, and the flush barrels. A pump schedule that shows only “acid pumped” cannot be checked against the mix or the tubing capacity.',
        },
        {
          type: 'p',
          text: 'Check the mix-water volume against the tank before the acid is added. A tank that cannot hold 1,092.4 gal cannot take the 20 percent batch from the dilution example. Find a tank that can hold the final volume, or stop and call.',
        },
        {
          type: 'p',
          text: 'During the job, compare pumped acid barrels with the pump schedule at each stage of the spot. If the counter reaches the acid volume and the flush has not been called, stop and confirm. Starting the flush early leaves acid short of the planned place.',
        },
        {
          type: 'p',
          text: 'Keep the rate conversion on the pump schedule beside the BPM. A crew that hears 147 and a crew that hears 3.5 are talking about the same acid rate only if one number is GPM and the other is BPM. Say the unit with the number.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'acid-e-dilute',
      title: 'Water to cut 750 gallons of 28 percent acid to 20 percent',
      scenario: 'Raw acid is 750 gal of 28% HCl at 9.52 lb/gal. Target strength is 20%. Find the water to add and the final volume.',
      formula: 'Dilution water equals concentrated gallons times raw density times the strength ratio, divided by 8.34.',
      steps: [
        { label: 'Ratio', detail: '28 ÷ 20 − 1 = 0.4.' },
        { label: 'Water', detail: '750 × 9.52 × 0.4 ÷ 8.34 = 342.4 gal.' },
        { label: 'Final volume', detail: '750 + 342.4 = 1,092.4 gal.' },
      ],
      answer: 'Add 342.4 gal water; final volume 1,092.4 gal',
    },
    {
      id: 'acid-e-spot',
      title: 'Flush after spotting acid',
      scenario: 'Tubing holds 47.46 bbl. The plan spots 18.0 bbl of acid and then flushes with tubing capacity. How much flush follows the acid if the acid itself filled the last part of the tubing?',
      formula: 'Flush after acid = tubing capacity, when the procedure flushes with one tubing volume.',
      steps: [
        { label: 'Tubing capacity', detail: '47.46 bbl fills the string.' },
        { label: 'Flush', detail: 'One tubing volume of flush is 47.46 bbl after the acid.' },
      ],
      answer: '47.46 barrels of flush after the acid',
    },
    {
      id: 'acid-e-gpm',
      title: 'Acid rate from barrels per minute',
      scenario: 'Acid is pumped at 3.5 BPM. Convert that rate to gallons per minute.',
      formula: 'GPM = BPM × 42',
      steps: [
        { label: 'Convert', detail: '3.5 × 42 = 147 GPM.' },
        { label: 'Check the unit', detail: 'The result is gallons per minute, not barrels per minute.' },
      ],
      answer: '147 gallons per minute',
    },
  ],
  troubleshooting: [
    {
      see: 'Titration does not match the target strength',
      cause: 'Wrong raw strength, wrong water volume, or a bad sample',
      action: 'Do not pump. Recheck the calculation and the sample, then correct the mix.',
    },
    {
      see: 'Pressure rises above the matrix limit',
      cause: 'Rate too high, zone plugged, or the well has fractured',
      action: 'Stop and call. Do not raise rate to push through the limit.',
    },
    {
      see: 'H2S alarm during an acid cleanout',
      cause: 'Acid contacting iron sulfide, or returns carrying gas',
      action: 'Leave the area, keep others out, and follow the gas procedure.',
    },
  ],
  selfCheck: [
    {
      question: 'What pressure rule separates matrix acid from fracture acid?',
      answer: 'Matrix acid stays below fracture pressure. Fracture acid is pumped above it.',
    },
    {
      question: 'How much water cuts 750 gal of 28% acid at 9.52 lb/gal to 20%?',
      answer: '342.4 gallons.',
    },
    {
      question: 'Why flush after spotting acid?',
      answer: 'The flush moves live acid off the pipe and into or through the zone as planned.',
    },
    {
      question: 'What gas can form when HCl contacts iron sulfide?',
      answer: 'Hydrogen sulfide.',
    },
    {
      question: 'What do you do if the titration misses the target?',
      answer: 'Do not pump. Recheck the mix and correct it.',
    },
    {
      question: 'What is 3.5 BPM in gallons per minute?',
      answer: '147 gallons per minute.',
    },
  ],
  calculatorLinks: [
    { label: 'Acid dilution', tab: 'chem', toolId: 'chem__acid-dilution-hcl' },
    { label: 'Wellbore capacity', tab: 'wellbore' },
    { label: 'Open Chem calculators', tab: 'chem' },
  ],
  keywords: 'acid experienced matrix fracture spot flush scale hcl dilution inhibitor sandstone preflush h2s',
};

export const ACID_STIM_SEASONED: FieldBulletin = {
  id: 'acid-stim-seasoned',
  section: 'acid-stim',
  level: 'seasoned',
  topic: 'acid-stim',
  sectionLabel: 'Acid',
  title: 'Acid System Selection and Placement',
  subtitle: 'Carbonate versus sandstone systems, precipitation, diverters, and balanced spots',
  readMinutes: 14,
  accent: GREEN,
  accentSoft: GREEN_SOFT,
  presentation: 'manual',
  outcomes: [
    'Choose a carbonate or sandstone acid system from mineralogy, temperature, and the damage.',
    'Keep HF stages from precipitating by controlling the preflush, the mix water, and the flush.',
    'Place a balanced spot so live acid stays where the design put it.',
  ],
  tldr: [
    'Pick the acid system from mineralogy, temperature, and the damage, not from a product nickname.',
    'HF can drop sodium, potassium, calcium, and aluminum precipitates if the preflush, mix water, or flush is wrong.',
    'A balanced spot needs equal hydrostatic pressure inside and outside the tubing at the bottom. Same-density fluids then stand level, and the acid stays put. An overflush pushes live acid and precipitates away from the wellbore.',
  ],
  concepts: [
    'Carbonate acid spends on limestone and dolomite.',
    'Sandstone acid needs a preflush, an HF stage, and a flush.',
    'Precipitation can plug more than the original damage.',
    'Diverters send acid to the tighter zone only if they actually divert.',
    'Balance is a pressure match at the tubing shoe. When both sides hold the same fluid, those columns have the same height.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'HF remains a medical emergency',
      body: HF_AID,
    },
    {
      tone: 'amber',
      title: 'Spent HF returns still need control',
      body: 'Returns can carry unspent acid and dissolved metals. Keep the returns path isolated and follow the SDS for handling and disposal.',
    },
  ],
  sections: [
    {
      id: 'acid-seasoned-select',
      heading: 'Select the system from the rock and the damage',
      blocks: [
        {
          type: 'p',
          text: 'A carbonate formation is treated with an acid that spends on calcite or dolomite. HCl is the usual choice. Temperature, acid strength, and contact time change how far the acid travels before it spends. A strong acid at high temperature spends quickly near the wellbore. A retarded or emulsified acid is used when the design needs the acid to travel farther before it spends. The nickname on the tank is not the design.',
        },
        {
          type: 'p',
          text: 'A sandstone formation is not a carbonate job with a stronger acid. HF dissolves clay and silica. HCl does not. The usual sequence is a preflush that removes carbonate, an HF stage sized for the damage, and a flush that displaces spent acid. If the rock has a high carbonate fraction, the preflush matters more, not less.',
        },
        {
          type: 'p',
          text: 'Damage type also decides the system. Mud filtrate, clay swelling, carbonate scale, and iron deposits are different problems. Acid that dissolves one of them can leave another untouched, or can make a precipitate from the one it dissolved. Read the damage diagnosis before the acid volume is defended.',
        },
      ],
    },
    {
      id: 'acid-seasoned-precip',
      heading: 'HF precipitation is a placement problem',
      blocks: [
        {
          type: 'p',
          text: 'HF reactions can precipitate sodium, potassium, calcium, and aluminum compounds. Those solids can plug the pores the treatment was meant to open. Calcium in the mix water or in the formation brine is one source. Spent HF meeting formation brine is another. The preflush, the mix water specification, and the flush are there to keep those reactions from landing in the critical near-wellbore rock.',
        },
        {
          type: 'p',
          text: 'Do not mix HF with a water that fails the job specification. Do not shorten the flush because the tank is low. If the design calls for ammonium chloride or another compatible flush, use that fluid. A freshwater flush that was not designed for the stage can change the precipitation risk.',
        },
        {
          type: 'p',
          text: 'Iron control matters on both carbonate and sandstone jobs. Dissolved iron can precipitate as the acid spends and the pH rises. The iron-control additive and the planned flowback time are part of the design. A well that sits shut in with spent acid can drop iron solids in the perforations.',
        },
      ],
    },
    {
      id: 'acid-seasoned-divert',
      heading: 'Diversion only works if the diverter holds',
      blocks: [
        {
          type: 'p',
          text: 'Acid follows the path of least resistance. In a long zone or a set of perforations, the most open interval takes most of the acid. Diverters, ball sealers, or foam are used to block the open path so later acid reaches the tighter interval. Diversion fails if the diverter does not seal, if rate is too low to carry it, or if the open interval is not actually taking fluid.',
        },
        {
          type: 'p',
          text: 'Watch the pressure when a diverter stage hits the perforations. A pressure rise can mean the diverter is working. No pressure change can mean the diverter missed the perforations or the rate was too low. Do not declare diversion from the pump chart alone if the volume of diverter was short.',
        },
        {
          type: 'p',
          text: 'Ball sealers need enough rate to seat and a density that lets them seat and later fall away or be produced. The perforation size and the fluid density have to match that plan. A sealer that never seats does not divert. A sealer that cannot leave can block production after the job.',
        },
      ],
    },
    {
      id: 'acid-seasoned-balance',
      heading: 'A balanced spot matches pressure at the bottom of the tubing',
      blocks: [
        {
          type: 'p',
          text: 'Balance means the hydrostatic pressure inside the tubing equals the hydrostatic pressure in the annulus at the bottom of the string. With the same fluids on both sides, that normally means equal fluid heights in the tubing and in the annulus. The acid is spotted so the columns stand level and nothing U-tubes. Matching density alone does not balance the spot if one column is taller than the other.',
        },
        {
          type: 'p',
          text: 'If the fluids are not the same density, equal heights do not give equal pressure. Then each column is checked with density, true vertical depth of that column, and 0.05195, and the heights are adjusted until the pressures at the bottom of the tubing match. After the pumps stop, a taller or heavier column will U-tube into the other side and move the acid off the zone.',
        },
        {
          type: 'formula',
          expression: 'Hydrostatic psi = density × TVD × 0.05195',
          variables: [
            { symbol: 'density', meaning: 'Fluid density in pounds per gallon' },
            { symbol: 'TVD', meaning: 'True vertical depth in feet' },
          ],
        },
        {
          type: 'p',
          text: 'An overflush pushes live acid and reaction products away from the wellbore. That can be the design on a sandstone job, where precipitates should not sit at the perforations. It can also push the acid past the zone on a short carbonate spot. The flush volume is a design number. Do not add extra flush because the pumps are still running.',
        },
        { type: 'figure', figure: 'acid-dilution-water' },
        {
          type: 'p',
          text: 'The dilution chart is the mix check before the spot. A 20 percent target from 750 gallons of 28 percent acid needs 342.4 gallons of water. If the mixed acid density differs from the fluid in the annulus, equal heights no longer give equal pressure. Recheck density after the mix, not only the titration, and reset the column heights if the densities do not match.',
        },
      ],
    },
    {
      id: 'acid-seasoned-carbonate',
      heading: 'Carbonate spending and wormholes',
      blocks: [
        {
          type: 'p',
          text: 'In carbonate rock, acid can form wormholes that carry later acid deeper. Rate, temperature, and acid strength change whether the acid spends on the face or channels inward. A matrix carbonate job is often judged by the pressure fall as wormholes form, not by pumping the whole volume at the maximum rate the iron will hold.',
        },
        {
          type: 'p',
          text: 'Fracture acidizing in carbonate depends on etching the fracture faces unevenly so the fracture keeps conductivity after closure. If the acid spends too fast, the etch is near the wellbore and the far fracture closes. If leakoff is high, the acid leaves the fracture. The design balances those effects. The pump chart shows rate and pressure. It does not by itself prove the etch.',
        },
      ],
    },
    {
      id: 'acid-seasoned-temperature',
      heading: 'Temperature changes spending and corrosion',
      blocks: [
        {
          type: 'p',
          text: 'Hot rock spends HCl faster. The same acid volume treats a shorter distance at high temperature than at low temperature. That is one reason a carbonate design may use a retarded acid or a lower rate. Copying a cool-well volume onto a hot well can leave the far part of the zone untreated.',
        },
        {
          type: 'p',
          text: 'Corrosion rate also rises with temperature. An inhibitor that protected the pipe on a cool job may not cover the same contact time on a hot job. Check the inhibitor rating against bottom-hole temperature and the planned shut-in. If the well must stay shut in longer than the inhibitor covers, the procedure has to say how the acid is displaced.',
        },
        {
          type: 'p',
          text: 'HF reaction rate also rises with temperature. A sandstone stage that was safe to flow back on a cool well may need a different flowback time on a hot well so precipitates are not left to set. The design, not the clock on the last job, sets that time.',
        },
      ],
    },
    {
      id: 'acid-seasoned-volume',
      heading: 'Volume, coverage, and the limit of a bigger acid job',
      blocks: [
        {
          type: 'p',
          text: 'More acid is not always more stimulation. In a carbonate matrix job, extra acid can extend wormholes without helping a zone that never received acid. In a sandstone job, extra HF without the matching preflush and flush can add precipitates. Coverage and placement decide the result more often than a larger tank.',
        },
        {
          type: 'p',
          text: 'Check that the acid volume, the diverter volume, and the flush volume fit the tubulars and the tanks on location. A design that needs a flush the location cannot supply is not ready to pump.',
        },
        {
          type: 'p',
          text: 'Compare the planned surface pressure with the lowest component rating before the job. Acid rate that looks modest can still reach the pressure limit if the zone is tight. The seasoned call is to hold the pressure limit, not to finish the volume after the limit is crossed.',
        },
        {
          type: 'p',
          text: 'After the job, compare the pressure response with the design. A matrix carbonate job that never showed a pressure fall may not have formed wormholes. An HF job that flowed back dirty with solids may have precipitated. Those observations change the next design. They do not justify pumping more acid into the same well without a review.',
        },
      ],
    },
    {
      id: 'acid-seasoned-review',
      heading: 'Review the job before the next acid design',
      blocks: [
        {
          type: 'p',
          text: 'After the well is flowed back, compare the pumped sequence with the design. Check that the preflush, the acid, and the flush all went in the planned order and at the planned volumes. A missing preflush is not corrected by a longer flush after the fact.',
        },
        {
          type: 'p',
          text: 'Look at the pressure record for the diversion stages and for any shutdown. A shutdown with live acid in the well is a corrosion and placement event. Write it down even if the job later finished the volume.',
        },
        {
          type: 'p',
          text: 'If production improves, do not assume the same acid system fits the next well. Mineralogy, temperature, and damage can change across a pad. If production does not improve, look at placement, precipitation, and whether the damage was the kind that acid can dissolve.',
        },
        {
          type: 'p',
          text: 'Keep the titration, the densities, and the volumes with the job record. The next seasoned review starts from those numbers. A chart without the mix record cannot show whether the acid that entered the well was the acid that was designed. If the densities used for a balanced spot were assumed rather than measured, mark that assumption on the record so the next review does not treat it as a measurement. Note the bottom-hole temperature used for the inhibitor choice, and note any shutdown that left acid in the well longer than the design contact time.',
        },
      ],
    },
    {
      id: 'acid-seasoned-limits',
      heading: 'Limits that still govern an acid job',
      blocks: [
        {
          type: 'p',
          text: 'Casing, tubing, packer, tree, and iron ratings still cap surface pressure. Acid does not raise those limits. Corrosion inhibitor does not make unrated iron acceptable. Temperature limits on inhibitors and elastomers still apply. Check those limits against the acid on location before the job is released to pump.',
        },
        {
          type: 'p',
          text: 'Company procedure controls who may change acid strength, who titrates, and when a job is shut down. Current OEM manuals control pump and iron limits. This bulletin gives the selection and placement relationships. It does not replace those documents. If the design and the procedure disagree, stop and get the disagreement resolved before acid is mixed. Write the resolution on the job record so the next shift does not reopen the same argument at the wellhead.',
        },
        {
          type: 'list',
          items: [
            'Confirm mineralogy and damage before the acid system is locked.',
            'Confirm mix water, preflush, and flush against the HF design.',
            'Confirm tubing and annulus capacities, fluid heights, and densities before a balanced spot.',
            'Confirm iron, elastomer, and inhibitor limits against temperature and acid.',
          ],
        },
      ],
    },
  ],
  examples: [
    {
      id: 'acid-s-hydro',
      title: 'Hydrostatic pressure of a 9.8 pound acid column',
      scenario: 'Acid density is 9.80 lb/gal and true vertical depth is 7,400 ft. Find hydrostatic pressure.',
      formula: 'Hydrostatic psi = density × TVD × 0.05195',
      steps: [
        { label: 'Multiply density by depth', detail: '9.80 × 7,400 = 72,520.' },
        { label: 'Apply the constant', detail: '72,520 × 0.05195 = 3,767.414 psi.' },
      ],
      answer: '3,767 psi hydrostatic pressure',
    },
    {
      id: 'acid-s-dilute',
      title: 'Check the dilution before a balanced spot',
      scenario: 'The spot will use 750 gal of 28% HCl at 9.52 lb/gal diluted to 20%. Find the water volume.',
      formula: 'Use the Chem dilution card: raw volume, raw density, raw strength, and target strength.',
      steps: [
        { label: 'Water', detail: '750 × 9.52 × (28 ÷ 20 − 1) ÷ 8.34 = 342.4 gal.' },
        { label: 'Final volume', detail: '750 + 342.4 = 1,092.4 gal of 20% acid.' },
      ],
      answer: '342.4 gallons of water',
    },
    {
      id: 'acid-s-balance',
      title: 'Equal heights do not balance unequal densities',
      scenario: 'A 9.80 lb/gal acid column and an 8.60 lb/gal fluid column both stand 7,400 ft. Find both hydrostatic pressures and decide whether the spot is balanced.',
      formula: 'Hydrostatic psi = density × TVD × 0.05195. A balanced spot needs those pressures equal at the bottom of the tubing.',
      steps: [
        { label: 'Acid column', detail: '9.80 × 7,400 × 0.05195 = 3,767.414 psi.' },
        { label: 'Lighter column', detail: '8.60 × 7,400 × 0.05195 = 3,306.138 psi.' },
        { label: 'Difference', detail: '3,767.414 − 3,306.138 = 461.276 psi. Equal heights did not balance the spot.' },
      ],
      answer: 'Not balanced: 3,767 psi versus 3,306 psi, about 461 psi apart, so the columns will U-tube',
    },
    {
      id: 'acid-s-level-spot',
      title: 'Spot acid so the tubing and annulus columns stand level',
      scenario: 'Tubing ID is 2.441 in. Casing ID is 4.892 in and tubing OD is 2.875 in. Tubing is at 8,200 ft. The same fluid fills both sides. Spot enough acid to stand 800 ft in the tubing and 800 ft in the annulus. Find both capacities, the acid volume, the height of that acid if it were all in one side, and the displacement that leaves the columns level.',
      formula: 'Capacity bbl/ft = ID² × 0.0009714 for tubing. Annulus bbl/ft = (casing ID² − tubing OD²) × 0.0009714. Height = volume ÷ capacity. Displacement = tubing capacity × (tubing length − acid height).',
      steps: [
        { label: 'Tubing capacity', detail: '2.441² × 0.0009714 = 0.005788 bbl/ft.' },
        { label: 'Annulus capacity', detail: '(4.892² − 2.875²) × 0.0009714 = 0.015218 bbl/ft.' },
        { label: 'Acid volume', detail: '800 × 0.005788 = 4.630 bbl in the tubing. 800 × 0.015218 = 12.174 bbl in the annulus. Total acid = 16.804 bbl.' },
        { label: 'Height if unsplit', detail: '16.804 ÷ 0.005788 = 2,903 ft if all the acid stayed in the tubing. 16.804 ÷ 0.015218 = 1,104 ft if all of it stood in the annulus.' },
        { label: 'Displacement', detail: 'Leave 800 ft of acid in the tubing. Displacement = (8,200 − 800) × 0.005788 = 42.83 bbl. The annulus then holds the other 800 ft, the columns stand level, and the spot does not U-tube.' },
      ],
      answer: '16.80 bbl of acid, 800 ft in each column, displaced with 42.83 bbl so the spot stays balanced',
    },
  ],
  troubleshooting: [
    {
      see: 'Post-job production worse after an HF stage',
      cause: 'Possible precipitation from a short preflush, bad mix water, or a short flush',
      action: 'Review the pumped sequence and the mix water before the next well is treated the same way.',
    },
    {
      see: 'No pressure change when diverter hits the perforations',
      cause: 'Diverter missed the zone, rate too low, or the open interval was not taking fluid',
      action: 'Stop and review diversion before more acid is pumped into the same open path.',
    },
    {
      see: 'Acid moves after the pumps stop on a spot',
      cause: 'Hydrostatic pressure inside the tubing did not match the annulus at the bottom of the tubing, so the columns U-tubed',
      action: 'Recalculate both columns from capacities, fluid heights, and measured densities. Spot again so the pressures match. With the same fluids, that means equal heights.',
    },
  ],
  selfCheck: [
    {
      question: 'Why is sandstone acid not just a stronger HCl job?',
      answer: 'Sandstone treatment needs HF for clay and silica, plus a preflush and a flush. HCl alone does not do that job.',
    },
    {
      question: 'What can HF precipitate if the preflush or mix water is wrong?',
      answer: 'Sodium, potassium, calcium, and aluminum compounds that can plug the rock.',
    },
    {
      question: 'What makes a spot balanced?',
      answer: 'Tubing-side hydrostatic pressure equals the outside pressure at the shoe. Same-density fluids then stand level, so the acid does not move.',
    },
    {
      question: 'What hydrostatic pressure does 9.80 lb/gal acid make at 7,400 ft?',
      answer: '3,767 psi.',
    },
    {
      question: 'What does an overflush do?',
      answer: 'The flush carries unspent acid and reaction products farther from the perforations.',
    },
    {
      question: 'What still caps surface pressure on an acid job?',
      answer: 'The lowest rating of the casing, tubing, packer, tree, and iron.',
    },
  ],
  calculatorLinks: [
    { label: 'Acid dilution', tab: 'chem', toolId: 'chem__acid-dilution-hcl' },
    { label: 'Hydrostatic pressure', tab: 'wellbore' },
    { label: 'Open Chem calculators', tab: 'chem' },
  ],
  keywords: 'acid seasoned hf precipitation diverter balanced spot overflush sandstone carbonate iron control',
};
