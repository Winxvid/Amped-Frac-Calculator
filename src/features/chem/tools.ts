import { defineTools, type ToolCategory } from '../shared/toolMeta';

export const CHEM_CATEGORIES: ToolCategory[] = [
  { id: 'totes', label: 'Totes & Straps' },
  { id: 'rates', label: 'Rates & GPT' },
  { id: 'acid', label: 'Acid & Buffer' },
  { id: 'tables', label: 'Tables' },
];

export const CHEM_TOOLS = defineTools('chem', {
  batchConfig: {
    title: 'Batch Config',
    subtitle: 'Clean rate and channel setup for total chem GPM',
    category: 'rates',
    keywords:
      'channel channels gpt gpm clean rate bpm fine adjust init total injection synthesis chemical pump setpoint',
  },
  tankStrapLookup: {
    title: 'Tank Strap Lookup',
    subtitle: 'Pull to an ending strap, or gallons used between two tank straps',
    category: 'totes',
    keywords:
      'tank strap lookup DAST acid National Tank 500 bbl T&C TC frac Tankspan 25000 L DANA chemical tanker frac tank pull ending strap gallons barrels interpolate chart custom',
  },
  chemUsed: {
    title: 'Chemical Used from Straps',
    subtitle: 'Gallons or inches consumed between two straps',
    category: 'totes',
    keywords: 'strap start end current tote used consumption gal inches usage',
  },
  stageVariance: {
    title: 'Chemical Stage Variance',
    subtitle: 'Pumped vs designed chemical, % over or under',
    category: 'rates',
    keywords: 'variance pumped designed over under percent gal stage chem usage',
  },
  gptGpm: {
    title: 'GPT ↔ GPM Converter',
    subtitle: 'Chemical GPM from clean rate and GPT setpoint',
    category: 'rates',
    keywords: 'gpt gpm clean rate bpm setpoint concentration chemical rate convert 0.042',
  },
  hclDensity: {
    title: 'HCL Density & % Converter',
    subtitle: 'Two-way % HCl and density (PPG) conversion',
    category: 'acid',
    keywords: 'hcl hydrochloric acid density ppg percent concentration convert',
  },
  acidDilution: {
    title: 'Acid Dilution (HCL)',
    subtitle: 'Water to add to reach a target HCl %',
    category: 'acid',
    keywords: 'hcl acid dilute dilution water raw volume target percent density ppg gal mix',
  },
  buffer: {
    title: 'Buffer Needed',
    subtitle: 'Buffer gallons from clean volume and GPT',
    category: 'acid',
    keywords: 'buffer clean volume bbl gpt setpoint gal acid',
  },
  toteVolume: {
    title: 'Tote Volume from Strap',
    subtitle: 'Accessible and total gallons from a strap reading',
    category: 'totes',
    keywords: 'tote strap inches bottoms accessible total gallons factor gal/in 330 550 560 750 volume',
  },
  multiTote: {
    title: 'Multi-Tote Accessible Volume',
    subtitle: 'Total pumpable gallons across several totes',
    category: 'totes',
    keywords: 'multi tote totes strap bottoms pumpable accessible total gal add',
  },
  endingStrap: {
    title: 'Ending Strap Predictor',
    subtitle: 'Predict the strap after a stage from GPT and clean',
    category: 'totes',
    keywords: 'ending end strap predictor fr friction reducer needed start tote clean volume bbl gpt',
  },
  toteRefill: {
    title: 'Tote Refill Count Calculator',
    subtitle: 'How many tote refills a stage needs',
    category: 'totes',
    keywords: 'tote refill count refills fill height bottoms capacity factor stage clean volume bbl gpt chem needed',
  },
  setpointBackCalc: {
    title: 'Chemical Setpoint & Clean Volume Back-Calculator',
    subtitle: 'Achieved GPT and clean treated from chem used',
    category: 'rates',
    keywords: 'setpoint back calc calculate gpt gpm bpm total chem used clean fluid treated bbl',
  },
  gptPpt: {
    title: 'Liquid vs Dry Concentration Converter (GPT ↔ PPT)',
    subtitle: 'Convert liquid GPT to dry PPT and back',
    category: 'rates',
    keywords: 'gpt ppt liquid dry concentration density active percent lbs per 1000 gal loading guar',
  },
  strapRate: {
    title: 'Strap Rate (IN/HR) & Chemical Flow Rate',
    subtitle: 'Chem GPM and achieved GPT from strap drop rate',
    category: 'totes',
    keywords: 'strap rate in/hr inches per hour tote factor chemical flow gpm achieved setpoint gpt clean bpm',
  },
  chemSg: {
    title: 'Chemical Specific Gravity (SG) & Tote Weight',
    subtitle: 'Chem density (PPG) and total weight in lbs',
    category: 'totes',
    keywords: 'specific gravity sg density ppg water weight lbs mass tote volume gal',
  },
  toteFactors: {
    title: 'Tote Capacity Factors',
    subtitle: 'Gallons per inch for common tote types',
    category: 'tables',
    keywords: 'tote capacity factor gal/in 330 550 560 750 soft side gel reference table',
  },
  hclTable: {
    title: '% HCL by Mass Density',
    subtitle: 'Reference density (PPG) for common HCl strengths',
    category: 'tables',
    keywords: 'hcl hydrochloric acid percent density ppg mass reference table 15% 28%',
  },
});
