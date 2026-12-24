import type { FieldBulletin } from '../types';

export const IRON_GREEN: FieldBulletin = {
  id: 'iron-green',
  section: 'iron',
  level: 'green',
  topic: 'iron',
  sectionLabel: 'Iron',
  title: 'Treating Iron, Valves, and Manifolds for New Hands',
  subtitle: 'What the iron is, matching wing unions, and staying out of the line of fire',
  readMinutes: 5,
  accent: '#0f4c5c',
  accentSoft: '#cffafe',
  tldr: [
    'Treating iron carries high-pressure fluid from the pumps to the well. Stay out of the line of fire.',
    'Match wing-union size and figure. A 2" 602 or 1002 half can appear to make up with a 1502 and then blow apart.',
    'Never hammer or work on pressured iron. Bleed off and confirm zero pressure before breaking out.',
  ],
  concepts: [
    'Treating iron includes straight joints, swivels, tees, valves, check valves, and the manifold at the wellhead. It is not the same as suction or discharge hose.',
    'A wing union (hammer union) is the common connection. Size and pressure figure are stamped on the nut or sub. Both halves must match.',
    'A plug valve opens and closes the line. A check valve lets flow go one way so the well cannot feed back through a failed line.',
    'Swivel joints let the iron change direction and flex. A leaking swivel comes out of service.',
    'The exclusion zone is the area around live iron. Only essential people enter, and only when the SOP allows it.',
    'Restraints and hobbles keep iron from whipping if a connection fails. If a restraint is missing, say so before the test.',
  ],
  examples: [
    {
      id: 'iron-g-match',
      title: 'Matching a wing union',
      scenario:
        'A 2" line has a 1502 female half on one joint and a 602 male half on the next. Can you hammer them together?',
      formula: 'Both halves must be the same size and the same figure.',
      steps: [
        { label: 'Step 1 — Read the stamps', detail: '1502 and 602 are different figures.' },
        { label: 'Step 2 — Decision', detail: 'Do not make them up. Get matching halves.' },
      ],
      answer: 'No. Mismatched figures can hold for a moment and then separate under pressure.',
    },
    {
      id: 'iron-g-bleed',
      title: 'Before breaking a union',
      scenario: 'The stage is over and a joint needs to come apart. What must be true first?',
      formula: 'Bleed off, confirm zero pressure, then break out.',
      steps: [
        { label: 'Step 1 — Isolate and bleed', detail: 'Close the right valves and open the bleeder. Watch the gauge go to zero.' },
        { label: 'Step 2 — Confirm', detail: 'If pressure will not bleed, stop and call the supervisor. Do not hammer a live union.' },
      ],
      answer: 'Zero pressure, confirmed, before any hammer work',
    },
  ],
  troubleshooting: [
    {
      see: 'A union weeps during the test',
      cause: 'Dirt, a cut seal, a mismatched half, or a loose wing',
      action: 'Bleed off first. Then clean, inspect, and remake with matching halves.',
    },
    {
      see: 'Iron jumping or walking during pumping',
      cause: 'Missing restraint, a long unsupported span, or a surge',
      action: 'Clear the area and tell the supervisor. Do not grab moving iron.',
    },
    {
      see: 'Someone starts hammering a union while the gauge still shows pressure',
      cause: 'The line was not bled, or a check valve trapped pressure',
      action: 'Stop the work. Bleed and confirm zero before anyone swings a hammer.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Mismatched wing unions',
      body: 'Parts of different size or pressure rating, such as 2" 602 or 1002 with 1502, can appear to make up and then come apart under pressure. Never exceed the lowest-rated component in the line.',
    },
    {
      tone: 'red',
      title: 'No hammering on live iron',
      body: 'Do not strike, tighten, or loosen a pressurized union. Serious injuries and fatalities have resulted. Bleed off and confirm zero first.',
    },
    {
      tone: 'amber',
      title: 'Stay out of the line of fire',
      body: 'Follow the company exclusion zone. Do not stand over, walk on, or straddle treating iron.',
    },
  ],
  calculatorLinks: [
    { label: 'Iron rate limit', tab: 'hp', toolId: 'hp__iron-rate-limit-max-pressure' },
    { label: 'Open HP calculators', tab: 'hp' },
  ],
  keywords: 'iron green hat wing union 1502 602 bleed exclusion zone plug valve check valve',
};

