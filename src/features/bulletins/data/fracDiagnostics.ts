import type { FieldBulletin } from '../types';

export const FRAC_DIAGNOSTICS_SEASONED: FieldBulletin = {
  id: 'frac-diagnostics-seasoned',
  section: 'frac-diagnostics',
  level: 'seasoned',
  topic: 'frac-diagnostics',
  sectionLabel: 'Frac Diagnostics',
  title: 'Fracture Mechanics and Pressure Diagnostics',
  subtitle: 'Closure, net pressure, ISIP, step-down, DFIT, and the decision a chart supports',
  readMinutes: 14,
  accent: '#1e3a5f',
  accentSoft: '#dbeafe',
  presentation: 'manual',
  outcomes: [
    'Calculate hydrostatic head, net pressure, and the app fracture-gradient shortcut from ISIP.',
    'Separate perforation friction from a formation response by how pressure changes with rate.',
    'Decide whether a pressure climb, an ISIP jump, or an offset-well rise is a shutdown, a review, or a pad call.',
  ],
  tldr: [
    'Net pressure is bottom-hole pressure minus closure stress. A steady rise at constant rate usually means the fracture is extending with height contained. A steep rise can mean packing. A flat or falling trend can mean height growth.',
    'Read ISIP only after friction has died. Correct that surface reading for hydrostatic head before you compare stages.',
    'A step-down test separates perforation friction from near-wellbore friction. Treat a DFIT or mini-frac as a diagnostic pump, separate from the main stage.',
  ],
  concepts: [
    'A hydraulic fracture opens against the smallest stress and grows perpendicular to it.',
    'Closure is not breakdown.',
    'Net pressure uses ISIP, hydrostatic head, and closure.',
    'Perforation friction falls with the square of rate.',
    'Do not call closure from the first bend in a falloff.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'A rapid pressure climb is a pressure event',
      body: 'Stay out of the iron. A hit well on the pad can also become live. Follow the pad procedure.',
    },
    {
      tone: 'amber',
      title: 'Do not pick closure from the first pressure drop',
      body: 'Near-wellbore friction and a slow falloff can fake a closure pick. The DFIT interpretation belongs to the person assigned to read it.',
    },
  ],
  sections: [
    {
      id: 'fd-seasoned-stress',
      heading: 'Stress, breakdown, and closure',
      blocks: [
        {
          type: 'p',
          text: 'The rock is squeezed from three directions. A hydraulic fracture opens against the smallest of those stresses and grows in the plane perpendicular to it. On most land wells that means a vertical fracture. The pump chart does not show the stress directions. It shows the pressure needed to open and extend the fracture, plus friction, minus hydrostatic head.',
        },
        {
          type: 'p',
          text: 'Breakdown pressure is the peak when the rock first splits. Closure stress is the pressure where the fracture faces come back together. Those are different numbers, read at different times. Breakdown is a pumping event. Closure is read later, from a shut-in falloff. Do not use a breakdown peak as the closure stress in a net-pressure calculation.',
        },
        {
          type: 'p',
          text: 'Closure in tight rock can take hours. The first bend in a falloff can be near-wellbore friction dying, or a change in leakoff, not closure. The person assigned to read the DFIT makes that pick. A seasoned hand on location records the falloff and does not announce closure from the first bend.',
        },
      ],
    },
    {
      id: 'fd-seasoned-net',
      heading: 'Net pressure from ISIP, density, and closure',
      blocks: [
        {
          type: 'p',
          text: 'ISIP is the surface pressure right after the pumps stop, after friction has died. Bottom-hole pressure at that moment is ISIP plus hydrostatic head. Net pressure is that bottom-hole pressure minus closure stress. Hydrostatic head uses density, true vertical depth, and 0.05195.',
        },
        { type: 'figure', figure: 'diag-net-pressure' },
        {
          type: 'p',
          text: 'The chart holds density at 8.50 lb/gal, depth at 7,900 ft, and closure at 4,650 psi. Hydrostatic head is about 3,488 psi. At 2,180 psi ISIP, net pressure is about 1,018 psi. If ISIP rises and density, depth, and closure stay the same, net pressure rises by the same amount. A higher ISIP is not automatically higher net pressure if the fluid in the hole is lighter.',
        },
        {
          type: 'formula',
          expression: 'Net pressure = ISIP + density × TVD × 0.05195 − closure',
          variables: [
            { symbol: 'ISIP', meaning: 'Instantaneous shut-in pressure at surface, in psi' },
            { symbol: 'density', meaning: 'Fluid density in the well, in pounds per gallon' },
            { symbol: 'TVD', meaning: 'True vertical depth in feet' },
            { symbol: 'closure', meaning: 'Closure stress in psi' },
          ],
        },
        {
          type: 'table',
          table: {
            caption: 'Net pressure at three ISIP values, with 8.50 lb/gal fluid, 7,900 ft, and 4,650 psi closure',
            headers: ['ISIP, psi', 'Hydrostatic, psi', 'Net pressure, psi'],
            rows: [
              ['1,800', '3,488', '638'],
              ['2,180', '3,488', '1,018'],
              ['2,600', '3,488', '1,438'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Net pressure makes width. If net pressure climbs steadily while rate is steady, height is usually contained and the fracture is extending. A steep climb can mean packing or screen-out. Flat or falling net pressure can mean height growth into a lower-stress layer. Those readings are trends, not single points. One ISIP does not prove height growth.',
        },
      ],
    },
    {
      id: 'fd-seasoned-gradient',
      heading: 'The fracture-gradient shortcut and when not to use it',
      blocks: [
        {
          type: 'p',
          text: 'The app fracture-gradient shortcut is ISIP divided by true vertical depth, plus 0.433 psi/ft. That shortcut assumes the well is full of about 8.33 lb/gal fluid. If the well is full of a different density, use the density that is actually in the hole. A shortcut gradient from the wrong density will mis-rank stages.',
        },
        {
          type: 'formula',
          expression: 'Frac gradient ≈ ISIP ÷ TVD + 0.433',
          variables: [
            { symbol: 'ISIP', meaning: 'Surface shut-in pressure in psi' },
            { symbol: 'TVD', meaning: 'True vertical depth in feet' },
            { symbol: '0.433', meaning: 'Approximate freshwater gradient in psi/ft' },
          ],
        },
        {
          type: 'p',
          text: 'For 2,180 psi ISIP at 7,900 ft, the shortcut gives about 0.709 psi/ft. Write the density beside that gradient. If the next stage uses 9.2 lb/gal fluid, do not compare the two gradients as if both wells held fresh water.',
        },
        {
          type: 'p',
          text: 'Compare stages only after correcting for density and for true vertical depth. Two stages with different fluid weights can show different surface shut-in pressures and the same bottom-hole pressure. The seasoned review writes density, TVD, ISIP, and the corrected bottom-hole number together.',
        },
      ],
    },
    {
      id: 'fd-seasoned-stepdown',
      heading: 'Step-down tests and perforation friction',
      blocks: [
        {
          type: 'p',
          text: 'Near-wellbore friction is extra pressure lost getting from the casing into the fracture. It includes perforation friction and tortuosity. A step-down test drops rate in steps and watches how pressure falls. Perforation friction in this app is the coefficient f_perf times rate squared. Tortuosity usually falls more slowly than the square of rate. The treater uses that split.',
        },
        {
          type: 'formula',
          expression: 'Perforation friction = f_perf × BPM²',
          variables: [
            { symbol: 'f_perf', meaning: 'Perforation friction coefficient from the design or the Wellbore card' },
            { symbol: 'BPM', meaning: 'Pump rate in barrels per minute' },
          ],
        },
        {
          type: 'table',
          table: {
            caption: 'Perforation friction at f_perf 0.075 for three rates',
            headers: ['Rate, BPM', 'Rate squared', 'Perforation friction, psi'],
            rows: [
              ['40', '1,600', '120'],
              ['60', '3,600', '270'],
              ['80', '6,400', '480'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Halving the rate from 80 BPM to 40 BPM cuts this perforation term from 480 psi to 120 psi. If the measured pressure drop is much smaller than that square-law drop, tortuosity or the formation is carrying more of the near-wellbore pressure. Do not change the perforation design from one step. Hand the step-down chart to the treater.',
        },
        {
          type: 'p',
          text: 'A step-rate test or a mini-frac is a diagnostic pump, not the main stage. Watch the chart and hand the numbers to the treater. Do not reinterpret closure on the fly, and do not fold a diagnostic pump into the main-stage sand totals.',
        },
      ],
    },
    {
      id: 'fd-seasoned-dfit',
      heading: 'DFIT, mini-frac, and the falloff',
      blocks: [
        {
          type: 'p',
          text: 'A mini-frac or DFIT pumps a small volume, then shuts in and watches the falloff. Instantaneous shut-in pressure is picked after friction dies, not at the last pumping spike. The falloff then carries the information used for closure, leakoff, and sometimes stress. A short shut-in that is cut off to start the main stage can throw that information away.',
        },
        {
          type: 'p',
          text: 'During the falloff, the well stays shut in as the procedure directs. Do not bleed the well to make the chart fall faster. Do not open a valve because the pressure “looks stable” after two minutes if the procedure calls for a longer falloff. Write the shut-in time and the ISIP.',
        },
        {
          type: 'p',
          text: 'If the falloff is interrupted by a leak, a failed gauge, or an offset-well operation, mark the interruption on the chart. A falloff with a gap is not the same as a clean falloff. The interpretation has to know about the gap.',
        },
      ],
    },
    {
      id: 'fd-seasoned-screenout',
      heading: 'Screen-out, packing, and height growth',
      blocks: [
        {
          type: 'p',
          text: 'A screen-out shows as treating pressure climbing fast while rate falls, because sand has bridged in the fracture or at the perforations. Stop the sand and run the shutdown. Do not chase rate. People stay out of the iron. A packed line is not cleared by hammering a pressurized union.',
        },
        {
          type: 'p',
          text: 'Packing can also show as net pressure rising through the stage while rate is steady. That rise can mean the fracture is still extending with contained height, or it can mean sand is bridging. The difference is the speed and the rate response. A slow steady rise with rate held is not the same event as a fast climb with falling rate. The fast climb is the shutdown. The slow rise is a treater call.',
        },
        {
          type: 'p',
          text: 'Height growth shows up when net pressure stops climbing and the fracture breaks into a lower-stress layer. Surface pressure may flatten or fall while rate holds. Do not answer a flattening pressure by adding sand without the treater. Extra sand in a fracture that has grown out of zone does not put the sand back in zone.',
        },
        {
          type: 'table',
          table: {
            caption: 'Look-alike pressure trends and the first decision',
            headers: ['What the chart shows', 'Likely reading', 'First decision'],
            rows: [
              ['Pressure climbs fast, rate falls, sand is on', 'Screen-out or packing', 'Shut down and stop the sand'],
              ['Pressure rises slowly, rate and density steady', 'Extension, packing, or friction', 'Ask the treater before any sand change'],
              ['Pressure flattens or falls, rate steady', 'Possible height growth or a cluster opening', 'Hold the schedule and call the treater'],
              ['ISIP jumps from the previous stage', 'Density, friction, or packing', 'Correct for density before comparing'],
              ['Offset well pressure jumps', 'Possible frac hit', 'Call the treater and follow the pad procedure'],
            ],
          },
        },
      ],
    },
    {
      id: 'fd-seasoned-pad',
      heading: 'Frac hits and offset wells',
      blocks: [
        {
          type: 'p',
          text: 'On a multi-well pad, a frac hit is a pressure jump on an offset well during the stage. Tell the treater. Use the pad plan for rate, diverter, or shutdown. An offset well that takes a hit can become live. The exclusion zone applies to that well too.',
        },
        {
          type: 'p',
          text: 'Record the time of the offset jump and the treating-well rate and pressure at that time. A hit that happens at the start of sand is a different note from a hit that happens during flush. The next stage design uses that timing.',
        },
        {
          type: 'p',
          text: 'Do not shut down the treating well on an offset jump unless the pad procedure says to, and do not ignore the jump because the treating chart looks normal. The decision belongs to the pad procedure and the treater, and the first action is to report it.',
        },
      ],
    },
    {
      id: 'fd-seasoned-review',
      heading: 'What the post-stage diagnostic review needs',
      blocks: [
        {
          type: 'p',
          text: 'After the stage, write ISIP, the time it was read, fluid density, TVD, and the calculated net pressure if closure is known. If closure is not known, write ISIP and density and leave net pressure blank. Do not invent a closure stress to fill the blank.',
        },
        {
          type: 'p',
          text: 'Compare this stage with the previous stage only after the density correction. Note screen-outs, rate losses, and offset hits. A stage that made volume after a pressure climb is not the same as a stage that held pressure on plan.',
        },
        {
          type: 'p',
          text: 'If the DFIT falloff was recorded, keep the full falloff with the stage record. A cropped chart that starts after the interesting bend cannot be reread later. The seasoned hand protects the record even when the interpretation belongs to someone else.',
        },
        {
          type: 'list',
          items: [
            'Record ISIP after friction dies, with the time.',
            'Write density and TVD beside every shut-in comparison.',
            'Do not call closure from the first bend.',
            'Report offset-well pressure jumps immediately.',
          ],
        },
      ],
    },
    {
      id: 'fd-seasoned-density',
      heading: 'A density change can fake an ISIP jump',
      blocks: [
        {
          type: 'p',
          text: 'Suppose the previous stage shut in at 2,180 psi with 8.50 lb/gal fluid, and the next stage shuts in at 1,900 psi with a lighter fluid. The surface drop does not mean the fracture closed at a lower stress. Hydrostatic head fell with the density, so surface ISIP can fall even if bottom-hole pressure stayed the same. Convert both readings to bottom-hole pressure before the comparison.',
        },
        {
          type: 'p',
          text: 'The reverse also happens. A heavier fluid raises hydrostatic head and can lower surface ISIP for the same bottom-hole pressure. If someone compares only the surface numbers, the heavier-fluid stage looks weaker. Write density, TVD, surface ISIP, and bottom-hole pressure on the same line. The decision to change the next stage waits for that corrected comparison.',
        },
        {
          type: 'p',
          text: 'If density was not measured, say so. An assumed 8.40 lb/gal written as if it were measured will mislead the next review. Mark the assumption. The treater can still use the chart, but the net-pressure number stays provisional until the density is known.',
        },
        {
          type: 'p',
          text: 'Gauge error belongs in the same review. Two gauges that disagree by more than the procedure allows are not averaged into one ISIP. Record both readings, name the gauge that the procedure trusts, and get the disagreement resolved before the next stage uses that ISIP.',
        },
      ],
    },
    {
      id: 'fd-seasoned-limits',
      heading: 'Limits on what the chart can decide',
      blocks: [
        {
          type: 'p',
          text: 'The chart supports a decision. It does not replace the treater, the DFIT reader, or the pad procedure. Pressure ratings still cap the well. A diagnostic reading never authorizes treating pressure above the lowest-rated component.',
        },
        {
          type: 'p',
          text: 'This handbook gives the pressure relationships and the first decisions. It does not give a closure pick, a stress profile, or a redesign. If the chart and the design disagree, stop and settle that disagreement before the next stage is pumped the same way.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'fd-s-net',
      title: 'Find net pressure for this shut-in',
      scenario: 'ISIP is 2,180 psi. The well is full of 8.50 lb/gal fluid at 7,900 ft TVD. Closure stress from the DFIT is 4,650 psi. Find hydrostatic head and net pressure, and say whether this single net pressure proves height growth.',
      formula: 'Hydrostatic = density × TVD × 0.05195. Net pressure = ISIP + hydrostatic − closure.',
      steps: [
        { label: 'Hydrostatic', detail: '8.50 × 7,900 × 0.05195 = 3,488.4425 psi.' },
        { label: 'Net pressure', detail: '2,180 + 3,488.4425 − 4,650 = 1,018.4425 psi.' },
        { label: 'Decision', detail: 'Record about 1,018 psi. One net-pressure point does not prove height growth. Compare the trend with rate held steady.' },
      ],
      answer: 'About 3,488 psi hydrostatic and about 1,018 psi net pressure. One point does not prove height growth.',
    },
    {
      id: 'fd-s-gradient',
      title: 'Fracture gradient from ISIP',
      scenario: 'ISIP is 2,180 psi at 7,900 ft TVD. Find fracture gradient with the app shortcut, and say what must be written beside it.',
      formula: 'Frac gradient = ISIP ÷ TVD + 0.433.',
      steps: [
        { label: 'Divide', detail: '2,180 ÷ 7,900 = 0.2759 psi/ft.' },
        { label: 'Add the water gradient', detail: '0.2759 + 0.433 = 0.7089 psi/ft.' },
        { label: 'Decision', detail: 'Write about 0.709 psi/ft and the fluid density. Do not compare it with a stage that used a different density as if both were fresh water.' },
      ],
      answer: 'About 0.709 psi/ft, written with the fluid density',
    },
    {
      id: 'fd-s-stepdown',
      title: 'Perforation friction at two rates',
      scenario: 'The Wellbore friction card uses perforation friction = f_perf × rate². If f_perf is 0.075 and rate drops from 80 BPM to 40 BPM, how does perforation friction change, and what do you do with the step-down chart?',
      formula: 'Perf friction = f_perf × BPM².',
      steps: [
        { label: 'At 80 BPM', detail: '0.075 × 80² = 480 psi.' },
        { label: 'At 40 BPM', detail: '0.075 × 40² = 120 psi.' },
        { label: 'Decision', detail: 'Halving the rate cuts this term to one-fourth. Hand the measured step-down chart to the treater. Do not redesign the perforations from one step.' },
      ],
      answer: '480 psi at 80 BPM and 120 psi at 40 BPM. Hand the chart to the treater.',
    },
    {
      id: 'fd-s-climb',
      title: 'Fast pressure climb with sand on',
      scenario: 'Sand is on, rate falls from 78 BPM to 62 BPM, and treating pressure climbs 900 psi in under a minute. What is the decision?',
      formula: 'A fast pressure climb with falling rate and sand on is a screen-out until proven otherwise.',
      steps: [
        { label: 'Read the chart', detail: 'Rate fell and pressure climbed fast while sand was on.' },
        { label: 'Decision', detail: 'Stop sand and follow the shutdown. Do not chase rate. Keep people off the iron. Call the treater.' },
      ],
      answer: 'Stop sand and shut down. Do not chase rate into the climb.',
    },
  ],
  troubleshooting: [
    {
      see: 'ISIP jumps from one stage to the next, and fluid density also changed',
      cause: 'The surface shut-in changed because the hydrostatic head changed',
      action: 'Correct both stages for density and TVD before comparing. Do not call the jump a packing event yet.',
    },
    {
      see: 'ISIP jumps and density, rate, and flush all match the previous stage',
      cause: 'Near-wellbore friction changed, or the fracture is packing',
      action: 'Hand the chart to the treater before changing the next stage.',
    },
    {
      see: 'Treating pressure climbs fast while rate falls and sand is on',
      cause: 'Screen-out or packing',
      action: 'Cut sand and shut down. Do not chase rate.',
    },
    {
      see: 'Treating pressure rises slowly while rate and density hold',
      cause: 'Fracture extension, gradual packing, or rising friction',
      action: 'Call the treater. Do not add sand or raise rate on a guess.',
    },
    {
      see: 'Offset wellhead pressure rises during the stage',
      cause: 'Frac hit or pressure communication on the pad',
      action: 'Report it. Apply the pad rules for rate, diverter, or shutdown.',
    },
  ],
  selfCheck: [
    {
      question: 'What is net pressure?',
      answer: 'ISIP plus hydrostatic head, minus closure stress.',
    },
    {
      question: 'ISIP 2,180 psi, 8.50 lb/gal, 7,900 ft, closure 4,650 psi. About what net pressure?',
      answer: 'About 1,018 psi.',
    },
    {
      question: 'What fracture gradient does the shortcut give for 2,180 psi at 7,900 ft?',
      answer: 'About 0.709 psi/ft.',
    },
    {
      question: 'f_perf is 0.075. What perforation friction does the app formula give at 80 BPM?',
      answer: '480 psi.',
    },
    {
      question: 'May closure be called from the first bend in a falloff?',
      answer: 'No. The first bend can be friction or leakoff, not closure.',
    },
    {
      question: 'Sand is on, rate falls, and pressure climbs fast. What is the decision?',
      answer: 'Shut the stage down and stop sand. Do not chase rate.',
    },
  ],
  calculatorLinks: [
    { label: 'Hydrostatic pressure', tab: 'wellbore' },
    { label: 'Open Wellbore calculators', tab: 'wellbore' },
    { label: 'Open HP calculators', tab: 'hp' },
  ],
  keywords: 'frac diagnostics seasoned net pressure isip closure dfit step-down screenout frac hit gradient',
  relatedBulletinIds: ['field-calc-seasoned', 'running-job-seasoned', 'wellbore'],
};
