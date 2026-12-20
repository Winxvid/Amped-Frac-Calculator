/**
 * Pump / fluid-end catalog.
 *
 * `PUMP_SPECS` stays aligned with the existing Pump Rate card.
 * `FLUID_ENDS`, power-end rod loads, transmissions, and the engine dyno
 * curve come from the field Rod Load & Pump Rate workbook.
 */

export type PumpTypeId = 'SPM_TWS_2250' | 'SPM_TWS_2500' | 'CAT_WS255' | 'GD_2500Q';

export type PumpSpec = {
  id: PumpTypeId;
  label: string;
  bore: number;
  stroke: number;
  plungers: number;
  bblPerRev: number;
  maxPsi: number;
  maxRodLoadLbf: number;
};

/** Existing pump-rate card specs (unchanged displacement constants). */
export const PUMP_SPECS: Record<PumpTypeId, PumpSpec> = {
  SPM_TWS_2250: {
    id: 'SPM_TWS_2250',
    label: 'SPM TWS 2250',
    bore: 4.5,
    stroke: 8,
    plungers: 3,
    bblPerRev: 0.0393,
    maxPsi: 15000,
    maxRodLoadLbf: 238750,
  },
  SPM_TWS_2500: {
    id: 'SPM_TWS_2500',
    label: 'SPM TWS 2500',
    bore: 4.5,
    stroke: 10,
    plungers: 3,
    bblPerRev: 0.0492,
    maxPsi: 15000,
    maxRodLoadLbf: 273000,
  },
  CAT_WS255: {
    id: 'CAT_WS255',
    label: 'CAT WS255',
    bore: 4.5,
    stroke: 8,
    plungers: 5,
    bblPerRev: 0.0656,
    maxPsi: 12100,
    maxRodLoadLbf: 238000,
  },
  GD_2500Q: {
    id: 'GD_2500Q',
    label: 'GD 2500 Q',
    bore: 4.5,
    stroke: 8,
    plungers: 5,
    bblPerRev: 0.0656,
    maxPsi: 12400,
    maxRodLoadLbf: 225000,
  },
};

export const PUMP_TYPE_IDS = Object.keys(PUMP_SPECS) as PumpTypeId[];

export const PLUNGER_PRESETS = [4.0, 4.5, 5.0, 5.5] as const;

export function isPumpTypeId(value: string): value is PumpTypeId {
  return value in PUMP_SPECS;
}

/** Spreadsheet displacement: plungers × π × bore² × stroke / 38,808. */
export function bblPerRev(plungers: number, boreIn: number, strokeIn: number): number {
  if (!(plungers > 0) || !(boreIn > 0) || !(strokeIn > 0)) return 0;
  return (plungers * Math.PI * boreIn * boreIn * strokeIn) / 38808;
}

export type FluidEndId =
  | 'CAT_WS255'
  | 'SPM_QWS_2500_45'
  | 'SPM_QWS_2500_40'
  | 'SPM_TWS_2500'
  | 'SPM_TWS_2400'
  | 'SPM_TWS_2250'
  | 'GD_2500Q'
  | 'GD_HD3000';

export type FluidEndSpec = {
  id: FluidEndId;
  label: string;
  bore: number;
  stroke: number;
  plungers: number;
  maxPsi: number;
  powerEnd: string;
  maxRodLoadLbf: number;
  pinionRatio: number;
  oilPsi: string;
  oilTemp: string;
};

