import type { FieldBulletin } from '../types';

export const HYDRATION_BULLETIN: FieldBulletin = {
  id: 'hydration',
  section: 'hydration',
  level: 'experienced',
  topic: 'hydration',
  sectionLabel: 'Hydration',
  title: 'Rules of Four, LGA Automation & Tub Hydration',
  subtitle: 'LGA, PPT, viscosity, tub residence time, and mid-stage gel tote swaps',
  readMinutes: 14,
  accent: '#3730a3',
  accentSoft: '#e0e7ff',
  presentation: 'manual',
  outcomes: [
    'Convert between LGA setpoint, PPT, and the Rules of Four viscosity estimate.',
    'Calculate tub pre-gel pounds, residence time, and LGA pump rate.',
    'Set guar auger RPM and the gel needed to raise tub viscosity.',
  ],
  tldr: [
    'Rules of Four: PPT = LGA GPT × 4, and lb system ≈ viscosity (cP) + 4.',
    'LGA GPM = clean BPM × 0.042 × LGA setpoint. Guar auger RPM = (BPM × 0.042 × PPT) ÷ PPR.',
    'Residence time (min) = working tub volume ÷ clean rate. A short tub at high rate never fully hydrates.',
  ],
  concepts: [
    'LGA carries about 4 lb of guar per gallon.',
    'PPT is pounds of gel per thousand gallons.',
    'Residence time is tub volume divided by clean rate.',
    'Auger RPM depends on hydration rate, PPT, and PPR.',
    'Raising tub viscosity takes gel in proportion to the viscosity gap.',
  ],
  safety: [
    {
      tone: 'amber',
      title: 'Dust and slips around dry gel',
      body: 'Guar dust is a slip and inhalation hazard. Keep hopper lids closed and clean spills before they get wet.',
    },
    {
      tone: 'red',
      title: 'Do not run a dry tub at rate',
      body: 'A low tub at high clean rate collapses residence time and can send unhydrated gel to the pumps. Hold rate or stop and rebuild level per the SOP.',
    },
  ],
  sections: [
    {
      id: 'hyd-four',
      heading: 'Rules of Four',
      blocks: [
        {
          type: 'p',
          text: 'Liquid gel additive carries about 4 lb of guar per gallon. That is the Rules of Four used by this handbook and the hydration calculators. PPT = LGA GPT × 4. LGA GPT = PPT ÷ 4. The worked conversion later turns a 6.0 GPT setpoint into 24 PPT, which is 24 lb of gel per 1,000 gallons.',
        },
        {
          type: 'p',
          text: 'The same rule of thumb ties a pound system to viscosity: lb system ≈ target cP + 4. An 18 cP gel is treated as about a 22 lb system. A 16 lb system is 16 ÷ 4 = 4.0 GPT LGA. These are field rules of thumb, not a lab rheology report. If the treater names a viscosity, confirm whether the ticket is written in cP, lb, PPT, or LGA GPT before the setpoint is changed.',
        },
        {
          type: 'formula',
          expression: 'PPT = LGA GPT × 4',
          variables: [
            { symbol: 'LGA GPT', meaning: 'Gallons of liquid gel additive per thousand gallons of clean fluid' },
            { symbol: 'PPT', meaning: 'Pounds of gel per thousand gallons' },
          ],
        },
        {
          type: 'table',
          table: {
            caption: 'Rules of Four conversions used on this location',
            headers: ['LGA, GPT', 'PPT', 'Lb system', 'Approximate cP'],
            rows: [
              ['4.0', '16', '16', '12'],
              ['5.0', '20', '20', '16'],
              ['6.0', '24', '24', '20'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Write the unit beside the number. “Six” can mean 6.0 GPT LGA or a 6 lb system. Those are not the same gel. A 6.0 GPT LGA setpoint is a 24 lb system. A 6 lb system is 1.5 GPT LGA.',
        },
      ],
    },
    {
      id: 'hyd-tub',
      heading: 'Pre-gelling a hydration tub',
      blocks: [
        {
          type: 'p',
          text: 'Dry gel to pre-gel a tub is tub barrels × 0.042 × PPT. LGA gallons = dry pounds ÷ 4. A 180 bbl tub at a 24 lb system needs 180 × 0.042 × 24 = 181.44 lb of dry gel, or 181.44 ÷ 4 = 45.36 gal of LGA.',
        },
        {
          type: 'formula',
          expression: 'Dry gel (lb) = tub barrels × 0.042 × PPT',
          variables: [
            { symbol: 'tub barrels', meaning: 'Working volume being gelled' },
            { symbol: 'PPT', meaning: 'Target pounds per thousand gallons' },
          ],
        },
        {
          type: 'p',
          text: 'Use the working volume, not the tub’s nameplate volume, if the tub will not be filled to the top. A tub called 180 bbl that is only holding 150 bbl needs gel for 150 bbl. Gelling the nameplate volume and then filling short leaves the fluid heavier than the ticket.',
        },
        {
          type: 'table',
          table: {
            caption: 'Dry gel and LGA to pre-gel a 180 bbl tub',
            headers: ['PPT', 'Dry gel, lb', 'LGA, gal'],
            rows: [
              ['16', '120.96', '30.24'],
              ['20', '151.20', '37.80'],
              ['24', '181.44', '45.36'],
            ],
          },
        },
        {
          type: 'p',
          text: 'After the tub is gelled, check viscosity before the stage starts. A tub that was dosed correctly and still reads low may be cold, short on residence time, or not mixed. Adding more gel before those checks makes the next viscosity reading harder to interpret.',
        },
      ],
    },
    {
      id: 'hyd-time',
      heading: 'Residence time and LGA rate',
      blocks: [
        {
          type: 'p',
          text: 'Residence time in minutes = working tub barrels ÷ clean BPM. A 170 bbl tub at 65 BPM clean gives 170 ÷ 65 = 2.615 min. That is the time the fluid spends in the tub at that rate, if the working volume stays at 170 bbl.',
        },
        {
          type: 'formula',
          expression: 'Residence time (min) = working tub barrels ÷ clean BPM',
          variables: [
            { symbol: 'working tub barrels', meaning: 'Fluid volume actually in the tub' },
            { symbol: 'clean BPM', meaning: 'Clean rate leaving the tub' },
          ],
        },
        {
          type: 'p',
          text: 'LGA GPM = clean BPM × 0.042 × LGA setpoint. At 65 BPM and 6.0 GPT, LGA rate = 65 × 0.042 × 6.0 = 16.38 GPM. If the LGA pump is at 16.38 GPM and the clean rate drops, the gel concentration rises unless the LGA pump follows the rate.',
        },
        {
          type: 'table',
          table: {
            caption: 'Residence time for a 170 bbl working tub',
            headers: ['Clean rate, BPM', 'Residence time, min'],
            rows: [
              ['40', '4.25'],
              ['65', '2.62'],
              ['85', '2.00'],
            ],
          },
        },
        {
          type: 'p',
          text: 'High rate through a small working volume leaves the gel unfinished. If the blender viscosity is low and the LGA pump is on rate, check how long the fluid stayed in the tub, how full the tub was, the water temperature, and whether the gel wetted. Raising working tub level, if the design allows, buys residence time. Holding rate does the same thing.',
        },
        {
          type: 'p',
          text: 'Keep working volume in the tub while the job is pumping. A falling level shortens the time available for the gel to hydrate. Follow the SOP if the level cannot be held.',
        },
      ],
    },
    {
      id: 'hyd-auger',
      heading: 'Guar auger RPM',
      blocks: [
        {
          type: 'p',
          text: 'When dry guar is used, auger RPM = (BPM × 0.042 × PPT) ÷ PPR. The worked auger example later uses 35 BPM, a 24 lb system, and 3.0 lb/rev, and it lands on 11.76 RPM.',
        },
        {
          type: 'formula',
          expression: 'Guar auger RPM = (BPM × 0.042 × PPT) ÷ PPR',
          variables: [
            { symbol: 'BPM', meaning: 'Hydration rate' },
            { symbol: 'PPR', meaning: 'Calibrated pounds of guar per auger revolution' },
          ],
        },
        {
          type: 'p',
          text: 'If the guar auger RPM is hunting, check PPR, bridging in the hopper, and whether the hydration rate is swinging. Steady the hydration rate first, then compare delivered pounds per minute with the PPT the ticket calls for.',
        },
        {
          type: 'p',
          text: 'Sweep dry guar off the deck before water hits it. Wet gel underfoot is a slip, and spilled guar is gel that never reached the tub.',
        },
      ],
    },
    {
      id: 'hyd-visc',
      heading: 'Raising viscosity in a tub',
      blocks: [
        {
          type: 'p',
          text: 'Gel to add, in pounds, is about tub barrels × 0.042 × the viscosity gap in cP, using the Rules of Four. The worked viscosity example later raises a 150 bbl tub by 8 cP and adds about 50.4 lb.',
        },
        {
          type: 'formula',
          expression: 'Gel to add (lb) ≈ tub barrels × 0.042 × viscosity gap',
          variables: [
            { symbol: 'viscosity gap', meaning: 'Target cP minus current cP' },
          ],
        },
        {
          type: 'p',
          text: 'Add the gel, mix, and wait for the residence time before reading viscosity again. A reading taken immediately after the add has not seen the new gel. Chasing that early reading with more gel overshoots the target.',
        },
        {
          type: 'p',
          text: 'If the tub is already at the target viscosity and the treater asks for a higher number, calculate the gap from the current reading, not from the original pre-gel target. Starting from the old target double-counts gel that is already in the tub.',
        },
      ],
    },
    {
      id: 'hyd-tote',
      heading: 'LGA tote straps and a mid-stage swap',
      blocks: [
        {
          type: 'p',
          text: 'An LGA tote is strapped the same way as any other chemical tote: gallons = strap × tote factor. A strap that falls faster than the LGA rate predicts is a factor, leak, or lineup check, not a reason to change the setpoint.',
        },
        {
          type: 'p',
          text: 'Isolate one tote, strap it again, and compare gallons used with GPM × minutes. A 16.38 GPM LGA rate for 10 minutes uses 163.8 gal. If the strap says more than that, the factor, the lineup, or the meter is wrong.',
        },
        {
          type: 'p',
          text: 'Plan the swap before the first tote reaches bottoms. Write the predicted ending strap on the second tote. After the stage, compare the actual strap with that prediction.',
        },
        {
          type: 'list',
          items: [
            'Strap the LGA tote before the stage and after the stage.',
            'Compare strap gallons with LGA GPM × minutes.',
            'Swap before the pump can suck air.',
          ],
        },
      ],
    },
    {
      id: 'hyd-watch',
      heading: 'What to watch while the tub is hydrating',
      blocks: [
        {
          type: 'p',
          text: 'Watch tub level, clean rate, LGA GPM, and viscosity together. Level and rate set residence time. LGA GPM and clean rate set the gel concentration. Viscosity is the result, and it lags the other three.',
        },
        {
          type: 'p',
          text: 'If clean rate rises and tub level is held, residence time falls. A tub that hydrated well at 40 BPM may not hydrate at 85 BPM. Call the residence time when the rate changes, not only at the start of the stage.',
        },
        {
          type: 'p',
          text: 'On the handoff, say the LGA setpoint, the live LGA GPM, the working tub volume, the clean rate, and the last viscosity. “6.0 GPT, 16.4 GPM, 170 bbl, 65 clean, viscosity on target” is a usable call. “Gel looks good” is not.',
        },
        {
          type: 'p',
          text: 'A low viscosity with the LGA pump already on rate is not a reason to raise the setpoint. Check time in the tub, working volume, and water temperature first. Raising the setpoint on a short tub makes a heavier unfinished fluid, not a finished gel.',
        },
        {
          type: 'p',
          text: 'Cold water slows hydration. A tub that reads low on a cold morning may come up after more residence time. Note the water temperature with the viscosity so the next hand does not treat a cold tub as a dosing miss.',
        },
      ],
    },
    {
      id: 'hyd-rate-change',
      heading: 'When clean rate or tub level changes',
      blocks: [
        {
          type: 'p',
          text: 'Residence time changes as soon as rate or working volume changes. A 170 bbl tub at 40 BPM has 4.25 min of residence. The same tub at 85 BPM has 2.00 min. If the gel needs the longer time, the higher rate is a hydration problem even if LGA GPM tracked the rate.',
        },
        {
          type: 'p',
          text: 'Dropping tub level does the same thing as raising rate. A tub that falls from 170 bbl to 120 bbl at 65 BPM loses residence time from 2.62 min to 120 ÷ 65 = 1.85 min. Rebuild level before the viscosity falls, if the SOP allows the tub to be refilled.',
        },
        {
          type: 'p',
          text: 'LGA GPM has to follow clean rate. At 6.0 GPT, 40 BPM needs 40 × 0.042 × 6.0 = 10.08 GPM. Leaving the pump at 16.38 GPM after the rate drops to 40 BPM raises the LGA concentration from 6.0 GPT to 16.38 ÷ (40 × 0.042) = 9.75 GPT.',
        },
        {
          type: 'p',
          text: 'Write the new rate, the new tub volume, the new residence time, and the new LGA GPM after every change. The next hand should not have to rebuild those four numbers from memory.',
        },
        {
          type: 'table',
          table: {
            caption: 'LGA rate at 6.0 GPT',
            headers: ['Clean rate, BPM', 'LGA, GPM'],
            rows: [
              ['40', '10.08'],
              ['65', '16.38'],
              ['85', '21.42'],
            ],
          },
        },
      ],
    },
    {
      id: 'hyd-ticket',
      heading: 'Closing the hydration ticket',
      blocks: [
        {
          type: 'p',
          text: 'At the end of the stage, write the LGA setpoint, the LGA gallons from the strap, the clean barrels treated, and the achieved GPT. Achieved GPT = LGA gallons ÷ (clean barrels × 0.042). A 6.0 GPT setpoint on 2,000 clean barrels should use 2,000 × 0.042 × 6.0 = 504 gal of LGA.',
        },
        {
          type: 'p',
          text: 'If the strap shows more or less than the design gallons, write the variance and the suspected cause. A swap that was not recorded looks like missing LGA. A pump that did not follow a rate cut looks like extra LGA.',
        },
        {
          type: 'p',
          text: 'Write the lowest viscosity and the residence time at that moment. A low reading after a short stay in the tub is a different note from a low reading with a full tub and the right LGA rate.',
        },
        {
          type: 'p',
          text: 'If dry guar was used, write the auger PPR and the pounds the auger delivered. The next stage starts from the PPR left on the control, not from the PPR someone meant to enter.',
        },
        {
          type: 'list',
          items: [
            'Record LGA setpoint, strap gallons, and achieved GPT.',
            'Record the lowest viscosity and how long the fluid had been in the tub.',
            'Record any tote swap and the ending strap on the second tote.',
          ],
        },
        {
          type: 'p',
          text: 'If achieved GPT and the viscosity disagree, do not average them. A correct GPT with a low viscosity points at residence time, temperature, or mixing. A high viscosity with a high achieved GPT points at dosing. Write which pair you saw.',
        },
        {
          type: 'p',
          text: 'The next stage starts from the tub that is actually in service. If the working volume changed because a different tub was lined up, recalculate pre-gel pounds and residence time before the first barrel. A ticket written for 180 bbl does not describe a 150 bbl tub.',
        },
        {
          type: 'p',
          text: 'Keep the hydration call short enough to repeat: setpoint, LGA GPM, tub volume, clean rate, and viscosity. If the viscosity is still climbing after a gel add, say that it is climbing, and say when the next reading will be taken.',
        },
        {
          type: 'p',
          text: 'A pre-gel that used the wrong PPT shows up before the stage, if someone checks it. 181.44 lb in a 180 bbl tub is a 24 lb system. The same pounds in a 150 bbl tub is 181.44 ÷ (150 × 0.042) = 28.8 PPT. Confirm the working volume before the gel is added, not after the viscosity reads high.',
        },
        {
          type: 'p',
          text: 'If the treater changes the gel system mid-job, recalculate LGA GPM, pre-gel pounds, and auger RPM before the change is made. A setpoint change with the old pump rate leaves the tub on the old system until the new fluid displaces it.',
        },
        {
          type: 'p',
          text: 'Say the old system and the new system on the same call. “Leaving 24 PPT, going to 20 PPT, LGA from 6.0 to 5.0 GPT” lets the next hand check the pump rate. A call that only says “gel changed” does not.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'hyd-rules-of-four',
      title: 'Rules of Four: LGA, PPT, and viscosity',
      scenario: 'The LGA setpoint is 6.0 GPT. Separately, the treater wants 18 cP gel. Convert both with the Rules of Four.',
      formula: 'PPT = LGA GPT × 4. Lb system ≈ target cP + 4. LGA GPT = PPT ÷ 4.',
      steps: [
        { label: 'PPT from LGA', detail: '6.0 × 4 = 24 PPT.' },
        { label: 'Lb system from viscosity', detail: '18 + 4 = 22 lb system.' },
        { label: 'LGA for a 16 lb system', detail: '16 ÷ 4 = 4.0 GPT LGA.' },
      ],
      answer: '6.0 GPT LGA = 24 PPT; 18 cP ≈ 22 lb; 16 lb = 4.0 GPT LGA',
    },
    {
      id: 'hyd-tub-pregel',
      title: 'Pre-gel a hydration tub',
      scenario: 'A 180 bbl tub must be pre-gelled to a 24 lb system. How many pounds of dry gel, and how many gallons of LGA, does that take?',
      formula: 'Dry gel (lb) = tub bbl × 0.042 × PPT. LGA (gal) = dry lb ÷ 4.',
      steps: [
        { label: 'Thousand gallons in the tub', detail: '180 × 0.042 = 7.56.' },
        { label: 'Dry gel', detail: '7.56 × 24 = 181.44 lb.' },
        { label: 'LGA equivalent', detail: '181.44 ÷ 4 = 45.36 gal LGA.' },
      ],
      answer: '181.44 lb dry gel, or 45.36 gal LGA',
    },
    {
      id: 'hyd-residence-lga',
      title: 'Residence time and LGA GPM',
      scenario: 'The tub holds 170 bbl and the job is pumping 65 BPM clean. LGA is set at 6.0 GPT. Find hydration time and the LGA pump rate.',
      formula: 'Time (min) = tub bbl ÷ clean BPM. LGA GPM = BPM × 0.042 × GPT.',
      steps: [
        { label: 'Residence time', detail: '170 ÷ 65 = 2.615 min.' },
        { label: 'LGA rate', detail: '65 × 0.042 × 6.0 = 16.38 GPM.' },
      ],
      answer: '2.62 min residence time; 16.38 GPM LGA',
    },
    {
      id: 'hyd-auger-visc',
      title: 'Guar auger RPM and viscing up a tub',
      scenario: 'Hydration rate is 35 BPM on a 24 lb system with guar PPR of 3.0 lb/rev. Later, a 150 bbl tub must rise from 12 cP to 20 cP. Find auger RPM and gel to add.',
      formula: 'Auger RPM = (BPM × 0.042 × PPT) ÷ PPR. Gel to add (lb) ≈ tub bbl × 0.042 × ΔcP.',
      steps: [
        { label: 'Dry gel rate', detail: '35 × 0.042 × 24 = 35.28 lb/min.' },
        { label: 'Auger RPM', detail: '35.28 ÷ 3.0 = 11.76 RPM.' },
        { label: 'Viscosity gap', detail: '20 − 12 = 8 cP.' },
        { label: 'Gel to add', detail: '150 × 0.042 × 8 = 50.4 lb.' },
      ],
      answer: '11.76 RPM guar auger; add about 50.4 lb gel to the tub',
    },
  ],
  troubleshooting: [
    {
      see: 'Viscosity is low at the blender while LGA GPM looks right',
      cause: 'Residence time too short, tub level too low, cold water, or guar not wetting',
      action: 'Raise working tub level if the design allows, confirm water temperature, and check that LGA is actually entering the tub.',
    },
    {
      see: 'Guar auger RPM is hunting',
      cause: 'PPR not calibrated, bridging in the hopper, or hydration rate swinging',
      action: 'Hold a steady hydration rate, confirm PPR, and watch lb/min against the PPT rate.',
    },
    {
      see: 'Gel tote strap drops faster than LGA GPM predicts',
      cause: 'Wrong tote factor, leak, or the pump is pulling two totes at once',
      action: 'Re-strap, isolate one tote, and compare gallons used to GPM × minutes.',
    },
  ],
  selfCheck: [
    {
      question: 'What PPT is a 6.0 GPT LGA setpoint?',
      answer: '24 PPT.',
    },
    {
      question: 'How much dry gel pre-gels a 180 bbl tub to a 24 lb system?',
      answer: '181.44 lb, or 45.36 gal of LGA.',
    },
    {
      question: 'What residence time does a 170 bbl tub have at 65 BPM clean?',
      answer: '2.62 minutes.',
    },
    {
      question: 'What LGA rate holds 6.0 GPT at 65 BPM clean?',
      answer: '16.38 GPM.',
    },
    {
      question: 'What guar auger RPM holds a 24 lb system at 35 BPM with PPR of 3.0 lb/rev?',
      answer: '11.76 RPM.',
    },
    {
      question: 'Viscosity is low and LGA GPM looks right. What do you check before raising the setpoint?',
      answer: 'Residence time, tub level, water temperature, and whether the gel is wetting.',
    },
  ],
  calculatorLinks: [
    { label: 'Open Hydration calculators', tab: 'hydration' },
    { label: 'Rules of Four Converter', tab: 'hydration', toolId: 'hydration__rules-of-four-converter' },
    { label: 'LGA Rate', tab: 'hydration', toolId: 'hydration__liquid-gel-automation-lga-rate' },
  ],
  keywords: 'hydration lga ppt rules of four viscosity tub residence guar auger rpm tote swap gel',
};
