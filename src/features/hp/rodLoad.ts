/**
 * Frac-pump rod load and max-pressure math.
 *
 * Rod load (lbf) = plunger area (in²) × treating pressure (psi)
 * Max safe PSI   = max rod load ÷ plunger area, then capped by the fluid-end rating.
 */

export type RodLoadBand = 'green' | 'amber' | 'red';
export type GoverningLimit = 'rod-load' | 'fluid-end';

export type MaxSafePsi = {
  rodLoadPsi: number;
  fluidEndPsi: number | null;
  governingPsi: number;
  governing: GoverningLimit;
};

/** Plunger face area in square inches: π × (bore / 2)². */
export function plungerAreaIn2(boreIn: number): number {
  if (!Number.isFinite(boreIn) || boreIn <= 0) return 0;
  const r = boreIn / 2;
  return Math.PI * r * r;
}

/** Instantaneous rod load in pounds-force. */
export function rodLoadLbf(boreIn: number, psi: number): number {
  if (!Number.isFinite(psi) || psi < 0) return 0;
  return plungerAreaIn2(boreIn) * psi;
}

/** Current rod load as a percent of the pump's max rod-load rating. */
export function rodLoadPercent(currentLbf: number, maxLbf: number): number {
  if (!Number.isFinite(currentLbf) || !Number.isFinite(maxLbf) || maxLbf <= 0) return 0;
  return (currentLbf / maxLbf) * 100;
}

/**
 * Status band for the live checker:
 * green < 80%, amber 80–95% inclusive, red above 95% (over-limit warning).
 */
export function rodLoadBand(percent: number): RodLoadBand {
  if (!Number.isFinite(percent) || percent > 95) return 'red';
  if (percent >= 80) return 'amber';
  return 'green';
}

/**
 * Highest treating pressure that stays inside both the rod-load rating and
 * the fluid-end max PSI (when a fluid-end rating is supplied).
 */
export function maxSafePsi(
  maxRodLoadLbf: number,
  boreIn: number,
  fluidEndMaxPsi?: number | null,
): MaxSafePsi | null {
  const area = plungerAreaIn2(boreIn);
  if (!(area > 0) || !Number.isFinite(maxRodLoadLbf) || maxRodLoadLbf <= 0) return null;

  const rodLoadPsi = maxRodLoadLbf / area;
  const fluid =
    fluidEndMaxPsi != null && Number.isFinite(fluidEndMaxPsi) && fluidEndMaxPsi > 0
      ? fluidEndMaxPsi
      : null;

  if (fluid != null && fluid < rodLoadPsi) {
    return {
      rodLoadPsi,
      fluidEndPsi: fluid,
      governingPsi: fluid,
      governing: 'fluid-end',
    };
  }

  return {
    rodLoadPsi,
    fluidEndPsi: fluid,
    governingPsi: rodLoadPsi,
    governing: 'rod-load',
  };
}

/** Hydraulic horsepower for one pump: BPM × PSI / 40.8. */
export function hhpPerPump(bpm: number, psi: number): number {
  if (!Number.isFinite(bpm) || !Number.isFinite(psi)) return 0;
  return (bpm * psi) / 40.8;
}