/** Exact fluid-end / power-end rows from the Rate-Pressure sheet. */
export const FLUID_ENDS: Record<FluidEndId, FluidEndSpec> = {
  CAT_WS255: {
    id: 'CAT_WS255',
    label: 'CAT WS255',
    bore: 4.5,
    stroke: 8,
    plungers: 5,
    maxPsi: 12100,
    powerEnd: 'CAT WS255',
    maxRodLoadLbf: 238000,
    pinionRatio: 6.353,
    oilPsi: '60–170 psi',
    oilTemp: '40–175°F',
  },
  SPM_QWS_2500_45: {
    id: 'SPM_QWS_2500_45',
    label: 'SPM QWS 2500 / ST9 4.5 in',
    bore: 4.5,
    stroke: 8,
    plungers: 5,
    maxPsi: 13015,
    powerEnd: 'SPM QWS 2500',
    maxRodLoadLbf: 207000,
    pinionRatio: 6.353,
    oilPsi: '60–200 psi',
    oilTemp: '40–175°F',
  },
  SPM_QWS_2500_40: {
    id: 'SPM_QWS_2500_40',
    label: 'SPM QWS 2500 / ST9 4 in',
    bore: 4.0,
    stroke: 8,
    plungers: 5,
    maxPsi: 13015,
    powerEnd: 'SPM QWS 2500',
    maxRodLoadLbf: 207000,
    pinionRatio: 6.353,
    oilPsi: '60–200 psi',
    oilTemp: '40–175°F',
  },
  SPM_TWS_2500: {
    id: 'SPM_TWS_2500',
    label: 'SPM TWS 2500',
    bore: 4.5,
    stroke: 8,
    plungers: 3,
    maxPsi: 15000,
    powerEnd: 'SPM TWS 2500',
    maxRodLoadLbf: 273000,
    pinionRatio: 6.375,
    oilPsi: '60–200 psi',
    oilTemp: '40–175°F',
  },
  SPM_TWS_2400: {
    id: 'SPM_TWS_2400',
    label: 'SPM TWS 2400',
    bore: 4.5,
    stroke: 8,
    plungers: 3,
    maxPsi: 15000,
    powerEnd: 'SPM TWS 2400',
    maxRodLoadLbf: 273000,
    pinionRatio: 5.588,
    oilPsi: '60–200 psi',
    oilTemp: '40–200°F',
  },
  SPM_TWS_2250: {
    id: 'SPM_TWS_2250',
    label: 'SPM TWS 2250',
    bore: 4.5,
    stroke: 8,
    plungers: 3,
    maxPsi: 15000,
    powerEnd: 'SPM TWS 2250',
    maxRodLoadLbf: 238750,
    pinionRatio: 6.353,
    oilPsi: '60–170 psi',
    oilTemp: '40–175°F',
  },
  GD_2500Q: {
    id: 'GD_2500Q',
    label: 'GD 2500 Q',
    bore: 4.5,
    stroke: 8,
    plungers: 5,
    maxPsi: 12400,
    powerEnd: 'GD 2500 Q',
    maxRodLoadLbf: 225000,
    pinionRatio: 6.353,
    oilPsi: '60–180 psi',
    oilTemp: '40–175°F',
  },
  GD_HD3000: {
    id: 'GD_HD3000',
    label: 'GD HD3000',
    bore: 5.0,
    stroke: 11,
    plungers: 3,
    maxPsi: 14006,
    powerEnd: 'GD HD3000',
    maxRodLoadLbf: 350000,
    pinionRatio: 7.842,
    oilPsi: '100–200 psi',
    oilTemp: '40–175°F',
  },
};

export const FLUID_END_IDS = Object.keys(FLUID_ENDS) as FluidEndId[];

export function isFluidEndId(value: string): value is FluidEndId {
  return value in FLUID_ENDS;
}

export type TransmissionId = 'TH55-E70' | 'CX48-P2300/TH48' | 'Allison 9823/9832' | 'TH55-E90';

/** Gear ratios from the Rate-Pressure sheet (null = gear not available). */
export const TRANSMISSION_GEARS: Record<TransmissionId, Array<number | null>> = {
  'TH55-E70': [6.25, 4.59, 3.38, 2.48, 1.83, 1.36, 1, null, null],
  'CX48-P2300/TH48': [3.34, 2.45, 2.2, 1.81, 1.62, 1.36, 1.19, 1, null],
  'Allison 9823/9832': [3.75, 2.69, 2.2, 1.77, 1.58, 1.27, 1, 0.72, null],
  'TH55-E90': [4.67, 3.43, 3.03, 2.53, 2.22, 1.85, 1.64, 1.36, 1],
};

export const TRANSMISSION_IDS = Object.keys(TRANSMISSION_GEARS) as TransmissionId[];

export function isTransmissionId(value: string): value is TransmissionId {
  return value in TRANSMISSION_GEARS;
}

export type EngineRating = '2250' | '2500';

/** Engine dyno BHP vs RPM from the Rate-Pressure sheet. */
export const ENGINE_BHP_CURVE: Record<EngineRating, Array<[number, number]>> = {
  '2250': [
    [600, 402.3000057428357],
    [700, 484.30770114282393],
    [800, 566.9200070426665],
    [900, 671.6796760373264],
    [1000, 776.9752871562837],
    [1100, 901.2356421858708],
    [1200, 1026.8938083708265],
    [1300, 1428.2255274991537],
    [1400, 1829.5572466274807],
    [1500, 1904.2130144605105],
    [1600, 1968.7430478309223],
    [1700, 2027.9411764705853],
    [1800, 2086.2745098039168],
    [1900, 2250],
    [1950, 2250],
  ],
  '2500': [
    [600, 344.24102132435297],
    [700, 386.2089965309655],
    [800, 434.659090909092],
    [900, 607.8899793388435],
    [1000, 778.7918201732549],
    [1100, 920.580566065917],
    [1200, 1069.989669421491],
    [1300, 1520.4028925619864],
    [1400, 1953.1407478330948],
    [1500, 2045.627771618621],
    [1600, 2138.5588842975158],
    [1700, 2249.031508264459],
    [1800, 2359.9080843398992],
    [1900, 2500],
    [1950, 2500],
  ],
};

export const DEFAULT_LOCKUP_RPM = 1400;
export const DEFAULT_DRIVELINE_LOSS = 0.15;
export const DEFAULT_PUMP_EFFICIENCY = 0.95;
