import { describe, expect, it } from 'vitest';
import {
  DASH,
  allFilled,
  fmtInt,
  fmtNum,
  parseNum,
  resolveNum,
  safeDiv,
  showWhen,
  validateRaw,
} from './numeric';

describe('parseNum', () => {
  it('parses numbers and treats empty / junk as null', () => {
    expect(parseNum('12.5')).toBe(12.5);
    expect(parseNum(' 3 ')).toBe(3);
    expect(parseNum('0')).toBe(0);
    expect(parseNum('-4')).toBe(-4);
    expect(parseNum('')).toBeNull();
    expect(parseNum('   ')).toBeNull();
    expect(parseNum('abc')).toBeNull();
    expect(parseNum('Infinity')).toBeNull();
    expect(parseNum('NaN')).toBeNull();
    expect(parseNum(undefined)).toBeNull();
  });
});

describe('validateRaw', () => {
  it('is quiet for empty and valid values', () => {
    expect(validateRaw('')).toBeNull();
    expect(validateRaw('0')).toBeNull();
    expect(validateRaw('12')).toBeNull();
  });

  it('flags invalid and negative input', () => {
    expect(validateRaw('1e999')).toBe('Enter a valid number');
    expect(validateRaw('-1')).toBe('Must be 0 or greater');
  });

  it('honours allowNegative, min and max', () => {
    expect(validateRaw('-1', { allowNegative: true })).toBeNull();
    expect(validateRaw('0.5', { min: 1 })).toBe('Must be 1 or greater');
    expect(validateRaw('101', { max: 100 })).toBe('Must be 100 or less');
  });
});

describe('resolveNum', () => {
  it('empty -> not filled, num 0 (never NaN)', () => {
    expect(resolveNum('')).toEqual({ num: 0, filled: false, error: null });
  });

  it('typed zero is a real, filled value', () => {
    expect(resolveNum('0')).toEqual({ num: 0, filled: true, error: null });
  });

  it('negative / invalid -> not filled with a message', () => {
    expect(resolveNum('-5')).toEqual({ num: 0, filled: false, error: 'Must be 0 or greater' });
    expect(resolveNum('x')).toMatchObject({ filled: false, num: 0 });
    expect(resolveNum('-5', { allowNegative: true })).toEqual({
      num: -5,
      filled: true,
      error: null,
    });
  });

  it('fallback applies to empty only, never to invalid input', () => {
    expect(resolveNum('', { fallback: 8.33 })).toEqual({ num: 8.33, filled: true, error: null });
    expect(resolveNum('9', { fallback: 8.33 }).num).toBe(9);
    expect(resolveNum('-1', { fallback: 8.33 })).toMatchObject({ filled: false, num: 0 });
  });
});

describe('display helpers', () => {
  it('fmtNum / fmtInt return a dash for non-finite values', () => {
    expect(fmtNum(1.005, 2)).toBe('1.00');
    expect(fmtNum(NaN)).toBe(DASH);
    expect(fmtNum(Infinity)).toBe(DASH);
    expect(fmtNum(null)).toBe(DASH);
    expect(fmtInt(1234.4)).toBe('1,234');
    expect(fmtInt(-Infinity)).toBe(DASH);
  });

  it('showWhen hides results until ready', () => {
    expect(showWhen(false, 5)).toBe(DASH);
    expect(showWhen(true, 5, 1)).toBe('5.0');
    expect(showWhen(true, NaN)).toBe(DASH);
  });

  it('allFilled / safeDiv', () => {
    expect(allFilled({ filled: true }, { filled: true })).toBe(true);
    expect(allFilled({ filled: true }, { filled: false })).toBe(false);
    expect(Number.isNaN(safeDiv(1, 0))).toBe(true);
    expect(safeDiv(6, 3)).toBe(2);
    expect(fmtNum(safeDiv(1, 0))).toBe(DASH);
  });
});
