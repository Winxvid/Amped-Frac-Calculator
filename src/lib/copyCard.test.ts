import { describe, expect, it, vi } from 'vitest';
import { collectCalculatorCardText, writeClipboardText } from './copyCard';

function cardFixture() {
  const card = document.createElement('div');
  card.dataset.toolLabel = 'Acid Dilution (HCL)';
  card.innerHTML = `
    <div class="tool-card-body">
      <div>
        <label class="lbl" for="vol">Raw Volume (GAL)</label>
        <input id="vol" value="1000" />
      </div>
      <div>
        <label class="lbl" for="empty">Unused</label>
        <input id="empty" value="" />
      </div>
      <div class="tile">
        <div class="lbl">Water to Add</div>
        <div class="val">989.3</div>
        <div class="unit">GAL</div>
      </div>
      <div class="tile">
        <div class="lbl">Dilute Volume</div>
        <div class="val">—</div>
        <div class="unit">GAL</div>
      </div>
    </div>
  `;
  return card;
}

describe('collectCalculatorCardText', () => {
  it('copies the title plus non-empty inputs and results', () => {
    const text = collectCalculatorCardText(cardFixture());
    expect(text).toContain('Acid Dilution (HCL)');
    expect(text).toContain('Raw Volume (GAL): 1000');
    expect(text).toContain('Water to Add: 989.3 GAL');
    expect(text).not.toContain('Unused');
    expect(text).not.toContain('Dilute Volume');
  });
});

describe('writeClipboardText', () => {
  it('uses navigator.clipboard.writeText when available', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    await expect(writeClipboardText('hello')).resolves.toBe(true);
    expect(writeText).toHaveBeenCalledWith('hello');
  });
});
