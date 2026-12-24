import type { FieldBulletin } from '../types';

export const RUNNING_JOB_GREEN: FieldBulletin = {
  id: 'running-job-green',
  section: 'running-job',
  level: 'green',
  topic: 'running-job',
  sectionLabel: 'Running Job',
  title: 'Running the Job for New Hands',
  subtitle: 'What happens from rig-up to rig-down, and when to stop and call',
  readMinutes: 5,
  accent: '#1f2937',
  accentSoft: '#e5e7eb',
  tldr: [
    'A frac job follows a set order: rig up, prime and flush, pressure test, pump, flush, rig down.',
    'During the pressure test, stay out of the exclusion zone. A leak found on the test is cheaper than a leak found while pumping.',
    'If treating pressure climbs fast or a kickout trips, get clear and call the supervisor. Do not reset a kickout on your own.',
  ],
  concepts: [
    'Before the job, the crew spots equipment, connects iron and hoses, and walks the lines. Missing restraints, mismatched unions, or a closed valve get fixed before anyone pumps.',
    'Prime and flush means filling pumps and lines with clean fluid and pushing air and leftover sand out. Dirty lines can plug perforations or wash a valve.',
    'The pressure test proves the surface iron and wellhead can hold the planned pressure. The test value comes from the job procedure. It stays at or below the lowest-rated piece in the system, including casing and tree limits.',
    'A kickout is an automatic pump shutdown at a set pressure. A pop-off is a relief valve that opens at a set pressure. Both settings come from the job procedure and stay below the lowest-rated component.',
    'During pumping, watch rate, pressure, and density. A sudden pressure climb with falling rate is a screen-out until proven otherwise.',
    'After the stage, the flush pushes the last slurry to the perforations. Then the well is shut in or handed to the next operation per the procedure.',
    'Rig-down starts only after lines are bled to zero and the supervisor releases the iron.',
  ],
  examples: [
    {
      id: 'rj-g-order',
      title: 'Put the job steps in order',
      scenario: 'A new hand is asked what comes first: pressure test, flush the lines, or pump the stage.',
      formula: 'Rig up, then prime and flush, then pressure test, then pump.',
      steps: [
        { label: 'Step 1 — Flush first', detail: 'Lines must be full and clean before the test, or the test can hide a problem.' },
        { label: 'Step 2 — Test before the stage', detail: 'The stage starts only after the test holds and the supervisor clears the pumps.' },
      ],
      answer: 'Flush, then pressure test, then pump the stage',
    },
    {
      id: 'rj-g-kickout',
      title: 'What a kickout trip means',
      scenario: 'During a stage, a pump kicks out and treating pressure is still high. What do you do?',
      formula: 'Get clear, tell the supervisor, and do not reset the kickout until the procedure allows it.',
      steps: [
        { label: 'Step 1 — Clear the area', detail: 'A kickout means pressure reached the shutdown setting. Stay out of the line of fire.' },
        { label: 'Step 2 — Report', detail: 'Tell the pump operator or supervisor. Do not raise the setting to keep pumping.' },
      ],
      answer: 'Clear the area and report the kickout. Do not raise the setting.',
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
      action: 'Call the supervisor. Do not chase rate into a rising pressure.',
    },
    {
      see: 'Someone starts rig-down while a gauge still shows pressure',
      cause: 'The line was not bled, or a check valve trapped pressure',
      action: 'Stop the work. Bleed and confirm zero before iron is broken.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Stay out during the test',
      body: 'The pressure test is when weak iron shows itself. Follow the exclusion zone until the test is over and the supervisor says otherwise.',
    },
    {
      tone: 'amber',
      title: 'Do not change a kickout or pop-off',
      body: 'Those settings protect the weakest piece of iron, casing, or tree. Only the job procedure and the supervisor change them.',
    },
  ],
  calculatorLinks: [
    { label: 'Open HP calculators', tab: 'hp' },
    { label: 'Open Wellbore calculators', tab: 'wellbore' },
  ],
  keywords: 'running job green hat rig up flush pressure test kickout pop-off screenout rig down',
};

