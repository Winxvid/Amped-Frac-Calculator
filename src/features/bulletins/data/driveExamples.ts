/**
 * Drive constants for the mixed diesel and electric bulletin examples.
 * Gear ratios are the ratios behind the app's High-Rate Gear Optimizer rates.
 */

import { BASE_GEARS, EXTRA_GEARS } from '../../shared/fieldData';

/** Electric frac-pump motor rating used in the worked examples, horsepower. */
export const ELECTRIC_MOTOR_HP = 3000;

/** Electric motor speed. The motor runs at this constant speed. */
export const ELECTRIC_MOTOR_RPM = 1800;

/** Diesel transmission maximum input speed used in the worked examples. */
export const DIESEL_INPUT_RPM_MAX = 1900;

/**
 * Nine-speed ratios behind the gear optimizer rates, gear 1 through gear 9.
 * At 1,800 rpm these ratios produce the optimizer per-pump rates.
 */
export const POWERSHIFT_RATIOS = [4.45, 3.84, 3.26, 2.74, 2.36, 2.01, 1.75, 1.51, 1.28] as const;

/** Pinion ratio used with these gear rates. */
export const PINION_RATIO = 6.353;

/** Pump used with these examples: five plungers, 4.5 inch bore, 8 inch stroke. */
export const EXAMPLE_PLUNGERS = 5;
export const EXAMPLE_BORE_IN = 4.5;
export const EXAMPLE_STROKE_IN = 8;

/** Company efficiency used in the bulletin examples. */
export const PUMP_EFFICIENCY = 1;

/** Optimizer per-pump rates at 1,800 rpm, gears 1 through 9. */
export const OPTIMIZER_GEAR_RATES: ReadonlyArray<readonly [number, number]> = [
  ...BASE_GEARS,
  ...EXTRA_GEARS,
];

export function exampleBblPerRev(): number {
  return (
    (EXAMPLE_PLUNGERS * Math.PI * EXAMPLE_BORE_IN * EXAMPLE_BORE_IN * EXAMPLE_STROKE_IN) / 38808
  );
}

export function exampleCrankRpm(inputRpm: number, gear: number): number {
  const ratio = POWERSHIFT_RATIOS[gear - 1];
  return inputRpm / (ratio * PINION_RATIO);
}

/** Optimizer rate at 1,800 rpm, scaled by input speed. */
export function optimizerRateBpm(inputRpm: number, gear: number): number {
  const row = OPTIMIZER_GEAR_RATES[gear - 1];
  return row[1] * (inputRpm / ELECTRIC_MOTOR_RPM);
}

/** Available hydraulic horsepower equals input horsepower at 100 percent efficiency. */
export function availableHhp(inputHp: number): number {
  return inputHp;
}
