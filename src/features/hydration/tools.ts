import { defineTools, type ToolCategory } from '../shared/toolMeta';

export const HYDRATION_CATEGORIES: ToolCategory[] = [
  { id: 'rules', label: 'Rules of Four' },
  { id: 'rates', label: 'Rates & Auger' },
  { id: 'tub', label: 'Tub & Gel Use' },
  { id: 'totes', label: 'Totes & Straps' },
];

export const HYDRATION_TOOLS = defineTools('hydration', {
  rofReference: {
    title: 'Rules of Four Reference',
    subtitle: 'LGA, PPT and viscosity rules of thumb',
    category: 'rules',
    keywords: 'lga ppt guar viscosity cp lb system rules of four bulk density reference',
  },
  rofConverter: {
    title: 'Rules of Four Converter',
    subtitle: 'Convert LGA, PPT, lb system, viscosity & guar used',
    category: 'rules',
    keywords: 'lga gpt ppt gel loading lb system target viscosity cp pounds guar used gallons convert',
  },
  lgaRate: {
    title: 'Liquid Gel Automation (LGA) Rate',
    subtitle: 'Required LGA GPM from clean rate and set point',
    category: 'rates',
    keywords: 'lga gpm gpt set point hydration clean rate bpm ppt dry gel rate lbs min liquid gel',
  },
  guarAuger: {
    title: 'Pounds Per Minute & Guar Auger RPM',
    subtitle: 'Guar PPM, LGA rate and auger RPM',
    category: 'rates',
    keywords: 'guar ppm ppt ppr auger rpm lbs rev pounds per minute hydration rate bpm',
  },
  tubVolume: {
    title: 'Tub Volume & Hydration Time',
    subtitle: 'Tub volume from level and minutes of hydration',
    category: 'tub',
    keywords: 'tub capacity level percent bbl hydration time minutes clean rate bpm',
  },
  lgaNeeded: {
    title: 'LGA Needed for Tub',
    subtitle: 'LGA gallons and dry guar to gel a tub',
    category: 'tub',
    keywords: 'lga gallons tub volume gpt set point dry guar lbs',
  },
  viscUp: {
    title: 'Gel Used to Visc Up Tub',
    subtitle: 'Dry gel and LGA to reach a PPT in a tub',
    category: 'tub',
    keywords: 'gel used visc up tub volume ppt gel loading lbs lga',
  },
  increaseVisc: {
    title: 'Gel Used to Increase Tub Viscosity',
    subtitle: 'Gel needed to raise tub from current to target cp',
    category: 'tub',
    keywords: 'increase viscosity cp current target tub dry gel lbs lga',
  },
  designGel: {
    title: 'Design Gel Used for Stage',
    subtitle: 'Total dry gel and LGA for a stage design',
    category: 'tub',
    keywords: 'design gel stage volume bbl ppt gel loading lbs lga stage clean',
  },
  lgaTote: {
    title: 'LGA Tote Volume from Strap',
    subtitle: 'Gallons of LGA in a tote from the strap',
    category: 'totes',
    keywords: 'lga tote volume strap inches gallons cap factor gel tote 750 330 550 560',
  },
  endTote: {
    title: 'End LGA Tote Volume',
    subtitle: 'Ending volume and strap after LGA is used',
    category: 'totes',
    keywords: 'end lga tote strap start volume gallons needed cap factor remaining',
  },
  toteSwap: {
    title: 'Mid-Stage Tote Swap Predictor',
    subtitle: 'Tote 2 ending strap after a mid-stage swap',
    category: 'totes',
    keywords: 'tote swap predictor mid stage strap gel used gallons tote 1 tote 2 capacity factor',
  },
});