export const RUNNING_JOB_EXPERIENCED: FieldBulletin = {
  id: 'running-job-experienced',
  section: 'running-job',
  level: 'experienced',
  topic: 'running-job',
  sectionLabel: 'Running Job',
  title: 'Executing the Frac Job',
  subtitle: 'Pre-job checks, prime and flush, pressure test, pumping, flush, and post-job review',
  readMinutes: 6,
  accent: '#1f2937',
  accentSoft: '#e5e7eb',
  tldr: [
    'Walk the iron, confirm valve positions, and flush until returns are clean before the pressure test.',
    'Test pressure, kickouts, and pop-offs all stay at or below the lowest-rated component. The job procedure sets the numbers.',
    'A screen-out is a shutdown event. Flush, shut down per the SOP, and do not keep pumping into a packed well.',
  ],
  concepts: [
    'Pre-job: confirm the procedure, fluid, sand, and chemical on location match the design. Check radios, gauges, and the data van before the safety meeting ends.',
    'Rig-up: match union figures, restrain treating iron, and keep suction hoses short and flooded. A long unsupported span is a whip hazard.',
    'Prime and flush: fill the pumps, displace air, and flush treating lines until returns are free of sand and debris. Record the flush on the job log.',
    'Pressure test: bring the system to the test pressure in the procedure and hold it. Watch for leaks. Do not test above the lowest-rated component, including the casing and tree limits named on the procedure.',
    'Kickouts and pop-offs: set and function-test them before the stage. A kickout stops the pumps. A pop-off opens and dumps pressure. Both must trip below the lowest rating.',
    'Pumping: follow the rate and sand schedule. Call out rate, pressure, and density changes. If pressure climbs and rate falls, stop the sand and follow the screen-out procedure.',
    'Flush: pump the designed flush volume so sand does not sit in the casing. Then shut in or move to the next stage as directed.',
    'Post-job: bleed off, rig down only after zero pressure, and review what the charts showed against the design.',
  ],
  examples: [
    {
      id: 'rj-e-limit',
      title: 'Lowest-rated component sets the ceiling',
      scenario:
        'The procedure lists a 9,200 psi treating line, a 10,000 psi wellhead, and a casing limit of 8,600 psi. What is the highest pressure any test, kickout, or pop-off may use?',
      formula: 'Ceiling = the lowest rating among iron, wellhead, casing, and tree.',
      steps: [
        { label: 'Step 1 — Compare', detail: '8,600 psi is lower than 9,200 and 10,000.' },
        { label: 'Step 2 — Apply', detail: 'No test or relief setting may exceed 8,600 psi. The procedure may set a lower value.' },
      ],
      answer: '8,600 psi is the ceiling; the job procedure may set the working values lower',
    },
    {
      id: 'rj-e-flush',
      title: 'Flush volume from casing capacity',
      scenario:
        'Casing capacity to the top perforation is 186 bbl. Surface iron holds 8 bbl. The procedure calls for flush to the top perforation with no overflush. Find flush volume.',
      formula: 'Flush = casing capacity + surface iron',
      steps: [
        { label: 'Step 1 — Add', detail: '186 + 8 = 194 bbl.' },
        { label: 'Step 2 — Confirm', detail: 'Use the tally if the ticket disagrees. Do not invent a capacity.' },
      ],
      answer: '194 bbl flush',
    },
    {
      id: 'rj-e-hhp',
      title: 'HHP check before the stage',
      scenario: 'The stage plan is 78 BPM at 8,900 psi. Find required hydraulic horsepower with the app constant.',
      formula: 'HHP = BPM × psi ÷ 40.8',
      steps: [
        { label: 'Step 1 — Multiply', detail: '78 × 8,900 = 694,200.' },
        { label: 'Step 2 — Divide', detail: '694,200 ÷ 40.8 = 17,014.7 HHP.' },
      ],
      answer: 'About 17,015 HHP',
    },
  ],
  troubleshooting: [
    {
      see: 'Pressure will not hold on the test',
      cause: 'A leak, an open valve, or a check valve passing',
      action: 'Bleed off, find the leak, and retest. Do not start the stage on a failed test.',
    },
    {
      see: 'Pop-off opens below the planned treating pressure',
      cause: 'Setting too low, a weak spring, or treating pressure higher than planned',
      action: 'Shut down. Reset only to the procedure value, and only after the cause is known.',
    },
    {
      see: 'Flush ends and casing still shows sand on the densometer trend',
      cause: 'Short flush, wrong capacity, or sand left above the perforations',
      action: 'Stop and call the treater. Do not guess an extra flush.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Test and relief settings',
      body: 'Pressure test, kickout, and pop-off values all stay at or below the lowest-rated component, including casing and tree limits. The job procedure sets the actual numbers.',
    },
    {
      tone: 'amber',
      title: 'Pickle and acid returns',
      body: 'If the job includes a pickle or acid spearhead, treat returns as live acid. Follow the SDS, PPE, and flush plan.',
    },
  ],
  calculatorLinks: [
    { label: 'Stage energy / HHP', tab: 'hp', toolId: 'hp__stage-energy-analysis' },
    { label: 'Wellbore capacity', tab: 'wellbore', toolId: 'wellbore__wellbore-capacity-multi-section' },
    { label: 'Open HP calculators', tab: 'hp' },
  ],
  keywords: 'running job experienced pressure test kickout pop-off flush screenout rig up post job',
};

