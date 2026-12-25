import type { FieldBulletin } from '../types';

export const LIME_BULLETIN: FieldBulletin = {
  id: 'lime',
  section: 'lime',
  level: 'experienced',
  topic: 'lime',
  sectionLabel: 'LIME',
  title: 'Metering Calibration, K-Factors & 4–20 mA Instrumentation',
  subtitle: 'Correction vectors, K-factor throughput, mag vs micromotion, and transducer scaling',
  readMinutes: 5,
  accent: '#9d174d',
  accentSoft: '#fce7f3',
  tldr: [
    'Net multiplier = raw meter scale × fine calibration factor. Change one knob at a time.',
    'New K-factor = old K × (micromotion GPM ÷ mag-pickup GPM). Trust the reference meter.',
    '4–20 mA span is 16 mA. PSI = (mA − 4) ÷ 16 × transducer rating.'
  ],
  concepts: [
    'LIME is the liquid-additive metering skid. Every chemical rate the blender thinks it is pumping comes from a meter, a K-factor, and a correction vector.',
    'A correction vector is the product of the raw scale and the fine adjust. If either is left at yesterday’s number, every GPT on the ticket is wrong by that same multiplier.',
    'K-factor is pulses per engineering unit. In this app, throughput GPM = (Hz ÷ K) × 60 when K is pulses per gallon. Always confirm the K-factor units on the meter faceplate.',
    'To recalibrate from a reference micromotion against a mag pickup: new K = old K × (micromotion rate ÷ mag rate). If the mag reads low, K goes up so the displayed rate comes down into agreement — follow the meter’s K definition on location.',
    'A 4–20 mA loop is linear: 4 mA is the device minimum and 20 mA is the maximum. Scaled value = ((max − min) ÷ 16) × (mA − 4) + min.',
    'Pressure transducers use the same span. mA = (PSI ÷ rating) × 16 + 4. A 15,000 psi transducer at 12,000 psi should read 16.8 mA.',
    'Pinion speed (RPM) = pulse frequency (pulses/sec) × 60 ÷ gear teeth. That RPM feeds the transmission and pump-rate cards in the HP section.'
  ],
  examples: [
    {
      id: 'lime-k-recal',
      title: 'K-factor recalibration from micromotion vs mag pickup',
      scenario:
        'Old K-factor is 0.058. The micromotion reads 2.00 GPM while the mag pickup reads 1.90 GPM. What K-factor should you enter?',
      formula: 'New K = Old K × (Micromotion GPM ÷ Mag GPM)',
      steps: [
        { label: 'Step 1 — Rate ratio', detail: '2.00 ÷ 1.90 = 1.05263.' },
        { label: 'Step 2 — Scale the old K', detail: '0.058 × 1.05263 = 0.06105.' }
      ],
      answer: 'New K-factor 0.0611',
    },
    {
      id: 'lime-k-recal-high',
      title: 'K-factor when the mag reads high',
      scenario:
        'Old K is 0.164. Micromotion is 1.10 GPM and the mag pickup is 1.20 GPM.',
      formula: 'New K = Old K × (Micromotion ÷ Mag)',
      steps: [
        { label: 'Step 1 — Rate ratio', detail: '1.10 ÷ 1.20 = 0.91667.' },
        { label: 'Step 2 — Scale', detail: '0.164 × 0.91667 = 0.1503.' }
      ],
      answer: 'New K-factor 0.150',
    },
    {
      id: 'lime-transducer-ma',
      title: 'Pressure transducer: PSI to mA and back',
      scenario:
        'A 15,000 psi transducer is on a fluid end at 12,000 psi. Later the same family of loop shows 14.0 mA on a 20,000 psi transducer. Convert both ways.',
      formula: 'mA = (PSI ÷ rating) × 16 + 4. PSI = (mA − 4) ÷ 16 × rating.',
      steps: [
        { label: 'Step 1 — Fraction of span', detail: '12,000 ÷ 15,000 = 0.80.' },
        { label: 'Step 2 — mA', detail: '0.80 × 16 = 12.8. Then 12.8 + 4 = 16.8 mA.' },
        { label: 'Step 3 — Reverse on the 20k transducer', detail: '14.0 − 4 = 10.0 mA of span. 10.0 ÷ 16 = 0.625.' },
        { label: 'Step 4 — PSI', detail: '0.625 × 20,000 = 12,500 psi.' }
      ],
      answer: '16.8 mA at 12,000 psi on a 15k transducer; 12,500 psi at 14.0 mA on a 20k transducer',
    },
    {
      id: 'lime-analog-pinion',
      title: '4–20 mA analog scale and pinion speed',
      scenario:
        'A 0–15,000 psi channel reads 12.0 mA. Separately, a pickup shows 665 pulses/sec on a 40-tooth gear. Find scaled PSI and pinion RPM.',
      formula:
        'Scaled = ((max − min) ÷ 16) × (mA − 4) + min. Pinion RPM = Hz × 60 ÷ teeth.',
      steps: [
        { label: 'Step 1 — PSI per mA', detail: '15,000 ÷ 16 = 937.5 psi/mA.' },
        { label: 'Step 2 — Span above 4 mA', detail: '12.0 − 4.0 = 8.0 mA.' },
        { label: 'Step 3 — Scaled pressure', detail: '937.5 × 8.0 = 7,500 psi.' },
        { label: 'Step 4 — Pinion RPM', detail: '665 × 60 = 39,900 pulses/min. 39,900 ÷ 40 = 997.5 RPM.' }
      ],
      answer: '7,500 psi on the analog channel; 997.5 RPM pinion speed',
    }
  ],
  troubleshooting: [
    {
      see: 'Chemical GPM disagrees with the bucket test',
      cause: 'Wrong K-factor, failed mag pickup, or a correction vector left from the last job',
      action: 'Bucket-test, then recalibrate K from the reference meter. Do not “fix” a bad meter with GPT.',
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
    }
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
    }
  ],
  sections: [
    {
      "id": "lime-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "LIME is the liquid-additive metering skid. Every chemical rate the blender thinks it is pumping comes from a meter, a K-factor, and a correction vector."
        }
      ]
    },
    {
      "id": "lime-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "A correction vector is the product of the raw scale and the fine adjust. If either is left at yesterday’s number, every GPT on the ticket is wrong by that same multiplier."
        },
        {
          "type": "p",
          "text": "K-factor is pulses per engineering unit. In this app, throughput GPM = (Hz ÷ K) × 60 when K is pulses per gallon. Always confirm the K-factor units on the meter faceplate."
        },
        {
          "type": "p",
          "text": "Worked example, K-factor recalibration from micromotion vs mag pickup. Old K-factor is 0.058. The micromotion reads 2.00 GPM while the mag pickup reads 1.90 GPM. What K-factor should you enter?"
        },
        {
          "type": "p",
          "text": "The relationship used is: New K = Old K × (Micromotion GPM ÷ Mag GPM)"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Rate ratio: 2.00 ÷ 1.90 = 1.05263. Step 2 — Scale the old K: 0.058 × 1.05263 = 0.06105."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: New K-factor 0.0611. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "lime-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "To recalibrate from a reference micromotion against a mag pickup: new K = old K × (micromotion rate ÷ mag rate). If the mag reads low, K goes up so the displayed rate comes down into agreement — follow the meter’s K definition on location."
        },
        {
          "type": "p",
          "text": "A 4–20 mA loop is linear: 4 mA is the device minimum and 20 mA is the maximum. Scaled value = ((max − min) ÷ 16) × (mA − 4) + min."
        }
      ]
    },
    {
      "id": "lime-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1: Chemical GPM disagrees with the bucket test. A likely cause is wrong K-factor, failed mag pickup, or a correction vector left from the last job. The action is bucket-test, then recalibrate K from the reference meter. Do not “fix” a bad meter with GPT."
        },
        {
          "type": "p",
          "text": "Trouble sign 2: Pressure reads 0 or pegged at max. A likely cause is open loop, swapped 4–20 wires, wrong transducer rating, or a failed transmitter. The action is check mA with a meter. 4 mA should be zero pressure; 20 mA should be full scale."
        },
        {
          "type": "p",
          "text": "Trouble sign 3: Pinion RPM jumps or reads double. A likely cause is wrong tooth count, noisy pickup gap, or a damaged gear tooth. The action is confirm teeth, set the pickup gap, and compare RPM to engine RPM ÷ gear ratio."
        },
        {
          "type": "p",
          "text": "Pressure transducers use the same span. mA = (PSI ÷ rating) × 16 + 4. A 15,000 psi transducer at 12,000 psi should read 16.8 mA."
        }
      ]
    },
    {
      "id": "lime-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example, K-factor when the mag reads high. Old K is 0.164. Micromotion is 1.10 GPM and the mag pickup is 1.20 GPM."
        },
        {
          "type": "p",
          "text": "The relationship used is: New K = Old K × (Micromotion ÷ Mag)"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Rate ratio: 1.10 ÷ 1.20 = 0.91667. Step 2 — Scale: 0.164 × 0.91667 = 0.1503."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: New K-factor 0.150. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, Pressure transducer: PSI to mA and back. A 15,000 psi transducer is on a fluid end at 12,000 psi. Later the same family of loop shows 14.0 mA on a 20,000 psi transducer. Convert both ways."
        },
        {
          "type": "p",
          "text": "The relationship used is: mA = (PSI ÷ rating) × 16 + 4. PSI = (mA − 4) ÷ 16 × rating."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — Fraction of span: 12,000 ÷ 15,000 = 0.80. Step 2 — mA: 0.80 × 16 = 12.8. Then 12.8 + 4 = 16.8 mA. Step 3 — Reverse on the 20k transducer: 14.0 − 4 = 10.0 mA of span. 10.0 ÷ 16 = 0.625. Step 4 — PSI: 0.625 × 20,000 = 12,500 psi."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 16.8 mA at 12,000 psi on a 15k transducer; 12,500 psi at 14.0 mA on a 20k transducer. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example, 4–20 mA analog scale and pinion speed. A 0–15,000 psi channel reads 12.0 mA. Separately, a pickup shows 665 pulses/sec on a 40-tooth gear. Find scaled PSI and pinion RPM."
        },
        {
          "type": "p",
          "text": "The relationship used is: Scaled = ((max − min) ÷ 16) × (mA − 4) + min. Pinion RPM = Hz × 60 ÷ teeth."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic in order. Step 1 — PSI per mA: 15,000 ÷ 16 = 937.5 psi/mA. Step 2 — Span above 4 mA: 12.0 − 4.0 = 8.0 mA. Step 3 — Scaled pressure: 937.5 × 8.0 = 7,500 psi. Step 4 — Pinion RPM: 665 × 60 = 39,900 pulses/min. 39,900 ÷ 40 = 997.5 RPM."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket is: 7,500 psi on the analog channel; 997.5 RPM pinion speed. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "lime-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check, Never calibrate on a guessed rate: A bad K-factor silently overdoses or underdoses every gallon of the stage. Recheck with a timed catch after any K change."
        },
        {
          "type": "p",
          "text": "Safety check, Treat a dead pressure loop as a well-control problem: If treating pressure and the transducer disagree, stop and verify with a backup gauge before continuing to pump."
        },
        {
          "type": "list",
          "items": [
            "Before the step, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step, call rate and pressure with the units attached.",
            "After the step, write what actually happened, including any reading that did not match the ticket."
          ]
        }
      ]
    },
    {
      "id": "lime-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A metering radio call names the chemical, the displayed rate, and the K-factor in use. On the handoff, the next hand hears the last timed catch and whether any K-factor or fine adjust was changed."
        }
      ]
    },
    {
      "id": "lime-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "Pinion speed (RPM) = pulse frequency (pulses/sec) × 60 ÷ gear teeth. That RPM feeds the transmission and pump-rate cards in the HP section."
        },
        {
          "type": "p",
          "text": "Every chemical rate on the blender starts with a meter and a K-factor. If the faceplate units are pulses per gallon and the screen is set for pulses per barrel, the displayed GPT is wrong by a fixed multiplier."
        },
        {
          "type": "p",
          "text": "The correction vector is raw scale times fine adjust. Leaving yesterday’s fine adjust on a new chemical makes every tote look like a concentration problem."
        },
        {
          "type": "p",
          "text": "When a micromotion and a mag pickup disagree, the new K-factor moves so the displayed rate matches the reference. If the mag reads low, K goes up."
        },
        {
          "type": "p",
          "text": "A 4 to 20 milliamp loop is linear between the device minimum and maximum. Four milliamps is the bottom of the scale, not zero flow unless the device was ranged that way."
        },
        {
          "type": "p",
          "text": "After any K-factor change, prove the rate with a timed catch. A screen that looks smoother is not proof that the dose is right."
        },
        {
          "type": "p",
          "text": "Never calibrate on a guessed rate from the last well. The stage in front of you is the only rate that counts."
        },
        {
          "type": "p",
          "text": "Throughput GPM equals hertz divided by K, times 60, when K is pulses per gallon. Confirm the K-factor units on the meter faceplate before that form is used."
        },
        {
          "type": "p",
          "text": "New K equals old K times micromotion rate divided by mag rate. If the mag reads low, K goes up so the displayed rate comes down into line with the reference."
        },
        {
          "type": "p",
          "text": "A 4 to 20 mA loop is linear. Scaled value equals the span divided by 16, times milliamps minus 4, plus the minimum. Four milliamps is the device minimum, not automatically zero."
        },
        {
          "type": "p",
          "text": "A correction vector is raw scale times fine adjust. If either is left at yesterday’s number, every GPT on the ticket is wrong by that same multiplier."
        },
        {
          "type": "p",
          "text": "Never calibrate on a guessed rate. Recheck with a timed catch after any K-factor change."
        },
        {
          "type": "p",
          "text": "Prove the meter at more than one rate if the stage will ramp. A K-factor that looks right at a low catch can drift at the design GPM."
        },
        {
          "type": "p",
          "text": "Keep air out of the meter run. A meter that sees slugs of air will hunt, and the blender will chase a rate that is not real."
        },
        {
          "type": "p",
          "text": "Label the K-factor with the chemical and the date. A factor from a different additive is not a starting point for today’s tote."
        },
        {
          "type": "p",
          "text": "If the raw scale and the fine adjust are both changed, write both numbers. The next hand cannot rebuild the correction vector from the displayed GPT alone."
        },
        {
          "type": "p",
          "text": "A 4–20 mA device that is stuck at 4 mA or 20 mA is failed or pegged. Do not treat a pegged loop as a real process reading."
        },
        {
          "type": "p",
          "text": "After a meter swap, do a timed catch before the stage. A new meter with the old K-factor is a new calibration problem."
        },
        {
          "type": "p",
          "text": "Catch the chemical at more than one rate if the stage will ramp."
        },
        {
          "type": "p",
          "text": "A pegged 4–20 mA signal is a failed reading, not a process value."
        },
        {
          "type": "p",
          "text": "After a meter change, prove the new K-factor with a timed catch."
        },
        {
          "type": "p",
          "text": "Write the chemical name and the date next to every K-factor."
        },
        {
          "type": "p",
          "text": "Write the reference meter, the mag reading, and the new K-factor on the same line. A changed factor with no reference cannot be audited on the next stage."
        },
        {
          "type": "p",
          "text": "If the displayed rate hunts, look for air, a loose pickup, or a wrong K-factor before the fine adjust is moved again."
        },
        {
          "type": "p",
          "text": "Keep the faceplate units and the blender units the same. Pulses per gallon and pulses per barrel will not produce the same displayed rate."
        },
        {
          "type": "p",
          "text": "If the timed catch and the blender screen still disagree after the K-factor check, leave the chemical pump in a known manual rate and call the supervisor before the stage continues."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "What three things decide the chemical rate the blender thinks it is pumping?",
      "answer": "The meter, the K-factor, and the correction vector. If any one of those is wrong, every GPT on the ticket is wrong."
    },
    {
      "question": "Yesterday’s fine adjust is still on the pump. What happens to today’s chemical rate?",
      "answer": "The correction vector is raw scale times fine adjust. A leftover multiplier shifts every GPT by that same amount."
    },
    {
      "question": "K-factor is pulses per gallon. How do you get throughput in GPM from frequency?",
      "answer": "GPM equals hertz divided by K, times 60. Confirm the K-factor units on the meter faceplate before you use that form."
    },
    {
      "question": "A mag pickup reads low against a reference micromotion. Which way does the new K-factor move?",
      "answer": "K goes up. New K equals old K times micromotion rate divided by mag rate, so the displayed rate comes back in line."
    },
    {
      "question": "Why do you recheck with a timed catch after any K-factor change?",
      "answer": "A bad K-factor silently overdoses or underdoses every gallon of the stage. Never calibrate on a guessed rate."
    },
    {
      "question": "What new K-factor does the micromotion versus mag example produce?",
      "answer": "0.0611."
    }
  ],
  calculatorLinks: [
    { label: 'Open LIME calculators', tab: 'lime' },
    { label: 'K-Factor Recalibration', tab: 'lime', toolId: 'lime__k-factor-recalibration-tool' },
    { label: 'Pressure Transducer Converter', tab: 'lime', toolId: 'lime__pressure-transducer-4-20ma-psi-dual-converter' }
  ],
  keywords:
    'lime k-factor micromotion mag pickup 4-20 ma analog transducer psi pinion pulse calibration',
};
