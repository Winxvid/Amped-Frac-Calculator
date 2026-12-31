/**
 * Teaching constants for mixed diesel and electric frac pumps.
 * Gear ratios are examples for worked problems. They are not confirmed
 * owner ratios and can be swapped here when the owner confirms a set.
 */

/** Electric frac-pump motor rating used in the worked examples, horsepower. */
export const ELECTRIC_MOTOR_HP = 3000;

/** Electric motor speed. The motor runs at this constant speed. */
export const ELECTRIC_MOTOR_RPM = 1800;

/** Diesel transmission maximum input speed used in the worked examples. */
export const DIESEL_INPUT_RPM_MAX = 1900;

/**
 * Example nine-speed ratios, gear 1 through gear 9.
 * These match the nine-speed set already stored for the gear calculator.
 * They are example ratios, not the owner's confirmed ratios.
 */
export const EXAMPLE_POWERSHIFT_RATIOS = [4.67, 3.43, 3.03, 2.53, 2.22, 1.85, 1.64, 1.36, 1.0] as const;

/** Example pinion ratio already used in the pump bulletins. */
export const EXAMPLE_PINION_RATIO = 6.353;

/** Example pump: five plungers, 4.5 inch bore, 8 inch stroke. */
export const EXAMPLE_PLUNGERS = 5;
export const EXAMPLE_BORE_IN = 4.5;
export const EXAMPLE_STROKE_IN = 8;

/** App volumetric-efficiency assumption used with these examples. */
export const EXAMPLE_PUMP_EFFICIENCY = 0.95;

/**
 * Assumed driveline loss from input horsepower to hydraulic horsepower.
 * This is the calculator assumption of 15 percent, not a measured fleet value.
 */
export const ASSUMED_DRIVELINE_LOSS = 0.15;

export function exampleBblPerRev(): number {
  return (
    (EXAMPLE_PLUNGERS * Math.PI * EXAMPLE_BORE_IN * EXAMPLE_BORE_IN * EXAMPLE_STROKE_IN) / 38808
  );
}

export function exampleCrankRpm(inputRpm: number, gear: number): number {
  const ratio = EXAMPLE_POWERSHIFT_RATIOS[gear - 1];
  return inputRpm / (ratio * EXAMPLE_PINION_RATIO);
}

export function exampleRateBpm(inputRpm: number, gear: number): number {
  return exampleCrankRpm(inputRpm, gear) * exampleBblPerRev() * EXAMPLE_PUMP_EFFICIENCY;
}

export function assumedAvailableHhp(inputHp: number): number {
  return inputHp * (1 - ASSUMED_DRIVELINE_LOSS);
}
