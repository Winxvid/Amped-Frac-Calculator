import type { FieldBulletin } from '../types';

const IRON = '#0f4c5c';
const IRON_SOFT = '#cffafe';

const IRON_LINKS = [
  { label: 'Iron rate limit', tab: 'hp' as const, toolId: 'hp__iron-rate-limit-max-pressure' },
  { label: 'Fluid velocity in a pipe', tab: 'math' as const, toolId: 'math__fluid-velocity-in-a-pipe' },
  { label: 'Open HP calculators', tab: 'hp' as const },
];

export const IRON_GREEN: FieldBulletin = {
  id: 'iron-green',
  section: 'iron',
  level: 'green',
  topic: 'iron',
  sectionLabel: 'Iron',
  title: 'Treating Iron, Valves, and Manifolds for New Hands',
  subtitle: 'What the iron is, how to read a wing union, and why nobody hammers a live line',
  readMinutes: 15,
  accent: IRON,
  accentSoft: IRON_SOFT,
  presentation: 'manual',
  outcomes: [
    'Name the treating-iron parts between the pump and the wellhead.',
    'Read size, figure, and pressure rating on a wing union before anyone swings a hammer.',
    'Stay out of the restricted area. Stop work if a line still holds pressure.',
  ],
  tldr: [
    'Treating iron is the temporary high-pressure steel path from the pump to the wellhead. It is not suction hose.',
    'A wing union is safe only when both halves have the same size and the same figure stamped on them.',
    'Bleed the line. Watch the gauge reach zero. Confirm that zero before anyone hammers a union.',
  ],
  concepts: [
    'Treating iron includes joints, swivels, tees, plug valves, check valves, and the manifold.',
    'Wing-union size and figure must match. The pressure rating is stamped on the nut or the sub.',
    'A plug valve opens or closes a line. A check valve lets flow go one way only.',
    'A leaking swivel comes out of service. Do not keep pumping through it.',
    'The restricted area around live iron is for essential people only, and only when the procedure allows entry.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'No hammer on a pressurized union',
      body: 'Serious injuries have come from striking a line that still held pressure. Confirm zero on the gauge before anyone tightens or loosens a hammer union.',
    },
    {
      tone: 'amber',
      title: 'Stay outside the restricted area',
      body: 'During prime-up, the pressure test, and pumping, the iron is live. Only essential people enter, and only when the site procedure allows it.',
    },
  ],
  sections: [
    {
      id: 'iron-green-what',
      heading: 'What treating iron is, and what it is not',
      blocks: [
        {
          type: 'p',
          text: 'Treating iron is the temporary steel path that carries frac fluid from the high-pressure pump to the wellhead. The wellhead is the stack of valves on top of the well. The path includes straight joints, swivel joints, tees, crosses, plug valves, check valves, the ground manifold, and the frac head. A manifold is a pipe that gathers pump lines. This handbook treats that gear as high-pressure iron, 6,000 psi and above. Psi is a pressure number. It tells how hard the fluid is pushing.',
        },
        { type: 'figure', figure: 'fluid-path' },
        {
          type: 'p',
          text: 'On that path, each pump discharge check sits before the missile. The missile is the header that gathers the pump lines. After the missile, the relief valve comes before the main-line check. A relief valve opens if pressure gets too high. The main-line check is near the wellhead. The bleed-off sits between that check and the wellhead master valve. A bleed-off is a small valve that lets trapped pressure out.',
        },
        {
          type: 'p',
          text: 'Suction hose and discharge hose do a different job. Hose has its own rate limits. Those limits stay with the hose handbook. A treating-iron rate limit does not apply to a 4 inch suction hose. A hose rate does not apply to a 3 inch discharge joint.',
        },
        {
          type: 'list',
          items: [
            'Straight joints carry fluid in a straight run from the pumps toward the well.',
            'Swivel joints change direction and give the line room to move.',
            'A plug valve is the hand or remote valve that opens and closes the line.',
            'A check valve lets fluid go toward the well and stops the well from feeding back.',
            'The manifold gathers pump lines and sends the combined stream to the wellhead.',
          ],
        },
      ],
    },
    {
      id: 'iron-green-union',
      heading: 'Read the wing union before anyone hammers it',
      blocks: [
        {
          type: 'p',
          text: 'A wing union is the common connection on treating iron. It is also called a hammer union. A hammer is the tool used to make it tight or take it apart. The nut and the sub are stamped with the size, the figure number, and the pressure rating. The sub is the other half of the union. Both halves must carry the same size and the same figure.',
        },
        { type: 'figure', figure: 'iron-union-match' },
        {
          type: 'p',
          text: 'Figure numbers used on frac iron include 602, 1002, 1502, 2002, and 2202. On one common union chart, Figure 602 is 6,000 psi cold working pressure. Cold working pressure is the rating for ordinary temperature. Figure 1002 is 10,000 psi through 4 inch sizes. Figure 1502 is 15,000 psi in standard service. Those ratings drop for some larger sizes. They also drop for sour-gas versions. Sour gas means the well can make hydrogen sulfide, a poison gas. The stamp on the part in your hand is the rating that counts.',
        },
        {
          type: 'table',
          table: {
            caption: 'Standard-service cold working pressure on one common wing-union line. Confirm the stamp on the part.',
            headers: ['Figure', 'Standard cold working pressure', 'What a new hand checks'],
            rows: [
              ['602', '6,000 psi', 'Orange band over black on that catalog line. Not a 15,000 psi half.'],
              ['1002', '10,000 psi through 4 in; 7,500 psi on 5 in and 6 in', 'Red band over blue on that catalog line.'],
              ['1502', '15,000 psi', 'Blue band over red on that catalog line. Common on 15,000 psi frac iron.'],
              ['2002', '20,000 psi', 'Green band over light gray. Not offered as a sour-gas union on that chart.'],
              ['2202', 'Not a standard-service union on that chart', 'Sour-gas union, 15,000 psi, 2 in and 3 in, butt-weld ends.'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Some current 2 inch Figure 602 and 1002 female subs are changed so they cannot start on a 2 inch Figure 1502 nut. Older halves can still start together. Other sizes can still start together. A half that starts is not proof that the figures match. If the stamps disagree, stop. Get matching halves.',
        },
        {
          type: 'callout',
          tone: 'red',
          title: 'Mismatched figures can hold, then let go',
          body: 'A 602 or 1002 half can appear to make up with a 1502 half and then separate under pressure. Do not hammer them together to see if they hold.',
        },
      ],
    },
    {
      id: 'iron-green-valves',
      heading: 'Plug valves, check valves, and a bleeder',
      blocks: [
        {
          type: 'p',
          text: 'A plug valve is a quick-opening valve. It controls high pressure in a flow line. The handle or a remote control turns the plug. The mark on the stem shows if the hole through the plug lines up with the pipe. If you cannot tell whether the valve is open, ask. Do not guess from the handle alone on a valve you do not know.',
        },
        {
          type: 'p',
          text: 'A check valve is a one-way valve. Fluid from the pumps can pass toward the well. If flow tries to reverse, the check closes. The main-line check belongs near the wellhead. Then a broken discharge line does not leave the well open to the location.',
        },
        {
          type: 'p',
          text: 'The bleed-off belongs between the main-line check and the wellhead master valve. That bleed-off lets the crew let trapped pressure out of the short piece of iron between the check and the well. Without it, the only way to open that iron is to take a connection apart while it still holds pressure.',
        },
        {
          type: 'list',
          items: [
            'Dart or poppet checks use a spring-loaded plug that lifts off its seat.',
            'Flapper checks open wider. That wider path is why they are used when ball sealers must pass. Ball sealers are balls that plug some holes so fluid goes to other holes.',
            'A check that is installed backward will not pass pump fluid toward the well.',
            'Never assume a closed master valve means the iron between the check and the well is empty.',
          ],
        },
      ],
    },
    {
      id: 'iron-green-swivel',
      heading: 'Swivels, joints, and a leak you can see',
      blocks: [
        {
          type: 'p',
          text: 'Straight discharge joints come in many sizes and pressure ratings. Jobs do not all pump the same rate or the same pressure. The outside diameter is not the inside diameter. A joint marked 3 inch outside diameter can have an inside diameter of 2.87 inches. Rate limits use the inside diameter.',
        },
        {
          type: 'p',
          text: 'Swivel joints let the line change direction and flex while the pumps shake. Cast swivels turn through a sharp 90 degree bend. They are often rated at 6,000 psi. That sharp turn wears faster in sand slurry. Long-sweep swivels turn more gently. They are often rated at 15,000 psi. Some designs are rated at 20,000 psi.',
        },
        {
          type: 'p',
          text: 'Seven swivel joints in a discharge line give that line full flexibility. Grease a swivel with a hand grease gun. A power grease gun can build enough pressure to damage the grease seal. If a swivel leaks, take it out of service. Do not wait for the leak to become a washout. A washout is a hole worn through by sand and flow.',
        },
        {
          type: 'table',
          table: {
            caption: 'Two swivel styles a new hand will see on location',
            headers: ['Style', 'Typical rating in the course', 'Wear note'],
            rows: [
              ['Cast, sharp 90 degree turn', 'Often 6,000 psi', 'Needs regular take-apart to see inside wear'],
              ['Long sweep', 'Often 15,000 psi; some designs 20,000 psi', 'Wears less than a sharp cast turn'],
            ],
          },
        },
      ],
    },
    {
      id: 'iron-green-zone',
      heading: 'The restricted area and the line of fire',
      blocks: [
        {
          type: 'p',
          text: 'While the iron is pressurized, the area around it is a restricted area. Crews also call it a buffer zone, a red zone, or an exclusion zone. People must know the edges, the way in and out, and whether the zone is Active or Safe. Active includes prime-up, the pressure test, and pumping. Prime-up means filling the lines before the test.',
        },
        {
          type: 'p',
          text: 'High-pressure lines and relief-discharge lines are tied down. Then a failed connection cannot whip the iron across the location. If a tie-down is missing, say so before the test. Do not grab moving iron. Do not stand in line with a union to watch a gauge.',
        },
        {
          type: 'p',
          text: 'Walk the iron before the job with the written checklist. Look for a loose union, a missing tie-down, a swivel sitting in the dirt, and a stamp you cannot read. A leak found before pressure is a repair. A leak found during the test is a bleed-off and a stop.',
        },
      ],
    },
    {
      id: 'iron-green-bleed',
      heading: 'Bleed, confirm zero, then break out',
      blocks: [
        {
          type: 'p',
          text: 'After the stage, the iron can still hold pressure even when the pumps are quiet. Close the valves the procedure names. Open the bleeder. Watch the gauge fall to zero. If the gauge will not fall, a valve is still closed, a check is holding pressure, or the bleeder is plugged. Stop and call the supervisor. Do not hammer a union to find out.',
        },
        {
          type: 'p',
          text: 'Ice can plug a line in freezing weather. A gauge that reads zero on one side of a plug does not prove the other side is empty. The crew treats a suspected ice plug as trapped pressure until the procedure says the line is clear.',
        },
        {
          type: 'list',
          items: [
            'Pumps stopped is not the same as pressure bled off.',
            'A check valve can trap pressure between the check and the well.',
            'Confirm zero, then break the union.',
            'If you are not sure, you are not ready to swing the hammer.',
          ],
        },
      ],
    },
    {
      id: 'iron-green-call',
      heading: 'What to say on the radio',
      blocks: [
        {
          type: 'p',
          text: 'Say the location, the stamp, and what you see. “The 2 inch union at the wellhead manifold is stamped 602 on the male half and 1502 on the female half” is useful. “This iron looks wrong” is not. If a gauge still shows pressure, say the reading. Say that nobody is hammering.',
        },
        {
          type: 'p',
          text: 'A new hand does not change a valve lineup. A new hand does not enter the restricted area to chase a drip. A new hand does not decide that a mismatched union is close enough. The supervisor and the iron hand make those calls after the line is safe to approach.',
        },
      ],
    },
    {
      id: 'iron-green-walk',
      heading: 'A walk-around before the iron is called ready',
      blocks: [
        {
          type: 'p',
          text: 'The walk-around is a stamp check, a tie-down check, and a leak check. Do it before the restricted area goes Active. Start at the pump discharge. Finish at the wellhead. Write down any piece whose stamp you cannot read. An unread stamp is not a 15,000 psi stamp.',
        },
        {
          type: 'list',
          items: [
            'Every wing union shows the same size and the same figure on both halves.',
            'Every piece in the live path has a readable pressure rating. The lowest rating is written on the job sheet.',
            'Tie-downs are on the high-pressure lines and on the relief discharge.',
            'Swivels are off the dirt, greased, and not leaking.',
            'The wellhead check has a bleed port on the well side of that check.',
            'Plug-valve handles show a clear open or closed position.',
            'No one is standing in line with a union while the test pressure comes up.',
          ],
        },
        {
          type: 'p',
          text: 'If the walk finds a mismatch, a missing tie-down, or a leaking swivel, the iron is not ready. The repair happens at zero pressure. After the repair, walk the changed piece again. A new half can carry a different stamp from the half it replaced.',
        },
        {
          type: 'p',
          text: 'Clamp-style hub connections show up on some high-pressure iron. They show up where hammer unions are a poor fit. A new hand does not make those connections up from memory. The iron hand uses the procedure for that connection. The rating on the hub still has to cover the job.',
        },
      ],
    },
    {
      id: 'iron-green-service',
      heading: 'Standard iron, sour marks, and acid',
      blocks: [
        {
          type: 'p',
          text: 'Most treating iron on a sweet well is standard-service iron. A sweet well does not make hydrogen sulfide. A well that can produce hydrogen sulfide needs iron marked for sour service. On one common union line, sour-gas unions are painted olive green and stamped for sour gas. A green coat of paint from the yard is not that mark. Read the stamp.',
        },
        {
          type: 'p',
          text: 'Acid jobs can also need iron marked for severe acid service. That is more likely when the acid is hot or poorly protected. Do not call a short acid stage mild enough for standard iron. The job sheet names the service. The iron has to match that sheet.',
        },
        {
          type: 'table',
          table: {
            caption: 'What a new hand reports, and who decides',
            headers: ['What you see', 'What you report', 'What you do not do'],
            rows: [
              ['Stamp unreadable', 'Which joint, and that the stamp cannot be read', 'Guess the figure from the paint'],
              ['Sour well, no sour mark', 'The well is sour and the iron is unmarked', 'Treat the unmarked iron as sour iron'],
              ['Acid on the job sheet', 'Whether the iron is marked for acid service', 'Assume a water test cleared the iron for acid'],
              ['Lowest stamp below the plan', 'The stamp and the planned pressure', 'Raise the plan to match the rest of the line'],
            ],
          },
        },
      ],
    },
  ],
  examples: [
    {
      id: 'iron-g-match',
      title: 'Matching a wing union',
      scenario: 'A 2 inch line has a Figure 1502 female half on one joint and a Figure 602 male half on the next. The nut starts onto the thread. Can the halves be hammered together?',
      formula: 'Both halves must show the same size and the same figure.',
      steps: [
        { label: 'Read the stamps', detail: 'One half is 1502. The other half is 602. The figures do not match.' },
        { label: 'Ignore the started thread', detail: 'A started thread is not a matched union. Older 602 halves can still engage.' },
        { label: 'Decision', detail: 'Do not make them up. Get a matching 1502 half. Change the line to matching 602 halves only if the whole line is rated for that job.' },
      ],
      answer: 'No. The figures do not match, so the union stays apart.',
    },
    {
      id: 'iron-g-bleed',
      title: 'Before breaking a union',
      scenario: 'The stage is over. A joint needs to come apart. The pumps are shut down, and the gauge still reads 400 psi.',
      formula: 'Bleed off, confirm zero pressure, then break out.',
      steps: [
        { label: 'Do not hammer', detail: '400 psi is live pressure. Shutting down the pumps did not empty the line.' },
        { label: 'Bleed and watch', detail: 'Open the bleeder the procedure names. Watch the gauge. If it stays at 400 psi, stop and call.' },
        { label: 'Confirm zero', detail: 'Only after the gauge reads zero, and the supervisor agrees the line is clear, does anyone swing a hammer.' },
      ],
      answer: 'Leave the union made up until the gauge is confirmed at zero.',
    },
    {
      id: 'iron-g-rating',
      title: 'The lowest stamp sets the line',
      scenario: 'A discharge line is built from Figure 1502 joints, but one swivel in the line is a cast swivel stamped 6,000 psi. The planned treating pressure is 8,500 psi. What limits the line?',
      formula: 'The lowest-rated piece sets the pressure limit of the line.',
      steps: [
        { label: 'List the stamps', detail: 'Most of the line is 15,000 psi. One swivel is 6,000 psi.' },
        { label: 'Compare with the plan', detail: '8,500 psi is above 6,000 psi, even though it is below 15,000 psi.' },
        { label: 'Decision', detail: 'That swivel cannot stay in an 8,500 psi line. Replace it with a swivel rated for the job before the test.' },
      ],
      answer: 'The 6,000 psi swivel limits the line. It comes out before the test.',
    },
    {
      id: 'iron-g-check',
      title: 'Why the bleeder sits by the check',
      scenario: 'A check valve is installed next to the wellhead. After the job, the pumps are isolated, but the short piece between the check and the master valve still shows pressure. There is no bleeder.',
      formula: 'Trapped pressure between the check and the well leaves through the bleeder on that short spool.',
      steps: [
        { label: 'Name the trapped volume', detail: 'The check holds well pressure on the well side. Pump-side pressure cannot pass back through it.' },
        { label: 'See the missing bleeder', detail: 'Without a bleeder, the trapped pressure has no planned way out.' },
        { label: 'Decision', detail: 'Do not break the union. Call the supervisor. The iron stays together until a safe bleed path is in place.' },
      ],
      answer: 'Do not open the iron. Trapped pressure needs a bleeder, not a hammer.',
    },
  ],
  troubleshooting: [
    {
      see: 'A union weeps as soon as the test pressure comes up',
      cause: 'Dirt on the seal, a cut seal, a loose wing, or halves that do not match',
      action: 'Bleed to zero first. Then clean, inspect the stamp, and remake with matching halves.',
    },
    {
      see: 'The test gauge falls, and no weep is visible at the union you are watching',
      cause: 'Another connection, a valve packing, or a swivel is leaking out of sight',
      action: 'Keep the restricted area closed. Walk the line only after the procedure says it is safe. Find the leak before anyone raises pressure again.',
    },
    {
      see: 'Iron jumps or walks while the pumps are running',
      cause: 'A missing tie-down, a long unsupported span, or a surge',
      action: 'Clear the area and tell the supervisor. Do not grab the moving iron.',
    },
    {
      see: 'Someone starts to hammer a union while the gauge still shows pressure',
      cause: 'The line was not bled, or a check valve trapped pressure',
      action: 'Stop the work. Bleed and confirm zero before anyone swings a hammer.',
    },
    {
      see: 'A swivel drips grease or fluid during the job',
      cause: 'A worn swivel seal, or a grease seal damaged by over-greasing',
      action: 'Report it. A leaking swivel comes out of service. Do not keep pumping and hope it holds.',
    },
  ],
  selfCheck: [
    {
      question: 'Is treating iron the same equipment as suction hose?',
      answer: 'No. Treating iron is the temporary high-pressure path of joints, swivels, valves, and the manifold. Hose has its own limits.',
    },
    {
      question: 'What two marks on a wing union must match before it is made up?',
      answer: 'Size and figure, stamped on the nut or the sub. The pressure rating on the stamp must also suit the job.',
    },
    {
      question: 'A 602 half starts onto a 1502 nut. Does that mean the union is acceptable?',
      answer: 'No. A started thread is not a match. Mismatched figures can hold for a moment and then separate.',
    },
    {
      question: 'What does a check valve do that a plug valve does not?',
      answer: 'A check valve allows flow in one direction and closes if flow reverses. A plug valve is opened and closed on purpose.',
    },
    {
      question: 'The pumps are shut down and a union needs to come apart. What must be true first?',
      answer: 'The line is bled, and the gauge is confirmed at zero. A quiet pump is not proof of zero pressure.',
    },
    {
      question: 'Who may enter the restricted area around live iron?',
      answer: 'Only essential people, and only when the site procedure allows entry.',
    },
    {
      question: 'A cast swivel in a 15,000 psi line is stamped 6,000 psi. What governs?',
      answer: 'The 6,000 psi stamp. The lowest-rated piece sets the limit of the line.',
    },
  ],
  calculatorLinks: IRON_LINKS,
  keywords: 'iron green hat wing union 1502 602 1002 bleed exclusion zone plug valve check valve swivel',
};

export const IRON_EXPERIENCED: FieldBulletin = {
  id: 'iron-experienced',
  section: 'iron',
  level: 'experienced',
  topic: 'iron',
  sectionLabel: 'Iron',
  title: 'Rigging, Rating, and Testing Treating Iron',
  subtitle: 'Velocity by inside diameter, the lowest-rated stamp, inspection, and the wellsite test',
  readMinutes: 15,
  accent: IRON,
  accentSoft: IRON_SOFT,
  presentation: 'manual',
  outcomes: [
    'Turn an inside diameter into a rule-of-thumb rate, and check the velocity on the calculator.',
    'Pick the pressure limit from the lowest stamp in the line, including sour-service derates.',
    'Run the wellsite test sequence without taking the test above the lowest-rated component.',
  ],
  tldr: [
    'For steel treating iron, the calculator limit is 2 times inside diameter times inside diameter. That rate is about 34.3 ft/s.',
    'The lowest-rated piece in the assembled line sets the test pressure, the relief setting, and the treating limit.',
    'Test to the job procedure. Do not use a shop repair test as the wellsite test, and never hammer a union that still holds pressure.',
  ],
  concepts: [
    'Velocity, not outside diameter, is what wears treating iron.',
    'Figure 1002 drops from 10,000 psi to 7,500 psi on 5 inch and 6 inch sizes.',
    'Sour-gas Figure 1502 is 10,000 psi, not 15,000 psi.',
    'The relief valve sits upstream of the main-line check, and the bleed-off sits on the well side of that check.',
    'Inspection happens when a connection is broken, and again at rig-down.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'Relief stays at or below the weakest piece',
      body: 'Set the relief device no higher than the weakest stamp in the line it protects. A relief set above that stamp does not protect the line.',
    },
    {
      tone: 'amber',
      title: 'The test is an Active period',
      body: 'Prime-up and the pressure test put the restricted area in the Active state. The same exclusion rules apply as during pumping.',
    },
  ],
  sections: [
    {
      id: 'iron-e-velocity',
      heading: 'Velocity is the erosion limit, and the calculator uses inside diameter',
      blocks: [
        {
          type: 'p',
          text: 'Abrasive slurry wears steel faster once velocity climbs. The manifold course sets 35 feet per second as the velocity to stay under, and it gives a rule of thumb: maximum rate in barrels per minute equals 2 times the inside diameter in inches, times that same inside diameter. The iron-rate calculator in this app uses that same product.',
        },
        {
          type: 'formula',
          expression: 'Max BPM = 2 × ID × ID',
          variables: [
            { symbol: 'BPM', meaning: 'Barrels per minute through one line' },
            { symbol: 'ID', meaning: 'Inside diameter of that line, in inches' },
          ],
        },
        {
          type: 'p',
          text: 'The velocity calculator uses a different form of the same physics. Flow area is pi times the inside diameter in feet, squared. Rate in cubic feet per second is barrels per minute times 5.6146, divided by 60. Velocity is that flow divided by the area. At the rule-of-thumb rate, every inside diameter lands near 34.3 ft/s, just under the 35 ft/s course limit.',
        },
        { type: 'figure', figure: 'iron-velocity-rate' },
        {
          type: 'table',
          table: {
            caption: 'Rule-of-thumb rate and calculator velocity for common treating-iron inside diameters',
            headers: ['Inside diameter', '2 × ID × ID', 'Velocity at that rate', 'Velocity at 15 BPM'],
            rows: [
              ['2.00 in', '8.00 BPM', '34.3 ft/s', '64.3 ft/s'],
              ['2.56 in', '13.11 BPM', '34.3 ft/s', '39.3 ft/s'],
              ['2.87 in', '16.47 BPM', '34.3 ft/s', '31.2 ft/s'],
              ['3.00 in', '18.00 BPM', '34.3 ft/s', '28.6 ft/s'],
              ['3.06 in', '18.73 BPM', '34.3 ft/s', '27.5 ft/s'],
              ['4.00 in', '32.00 BPM', '34.3 ft/s', '16.1 ft/s'],
            ],
          },
        },
        {
          type: 'p',
          text: 'The marked point on the chart is 8 BPM in 2.00 inch iron, 34.3 ft/s. The same 8 BPM in 3.00 inch iron is only 15.3 ft/s. Rate alone does not tell you the velocity. You need the inside diameter of the iron that is actually in the line, including the bore through a valve.',
        },
        {
          type: 'callout',
          tone: 'amber',
          title: 'Hose limits are a different card',
          body: 'Suction and discharge hose rates stay with the hose handbook. Do not copy the 2 × ID × ID iron rule onto a hose, and do not copy a hose velocity limit onto treating iron.',
        },
      ],
    },
    {
      id: 'iron-e-lines',
      heading: 'How many lines the rate needs',
      blocks: [
        {
          type: 'p',
          text: 'If one line cannot carry the job rate without passing the velocity limit, add lines. Divide the job rate by the rate one line can carry, then round up. A fraction of a line is not a line. The worked 40 BPM example later uses 2.87 inch iron.',
        },
        {
          type: 'p',
          text: 'The pressure rating still has to cover the job. Three lines of 6,000 psi iron do not become a 8,000 psi manifold because there are three of them. Rate and pressure are separate checks.',
        },
      ],
    },
    {
      id: 'iron-e-rating',
      heading: 'Pressure rating, figure, and sour-service derate',
      blocks: [
        {
          type: 'p',
          text: 'Cold working pressure is the rating stamped for ordinary temperature service. The manufacturer chart used here lists Figure 602 at 6,000 psi, Figure 1002 at 10,000 psi through 4 inch and 7,500 psi on 5 inch and 6 inch, and Figure 1502 at 15,000 psi. Figure 2002 is 20,000 psi in standard service. Figure 2202 on that chart is a sour-gas union at 15,000 psi, in 2 inch and 3 inch, with butt-weld ends.',
        },
        {
          type: 'table',
          table: {
            caption: 'Sour-gas cold working pressure on the same wing-union chart. The stamp on the part still governs.',
            headers: ['Figure', 'Sour-gas cold working pressure', 'Note from the chart'],
            rows: [
              ['602', '6,000 psi', 'Sour-gas version keeps the 6,000 psi rating'],
              ['1002', '7,500 psi', 'Below the 10,000 psi standard rating'],
              ['1502', '10,000 psi', 'Butt-weld or non-pressure-seal ends only'],
              ['2202', '15,000 psi', 'Sour-gas union; not listed as standard service'],
              ['2002', 'Not offered', 'Do not assume a 20,000 psi union is a sour-gas union'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Sour-gas unions on that chart are painted olive green and stamped for sour gas. Standard-service iron does not go on a sour job. If standard iron is exposed to hydrogen sulfide, it is scrapped or evaluated by competent people before anyone talks about using it again.',
        },
        {
          type: 'p',
          text: 'Severe acid service, especially frequent large volumes of hot or poorly inhibited acid, also needs iron marked for that service. The course says standard manifolding should never be used in sour-gas service. Treat an unmarked piece as standard service until the stamp proves otherwise.',
        },
      ],
    },
    {
      id: 'iron-e-valve',
      heading: 'Plug-valve bore, check-valve type, and ball passage',
      blocks: [
        {
          type: 'p',
          text: 'A valve can be the smallest bore in the line. The course compares two plug valves for sand slurry at 11,500 psi and 15 BPM. The smaller valve is bored 2.56 inches and rated 20,000 psi. Its rule-of-thumb rate is 2.56 × 2.56 × 2 = 13.11 BPM, so 15 BPM is too fast even though the pressure rating is high. The larger valve is bored 3.06 inches and rated 15,000 psi. Its rule-of-thumb rate is 18.73 BPM, and 15,000 psi covers 11,500 psi. The larger bore is the valve that fits this job.',
        },
        {
          type: 'p',
          text: 'Plug valves need the adjusting nut set so the plug turns with the torque the valve chart calls for, and that adjustment is made at zero pressure. A valve that has never leaked can still be washed out inside. After a repair, the course shop test uses water: body test, then a seat test from each side, because the valve seals on the downstream side.',
        },
        {
          type: 'p',
          text: 'That shop sequence is not the wellsite line test. The wellsite test follows the job procedure. OSHA guidance is to test at a pressure no less than the maximum expected treating pressure, and not above the rated working pressure of the lowest-rated component. The earlier deck rule of 1,000 psi above maximum treating pressure is not the rule used here.',
        },
        {
          type: 'p',
          text: 'Dart checks pass most stimulation fluids. Flapper checks open wider and are the style used when ball sealers must pass without plugging the line. Confirm the check will pass the ball size before the injector is loaded.',
        },
      ],
    },
    {
      id: 'iron-e-inspect',
      heading: 'Inspection, wear, and what comes out of service',
      blocks: [
        {
          type: 'p',
          text: 'Discharge joints erode and are inspected at regular intervals. Cast swivels need disassembly to see inside wear; a leak check from the outside is not that inspection. Plug valves need frequent inspection even though the course gives no single calendar interval. API Standard 16FI, published in January 2026, covers certification inspection of temporary frac iron and requires a visual inspection whenever a connection is broken. The day counts in that standard are not printed here, because the public preview does not include the table. The company inspection program and the purchased standard set the interval.',
        },
        {
          type: 'p',
          text: 'Take a piece out of service for a leak, a washed bore, a flattened or extruded union lug, a seal that will not seat, or a stamp that cannot be read. Severely worn, eroded, or corroded iron does not go back in the line. At rig-down, inspect, document the condition, and tag suspected defective iron so it is not loaded as good iron.',
        },
        {
          type: 'list',
          items: [
            'Read size, figure, and rating every time a union is broken.',
            'Look at the seal before the halves go back together.',
            'A swivel that leaks comes out, even if the leak looks small.',
            'Union nuts with badly flattened lugs are repaired or removed from service.',
            'Iron that has been overpressured stays out until the owner’s procedure clears it.',
          ],
        },
      ],
    },
    {
      id: 'iron-e-test',
      heading: 'Wellsite test sequence',
      blocks: [
        {
          type: 'p',
          text: 'Walk the iron before the test. Confirm every stamp, every restraint, and every bleeder. Line up the valves the procedure names. Fill with the test fluid and clear air. Bring the pressure up in the steps the procedure names, watching for weeps. Hold for the time the procedure names. Bleed to zero before anyone approaches a union.',
        },
        {
          type: 'p',
          text: 'Relief devices stay no higher than the weakest stamp, and they are checked before the line test. Kickout stays below the pop-off, the pop-off stays under the tested pressure, and the tested pressure stays under the lowest stamp. A test that passes on the gauge but weeps at a union is not a pass.',
        },
        {
          type: 'table',
          table: {
            caption: 'Pressure order used on the wellsite test. The job sheet supplies the actual numbers.',
            headers: ['Item', 'Must stay', 'If it does not'],
            rows: [
              ['Kickout', 'Below the pop-off', 'Reset before the test'],
              ['Pop-off', 'At or below the tested pressure, and at or below the lowest stamp', 'Do not test'],
              ['Test pressure', 'No higher than the lowest stamp in the line', 'Lower the test, or change the iron'],
              ['Treating pressure', 'At or below the tested pressure', 'Do not treat'],
            ],
          },
        },
        {
          type: 'callout',
          tone: 'red',
          title: 'A failed test is a bleed-off',
          body: 'If the gauge will not hold, or a connection weeps, bleed to zero and confirm zero. Repair only after that confirmation. Then test again.',
        },
      ],
    },
    {
      id: 'iron-e-restraint',
      heading: 'Restraint, support, and vibration',
      blocks: [
        {
          type: 'p',
          text: 'Pumps shake the iron. A line that can move a little, through swivels, lasts better than a line locked solid and left to take the shake in the threads. A line that can whip is a different problem. Restraints keep a failed connection from swinging. Supports keep the iron from sinking into the dirt and binding the connections.',
        },
        {
          type: 'p',
          text: 'Seven swivels in a discharge line give full flexibility. Fewer swivels can leave a bind. A bind shows up as a union that will not start by hand and needs heavy hammering just to draw the halves together. That union is already loaded before the pumps start.',
        },
        {
          type: 'p',
          text: 'Grease swivels with a hand gun on the schedule the iron hand uses. Watch for a swivel that runs hot or leaks after greasing. Either one is a reason to take that swivel out when the line is safe to open.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'iron-e-velocity',
      title: 'Velocity at the 2 inch rule of thumb',
      scenario: 'A 2.00 inch inside-diameter treating line is planned at 8 BPM. Check the rule of thumb and the calculator velocity.',
      formula: 'Max BPM = 2 × ID × ID. Velocity from the iron-velocity calculator.',
      steps: [
        { label: 'Rule of thumb', detail: '2 × 2.00 × 2.00 = 8.00 BPM.' },
        { label: 'Velocity', detail: 'The calculator gives 34.3 ft/s at 8 BPM in 2.00 inch iron.' },
        { label: 'Decision', detail: '8 BPM is at the rule-of-thumb limit and just under 35 ft/s. A higher rate needs a larger bore or another line.' },
      ],
      answer: '8 BPM in 2.00 inch iron is 34.3 ft/s, at the calculator limit.',
    },
    {
      id: 'iron-e-lines',
      title: 'Lines for 40 BPM on 2.87 inch iron',
      scenario: 'The job needs 40 BPM. Each joint is 2.87 inch inside diameter and 6,000 psi. How many lines, and does the pressure rating still need a separate check?',
      formula: 'Lines = job rate ÷ (2 × ID × ID), rounded up.',
      steps: [
        { label: 'One line', detail: '2.87 × 2.87 × 2 = 16.47 BPM.' },
        { label: 'Line count', detail: '40 ÷ 16.47 = 2.43, so 3 lines.' },
        { label: 'Velocity check', detail: '40 ÷ 3 = 13.33 BPM per line, about 27.8 ft/s. Two lines would be 20 BPM and about 41.7 ft/s.' },
        { label: 'Pressure check', detail: 'The 6,000 psi stamp still has to cover the treating pressure. Line count does not raise the rating.' },
      ],
      answer: 'Three lines, and the 6,000 psi rating still has to cover the job pressure.',
    },
    {
      id: 'iron-e-valve-bore',
      title: 'Valve bore against 15 BPM and 11,500 psi',
      scenario: 'Sand slurry will be pumped at 15 BPM and 11,500 psi. One candidate valve has a 2.56 inch opening and a 20,000 psi stamp. The other candidate has a 3.06 inch opening and a 15,000 psi stamp. Which valve fits?',
      formula: 'Max BPM = 2 × bore × bore. Pressure rating must also cover 11,500 psi.',
      steps: [
        { label: 'Small bore', detail: '2.56 × 2.56 × 2 = 13.11 BPM. At 15 BPM the velocity is 39.3 ft/s, above 35 ft/s.' },
        { label: 'Large bore', detail: '3.06 × 3.06 × 2 = 18.73 BPM. At 15 BPM the velocity is 27.5 ft/s. The 15,000 psi rating covers 11,500 psi.' },
        { label: 'Decision', detail: 'Use the 3.06 inch valve. The higher pressure rating on the smaller valve does not fix the velocity.' },
      ],
      answer: 'The 3.06 inch, 15,000 psi valve. The 2.56 inch valve is too small for 15 BPM.',
    },
    {
      id: 'iron-e-sour',
      title: 'A standard 1502 stamp on a sour well',
      scenario: 'The well can produce hydrogen sulfide. The manifold iron is Figure 1502, stamped 15,000 psi, with no sour-gas mark. Planned treating pressure is 9,200 psi.',
      formula: 'Sour service needs sour-marked iron. On the union chart, sour Figure 1502 is 10,000 psi.',
      steps: [
        { label: 'Read the service mark', detail: 'The iron is stamped 15,000 psi and is not marked for sour gas.' },
        { label: 'Do not use the standard rating', detail: 'Standard-service iron does not belong on sour-gas service.' },
        { label: 'Decision', detail: 'Stop. Change to iron marked for sour service, and use the sour rating on that iron. A 9,200 psi plan is under 10,000 psi only if the sour stamp actually says 10,000 psi or higher.' },
      ],
      answer: 'Do not pump. Standard 15,000 psi iron is the wrong iron for this well.',
    },
    {
      id: 'iron-e-test-limit',
      title: 'Test pressure against the lowest stamp',
      scenario: 'The job sheet asks for a 9,500 psi wellsite test. The line includes Figure 1502 joints and one crossover stamped 7,500 psi. Maximum expected treating pressure is 8,800 psi.',
      formula: 'Wellsite test pressure cannot exceed the weakest rating on the assembled iron.',
      steps: [
        { label: 'Find the lowest stamp', detail: 'The crossover is 7,500 psi. That stamp governs.' },
        { label: 'Compare', detail: '9,500 psi is above 7,500 psi. 8,800 psi treating pressure is also above 7,500 psi.' },
        { label: 'Decision', detail: 'Do not test at 9,500 psi. Replace the crossover with iron rated for the job, then set the test from the new lowest stamp and the job procedure.' },
      ],
      answer: 'Do not test. The 7,500 psi crossover is below both the requested test and the treating pressure.',
    },
  ],
  troubleshooting: [
    {
      see: 'Treating pressure is normal, but one line is washing at an elbow',
      cause: 'That line is taking more than its share of the rate, so velocity is high even though the total rate looks acceptable',
      action: 'Compare rate per line, not total rate. Rebalance or add iron. Take the washed piece out after bleed-down.',
    },
    {
      see: 'The line holds the test, then weeps after sand starts',
      cause: 'A seal that held water is being cut by slurry, or a union was not fully made up',
      action: 'Shut down and bleed. Inspect the seal and the stamp. Do not tighten a weeping union under pressure.',
    },
    {
      see: 'The gauge will not bleed to zero after the pumps stop',
      cause: 'A closed valve, a check holding well pressure, or a plugged bleeder',
      action: 'Stop. Do not hammer. Find the trapped volume with the supervisor before anyone opens iron.',
    },
    {
      see: 'A plug valve is hard to turn, and the line has been holding pressure',
      cause: 'The adjusting nut is tight, the valve is packed with sand, or someone is trying to operate it under a differential it was not meant to take by hand',
      action: 'Follow the exclusion rule. Adjust a plug valve at zero pressure. Do not force a valve that will not turn.',
    },
    {
      see: 'Velocity calculates under 35 ft/s, but the valve is washing',
      cause: 'The calculation used the joint inside diameter, and the valve bore is smaller',
      action: 'Recalculate with the smallest bore in the line. Change the valve or cut the rate.',
    },
  ],
  selfCheck: [
    {
      question: 'What rule-of-thumb rate does the calculator use for treating iron?',
      answer: '2 times inside diameter times inside diameter, in barrels per minute. At that rate the velocity is about 34.3 ft/s.',
    },
    {
      question: 'A 2.87 inch line is limited to 16.47 BPM. How many lines does 40 BPM need?',
      answer: 'Three. 40 divided by 16.47 is 2.43, and the count rounds up.',
    },
    {
      question: 'Why can a 20,000 psi valve still be the wrong valve at 15 BPM?',
      answer: 'If the bore is 2.56 inches, 15 BPM is about 39.3 ft/s, above the 35 ft/s limit. Pressure rating does not fix velocity.',
    },
    {
      question: 'What is the sour-gas rating of Figure 1502 on the union chart used here?',
      answer: '10,000 psi, with butt-weld or non-pressure-seal ends. The standard-service rating is 15,000 psi.',
    },
    {
      question: 'What pressure must the wellsite test stay at or below?',
      answer: 'The rated working pressure of the lowest-rated component in the line being tested.',
    },
    {
      question: 'When is a plug valve adjusted?',
      answer: 'At zero pressure, to the torque the valve chart calls for.',
    },
    {
      question: 'A calculation used the joint inside diameter and ignored a smaller valve bore. What is wrong?',
      answer: 'The smallest bore sets the velocity. The valve can be washing even when the joint calculation looks acceptable.',
    },
  ],
  calculatorLinks: IRON_LINKS,
  keywords: 'iron experienced velocity 2 id check valve plug valve pressure test lowest rated 2.87 inspection',
};

export const IRON_SEASONED: FieldBulletin = {
  id: 'iron-seasoned',
  section: 'iron',
  level: 'seasoned',
  topic: 'iron',
  sectionLabel: 'Iron',
  title: 'Manifold Balance, Service Limits, and Iron Judgement',
  subtitle: 'Where the velocity rule breaks, how a split overloads one line, and what the gauges show',
  readMinutes: 15,
  accent: IRON,
  accentSoft: IRON_SOFT,
  presentation: 'manual',
  outcomes: [
    'State the velocity relationship, the typical limit, and the cases where that limit does not govern.',
    'Balance a multi-line or multi-well manifold so no single bore exceeds its own limit.',
    'Separate look-alike iron problems by what the rate, the pressure, and the inspection show.',
  ],
  tldr: [
    'Velocity equals rate divided by flow area. The course limit is 35 ft/s, and the calculator rule of thumb lands near 34.3 ft/s.',
    'A manifold is balanced only when each line, valve bore, and wellhead path stays inside its own rate and pressure limit.',
    'Sour service, severe acid, a smaller valve bore, and an uneven split are the usual places the simple line-count rule fails.',
  ],
  concepts: [
    'The governing relationship is velocity from rate and inside diameter, not rate alone.',
    'The typical abrasive limit in the course is 35 ft/s. Company and manufacturer limits still govern.',
    'The rule breaks down at a smaller valve bore, a worn inside diameter, sour or acid service, and an uneven split.',
    'Zipper work alternates wells. Simul-frac pumps two wells at the same time and needs iron for both rates together.',
    'The judgement call is whether to add iron, cut rate, or change service class before the test.',
  ],
  safety: [
    {
      tone: 'red',
      title: 'Two live wells means two restricted areas',
      body: 'A simul-frac pad has live iron on more than one well at the same time. Exclusion, restraints, and radio calls have to cover every live path.',
    },
    {
      tone: 'amber',
      title: 'Ball sealers come back',
      body: 'Floating balls are caught before the choke. Do not swab through balls that can stick the tools.',
    },
  ],
  sections: [
    {
      id: 'iron-s-govern',
      heading: 'The governing relationship, and the typical range',
      blocks: [
        {
          type: 'p',
          text: 'Velocity in a treating line is volumetric rate divided by flow area. In the units this app uses, area in square feet is pi times the inside diameter in inches, divided by 24, squared. Rate in cubic feet per second is barrels per minute times 5.6146, divided by 60. The iron-velocity calculator is that division. Nothing in the formula cares about outside diameter or about the figure number.',
        },
        {
          type: 'formula',
          expression: 'Velocity, ft/s = (BPM × 5.6146 ÷ 60) ÷ (π × (ID ÷ 24)²)',
          variables: [
            { symbol: 'BPM', meaning: 'Rate through that one bore' },
            { symbol: 'ID', meaning: 'Inside diameter of that bore, in inches' },
            { symbol: '5.6146', meaning: 'Cubic feet in one barrel, as used by the calculator' },
          ],
        },
        {
          type: 'p',
          text: 'The course typical limit for abrasive fluid in this iron is 35 ft/s. The rule of thumb, 2 × ID × ID, is a shortcut that lands at about 34.3 ft/s for any inside diameter. That is why the shortcut works as a field check. It is not a second, independent limit. If the company or the iron manufacturer sets a lower velocity, the lower number governs.',
        },
        {
          type: 'table',
          table: {
            caption: 'Typical rate limits from the rule of thumb. Velocity at the limit is 34.3 ft/s on the calculator.',
            headers: ['Inside diameter', 'Typical max rate', 'Rate that reaches 35 ft/s'],
            rows: [
              ['2.00 in', '8.00 BPM', '8.16 BPM'],
              ['2.56 in', '13.11 BPM', '13.37 BPM'],
              ['2.87 in', '16.47 BPM', '16.80 BPM'],
              ['3.00 in', '18.00 BPM', '18.36 BPM'],
              ['4.00 in', '32.00 BPM', '32.64 BPM'],
            ],
          },
        },
        {
          type: 'p',
          text: 'API Standard 16FI, January 2026, includes a velocity section for temporary frac iron. The public preview does not print that numeric limit, so this handbook does not quote one. The job card uses the course 35 ft/s limit and the calculator rule of thumb until the purchased standard and the company procedure say otherwise.',
        },
      ],
    },
    {
      id: 'iron-s-break',
      heading: 'Where the rule of thumb breaks down',
      blocks: [
        {
          type: 'p',
          text: 'The shortcut assumes the inside diameter you entered is the smallest bore the slurry actually sees, that the iron is in the service it was built for, and that the rate you entered is the rate in that bore. Each assumption fails in a common field case.',
        },
        {
          type: 'list',
          items: [
            'A valve, a densometer, or a crossover can have a smaller bore than the joint. The smaller bore sets the velocity.',
            'A washed joint has a larger inside diameter than the tally, so the same rate is slower, but the wall is thinner and the pressure rating is no longer the original stamp.',
            'Clean fluid is less abrasive than sand slurry. The 35 ft/s course limit is written for abrasive fluid. A clean-fluid flush can run faster only if the procedure allows it.',
            'Sour service and severe acid service change the iron class. A velocity check does not make standard iron acceptable.',
            'Hose, including flexible treating hose, follows the manufacturer velocity, not the steel-iron rule.',
            'Very low rate can drop sand out and plug a line. The course does not give that minimum. Do not invent one.',
          ],
        },
        {
          type: 'p',
          text: 'The judgement call is which limit is actually binding. A 4 inch line at 20 BPM is only 21.4 ft/s, so velocity is not the problem. If that line is standard iron on a sour well, service class is the problem. If the line is sour-rated but a 2.56 inch valve is in the path, the valve bore is the problem. Fix the binding limit. Do not add lines to solve a service-class error.',
        },
      ],
    },
    {
      id: 'iron-s-balance',
      heading: 'Manifold balance is a per-line rate, not a pad total',
      blocks: [
        {
          type: 'p',
          text: 'When several lines run in parallel, add the line rates to get the pad total. The iron does not know that total. Each line wears at its own velocity. An even split is the design case. A plugged line, a partly closed valve, or a longer path can push extra rate into the open lines.',
        },
        { type: 'figure', figure: 'iron-lines-split' },
        {
          type: 'p',
          text: 'The chart uses 3.00 inch iron and an 18 BPM limit per line. At 40 BPM the chart steps to 3 lines. Two lines would put 20 BPM in each line, 38.1 ft/s. Three lines put about 13.3 BPM in each line, 25.4 ft/s. The step happens at 18, 36, and 54 BPM. A rate just above a step needs the next line, even if the extra line feels like spare iron.',
        },
        {
          type: 'table',
          table: {
            caption: 'Even split on 3.00 inch iron. Limit 18 BPM and about 34.3 ft/s per line.',
            headers: ['Pad rate', 'Lines if split evenly', 'Rate per line', 'Velocity per line'],
            rows: [
              ['18 BPM', '1', '18.0 BPM', '34.3 ft/s'],
              ['36 BPM', '2', '18.0 BPM', '34.3 ft/s'],
              ['40 BPM', '3', '13.3 BPM', '25.4 ft/s'],
              ['54 BPM', '3', '18.0 BPM', '34.3 ft/s'],
              ['80 BPM', '5', '16.0 BPM', '30.5 ft/s'],
            ],
          },
        },
        {
          type: 'p',
          text: 'Watch the densometer or the flow meter on each line if the manifold has them. If total rate is steady and one line’s rate climbs while another falls, the split has moved. That is the gauge picture of an overloaded line. A single treating-pressure gauge at the wellhead will not show it.',
        },
      ],
    },
    {
      id: 'iron-s-zipper',
      heading: 'Zipper and simul-frac change the iron count',
      blocks: [
        {
          type: 'p',
          text: 'Zipper fracturing alternates stages between wells. The iron to the well that is not being pumped still has to be isolated, and the live well still needs enough lines for the full stage rate. Simul-frac pumps two wells at the same time. The pad rate is the sum of the two well rates, and each well needs iron for its own rate at the same moment.',
        },
        {
          type: 'p',
          text: 'Example: 80 BPM split evenly across two wells at the same time is 40 BPM per well. On 3.00 inch iron limited to 18 BPM, each well needs 3 lines, so six lines must be in service together. A zipper plan that uses 3 lines and moves them from well to well does not cover simul-frac. The judgement is whether the pad is actually pumping both wells, not whether the iron was enough on the last zipper stage.',
        },
        {
          type: 'p',
          text: 'Isolation valves have to match the same pressure class as the live iron. A zipper manifold that can send full rate to either well still needs the idle well closed and bled as the procedure requires. Do not leave a well isolated by a valve whose stamp is below the treating pressure.',
        },
      ],
    },
    {
      id: 'iron-s-service',
      heading: 'Service class, acid, and a mixed string',
      blocks: [
        {
          type: 'p',
          text: 'Standard iron is for ordinary frac service. Sour-gas iron is marked, and on the union chart used here the sour rating is often lower than the standard rating. Figure 1502 drops from 15,000 psi to 10,000 psi in sour service. Figure 1002 drops from 10,000 psi to 7,500 psi. A mixed string is governed by the lowest stamp and by the most severe service in the path.',
        },
        {
          type: 'p',
          text: 'Severe acid service needs iron marked for that duty, especially when large volumes of hot or poorly inhibited acid are pumped often. A standard swivel that survives a water test can still lose wall to acid. After acid, the inspection looks for corrosion as well as sand wash. Do not clear acid iron on a sand-wash checklist alone.',
        },
        {
          type: 'p',
          text: 'API Standard 16FI covers temporary frac iron and states that it is not intended for iron used in hydrogen sulfide environments. Sour iron stays on the sour program, the manufacturer marks, and the company procedure. Do not apply a sweet-iron inspection interval to sour iron just because both pieces are Figure 1502.',
        },
      ],
    },
    {
      id: 'iron-s-vibe',
      heading: 'Vibration, restraint, and a bind in the iron',
      blocks: [
        {
          type: 'p',
          text: 'Pump pulses shake treating iron. Pumps with fewer plungers put those pulses farther apart, so the shake is slower and larger. Cavitation makes the pulses worse. A line that is free to move through swivels can absorb some of that energy. A line that is bound, buried in the dirt, or locked between two fixed points takes the shake in the connections.',
        },
        {
          type: 'p',
          text: 'Restraint is not the same as a bind. A restraint stops a failed line from whipping. A bind is a connection that will not come together by hand because the iron is out of line. The first belongs on the job. The second is a rig-up error. Supports under the iron keep it from sinking and creating that bind during the stage.',
        },
        {
          type: 'p',
          text: 'The judgement call during pumping is what the movement means. A small, regular shake at the swivel is expected. A line that walks, a union that starts to weep only while the pumps are at rate, or a restraint that has gone slack is a stop-and-look. People stay out of the restricted area while that call is made.',
        },
      ],
    },
    {
      id: 'iron-s-balls',
      heading: 'Ball sealers, injectors, and the check valve',
      blocks: [
        {
          type: 'p',
          text: 'Ball sealers ride the fluid to the perforations that are taking fluid, seat, and send later fluid to another perforation. Design needs the fluid volume, the rate, the perforation count, the ball count, the fluid density, and the ball density. If rate is too low and the ball is heavier than the fluid, the ball falls faster than the fluid carries it. If the ball is lighter than the fluid, a low rate can let the ball float back.',
        },
        {
          type: 'p',
          text: 'A mechanical injector puts balls into the line against pressure. It does not depend on gravity. Ball sizes on the course injector run from 5/8 inch to 1 1/4 inch. A flapper check passes balls more readily than a dart check. Confirm the check, the valve bores, and the wellhead path will pass the ball before the first ball is dropped.',
        },
        {
          type: 'p',
          text: 'A successful ball-out often shows a pressure rise as balls seat. No pressure change can mean the balls missed, the rate was too low, or the balls never seated. Rate, ball count, and whether the injector fired are what separate those look-alikes.',
        },
        {
          type: 'p',
          text: 'After the job, balls either float to surface or fall to the rathole. Catch floating balls before the choke. If the well must be swabbed, let the balls fall so they do not stick the swab. Soluble balls are used when the procedure wants the balls to disappear in water-based fluid. They are not a substitute for a rate and density check.',
        },
      ],
    },
    {
      id: 'iron-s-judge',
      heading: 'The judgement call before the test',
      blocks: [
        {
          type: 'p',
          text: 'Before the test, write three numbers: the smallest bore, the lowest pressure stamp, and the service class. Then write the planned rate and the planned treating pressure. If rate exceeds the smallest-bore limit, add iron or cut rate. If pressure exceeds the lowest stamp, change iron or cut the plan. If the service class is wrong, change iron. A test does not repair any of those three misses.',
        },
        {
          type: 'p',
          text: 'After an overpressure, the iron stays out until the owner’s procedure clears it. A later test does not restore a stamp that was exceeded.',
        },
        {
          type: 'callout',
          tone: 'amber',
          title: 'Do not average a split',
          body: 'If one line is at 22 BPM and the other is at 14 BPM, the average of 18 BPM does not make both lines acceptable. The 22 BPM line is the one that is washing.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'iron-s-uneven',
      title: 'An uneven split on two 3 inch lines',
      scenario: 'Two 3.00 inch lines are carrying 40 BPM. The manifold meters show 24 BPM on line A and 16 BPM on line B. Is the pad inside the iron limit?',
      formula: 'Check each line against 2 × ID × ID = 18 BPM, and check velocity on that line.',
      steps: [
        { label: 'Pad total', detail: '24 + 16 = 40 BPM. The total matches the plan.' },
        { label: 'Line A', detail: '24 BPM is above 18 BPM. Velocity is 45.8 ft/s, above 35 ft/s.' },
        { label: 'Line B', detail: '16 BPM is under 18 BPM. Velocity is 30.5 ft/s.' },
        { label: 'Decision', detail: 'The pad is not balanced. Cut rate or open the restriction on line B, and do not keep pumping line A at 24 BPM.' },
      ],
      answer: 'No. Line A is over the limit even though the pad total looks like a two-line job.',
    },
    {
      id: 'iron-s-simul',
      title: 'Simul-frac iron count',
      scenario: 'Two wells will be pumped at the same time, 40 BPM each, 80 BPM total. Each well is rigged with 3.00 inch iron limited to 18 BPM. How many lines must be in service?',
      formula: 'Lines per well = well rate ÷ 18, rounded up. Pad lines = the sum, because both wells are live together.',
      steps: [
        { label: 'Per well', detail: '40 ÷ 18 = 2.22, so 3 lines per well.' },
        { label: 'Pad', detail: '3 + 3 = 6 lines in service at the same time.' },
        { label: 'Zipper comparison', detail: 'A zipper stage at 40 BPM would need only 3 lines, moved from well to well. That zipper count does not cover simul-frac.' },
        { label: 'Decision', detail: 'Rig 6 lines, or use larger-bore iron that still stays inside its own limit on each well.' },
      ],
      answer: 'Six lines, three on each well, while both wells are being pumped.',
    },
    {
      id: 'iron-s-bore',
      title: 'Joint velocity hides a small valve bore',
      scenario: 'A 3.00 inch line is pumping 16 BPM. The joint calculation is under 18 BPM. A plug valve in that line has a 2.56 inch bore. What is the velocity through the valve, and what do you do?',
      formula: 'Use the smallest bore in the velocity calculation.',
      steps: [
        { label: 'Joint', detail: '16 BPM in 3.00 inch iron is 30.5 ft/s, under the limit.' },
        { label: 'Valve', detail: '16 BPM in 2.56 inch iron is 41.9 ft/s. The valve rule-of-thumb rate is 13.11 BPM.' },
        { label: 'Decision', detail: 'The valve is the binding limit. Change to a valve with a larger bore, or cut the rate to 13 BPM or less through that valve.' },
      ],
      answer: '41.9 ft/s through the valve. Change the valve or cut the rate.',
    },
    {
      id: 'iron-s-sour-pressure',
      title: 'Sour rating against a 9,800 psi plan',
      scenario: 'A sour well is planned at 9,800 psi. The iron is marked sour gas, Figure 1502, and the stamp reads 10,000 psi. A later stage is expected to reach 10,400 psi.',
      formula: 'Treating pressure stays at or below the sour stamp. The standard-service 15,000 psi rating does not apply.',
      steps: [
        { label: 'First stage', detail: '9,800 psi is under the 10,000 psi sour stamp.' },
        { label: 'Later stage', detail: '10,400 psi is above 10,000 psi.' },
        { label: 'Decision', detail: 'The first stage can be tested and pumped only if every other piece is also at least 10,000 psi sour. The later stage needs higher-rated sour iron, or a lower pressure plan. Do not use the 15,000 psi standard rating to clear 10,400 psi.' },
      ],
      answer: 'Hold the later stage. Sour Figure 1502 at 10,000 psi does not cover 10,400 psi.',
    },
    {
      id: 'iron-s-ball-density',
      title: 'Ball density against the carrying fluid',
      scenario: 'Ball sealers are 1.20 specific gravity. The carrying fluid is 8.60 lb/gal. Rate falls during a pump problem. What happens to the balls, and what is the decision?',
      formula: 'Ball density, lb/gal = specific gravity × 8.33. Compare with fluid density.',
      steps: [
        { label: 'Ball density', detail: '1.20 × 8.33 = 10.00 lb/gal.' },
        { label: 'Compare', detail: '10.00 lb/gal is heavier than 8.60 lb/gal, so the balls sink when the carrying rate is too low.' },
        { label: 'Decision', detail: 'Do not drop balls into a falling rate. Restore the rate the diversion plan requires, or hold the balls. After the job, expect these balls to fall rather than float.' },
      ],
      answer: 'The balls are heavier than the fluid. Hold them until rate is back, and expect them to fall when pumping stops.',
    },
  ],
  troubleshooting: [
    {
      see: 'Wellhead treating pressure is steady, but one line meter reads high and another reads low',
      cause: 'The split is uneven. One line is over its velocity limit even though pad rate and wellhead pressure look normal',
      action: 'Treat the high line as the problem. Find the restriction on the low line. Do not raise pad rate.',
    },
    {
      see: 'Wellhead pressure climbs while pad rate falls, and every line meter falls together',
      cause: 'The restriction is downstream of the manifold, such as a screenout or a closed wellhead valve, not an iron split',
      action: 'Follow the screenout procedure. Do not add iron to chase a pressure rise that every line shares.',
    },
    {
      see: 'Pressure rises after balls are dropped, then falls back with no lasting change',
      cause: 'Balls seated briefly and then left the perforations, or the rise was a rate change rather than diversion',
      action: 'Compare the pressure trace with rate and with the injector count. Do not call diversion from the pressure bump alone.',
    },
    {
      see: 'Pressure does not change after the planned ball count',
      cause: 'Balls did not seat: rate too low, density mismatch, balls hung in a dart check, or perforations already taking fluid evenly',
      action: 'Confirm the injector fired, the check passed the balls, and the rate stayed up. Then decide whether another ball stage is warranted.',
    },
    {
      see: 'A union weeps only while the pumps are at rate, and holds during the static test',
      cause: 'Vibration or a bind is working the union loose, or slurry is cutting a seal that held water',
      action: 'Shut down and bleed. Check alignment, restraints, and the seal. Do not hammer the union while it is weeping under rate.',
    },
    {
      see: 'Washouts show up on the sour well and not on the sweet well that used the same iron last week',
      cause: 'Standard iron was left on the sour job, or sour iron was run past its lower sour rating',
      action: 'Stop. Confirm sour marks and sour ratings on every piece before any more pumping.',
    },
  ],
  selfCheck: [
    {
      question: 'What relationship turns rate and inside diameter into velocity?',
      answer: 'Velocity equals volumetric rate divided by flow area. The calculator uses BPM, 5.6146, and the inside diameter.',
    },
    {
      question: 'Why does 2 × ID × ID work as a field shortcut?',
      answer: 'At that rate the calculator velocity is about 34.3 ft/s, just under the course 35 ft/s abrasive limit.',
    },
    {
      question: 'Two 3 inch lines carry 40 BPM, split 24 and 16. Is the average of 20 BPM the number that matters?',
      answer: 'No. The 24 BPM line is over the 18 BPM limit. The average hides the overloaded line.',
    },
    {
      question: 'Why does a simul-frac pad need more lines than a zipper stage at the same per-well rate?',
      answer: 'Both wells are live at the same time, so each well needs its own lines in service together.',
    },
    {
      question: 'The joint calculation looks acceptable, yet a smaller valve sits in that same line. Which opening governs?',
      answer: 'The smaller valve bore. Velocity is set by the tightest opening in the path.',
    },
    {
      question: 'Why is the 15,000 psi standard rating the wrong number on sour Figure 1502?',
      answer: 'The sour-gas rating on that chart is 10,000 psi. The stamp on the sour part governs.',
    },
    {
      question: 'Balls are heavier than the fluid and the rate is falling. What do you do?',
      answer: 'Hold the balls until the carrying rate is restored. At low rate the balls will sink instead of riding to the perforations.',
    },
    {
      question: 'Wellhead pressure rises and every line rate falls together. Is that an iron-balance problem?',
      answer: 'No. A shared pressure rise with every line falling points downstream, such as a screenout. An iron split shows one line taking more rate than another.',
    },
  ],
  calculatorLinks: IRON_LINKS,
  keywords: 'iron seasoned zipper simul-frac sour acid ball sealer diversion manifold erosion balance valve bore',
};
