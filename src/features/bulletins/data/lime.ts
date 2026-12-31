import type { FieldBulletin } from '../types';

export const LIME_BULLETIN: FieldBulletin = {
  id: 'lime',
  section: 'lime',
  level: 'experienced',
  topic: 'lime',
  sectionLabel: 'LIME',
  title: 'Metering Calibration, K-Factors & 4–20 mA Instrumentation',
  subtitle: 'Correction vectors, K-factor throughput, mag vs micromotion, and transducer scaling',
  readMinutes: 14,
  accent: '#9d174d',
  accentSoft: '#fce7f3',
  presentation: 'manual',
  outcomes: [
    'Recalculate a K-factor from a micromotion reference and a mag pickup.',
    'Convert a 4–20 mA signal to pressure and back.',
    'Turn a pulse frequency and tooth count into pinion RPM.',
  ],
  tldr: [
    'Net multiplier = raw meter scale × fine calibration factor. Change one knob at a time.',
    'New K-factor = old K × (micromotion GPM ÷ mag-pickup GPM). Trust the reference meter.',
    '4–20 mA span is 16 mA. PSI = (mA − 4) ÷ 16 × transducer rating.',
  ],
  concepts: [
    'Every chemical rate comes from a meter, a K-factor, and a correction vector.',
    'K-factor is pulses per engineering unit.',
    'A micromotion is the reference when it disagrees with a mag pickup.',
    'A 4–20 mA loop uses a 16 mA span.',
    'Pinion RPM comes from pulse frequency and tooth count.',
  ],
  safety: [
    {
      tone: 'amber',
      title: 'Never calibrate on a guessed rate',
      body: 'A bad K-factor silently overdoses or underdoses every gallon of the stage. Recheck with a timed catch after any K change.',
    },
    {
      tone: 'red',
      title: 'Treat a dead pressure loop as a well-control problem',
      body: 'If treating pressure and the transducer disagree, stop and verify with a backup gauge before continuing to pump.',
    },
  ],
  sections: [
    {
      id: 'lime-vector',
      heading: 'Correction vectors',
      blocks: [
        {
          type: 'p',
          text: 'LIME is the liquid-additive metering skid. Every chemical rate the blender thinks it is pumping comes from a meter, a K-factor, and a correction vector. A correction vector is the product of the raw scale and the fine adjust. If either is left at yesterday’s number, every GPT on the ticket is wrong by that same multiplier.',
        },
        {
          type: 'p',
          text: 'Change one knob at a time. If the raw scale and the fine adjust are both moved, the next catch cannot tell which knob caused the change. Write the old vector, the new vector, and the catch that justified the change.',
        },
        {
          type: 'formula',
          expression: 'Net multiplier = raw meter scale × fine calibration factor',
          variables: [
            { symbol: 'raw meter scale', meaning: 'The base scale on the channel' },
            { symbol: 'fine calibration factor', meaning: 'The trim left from the last catch' },
          ],
        },
        {
          type: 'p',
          text: 'A vector of 1.00 means the displayed rate is the meter rate. A vector of 1.05 means the displayed rate is 5 percent high if the meter itself is right. Do not use the vector to hide a meter that disagrees with a timed catch. Fix the meter or the K-factor, then trim.',
        },
      ],
    },
    {
      id: 'lime-k',
      heading: 'K-factor and throughput',
      blocks: [
        {
          type: 'p',
          text: 'K-factor is pulses per engineering unit. In this app, throughput GPM = (Hz ÷ K) × 60 when K is pulses per gallon. Always confirm the K-factor units on the meter faceplate. A K entered as pulses per gallon and a K entered as pulses per barrel are not the same number.',
        },
        {
          type: 'formula',
          expression: 'GPM = (Hz ÷ K) × 60',
          variables: [
            { symbol: 'Hz', meaning: 'Pulse frequency in pulses per second' },
            { symbol: 'K', meaning: 'Pulses per gallon' },
          ],
        },
        {
          type: 'p',
          text: 'If K is too high, the displayed GPM is too low for the same pulse rate. The pump then has to run faster to show the setpoint, and the real chemical rate is high. If K is too low, the displayed GPM is too high, and the real chemical rate is low.',
        },
        {
          type: 'p',
          text: 'Raising K lowers the displayed rate for the same frequency. Lowering K raises the displayed rate. Check the faceplate units before a K from another meter is copied onto this one. The worked recalibrations later in this handbook show both directions.',
        },
        {
          type: 'table',
          table: {
            caption: 'What a K change does to the displayed rate',
            headers: ['Change', 'Same pulse frequency', 'Real chemical rate if the pump chases the display'],
            rows: [
              ['K entered too high', 'Displayed GPM reads low', 'Pump speeds up and overdoses'],
              ['K entered too low', 'Displayed GPM reads high', 'Pump slows down and underdoses'],
              ['K units copied from another meter', 'Display does not match the catch', 'Stop and confirm the faceplate'],
            ],
          },
        },
      ],
    },
    {
      id: 'lime-recal',
      heading: 'Recalibrating from a reference meter',
      blocks: [
        {
          type: 'p',
          text: 'To recalibrate from a reference micromotion against a mag pickup: new K = old K × (micromotion rate ÷ mag rate). Trust the reference meter. If the mag reads low, K goes up so the displayed rate comes down into agreement. Follow the meter’s K definition on location if that meter uses the inverse convention.',
        },
        { type: 'figure', figure: 'bucket-fill-time' },
        {
          type: 'formula',
          expression: 'Corrected K = previous K × reference rate ÷ mag rate',
          variables: [
            { symbol: 'micromotion GPM', meaning: 'Rate on the reference meter' },
            { symbol: 'mag GPM', meaning: 'Rate on the mag pickup being checked' },
          ],
        },
        {
          type: 'p',
          text: 'The first worked example starts at K = 0.058, with the reference meter above the mag pickup. The ratio raises K to 0.0611.',
        },
        {
          type: 'p',
          text: 'The second worked example starts at K = 0.164, with the mag pickup above the reference meter. The ratio lowers K to 0.150.',
        },
        {
          type: 'p',
          text: 'After any K change, recheck with a timed catch. A bucket that fills faster than the estimate means the delivered rate is above the displayed setpoint. Do not calibrate on a guessed rate.',
        },
      ],
    },
    {
      id: 'lime-loop',
      heading: '4–20 mA loops and pressure transducers',
      blocks: [
        {
          type: 'p',
          text: 'A 4–20 mA loop is linear. 4 mA is the device minimum and 20 mA is the maximum. The span is 16 mA. Scaled value = ((max − min) ÷ 16) × (mA − 4) + min. For a 0 to 15,000 psi channel, each milliamp above 4 mA is 15,000 ÷ 16 = 937.5 psi.',
        },
        {
          type: 'formula',
          expression: 'PSI = (mA − 4) ÷ 16 × transducer rating',
          variables: [
            { symbol: 'mA', meaning: 'Loop current' },
            { symbol: 'transducer rating', meaning: 'Full-scale pressure of that transducer' },
          ],
        },
        {
          type: 'p',
          text: 'Pressure transducers use the same span. mA = (PSI ÷ rating) × 16 + 4. A 15,000 psi transducer at 12,000 psi is 12,000 ÷ 15,000 = 0.80 of span. 0.80 × 16 = 12.8, and 12.8 + 4 = 16.8 mA.',
        },
        {
          type: 'p',
          text: 'The reverse check later uses a 20,000 psi transducer and lands on 12,500 psi. A 15,000 psi transducer and a 20,000 psi transducer at the same milliamp reading are not at the same pressure.',
        },
        {
          type: 'table',
          table: {
            caption: 'Pressure from loop current on a 0 to 15,000 psi channel',
            headers: ['Loop current', 'Span above 4 mA', 'Pressure, psi'],
            rows: [
              ['4.0 mA', '0.0 mA', '0'],
              ['12.0 mA', '8.0 mA', '7,500'],
              ['16.8 mA', '12.8 mA', '12,000'],
              ['20.0 mA', '16.0 mA', '15,000'],
            ],
          },
        },
        {
          type: 'p',
          text: 'A pressure reading of 0 or a reading pegged at max is a loop check, not a treating-pressure call. Look for an open loop, swapped 4–20 wires, the wrong transducer rating, or a failed transmitter. Measure the loop current. Live zero is 4 mA. Full scale is 20 mA.',
        },
      ],
    },
    {
      id: 'lime-pinion',
      heading: 'Pinion speed from a pulse pickup',
      blocks: [
        {
          type: 'p',
          text: 'Pinion speed in RPM = pulse frequency × 60 ÷ gear teeth. A pickup showing 665 pulses per second on a 40-tooth gear is 665 × 60 = 39,900 pulses per minute. 39,900 ÷ 40 = 997.5 RPM.',
        },
        {
          type: 'formula',
          expression: 'Pinion RPM = Hz × 60 ÷ teeth',
          variables: [
            { symbol: 'Hz', meaning: 'Pulses per second' },
            { symbol: 'teeth', meaning: 'Tooth count on the gear the pickup sees' },
          ],
        },
        {
          type: 'p',
          text: 'That RPM feeds the transmission and pump-rate cards. A wrong tooth count makes every rate calculated from pinion speed wrong. If pinion RPM jumps or reads double, confirm the tooth count, set the pickup gap, and compare RPM with engine RPM divided by gear ratio.',
        },
        {
          type: 'table',
          table: {
            caption: 'Pinion RPM from 665 pulses per second',
            headers: ['Tooth count', 'Pinion RPM'],
            rows: [
              ['20', '1,995'],
              ['40', '997.5'],
              ['80', '498.75'],
            ],
          },
        },
        {
          type: 'p',
          text: 'A tooth count entered as half the real count doubles the displayed RPM. A noisy pickup gap can add pulses and make RPM jump. Fix the pickup before the pump rate calculated from that RPM is trusted.',
        },
      ],
    },
    {
      id: 'lime-disagree',
      heading: 'When the meters disagree',
      blocks: [
        {
          type: 'p',
          text: 'If chemical GPM disagrees with the bucket test, check the K-factor, the mag pickup, and any correction vector left from the last job. Run the catch first, then correct K from the reference meter. Do not fix a bad meter by changing the GPT on the ticket.',
        },
        {
          type: 'p',
          text: 'A treating-pressure display that disagrees with the transducer is a stop-and-check. Confirm the well with a backup gauge before pumping continues. A dead pressure loop is a well-control problem. Do not keep pumping on a pressure number that cannot be confirmed.',
        },
        {
          type: 'p',
          text: 'On the handoff, say the channel, the K-factor, the correction vector, and whether the last catch agreed. “FR K is 0.0611, vector 1.00, last catch agreed” is a usable call. “Meters are fine” is not.',
        },
        {
          type: 'p',
          text: 'Write the transducer rating with every pressure call that came from a loop. 16.8 mA is 12,000 psi on a 15,000 psi transducer and 16,000 psi on a 20,000 psi transducer. The milliamp reading alone is not a pressure.',
        },
      ],
    },
    {
      id: 'lime-ticket',
      heading: 'Closing the calibration ticket',
      blocks: [
        {
          type: 'p',
          text: 'After a calibration, write the old K, the new K, the two meter rates, and the catch that confirmed the change. A K change with no catch is not finished.',
        },
        {
          type: 'p',
          text: 'Write the transducer rating and the backup gauge reading if a pressure loop was checked. The next hand needs both numbers. A loop that was “checked” with no gauge reading cannot be reviewed.',
        },
        {
          type: 'p',
          text: 'Write the tooth count used for pinion RPM. If the count was changed, say why. A silent tooth-count change moves every rate that depends on pinion speed.',
        },
        {
          type: 'list',
          items: [
            'Record old K, new K, and the reference rates.',
            'Record the timed catch after the K change.',
            'Record transducer rating with any loop pressure.',
            'Record the tooth count used for pinion RPM.',
          ],
        },
        {
          type: 'p',
          text: 'The next job starts from the K-factors and vectors actually left in the skid. Read them before the first chemical is pumped. A handwritten correction that never reached the skid is not a correction.',
        },
        {
          type: 'p',
          text: 'If two channels were calibrated, write each channel separately. A good friction-reducer catch does not prove the gel channel is right. Each meter has its own K, its own vector, and its own catch.',
        },
      ],
    },
    {
      id: 'lime-catch',
      heading: 'Using a timed catch after a K change',
      blocks: [
        {
          type: 'p',
          text: 'A timed catch is the field check on the displayed rate. Catch a known volume, time it, and compare the delivered rate with the display. If the catch and the display disagree, the K-factor or the vector is still wrong. Do not start the stage on a display that failed the catch.',
        },
        {
          type: 'p',
          text: 'The bucket-fill figure shows the same idea from the other side: a higher rate fills the same catch faster. An early finish means the delivered rate is above the setpoint. A late finish means the delivered rate is below it.',
        },
        {
          type: 'p',
          text: 'Do the catch at a rate near the rate the stage will use. A meter that agrees at a low rate can still disagree at the stage rate. Write the catch rate, the catch volume, the seconds, and the displayed GPM.',
        },
        {
          type: 'p',
          text: 'If the catch agrees and the strap does not, the meter may be right and the tote factor or the lineup may be wrong. Check the strap and the valves before changing K again. Two corrections in a row, one for the catch and one for the strap, can hide the real miss.',
        },
        {
          type: 'list',
          items: [
            'Catch at a rate near the stage rate.',
            'Write volume, seconds, and displayed GPM.',
            'Change K only after the catch disagrees with the display.',
            'Check the strap before a second K change.',
          ],
        },
      ],
    },
    {
      id: 'lime-rating',
      heading: 'Transducer rating is part of the pressure',
      blocks: [
        {
          type: 'p',
          text: 'The same loop current is a different pressure on a different transducer. The worked transducer example puts 12,000 psi at 16.8 mA on a 15,000 psi instrument. On a 20,000 psi transducer, 16.8 mA is (16.8 − 4) ÷ 16 × 20,000 = 16,000 psi. Read the rating on the transducer before the milliamp reading is turned into psi.',
        },
        {
          type: 'p',
          text: 'A channel scaled for the wrong rating will look calm while the well is not. If the backup gauge and the loop disagree by more than the gauge tolerance, stop and find out which instrument is wrong. Do not average the two pressures.',
        },
        {
          type: 'p',
          text: '4 mA is zero only if the loop is healthy. An open loop can also read near zero, or it can peg. A pressure that suddenly goes to zero while the pumps are still loaded is a loop failure until a gauge proves otherwise.',
        },
        {
          type: 'p',
          text: 'Write the rating, the milliamps, the calculated psi, and the backup gauge on the same line. The next hand can then see whether the loop and the gauge agreed.',
        },
        {
          type: 'p',
          text: 'A 12.0 mA reading is halfway up a 16 mA span, so it is half of full scale. On a 15,000 psi channel that is 7,500 psi. On a 10,000 psi channel the same 12.0 mA is 5,000 psi. Halfway on the loop is not a fixed pressure.',
        },
        {
          type: 'p',
          text: 'If a transducer is changed during the job, change the channel rating before pumping resumes. Leaving the old rating on the new transducer makes every pressure after the swap wrong by the ratio of the two ratings.',
        },
        {
          type: 'p',
          text: 'Pinion RPM has the same kind of hidden input. A pickup moved to a gear with a different tooth count needs the new tooth count before the RPM is used. The frequency can stay the same while the RPM changes.',
        },
        {
          type: 'p',
          text: 'After either change, compare the new reading with a second source before the number is used to set rate or to call treating pressure. One instrument that was just changed is not yet a confirmed reading.',
        },
        {
          type: 'p',
          text: 'Keep the calibration call short enough to repeat: channel, old K, new K, catch result, transducer rating, and backup gauge if pressure was checked. If any of those is missing, the handoff is not finished.',
        },
        {
          type: 'p',
          text: 'A K-factor written without the meter it belongs to will be entered on the wrong channel. Name the chemical and the meter with every K. “Gel mag K is now 0.150” is usable. “K is 0.150” is not.',
        },
      ],
    },
  ],
  examples: [
    {
      id: 'lime-k-recal',
      title: 'K-factor recalibration from micromotion vs mag pickup',
      scenario: 'Old K-factor is 0.058. The micromotion reads 2.00 GPM while the mag pickup reads 1.90 GPM. What K-factor should you enter?',
      formula: 'New K = old K × (micromotion GPM ÷ mag GPM).',
      steps: [
        { label: 'Rate ratio', detail: '2.00 ÷ 1.90 = 1.05263.' },
        { label: 'Scale the old K', detail: '0.058 × 1.05263 = 0.06105.' },
      ],
      answer: 'New K-factor 0.0611',
    },
    {
      id: 'lime-k-recal-high',
      title: 'K-factor when the mag reads high',
      scenario: 'Old K is 0.164. Micromotion is 1.10 GPM and the mag pickup is 1.20 GPM.',
      formula: 'New K = old K × (micromotion ÷ mag).',
      steps: [
        { label: 'Rate ratio', detail: '1.10 ÷ 1.20 = 0.91667.' },
        { label: 'Scale', detail: '0.164 × 0.91667 = 0.1503.' },
      ],
      answer: 'New K-factor 0.150',
    },
    {
      id: 'lime-transducer-ma',
      title: 'Pressure transducer: PSI to mA and back',
      scenario: 'A 15,000 psi transducer is on a fluid end at 12,000 psi. Later the same family of loop shows 14.0 mA on a 20,000 psi transducer. Convert both ways.',
      formula: 'mA = (PSI ÷ rating) × 16 + 4. PSI = (mA − 4) ÷ 16 × rating.',
      steps: [
        { label: 'Fraction of span', detail: '12,000 ÷ 15,000 = 0.80.' },
        { label: 'mA', detail: '0.80 × 16 = 12.8. Then 12.8 + 4 = 16.8 mA.' },
        { label: 'Reverse on the 20k transducer', detail: '14.0 − 4 = 10.0 mA of span. 10.0 ÷ 16 = 0.625.' },
        { label: 'PSI', detail: '0.625 × 20,000 = 12,500 psi.' },
      ],
      answer: '16.8 mA at 12,000 psi on a 15k transducer; 12,500 psi at 14.0 mA on a 20k transducer',
    },
    {
      id: 'lime-analog-pinion',
      title: '4–20 mA analog scale and pinion speed',
      scenario: 'A 0–15,000 psi channel reads 12.0 mA. Separately, a pickup shows 665 pulses/sec on a 40-tooth gear. Find scaled PSI and pinion RPM.',
      formula: 'Scaled = ((max − min) ÷ 16) × (mA − 4) + min. Pinion RPM = Hz × 60 ÷ teeth.',
      steps: [
        { label: 'PSI per mA', detail: '15,000 ÷ 16 = 937.5 psi/mA.' },
        { label: 'Span above 4 mA', detail: '12.0 − 4.0 = 8.0 mA.' },
        { label: 'Scaled pressure', detail: '937.5 × 8.0 = 7,500 psi.' },
        { label: 'Pinion RPM', detail: '665 × 60 = 39,900 pulses/min. 39,900 ÷ 40 = 997.5 RPM.' },
      ],
      answer: '7,500 psi on the analog channel; 997.5 RPM pinion speed',
    },
  ],
  troubleshooting: [
    {
      see: 'Chemical GPM disagrees with the bucket test',
      cause: 'Wrong K-factor, failed mag pickup, or a correction vector left from the last job',
      action: 'Bucket-test, then recalibrate K from the reference meter. Do not change GPT to hide a bad meter.',
    },
    {
      see: 'Pressure reads 0 or pegged at max',
      cause: 'Open loop, swapped 4–20 wires, wrong transducer rating, or a failed transmitter',
      action: 'Check mA with a meter. 4 mA should be zero pressure; 20 mA should be full scale.',
    },
    {
      see: 'Pinion RPM jumps or reads double',
      cause: 'Wrong tooth count, noisy pickup gap, or a damaged gear tooth',
      action: 'Confirm teeth, set the pickup gap, and compare RPM to engine RPM ÷ gear ratio.',
    },
  ],
  selfCheck: [
    {
      question: 'Old K is 0.058. Micromotion reads 2.00 GPM and the mag reads 1.90 GPM. What is the new K?',
      answer: '0.0611.',
    },
    {
      question: 'Old K is 0.164. Micromotion reads 1.10 GPM and the mag reads 1.20 GPM. What is the new K?',
      answer: '0.150.',
    },
    {
      question: 'What loop current should a 15,000 psi transducer show at 12,000 psi?',
      answer: '16.8 mA.',
    },
    {
      question: 'A 0 to 15,000 psi channel reads 12.0 mA. What pressure is that?',
      answer: '7,500 psi.',
    },
    {
      question: 'A pickup shows 665 pulses per second on a 40-tooth gear. What is pinion RPM?',
      answer: '997.5 RPM.',
    },
    {
      question: 'Treating pressure and the transducer disagree. What do you do?',
      answer: 'Stop. Use a backup gauge to confirm well pressure before the job continues.',
    },
  ],
  calculatorLinks: [
    { label: 'Open LIME calculators', tab: 'lime' },
    { label: 'K-Factor Recalibration', tab: 'lime', toolId: 'lime__k-factor-recalibration-tool' },
    { label: 'Pressure Transducer Converter', tab: 'lime', toolId: 'lime__pressure-transducer-4-20ma-psi-dual-converter' },
  ],
  keywords: 'lime k-factor micromotion mag pickup 4-20 ma analog transducer psi pinion pulse calibration',
};
