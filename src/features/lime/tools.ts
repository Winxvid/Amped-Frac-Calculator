import { defineTools, type ToolCategory } from '../shared/toolMeta';

export const LIME_CATEGORIES: ToolCategory[] = [
  { id: 'calibration', label: 'Calibration' },
  { id: 'flow', label: 'Flow & Speed' },
  { id: 'signals', label: '4-20mA & Pressure' },
  { id: 'reference', label: 'Reference' },
];

export const LIME_TOOLS = defineTools('lime', {
  correctionVectors: {
    title: 'Correction Vectors',
    subtitle: 'Net system multiplier from scale × fine factor',
    category: 'calibration',
    keywords: 'raw meter scale fine calibration factor net multiplier correction lime',
  },
  kFactorProfile: {
    title: 'K-Factor Profile (Throughput)',
    subtitle: 'GPM from signal frequency and meter K-factor',
    category: 'flow',
    keywords: 'k-factor k factor flowmeter mag meter hz frequency gpm throughput pulse encoder',
  },
  analogScaled: {
    title: 'Analog Scaled Value (4-20mA)',
    subtitle: 'Scale a raw 4-20 mA signal to engineering units',
    category: 'signals',
    keywords: 'analog 4-20 ma milliamp scaled min max fine adjust device pressure rate density',
  },
  transducer: {
    title: 'Pressure Transducer (4-20mA ↔ PSI) Dual Converter',
    subtitle: 'Convert between PSI and mA for a transducer rating',
    category: 'signals',
    keywords: 'pressure transducer psi ma milliamp rating signal 4-20 converter',
  },
  freqPinion: {
    title: 'Frequency & Pinion Speed Calculator',
    subtitle: 'Pinion and engine RPM from pulse frequency',
    category: 'flow',
    keywords: 'frequency pinion speed rpm pulse sec gear teeth ratio engine pul rev',
  },
  kRecal: {
    title: 'K-Factor Recalibration Tool',
    subtitle: 'New K-factor from micromotion vs mag pickup rates',
    category: 'calibration',
    keywords: 'k-factor recalibration old micromotion mag pickup gpm rate recal',
  },
  hardwareMatrix: {
    title: 'Hardware Matrix',
    subtitle: 'Typical K-factors for LIME metering hardware',
    category: 'reference',
    keywords: 'waukesha continental acrison sand screw turbine gel micromotion k-factor table reference',
  },
});
