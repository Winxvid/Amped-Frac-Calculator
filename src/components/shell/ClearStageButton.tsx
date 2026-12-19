import { useState } from 'react';
import { useCalcState } from '../../context/CalcStateContext';

/** Two-tap "Clear / New Stage" so shared job values are never wiped by accident. */
export function ClearStageButton({ onDone }: { onDone?: () => void }) {
  const { clearStage, hasStageData } = useCalcState();
  const [confirming, setConfirming] = useState(false);

  if (confirming) {
    return (
      <span className="stage-clear">
        <span className="stage-clear-label">Clear all stage values?</span>
        <button
          type="button"
          className="btn btn-brand"
          onClick={() => {
            clearStage();
            setConfirming(false);
            onDone?.();
          }}
        >
          Clear
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => setConfirming(false)}>
          Cancel
        </button>
      </span>
    );
  }

  return (
    <span className="stage-clear">
      <button
        type="button"
        className="btn btn-ghost"
        disabled={!hasStageData}
        onClick={() => setConfirming(true)}
      >
        Clear / New Stage
      </button>
    </span>
  );
}
