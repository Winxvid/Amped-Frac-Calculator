import { defineTools, type ToolCategory } from '../shared/toolMeta';

export const MATH_CATEGORIES: ToolCategory[] = [
  { id: 'convert', label: 'Converters' },
  { id: 'flow', label: 'Force & Flow' },
  { id: 'geometry', label: 'Areas & Volumes' },
  { id: 'reference', label: 'Reference' },
];

export const MATH_TOOLS = defineTools('math', {
  pemdas: {
    title: 'Order of Operations',
    subtitle: 'PEMDAS refresher for field math',
    category: 'reference',
    keywords: 'pemdas parentheses exponents multiplication division addition subtraction order',
  },
  converter: {
    title: 'Interactive Multi-Unit Converter',
    subtitle: 'Convert volume, density, weight, length, concentration',
    category: 'convert',
    keywords: 'unit convert conversion bbl gal ft3 in3 m3 lbs/gal g/ml kg/m3 lb kg ft in ppt g/l',
  },
  force: {
    title: 'Force on an Area',
    subtitle: 'Pressure × area = total force in lbs and kips',
    category: 'flow',
    keywords: 'force pressure psi area in2 lbs kips load',
  },
  velocity: {
    title: 'Fluid Velocity in a Pipe',
    subtitle: 'Rate and pipe ID to ft/s and ft/min',
    category: 'flow',
    keywords: 'velocity iron pipe rate bpm id inner diameter ft/s ft/min erosional',
  },
  hose: {
    title: 'Hose Volume Factors & Calculator',
    subtitle: 'Gallons and barrels held in a hose by size and length',
    category: 'geometry',
    keywords: 'hose volume factor gal/ft length size id fill line',
  },
  rectangle: {
    title: 'Rectangle Area',
    subtitle: 'Length × height in in² and ft²',
    category: 'geometry',
    keywords: 'rectangle area length height in2 ft2',
  },
  circle: {
    title: 'Circle Area & Radius',
    subtitle: 'Area and radius from diameter or radius',
    category: 'geometry',
    keywords: 'circle area radius diameter pi in2',
  },
  tank: {
    title: 'Tank / Cube Volume (Length × Width × Height)',
    subtitle: 'Box tank volume in in³, gal and bbl',
    category: 'geometry',
    keywords: 'tank cube box volume length width height in3 gal bbl',
  },
  cylinder: {
    title: 'Cylinder Volume (πR² × Length)',
    subtitle: 'Round tank or pipe volume in in³, ft³, gal, bbl',
    category: 'geometry',
    keywords: 'cylinder volume pi diameter length in3 ft3 gal bbl pipe tank',
  },
  capacity: {
    title: 'Capacity Factor (Reverse)',
    subtitle: 'Gal/ft capacity from total barrels and depth',
    category: 'geometry',
    keywords: 'capacity factor reverse barrels depth gal/ft bbl ft',
  },
  casing: {
    title: 'Casing Capacity Factors',
    subtitle: 'Casing and tubing ID with gal/ft capacity',
    category: 'reference',
    keywords: 'casing tubing tubular capacity id gal/ft table',
  },
  constants: {
    title: 'Field Constants',
    subtitle: 'Common oilfield constants at a glance',
    category: 'reference',
    keywords: 'constants 42 231 8.33 5.6146 frac gradient water density sand sg',
  },
  unitRef: {
    title: 'Section 1 Unit Conversions Reference',
    subtitle: 'Searchable table of standard unit conversions',
    category: 'reference',
    keywords: 'unit conversions reference table symbol search',
  },
  acronyms: {
    title: 'Acronyms & Abbreviations',
    subtitle: 'Searchable oilfield acronym glossary',
    category: 'reference',
    keywords: 'acronyms abbreviations glossary meaning abbr',
  },
});
