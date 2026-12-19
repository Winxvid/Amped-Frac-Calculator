import { defineTools, type ToolCategory } from '../shared/toolMeta';

export const WELLBORE_CATEGORIES: ToolCategory[] = [
  { id: 'capacity', label: 'Capacity & Volumes' },
  { id: 'flush', label: 'Flush & Proppant' },
  { id: 'pressure', label: 'Pressure & BHP' },
  { id: 'friction', label: 'Friction & Perfs' },
];

export const WELLBORE_TOOLS = defineTools('wellbore', {
  wellCapacity: {
    title: 'Wellbore Capacity (Multi-Section)',
    subtitle: 'Total gallons & barrels for a multi-section well string',
    category: 'capacity',
    keywords:
      'casing sections md top bottom depth length od id gal/ft bbl/ft overflush total volume string tubular chart custom',
  },
  tubularCapacity: {
    title: 'Tubular Capacity, Displacement & Metal Volume',
    subtitle: 'Capacity, displacement and total volume from OD / ID',
    category: 'capacity',
    keywords: 'tubular casing tubing od id bbl/ft gal/ft capacity displacement metal steel internal volume length',
  },
  emw: {
    title: 'Equivalent Mud Weight (EMW) & Surface Pressure',
    subtitle: 'EMW and surface pressure needed for a target EMW',
    category: 'pressure',
    keywords: 'emw equivalent mud weight stp surface pressure tvd hydrostatic gradient psi/ft ppg target',
  },
  flush: {
    title: 'Overflush / Underflush & Top of Proppant (PBTD)',
    subtitle: 'Flush variance and top of sand in the casing',
    category: 'flush',
    keywords:
      'overflush underflush flush perf depth sand left casing capacity bulk density pbtd top of sand height lbs/ft3 variance',
  },
  perfDrop: {
    title: 'Perforation Pressure Drop & Open Perfs Solver',
    subtitle: 'Perf friction drop and open perf count back-calc',
    category: 'friction',
    keywords: 'perf perforation pressure drop friction open perfs count cd discharge coefficient hole diameter slurry rate bpm density ppg solver',
  },
  stpPredictor: {
    title: 'Surface Treating Pressure (STP) Predictor',
    subtitle: 'Required surface pressure from target BHP',
    category: 'pressure',
    keywords: 'stp surface treating pressure predictor bhp bottom hole target hydrostatic pipe friction perf friction tvd psi',
  },
  wellParams: {
    title: 'Well Parameters',
    subtitle: 'TVD, perf depth, water density & casing ID inputs',
    category: 'capacity',
    keywords: 'well parameters tvd perf depth water density casing id tubular chart hydrostatic flush',
  },
  wellVolumetrics: {
    title: 'Well Volumetrics',
    subtitle: 'Hydrostatic pressure and capacity from casing to perfs',
    category: 'capacity',
    keywords: 'well volumetrics hydrostatic total wellbore capacity casing id perfs tubular factor gal/ft flush volume',
  },
  friction: {
    title: 'Friction Loss Breakdown & Pipe Friction Solver',
    subtitle: 'Pipe, perf and total friction; solve f_pipe',
    category: 'friction',
    keywords: 'friction loss pipe perf f_pipe f_perf coefficient solver casing id slurry rate bpm density ppg measured psi depth',
  },
  wellControl: {
    title: 'Well Control & Fracture Pressure',
    subtitle: 'Kill mud weight, fracture pressure and required ISIP',
    category: 'pressure',
    keywords: 'well control kill mud weight fracture pressure isip formation pressure tvd frac gradient psi/ft ppg',
  },
  bhp: {
    title: 'Bottom Hole Pressure (BHP)',
    subtitle: 'BHP from treating pressure, hydrostatic and friction',
    category: 'pressure',
    keywords: 'bhp bottom hole pressure treating pressure stp hydrostatic friction loss psi',
  },
  fracGradient: {
    title: 'Frac Gradient & Related',
    subtitle: 'Frac gradient and net pressure from ISIP',
    category: 'pressure',
    keywords: 'frac gradient isip net pressure closure stress tvd fluid density psi/ft',
  },
  proppantLeft: {
    title: 'Proppant Left in Wellbore',
    subtitle: 'Pounds of proppant left from slurry volume',
    category: 'flush',
    keywords: 'proppant left wellbore sand slurry volume bbl ppa prop concentration ppg sg lbs',
  },
});