export const RUNNING_JOB_SEASONED: FieldBulletin = {
  id: 'running-job-seasoned',
  section: 'running-job',
  level: 'seasoned',
  topic: 'running-job',
  sectionLabel: 'Running Job',
  title: 'Job Control, Shutdowns, and Review',
  subtitle: 'Kickout and pop-off logic, screen-out response, zipper timing, and the post-job chart',
  readMinutes: 7,
  accent: '#1f2937',
  accentSoft: '#e5e7eb',
  tldr: [
    'Kickouts, pop-offs, and the pressure test share one ceiling: the lowest-rated component, including casing and tree limits.',
    'A screen-out response is stop sand, follow the shutdown, and protect the well from a packed casing.',
    'The post-job review compares rate, pressure, sand, and flush against the design before the next stage.',
  ],
  concepts: [
    'The pressure test proves the system before sand is in the line. The test pressure is at least the maximum expected treating pressure and never above the lowest-rated component. The job procedure sets the exact value.',
    'An electronic kickout shuts pumps down at a set surface pressure. A pop-off opens a relief path. Both are backups, not operating targets. Function-test them before the stage.',
    'If a pop-off is set above the kickout, the kickout should stop the pumps first. If the pop-off opens first, something is wrong with the shutdown or the setting. Stop and check.',
    'Screen-out signs: treating pressure rises while rate falls, sand reaches the perforations and bridges, or the well packs off. Stop sand, follow the SOP, and do not keep pumping into a rising pressure.',
    'On a zipper or simul-frac pad, one well can be pumping while the other is being plugged or perforated. Exclusion zones and radio calls have to cover both wells.',
    'A step-rate or mini-frac, when the procedure calls for one, is a diagnostic pump, not the main stage. Watch the chart and hand the numbers to the treater. Do not reinterpret closure on the fly.',
    'After the job, compare design versus actual sand, fluid, flush, and pressures. A short flush or a missed sand cut is easier to fix before the next stage than after the well is flowed back.',
  ],
  examples: [
    {
      id: 'rj-s-settings',
      title: 'Order of test, kickout, and pop-off',
      scenario:
        'Lowest-rated component is 9,000 psi. The procedure sets the pressure test at 8,400 psi, kickouts at 8,700 psi, and pop-offs at 8,900 psi. Do these settings respect the ceiling?',
      formula: 'Test, kickout, and pop-off must each be ≤ lowest-rated component.',
      steps: [
        { label: 'Step 1 — Compare each setting', detail: '8,400, 8,700, and 8,900 are all below 9,000.' },
        { label: 'Step 2 — Check the order', detail: 'Kickout is below pop-off, so the pumps should shut down before the relief opens, if both are set and working.' },
      ],
      answer: 'Yes. All three are below 9,000 psi, and the kickout is below the pop-off.',
    },
    {
      id: 'rj-s-hydro',
      title: 'Surface pressure versus bottom-hole pressure',
      scenario:
        'Bottom-hole treating pressure is 7,400 psi. Fluid density is 8.60 lb/gal at 8,400 ft TVD. Friction is 1,180 psi. Find hydrostatic head and expected surface treating pressure. Use the app constant 0.05195.',
      formula: 'Hydrostatic = density × TVD × 0.05195. Surface = BHTP − hydrostatic + friction.',
      steps: [
        { label: 'Step 1 — Hydrostatic', detail: '8.60 × 8,400 × 0.05195 = 3,752.868 psi.' },
        { label: 'Step 2 — Surface pressure', detail: '7,400 − 3,752.868 + 1,180 = 4,827.132 psi.' },
      ],
      answer: 'About 3,753 psi hydrostatic; about 4,827 psi surface treating pressure',
    },
    {
      id: 'rj-s-isip',
      title: 'ISIP right after shutdown',
      scenario:
        'Pumps stop at the end of the flush. Surface pressure falls quickly, then levels. The first stable reading after the pumps stop is 2,350 psi. What is that reading called, and what do you do with it?',
      formula: 'ISIP is the surface pressure right after shut-in, after friction has died.',
      steps: [
        { label: 'Step 1 — Name it', detail: 'The 2,350 psi reading is the instantaneous shut-in pressure.' },
        { label: 'Step 2 — Use it', detail: 'Record it. Do not bleed it off just to make the chart look quiet. The treater uses it with hydrostatic head.' },
      ],
      answer: 'ISIP is 2,350 psi; record it and leave the well as the procedure directs',
    },
  ],
  troubleshooting: [
    {
      see: 'Pop-off opens while pumps are still running',
      cause: 'Kickout failed, kickout set too high, or pop-off set too low',
      action: 'Shut down. Do not keep pumping against an open relief. Recheck settings against the procedure.',
    },
    {
      see: 'Offset well pressure jumps during the stage',
      cause: 'Possible frac hit or pressure communication',
      action: 'Tell the treater. Follow the pad procedure for rate, diverter, or shutdown.',
    },
    {
      see: 'Chart shows sand still rising when flush starts',
      cause: 'Late sand cut or a blender lag',
      action: 'Confirm the flush volume with the treater before calling the stage complete.',
    },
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
  calculatorLinks: [
    { label: 'Bottom hole pressure', tab: 'wellbore', toolId: 'wellbore__bottom-hole-pressure-bhp' },
    { label: 'STP predictor', tab: 'wellbore', toolId: 'wellbore__surface-treating-pressure-stp-predictor' },
    { label: 'Frac gradient', tab: 'wellbore', toolId: 'wellbore__frac-gradient-related' },
  ],
  keywords:
    'running job seasoned kickout pop-off screenout isip zipper simul-frac pressure test shutdown review',
  relatedBulletinIds: ['frac-diagnostics-seasoned', 'field-calc-seasoned'],
};
