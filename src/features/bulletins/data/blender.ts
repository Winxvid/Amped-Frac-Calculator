import type { FieldBulletin } from '../types';

export const BLENDER_BULLETIN: FieldBulletin = {
  id: 'blender',
  section: 'blender',
  level: 'experienced',
  topic: 'blender',
  sectionLabel: 'Blender',
  title: 'Blender Ops, Timed Bucket Tests & Suction Management',
  subtitle: 'Bucket-test math, actual vs target rate, suction pressure, and tub checks',
  readMinutes: 15,
  accent: '#5b21b6',
  accentSoft: '#ede9fe',
  presentation: 'manual',
  outcomes: [
    'Calculate the stopwatch time a catch should take at the current clean rate and setpoint.',
    'Read the new efficiency from a timed catch and repeat the catch after the change.',
    'Recognize a starving blender before the high-pressure pumps lose prime.',
  ],
  tldr: [
    'Estimated bucket time in seconds is 60 times gallons filled, divided by clean BPM times 0.042 times GPT.',
    'New efficiency equals current efficiency times estimated time divided by actual time. A fast bucket means the pump is over-delivering.',
    'Keep suction pressure healthy. A starving blender cavitates, loses rate, and sends air to the frac pumps.',
  ],
  concepts: [
    'A timed catch checks the additive pump against the setpoint.',
    'Target GPM follows clean rate, the GPT setpoint, and efficiency.',
    'Percent error compares estimated fill time with the stopwatch.',
    'Suction hose count uses the hose-count card rates.',
    'Tub level and slurry density are read together.',
  ],
  safety: [
    {
      tone: 'amber',
      title: 'Catch buckets away from rotating equipment',
      body: 'Keep the catch point clear of augers and drive lines. Use the designated sample port and the PPE on the JSA.',
    },
    {
      tone: 'red',
      title: 'Cavitation damages the pumps',
      body: 'If suction pressure collapses, come down on rate. Running cavitating pumps damages fluid ends and can send a pressure spike when the tub recovers.',
    },
  ],
  sections: [
    {
      id: 'blender-catch',
      heading: 'The catch is a stopwatch check, not a guess',
      blocks: [
        {
          type: 'p',
          text: 'A timed bucket test measures how long the additive pump takes to fill a known volume. The theoretical time comes from the clean rate, the gallons-per-thousand setpoint, and the catch volume. If the stopwatch and the theory disagree, the pump, the setpoint, or the catch is wrong. The meter on the blender is a second opinion, not a substitute for the catch.',
        },
        {
          type: 'formula',
          expression: 'GPM = clean BPM × 0.042 × GPT × (efficiency ÷ 100)',
          variables: [
            { symbol: 'BPM', meaning: 'Clean rate while the catch is taken' },
            { symbol: 'GPT', meaning: 'Gallons of additive per thousand gallons of clean fluid' },
            { symbol: 'efficiency', meaning: 'Pump efficiency as a fraction. The card uses 100 as the baseline, so 100 enters the formula as 1.00' },
          ],
        },
        {
          type: 'p',
          text: 'At efficiency 100, 36 BPM and 2.0 GPT is 36 × 0.042 × 2.0 = 3.024 GPM. One barrel is 42 gallons, so 0.042 is thousands of gallons in one barrel. Keep the clean rate steady during the catch. A rate change in the middle of the stopwatch makes the comparison useless.',
        },
        { type: 'figure', figure: 'bucket-fill-time' },
        {
          type: 'p',
          text: 'The chart is a 5.00 gallon catch at 1.00 GPT. Fill time falls as clean rate rises, because the additive pump is supposed to speed up with the job. At 40 BPM the calculated time is 178.6 seconds. Use the chart to see the shape. Use the formula for the catch in front of you.',
        },
      ],
    },
    {
      id: 'blender-time',
      heading: 'Turn the target rate into seconds',
      blocks: [
        {
          type: 'formula',
          expression: 'Seconds = 60 × gallons ÷ target GPM',
          variables: [
            { symbol: 'gallons', meaning: 'Volume you intend to catch' },
            { symbol: 'target GPM', meaning: 'Additive rate the setpoint requires' },
          ],
        },
        {
          type: 'p',
          text: 'Work one catch all the way through. Clean rate is 32 BPM, the setpoint is 1.25 GPT, and the catch is 4.00 gallons. Target GPM is 32 × 0.042 × 1.25 = 1.68. Time is 60 × 4.00 ÷ 1.68 = 142.9 seconds. Write 142.9 on the ticket before you start the watch. A time remembered from the last stage is not this stage’s target.',
        },
        {
          type: 'list',
          items: [
            'Use a clean, marked vessel. A short catch reads as a fast pump.',
            'Start the watch when the stream hits the mark, not when the valve cracks.',
            'Stop the watch at the same mark you used for the volume.',
            'Record clean rate, setpoint, efficiency, volume, and seconds.',
          ],
        },
      ],
    },
    {
      id: 'blender-adjust',
      heading: 'Read the new efficiency from the two times',
      blocks: [
        {
          type: 'p',
          text: 'Percent error is the time ratio minus 1, times 100. A positive error means the bucket filled faster than estimated, so the pump delivered more than the theoretical rate. The bucket-test card then multiplies current efficiency by estimated seconds and divides by actual seconds. Estimated time on that card does not include the efficiency entry. Efficiency is applied on the configuration card, where 100 is the baseline.',
        },
        {
          type: 'formula',
          expression: 'New efficiency = current efficiency × estimated seconds ÷ actual seconds',
          variables: [
            { symbol: 'estimated seconds', meaning: 'Time from gallons, clean rate, and GPT' },
            { symbol: 'actual seconds', meaning: 'Stopwatch time for the same volume' },
            { symbol: 'current efficiency', meaning: 'The efficiency entered on the configuration card' },
          ],
        },
        {
          type: 'p',
          text: 'If the 142.9 second catch finishes in 136 seconds and current efficiency is 100, new efficiency is 100 × 142.9 ÷ 136 = 105.1. The catch was fast, so the card raises the efficiency number. Enter the value the card returns. Do not invert the ratio from memory. Then take a second catch at the same rate and setpoint. If the second catch is still off, the setpoint, the meter, or the pump calibration is still wrong.',
        },
        {
          type: 'callout',
          tone: 'amber',
          title: 'Use the card, then repeat the catch',
          body: 'Open the bucket-test calculator and enter the same rate, setpoint, volume, and times. Use the new efficiency the card returns. One catch is not a calibration.',
        },
      ],
    },
    {
      id: 'blender-suction',
      heading: 'Suction keeps the blender and the pumps full',
      blocks: [
        {
          type: 'p',
          text: 'The blender sits between the tanks and the frac pumps. Low suction pressure, a collapsed hose, or a low tub will cavitate the blender and then the high-pressure pumps. Size suction for the hose-count rates: 10 BPM on 4 inch hose, 22 BPM on 6 inch hose, and 40 BPM on 8 inch hose. Derate 15 to 20 percent on long or low-head runs. The card uses 18 percent when that toggle is on.',
        },
        {
          type: 'p',
          text: 'On the blender trailer, name engine/hydraulics, discharge motor and clutch, cab/controls, tub, sand screws, sand hopper, suction manifold, and discharge manifold. Those callouts are the side view of the unit that feeds the frac pumps.',
        },
        { type: 'figure', figure: 'blender-trailer' },
        { type: 'figure', figure: 'hose-velocity' },
        {
          type: 'p',
          text: 'One 4 inch hose at 10 BPM is about 10.7 ft/s. That is the suction rate on the card, not a suggestion to run one hose harder. Discharge rates are higher: 15, 30, and 55 BPM. Count the two sides separately. A job can have enough discharge hose and still starve on suction.',
        },
        {
          type: 'p',
          text: 'Watch tub level and slurry density together. A falling tub with a steady dirty-rate demand usually means suction is not keeping up. A density drop with sand screws at speed is a sand or meter problem, not a reason to open the suction valve farther and hope. Restore the side that is short.',
        },
      ],
    },
    {
      id: 'blender-tub',
      heading: 'The tub is the buffer between clean and dirty',
      blocks: [
        {
          type: 'p',
          text: 'The tub holds mixed fluid so the discharge pump can feed the high-pressure pumps without pulling air. If clean rate falls behind dirty rate, the tub drops. If the agitator pulls a vortex, air goes into the slurry and boost falls. If sand piles on the bottom, the next pickup can send a slug to the pumps.',
        },
        {
          type: 'p',
          text: 'Call the blender operator when the tub is low, aerated, or packed. Do not add water with a hose unless that is the assigned recovery. An unplanned water add changes density, flush volume, and the chemical concentration the well receives.',
        },
        {
          type: 'table',
          table: {
            caption: 'Tub and suction checks during the stage',
            headers: ['Observation', 'What it usually means'],
            rows: [
              ['Tub falling, suction pressure low', 'Clean side is not keeping up'],
              ['Tub full, boost falling', 'Discharge cavitation, air, or a dump path'],
              ['Vortex in the tub', 'Agitator too fast or tub too low'],
              ['Sand visible on the tub bottom', 'Agitator too slow or sand rate too high for the fluid'],
            ],
          },
        },
      ],
    },
    {
      id: 'blender-derate',
      heading: 'Recount suction when the run is long or the tank is low',
      blocks: [
        {
          type: 'p',
          text: 'A 70 BPM clean rate on 6 inch suction needs 70 ÷ 22 = 3.18, so 4 hoses, when the card rates are in force. If the run is long and the tank head is low, turn the derate on. Six-inch suction then carries 22 × 0.82 = 18.04 BPM. The same 70 BPM needs 70 ÷ 18.04 = 3.88, so 4 hoses still cover it, with less spare. At 80 BPM the derated count is 80 ÷ 18.04 = 4.43, so 5 hoses. The water count would have said 4. That missing hose is how a blender starves on a long suction.',
        },
        {
          type: 'p',
          text: 'Thick gel and high-vapor-pressure fluid need the same caution. If the hose starts to flatten after the fluid changes, the water hose count is no longer enough. Add hose or drop rate. Do not wait for the high-pressure pumps to knock before the suction side is corrected.',
        },
        {
          type: 'p',
          text: 'Discharge count uses slurry rate, not clean rate. Sand raises slurry rate above clean rate. A discharge count made at the clean rate can be short once the sand starts. Recheck the dirty side when the ramp steepens, and keep slurry moving fast enough that sand does not settle in a large hose.',
        },
      ],
    },
    {
      id: 'blender-meter',
      heading: 'Use the meter and the catch as two witnesses',
      blocks: [
        {
          type: 'p',
          text: 'The blender meter shows what the instrument believes the additive pump is doing. The catch shows what actually left the hose in a measured time. When the two agree and both match the setpoint, the additive is on rate. When they disagree, do not average them. Find which witness is wrong.',
        },
        {
          type: 'p',
          text: 'A meter that reads high while the catch is on time is often air, a wrong K-factor, or a meter ranged for a different rate. A catch that is fast while the meter matches the setpoint can mean the catch volume was short or the watch started late. Repeat the catch with a clean vessel before the efficiency is changed.',
        },
        {
          type: 'p',
          text: 'Clean rate has to be the rate during the catch, not the rate planned for later in the stage. If the pumps step from 32 BPM to 40 BPM while the bucket is filling, the target time no longer matches the fluid that passed the blender. Hold rate, or throw the catch out and start again.',
        },
        {
          type: 'table',
          table: {
            caption: 'Catch and meter disagree',
            headers: ['Catch', 'Meter', 'First check'],
            rows: [
              ['On time', 'High or jumping', 'Air, K-factor, meter range'],
              ['Fast', 'Matches setpoint', 'Catch volume and watch timing'],
              ['Fast', 'Also high', 'Efficiency, setpoint, pump calibration'],
              ['Slow', 'Also low', 'Empty tank, dry suction, wrong GPT'],
            ],
          },
        },
      ],
    },
    {
      id: 'blender-record',
      heading: 'Write the catch so the next hand can repeat it',
      blocks: [
        {
          type: 'p',
          text: 'A bucket test that lives only in one person’s head cannot be checked. Record the chemical, the setpoint, the clean rate, the efficiency, the catch volume, the estimated seconds, and the actual seconds. Note whether the catch was repeated after a change. If the stage is later reviewed, those numbers show whether the additive was on rate.',
        },
        {
          type: 'p',
          text: 'Repeat the catch after a tote swap, a setpoint change, or an efficiency change. A pump that was honest on the first tote can run rich or lean on the next tote if viscosity or suction changes. The second catch is the proof.',
        },
        {
          type: 'p',
          text: 'Company procedure controls who takes the catch, which chemicals are bucket-tested, and what error is accepted. This handbook gives the arithmetic and the checks. The job procedure decides when a miss stops the stage.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'bl-bucket-time',
      title: 'Estimated bucket-test time',
      scenario: 'Friction reducer is set at 1.25 GPT. You will fill 4.00 gal at 32 BPM clean. How long should the bucket take?',
      formula: 'Time (sec) = 60 × gallons ÷ (BPM × 0.042 × GPT)',
      steps: [
        { label: 'Target GPM', detail: '32 × 0.042 × 1.25 = 1.68 GPM.' },
        { label: 'Seconds', detail: '60 × 4.00 ÷ 1.68 = 142.857 seconds.' },
      ],
      answer: '142.9 seconds estimated fill time',
    },
    {
      id: 'bl-error-fa',
      title: 'Percent error and new efficiency on a fast catch',
      scenario: 'Estimated time was 142.9 sec and the bucket actually filled in 136 sec. Current efficiency is 100. Find the percent error and the new efficiency.',
      formula: '% Error = (Estimated ÷ Actual − 1) × 100. New efficiency = current efficiency × estimated ÷ actual.',
      steps: [
        { label: 'Time ratio', detail: '142.9 ÷ 136 = 1.0507.' },
        { label: 'Percent error', detail: '(1.0507 − 1) × 100 = 5.1 percent.' },
        { label: 'New efficiency', detail: '100 × 142.9 ÷ 136 = 105.1.' },
      ],
      answer: 'About 5.1 percent fast; new efficiency 105.1',
    },
    {
      id: 'bl-rate-check',
      title: 'Actual versus target chemical rate from a stopwatch',
      scenario: 'You catch 2.50 gal in 48.0 sec. Clean rate is 45 BPM and the setpoint is 1.40 GPT. Compare actual GPM with target GPM.',
      formula: 'Actual GPM = gallons × 60 ÷ seconds. Target GPM = BPM × 0.042 × GPT.',
      steps: [
        { label: 'Actual GPM', detail: '2.50 × 60 ÷ 48.0 = 3.125 GPM.' },
        { label: 'Target GPM', detail: '45 × 0.042 × 1.40 = 2.646 GPM.' },
        { label: 'Compare', detail: 'The catch is faster than the target, so the pump is delivering high.' },
      ],
      answer: 'Actual 3.125 GPM versus target 2.646 GPM',
    },
    {
      id: 'bl-suction-count',
      title: 'Suction hoses for a 70 BPM clean rate',
      scenario: 'Clean rate will be 70 BPM. Suction is on 6 inch hose at 22 BPM. How many 6 inch suction hoses?',
      formula: 'Hose count = rate ÷ BPM per hose, rounded up',
      steps: [
        { label: 'Divide', detail: '70 ÷ 22 = 3.18.' },
        { label: 'Round up', detail: 'Use 4 hoses.' },
      ],
      answer: '4 × 6 inch suction hoses',
    },
  ],
  troubleshooting: [
    {
      see: 'Bucket fills much faster than estimated',
      cause: 'Fine adjust high, wrong GPT entered, or the catch volume is short',
      action: 'Repeat the test with a clean catch, then enter the new efficiency from the calculator card.',
    },
    {
      see: 'Suction pressure falling and tub level dropping',
      cause: 'Not enough suction hoses, a pinched hose, low tank level, or a restriction',
      action: 'Reduce rate if needed, add suction capacity, and restore tub level before the pumps cavitate.',
    },
    {
      see: 'Discharge manifold pressure low while pumps are at rate',
      cause: 'Blender not keeping up, air in the dirty line, or a dump valve cracked open',
      action: 'Check tub, blender boost, and dirty-side lineup. Do not let the frac pumps pull a vacuum.',
    },
    {
      see: 'Densometer and tub look fine but dirty rate is noisy',
      cause: 'Cavitation, sand slugging, or a failing rate meter',
      action: 'Compare clean, dirty, and auger delivery. Steady screws with a jumping dirty meter is a meter or air problem.',
    },
  ],
  selfCheck: [
    {
      question: 'What is the estimated fill time for 4.00 gal at 32 BPM and 1.25 GPT?',
      answer: '142.9 seconds.',
    },
    {
      question: 'A catch finishes faster than the estimated time. What does that say about the pump?',
      answer: 'The pump is delivering more additive than the setpoint.',
    },
    {
      question: 'Which rate do you use for suction hose count on 6 inch hose?',
      answer: '22 BPM per hose, before any long-run derate.',
    },
    {
      question: 'The tub is falling and suction pressure is low. What is usually short?',
      answer: 'The clean side is not keeping up with the dirty-side demand.',
    },
    {
      question: 'Why must clean rate stay steady during a bucket test?',
      answer: 'The target additive rate follows clean rate. A rate change makes the stopwatch comparison useless.',
    },
    {
      question: 'Where do you confirm a new efficiency after a catch?',
      answer: 'On the bucket-test calculator card, then with a second catch.',
    },
  ],
  calculatorLinks: [
    { label: 'Open Blender calculators', tab: 'blender' },
    { label: 'Bucket Test Time & Adjustments', tab: 'blender', toolId: 'blender__bucket-test-time-adjustments' },
    { label: 'Suction / discharge hose count', tab: 'hp', toolId: 'hp__suction-discharge-hose-count' },
  ],
  keywords: 'blender bucket test efficiency suction discharge cavitation tub density gpm gpt error',
};
