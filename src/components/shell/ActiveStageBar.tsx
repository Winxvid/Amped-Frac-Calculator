import { useState } from 'react';
import { useCalcState } from '../../context/CalcStateContext';
import { stageSummary } from '../../lib/stage';
import { ClearStageButton } from './ClearStageButton';

/** Compact, collapsible summary of the shared Active Stage values. */
export function ActiveStageBar() {
  const { stage } = useCalcState();
  const [open, setOpen] = useState(false);
  const items = stageSummary(stage);

  return (
    <div className="stage-bar">
      <div className="stage-bar-inner">
        <div className="stage-bar-head">
          <button
            type="button"
            className="stage-bar-toggle"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span aria-hidden="true">{open ? '▾' : '▸'}</span>
            <span>Active Stage</span>
            <span className="stage-bar-count">
              {items.length === 0 ? 'no values yet' : `${items.length} shared value${items.length === 1 ? '' : 's'}`}
            </span>
          </button>
          {open ? <ClearStageButton /> : null}
        </div>
        {open ? (
          items.length === 0 ? (
            <div className="stage-empty">
              Enter a clean rate, pressure, PPA… in any calculator and it follows you to every
              other tool.
            </div>
          ) : (
            <div className="stage-chips">
              {items.map((i) => (
                <span key={i.key} className="stage-chip">
                  {i.label} <b>{i.value}</b>
                </span>
              ))}
            </div>
          )
        ) : null}
      </div>
    </div>
  );
}
