import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  loadStage,
  saveStage,
  emptyStage,
  stageHasData,
  STAGE_STORAGE_KEY,
  sanitizeStage,
  type StageKey,
  type StageValues,
} from '../lib/stage';
import { parseNum } from '../lib/numeric';

type CalcStateContextValue = {
  /** Shared Active Stage values as raw input strings ("" = not entered). */
  stage: StageValues;
  setStageValue: (key: StageKey, raw: string) => void;
  /** Wipe every shared value (new stage / new pad). */
  clearStage: () => void;
  hasStageData: boolean;
  /** Bumps on every clear so cards can drop their local what-if overrides. */
  stageEpoch: number;
  /** Numeric conveniences (0 when empty) kept for simple consumers. */
  cleanRate: number;
  setCleanRate: (n: number) => void;
  /** Latest PPR from the Sand page's Auger Dimensions calculator. */
  augerPpr: number;
  setAugerPpr: (n: number) => void;
};

const CalcStateContext = createContext<CalcStateContextValue | null>(null);

const numToRaw = (n: number) => (Number.isFinite(n) && n !== 0 ? String(n) : '');
const store = () => (typeof localStorage === 'undefined' ? undefined : localStorage);

export function CalcStateProvider({ children }: { children: ReactNode }) {
  const [stage, setStage] = useState<StageValues>(() => loadStage(store()));
  const [stageEpoch, setStageEpoch] = useState(0);
  const skipFirstSave = useRef(true);

  useEffect(() => {
    if (skipFirstSave.current) {
      skipFirstSave.current = false;
      return;
    }
    saveStage(store(), stage);
  }, [stage]);

  // Keep multiple open tabs / installed-app windows in sync.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STAGE_STORAGE_KEY) return;
      try {
        setStage(e.newValue ? sanitizeStage(JSON.parse(e.newValue)) : emptyStage());
      } catch {
        /* ignore */
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setStageValue = useCallback((key: StageKey, raw: string) => {
    setStage((prev) => (prev[key] === raw ? prev : { ...prev, [key]: raw }));
  }, []);

  const clearStage = useCallback(() => {
    setStage(emptyStage());
    setStageEpoch((n) => n + 1);
  }, []);

  const setCleanRate = useCallback(
    (n: number) => setStageValue('cleanRate', numToRaw(n)),
    [setStageValue],
  );
  const setAugerPpr = useCallback(
    (n: number) => setStageValue('augerPpr', numToRaw(n)),
    [setStageValue],
  );

  const value = useMemo<CalcStateContextValue>(
    () => ({
      stage,
      setStageValue,
      clearStage,
      hasStageData: stageHasData(stage),
      stageEpoch,
      cleanRate: parseNum(stage.cleanRate) ?? 0,
      setCleanRate,
      augerPpr: parseNum(stage.augerPpr) ?? 0,
      setAugerPpr,
    }),
    [stage, setStageValue, clearStage, stageEpoch, setCleanRate, setAugerPpr],
  );

  return (
    <CalcStateContext.Provider value={value}>{children}</CalcStateContext.Provider>
  );
}

export function useCalcState() {
  const ctx = useContext(CalcStateContext);
  if (!ctx) throw new Error('useCalcState must be used within CalcStateProvider');
  return ctx;
}
