import { useState } from 'react';
import type { NumInput } from './useNum';

export type ExampleControl = {
  /** Sample values are loaded and still untouched (drives the "Sample data" badge). */
  active: boolean;
  load: () => void;
  clear: () => void;
};

/**
 * "Load example" support for a card. Sample values are written with
 * `setSample`, so linked fields become local overrides and the shared
 * Active Stage is never polluted with sample numbers.
 */
export function useExample(
  pairs: [NumInput, string][],
  onLoad?: () => void,
): ExampleControl {
  const [loaded, setLoaded] = useState(false);
  const active = loaded && pairs.length > 0 && pairs.every(([f, v]) => f.raw === v);
  return {
    active,
    load: () => {
      pairs.forEach(([f, v]) => f.setSample(v));
      onLoad?.();
      setLoaded(true);
    },
    clear: () => {
      pairs.forEach(([f]) => f.setSample(''));
      setLoaded(false);
    },
  };
}
