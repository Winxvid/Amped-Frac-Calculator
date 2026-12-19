import { defineTools, type ToolCategory } from '../shared/toolMeta';

export const BLENDER_CATEGORIES: ToolCategory[] = [
  { id: 'bucket', label: 'Bucket Test' },
  { id: 'rates', label: 'Clean & Slurry' },
  { id: 'screw', label: 'Screw & Augers' },
];

export const BLENDER_TOOLS = defineTools('blender', {
  bucketConfig: {
    title: 'Bucket Test Configuration',
    subtitle: 'Theoretical GPM, expected time and stopwatch',
    category: 'bucket',
    keywords: 'bucket test simulated rate bpm gpt efficiency desired volume gallons gpm stopwatch timer calibration',
  },
  bucketAdjust: {
    title: 'Bucket Test Time & Adjustments',
    subtitle: 'Estimated time, % error and new efficiency',
    category: 'bucket',
    keywords: 'bucket test gallons filled clean rate bpm setpoint gpt actual time sec error efficiency',
  },
  calibration: {
    title: 'Calibration Results',
    subtitle: 'Measured vs target GPM from the stopwatch run',
    category: 'bucket',
    keywords: 'calibration results measured gpm target error recommended efficiency',
  },
  cleanSlurry: {
    title: 'Clean & Slurry Rate Conversion (CFR & Yield)',
    subtitle: 'Clean ↔ slurry rate, AVF, yield and CFR',
    category: 'rates',
    keywords: 'clean slurry rate bpm ppa ppg proppant sand sg cfr yield avf absolute volume factor convert',
  },
  designClean: {
    title: 'Design Clean Rate from Design Slurry Rate',
    subtitle: 'Clean rate needed for a design slurry rate',
    category: 'rates',
    keywords: 'design clean rate slurry bpm ppa proppant concentration sand sg',
  },
  splitFlow: {
    title: 'Split Flow Blender Concentration (CLD)',
    subtitle: 'Blender concentration when the flow is split',
    category: 'rates',
    keywords: 'split flow blender concentration cld design ppa ppg blender clean rate total combined bpm',
  },
  metric: {
    title: 'Metric / Screwless Blender Clean Rate',
    subtitle: 'Clean rate from slurry rate in m³/min',
    category: 'rates',
    keywords: 'metric screwless blender clean rate slurry m3 min kg proppant concentration sand sg bpm',
  },
  screw: {
    title: 'Screw Concentration & Total Auger RPM',
    subtitle: 'Required vs actual auger RPM and screw PPA',
    category: 'screw',
    keywords: 'screw concentration auger rpm ppr lbs rev ppa ppg clean rate bpm proppant rate lbs min ppm',
  },
});
