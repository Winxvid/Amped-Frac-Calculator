/**
 * Input parsing / validation / display helpers.
 * Calculator inputs are kept as raw strings so "empty" is distinguishable
 * from a typed 0, and results can show "—" until real data is entered.
 */

export const DASH = '—';

export type NumOpts = {
  /** Allow negative values (default false). */
  allowNegative?: boolean;
  /** Smallest accepted value (inclusive). Overrides the default 0 floor. */
  min?: number;
  /** Largest accepted value (inclusive). */
  max?: number;
  /**
   * Value used when the field is left empty. Only for true physical /
   * industry constants (e.g. water weight 8.33 ppg) — never for job data.
   */
  fallback?: number;
};

/** Parse a raw input string. Returns null for empty / non-numeric / non-finite. */
export function parseNum(raw: string | null | undefined): number | null {
  if (raw == null) return null;
  const t = String(raw).trim();
  if (t === '') return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/** Inline validation message for a raw value, or null when it is fine/empty. */
export function validateRaw(
  raw: string | null | undefined,
  opts: NumOpts = {},
): string | null {
  const t = raw == null ? '' : String(raw).trim();
  if (t === '') return null;
  const n = parseNum(t);
  if (n === null) return 'Enter a valid number';
  const min = opts.min ?? (opts.allowNegative ? -Infinity : 0);
  if (n < min) {
    return min === 0 && opts.min === undefined
      ? 'Must be 0 or greater'
      : `Must be ${min} or greater`;
  }
  if (opts.max !== undefined && n > opts.max) return `Must be ${opts.max} or less`;
  return null;
}

export type ResolvedNum = {
  num: number;
  filled: boolean;
  error: string | null;
};

/**
 * Resolve a raw string into the numeric view used by calculators.
 * `num` is always finite (0 when empty/invalid) so formulas never see NaN;
 * `filled` tells results whether to show a value or "—".
 */
export function resolveNum(raw: string, opts: NumOpts = {}): ResolvedNum {
  const error = validateRaw(raw, opts);
  const parsed = parseNum(raw);
  if (parsed === null || error) {
    if (parsed === null && !error && opts.fallback !== undefined) {
      return { num: opts.fallback, filled: true, error: null };
    }
    return { num: 0, filled: false, error };
  }
  return { num: parsed, filled: true, error: null };
}

/** True when every field has a usable value. */
export function allFilled(...fields: { filled: boolean }[]): boolean {
  return fields.every((f) => f.filled);
}

/** Format a number, or "—" when it is missing / NaN / Infinity. */
export function fmtNum(n: number | null | undefined, digits = 2): string {
  if (n == null || !Number.isFinite(n)) return DASH;
  return n.toFixed(digits);
}

/** Like fmtNum with thousands separators. */
export function fmtInt(n: number | null | undefined): string {
  if (n == null || !Number.isFinite(n)) return DASH;
  return Math.round(n).toLocaleString();
}

/** Show the formatted value only when `ready`; otherwise "—". */
export function showWhen(
  ready: boolean,
  n: number | null | undefined,
  digits = 2,
): string {
  return ready ? fmtNum(n, digits) : DASH;
}

/** Division that yields NaN (rendered as "—") instead of Infinity/0 on a zero divisor. */
export function safeDiv(a: number, b: number): number {
  return b === 0 || !Number.isFinite(a) || !Number.isFinite(b) ? NaN : a / b;
}
