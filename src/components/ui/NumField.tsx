import { useId } from 'react';
import type { LinkState, NumInput } from '../../hooks/useNum';

type NumFieldProps = {
  label: string;
  field: NumInput;
  step?: string | number;
  /** Light-grey hint, e.g. "e.g. 50 BPM". */
  placeholder?: string;
  className?: string;
};

/** Small pill shown on fields fed by the shared Active Stage. */
export function LinkBadge({ link }: { link?: LinkState }) {
  if (!link) return null;
  if (link.overridden) {
    return (
      <button
        type="button"
        className="link-pill is-unlinked"
        title="Local value (what-if). Tap to re-link to the Active Stage."
        onClick={link.relink}
      >
        Unlinked
      </button>
    );
  }
  if (!link.active) return null;
  return (
    <button
      type="button"
      className="link-pill"
      title="Linked to the Active Stage. Tap to unlink this field for a local what-if."
      onClick={link.unlink}
    >
      <span aria-hidden="true">🔗</span> Linked
    </button>
  );
}

export function NumField({
  label,
  field,
  step = 'any',
  placeholder,
  className = 'flex-1',
}: NumFieldProps) {
  const id = useId();
  const hint =
    placeholder ??
    (field.fallback !== undefined ? `default ${field.fallback}` : 'e.g. 0');

  return (
    <div className={className}>
      <div className="field-label-row">
        <label className="lbl" htmlFor={id}>
          {label}
        </label>
        <LinkBadge link={field.link} />
      </div>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        className={`field${field.error ? ' field-invalid' : ''}`}
        value={field.raw}
        step={step}
        placeholder={hint}
        aria-invalid={field.error ? true : undefined}
        aria-describedby={field.error ? `${id}-err` : undefined}
        onChange={(e) => field.set(e.target.value)}
      />
      {field.error ? (
        <div id={`${id}-err`} className="field-error" role="alert">
          {field.error}
        </div>
      ) : null}
    </div>
  );
}

type ResultTileProps = {
  label: string;
  value: string | number;
  unit?: string;
  emphasize?: boolean;
  className?: string;
};

export function ResultTile({
  label,
  value,
  unit,
  emphasize,
  className = 'tile flex-1',
}: ResultTileProps) {
  return (
    <div className={className}>
      <div className="lbl">{label}</div>
      <div className="val" style={emphasize ? { color: 'var(--brand)' } : undefined}>
        {value}
      </div>
      {unit ? <div className="unit">{unit}</div> : null}
    </div>
  );
}
