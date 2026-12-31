import type { FieldBulletin } from '../types';

export const COMPLETIONS_SEASONED: FieldBulletin = {
  id: 'completions-seasoned',
  section: 'completions',
  level: 'seasoned',
  topic: 'completions',
  sectionLabel: 'Completions',
  title: 'Perforating, Completions, and Sand Control',
  subtitle: 'Limited entry, perforation erosion, casing limits, and gravel or frac packs',
  readMinutes: 14,
  accent: '#3f3f46',
  accentSoft: '#f4f4f5',
  presentation: 'manual',
  outcomes: [
    'Calculate perforation friction from the app formula and say how rate changes that friction.',
    'Separate hole erosion from a formation break by rate, pressure, and when the pressure falls.',
    'Decide whether a gravel-pack returns change is a moved crossover, a plugged path, or fluid leaving to the formation.',
  ],
  tldr: [
    'Limited entry uses perforation friction to push fluid into more than one cluster. Weak friction lets the heel clusters take most of the slurry.',
    'Sand wears the perforations. Larger holes lose friction, and later slurry can shift toward the clusters that washed out first.',
    'Casing, tree, and packer limits still cap surface pressure. Gravel-pack and frac-pack tool positions change what the pump operator sees at surface.',
  ],
  concepts: [
    'Plug-and-perf isolates a stage, then perforates several clusters.',
    'Limited entry needs enough perforation friction to split the rate.',
    'Eroded holes lose friction and can steal later slurry.',
    'Casing, tree, and packer limits still cap the job.',
    'Squeeze, circulate, and reverse send fluid to different places.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'Casing and tree limits',
      body: 'Do not exceed the casing, tree, or packer limits on the job procedure. A surface gauge below the iron rating can still be above a casing limit.',
    },
    {
      tone: 'amber',
      title: 'Confirm the tool position before the rate changes',
      body: 'Squeeze, circulate, and reverse change where the fluid goes. Confirm the position before changing rate. Do not reverse without the returns path the procedure requires.',
    },
  ],
  sections: [
    {
      id: 'cp-seasoned-plug',
      heading: 'Plug-and-perf and cluster efficiency',
      blocks: [
        {
          type: 'p',
          text: 'Plug-and-perf isolates a stage with a plug, then perforates several clusters. Cluster efficiency means how many of those clusters actually take fluid and sand. Fiber and production logs often show that some clusters take little. The pump chart shows one treating pressure for the whole stage. It does not show which cluster took the slurry.',
        },
        {
          type: 'p',
          text: 'If every cluster takes the same share, rate per cluster is total rate divided by cluster count. A stage at 84 BPM with 6 clusters is 14 BPM per cluster only if all 6 are open. If only 3 clusters take fluid, those 3 see about 28 BPM each. Friction and erosion rise on the holes that are actually open.',
        },
        {
          type: 'table',
          table: {
            caption: 'Rate per open cluster at 84 BPM',
            headers: ['Open clusters', 'Rate per open cluster, BPM'],
            rows: [
              ['6', '14'],
              ['4', '21'],
              ['3', '28'],
              ['2', '42'],
            ],
          },
        },
        {
          type: 'p',
          text: 'A seasoned hand does not declare cluster efficiency from the treating chart alone. A pressure drop can be erosion, a new cluster opening, or a fluid change. The completion design and the logs, when they exist, are what show which clusters took fluid.',
        },
      ],
    },
    {
      id: 'cp-seasoned-limited',
      heading: 'Limited entry and perforation friction',
      blocks: [
        {
          type: 'p',
          text: 'Limited entry leaves fewer or smaller holes so the pressure drop across the perforations is high enough to force fluid into the harder clusters. The design rate and hole count come from the completion design, not from a rule of thumb on the deck. If friction is too low, most of the slurry enters the heel clusters.',
        },
        { type: 'figure', figure: 'comp-perf-friction' },
        {
          type: 'p',
          text: 'The chart uses f_perf 0.090. At 70 BPM, perforation friction is 441 psi. At 35 BPM the same coefficient gives 110 psi, because friction falls with the square of rate. Cutting the rate in half cuts this friction term to one-fourth.',
        },
        {
          type: 'formula',
          expression: 'Perforation friction = f_perf × BPM²',
          variables: [
            { symbol: 'f_perf', meaning: 'Perforation friction coefficient from the design or the Wellbore card' },
            { symbol: 'BPM', meaning: 'Stage rate in barrels per minute' },
          ],
        },
        {
          type: 'table',
          table: {
            caption: 'Perforation friction at f_perf 0.090',
            headers: ['Rate, BPM', 'Rate squared', 'Friction, psi'],
            rows: [
              ['35', '1,225', '110'],
              ['50', '2,500', '225'],
              ['70', '4,900', '441'],
              ['84', '7,056', '635'],
            ],
          },
        },
        {
          type: 'p',
          text: 'If the design depends on limited entry and the treating pressure shows almost no perforation friction, the holes may already be larger than designed, or fewer holes may be open than the ticket says. Call that to the treater. Do not raise rate just to create friction after sand has already started, unless the procedure says to.',
        },
      ],
    },
    {
      id: 'cp-seasoned-erosion',
      heading: 'Perforation erosion during the sand ramp',
      blocks: [
        {
          type: 'p',
          text: 'Perforations erode as sand passes. A larger hole loses friction, and later slurry can move toward the clusters that washed out first. Heel clusters often erode first because they see sand first and for longer. A late-stage pressure drop with steady rate can mean holes have washed out and slurry is no longer split evenly.',
        },
        {
          type: 'p',
          text: 'The ticket coefficient does not update itself when holes erode. The Wellbore card still uses the coefficient that was entered. If treating pressure falls during the sand ramp while rate holds, the real friction may be lower than the card. Tell the treater. Do not assume the well is breaking down in a useful way.',
        },
        {
          type: 'p',
          text: 'Erosion and a formation break can look alike: both can drop treating pressure. Separate them by timing and by rate. A gradual fall through the sand ramp, with rate held, fits erosion better than a sudden break at the start of the pad. A sudden fall with rate held, before much sand has passed, fits a formation or cluster change better. Neither reading is a redesign by itself. The decision is to record the timing and call the treater.',
        },
      ],
    },
    {
      id: 'cp-seasoned-limits',
      heading: 'Casing, tree, and packer limits',
      blocks: [
        {
          type: 'p',
          text: 'Casing burst, collapse, and the tree rating are load cases, not suggestions. Surface treating pressure plus hydrostatic differences can load the casing even when the wellhead gauge looks acceptable. The job procedure names the limits. The ceiling is the lowest of the listed limits, or lower if the procedure says so.',
        },
        {
          type: 'p',
          text: 'In the worked example, casing is 8,200 psi, the tree is 10,000 psi, and the treating iron is 9,500 psi. The ceiling is 8,200 psi. A test, a kickout, or a pop-off above 8,200 psi would be above the casing limit even if the iron could hold it.',
        },
        {
          type: 'table',
          table: {
            caption: 'Example limits and the ceiling they produce',
            headers: ['Component', 'Limit, psi'],
            rows: [
              ['Casing', '8,200'],
              ['Treating iron', '9,500'],
              ['Tree', '10,000'],
              ['Ceiling', '8,200'],
            ],
          },
        },
        {
          type: 'p',
          text: 'A packer or a liner top can be the lowest limit even when casing and tree ratings are higher. If the procedure lists a packer limit, include it in the comparison. Do not leave a limit out because it was not on the last well.',
        },
      ],
    },
    {
      id: 'cp-seasoned-pack',
      heading: 'Gravel packs and frac packs',
      blocks: [
        {
          type: 'p',
          text: 'A gravel pack places sized gravel around a screen to hold formation sand. A frac pack combines a short fracture with a gravel pack. The crossover tool has squeeze, circulate, and reverse positions. The pump operator sees returns, circulating pressure, and whether the annulus is taking fluid.',
        },
        {
          type: 'p',
          text: 'In squeeze, fluid goes into the formation and returns stop or slow. In circulate, fluid goes down the work string and back up the annulus. In reverse, fluid goes down the annulus and up the work string to clean leftover slurry. Exact tool movements belong to the tool hand and the procedure. The pump operator confirms the position before changing rate.',
        },
        {
          type: 'table',
          table: {
            caption: 'What the pump operator expects in each tool position',
            headers: ['Position', 'Where fluid goes', 'What returns should do'],
            rows: [
              ['Squeeze', 'Into the formation', 'Returns stop or slow'],
              ['Circulate', 'Down the work string, up the annulus', 'Returns come back'],
              ['Reverse', 'Down the annulus, up the work string', 'Returns come up the work string'],
            ],
          },
        },
        {
          type: 'p',
          text: 'If returns stop while the tool is supposed to be circulating, the crossover may have moved, the path may be plugged, or fluid may be leaving to the formation. Stop and have the tool hand confirm the crossover before any more fluid is pumped.',
        },
      ],
    },
    {
      id: 'cp-seasoned-openhole',
      heading: 'Open-hole packs and hydrostatic overbalance',
      blocks: [
        {
          type: 'p',
          text: 'Open-hole gravel packs need the filter cake and hydrostatic overbalance kept in place. A sudden pressure surge or swab while moving the work string can drop that overbalance. Watch annulus pressure when the procedure says the hole is open.',
        },
        {
          type: 'p',
          text: 'If annulus pressure drops while pipe is moving, stop moving pipe and follow the gravel-pack procedure. Protect the filter cake. Do not speed up the pipe movement to finish the trip. A lost cake can turn a pack into a lost-circulation job.',
        },
        {
          type: 'p',
          text: 'Hydrostatic overbalance is a density and height calculation, using the same 0.05195 constant as the wellbore handbook. If the fluid density in the hole is not the density the procedure assumed, the overbalance is not the planned overbalance. Write the measured density before the pack starts.',
        },
      ],
    },
    {
      id: 'cp-seasoned-watch',
      heading: 'Look-alike chart signs during a completion stage',
      blocks: [
        {
          type: 'table',
          table: {
            caption: 'Pressure and returns signs that look alike',
            headers: ['What you see', 'Possible causes', 'First decision'],
            rows: [
              ['Pressure falls during sand, rate holds', 'Hole erosion, a cluster opening, or better friction reduction', 'Tell the treater. Do not call it a useful breakdown'],
              ['Pressure falls suddenly before sand', 'Formation break or a cluster opening', 'Hold rate and call the treater'],
              ['Returns stop in circulate', 'Wrong tool position, a plug, or fluid leaving to the formation', 'Stop and confirm tool position'],
              ['Annulus pressure drops while moving pipe', 'Swab or lost overbalance', 'Stop moving pipe and follow the pack procedure'],
              ['Surface pressure near the casing limit', 'Rate, friction, or a restriction', 'Hold the ceiling. Do not finish the volume above it'],
            ],
          },
        },
        {
          type: 'p',
          text: 'The first decision protects the well and the people. The cause can be named after the rate is safe and the tool position is known. A chart note that says only “pressure fell” is not enough for the next stage.',
        },
      ],
    },
    {
      id: 'cp-seasoned-review',
      heading: 'Review the completion before the next stage',
      blocks: [
        {
          type: 'p',
          text: 'After the stage, write the cluster count, the rate, the maximum pressure, and any pressure fall during the sand ramp. Note whether limited entry was part of the design. If holes eroded, the next stage on a similar completion may need a different rate or a different hole plan. That decision belongs to the completion design, not to a deck guess.',
        },
        {
          type: 'p',
          text: 'For a gravel pack or frac pack, write the tool positions, the returns, and any annulus-pressure drop. A pack that lost returns and kept pumping is not a clean pack, even if the gravel volume was placed.',
        },
        {
          type: 'p',
          text: 'Keep the casing and tree limits with the stage record. A stage that stayed under the iron rating and crossed the casing limit is not a successful stage. Write the ceiling that was actually used.',
        },
        {
          type: 'list',
          items: [
            'Confirm the ceiling includes casing, tree, packer, and iron.',
            'Confirm tool position before a gravel-pack rate change.',
            'Record a pressure fall during the sand ramp, with the time.',
            'Stop pipe movement if open-hole annulus pressure drops.',
          ],
        },
      ],
    },
    {
      id: 'cp-seasoned-handoff',
      heading: 'What the next stage needs from this one',
      blocks: [
        {
          type: 'p',
          text: 'The next plug-and-perf stage needs the plug depth, the cluster depths, the hole count, and whether the previous stage screened out or eroded. A stage that lost limited-entry friction late may have left the heel clusters washed out. Say that on the handoff. The next design cannot see erosion from a chart that only lists total sand.',
        },
        {
          type: 'p',
          text: 'If a cluster was skipped or a gun misfired, write that before the stage is called complete. Pumping the design volume through fewer holes changes rate per hole and erosion. The treater needs the actual hole count, not the planned hole count.',
        },
        {
          type: 'p',
          text: 'On a gravel pack, the handoff includes the tool positions used, the volumes reversed, and whether returns stayed matched to the position. A reverse that was started without the returns path ready is a note, even if the pack later finished.',
        },
        {
          type: 'p',
          text: 'Write the fluid density used for any overbalance check. If the density was assumed, mark it assumed. The next open-hole trip depends on that number. An unmarked assumption becomes a false measurement by the next shift. If the measured density and the planned density disagree, stop and reset the overbalance before the pack continues. Do not keep circulating on the planned density after the measurement disagrees. Write the measured density and the new overbalance on the pack record before circulation resumes. Tell the tool hand the same numbers.',
        },
      ],
    },
    {
      id: 'cp-seasoned-handbook-limits',
      heading: 'Limits of this handbook',
      blocks: [
        {
          type: 'p',
          text: 'This handbook gives the perforation-friction formula, the cluster-rate split, the pressure ceiling, and the tool-position checks. It does not set hole count, gravel size, or pack design. Those come from the completion design and the procedure.',
        },
        {
          type: 'p',
          text: 'If the chart, the tool hand, and the procedure disagree, stop and get the disagreement resolved before more fluid is pumped. A completion pumped against an unresolved tool position is not a finished job.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'cp-s-perf',
      title: 'Perforation friction from the app formula',
      scenario: 'f_perf is 0.090 and the stage rate is 70 BPM. Find perforation friction, and say what happens to that friction if the rate is later cut to 35 BPM.',
      formula: 'Perf friction = f_perf × rate².',
      steps: [
        { label: 'At 70 BPM', detail: '70² = 4,900. Then 0.090 × 4,900 = 441 psi.' },
        { label: 'At 35 BPM', detail: '35² = 1,225. Then 0.090 × 1,225 = 110.25 psi.' },
        { label: 'Decision', detail: 'Halving the rate cuts this friction term to about one-fourth. Do not expect the same limited-entry split at the lower rate.' },
      ],
      answer: '441 psi at 70 BPM, and about 110 psi at 35 BPM. The lower rate weakens limited entry.',
    },
    {
      id: 'cp-s-rate-share',
      title: 'Rate per cluster if every cluster takes fluid',
      scenario: 'A stage has 6 clusters and the pump rate is 84 BPM. If every cluster takes the same share, what is the rate per cluster? What changes if only 3 clusters are open?',
      formula: 'Rate per cluster = total rate ÷ open cluster count.',
      steps: [
        { label: 'All 6 open', detail: '84 ÷ 6 = 14 BPM per cluster.' },
        { label: 'Only 3 open', detail: '84 ÷ 3 = 28 BPM per cluster.' },
        { label: 'Decision', detail: 'If logs or the pressure response show only 3 clusters open, treat those holes as seeing about 28 BPM. Do not assume the 14 BPM split.' },
      ],
      answer: '14 BPM per cluster if all 6 take fluid. About 28 BPM each if only 3 are open.',
    },
    {
      id: 'cp-s-casing',
      title: 'Surface pressure ceiling from the casing limit',
      scenario: 'The procedure lists a casing burst limit of 8,200 psi at surface equivalent, a tree rating of 10,000 psi, and treating iron rated 9,500 psi. What is the surface-pressure ceiling, and what is the decision if treating pressure reaches 8,200 psi?',
      formula: 'Ceiling = the lowest of the listed limits.',
      steps: [
        { label: 'Compare', detail: '8,200 is lower than 10,000 and 9,500.' },
        { label: 'Decision', detail: 'Hold 8,200 psi, or a lower procedure limit. Do not finish the volume above the casing limit.' },
      ],
      answer: '8,200 psi is the ceiling. Hold that limit even if the volume is unfinished.',
    },
    {
      id: 'cp-s-returns',
      title: 'Returns stop during a gravel-pack circulate',
      scenario: 'The tool hand says the crossover is in circulate. Returns up the annulus stop, and circulating pressure rises. What is the decision?',
      formula: 'In circulate, returns should come back up the annulus.',
      steps: [
        { label: 'Compare with the position', detail: 'Stopped returns do not match circulate.' },
        { label: 'Decision', detail: 'Stop pumping and confirm tool position with the tool hand. Do not keep pumping blind. The cause may be a moved tool, a plug, or fluid leaving to the formation.' },
      ],
      answer: 'Stop and confirm tool position. Do not keep pumping with no returns.',
    },
  ],
  troubleshooting: [
    {
      see: 'Treating pressure falls gradually through the sand ramp while rate holds',
      cause: 'Perforations eroding, so friction is falling',
      action: 'Tell the treater and record the time. A falling gauge is not proof of a useful breakdown.',
    },
    {
      see: 'Treating pressure falls suddenly before much sand has passed, rate holds',
      cause: 'A cluster opening or a formation break, more than late erosion',
      action: 'Hold rate and call the treater. Do not add sand to chase the lower pressure.',
    },
    {
      see: 'Annulus returns stop during a planned circulate',
      cause: 'Tool moved out of circulate, a plug, or fluid going to the formation',
      action: 'Stop the pumps and check the crossover with the tool hand before any more fluid goes away.',
    },
    {
      see: 'Open-hole annulus pressure falls during a pipe move',
      cause: 'Swab or loss of hydrostatic overbalance',
      action: 'Stop the trip and follow the gravel-pack procedure so the filter cake stays in place.',
    },
    {
      see: 'Surface pressure reaches the casing limit while iron is still below its rating',
      cause: 'The casing, not the iron, is the ceiling',
      action: 'Hold the casing limit. Do not continue because the iron rating is higher.',
    },
  ],
  selfCheck: [
    {
      question: 'f_perf is 0.090 and rate is 70 BPM. What perforation friction does the app formula give?',
      answer: '441 psi.',
    },
    {
      question: '84 BPM through 6 equal clusters. What rate does each cluster see?',
      answer: '14 BPM.',
    },
    {
      question: 'Casing 8,200 psi, iron 9,500 psi, tree 10,000 psi. What is the ceiling?',
      answer: '8,200 psi.',
    },
    {
      question: 'Pressure falls gradually during the sand ramp and rate holds. What do you do?',
      answer: 'Tell the treater. The holes may be washing out, and the fall is not a useful breakdown.',
    },
    {
      question: 'Returns stop while the tool should be circulating. What is the decision?',
      answer: 'Stop the job and verify the crossover position before pumping resumes.',
    },
    {
      question: 'Annulus pressure drops while moving pipe on an open-hole pack. What do you do?',
      answer: 'Stop the trip and follow the open-hole pack procedure.',
    },
  ],
  calculatorLinks: [
    { label: 'Open Wellbore calculators', tab: 'wellbore' },
    { label: 'Hydrostatic pressure', tab: 'wellbore' },
    { label: 'Open HP calculators', tab: 'hp' },
  ],
  keywords: 'completions seasoned limited entry plug and perf perforation erosion casing gravel pack frac pack',
  relatedBulletinIds: ['frac-diagnostics-seasoned', 'proppants-seasoned', 'wellbore'],
};
