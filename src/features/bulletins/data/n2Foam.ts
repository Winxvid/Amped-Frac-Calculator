import type { FieldBulletin } from '../types';

const GAS = '#155e75';
const GAS_SOFT = '#cffafe';

const GAS_LINKS = [
  { label: 'Open Wellbore calculators', tab: 'wellbore' as const },
  { label: 'Open HP calculators', tab: 'hp' as const },
];

export const N2_FOAM_GREEN: FieldBulletin = {
  id: 'n2-foam-green',
  section: 'n2-foam',
  level: 'green',
  topic: 'n2-foam',
  sectionLabel: 'N2 / CO2',
  title: 'Nitrogen, CO2, and Foam for New Hands',
  subtitle: 'Cold liquids, oxygen checks, foam quality, and why a trapped line can burst',
  readMinutes: 14,
  accent: GAS,
  accentSoft: GAS_SOFT,
  presentation: 'manual',
  outcomes: [
    'Name the cold, oxygen, and pressure hazards of nitrogen and CO2.',
    'Read foam quality as a gas fraction and find the liquid left in the foam.',
    'Stay clear, call what you see, and stop before a pit, a relief outlet, or a trapped line is approached.',
  ],
  tldr: [
    'Nitrogen and CO2 arrive as very cold liquids. A splash can freeze skin and eyes.',
    'A trapped pocket of cryogenic liquid can warm into a large volume of gas and burst the line.',
    'Foam quality is the gas fraction. At 70 quality, 30 percent of the foam volume is still liquid.',
  ],
  concepts: [
    'Nitrogen can push oxygen out of a space even though it does not burn.',
    'CO2 is heavier than air and collects in pits and low spots.',
    'Cryogenic liquid needs its own gloves, face shield, and first aid.',
    'Every closed section of cold line needs a relief path.',
    'A new hand does not operate the gas pump.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'Nitrogen and CO2 can displace oxygen',
      body: 'Do not enter a pit, tank, or low spot after a gas job until the air has been checked. A person who falls in a low-oxygen space needs a supplied-air rescue, not a second person walking in.',
    },
    {
      tone: 'red',
      title: 'Never trap cryogenic liquid',
      body: 'A line closed at both ends has no place for expanding gas to go. Warming liquid builds pressure. Every section of cold line needs a relief path before valves are closed.',
    },
    {
      tone: 'amber',
      title: 'Cold burns need lukewarm water',
      body: 'Wear the cryogenic gloves, face shield, and clothing on the JSA. If liquid hits skin or eyes, start a lukewarm-water thaw. Rubbing and hot water are both wrong. Get medical help.',
    },
  ],
  sections: [
    {
      id: 'n2-green-gases',
      heading: 'What nitrogen and CO2 are on this location',
      blocks: [
        {
          type: 'p',
          text: 'Nitrogen and carbon dioxide are pumped as liquids that are far colder than ice. The truck and the pump keep them cold until the job needs gas. Once the liquid warms, it becomes gas and takes up a much larger volume. That expansion is useful in the well. It is dangerous in a closed pipe, on bare skin, and in a low spot where the gas can push air away.',
        },
        {
          type: 'p',
          text: 'Nitrogen does not burn. That fact does not make a nitrogen cloud safe to breathe. Air has to contain enough oxygen. A nitrogen release can drop the oxygen in a pit, a tank, or a ditch with little warning and no strong smell. OSHA treats air below 19.5 percent oxygen as oxygen-deficient. A new hand does not guess the oxygen. The monitor and the supervisor decide whether a space can be entered.',
        },
        {
          type: 'p',
          text: 'Carbon dioxide is also an asphyxiant, and it is heavier than air. It settles into pits, cellars, and low ground instead of rising away. CO2 can also freeze into dry ice when the pressure drops quickly. A dry-ice plug can hold pressure behind it. Do not heat a plugged cold line with an open flame, and do not stand in line with a fitting that might clear.',
        },
        {
          type: 'table',
          table: {
            caption: 'Hazards a new hand has to recognize before the gas job starts',
            headers: ['Hazard', 'Where it shows up', 'What you do'],
            rows: [
              ['Cryogenic burn', 'Liquid splash, frosted iron, relief outlet', 'Stay clear. Lukewarm water if skin is hit.'],
              ['Oxygen shortage', 'Pits, tanks, low spots, vapor clouds', 'Do not enter. Call the alarm and stay upwind.'],
              ['Trapped liquid', 'A line closed at both ends', 'Stop. The relief path must be open.'],
              ['Dry-ice plug', 'CO2 line or choke after a pressure drop', 'Stay clear. No flame on the plug.'],
              ['Energized returns', 'Flowback after the pumps stop', 'Rigid iron only. No rubber hose.'],
            ],
          },
        },
      ],
    },
    {
      id: 'n2-green-cold',
      heading: 'Cold liquid, frost, and first aid',
      blocks: [
        {
          type: 'p',
          text: 'Liquid nitrogen boils at about −320 °F at atmospheric pressure. Liquid CO2 is stored under pressure and is also far below freezing. Either liquid can freeze skin on contact. Frost on a line is a clue that cold fluid is present. Frost is not proof that the line is safe to touch, and a line with no frost can still hold cold fluid if the insulation is doing its job.',
        },
        {
          type: 'p',
          text: 'Cryogenic gloves are not acid gloves, and acid gloves are not cryogenic gloves. Use the gear the SOP names for cold liquid, including eye and face protection. Do not tuck a glove cuff so that liquid can run inside. If liquid does get on skin, clothing, or in the eyes, start lukewarm water right away. Hot water adds a burn on top of the freeze. Rubbing tears frozen tissue.',
        },
        {
          type: 'p',
          text: 'Take off clothing only when it is free of the skin. Leave frozen cloth in place and keep the thaw going with water. A cold injury can be deeper than a later red patch suggests, so medical help is still required. Tell the medic which liquid was involved.',
        },
        {
          type: 'callout',
          tone: 'amber',
          title: 'A white cloud is not ordinary steam',
          body: 'Cold gas condenses moisture and looks like a white cloud. Stay upwind. For CO2, also stay uphill of the cloud, because the gas collects low. Do not walk into the cloud to find the leak.',
        },
      ],
    },
    {
      id: 'n2-green-trap',
      heading: 'Why a closed cold line can burst',
      blocks: [
        {
          type: 'p',
          text: 'Cryogenic liquid that is trapped between two closed valves has nowhere to go as it warms. The liquid turns to gas, and the pressure climbs until a fitting, a hose, or the pipe fails. The line may frost and sweat before it fails. That frost is a warning, not a repair.',
        },
        {
          type: 'p',
          text: 'Every section of cryogenic line needs a relief path. Before anyone closes the second valve, the relief path for that section has to be open and pointed where the SOP says. A relief valve that lifts can discharge cold gas or liquid with little warning. Keep people away from relief outlets. Do not bag, plug, or tie down a relief device.',
        },
        {
          type: 'p',
          text: 'If a shut-in cold section begins to frost and sweat, clear the area and tell the supervisor. Do not open a valve blindly. Opening the wrong valve can dump cold liquid toward people or trap a different section. The cryogenic SOP names who may operate those valves.',
        },
      ],
    },
    {
      id: 'n2-green-quality',
      heading: 'Foam quality is the gas fraction',
      blocks: [
        {
          type: 'p',
          text: 'Foam is gas mixed with liquid and a foamer. Foam quality is the percent of the foam volume that is gas, at a stated pressure and temperature. The rest of the volume is liquid. Higher quality means less liquid in the same foam volume. Quality is not a guess from how white the returns look.',
        },
        { type: 'figure', figure: 'foam-liquid-fraction' },
        {
          type: 'p',
          text: 'The chart falls in a straight line. At 0 quality the fluid is all liquid. At 70 quality, 30 percent of the volume is liquid. At 80 quality, 20 percent is liquid. Many foam designs sit between 65 and 85 quality, but the ticket for this job is the number that counts. If the sample at the designated point does not look like the ticket, call it. Do not change a gas rate yourself.',
        },
        {
          type: 'formula',
          expression: 'Liquid fraction = 1 − quality',
          variables: [
            { symbol: 'quality', meaning: 'Gas volume divided by foam volume, written as a fraction' },
            { symbol: 'Liquid fraction', meaning: 'The share of the foam volume that is still liquid' },
          ],
        },
        {
          type: 'table',
          table: {
            caption: 'Liquid left in the foam at common design qualities',
            headers: ['Quality', 'Gas in the foam', 'Liquid in the foam'],
            rows: [
              ['60', '60%', '40%'],
              ['70', '70%', '30%'],
              ['75', '75%', '25%'],
              ['80', '80%', '20%'],
              ['85', '85%', '15%'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Quality is stated at a pressure and temperature because gas compresses. The same foam can show a different quality at the wellhead than it shows downhole. A new hand reports the quality the ticket and the sample point name. You do not convert wellhead quality to bottom-hole quality.',
        },
      ],
    },
    {
      id: 'n2-green-job',
      heading: 'What a new hand does on a gas job',
      blocks: [
        {
          type: 'p',
          text: 'Before the job, confirm that oxygen monitors are in place, cryogenic PPE is available, and the exclusion zone is marked. A gas job does not start on a verbal assurance that the air is fine. Know which way is upwind. Know where the pits and low spots are, because that is where CO2 will collect.',
        },
        {
          type: 'p',
          text: 'During the job, stay out of the exclusion zone unless you are assigned inside it. Watch for frost, a white cloud, a relief lift, or an oxygen alarm. Call each of those immediately. Gas hazards do not wait for the end of the stage. A green hand does not operate the nitrogen or CO2 pump. The job is to stay clear, watch, and call what you see.',
        },
        {
          type: 'p',
          text: 'After the pumps stop, energized fluid can still be in the well and the iron. The well is opened only when flowback iron, the choke, and the exclusion zone are ready. Do not use rubber hose on gas-cut returns. Gas slugs can surge and whip a hose. Low spots still need an oxygen check after the job, because the gas does not leave just because the pumps are quiet.',
        },
        {
          type: 'list',
          items: [
            'Call a leak, a relief lift, frost between closed valves, or an oxygen alarm as soon as you see it.',
            'Stay out of pits and low spots until the air is checked.',
            'Keep rubber hose off energized returns.',
            'Do not operate the gas pump unless that is your assigned job and you are trained for it.',
          ],
        },
      ],
    },
    {
      id: 'n2-green-returns',
      heading: 'Returns, flowback, and the end of the job',
      blocks: [
        {
          type: 'p',
          text: 'Foam and energized fluid come back with gas still in them. The returns can surge. People stay out of the line of fire of the flowback iron. The flowback path is rigid iron with restraints, not a hose laid across the location. If a hose is already in that service, stop and tell the supervisor. Do not stand beside it to see whether it holds.',
        },
        {
          type: 'p',
          text: 'A sample of foam is taken only at the point the procedure names, and only by the person assigned to sample. Do not open a sample valve on cold iron or on a line that may hold CO2. The sample tells the experienced hand whether quality matches the ticket. Your part is to keep people clear while that sample is taken.',
        },
        {
          type: 'p',
          text: 'When the stage ends, the location is not clear just because the rate is zero. Gas can still vent, relief devices can still lift, and low spots can still be short of oxygen. Keep the monitors in place until the supervisor says the air has been checked again. Write down any alarm, leak, or relief lift, including the time.',
        },
      ],
    },
    {
      id: 'n2-green-equipment',
      heading: 'The equipment a new hand will see',
      blocks: [
        {
          type: 'p',
          text: 'The nitrogen or CO2 unit sits apart from the frac pumps. It has a cold tank or receives liquid from a transport, a pump that can handle cryogenic liquid, and lines that frost when they are cold. The liquid leaves that unit and joins the treating fluid before the mixture goes to the well. You do not need to name every valve. You do need to know that the cold lines, the vents, and the relief outlets are not places to stand or lean.',
        },
        {
          type: 'p',
          text: 'Frac tanks on this location are square-cornered 500 barrel trailers. They hold water and mixed fluid. They are not the nitrogen tank and not the CO2 tank. Chemical tanks and acid tanks are round. If someone says “the tank by the gas unit,” walk there and read the label before you repeat the instruction. A wrong tank on a gas job can put the wrong fluid into a cold line or leave a vent pointed at people.',
        },
        {
          type: 'p',
          text: 'The treating iron still carries the foam or the energized fluid to the well. Foam rate can be several times the liquid rate, so the iron sees more barrels per minute than the blender liquid rate alone. A new hand does not calculate that velocity. You do call a leak, a moving joint, or a restraint that is missing. Cold iron can also sweat and drip. That drip may be condensed moisture, or it may be a leak. Treat an unidentified drip on a cold line as a leak until the supervisor says otherwise.',
        },
        {
          type: 'p',
          text: 'Oxygen monitors may be personal units or fixed units at pits and low spots. Know where the alarm sounds and who is assigned to watch it. An alarm is a stop for entry, not a cue to go look. If your personal monitor alarms, leave the area the way the JSA says and report it. Do not silence an alarm and keep working. After the alarm, the space stays closed until a fresh reading and the supervisor clear it.',
        },
      ],
    },
    {
      id: 'n2-green-limits',
      heading: 'Limits that still apply on a gas job',
      blocks: [
        {
          type: 'p',
          text: 'Iron ratings, restraints, and the exclusion zone still apply. Adding nitrogen or CO2 does not raise a pressure rating. A cold line can also be brittle. Do not strike frosted iron, and do not use a hammer to free a frozen valve unless the procedure says that method is allowed.',
        },
        {
          type: 'p',
          text: 'Company procedure controls who may enter a pit, who may operate cryogenic valves, and when a job is shut down. This handbook gives the hazards and the quality arithmetic. It does not replace the SOP, the JSA, or the SDS. If the ticket and the procedure disagree, stop and get the disagreement resolved before gas is pumped.',
        },
        {
          type: 'list',
          items: [
            'Confirm oxygen monitors, cryogenic PPE, and the exclusion zone before the job.',
            'Confirm every cold section has a relief path before the second valve is closed.',
            'Confirm flowback iron is rigid and the returns path is clear of people.',
            'Confirm low spots are checked again after the pumps stop.',
          ],
        },
      ],
    },
  ],
  examples: [
    {
      id: 'n2-g-quality',
      title: 'What 70 quality means',
      scenario: 'A foam job is called 70 quality. What fraction of the foam volume is gas, and what fraction is liquid?',
      formula: 'Quality = gas volume ÷ foam volume. Liquid fraction = 1 − quality.',
      steps: [
        { label: 'Gas share', detail: '70 quality means 70 percent of the foam volume is gas.' },
        { label: 'Liquid share', detail: '1 − 0.70 = 0.30, so 30 percent of the volume is liquid.' },
      ],
      answer: '70 percent gas and 30 percent liquid at the stated pressure and temperature',
    },
    {
      id: 'n2-g-liquid-volume',
      title: 'Liquid left in 200 barrels of foam',
      scenario: 'The well has 200 bbl of 70 quality foam in it at the stated conditions. How many barrels of that volume are liquid?',
      formula: 'Liquid volume = foam volume × (1 − quality).',
      steps: [
        { label: 'Liquid fraction', detail: '1 − 0.70 = 0.30.' },
        { label: 'Liquid volume', detail: '200 × 0.30 = 60 bbl of liquid.' },
        { label: 'Gas volume', detail: '200 − 60 = 140 bbl of gas at those conditions.' },
      ],
      answer: '60 barrels of liquid and 140 barrels of gas',
    },
    {
      id: 'n2-g-burn',
      title: 'Cryogenic splash first aid',
      scenario: 'Liquid nitrogen splashes a worker’s forearm. What is the first aid?',
      formula: 'Start a lukewarm-water thaw. No rubbing, no hot water, then medical help.',
      steps: [
        { label: 'Water', detail: 'Flush or soak the forearm with lukewarm water. Hot water is the wrong temperature.' },
        { label: 'Skin and clothing', detail: 'Leave the skin alone. Take off only the clothing that is free.' },
        { label: 'Help', detail: 'Send the worker for medical care even if the patch later looks only red.' },
      ],
      answer: 'Lukewarm water, no rubbing, medical help',
    },
    {
      id: 'n2-g-pit',
      title: 'A dizzy worker near a pit after nitrogen',
      scenario: 'After a nitrogen stage, a worker feels dizzy beside an open pit and starts to sit down. What do you do?',
      formula: 'Get people out. Do not enter to rescue without supplied air and a plan.',
      steps: [
        { label: 'Alarm', detail: 'Call for help and keep other people from walking up to the pit.' },
        { label: 'Rescue limit', detail: 'Do not enter the low spot. A rescue needs supplied air and the confined-space plan.' },
        { label: 'Air check', detail: 'The pit stays closed until the oxygen reading and the supervisor clear it.' },
      ],
      answer: 'Clear the area, do not enter, and get a supplied-air rescue',
    },
  ],
  troubleshooting: [
    {
      see: 'White vapor cloud at a fitting',
      cause: 'A leak of cold gas or liquid',
      action: 'Stay upwind, and uphill of CO2. Do not walk into the cloud. Tell the supervisor.',
    },
    {
      see: 'A shut-in cold section beginning to frost and sweat',
      cause: 'Trapped cryogenic liquid warming up',
      action: 'Clear the area. Do not open a valve blindly. Follow the cryogenic SOP.',
    },
    {
      see: 'Someone dizzy near a pit or tank after a gas job',
      cause: 'Possible oxygen deficiency',
      action: 'Get people out. Do not enter without supplied air and a plan. Call for help.',
    },
    {
      see: 'Flowback hose jumping after the pumps stop',
      cause: 'Energized returns in hose that should not be in that service',
      action: 'Clear the line of fire and tell the supervisor. Flowback belongs in rigid iron.',
    },
  ],
  selfCheck: [
    {
      question: 'Nitrogen does not burn. Why is a nitrogen cloud still dangerous?',
      answer: 'It can push oxygen out of a space, and a person can collapse with little warning.',
    },
    {
      question: 'Why is CO2 a particular hazard in pits?',
      answer: 'It is heavier than air, so it collects low. It can also form dry-ice plugs.',
    },
    {
      question: 'How do you thaw a cryogenic burn?',
      answer: 'Use lukewarm water. Leave the skin alone and keep hot water away.',
    },
    {
      question: 'What does 70 quality mean?',
      answer: '70 percent gas and 30 percent liquid by volume at the stated pressure and temperature.',
    },
    {
      question: 'How much liquid is in 200 barrels of 70 quality foam?',
      answer: '60 barrels.',
    },
    {
      question: 'May a new hand open a valve on a frosted line between two closed valves?',
      answer: 'No. Clear the area and follow the cryogenic SOP.',
    },
  ],
  calculatorLinks: GAS_LINKS,
  keywords: 'n2 co2 foam green hat cryogenic asphyxiation quality burn lukewarm water trapped liquid oxygen',
};

export const N2_FOAM_EXPERIENCED: FieldBulletin = {
  id: 'n2-foam-experienced',
  section: 'n2-foam',
  level: 'experienced',
  topic: 'n2-foam',
  sectionLabel: 'N2 / CO2',
  title: 'Pumping Nitrogen, CO2, and Foam',
  subtitle: 'Foam rate, sand loading, cooldown, and how to read a drifting quality',
  readMinutes: 14,
  accent: GAS,
  accentSoft: GAS_SOFT,
  presentation: 'manual',
  outcomes: [
    'Turn a liquid rate and a quality into foam rate and gas rate.',
    'Convert sand loading from the liquid stream to the foam stream.',
    'Separate a rate drift, a foamer miss, and a CO2 cooldown problem by what the gauges show.',
  ],
  tldr: [
    'Foam rate equals liquid rate divided by 1 minus quality. Gas rate is foam rate minus liquid rate.',
    'Sand that enters only with the liquid is diluted by the gas. Foam PPA is lower than liquid PPA.',
    'Do not flow energized returns through rubber hose. Use rigid iron and the flowback procedure.',
  ],
  concepts: [
    'Quality is stated at a pressure and temperature.',
    'A change in either liquid rate or gas rate changes quality.',
    'Cooldown comes before the pump is asked to make rate.',
    'CO2 can plug a line with dry ice after a pressure drop.',
    'Record both rates, the quality, and any plug or surge.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'No rubber hose on energized flowback',
      body: 'Gas-cut returns can surge and whip hose. Use rigid iron, restraints, and the flowback exclusion zone.',
    },
    {
      tone: 'amber',
      title: 'A CO2 plug is still pressurized',
      body: 'Treat a plugged CO2 line or choke as cold and pressurized until it is proven otherwise. Do not clear it with a flame.',
    },
  ],
  sections: [
    {
      id: 'n2-exp-rates',
      heading: 'Foam rate from liquid rate and quality',
      blocks: [
        {
          type: 'p',
          text: 'The blender or the liquid pump sets the liquid rate. The nitrogen or CO2 unit sets the gas rate. Together they set foam quality at the stated pressure and temperature. If the liquid rate and the target quality are known, foam rate is the liquid rate divided by the liquid fraction. Gas rate is then foam rate minus liquid rate.',
        },
        { type: 'figure', figure: 'foam-rate-quality' },
        {
          type: 'p',
          text: 'The chart holds liquid rate at 12 BPM. At 50 quality the foam rate is 24 BPM. At 80 quality the foam rate is 60 BPM. The curve steepens as quality rises, because each extra point of quality removes liquid fraction from a smaller remainder. A small miss in quality near 80 is a large miss in foam rate.',
        },
        {
          type: 'formula',
          expression: 'Foam rate = liquid rate ÷ (1 − quality)',
          variables: [
            { symbol: 'liquid rate', meaning: 'Liquid barrels per minute' },
            { symbol: 'quality', meaning: 'Gas fraction at the stated pressure and temperature' },
          ],
        },
        {
          type: 'table',
          table: {
            caption: 'Foam rate and gas rate at 12 BPM of liquid',
            headers: ['Quality', 'Liquid fraction', 'Foam rate, BPM', 'Gas rate, BPM'],
            rows: [
              ['60', '0.40', '30.0', '18.0'],
              ['70', '0.30', '40.0', '28.0'],
              ['75', '0.25', '48.0', '36.0'],
              ['80', '0.20', '60.0', '48.0'],
              ['85', '0.15', '80.0', '68.0'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Call both rates with units. “Twelve and forty-eight” is not a complete call unless the radio already agreed that the first number is liquid BPM and the second is gas BPM at the stated quality. If one pump drifts, quality drifts, and the well sees a different fluid from the one on the ticket.',
        },
      ],
    },
    {
      id: 'n2-exp-sand',
      heading: 'Sand loading on the liquid and on the foam',
      blocks: [
        {
          type: 'p',
          text: 'Sand is usually added to the liquid before the gas joins it. The pounds of sand per gallon of liquid are not the pounds of sand per gallon of foam. Foam occupies more volume than the liquid, so the same sand is spread through more barrels. When the sand enters only with that liquid, foam PPA equals liquid PPA times the liquid fraction.',
        },
        {
          type: 'formula',
          expression: 'Foam PPA = liquid PPA × (1 − quality)',
          variables: [
            { symbol: 'liquid PPA', meaning: 'Pounds of sand per gallon of clean liquid' },
            { symbol: 'quality', meaning: 'Gas fraction of the foam' },
          ],
        },
        {
          type: 'table',
          table: {
            caption: 'Foam PPA when the liquid carries 2.0 pounds per gallon',
            headers: ['Quality', 'Liquid fraction', 'PPA on the foam'],
            rows: [
              ['60', '0.40', '0.80'],
              ['70', '0.30', '0.60'],
              ['75', '0.25', '0.50'],
              ['80', '0.20', '0.40'],
              ['85', '0.15', '0.30'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Do not compare a foam-job densometer reading with a slickwater PPA as if they were the same fluid. Write which stream the PPA belongs to. A ticket that says 2.0 PPA and 70 quality has to name the stream for that 2.0. If the ticket is silent, stop and ask before the sand starts.',
        },
        {
          type: 'p',
          text: 'Sand volume still comes from the liquid. Pounds equal clean liquid barrels times 42 times the liquid PPA. Foaming the fluid does not create sand and does not remove sand. It changes the concentration in the stream that enters the well.',
        },
      ],
    },
    {
      id: 'n2-exp-volume',
      heading: 'Foam volume from a liquid volume',
      blocks: [
        {
          type: 'p',
          text: 'A stage may be written as barrels of liquid or as barrels of foam. Those are not the same number. Foam volume equals liquid volume divided by the liquid fraction. Gas volume at that quality equals foam volume times quality. This is a volume balance at the stated pressure and temperature. It is not a conversion to standard cubic feet.',
        },
        {
          type: 'p',
          text: 'Nitrogen volume in standard cubic feet depends on pressure and temperature. Do not invent a standard-cubic-foot factor on the deck. Use the gas tables or the job model for the nitrogen or CO2 quantity. The volume balance still tells you whether the foam rate and the liquid rate agree with the quality.',
        },
        {
          type: 'p',
          text: 'If the ticket calls for 120 bbl of liquid at 80 quality, the foam volume at that quality is 600 bbl and the gas volume is 480 bbl. If the pumps deliver 120 bbl of liquid and only 300 bbl of foam, the quality is not 80. Recheck both rates before more sand is committed.',
        },
      ],
    },
    {
      id: 'n2-exp-cooldown',
      heading: 'Cooldown, prime, and a pump that will not make rate',
      blocks: [
        {
          type: 'p',
          text: 'A cryogenic pump and its lines have to be cooled to operating temperature before the job. Cooldown uses liquid that becomes gas and is vented or otherwise handled by the unit procedure. Skipping cooldown can vapor-lock the pump, ice the suction, and leave the job short of gas rate. Rushing cooldown wastes gas and can still leave the pump warm.',
        },
        {
          type: 'p',
          text: 'Signs of incomplete cooldown include a pump that will not prime, discharge that swings, and frost that has not reached the point the procedure names. Do not force a pump that is not cooled down. Follow the nitrogen or CO2 unit procedure for venting, cooldown volume, and the temperature check. The experienced hand confirms cooldown is complete before the stage is called ready.',
        },
        {
          type: 'p',
          text: 'CO2 adds a plug hazard. A sudden pressure drop can freeze CO2 into dry ice in a line or a choke. Rate falls, pressure upstream of the plug rises, and the iron gets colder. Treat that as a pressure and cold hazard. Do not hammer the line and do not heat it with a flame.',
        },
      ],
    },
    {
      id: 'n2-exp-watch',
      heading: 'What to watch while foam is going away',
      blocks: [
        {
          type: 'p',
          text: 'Quality at the wellhead is not the same as quality at the perforations, because gas compresses as pressure rises. The ticket names the quality and the place it is judged. Watch liquid rate, gas rate, treating pressure, and the foam sample if one is required. A treating-pressure change can come from the formation, from rate, or from quality. Do not assign the cause from one gauge.',
        },
        {
          type: 'p',
          text: 'If quality swings, hold the rate that is steady and check the rate that is moving. Then confirm foamer delivery. A foamer miss can leave the gas and liquid poorly mixed even when both rates are right. The foam then looks wet or broken at the sample point. Call the rates and the sample. Do not raise nitrogen on a guess.',
        },
        {
          type: 'p',
          text: 'Record liquid rate, gas rate, quality, sand loading, and any plug or surge. Those numbers are the handoff for flowback. After the pumps stop, energized fluid can unload. The well stays shut until flowback iron, the choke, and the exclusion zone are ready. Rubber hose stays off that service.',
        },
        {
          type: 'list',
          items: [
            'Confirm cooldown and prime before the stage is called ready.',
            'Confirm the ticket names which stream the sand loading belongs to.',
            'Call liquid rate, gas rate, and quality with units.',
            'Keep flowback on rigid iron.',
          ],
        },
      ],
    },
    {
      id: 'n2-exp-handoff',
      heading: 'Handoff at the end of a foam stage',
      blocks: [
        {
          type: 'p',
          text: 'The next hand needs the last stable liquid rate, the last stable gas rate, the quality those rates produced, and whether cooldown stayed complete. A stage that finished the volume with a drifting gas pump is not the same as a stage that held quality. Write the drift down even if the volume was made up later.',
        },
        {
          type: 'p',
          text: 'Also hand off any CO2 plug, any relief lift, and any oxygen alarm. Flowback cannot be planned from the pump chart alone if the returns path was never confirmed. State whether the well is still shut in and whether the flowback iron is ready.',
        },
        {
          type: 'p',
          text: 'If the design quality was missed for part of the stage, say how long and by how much. Sand placed during that interval saw a different foam PPA. The seasoned review starts from that record. A chart with no rate notes cannot show whether the well received the foam that was designed.',
        },
      ],
    },
    {
      id: 'n2-exp-quality-math',
      heading: 'Checking quality from the two rates',
      blocks: [
        {
          type: 'p',
          text: 'When both rates are known at the same pressure and temperature, quality equals gas rate divided by foam rate. Foam rate equals liquid rate plus gas rate. This check catches a drift that a single gauge will not show. If the ticket says 80 quality and the rates say 70, the ticket is not what the well is receiving, even if treating pressure looks ordinary.',
        },
        {
          type: 'formula',
          expression: 'Quality = gas rate ÷ (liquid rate + gas rate)',
          variables: [
            { symbol: 'gas rate', meaning: 'Gas barrels per minute at the stated conditions' },
            { symbol: 'liquid rate', meaning: 'Liquid barrels per minute' },
          ],
        },
        {
          type: 'p',
          text: 'Work the check every time either pump is adjusted. A liquid increase at constant gas rate lowers quality. A gas increase at constant liquid rate raises quality. Write the new quality before sand or rate is changed again. If the two pumps cannot hold the ratio, stop adding sand until the ratio is back on the ticket or the supervisor changes the ticket.',
        },
        {
          type: 'p',
          text: 'The rates used in this check have to be at the same stated conditions. A gas rate read at the unit is not automatically the gas rate in the foam at the wellhead. Use the rates the job sheet names for the quality calculation. If the sheet does not say which meters to use, ask before the stage starts.',
        },
        {
          type: 'p',
          text: 'A sample still matters when the rates look right. Rates can be correct while the foamer is off, and the returns then separate instead of staying foamed. Call the sample appearance with the rates. “Rates on ticket, sample broken” is a different problem from “gas rate low.” The first points at mixing. The second points at the gas pump.',
        },
        {
          type: 'p',
          text: 'Keep a short rate log during the stage: time, liquid BPM, gas BPM, calculated quality, and sand PPA on the liquid. A log with only treating pressure cannot show a quality drift. If the log and the ticket disagree for more than a brief adjustment, call the supervisor before the next sand step. Making up volume at the wrong quality does not repair the interval that already went away.',
        },
        {
          type: 'p',
          text: 'At the end of the stage, compare the logged quality with the design quality for each sand step. A step that ran at 70 instead of 80 carried more liquid and a higher foam PPA. That is a placement fact. Hand it off with the volumes, not as a side comment after the chart is filed.',
        },
        {
          type: 'p',
          text: 'If the gas unit has to stop for cooldown trouble or a supply swap, hold the liquid and the sand until gas rate is restored, or flush as the procedure directs. Pumping liquid and sand with no gas turns the foam job into a liquid job at a different hydrostatic and a different sand concentration. That change is a supervisor decision, not a quiet continuation. Write the stop time, the volumes pumped without gas, and the quality when gas returned. Do not restart sand until both rates and the calculated quality are back on the ticket. A restart at the old sand rate can pack the perforations if quality is still low. Tell the blender and the gas unit the same restart condition so one side does not start alone.',
        },
      ],
    },
    {
      id: 'n2-exp-limits',
      heading: 'Limits that still govern the foam rates',
      blocks: [
        {
          type: 'p',
          text: 'Foam rate can be much higher than liquid rate. The iron, the wellhead, and the treating line still have velocity and pressure limits. Do not raise foam rate past those limits to chase a volume. If the design foam rate exceeds what the iron can carry, the design has to change before the job, not during it.',
        },
        {
          type: 'p',
          text: 'Gas-unit procedures control cooldown, venting, and who may adjust the gas pump. This handbook gives the rate and sand relationships. It does not replace those procedures. If the calculated gas rate and the unit limit disagree, stop and resolve it before the stage.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'n2-e-foam-rate',
      title: 'Foam rate at 80 quality',
      scenario: 'Liquid rate is 12 BPM and foam quality is 80 percent. Find foam rate and gas rate at that quality.',
      formula: 'Foam rate = liquid rate ÷ (1 − quality). Gas rate = foam rate − liquid rate.',
      steps: [
        { label: 'Liquid fraction', detail: '1 − 0.80 = 0.20.' },
        { label: 'Foam rate', detail: '12 ÷ 0.20 = 60 BPM of foam.' },
        { label: 'Gas rate', detail: '60 − 12 = 48 BPM of gas at that quality.' },
      ],
      answer: '60 BPM foam and 48 BPM gas at 80 quality',
    },
    {
      id: 'n2-e-ppa',
      title: 'PPA on the foam',
      scenario: 'Sand is added at 2.0 PPA on the liquid. Foam quality is 70 percent. What is PPA on the foam when the sand travels only in that liquid?',
      formula: 'Foam PPA = liquid PPA × (1 − quality).',
      steps: [
        { label: 'Liquid fraction', detail: '1 − 0.70 = 0.30.' },
        { label: 'Foam PPA', detail: '2.0 × 0.30 = 0.60 PPA on the foam.' },
      ],
      answer: '0.60 PPA on the foam',
    },
    {
      id: 'n2-e-volume',
      title: 'Foam volume from 120 barrels of liquid',
      scenario: '120 bbl of liquid is foamed to 80 quality. Find foam volume and gas volume at that quality.',
      formula: 'Foam volume = liquid volume ÷ (1 − quality). Gas volume = foam volume × quality.',
      steps: [
        { label: 'Foam volume', detail: '120 ÷ 0.20 = 600 bbl of foam.' },
        { label: 'Gas volume', detail: '600 × 0.80 = 480 bbl of gas at that quality.' },
      ],
      answer: '600 barrels of foam and 480 barrels of gas at 80 quality',
    },
    {
      id: 'n2-e-drift',
      title: 'Liquid rate holds while gas rate falls',
      scenario: 'The ticket calls for 12 BPM liquid and 48 BPM gas, which is 80 quality. Liquid stays at 12 BPM. Gas falls to 28 BPM. Find the new foam rate and quality, and say what to do.',
      formula: 'Foam rate = liquid rate + gas rate. Quality = gas rate ÷ foam rate.',
      steps: [
        { label: 'New foam rate', detail: '12 + 28 = 40 BPM of foam.' },
        { label: 'New quality', detail: '28 ÷ 40 = 0.70, so quality is now 70.' },
        { label: 'Sand check', detail: 'If the liquid is still at 2.0 PPA, foam PPA rises from 0.40 to 0.60 because more of the foam is liquid.' },
        { label: 'Decision', detail: 'Call the drift. Do not add sand as if quality were still 80. Restore the gas rate or stop and reset the stage with the supervisor.' },
      ],
      answer: 'Quality fell to 70. Call it and do not keep pumping the 80 quality sand schedule',
    },
  ],
  troubleshooting: [
    {
      see: 'Foam rate high, liquid rate steady, sample looks dry',
      cause: 'Gas rate above the ticket, so quality is high',
      action: 'Confirm both rates. Bring gas back to the ticket or stop. Do not chase the sample by changing liquid first.',
    },
    {
      see: 'Both rates on ticket, sample looks wet or broken',
      cause: 'Foamer delivery missed, or the sample point is wrong',
      action: 'Check foamer rate and the sample point before changing gas or liquid.',
    },
    {
      see: 'Gas pump will not prime and suction is iced',
      cause: 'Cooldown incomplete or vapor in the suction',
      action: 'Follow the unit cooldown procedure. Do not force the pump.',
    },
    {
      see: 'CO2 rate falls while upstream pressure climbs and the line frosts hard',
      cause: 'Dry-ice plug after a pressure drop',
      action: 'Treat the line as pressurized and cold. Follow the CO2 procedure. No flame.',
    },
    {
      see: 'Returns hose jumping after shutdown',
      cause: 'Energized fluid in hose',
      action: 'Shut in per the procedure. Move flowback to rigid iron.',
    },
  ],
  selfCheck: [
    {
      question: 'At 12 BPM liquid and 80 quality, what is foam rate?',
      answer: '60 BPM.',
    },
    {
      question: 'What gas rate goes with that 60 BPM foam rate?',
      answer: '48 BPM.',
    },
    {
      question: 'Liquid PPA is 2.0 and quality is 70. What is foam PPA when sand travels only in the liquid?',
      answer: '0.60 PPA.',
    },
    {
      question: 'Why is a standard-cubic-foot factor not invented on the deck?',
      answer: 'Nitrogen and CO2 volume depends on pressure and temperature. Use the gas tables or the job model.',
    },
    {
      question: 'Liquid stays at 12 BPM and gas falls from 48 to 28 BPM. What is the new quality?',
      answer: '70 quality.',
    },
    {
      question: 'May energized returns go through rubber hose?',
      answer: 'No. Use rigid iron and the flowback procedure.',
    },
  ],
  calculatorLinks: GAS_LINKS,
  keywords: 'n2 co2 foam experienced quality foam rate ppa cooldown flowback rigid iron dry ice',
};

export const N2_FOAM_SEASONED: FieldBulletin = {
  id: 'n2-foam-seasoned',
  section: 'n2-foam',
  level: 'seasoned',
  topic: 'n2-foam',
  sectionLabel: 'N2 / CO2',
  title: 'Energized Fluid Design and Well Control',
  subtitle: 'Foam hydrostatic, gas volume, cooldown, and the decision to open the well',
  readMinutes: 14,
  accent: GAS,
  accentSoft: GAS_SOFT,
  presentation: 'manual',
  outcomes: [
    'Estimate foam hydrostatic and say when that estimate is not enough for the design.',
    'Separate a quality miss from a formation response by rates, pressure, and the foam sample.',
    'Decide whether the well can be opened, held, or shut in from the flowback readiness and the pressure trend.',
  ],
  tldr: [
    'Foam hydrostatic is much lower than liquid hydrostatic because gas takes up volume.',
    'A standard-cubic-foot quantity comes from gas tables or the job model, not from a deck guess.',
    'An energized well can unload suddenly. Flowback iron, choke, and exclusion zone have to be ready before the well is opened.',
  ],
  concepts: [
    'Use foam density, not water density, when the column is foam.',
    'The gas-weight approximation is a teaching check, not a gas-table result.',
    'CO2 is denser and more soluble than nitrogen.',
    'Cooldown is part of the design volume, not an optional warm-up.',
    'Opening the well is a well-control decision.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'Do not open an energized well early',
      body: 'Open the well only with flowback iron, the choke, and the exclusion zone in place. Do not use rubber hose on energized returns.',
    },
    {
      tone: 'amber',
      title: 'Low spots stay suspect after shutdown',
      body: 'Nitrogen and CO2 can still collect after the pumps stop. Keep atmospheric checks in place until the location is cleared.',
    },
  ],
  sections: [
    {
      id: 'n2-seasoned-hydro',
      heading: 'Foam hydrostatic is not water hydrostatic',
      blocks: [
        {
          type: 'p',
          text: 'Bottom-hole pressure on a foam job depends on the foam column, not on a water column of the same height. A first estimate ignores the weight of the gas and multiplies liquid density by the liquid fraction. Foam density is then about liquid density times 1 minus quality. Hydrostatic pressure is that density times true vertical depth times 0.05195.',
        },
        { type: 'figure', figure: 'foam-hydrostatic-quality' },
        {
          type: 'p',
          text: 'The chart uses 8.40 lb/gal liquid and 6,000 ft true vertical depth. Liquid with no gas makes about 2,618 psi. At 70 quality the same estimate makes about 786 psi. At 80 quality it makes about 524 psi. The estimate is useful as a check. It is not a substitute for the job model when gas density, compressibility, and temperature matter.',
        },
        {
          type: 'formula',
          expression: 'Foam density ≈ liquid density × (1 − quality)',
          variables: [
            { symbol: 'liquid density', meaning: 'Base liquid density in pounds per gallon' },
            { symbol: 'quality', meaning: 'Gas fraction at the stated conditions' },
          ],
        },
        {
          type: 'table',
          table: {
            caption: 'Approximate hydrostatic at 6,000 ft from 8.40 lb/gal liquid, ignoring gas weight',
            headers: ['Quality', 'Approx. foam density, lb/gal', 'Approx. hydrostatic, psi'],
            rows: [
              ['0', '8.40', '2,618'],
              ['50', '4.20', '1,309'],
              ['70', '2.52', '786'],
              ['80', '1.68', '524'],
              ['85', '1.26', '393'],
            ],
          },
        },
        {
          type: 'p',
          text: 'If surface treating pressure is read as if the column were water, the bottom-hole pressure will be overstated on a foam job. That error can hide a screenout or invent one. Write the quality beside every hydrostatic number used in the review.',
        },
      ],
    },
    {
      id: 'n2-seasoned-gas',
      heading: 'Gas quantity is a pressure and temperature problem',
      blocks: [
        {
          type: 'p',
          text: 'Foam volume and gas volume at a stated quality are a volume balance. They tell you how the rates must agree. They do not tell you how many standard cubic feet of nitrogen left the tank. That quantity depends on pressure and temperature along the job. Use the gas tables or the job model. A single scf-per-barrel factor used without those conditions is a planning guess, and it does not belong on the deck as a final number.',
        },
        {
          type: 'table',
          table: {
            caption: 'Volume balance at 70 quality for three liquid volumes',
            headers: ['Liquid, bbl', 'Foam, bbl', 'Gas at 70 quality, bbl'],
            rows: [
              ['90', '300', '210'],
              ['120', '400', '280'],
              ['180', '600', '420'],
            ],
          },
        },
        {
          type: 'p',
          text: 'CO2 is denser than nitrogen and more soluble in water. A CO2 foam can carry more hydrostatic than a nitrogen foam of the same quality, and it can also create colder iron and a worse plug hazard. Do not copy a nitrogen cooldown and flowback plan onto a CO2 job. The CO2 procedure owns the extra cold and the dry-ice risk.',
        },
        {
          type: 'p',
          text: 'Compare planned nitrogen or CO2 quantity with what the unit can deliver after cooldown. A design that needs more gas than the unit can supply after cooldown volume is reserved is not ready. Do not shorten cooldown to save gas for the stage.',
        },
      ],
    },
    {
      id: 'n2-seasoned-pressure',
      heading: 'Reading pressure when quality and the formation both move',
      blocks: [
        {
          type: 'p',
          text: 'Treating pressure can rise because the formation is harder, because rate rose, or because quality fell and the column got heavier. It can fall because the fracture took fluid, because rate fell, or because quality rose and the column got lighter. One pressure trace does not separate those causes. Put liquid rate, gas rate, quality, and pressure on the same review.',
        },
        {
          type: 'p',
          text: 'If wellhead pressure is lower than the model and the rates show quality above the ticket, the lighter column is the first suspect. Recheck the rates and recompute the foam estimate before calling a formation break. If rates and quality match the ticket and pressure is still low, then look at the formation and the model assumptions.',
        },
        {
          type: 'p',
          text: 'If pressure climbs while foam rate and quality hold, look at sand, near-wellbore restriction, and the iron. A foam job can screen out. The lower hydrostatic does not remove that risk. Hold the pressure limit of the lowest rated component. Do not finish the volume after that limit is crossed.',
        },
      ],
    },
    {
      id: 'n2-seasoned-flowback',
      heading: 'The decision to open an energized well',
      blocks: [
        {
          type: 'p',
          text: 'After the pumps stop, gas in the well can break out and unload fluid at a high rate. The well is not opened because the stage volume is finished. It is opened when flowback iron, the choke, restraints, and the exclusion zone are ready, and when the procedure says the well may be opened. Rubber hose is not part of that path.',
        },
        {
          type: 'p',
          text: 'A sudden unload during flowback is a gas event. People stay off the iron. The choke and the procedure control the rate. Do not walk up to a jumping line to identify the fluid. If the returns path is not ready, the decision is to keep the well shut in.',
        },
        {
          type: 'p',
          text: 'CO2 flowback adds freeze risk at the choke. A frozen choke is a pressure and cold hazard. Follow the CO2 flowback procedure. Do not thaw a choke with a flame, and do not assume the downstream line is depressured because the choke looks blocked.',
        },
        {
          type: 'list',
          items: [
            'Keep the well shut if flowback iron, choke, or exclusion zone is not ready.',
            'Open only under the flowback procedure.',
            'Treat a sudden unload as a gas event, not as ordinary returns.',
            'Keep oxygen checks in place after the well is opened.',
          ],
        },
      ],
    },
    {
      id: 'n2-seasoned-design',
      heading: 'Design choices that change the well control plan',
      blocks: [
        {
          type: 'p',
          text: 'Higher quality lowers hydrostatic and raises foam rate for the same liquid rate. That can help a well that needs less fluid leakoff, and it can also put the treating line closer to a velocity limit. Check both effects before accepting a higher quality. A quality that the iron cannot carry is not a better design.',
        },
        {
          type: 'p',
          text: 'Sand on a foam job has to be reviewed at the foam concentration and at the liquid concentration. The blender sees the liquid PPA. The fracture sees the foam PPA. A design that names only one of those numbers is incomplete. Write both on the job sheet.',
        },
        {
          type: 'p',
          text: 'Energized fluid can help flowback, which is often the reason it is chosen. That benefit arrives only if the well can be opened safely. If the location cannot rig rigid flowback iron, the energized design is not ready, even if the pump schedule is complete.',
        },
      ],
    },
    {
      id: 'n2-seasoned-review',
      heading: 'Review the gas job before the next design',
      blocks: [
        {
          type: 'p',
          text: 'After flowback, compare planned quality, actual rates, and the pressure trend. Note every interval where quality drifted, every cooldown delay, and every plug. Those intervals placed a different fluid from the design. The next well should not inherit the plan without that note.',
        },
        {
          type: 'p',
          text: 'Compare the hydrostatic estimate with the model, and mark which one was used for any bottom-hole number. An estimate that ignored gas weight should be labeled that way. A later review that treats the estimate as a measured bottom-hole pressure will misread the job.',
        },
        {
          type: 'p',
          text: 'Keep the gas quantity, the cooldown volume, and the flowback record with the chart. If the well was opened before the returns path was ready, that is a well-control event even if no one was hurt. Write it down.',
        },
      ],
    },
    {
      id: 'n2-seasoned-numbers',
      heading: 'A worked pressure check before the well is opened',
      blocks: [
        {
          type: 'p',
          text: 'Suppose the model expected about 786 psi of foam hydrostatic at 6,000 ft for 70 quality, and the liquid column would have been 2,618 psi. Surface treating pressure during the job has to be read with the foam number in mind. If someone subtracts 2,618 psi from surface pressure, the bottom-hole estimate is about 1,832 psi too high. That error is large enough to change a screenout call.',
        },
        {
          type: 'p',
          text: 'Now suppose quality drifted from 70 to 80 while the stage was pumping. The same approximation drops foam hydrostatic from about 786 psi to about 524 psi, another 262 psi lighter. Surface pressure can fall even if the formation did not change. The decision is to confirm the rates before calling a break. If the rates confirm 80 quality and the ticket required 70, the stage did not follow the design, and the review has to say so.',
        },
        {
          type: 'p',
          text: 'After shutdown, the column can change again as gas breaks out and liquid falls back. A shut-in pressure taken immediately and a shut-in pressure taken after the foam separates are not the same measurement. Write the time and the quality state beside each shut-in. Do not average them into one number for the next design.',
        },
        {
          type: 'p',
          text: 'The open-well decision still comes last. A favorable pressure trend does not replace flowback iron. If pressure is falling because the well is unloading through a leak or an unready returns path, the decision is to control the path, not to open wider. Keep the exclusion zone until the flowback rate is stable and the procedure releases it.',
        },
        {
          type: 'p',
          text: 'A second check is the sand that was actually placed. If quality ran high, foam PPA ran low, and the fracture received a thinner sand slurry than the design. If quality ran low, foam PPA ran high, and the risk of a near-wellbore restriction rose. Either miss changes the next stage. The decision is to record the miss and review it before the next design is copied.',
        },
        {
          type: 'p',
          text: 'Cooldown volume also belongs in the review. Gas used to cool the pump is not gas placed in the fracture. If the unit ran short near the end of the stage, compare delivered gas with the model quantity after cooldown is subtracted. A shortfall that was hidden by raising liquid rate is a quality miss, and the decision is to treat it as one.',
        },
        {
          type: 'p',
          text: 'Finally, decide what the next crew is allowed to assume. They may assume the design only where the log shows rates, quality, and pressure stayed on plan. Everywhere else, the log is the design that actually happened. Write that limit on the handoff so the next stage is not pumped from a chart that hides the drift. If the log is incomplete, the decision is to treat the missing interval as unknown, not as on plan. Ask for the missing rates before the next design is approved.',
        },
      ],
    },
    {
      id: 'n2-seasoned-limits',
      heading: 'Limits that still govern an energized job',
      blocks: [
        {
          type: 'p',
          text: 'Casing, tubing, wellhead, and iron ratings still cap pressure. Cold temperature limits on iron and elastomers still apply. A foam job does not relax those limits. Company procedure controls who may open the well and who may change quality during the stage.',
        },
        {
          type: 'p',
          text: 'This handbook gives the hydrostatic estimate, the volume balance, and the decision points. It does not replace gas tables, the job model, or the flowback procedure. If the estimate and the model disagree by enough to change a decision, use the model and record the difference.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'n2-s-hydro',
      title: 'Approximate foam hydrostatic at 70 quality',
      scenario: 'Base liquid is 8.40 lb/gal. Foam quality is 70 percent. Ignore gas density and estimate foam density and hydrostatic at 6,000 ft true vertical depth.',
      formula: 'Foam density ≈ liquid density × (1 − quality). Hydrostatic psi = density × TVD × 0.05195.',
      steps: [
        { label: 'Foam density', detail: '8.40 × 0.30 = 2.52 lb/gal.' },
        { label: 'Hydrostatic', detail: '2.52 × 6,000 × 0.05195 = 785.5 psi.' },
        { label: 'Decision', detail: 'Use this only as a check. Do not replace the job model with 786 psi if the design depends on gas density.' },
      ],
      answer: 'About 2.52 lb/gal and 786 psi, ignoring gas weight; use the model if the decision needs it',
    },
    {
      id: 'n2-s-liquid-hydro',
      title: 'Compare foam hydrostatic with the liquid column',
      scenario: 'The same 8.40 lb/gal liquid fills 6,000 ft with no gas. Compare that hydrostatic with the 70 quality foam estimate, and say which number belongs in a foam bottom-hole check.',
      formula: 'Hydrostatic psi = density × TVD × 0.05195.',
      steps: [
        { label: 'Liquid hydrostatic', detail: '8.40 × 6,000 × 0.05195 = 2,618.3 psi.' },
        { label: 'Difference', detail: '2,618 − 786 = 1,832 psi less on the foam estimate.' },
        { label: 'Decision', detail: 'A foam bottom-hole check uses the foam column. Using 2,618 psi would overstate bottom-hole pressure by about 1,832 psi on this estimate.' },
      ],
      answer: 'Use about 786 psi for the foam check, not the 2,618 psi liquid column',
    },
    {
      id: 'n2-s-gas-vol',
      title: 'Gas volume at 70 quality',
      scenario: 'A job will pump 180 bbl of liquid as 70 quality foam. Find foam volume and gas volume at that quality. Then say what this result does not give you.',
      formula: 'Foam volume = liquid ÷ (1 − quality). Gas volume = foam × quality.',
      steps: [
        { label: 'Foam volume', detail: '180 ÷ 0.30 = 600 bbl of foam.' },
        { label: 'Gas volume', detail: '600 × 0.70 = 420 bbl of gas at the stated pressure and temperature.' },
        { label: 'Decision', detail: 'This is not the standard-cubic-foot quantity. Take that from the gas tables or the job model before the nitrogen or CO2 order is locked.' },
      ],
      answer: '600 bbl foam and 420 bbl gas at 70 quality; scf still comes from the tables or the model',
    },
    {
      id: 'n2-s-open',
      title: 'Stage volume is finished and flowback iron is not ready',
      scenario: 'The foam stage has pumped the design volume. Wellhead pressure is holding. Rigid flowback iron is still being rigged, and a rubber hose is lying at the wellhead. What is the decision?',
      formula: 'Open an energized well only when flowback iron, choke, and exclusion zone are ready.',
      steps: [
        { label: 'Pressure', detail: 'Holding pressure means the well is still charged. It is not a reason to open early.' },
        { label: 'Returns path', detail: 'Rigid iron is not ready, and rubber hose is not an acceptable substitute.' },
        { label: 'Decision', detail: 'Keep the well shut in. Finish the flowback iron, set the choke and exclusion zone, then open under the procedure.' },
      ],
      answer: 'Keep the well shut in until the rigid returns path, the choke, and the exclusion zone are ready',
    },
  ],
  troubleshooting: [
    {
      see: 'Wellhead pressure below the model, gas rate high, sample dryer than the ticket',
      cause: 'Quality above plan, so the column is lighter than the model',
      action: 'Recheck rates and quality before calling a formation break. Recompute the foam hydrostatic.',
    },
    {
      see: 'Wellhead pressure below the model, rates and sample on ticket',
      cause: 'Formation taking fluid, or the model hydrostatic is wrong',
      action: 'Hold the rates. Review the model and the formation response with the supervisor.',
    },
    {
      see: 'Pressure climbing while foam rate and quality hold',
      cause: 'Restriction, sand, or iron, not a quality miss',
      action: 'Watch the pressure limit. Do not raise rate to finish the volume.',
    },
    {
      see: 'Sudden unload as soon as the well is opened',
      cause: 'Gas breaking out of the foam or the liquid',
      action: 'Follow the flowback procedure. Keep people off the iron and off any hose.',
    },
    {
      see: 'CO2 choke frosted shut and downstream pressure falling',
      cause: 'Dry ice and cold at the choke',
      action: 'Treat the choke as pressurized upstream. Follow the CO2 flowback procedure. No flame.',
    },
  ],
  selfCheck: [
    {
      question: 'What approximate density does 8.40 lb/gal liquid make at 70 quality if gas weight is ignored?',
      answer: '2.52 lb/gal.',
    },
    {
      question: 'About what hydrostatic does that foam make at 6,000 ft?',
      answer: 'About 786 psi.',
    },
    {
      question: 'Why is 2,618 psi the wrong hydrostatic for that foam check?',
      answer: '2,618 psi is the liquid column with no gas. The foam column is much lighter.',
    },
    {
      question: 'Does 420 barrels of gas at 70 quality equal the nitrogen order in standard cubic feet?',
      answer: 'No. Standard cubic feet depend on pressure and temperature and come from the tables or the model.',
    },
    {
      question: 'The stage volume is finished and rigid flowback iron is not ready. Do you open the well?',
      answer: 'No. Keep it shut in until the returns path, choke, and exclusion zone are ready.',
    },
    {
      question: 'Pressure is below the model and the foam sample is dryer than the ticket. What do you check first?',
      answer: 'Gas and liquid rates, then quality. The column may be lighter than the model.',
    },
  ],
  calculatorLinks: GAS_LINKS,
  keywords: 'n2 co2 foam seasoned hydrostatic quality cooldown energized flowback dry ice well control',
};