export const IRON_EXPERIENCED: FieldBulletin = {
  id: 'iron-experienced',
  section: 'iron',
  level: 'experienced',
  topic: 'iron',
  sectionLabel: 'Iron',
  title: 'Rigging and Inspecting Treating Iron',
  subtitle: 'Rate and pressure selection, check valves, plug valves, and the test sequence',
  readMinutes: 6,
  accent: '#0f4c5c',
  accentSoft: '#cffafe',
  tldr: [
    'Pick iron by rate, pressure, and service. The lowest-rated piece in the line sets the limit.',
    'Put a check valve near the wellhead, with a bleeder between the check and the master valve.',
    'Pressure-test to the company procedure, never above the lowest-rated component.',
  ],
  concepts: [
    'A rule of thumb for steel treating iron is max BPM ≈ 2 × ID × ID. That is about 34 ft/s by the app velocity formula and is meant to limit erosion in abrasive slurry. Company and manufacturer limits govern. This rule does not apply to suction or discharge hoses; hose rates stay at the owner standards.',
    'Standard iron is for ordinary frac service. Sour gas and severe acid service need the marked special-service iron. Do not mix the two.',
    'Long-sweep swivels erode less than sharp cast turns. Grease swivels with a hand gun; a power greaser can blow the seal.',
    'Plug valves need the right adjustment and lubrication for the model. A valve that has never leaked can still be washed out inside.',
    'Check valves belong as close to the wellhead as practical. A bleeder between the check and the master valve lets you relieve trapped pressure.',
    'Remote-operated valves keep people out of the iron during pumping. If a valve must be operated by hand, follow the exclusion zone.',
    'Test with the company procedure. Do not use a generic “working pressure plus 1,000 psi” body test as a job instruction.',
  ],
  referenceTables: [
    {
      caption: 'Rule-of-thumb max rate for steel treating iron (not hoses)',
      headers: ['ID', '2 × ID × ID', 'Velocity at that rate'],
      rows: [
        ['2.0 in', '8 BPM', 'about 34.3 ft/s'],
        ['3.0 in', '18 BPM', 'about 34.3 ft/s'],
        ['4.0 in', '32 BPM', 'about 34.3 ft/s'],
      ],
    },
  ],
  examples: [
    {
      id: 'iron-e-velocity',
      title: 'Velocity at the 2" iron rule of thumb',
      scenario:
        'A 2.0 in ID treating line is planned at 8 BPM. Check velocity with the app iron-velocity formula.',
      formula: 'Max BPM ≈ 2 × ID × ID. Velocity from F.ironVel.',
      steps: [
        { label: 'Step 1 — Rule of thumb', detail: '2 × 2.0 × 2.0 = 8 BPM.' },
        { label: 'Step 2 — Velocity', detail: 'F.ironVel(8, 2.0) = 34.31 ft/s.' },
      ],
      answer: '8 BPM on 2.0 in iron is about 34.3 ft/s',
    },
    {
      id: 'iron-e-lines',
      title: 'Lines needed for 28 BPM',
      scenario:
        'Treating iron ID is 2.60 in. Rate is 28 BPM. How many lines if each line is limited to 2 × ID × ID?',
      formula: 'BPM per line = 2 × ID × ID. Lines = ceil(rate ÷ BPM per line).',
      steps: [
        { label: 'Step 1 — Per line', detail: '2 × 2.60 × 2.60 = 13.52 BPM.' },
        { label: 'Step 2 — Count', detail: '28 ÷ 13.52 = 2.07, so 3 lines.' },
      ],
      answer: '3 treating lines',
    },
    {
      id: 'iron-e-test',
      title: 'Test pressure versus the weakest piece',
      scenario:
        'The job wants a 9,500 psi test. One swivel in the line is rated 7,500 psi. What is the highest test pressure you may use?',
      formula: 'Never exceed the lowest-rated component.',
      steps: [
        { label: 'Step 1 — Find the weak piece', detail: 'The 7,500 psi swivel is the lowest rating.' },
        { label: 'Step 2 — Limit', detail: 'The test cannot exceed 7,500 psi, and the company procedure still governs.' },
      ],
      answer: 'Do not test above 7,500 psi; follow the company test procedure',
    },
  ],
  troubleshooting: [
    {
      see: 'Iron washing out at a swivel or tee',
      cause: 'Velocity too high, a sharp turn, or sand cutting a worn part',
      action: 'Add a line or drop rate, replace the washed piece, and inspect the rest of that run.',
    },
    {
      see: 'Check valve leaking backward',
      cause: 'Trash on the seat, a cut seal, or a dart that did not close',
      action: 'Isolate, bleed, and repair. Do not pump through a failed check.',
    },
    {
      see: 'Plug valve hard to turn or leaking at the stem',
      cause: 'Dry lubricant, worn inserts, or a packing leak',
      action: 'Take it out of service and repair per the valve procedure. Do not force a frozen valve under pressure.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Lowest-rated component',
      body: 'The line is only as strong as its weakest union, swivel, valve, or hose. Never test or pump above that rating.',
    },
    {
      tone: 'amber',
      title: 'Hose rates are separate',
      body: 'The 2 × ID × ID rule is for steel treating iron. Suction and discharge hoses stay on 4" 10/15, 6" 22/30, and 8" 40/55 BPM.',
    },
  ],
  calculatorLinks: [
    { label: 'Iron rate limit', tab: 'hp', toolId: 'hp__iron-rate-limit-max-pressure' },
    { label: 'Fluid velocity', tab: 'math', toolId: 'math__fluid-velocity-in-a-pipe' },
    { label: 'Open HP calculators', tab: 'hp' },
  ],
  keywords: 'iron experienced velocity 2 id check valve plug valve pressure test lowest rated',
};

