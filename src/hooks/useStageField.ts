import { useCallback, useEffect, useState } from 'react';
import { useCalcState } from '../context/CalcStateContext';
import { resolveNum, type NumOpts } from '../lib/numeric';
import type { StageKey } from '../lib/stage';
import type { LinkState, NumInput } from './useNum';

/**
 * Numeric input linked to the shared Active Stage. Typing writes to the stage
 * (and every other linked calculator updates). Tapping the Linked badge
 * detaches just this field so it can be used for local what-if numbers.
 */
export function useStageField(key: StageKey, opts: NumOpts = {}): NumInput {
  const { stage, setStageValue, stageEpoch } = useCalcState();
  // null = linked to the stage; string = local override
  const [local, setLocal] = useState<string | null>(null);

  useEffect(() => {
    setLocal(null);
  }, [stageEpoch]);

  const stageRaw = stage[key];
  const linked = local === null;
  const raw = linked ? stageRaw : local;

  const set = useCallback(
    (v: string) => (linked ? setStageValue(key, v) : setLocal(v)),
    [linked, key, setStageValue],
  );
  const setSample = useCallback((v: string) => setLocal(v), []);
  const clear = useCallback(() => set(''), [set]);
  const unlink = useCallback(() => setLocal(stageRaw), [stageRaw]);
  const relink = useCallback(() => setLocal(null), []);

  const link: LinkState = {
    active: linked && stageRaw.trim() !== '',
    overridden: !linked,
    unlink,
    relink,
  };

  return { raw, set, setSample, clear, fallback: opts.fallback, link, ...resolveNum(raw, opts) };
}

export type StageChoice = {
  value: string;
  set: (v: string) => void;
  setSample: (v: string) => void;
  link: LinkState;
};

/** Select-style shared value (e.g. tote type, proppant type). "" = not chosen. */
export function useStageChoice(key: StageKey): StageChoice {
  const { stage, setStageValue, stageEpoch } = useCalcState();
  const [local, setLocal] = useState<string | null>(null);

  useEffect(() => {
    setLocal(null);
  }, [stageEpoch]);

  const stageRaw = stage[key];
  const linked = local === null;
  const set = useCallback(
    (v: string) => (linked ? setStageValue(key, v) : setLocal(v)),
    [linked, key, setStageValue],
  );

  return {
    value: linked ? stageRaw : (local as string),
    set,
    setSample: useCallback((v: string) => setLocal(v), []),
    link: {
      active: linked && stageRaw.trim() !== '',
      overridden: !linked,
      unlink: () => setLocal(stageRaw),
      relink: () => setLocal(null),
    },
  };
}
