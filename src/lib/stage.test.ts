import { describe, expect, it } from 'vitest';
import {
  STAGE_KEYS,
  STAGE_STORAGE_KEY,
  emptyStage,
  loadStage,
  sanitizeStage,
  saveStage,
  stageHasData,
  stageSummary,
} from './stage';

function memoryStorage(initial: Record<string, string> = {}) {
  const data = { ...initial };
  return {
    data,
    getItem: (k: string) => data[k] ?? null,
    setItem: (k: string, v: string) => {
      data[k] = v;
    },
  };
}

describe('stage store helpers', () => {
  it('covers every shared job parameter', () => {
    expect([...STAGE_KEYS]).toEqual(
      expect.arrayContaining([
        'cleanRate',
        'slurryRate',
        'treatingPressure',
        'ppa',
        'propSg',
        'propType',
        'stageCleanVol',
        'activePumps',
        'pumpsOnLocation',
        'pumpHp',
        'pumpEff',
        'gpt',
        'toteType',
      ]),
    );
  });

  it('starts completely empty', () => {
    const s = emptyStage();
    expect(STAGE_KEYS.every((k) => s[k] === '')).toBe(true);
    expect(stageHasData(s)).toBe(false);
  });

  it('round-trips through storage', () => {
    const st = memoryStorage();
    const stage = { ...emptyStage(), cleanRate: '65', toteType: '330-gal tote' };
    saveStage(st, stage);
    expect(loadStage(st)).toEqual(stage);
  });

  it('sanitizes corrupt storage instead of throwing', () => {
    expect(loadStage(memoryStorage({ [STAGE_STORAGE_KEY]: '{oops' }))).toEqual(emptyStage());
    expect(sanitizeStage(null)).toEqual(emptyStage());
    expect(sanitizeStage({ cleanRate: 50, ppa: { x: 1 }, bogus: 'x', gpt: '1.5' })).toEqual({
      ...emptyStage(),
      cleanRate: '50',
      gpt: '1.5',
    });
    expect(sanitizeStage({ cleanRate: NaN }).cleanRate).toBe('');
  });

  it('summarises only populated values with units', () => {
    const s = { ...emptyStage(), cleanRate: '65', propType: 'Natural White Sand', ppa: ' ' };
    expect(stageSummary(s)).toEqual([
      { key: 'cleanRate', label: 'Clean Rate', value: '65 BPM' },
      { key: 'propType', label: 'Proppant', value: 'Natural White Sand' },
    ]);
  });
});
