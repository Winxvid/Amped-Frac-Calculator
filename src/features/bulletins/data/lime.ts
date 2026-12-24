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
    '4–20 mA span is 16 mA. PSI = (mA − 4) ÷ 16 × transducer rating.',
  ],
  concepts: [
    'LIME is the liquid-additive metering skid. Every chemical rate the blender thinks it is pumping comes from a meter, a K-factor, and a correction vector.',
    'A correction vector is the product of the raw scale and the fine adjust. If either is left at yesterday’s number, every GPT on the ticket is wrong by that same multiplier.',
    'K-factor is pulses per engineering unit. In this app, throughput GPM = (Hz ÷ K) × 60 when K is pulses per gallon. Always confirm the K-factor units on the meter faceplate.',
    'To recalibrate from a reference micromotion against a mag pickup: new K = old K × (micromotion rate ÷ mag rate). If the mag reads low, K goes up so the displayed rate comes down into agreement — follow the meter’s K definition on location.',
    'A 4–20 mA loop is linear: 4 mA is the device minimum and 20 mA is the maximum. Scaled value = ((max − min) ÷ 16) × (mA − 4) + min.',
    'Pressure transducers use the same span. mA = (PSI ÷ rating) × 16 + 4. A 15,000 psi transducer at 12,000 psi should read 16.8 mA.',
    'Pinion speed (RPM) = pulse frequency (pulses/sec) × 60 ÷ gear teeth. That RPM feeds the transmission and pump-rate cards in the HP section.',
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
        { label: 'Step 2 — Scale the old K', detail: '0.058 × 1.05263 = 0.06105.' },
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
        { label: 'Step 2 — Scale', detail: '0.164 × 0.91667 = 0.1503.' },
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
        { label: 'Step 4 — PSI', detail: '0.625 × 20,000 = 12,500 psi.' },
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
        { label: 'Step 4 — Pinion RPM', detail: '665 × 60 = 39,900 pulses/min. 39,900 ÷ 40 = 997.5 RPM.' },
      ],
      answer: '7,500 psi on the analog channel; 997.5 RPM pinion speed',
    },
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
    },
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
          "text": "Worked example on lime, K-factor recalibration from micromotion vs mag pickup. Old K-factor is 0.058. The micromotion reads 2.00 GPM while the mag pickup reads 1.90 GPM. What K-factor should you enter?"
        },
        {
          "type": "p",
          "text": "The relationship used on lime is: New K = Old K × (Micromotion GPM ÷ Mag GPM)"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on lime in order. Step 1 — Rate ratio: 2.00 ÷ 1.90 = 1.05263. Step 2 — Scale the old K: 0.058 × 1.05263 = 0.06105."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on lime is: New K-factor 0.0611. If your number disagrees, check the unit on each line before you change the job."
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
          "text": "Trouble sign 1 on lime: Chemical GPM disagrees with the bucket test. A likely cause on lime is Wrong K-factor, failed mag pickup, or a correction vector left from the last job. The action on lime is Bucket-test, then recalibrate K from the reference meter. Do not “fix” a bad meter with GPT."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on lime: Pressure reads 0 or pegged at max. A likely cause on lime is Open loop, swapped 4–20 wires, wrong transducer rating, or a failed transmitter. The action on lime is Check mA with a meter. 4 mA should be zero pressure; 20 mA should be full scale."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on lime: Pinion RPM jumps or reads double. A likely cause on lime is Wrong tooth count, noisy pickup gap, or a damaged gear tooth. The action on lime is Confirm teeth, set the pickup gap, and compare RPM to engine RPM ÷ gear ratio."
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
          "text": "Worked example on lime, K-factor when the mag reads high. Old K is 0.164. Micromotion is 1.10 GPM and the mag pickup is 1.20 GPM."
        },
        {
          "type": "p",
          "text": "The relationship used on lime is: New K = Old K × (Micromotion ÷ Mag)"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on lime in order. Step 1 — Rate ratio: 1.10 ÷ 1.20 = 0.91667. Step 2 — Scale: 0.164 × 0.91667 = 0.1503."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on lime is: New K-factor 0.150. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on lime, Pressure transducer: PSI to mA and back. A 15,000 psi transducer is on a fluid end at 12,000 psi. Later the same family of loop shows 14.0 mA on a 20,000 psi transducer. Convert both ways."
        },
        {
          "type": "p",
          "text": "The relationship used on lime is: mA = (PSI ÷ rating) × 16 + 4. PSI = (mA − 4) ÷ 16 × rating."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on lime in order. Step 1 — Fraction of span: 12,000 ÷ 15,000 = 0.80. Step 2 — mA: 0.80 × 16 = 12.8. Then 12.8 + 4 = 16.8 mA. Step 3 — Reverse on the 20k transducer: 14.0 − 4 = 10.0 mA of span. 10.0 ÷ 16 = 0.625. Step 4 — PSI: 0.625 × 20,000 = 12,500 psi."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on lime is: 16.8 mA at 12,000 psi on a 15k transducer; 12,500 psi at 14.0 mA on a 20k transducer. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on lime, 4–20 mA analog scale and pinion speed. A 0–15,000 psi channel reads 12.0 mA. Separately, a pickup shows 665 pulses/sec on a 40-tooth gear. Find scaled PSI and pinion RPM."
        },
        {
          "type": "p",
          "text": "The relationship used on lime is: Scaled = ((max − min) ÷ 16) × (mA − 4) + min. Pinion RPM = Hz × 60 ÷ teeth."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on lime in order. Step 1 — PSI per mA: 15,000 ÷ 16 = 937.5 psi/mA. Step 2 — Span above 4 mA: 12.0 − 4.0 = 8.0 mA. Step 3 — Scaled pressure: 937.5 × 8.0 = 7,500 psi. Step 4 — Pinion RPM: 665 × 60 = 39,900 pulses/min. 39,900 ÷ 40 = 997.5 RPM."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on lime is: 7,500 psi on the analog channel; 997.5 RPM pinion speed. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "lime-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on lime, Never calibrate on a guessed rate: A bad K-factor silently overdoses or underdoses every gallon of the stage. Recheck with a timed catch after any K change."
        },
        {
          "type": "p",
          "text": "Safety check on lime, Treat a dead pressure loop as a well-control problem: If treating pressure and the transducer disagree, stop and verify with a backup gauge before continuing to pump."
        },
        {
          "type": "list",
          "items": [
            "Before the step on lime, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on lime, call rate and pressure with the units attached.",
            "After the step on lime, write what actually happened, including any reading that did not match the ticket."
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
          "text": "A radio call on lime names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on lime."
        },
        {
          "type": "p",
          "text": "Handoff on lime: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained."
        }
      ]
    },
    {
      "id": "lime-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss on lime is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on lime."
        },
        {
          "type": "p",
          "text": "Another miss on lime is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on lime."
        },
        {
          "type": "p",
          "text": "Pinion speed (RPM) = pulse frequency (pulses/sec) × 60 ÷ gear teeth. That RPM feeds the transmission and pump-rate cards in the HP section."
        },
        {
          "type": "p",
          "text": "LIME is the liquid-additive metering skid. Every chemical rate the blender thinks it is pumping comes from a meter, a K-factor, and a correction vector. On lime, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on lime, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A correction vector is the product of the raw scale and the fine adjust. If either is left at yesterday’s number, every GPT on the ticket is wrong by that same multiplier. On lime, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on lime, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "K-factor is pulses per engineering unit. In this app, throughput GPM = (Hz ÷ K) × 60 when K is pulses per gallon. Always confirm the K-factor units on the meter faceplate. On lime, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on lime, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "To recalibrate from a reference micromotion against a mag pickup: new K = old K × (micromotion rate ÷ mag rate). If the mag reads low, K goes up so the displayed rate comes down into agreement — follow the meter’s K definition on location. On lime, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on lime, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "A 4–20 mA loop is linear: 4 mA is the device minimum and 20 mA is the maximum. Scaled value = ((max − min) ÷ 16) × (mA − 4) + min. On lime, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on lime, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Pressure transducers use the same span. mA = (PSI ÷ rating) × 16 + 4. A 15,000 psi transducer at 12,000 psi should read 16.8 mA. On lime, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on lime, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Pinion speed (RPM) = pulse frequency (pulses/sec) × 60 ÷ gear teeth. That RPM feeds the transmission and pump-rate cards in the HP section. On lime, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on lime, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On lime, what is the working rule in concept 1?",
      "answer": "LIME is the liquid-additive metering skid. Every chemical rate the blender thinks it is pumping comes from a meter, a K-factor, and a correction vector."
    },
    {
      "question": "On lime, what is the working rule in concept 2?",
      "answer": "A correction vector is the product of the raw scale and the fine adjust. If either is left at yesterday’s number, every GPT on the ticket is wrong by that same multiplier."
    },
    {
      "question": "On lime, what is the working rule in concept 3?",
      "answer": "K-factor is pulses per engineering unit. In this app, throughput GPM = (Hz ÷ K) × 60 when K is pulses per gallon. Always confirm the K-factor units on the meter faceplate."
    },
    {
      "question": "On lime, what is the working rule in concept 4?",
      "answer": "To recalibrate from a reference micromotion against a mag pickup: new K = old K × (micromotion rate ÷ mag rate). If the mag reads low, K goes up so the displayed rate comes down into agreement — follow the meter’s K definition on location."
    },
    {
      "question": "On lime, what is the working rule in concept 5?",
      "answer": "A 4–20 mA loop is linear: 4 mA is the device minimum and 20 mA is the maximum. Scaled value = ((max − min) ÷ 16) × (mA − 4) + min."
    },
    {
      "question": "On lime, what answer does the example 'K-factor recalibration from micromotion vs mag pickup' produce?",
      "answer": "New K-factor 0.0611"
    }
  ],
  calculatorLinks: [
    { label: 'Open LIME calculators', tab: 'lime' },
    { label: 'K-Factor Recalibration', tab: 'lime', toolId: 'lime__k-factor-recalibration-tool' },
    { label: 'Pressure Transducer Converter', tab: 'lime', toolId: 'lime__pressure-transducer-4-20ma-psi-dual-converter' },
  ],
  keywords:
    'lime k-factor micromotion mag pickup 4-20 ma analog transducer psi pinion pulse calibration',
};
