import { describe, expect, it } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { CalcStateProvider, useCalcState } from './CalcStateContext';
import { NumField } from '../components/ui/NumField';
import { useStageField, useStageChoice } from '../hooks/useStageField';
import { useExample } from '../hooks/useExample';
import { useNum } from '../hooks/useNum';
import { STAGE_STORAGE_KEY } from '../lib/stage';

function Rate({ label }: { label: string }) {
  const f = useStageField('cleanRate');
  return <NumField label={label} field={f} placeholder="e.g. 50 BPM" />;
}

function Tote({ label }: { label: string }) {
  const t = useStageChoice('toteType');
  return (
    <select aria-label={label} value={t.value} onChange={(e) => t.set(e.target.value)}>
      <option value="">Select…</option>
      <option value="330-gal tote">330</option>
    </select>
  );
}

function Controls() {
  const { clearStage, stage } = useCalcState();
  return (
    <>
      <button onClick={clearStage}>clear</button>
      <output data-testid="rate">{stage.cleanRate}</output>
    </>
  );
}

const input = (label: string) => screen.getByLabelText(label) as HTMLInputElement;
const type = (label: string, v: string) => fireEvent.change(input(label), { target: { value: v } });

function renderStage() {
  return render(
    <CalcStateProvider>
      <Rate label="Chem rate" />
      <Rate label="HP rate" />
      <Tote label="Tote A" />
      <Tote label="Tote B" />
      <Controls />
    </CalcStateProvider>,
  );
}

describe('shared Active Stage', () => {
  it('starts empty with placeholders and no linked badges', () => {
    renderStage();
    expect(input('Chem rate').value).toBe('');
    expect(input('Chem rate').placeholder).toBe('e.g. 50 BPM');
    expect(screen.queryByRole('button', { name: 'Linked' })).toBeNull();
  });

  it('syncs a value entered in one calculator to every other one', () => {
    renderStage();
    type('Chem rate', '65');
    expect(input('HP rate').value).toBe('65');
    expect(screen.getAllByRole('button', { name: 'Linked' })).toHaveLength(2);
    type('HP rate', '70.5');
    expect(input('Chem rate').value).toBe('70.5');
  });

  it('syncs select-style values (tote type)', () => {
    renderStage();
    fireEvent.change(screen.getByLabelText('Tote A'), { target: { value: '330-gal tote' } });
    expect((screen.getByLabelText('Tote B') as HTMLSelectElement).value).toBe('330-gal tote');
  });

  it('persists to localStorage and restores on next load', () => {
    const first = renderStage();
    type('Chem rate', '42');
    expect(JSON.parse(localStorage.getItem(STAGE_STORAGE_KEY) ?? '{}').cleanRate).toBe('42');
    first.unmount();
    renderStage();
    expect(input('HP rate').value).toBe('42');
  });

  it('unlinking one field allows a local what-if without touching the rest', () => {
    renderStage();
    type('Chem rate', '60');
    fireEvent.click(screen.getAllByRole('button', { name: 'Linked' })[1]); // unlink HP
    expect(screen.getByRole('button', { name: 'Unlinked' })).toBeTruthy();
    type('HP rate', '90');
    expect(input('HP rate').value).toBe('90');
    expect(input('Chem rate').value).toBe('60');
    expect(screen.getByTestId('rate').textContent).toBe('60');

    // Later stage updates don't overwrite the what-if, re-linking restores the live value
    type('Chem rate', '61');
    expect(input('HP rate').value).toBe('90');
    fireEvent.click(screen.getByRole('button', { name: 'Unlinked' }));
    expect(input('HP rate').value).toBe('61');
  });

  it('Clear / New Stage wipes shared values and local overrides', () => {
    renderStage();
    type('Chem rate', '60');
    fireEvent.click(screen.getAllByRole('button', { name: 'Linked' })[1]);
    type('HP rate', '90');
    fireEvent.click(screen.getByText('clear'));
    expect(input('Chem rate').value).toBe('');
    expect(input('HP rate').value).toBe('');
    expect(screen.queryByRole('button', { name: 'Unlinked' })).toBeNull();
    expect(JSON.parse(localStorage.getItem(STAGE_STORAGE_KEY) ?? '{}').cleanRate).toBe('');
  });

  it('shows inline validation for negative / invalid input', () => {
    renderStage();
    type('Chem rate', '-5');
    // the bad value is shared, so every linked field flags it
    const alerts = screen.getAllByRole('alert');
    expect(alerts).toHaveLength(2);
    expect(alerts[0].textContent).toBe('Must be 0 or greater');
    type('Chem rate', '5');
    expect(screen.queryByRole('alert')).toBeNull();
  });
});

describe('useExample', () => {
  function Card() {
    const a = useNum();
    const rate = useStageField('cleanRate');
    const ex = useExample([
      [a, '8500'],
      [rate, '50'],
    ]);
    return (
      <>
        <NumField label="Pressure" field={a} />
        <NumField label="Rate" field={rate} />
        <output data-testid="sample">{ex.active ? 'sample' : 'live'}</output>
        <button onClick={ex.load}>load</button>
        <button onClick={ex.clear}>clearex</button>
        <Controls />
      </>
    );
  }

  it('loads sample values locally without polluting the shared stage', () => {
    render(
      <CalcStateProvider>
        <Card />
      </CalcStateProvider>,
    );
    fireEvent.click(screen.getByText('load'));
    expect(input('Pressure').value).toBe('8500');
    expect(input('Rate').value).toBe('50');
    expect(screen.getByTestId('sample').textContent).toBe('sample');
    expect(screen.getByTestId('rate').textContent).toBe('');
    // editing a sampled field turns the sample flag off
    type('Pressure', '9000');
    expect(screen.getByTestId('sample').textContent).toBe('live');
  });

  it('clears the example back to empty fields', () => {
    render(
      <CalcStateProvider>
        <Card />
      </CalcStateProvider>,
    );
    act(() => screen.getByText('load').click());
    act(() => screen.getByText('clearex').click());
    expect(input('Pressure').value).toBe('');
    expect(input('Rate').value).toBe('');
  });
});
