import { useCallback, useState } from 'react';
import { resolveNum, type NumOpts, type ResolvedNum } from '../lib/numeric';

/** Link state for fields backed by the shared Active Stage store. */
export type LinkState = {
  /** Value currently comes from (and writes to) the shared stage. */
  active: boolean;
  /** Tapped "unlink": this field is a local what-if override. */
  overridden: boolean;
  unlink: () => void;
  relink: () => void;
};

export type NumInput = ResolvedNum & {
  /** Raw text as typed ("" = empty). Bind to the input. */
  raw: string;
  set: (raw: string) => void;
  /** Used by "Load example": never writes to the shared stage. */
  setSample: (raw: string) => void;
  clear: () => void;
  fallback?: number;
  link?: LinkState;
};

/** Local (non-shared) numeric input. Starts empty unless `initial` is given. */
export function useNum(initial = '', opts: NumOpts = {}): NumInput {
  const [raw, setRaw] = useState(initial);
  const set = useCallback((v: string) => setRaw(v), []);
  const clear = useCallback(() => setRaw(''), []);
  return {
    raw,
    set,
    setSample: set,
    clear,
    fallback: opts.fallback,
    ...resolveNum(raw, opts),
  };
}

/** Plain-string helper for adapting row-based state (arrays of raw strings). */
export function numFromRaw(raw: string, opts: NumOpts = {}): ResolvedNum {
  return resolveNum(raw, opts);
}
