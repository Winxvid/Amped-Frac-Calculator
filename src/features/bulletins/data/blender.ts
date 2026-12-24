import type { FieldBulletin } from '../types';

export const BLENDER_BULLETIN: FieldBulletin = {
  id: 'blender',
  section: 'blender',
  level: 'experienced',
  topic: 'blender',
  sectionLabel: 'Blender',
  title: 'Blender Ops, Timed Bucket Tests & Suction Management',
  subtitle: 'Bucket-test math, actual vs target rate, suction pressure, and tub checks',
  readMinutes: 5,
  accent: '#5b21b6',
  accentSoft: '#ede9fe',
  tldr: [
    'Estimated bucket time (sec) = 60 × gallons filled ÷ (clean BPM × 0.042 × GPT).',
    'New fine adjust = old fine adjust × estimated time ÷ actual time. Fast buckets mean the pump is over-delivering.',
    'Keep suction pressure healthy. A starving blender cavitates, loses rate, and sends air to the frac pumps.',
  ],
  concepts: [
    'A timed bucket test measures how long the additive pump takes to fill a known volume. Compare that stopwatch time to the theoretical time for the current rate and GPT.',
    'Theoretical GPM = clean BPM × 0.042 × GPT × (efficiency ÷ 100). At 100% efficiency, 50 BPM and 2.0 GPT is 4.2 GPM.',
    'Percent error = (estimated time ÷ actual time − 1) × 100. A positive error means the bucket filled faster than estimated, so the pump is running rich.',
    'Fine adjust is a multiplier on the chemical pump. If the last test was fast, lower the fine adjust: new FA = old FA × estimated ÷ actual.',
    'The blender sits between the hydration/suction manifold and the frac pumps. Low suction pressure, a collapsed hose, or a low tub will cavitate the blender and then the high-pressure pumps. Size suction for about 10.7 ft/s: 10 BPM on 4", 22 BPM on 6", 40 BPM on 8". Derate 15–20% on long or low-head runs.',
    'Watch tub level and slurry density together. A falling tub with a steady dirty rate usually means suction is not keeping up, not that the well suddenly took more fluid.',
  ],
  examples: [
    {
      id: 'bl-bucket-time',
      title: 'Estimated bucket-test time',
      scenario:
        'Clay stabilizer is set at 1.00 GPT. You will fill 5.00 gal at 34.5 BPM clean. How long should the bucket take?',
      formula: 'Time (sec) = 60 × gallons ÷ (BPM × 0.042 × GPT)',
      steps: [
        { label: 'Step 1 — Target GPM', detail: '34.5 × 0.042 × 1.00 = 1.449 GPM.' },
        { label: 'Step 2 — Minutes to fill 5 gal', detail: '5 ÷ 1.449 = 3.4507 min.' },
        { label: 'Step 3 — Seconds', detail: '3.4507 × 60 = 207.04 sec.' },
      ],
      answer: '207.0 seconds estimated fill time',
    },
    {
      id: 'bl-error-fa',
      title: 'Percent error and new fine adjust',
      scenario:
        'Estimated time was 207.0 sec and the bucket actually filled in 200 sec. Old fine adjust is 1.00. Find % error and the new fine adjust.',
      formula:
        '% Error = (Estimated ÷ Actual − 1) × 100. New FA = Old FA × Estimated ÷ Actual.',
      steps: [
        { label: 'Step 1 — Time ratio', detail: '207.0 ÷ 200 = 1.035.' },
        { label: 'Step 2 — Percent error', detail: '(1.035 − 1) × 100 = 3.50%.' },
        { label: 'Step 3 — New fine adjust', detail: '1.00 × 207.0 ÷ 200 = 1.035. This is the same estimated ÷ actual multiplier the Blender bucket-test card uses for new efficiency.' },
      ],
      answer: '3.50% error; new fine adjust 1.035',
    },
    {
      id: 'bl-fr-bucket',
      title: 'FR bucket test with a fine-adjust update',
      scenario:
        'FR setpoint is 1.25 GPT, fill volume 4.00 gal, clean rate 25.0 BPM, actual time 188 sec, old fine adjust 1.01.',
      formula: 'Estimated sec = 60 × gal ÷ (BPM × 0.042 × GPT). New FA = Old FA × est ÷ actual.',
      steps: [
        { label: 'Step 1 — Target GPM', detail: '25 × 0.042 × 1.25 = 1.3125 GPM.' },
        { label: 'Step 2 — Estimated time', detail: '60 × 4 ÷ 1.3125 = 182.86 sec.' },
        { label: 'Step 3 — New fine adjust', detail: '1.01 × 182.86 ÷ 188 = 0.982.' },
      ],
      answer: '182.9 sec estimated; new fine adjust 0.982',
    },
    {
      id: 'bl-rate-check',
      title: 'Actual vs target chemical rate from a stopwatch',
      scenario:
        'You catch 2.00 gal in 16.5 sec. Clean rate is 99 BPM and the setpoint is 1.75 GPT. Compare actual GPM to target GPM.',
      formula: 'Actual GPM = gallons × 60 ÷ seconds. Target GPM = BPM × 0.042 × GPT.',
      steps: [
        { label: 'Step 1 — Actual GPM', detail: '2.00 × 60 ÷ 16.5 = 7.273 GPM.' },
        { label: 'Step 2 — Target GPM', detail: '99 × 0.042 × 1.75 = 7.2765 GPM.' },
        { label: 'Step 3 — Estimated time', detail: '60 × 2 ÷ 7.2765 = 16.49 sec.' },
        { label: 'Step 4 — Compare', detail: '16.5 vs 16.49 sec is essentially on target (about 0.1% error).' },
      ],
      answer: 'Actual 7.27 GPM vs target 7.28 GPM — on rate',
    },
  ],
  troubleshooting: [
    {
      see: 'Bucket fills much faster than estimated',
      cause: 'Fine adjust high, wrong GPT entered, or the catch volume is short',
      action: 'Repeat the test with a clean catch, then correct fine adjust using estimated ÷ actual.',
    },
    {
      see: 'Suction pressure falling and tub level dropping',
      cause: 'Not enough suction hoses, a pinched hose, low pit level, or a hydrator restriction',
      action:
        'Reduce rate if needed, add suction capacity (4" ≈ 10 BPM, 6" ≈ 22 BPM, 8" ≈ 40 BPM per hose), and restore tub level before the pumps cavitate.',
    },
    {
      see: 'Discharge manifold pressure low while pumps are at rate',
      cause: 'Blender not keeping up, air in the dirty line, or a dump valve cracked open',
      action: 'Check tub, blender RPM/boost, and dirty-side lineup. Do not let the frac pumps pull a vacuum.',
    },
    {
      see: 'Densometer and tub look fine but dirty rate is noisy',
      cause: 'Cavitation, sand slugging, or a failing rate meter',
      action: 'Compare clean, dirty, and auger delivery. Steady screws with a jumping dirty meter is a meter or air problem.',
    },
  ],
  safety: [
    {
      tone: 'amber',
      title: 'Catch buckets away from rotating equipment',
      body: 'Keep the catch point clear of augers and drive lines. Use the designated sample port and PPE on the JSA.',
    },
    {
      tone: 'red',
      title: 'Cavitation is a pump-destroyer',
      body: 'If suction pressure collapses, come down on rate. Running cavitating pumps damages fluid ends and can send a pressure spike when the tub recovers.',
    },
  ],
  sections: [
    {
      "id": "blender-s1",
      "heading": "Why this matters on location",
      "blocks": [
        {
          "type": "p",
          "text": "A timed bucket test measures how long the additive pump takes to fill a known volume. Compare that stopwatch time to the theoretical time for the current rate and GPT."
        }
      ]
    },
    {
      "id": "blender-s2",
      "heading": "How the work goes, step by step",
      "blocks": [
        {
          "type": "p",
          "text": "Theoretical GPM = clean BPM × 0.042 × GPT × (efficiency ÷ 100). At 100% efficiency, 50 BPM and 2.0 GPT is 4.2 GPM."
        },
        {
          "type": "p",
          "text": "Percent error = (estimated time ÷ actual time − 1) × 100. A positive error means the bucket filled faster than estimated, so the pump is running rich."
        },
        {
          "type": "p",
          "text": "Worked example on blender, Estimated bucket-test time. Clay stabilizer is set at 1.00 GPT. You will fill 5.00 gal at 34.5 BPM clean. How long should the bucket take?"
        },
        {
          "type": "p",
          "text": "The relationship used on blender is: Time (sec) = 60 × gallons ÷ (BPM × 0.042 × GPT)"
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on blender in order. Step 1 — Target GPM: 34.5 × 0.042 × 1.00 = 1.449 GPM. Step 2 — Minutes to fill 5 gal: 5 ÷ 1.449 = 3.4507 min. Step 3 — Seconds: 3.4507 × 60 = 207.04 sec."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on blender is: 207.0 seconds estimated fill time. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "blender-s3",
      "heading": "What normal looks and reads like",
      "blocks": [
        {
          "type": "p",
          "text": "Fine adjust is a multiplier on the chemical pump. If the last test was fast, lower the fine adjust: new FA = old FA × estimated ÷ actual."
        },
        {
          "type": "p",
          "text": "The blender sits between the hydration/suction manifold and the frac pumps. Low suction pressure, a collapsed hose, or a low tub will cavitate the blender and then the high-pressure pumps. Size suction for about 10.7 ft/s: 10 BPM on 4\", 22 BPM on 6\", 40 BPM on 8\" on blender. Derate 15–20% on long or low-head runs."
        }
      ]
    },
    {
      "id": "blender-s4",
      "heading": "First signs of trouble",
      "blocks": [
        {
          "type": "p",
          "text": "Trouble sign 1 on blender: Bucket fills much faster than estimated. A likely cause on blender is Fine adjust high, wrong GPT entered, or the catch volume is short. The action on blender is Repeat the test with a clean catch, then correct fine adjust using estimated ÷ actual."
        },
        {
          "type": "p",
          "text": "Trouble sign 2 on blender: Suction pressure falling and tub level dropping. A likely cause on blender is Not enough suction hoses, a pinched hose, low pit level, or a hydrator restriction. The action on blender is Reduce rate if needed, add suction capacity (4\" ≈ 10 BPM, 6\" ≈ 22 BPM, 8\" ≈ 40 BPM per hose), and restore tub level before the pumps cavitate."
        },
        {
          "type": "p",
          "text": "Trouble sign 3 on blender: Discharge manifold pressure low while pumps are at rate. A likely cause on blender is Blender not keeping up, air in the dirty line, or a dump valve cracked open. The action on blender is Check tub, blender RPM/boost, and dirty-side lineup. Do not let the frac pumps pull a vacuum."
        },
        {
          "type": "p",
          "text": "Trouble sign 4 on blender: Densometer and tub look fine but dirty rate is noisy. A likely cause on blender is Cavitation, sand slugging, or a failing rate meter. The action on blender is Compare clean, dirty, and auger delivery. Steady screws with a jumping dirty meter is a meter or air problem."
        },
        {
          "type": "p",
          "text": "Watch tub level and slurry density together. A falling tub with a steady dirty rate usually means suction is not keeping up, not that the well suddenly took more fluid."
        }
      ]
    },
    {
      "id": "blender-s5",
      "heading": "Job walk-through and decision points",
      "blocks": [
        {
          "type": "p",
          "text": "Worked example on blender, Percent error and new fine adjust. Estimated time was 207.0 sec and the bucket actually filled in 200 sec. Old fine adjust is 1.00. Find % error and the new fine adjust."
        },
        {
          "type": "p",
          "text": "The relationship used on blender is: % Error = (Estimated ÷ Actual − 1) × 100. New FA = Old FA × Estimated ÷ Actual."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on blender in order. Step 1 — Time ratio: 207.0 ÷ 200 = 1.035. Step 2 — Percent error: (1.035 − 1) × 100 = 3.50%. Step 3 — New fine adjust: 1.00 × 207.0 ÷ 200 = 1.035. This is the same estimated ÷ actual multiplier the Blender bucket-test card uses for new efficiency."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on blender is: 3.50% error; new fine adjust 1.035. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on blender, FR bucket test with a fine-adjust update. FR setpoint is 1.25 GPT, fill volume 4.00 gal, clean rate 25.0 BPM, actual time 188 sec, old fine adjust 1.01."
        },
        {
          "type": "p",
          "text": "The relationship used on blender is: Estimated sec = 60 × gal ÷ (BPM × 0.042 × GPT). New FA = Old FA × est ÷ actual."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on blender in order. Step 1 — Target GPM: 25 × 0.042 × 1.25 = 1.3125 GPM. Step 2 — Estimated time: 60 × 4 ÷ 1.3125 = 182.86 sec. Step 3 — New fine adjust: 1.01 × 182.86 ÷ 188 = 0.982."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on blender is: 182.9 sec estimated; new fine adjust 0.982. If your number disagrees, check the unit on each line before you change the job."
        },
        {
          "type": "p",
          "text": "Worked example on blender, Actual vs target chemical rate from a stopwatch. You catch 2.00 gal in 16.5 sec. Clean rate is 99 BPM and the setpoint is 1.75 GPT. Compare actual GPM to target GPM."
        },
        {
          "type": "p",
          "text": "The relationship used on blender is: Actual GPM = gallons × 60 ÷ seconds. Target GPM = BPM × 0.042 × GPT."
        },
        {
          "type": "p",
          "text": "Walk the arithmetic on blender in order. Step 1 — Actual GPM: 2.00 × 60 ÷ 16.5 = 7.273 GPM. Step 2 — Target GPM: 99 × 0.042 × 1.75 = 7.2765 GPM. Step 3 — Estimated time: 60 × 2 ÷ 7.2765 = 16.49 sec. Step 4 — Compare: 16.5 vs 16.49 sec is essentially on target (about 0.1% error)."
        },
        {
          "type": "p",
          "text": "The result to carry back to the ticket on blender is: Actual 7.27 GPM vs target 7.28 GPM — on rate. If your number disagrees, check the unit on each line before you change the job."
        }
      ]
    },
    {
      "id": "blender-s6",
      "heading": "Checks before, during, and after",
      "blocks": [
        {
          "type": "p",
          "text": "Safety check on blender, Catch buckets away from rotating equipment: Keep the catch point clear of augers and drive lines. Use the designated sample port and PPE on the JSA."
        },
        {
          "type": "p",
          "text": "Safety check on blender, Cavitation is a pump-destroyer: If suction pressure collapses, come down on rate. Running cavitating pumps damages fluid ends and can send a pressure spike when the tub recovers."
        },
        {
          "type": "list",
          "items": [
            "Before the step on blender, confirm the lineup, the vents, and who is clear of the iron.",
            "During the step on blender, call rate and pressure with the units attached.",
            "After the step on blender, write what actually happened, including any reading that did not match the ticket."
          ]
        }
      ]
    },
    {
      "id": "blender-s7",
      "heading": "Radio calls and handoffs",
      "blocks": [
        {
          "type": "p",
          "text": "A radio call on blender names the reading, the unit, and the step in progress. On this bulletin, a call that only says something looks wrong is not enough for the person who has to act on blender."
        },
        {
          "type": "p",
          "text": "Handoff on blender: the next hand should hear the last good reading, the last change, and whether the procedure is holding or waiting. Do not leave this bulletin on a chart mark that nobody explained on blender."
        }
      ]
    },
    {
      "id": "blender-s8",
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "p",
          "text": "A common miss on blender is fixing the symptom. On this bulletin, adding rate to a problem that is really lineup, density, or a restriction makes the next minute worse on blender."
        },
        {
          "type": "p",
          "text": "Another miss on blender is trusting a number copied from the last well. The ticket for this bulletin is the limit for this job, and the job procedure wins when the two disagree on blender."
        },
        {
          "type": "p",
          "text": "A timed bucket test measures how long the additive pump takes to fill a known volume. Compare that stopwatch time to the theoretical time for the current rate and GPT. On blender, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on blender, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Theoretical GPM = clean BPM × 0.042 × GPT × (efficiency ÷ 100). At 100% efficiency, 50 BPM and 2.0 GPT is 4.2 GPM. On blender, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on blender, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Percent error = (estimated time ÷ actual time − 1) × 100. A positive error means the bucket filled faster than estimated, so the pump is running rich. On blender, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on blender, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "Fine adjust is a multiplier on the chemical pump. If the last test was fast, lower the fine adjust: new FA = old FA × estimated ÷ actual. On blender, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on blender, and an unchecked figure is not carried into the next step."
        },
        {
          "type": "p",
          "text": "The blender sits between the hydration/suction manifold and the frac pumps. Low suction pressure, a collapsed hose, or a low tub will cavitate the blender and then the high-pressure pumps. Size suction for about 10.7 ft/s: 10 BPM on 4\", 22 BPM on 6\", 40 BPM on 8\". Derate 15–20% on long or low-head runs. On blender, the experienced hand applies that point on this bulletin before the next ticket line is accepted. The unit stays on the same line as the number on blender, and an unchecked figure is not carried into the next step."
        }
      ]
    }
  ],
  selfCheck: [
    {
      "question": "On blender, what is the working rule in concept 1?",
      "answer": "A timed bucket test measures how long the additive pump takes to fill a known volume. Compare that stopwatch time to the theoretical time for the current rate and GPT."
    },
    {
      "question": "On blender, what is the working rule in concept 2?",
      "answer": "Theoretical GPM = clean BPM × 0.042 × GPT × (efficiency ÷ 100). At 100% efficiency, 50 BPM and 2.0 GPT is 4.2 GPM."
    },
    {
      "question": "On blender, what is the working rule in concept 3?",
      "answer": "Percent error = (estimated time ÷ actual time − 1) × 100. A positive error means the bucket filled faster than estimated, so the pump is running rich."
    },
    {
      "question": "On blender, what is the working rule in concept 4?",
      "answer": "Fine adjust is a multiplier on the chemical pump. If the last test was fast, lower the fine adjust: new FA = old FA × estimated ÷ actual."
    },
    {
      "question": "On blender, what is the working rule in concept 5?",
      "answer": "The blender sits between the hydration/suction manifold and the frac pumps. Low suction pressure, a collapsed hose, or a low tub will cavitate the blender and then the high-pressure pumps. Size suction for about 10.7 ft/s: 10 BPM on 4\", 22 BPM on 6\", 40 BPM on 8\". Derate 15–20% on long or low-head runs."
    },
    {
      "question": "On blender, what answer does the example 'Estimated bucket-test time' produce?",
      "answer": "207.0 seconds estimated fill time"
    }
  ],
  calculatorLinks: [
    { label: 'Open Blender calculators', tab: 'blender' },
    { label: 'Bucket Test Time & Adjustments', tab: 'blender', toolId: 'blender__bucket-test-time-adjustments' },
  ],
  keywords:
    'blender bucket test fine adjust suction discharge cavitation tub density gpm gpt error',
};
