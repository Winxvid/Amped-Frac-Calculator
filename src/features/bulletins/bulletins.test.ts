import { describe, expect, it } from 'vitest';
import { CALC_TAB_IDS } from '../../lib/constants';
import { ALL_TOOLS } from '../toolCatalog';
import { diluteHcl } from '../../lib/formulas';
import { BULLETIN_CATALOG, searchCatalog } from './catalog';
import { FIELD_BULLETINS, searchBulletins } from './data';
import { BULLETIN_DISCLAIMER, BULLETIN_IDS } from './types';
import { plungerAreaIn2, rodLoadLbf } from '../hp/rodLoad';
import { hoseVelocityFtS } from '../hp/hoseCount';

describe('bulletin catalog and data integrity', () => {
  it('covers every calculator section plus the dedicated hose handbook', () => {
    expect(FIELD_BULLETINS).toHaveLength(9);
    expect(BULLETIN_CATALOG).toHaveLength(9);
    expect(FIELD_BULLETINS.map((b) => b.id)).toEqual([...BULLETIN_IDS]);
    expect(BULLETIN_CATALOG.map((b) => b.id)).toEqual([...BULLETIN_IDS]);
    for (const tab of CALC_TAB_IDS) {
      expect(BULLETIN_IDS).toContain(tab);
    }
  });

  it('gives every bulletin the required handbook sections and 2–4 worked examples', () => {
    for (const b of FIELD_BULLETINS) {
      expect(b.title.length).toBeGreaterThan(10);
      expect(b.readMinutes).toBeGreaterThanOrEqual(4);
      expect(b.readMinutes).toBeLessThanOrEqual(6);
      expect(b.tldr).toHaveLength(3);
      expect(b.concepts.length).toBeGreaterThanOrEqual(5);
      expect(b.examples.length).toBeGreaterThanOrEqual(2);
      expect(b.examples.length).toBeLessThanOrEqual(4);
      expect(b.troubleshooting.length).toBeGreaterThanOrEqual(3);
      expect(b.safety.length).toBeGreaterThanOrEqual(2);
      expect(b.calculatorLinks.length).toBeGreaterThan(0);
      for (const ex of b.examples) {
        expect(ex.scenario.length).toBeGreaterThan(20);
        expect(ex.formula.length).toBeGreaterThan(8);
        expect(ex.steps.length).toBeGreaterThanOrEqual(2);
        expect(ex.answer.length).toBeGreaterThan(4);
      }
    }
  });

  it('points every calculator link at a real section or tool', () => {
    const ids = new Set(ALL_TOOLS.map((t) => t.id));
    for (const b of FIELD_BULLETINS) {
      for (const link of b.calculatorLinks) {
        expect(CALC_TAB_IDS).toContain(link.tab);
        if (link.toolId) expect(ids.has(link.toolId), link.toolId).toBe(true);
      }
    }
  });

  it('searches catalog and full bulletin text', () => {
    expect(searchCatalog('rod load').map((b) => b.id)).toContain('hp');
    expect(searchBulletins('mass balance').map((b) => b.id)).toContain('chem');
    expect(searchBulletins('bucket', 'blender').map((b) => b.id)).toEqual(['blender']);
    expect(searchBulletins('zzzz-no-match')).toEqual([]);
    expect(searchCatalog('hose velocity').map((b) => b.id)).toContain('hoses');
    expect(searchBulletins('17.16').map((b) => b.id)).toContain('hoses');
  });

  it('keeps the educational disclaimer wording available to the UI', () => {
    expect(BULLETIN_DISCLAIMER).toMatch(/Educational reference only/);
    expect(BULLETIN_DISCLAIMER).toMatch(/SOPs/);
  });
});

describe('worked-example math checks', () => {
  it('matches the Chem HCl mass-balance dilution example', () => {
    const result = diluteHcl(1000, 28, 15, 9.52);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.waterGal).toBeCloseTo(989.3, 1);
    expect(result.finalVolGal).toBeCloseTo(1989.3, 1);
    const chem = FIELD_BULLETINS.find((b) => b.id === 'chem');
    const example = chem?.examples.find((ex) => ex.id === 'chem-hcl-dilution');
    expect(example?.answer).toMatch(/989\.3/);
    expect(example?.answer).toMatch(/1,989\.3/);
  });

  it('matches the HP rod-load comparison at 10,000 psi', () => {
    expect(rodLoadLbf(4.5, 10000)).toBeCloseTo(159043.128, 2);
    expect(rodLoadLbf(5.0, 10000)).toBeCloseTo(196349.541, 2);
    expect(plungerAreaIn2(4.5)).toBeCloseTo(15.904, 3);
    const hp = FIELD_BULLETINS.find((b) => b.id === 'hp');
    const example = hp?.examples.find((ex) => ex.id === 'hp-rod-load-compare');
    expect(example?.answer).toMatch(/159,043/);
    expect(example?.answer).toMatch(/196,350/);
  });

  it('matches math wellbore and chem GPT examples', () => {
    expect(25 * 0.0009714 * 5000).toBeCloseTo(121.425, 3);
    expect(8.4 / (100 * 0.042)).toBeCloseTo(2, 10);
    expect(2581 * 42 * 1.25).toBeCloseTo(135502.5, 6);
    expect(110 * 12500 / 40.8).toBeCloseTo(33700.98, 2);
  });

  it('matches the hose bulletin velocity anchors and 100 BPM comparison', () => {
    expect(hoseVelocityFtS(10, 4)).toBeCloseTo(10.73, 1);
    expect(hoseVelocityFtS(15, 4)).toBeCloseTo(16.09, 1);
    expect(hoseVelocityFtS(22, 6)).toBeCloseTo(10.49, 1);
    const hoses = FIELD_BULLETINS.find((b) => b.id === 'hoses');
    const compare = hoses?.examples.find((ex) => ex.id === 'hose-100-bpm-compare');
    expect(compare?.answer).toMatch(/10× 4"/);
    expect(compare?.answer).toMatch(/5× 6"/);
    expect(compare?.answer).toMatch(/3× 8"/);
    expect(hoses?.calculatorLinks.some((l) => l.toolId === 'hp__suction-discharge-hose-count')).toBe(
      true,
    );
  });
});