export const IRON_SEASONED: FieldBulletin = {
  id: 'iron-seasoned',
  section: 'iron',
  level: 'seasoned',
  topic: 'iron',
  sectionLabel: 'Iron',
  title: 'Manifold Layout, Service, and Diversion',
  subtitle: 'Erosion velocity, sour and acid iron, zipper manifolds, and ball sealers',
  readMinutes: 7,
  accent: '#0f4c5c',
  accentSoft: '#cffafe',
  tldr: [
    'Layout the manifold so rate stays inside the iron limit and people stay outside the exclusion zone.',
    'Sour and severe-acid service need marked special iron. Standard iron does not belong on those jobs.',
    'Ball sealers divert only if rate, density, and perforation size let the balls seat and later release.',
  ],
  concepts: [
    'Erosion rises quickly once abrasive velocity passes the iron rule of thumb. Large-bore or extra lines keep velocity down on high-rate pads. Zipper and simul-frac layouts add more live iron and more exclusion-zone control.',
    'A single large line can replace several smaller lines only if its ID, rating, and restraints match the rate and pressure. Do not assume a larger OD is a larger ID.',
    'Sour service iron is marked for H2S. Severe acid service, especially hot or poorly inhibited acid, needs acid-rated iron. Standard iron on those jobs is a corrosion and leak risk.',
    'Ball sealers ride the fluid to the perforations that are taking fluid, seat, and send later fluid elsewhere. If rate is too low, heavy balls fall and light balls float.',
    'A ball injector puts sealers into the line against pressure. Flapper-style checks pass balls more easily than some dart checks. Confirm the check valve will pass the ball size.',
    'After the job, balls may float to surface or fall to the rathole. Catch floating balls before they hit the choke. Do not swab through balls that can stick the tools.',
    'Remote valves, restraints, and a walked-down manifold matter more as pads add wells and simultaneous operations.',
  ],
  examples: [
    {
      id: 'iron-s-3in',
      title: 'Velocity on 3" iron at the rule-of-thumb rate',
      scenario: 'A 3.0 in ID line is planned at 18 BPM. Confirm the rule of thumb and the velocity.',
      formula: 'Max BPM ≈ 2 × ID × ID. Velocity from F.ironVel.',
      steps: [
        { label: 'Step 1 — Rule of thumb', detail: '2 × 3.0 × 3.0 = 18 BPM.' },
        { label: 'Step 2 — Velocity', detail: 'F.ironVel(18, 3.0) = 34.31 ft/s.' },
      ],
      answer: '18 BPM on 3.0 in iron is about 34.3 ft/s',
    },
    {
      id: 'iron-s-split',
      title: 'Two wells on a zipper manifold',
      scenario:
        'A zipper pad will pump 80 BPM. Each 3.0 in ID line is limited to 18 BPM by the iron rule of thumb. How many lines if the rate is split evenly and each well takes 40 BPM?',
      formula: 'Lines per well = ceil(well rate ÷ 18). Total lines = twice that count.',
      steps: [
        { label: 'Step 1 — Per well', detail: '40 ÷ 18 = 2.22, so 3 lines per well.' },
        { label: 'Step 2 — Pad', detail: '3 + 3 = 6 lines, unless a larger ID line is used and still stays inside its own limit.' },
      ],
      answer: '3 lines per well, 6 lines on the pad, at this ID and rate',
    },
    {
      id: 'iron-s-balls',
      title: 'Ball density versus fluid density',
      scenario:
        'Ball sealers are 1.20 SG. The carrying fluid is 8.60 lb/gal. Will the balls sink in a static column?',
      formula: 'Ball density (lb/gal) = SG × 8.33. Compare with fluid density.',
      steps: [
        { label: 'Step 1 — Ball density', detail: '1.20 × 8.33 = 10.00 lb/gal.' },
        { label: 'Step 2 — Compare', detail: '10.00 > 8.60, so the balls sink when flow stops.' },
      ],
      answer: 'Balls are heavier than the fluid and will fall when pumping stops',
    },
  ],
  troubleshooting: [
    {
      see: 'Washouts concentrated on one well of a zipper pair',
      cause: 'That well took more rate than its iron was sized for',
      action: 'Rebalance rate or add iron. Do not keep pumping a washed line.',
    },
    {
      see: 'Balls never seat',
      cause: 'Rate too low, balls too light or too heavy, or perforations washed out',
      action: 'Check density, rate, and ball size against the perforation size.',
    },
    {
      see: 'Standard iron on a sour well',
      cause: 'The manifold was left from a sweet job',
      action: 'Stop and swap to marked sour-service iron before pumping.',
    },
  ],
  safety: [
    {
      tone: 'red',
      title: 'Simultaneous operations',
      body: 'Zipper and simul-frac pads have more live iron and more people. Exclusion zones, restraints, and radio discipline have to cover every live line.',
    },
    {
      tone: 'amber',
      title: 'Balls in the flowback',
      body: 'Catch floating ball sealers before the choke. A ball in a choke or a swab cup is a stuck-tool and pressure problem.',
    },
  ],
  calculatorLinks: [
    { label: 'Iron rate limit', tab: 'hp', toolId: 'hp__iron-rate-limit-max-pressure' },
    { label: 'Fluid velocity', tab: 'math', toolId: 'math__fluid-velocity-in-a-pipe' },
    { label: 'Open HP calculators', tab: 'hp' },
  ],
  keywords:
    'iron seasoned zipper simul-frac sour acid ball sealer diversion manifold erosion large bore',
};
