import { defineTools, type ToolCategory } from '../shared/toolMeta';

export const HP_CATEGORIES: ToolCategory[] = [
  { id: 'power', label: 'Horsepower & Load' },
  { id: 'pumps', label: 'Pumps & Gears' },
  { id: 'iron', label: 'Hoses & Iron' },
];

export const HP_TOOLS = defineTools('hp', {
  stageEnergy: {
    title: 'Stage Energy Analysis',
    subtitle: 'Total required HHP from rate and treating pressure',
    category: 'power',
    keywords: 'hhp horsepower treating psi pressure clean rate bpm active pumps pump hp efficiency stage energy',
  },
  fleetCapacity: {
    title: 'Fleet Capacity, Load Factor & Engine BHP',
    subtitle: 'HHP per pump, location capacity and load %',
    category: 'power',
    keywords: 'fleet capacity load factor engine bhp hhp per pump location pumps utilization efficiency',
  },
  rodLoad: {
    title: 'Rod Load & Pump Curve Calculator',
    subtitle: 'Rod load, max PSI, gear rate, and rate–pressure curve',
    category: 'power',
    keywords:
      'rod load max psi plunger bore area treating pressure fluid end pump curve gear rpm rate hhp tws ws255 2500q power end rating',
  },
  hoseCount: {
    title: 'Suction / Discharge Hose Count',
    subtitle: 'Pick blender 6"/8" ports, fill the rest with 4", and check velocity',
    category: 'iron',
    keywords:
      'suction discharge hose count clean dirty rate bpm manifold blender ports 4 inch 6 inch 8 inch velocity ft/s derate cavitation slurry',
  },
  torqueHp: {
    title: 'Engine Torque ↔ Horsepower Calculator',
    subtitle: 'BHP from torque and RPM, or torque from HP',
    category: 'power',
    keywords: 'engine torque horsepower bhp rpm lbf-ft lb-ft 5252',
  },
  pumpDisplacement: {
    title: 'Pump Displacement & Crank Speed Calculator',
    subtitle: 'BBL/rev, crank speed and pump output in BPM',
    category: 'pumps',
    keywords: 'pump displacement crank speed plunger bore stroke plungers pinion ratio efficiency bbl rev',
  },
  ironLimit: {
    title: 'Iron Rate Limit & Max Pressure',
    subtitle: 'Max rate per line and max pressure at rate',
    category: 'iron',
    keywords: 'iron rate limit line id max pressure hhp slurry rate bpm erosional velocity',
  },
  transmission: {
    title: 'Transmission Output Speed',
    subtitle: 'Pinion RPM from engine RPM and gear',
    category: 'pumps',
    keywords: 'transmission output speed gear ratio engine deck rpm th55 cx48 allison th350 pinion',
  },
  pumpRate: {
    title: 'Pump Rate from Fluid End Specs',
    subtitle: 'Pump BPM from fluid end type, efficiency and RPM',
    category: 'pumps',
    keywords: 'pump rate fluid end spm tws cat ws255 gd 2500 efficiency pe rpm bpm max pressure',
  },
  gearOptimizer: {
    title: 'High-Rate Gear Optimizer',
    subtitle: 'Best gear mix for a target total rate',
    category: 'pumps',
    keywords:
      'gear optimizer pumps inline target rate bpm extreme mode 5th gear mid-band optimize gear assignment pumps per gear contribution fleet',
    ampedOnly: true,
  },
  fieldNotes: {
    title: 'Field Management Notes',
    subtitle: 'Field notes for the selected gear solution',
    category: 'pumps',
    keywords: 'field management notes mid-band spread extreme gears optimizer',
    ampedOnly: true,
  },
});
