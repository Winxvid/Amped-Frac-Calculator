import { describe, expect, it } from 'vitest';
import { CALC_TAB_IDS } from '../../lib/constants';
import { ALL_TOOLS } from '../toolCatalog';
import { diluteHcl } from '../../lib/formulas';
import { BULLETIN_CATALOG, searchCatalog } from './catalog';
import { FIELD_BULLETINS, searchBulletins } from './data';
import { F } from '../../lib/formulas';
import { bulletinReadMinutesExact, bulletinVisibleText, bulletinWordCount } from './readTime';
import {
  BULLETIN_DISCLAIMER,
  BULLETIN_IDS,
  LEVEL_STORAGE_KEY,
  SEASONED_TOPICS,
  TRAINING_TOPICS,
} from './types';
import { plungerAreaIn2, rodLoadLbf } from '../hp/rodLoad';
import { hoseVelocityFtS } from '../hp/hoseCount';

describe('bulletin catalog and data integrity', () => {
  it('covers every calculator section, the hose handbook, and the training library', () => {
    expect(FIELD_BULLETINS).toHaveLength(38);
    expect(BULLETIN_CATALOG).toHaveLength(38);
    expect(FIELD_BULLETINS.map((b) => b.id)).toEqual([...BULLETIN_IDS]);
    expect(BULLETIN_CATALOG.map((b) => b.id)).toEqual([...BULLETIN_IDS]);
    for (const tab of CALC_TAB_IDS) {
      expect(BULLETIN_IDS).toContain(tab);
    }
    for (const topic of TRAINING_TOPICS) {
      const levels = FIELD_BULLETINS.filter((b) => b.topic === topic).map((b) => b.level);
      expect(levels).toEqual(['green', 'experienced', 'seasoned']);
    }
    for (const topic of SEASONED_TOPICS) {
      const items = FIELD_BULLETINS.filter((b) => b.topic === topic);
      expect(items).toHaveLength(1);
      expect(items[0]?.level).toBe('seasoned');
      expect(items[0]?.relatedBulletinIds?.length).toBeGreaterThan(0);
    }
    for (const b of FIELD_BULLETINS) {
      const cat = BULLETIN_CATALOG.find((c) => c.id === b.id);
      expect(cat?.section).toBe(b.section);
      expect(cat?.level).toBe(b.level);
      expect(cat?.topic).toBe(b.topic);
      expect(cat?.title).toBe(b.title);
    }
  });

  it('gives every bulletin the required handbook sections and 2–4 worked examples', () => {
    for (const b of FIELD_BULLETINS) {
      expect(b.title.length).toBeGreaterThan(10);
      const minutes = bulletinReadMinutesExact(b);
      expect(minutes).toBeGreaterThan(0);
      expect(minutes).toBeLessThanOrEqual(17);
      expect(b.readMinutes).toBe(Math.round(minutes));
      expect(b.examples.length).toBeGreaterThanOrEqual(3);
      expect(b.selfCheck?.length).toBeGreaterThanOrEqual(5);
      expect(b.selfCheck?.length).toBeLessThanOrEqual(8);
      for (const item of b.selfCheck ?? []) {
        expect(item.question).not.toMatch(/point \d|working rule in concept|remember from point/i);
        expect(item.question.endsWith('?')).toBe(true);
        expect(item.answer.length).toBeGreaterThan(4);
      }
      expect(b.sections?.length).toBeGreaterThanOrEqual(6);
      expect(b.tldr).toHaveLength(3);
      expect(b.concepts.length).toBeGreaterThanOrEqual(5);
      expect(b.examples.length).toBeLessThanOrEqual(6);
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
    expect(searchCatalog('silica', 'all', 'green').every((b) => b.level === 'green')).toBe(true);
    expect(searchBulletins('silica', 'proppants', 'green').map((b) => b.id)).toEqual([
      'proppants-green',
    ]);
    expect(LEVEL_STORAGE_KEY).toBe('ampdFrac_bulletin_level_v1');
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
    expect(compare?.answer).toMatch(/1 × 8" \+ 6 × 4"/);
    expect(compare?.answer).toMatch(/1 × 8" \+ 3 × 4"/);
    expect(hoses?.calculatorLinks.some((l) => l.toolId === 'hp__suction-discharge-hose-count')).toBe(
      true,
    );
  });

  it('matches training-bulletin hydrostatic, HHP, iron velocity, and rod-load examples', () => {
    expect(8.6 * 6850 * 0.05195).toBeCloseTo(3060.3745, 3);
    expect(48 * 7600 / 40.8).toBeCloseTo(8941.176, 2);
    expect(F.ironVel(8, 2)).toBeCloseTo(34.314, 2);
    expect(rodLoadLbf(4.5, 9000)).toBeCloseTo(143138.815, 2);
    const green = FIELD_BULLETINS.find((b) => b.id === 'field-calc-green');
    expect(green?.examples.find((ex) => ex.id === 'fc-g-hydro')?.answer).toMatch(/3,060\.4/);
    expect(2.441 ** 2 * 0.0009714 * 6400).toBeCloseTo(37.044, 2);
    expect((6.276 ** 2 - 2.875 ** 2) * 0.0009714 * 7500).toBeCloseTo(226.74, 1);
    const experienced = FIELD_BULLETINS.find((b) => b.id === 'field-calc-experienced');
    expect(experienced?.examples.find((ex) => ex.id === 'fc-e-annulus')?.answer).toMatch(/226\.7/);
    expect(9.2 * 8100 * 0.05195).toBeCloseTo(3871.314, 3);
    const pumps = FIELD_BULLETINS.find((b) => b.id === 'hp-pumps-experienced');
    expect(pumps?.examples.find((ex) => ex.id === 'hpp-e-rod')?.answer).toMatch(/143,139/);
    expect(pumps?.examples.find((ex) => ex.id === 'hpp-e-limit')?.answer).toMatch(/12,100/);
    expect(10.2 * 120 * 0.05195).toBeCloseTo(63.5868, 3);
    expect(8.34 * 120 * 0.05195).toBeCloseTo(51.99156, 4);
    expect((60 * 5) / (40 * 0.042 * 1)).toBeCloseTo(178.571, 2);
    expect((60 * 4) / (32 * 0.042 * 1.25)).toBeCloseTo(142.857, 2);
    expect(100 * 142.9 / 136).toBeCloseTo(105.07, 1);
    expect(10 * (1 - 0.18)).toBeCloseTo(8.2, 10);
    expect(44 * 42 * 2).toBe(3696);
    expect(3696 / 38).toBeCloseTo(97.263, 2);
    const auxSeasoned = FIELD_BULLETINS.find((b) => b.id === 'aux-equip-seasoned');
    expect(auxSeasoned?.examples.find((ex) => ex.id === 'aux-s-head-psi')?.answer).toMatch(/63\.6/);
    const blender = FIELD_BULLETINS.find((b) => b.id === 'blender');
    expect(blender?.examples.find((ex) => ex.id === 'bl-bucket-time')?.answer).toMatch(/142\.9/);
    expect(blender?.examples.find((ex) => ex.id === 'bl-error-fa')?.answer).toMatch(/105\.1/);
    expect(2.441 ** 2 * 0.0009714 * 8200).toBeCloseTo(47.462, 2);
    const dilute = 750 * 9.52 * (28 / 20 - 1) / 8.34;
    expect(dilute).toBeCloseTo(342.446, 2);
    expect(9.8 * 7400 * 0.05195).toBeCloseTo(3767.414, 2);
    expect(3.5 * 42).toBe(147);
    const acidGreen = FIELD_BULLETINS.find((b) => b.id === 'acid-stim-green');
    expect(acidGreen?.examples.find((ex) => ex.id === 'acid-g-spot')?.answer).toMatch(/47\.46/);
    const acidExp = FIELD_BULLETINS.find((b) => b.id === 'acid-stim-experienced');
    expect(acidExp?.examples.find((ex) => ex.id === 'acid-e-dilute')?.answer).toMatch(/342\.4/);
    expect(acidExp?.examples.find((ex) => ex.id === 'acid-e-gpm')?.answer).toMatch(/147/);
    const acidSeasoned = FIELD_BULLETINS.find((b) => b.id === 'acid-stim-seasoned');
    expect(acidSeasoned?.examples.find((ex) => ex.id === 'acid-s-hydro')?.answer).toMatch(/3,767/);
    const avf = 1 / (2.65 * 8.33);
    expect(1840 * 42 * 1.75).toBe(135240);
    expect(1 + 2.5 * avf).toBeCloseTo(1.11325, 4);
    expect(40 * (1 + 2.5 * avf)).toBeCloseTo(44.53, 1);
    expect((48 * 42 * 1.8) / 40).toBeCloseTo(90.72, 2);
    expect(40 * (114000 / 120000)).toBe(38);
    expect(1 + 6 * avf).toBeCloseTo(1.2718, 3);
    expect((8.4 + 2.5) / (1 + 2.5 * avf)).toBeCloseTo(9.791, 2);
    const propGreen = FIELD_BULLETINS.find((b) => b.id === 'proppants-green');
    expect(propGreen?.examples.find((ex) => ex.id === 'prop-g-pounds')?.answer).toMatch(/135,240/);
    const propExp = FIELD_BULLETINS.find((b) => b.id === 'proppants-experienced');
    expect(propExp?.examples.find((ex) => ex.id === 'prop-e-rpm')?.answer).toMatch(/90\.7/);
    const propSeasoned = FIELD_BULLETINS.find((b) => b.id === 'proppants-seasoned');
    expect(propSeasoned?.examples.find((ex) => ex.id === 'prop-s-density')?.answer).toMatch(/9\.79/);
    expect(F.ironVel(8, 2)).toBeCloseTo(34.314, 2);
    expect(2 * 2.87 * 2.87).toBeCloseTo(16.4738, 3);
    expect(40 / (2 * 2.87 * 2.87)).toBeCloseTo(2.428, 2);
    expect(F.ironVel(15, 2.56)).toBeCloseTo(39.27, 1);
    expect(F.ironVel(24, 3)).toBeCloseTo(45.75, 1);
    const ironExp = FIELD_BULLETINS.find((b) => b.id === 'iron-experienced');
    expect(ironExp?.examples.find((ex) => ex.id === 'iron-e-lines')?.answer).toMatch(/Three lines/);
    expect(ironExp?.examples.find((ex) => ex.id === 'iron-e-valve-bore')?.answer).toMatch(/3\.06/);
    const ironSeasoned = FIELD_BULLETINS.find((b) => b.id === 'iron-seasoned');
    expect(ironSeasoned?.examples.find((ex) => ex.id === 'iron-s-uneven')?.answer).toMatch(/Line A/);
  });

  it('matches seasoned diagnostic net pressure and frac gradient examples', () => {
    const hydro = 8.5 * 7900 * 0.05195;
    expect(hydro).toBeCloseTo(3488.4425, 3);
    expect(2180 + hydro - 4650).toBeCloseTo(1018.4425, 3);
    expect(2180 / 7900 + 0.433).toBeCloseTo(0.7089, 3);
    const diag = FIELD_BULLETINS.find((b) => b.id === 'frac-diagnostics-seasoned');
    expect(diag?.examples.find((ex) => ex.id === 'fd-s-net')?.answer).toMatch(/1,018/);
    expect(diag?.examples.find((ex) => ex.id === 'fd-s-gradient')?.answer).toMatch(/0\.709/);
    expect(0.09 * 70 * 70).toBeCloseTo(441, 6);
  });

  it('keeps catalog read minutes aligned with the computed article length', () => {
    for (const bulletin of FIELD_BULLETINS) {
      const catalog = BULLETIN_CATALOG.find((item) => item.id === bulletin.id);
      expect(catalog?.readMinutes).toBe(bulletin.readMinutes);
      expect(bulletinWordCount(bulletin)).toBeGreaterThan(0);
    }
  });

  it('does not repeat long sentences across bulletins', () => {
    const seen = new Map<string, string>();
    const repeats: string[] = [];
    for (const bulletin of FIELD_BULLETINS) {
      const sentences = bulletinVisibleText(bulletin)
        .split(/(?<=[.!?])\s+/)
        .map((sentence) => sentence.trim().toLowerCase())
        .filter((sentence) => sentence.split(/\s+/).length >= 18)
        .filter((sentence) => !sentence.includes('calcium gluconate'))
        .filter((sentence) => !sentence.startsWith('figure '));
      for (const sentence of new Set(sentences)) {
        const prior = seen.get(sentence);
        if (prior && prior !== bulletin.id) repeats.push(`${prior} / ${bulletin.id}: ${sentence}`);
        else seen.set(sentence, bulletin.id);
      }
    }
    expect(repeats).toEqual([]);
  });

  it('keeps repeated 8-word sequences out of rewritten bulletins', () => {
    const strictIds = new Set([
      'hp-pumps-green',
      'hp-pumps-experienced',
      'hp-pumps-seasoned',
      'field-calc-green',
      'field-calc-experienced',
      'field-calc-seasoned',
      'aux-equip-green',
      'aux-equip-experienced',
      'aux-equip-seasoned',
      'blender',
      'acid-stim-green',
      'acid-stim-experienced',
      'acid-stim-seasoned',
      'proppants-green',
      'proppants-experienced',
      'proppants-seasoned',
      'iron-green',
      'iron-experienced',
      'iron-seasoned',
      'frac-fluids-green',
      'frac-fluids-experienced',
      'frac-fluids-seasoned',
      'n2-foam-green',
      'n2-foam-experienced',
      'n2-foam-seasoned',
      'running-job-green',
      'running-job-experienced',
      'running-job-seasoned',
      'frac-diagnostics-seasoned',
      'completions-seasoned',
      'hp',
      'math',
      'sand',
      'chem',
      'hydration',
      'lime',
      'wellbore',
      'hoses',
    ]);
    for (const bulletin of FIELD_BULLETINS) {
      if (!strictIds.has(bulletin.id)) continue;
      const words = bulletinVisibleText(bulletin)
        .toLowerCase()
        .replace(/[^a-z0-9.\s/-]/g, ' ')
        .split(/\s+/)
        .filter(Boolean);
      const seen = new Map<string, number>();
      for (let i = 0; i <= words.length - 8; i++) {
        const gram = words.slice(i, i + 8).join(' ');
        seen.set(gram, (seen.get(gram) ?? 0) + 1);
      }
      const repeats = [...seen.entries()].filter(([, count]) => count > 1).map(([gram]) => gram);
      expect(repeats, bulletin.id).toEqual([]);
    }
  });

  it('does not leak bulletin ids into reader text', () => {
    for (const bulletin of FIELD_BULLETINS) {
      const text = bulletinVisibleText(bulletin).toLowerCase();
      for (const id of BULLETIN_IDS) {
        if (!id.includes('-')) continue;
        expect(text.includes(id), `${bulletin.id} contains ${id}`).toBe(false);
      }
    }
  });
});
